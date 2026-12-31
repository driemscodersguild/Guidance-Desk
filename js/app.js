// Optional: Paste your free Formspree or Web3Forms endpoint here to receive
// "Ask a Question" submissions straight in your team's Gmail inbox.
// Example: const FORM_ENDPOINT = 'https://formspree.io/f/yourcode';
const FORM_ENDPOINT = '';

// ==================== SAFE LOCAL STORAGE ====================
const STORAGE = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  },
  set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }
};

const state = {
  search: '',
  category: 'All',
  expandedIds: new Set(['bonafide']),
  expandAll: false,
  bookmarks: new Set(STORAGE.get('gd_soet_bookmarks', [])),
  checks: STORAGE.get('gd_soet_checks', {}),
  feedback: STORAGE.get('gd_soet_feedback', {}),
  submitted: STORAGE.get('gd_soet_submitted', []),
  theme: STORAGE.get('gd_soet_theme', 'light')
};

// ==================== HELPERS ====================
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function highlightText(text, query) {
  const safe = escapeHtml(text);
  const q = (query || '').trim();
  if (!q) return safe;
  const tokens = q.split(/\s+/).filter(Boolean).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!tokens.length) return safe;
  return safe.replace(new RegExp(`(${tokens.join('|')})`, 'gi'), '<mark class="hl">$1</mark>');
}

function getISTNow() {
  const now = new Date();
  return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 5.5 * 3600000);
}

function isOfficeOpen(openTime) {
  const ist = getISTNow();
  if (ist.getDay() === 0 && openTime[2] <= 17) {
    return { open: false, label: 'Closed today (Sunday)' };
  }
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const start = openTime[0] * 60 + openTime[1];
  const end = openTime[2] * 60 + openTime[3];
  return mins >= start && mins < end
    ? { open: true, label: 'Open now' }
    : { open: false, label: 'Closed now' };
}

function formatVerifiedDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return isNaN(d) ? iso : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function scoreFaq(faq, query) {
  const q = query.trim().toLowerCase();
  if (!q) return 1;
  const words = q.split(/\s+/).filter(Boolean);
  const hayTitle = faq.title.toLowerCase();
  const haySummary = faq.summary.toLowerCase();
  const hayOffice = (faq.office + ' ' + faq.category).toLowerCase();
  const hayKeys = faq.keywords.join(' ').toLowerCase();
  let score = 0;
  for (const w of words) {
    let hit = false;
    if (hayTitle.includes(w)) { score += 5; hit = true; }
    if (hayKeys.includes(w)) { score += 4; hit = true; }
    if (haySummary.includes(w)) { score += 2; hit = true; }
    if (hayOffice.includes(w)) { score += 1; hit = true; }
    if (!hit) return 0;
  }
  return score;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  document.getElementById('toastText').textContent = msg;
  el.classList.remove('hidden', 'toast-anim');
  void el.offsetWidth;
  el.classList.add('toast-anim');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2800);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch {
    showToast('Could not copy automatically.');
  }
  document.body.removeChild(ta);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
  STORAGE.set('gd_soet_theme', state.theme);
  localStorage.setItem('gd_theme', state.theme);
}

function updateSavedBadge() {
  const badge = document.getElementById('navSavedBadge');
  if (!badge) return;
  const count = state.bookmarks.size;
  badge.textContent = count;
  badge.classList.toggle('hidden', count === 0);
}

// ==================== PAGE 1: WELCOME ====================
function initWelcomePage() {
  document.getElementById('statFaqCount').textContent = FAQ_ENTRIES.length;
  const ist = getISTNow();
  const timeStr = ist.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  const status = isOfficeOpen([10, 0, 16, 30]);
  document.getElementById('statOfficeStatus').innerHTML = status.open
    ? `<span class="text-emerald-600 dark:text-emerald-400">Most Offices Open</span>`
    : `<span class="text-slate-600 dark:text-slate-300">Most Offices Closed</span>`;
  document.getElementById('statClockText').textContent = `${timeStr} IST · Typical 10 AM–4:30 PM`;

  const grid = document.getElementById('welcomeCategoryGrid');
  grid.innerHTML = CATEGORIES.filter(c => c.id !== 'All').map(cat => {
    const count = FAQ_ENTRIES.filter(f => f.category === cat.id).length;
    return `
      <a href="faq.html?cat=${encodeURIComponent(cat.id)}" class="cat-card group block text-left bg-white dark:bg-campus-card rounded-2xl border border-campus-sand dark:border-slate-800 p-5">
        <div class="flex items-start justify-between mb-3">
          <div class="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/60 text-brand-600 dark:text-brand-300 flex items-center justify-center group-hover:bg-brand-500 group-hover:text-white transition">
            <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
          </div>
          <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${count} ${count === 1 ? 'guide' : 'guides'}</span>
        </div>
        <h3 class="font-semibold text-base text-slate-900 dark:text-white">${escapeHtml(cat.label)}</h3>
        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1">${escapeHtml(cat.desc)}</p>
      </a>
    `;
  }).join('');

  document.getElementById('heroSearchForm').addEventListener('submit', e => {
    e.preventDefault();
    const q = document.getElementById('heroSearchInput').value.trim();
    window.location.href = q ? `faq.html?q=${encodeURIComponent(q)}` : 'faq.html';
  });

  document.querySelectorAll('[data-quick-search]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = `faq.html?q=${encodeURIComponent(btn.dataset.quickSearch)}`;
    });
  });

  // Scroll reveal for "How it works"
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('is-visible'), i * 70);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
  }
}

// ==================== PAGE 2: FAQ ====================
function getFilteredFaqs() {
  const q = state.search.trim();
  return FAQ_ENTRIES
    .filter(f => {
      if (state.category === 'Saved') return state.bookmarks.has(f.id);
      if (state.category !== 'All' && f.category !== state.category) return false;
      return true;
    })
    .map(f => ({ faq: f, score: scoreFaq(f, q) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(item => item.faq);
}

function renderCategoryPills() {
  const wrap = document.getElementById('categoryPills');
  const pills = [
    ...CATEGORIES.map(c => ({ id: c.id, label: c.id === 'All' ? 'All' : c.label })),
    { id: 'Saved', label: `Saved (${state.bookmarks.size})` }
  ];
  wrap.innerHTML = pills.map(p => {
    const active = state.category === p.id;
    return `
      <button type="button" data-cat-pill="${escapeHtml(p.id)}" class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
        active
          ? 'bg-brand-500 text-white border-brand-500 shadow-sm'
          : 'bg-white dark:bg-campus-card text-slate-600 dark:text-slate-300 border-campus-sand dark:border-slate-700 hover:border-brand-400'
      }">${escapeHtml(p.label)}</button>
    `;
  }).join('');
  wrap.querySelectorAll('[data-cat-pill]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.catPill;
      renderFaqView();
    });
  });
}

function renderFaqView() {
  updateSavedBadge();
  renderCategoryPills();
  const input = document.getElementById('faqSearchInput');
  document.getElementById('faqClearBtn').classList.toggle('hidden', !input.value.trim());

  const list = getFilteredFaqs();
  document.getElementById('faqResultCount').textContent =
    `Showing ${list.length} ${list.length === 1 ? 'guide' : 'guides'}` +
    (state.search.trim() ? ` for "${state.search.trim()}"` : '');

  const container = document.getElementById('faqList');
  const empty = document.getElementById('faqEmptyState');

  if (!list.length) {
    container.innerHTML = '';
    empty.classList.remove('hidden');
    refreshIcons();
    return;
  }
  empty.classList.add('hidden');

  container.innerHTML = list.map(faq => {
    const isOpen = state.expandedIds.has(faq.id);
    const isSaved = state.bookmarks.has(faq.id);
    const openStatus = isOfficeOpen(faq.openTime);
    const checkedArr = Array.isArray(state.checks[faq.id]) ? state.checks[faq.id] : [];
    const fb = state.feedback[faq.id];

    return `
      <article class="faq-card ${isOpen ? 'is-open' : ''} bg-white dark:bg-campus-card rounded-2xl border ${isOpen ? 'border-brand-400 dark:border-brand-500 shadow-sm' : 'border-campus-sand dark:border-slate-800 hover:border-brand-300 dark:hover:border-slate-700'} overflow-hidden">
        <div class="p-4 sm:p-5 flex items-start gap-3">
          <button type="button" data-toggle-faq="${faq.id}" class="flex-1 text-left focus:outline-none">
            <div class="flex flex-wrap items-center gap-2 mb-1.5">
              <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-brand-50 dark:bg-brand-900/60 text-brand-700 dark:text-brand-300">${escapeHtml(faq.category)}</span>
              <span class="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${openStatus.open ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}">
                <span class="w-1.5 h-1.5 rounded-full ${openStatus.open ? 'bg-emerald-500 live-dot' : 'bg-slate-400'}"></span>
                ${openStatus.label}
              </span>
              <span class="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                <i data-lucide="calendar-check" class="w-3 h-3"></i>
                Verified ${formatVerifiedDate(faq.lastVerified)}
              </span>
            </div>
            <h2 class="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug">${highlightText(faq.title, state.search)}</h2>
            <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">${highlightText(faq.summary, state.search)}</p>
          </button>

          <div class="flex items-center gap-1 shrink-0 mt-0.5">
            <button type="button" data-bookmark="${faq.id}" aria-label="${isSaved ? 'Remove bookmark' : 'Save guide'}" title="${isSaved ? 'Saved' : 'Save for later'}" class="p-2 rounded-lg transition ${isSaved ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}">
              <i data-lucide="bookmark" class="w-4 h-4 ${isSaved ? 'fill-current' : ''}"></i>
            </button>
            <button type="button" data-toggle-faq="${faq.id}" aria-label="Expand guide" class="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <i data-lucide="chevron-down" class="w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}"></i>
            </button>
          </div>
        </div>

        ${isOpen ? `
          <div class="faq-body-anim px-4 sm:px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-campus-ivory dark:bg-slate-950/70 rounded-xl p-3.5 border border-campus-sand/80 dark:border-slate-800 text-xs">
              <div class="flex items-start gap-2.5">
                <i data-lucide="map-pin" class="w-4 h-4 text-brand-600 dark:text-brand-300 shrink-0 mt-0.5"></i>
                <div>
                  <div class="font-semibold text-slate-800 dark:text-slate-200">${escapeHtml(faq.office)}</div>
                  <div class="text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(faq.location)}</div>
                </div>
              </div>
              <div class="flex items-start gap-2.5">
                <i data-lucide="clock" class="w-4 h-4 text-brand-600 dark:text-brand-300 shrink-0 mt-0.5"></i>
                <div>
                  <div class="font-semibold text-slate-800 dark:text-slate-200">Office Hours</div>
                  <div class="text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(faq.hoursLabel)}</div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">Step-by-step process</h3>
                <ol class="space-y-2.5">
                  ${faq.steps.map((s, i) => `
                    <li class="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <span class="w-5 h-5 rounded-full bg-brand-100 dark:bg-brand-900/70 text-brand-700 dark:text-brand-300 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
                      <span>${highlightText(s, state.search)}</span>
                    </li>
                  `).join('')}
                </ol>
              </div>

              <div>
                <div class="flex items-center justify-between mb-2.5">
                  <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Documents to carry</h3>
                  <span class="text-[11px] font-semibold ${checkedArr.length === faq.docs.length ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}">${checkedArr.length}/${faq.docs.length} packed</span>
                </div>
                <div class="space-y-2">
                  ${faq.docs.map((doc, idx) => {
                    const isChecked = checkedArr.includes(idx);
                    return `
                      <label class="check-row flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer text-sm ${isChecked ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900 text-slate-500 dark:text-slate-400 line-through' : 'bg-campus-ivory/60 dark:bg-slate-950/40 border-campus-sand dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-brand-300'}">
                        <input type="checkbox" data-check-faq="${faq.id}" data-check-idx="${idx}" ${isChecked ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded accent-emerald-600 shrink-0" />
                        <span>${escapeHtml(doc)}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div class="flex flex-wrap items-center gap-2">
                ${faq.formName ? `
                  <button type="button" data-form-download="${escapeHtml(faq.formName)}" class="px-3 py-1.5 rounded-lg bg-campus-slate dark:bg-white text-white dark:text-campus-slate text-xs font-semibold hover:opacity-90 transition inline-flex items-center gap-1.5">
                    <i data-lucide="download" class="w-3.5 h-3.5"></i> ${escapeHtml(faq.formName)}
                  </button>
                ` : ''}
                <button type="button" data-copy-faq="${faq.id}" class="px-3 py-1.5 rounded-lg border border-campus-sand dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium transition inline-flex items-center gap-1.5">
                  <i data-lucide="copy" class="w-3.5 h-3.5"></i> Copy steps
                </button>
                <button type="button" data-wa-faq="${faq.id}" class="px-3 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 text-xs font-medium transition inline-flex items-center gap-1.5">
                  <i data-lucide="share-2" class="w-3.5 h-3.5"></i> WhatsApp
                </button>
              </div>

              <div class="flex items-center gap-2 text-xs">
                <span class="text-slate-500 dark:text-slate-400">Helpful?</span>
                <button type="button" data-fb-faq="${faq.id}" data-fb-val="yes" class="px-2.5 py-1 rounded-lg border transition inline-flex items-center gap-1 ${fb === 'yes' ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300 font-semibold' : 'border-campus-sand dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'}">
                  <i data-lucide="thumbs-up" class="w-3.5 h-3.5"></i> Yes
                </button>
                <button type="button" data-fb-faq="${faq.id}" data-fb-val="no" class="px-2.5 py-1 rounded-lg border transition inline-flex items-center gap-1 ${fb === 'no' ? 'bg-rose-50 border-rose-300 text-rose-700 dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-300 font-semibold' : 'border-campus-sand dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'}">
                  <i data-lucide="thumbs-down" class="w-3.5 h-3.5"></i> No
                </button>
              </div>
            </div>
          </div>
        ` : ''}
      </article>
    `;
  }).join('');

  container.querySelectorAll('[data-toggle-faq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleFaq;
      if (state.expandedIds.has(id)) state.expandedIds.delete(id);
      else state.expandedIds.add(id);
      renderFaqView();
    });
  });

  container.querySelectorAll('[data-bookmark]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.bookmark;
      if (state.bookmarks.has(id)) {
        state.bookmarks.delete(id);
        showToast('Removed from Saved guides');
      } else {
        state.bookmarks.add(id);
        showToast('Saved! Find it under the Saved tab.');
      }
      STORAGE.set('gd_soet_bookmarks', [...state.bookmarks]);
      renderFaqView();
      const newBtn = container.querySelector(`[data-bookmark="${id}"]`);
      if (newBtn) newBtn.classList.add('pop-once');
    });
  });

  container.querySelectorAll('[data-check-faq]').forEach(cb => {
    cb.addEventListener('change', () => {
      const id = cb.dataset.checkFaq;
      const idx = Number(cb.dataset.checkIdx);
      const arr = new Set(Array.isArray(state.checks[id]) ? state.checks[id] : []);
      if (cb.checked) arr.add(idx);
      else arr.delete(idx);
      state.checks[id] = [...arr];
      STORAGE.set('gd_soet_checks', state.checks);
      renderFaqView();
    });
  });

  container.querySelectorAll('[data-form-download]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(`${btn.dataset.formDownload} PDF will be uploaded soon.`);
    });
  });

  container.querySelectorAll('[data-copy-faq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const faq = FAQ_ENTRIES.find(f => f.id === btn.dataset.copyFaq);
      const text =
        `${faq.title} (DRIEMS University - SOET)\n` +
        `Office: ${faq.office} (${faq.hoursLabel})\n\n` +
        `Steps:\n${faq.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
        `Documents:\n${faq.docs.map(d => `- ${d}`).join('\n')}\n\n` +
        `Last verified: ${formatVerifiedDate(faq.lastVerified)}`;
      copyText(text, 'Guide & checklist copied!');
    });
  });

  container.querySelectorAll('[data-wa-faq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const faq = FAQ_ENTRIES.find(f => f.id === btn.dataset.waFaq);
      const text =
        `*${faq.title}* (DRIEMS SOET)\n` +
        `Office: ${faq.office}\nHours: ${faq.hoursLabel}\n\n` +
        `*Docs to carry:*\n${faq.docs.map(d => `• ${d}`).join('\n')}\n\n` +
        `Verified: ${formatVerifiedDate(faq.lastVerified)}`;
      window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  });

  container.querySelectorAll('[data-fb-faq]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.fbFaq;
      const val = btn.dataset.fbVal;
      state.feedback[id] = val;
      STORAGE.set('gd_soet_feedback', state.feedback);
      renderFaqView();
      if (val === 'yes') {
        showToast('Glad this guide helped!');
      } else {
        const faq = FAQ_ENTRIES.find(f => f.id === id);
        showToast('Opening Ask a Question...');
        setTimeout(() => {
          window.location.href = `ask.html?q=${encodeURIComponent(`I checked "${faq.title}", but I still have a question about: `)}`;
        }, 600);
      }
    });
  });

  refreshIcons();
}

function initFaqPage() {
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  const catParam = params.get('cat');
  const openParam = params.get('open');

  if (qParam) {
    state.search = qParam;
    document.getElementById('faqSearchInput').value = qParam;
  }
  if (catParam) state.category = catParam;
  if (openParam) {
    state.expandedIds.clear();
    state.expandedIds.add(openParam);
  }

  document.getElementById('faqSearchInput').addEventListener('input', e => {
    state.search = e.target.value;
    const matches = getFilteredFaqs();
    if (state.search.trim().length >= 3 && matches.length > 0 && matches.length <= 2) {
      state.expandedIds.add(matches[0].id);
    }
    renderFaqView();
  });

  document.getElementById('faqClearBtn').addEventListener('click', () => {
    state.search = '';
    document.getElementById('faqSearchInput').value = '';
    renderFaqView();
  });

  document.getElementById('expandToggleAll').addEventListener('click', e => {
    state.expandAll = !state.expandAll;
    if (state.expandAll) {
      FAQ_ENTRIES.forEach(f => state.expandedIds.add(f.id));
      e.target.textContent = 'Collapse all';
    } else {
      state.expandedIds.clear();
      e.target.textContent = 'Expand all';
    }
    renderFaqView();
  });

  document.querySelectorAll('[data-empty-try]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.search = btn.dataset.emptyTry;
      document.getElementById('faqSearchInput').value = state.search;
      renderFaqView();
    });
  });

  document.getElementById('askFromEmptyBtn').addEventListener('click', () => {
    window.location.href = `ask.html?q=${encodeURIComponent(state.search.trim())}`;
  });

  renderFaqView();
}

// ==================== PAGE 3: ASK A QUESTION ====================
function setFieldErr(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg || '';
  el.classList.toggle('hidden', !msg);
}

function updateAskCharCount() {
  const len = document.getElementById('askQuestion').value.length;
  document.getElementById('askCharCount').textContent = `${len} / 500`;
}

function renderDuplicates() {
  const q = document.getElementById('askQuestion').value.trim();
  const box = document.getElementById('duplicateBox');
  const list = document.getElementById('duplicateList');
  if (q.length < 4) { box.classList.add('hidden'); return; }

  const stop = new Set(['the', 'how', 'can', 'get', 'for', 'and', 'what', 'which', 'need', 'from', 'with']);
  const tokens = q.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !stop.has(w));
  if (!tokens.length) { box.classList.add('hidden'); return; }

  const matches = FAQ_ENTRIES.map(f => {
    const hay = (f.title + ' ' + f.keywords.join(' ') + ' ' + f.summary).toLowerCase();
    let hits = 0;
    tokens.forEach(t => { if (hay.includes(t)) hits++; });
    return { faq: f, hits };
  }).filter(m => m.hits > 0).sort((a, b) => b.hits - a.hits).slice(0, 3);

  if (!matches.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  list.innerHTML = matches.map(({ faq }) => `
    <a href="faq.html?open=${encodeURIComponent(faq.id)}" class="w-full text-left px-3 py-2 rounded-lg bg-white dark:bg-campus-card border border-brand-200 dark:border-brand-700/60 hover:border-brand-500 text-xs flex items-center justify-between gap-2 transition">
      <span class="font-medium text-slate-800 dark:text-slate-100">${escapeHtml(faq.title)}</span>
      <span class="text-brand-600 dark:text-brand-300 font-semibold shrink-0">View →</span>
    </a>
  `).join('');
}

function renderSubmittedList() {
  document.getElementById('submittedCount').textContent = state.submitted.length;
  const wrap = document.getElementById('submittedList');
  if (!state.submitted.length) {
    wrap.innerHTML = '<p>Questions you submit on this device will appear here.</p>';
    return;
  }
  wrap.innerHTML = state.submitted.slice(0, 5).map(item => `
    <div class="p-3 rounded-xl bg-campus-ivory dark:bg-slate-950 border border-campus-sand dark:border-slate-800 space-y-1">
      <div class="flex items-center justify-between gap-2">
        <span class="font-mono text-[11px] font-semibold text-brand-600 dark:text-brand-300">${escapeHtml(item.id)}</span>
        <span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200 font-semibold">${item.sentRemote ? 'Sent to team' : 'Saved locally'}</span>
      </div>
      <p class="text-xs text-slate-700 dark:text-slate-200">${escapeHtml(item.question)}</p>
      <div class="text-[11px] text-slate-400">${escapeHtml(item.branch)} · ${escapeHtml(item.sem)} · ${escapeHtml(item.category)}</div>
    </div>
  `).join('');
}

function initAskPage() {
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  if (qParam) {
    document.getElementById('askQuestion').value = qParam;
  }
  updateAskCharCount();
  renderDuplicates();
  renderSubmittedList();

  document.getElementById('askQuestion').addEventListener('input', () => {
    updateAskCharCount();
    renderDuplicates();
  });

  document.getElementById('askForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('askName').value.trim();
    const email = document.getElementById('askEmail').value.trim();
    const branch = document.getElementById('askBranch').value;
    const sem = document.getElementById('askSemester').value;
    const category = document.getElementById('askCategory').value;
    const question = document.getElementById('askQuestion').value.trim();

    let valid = true;
    if (name.length < 2) { setFieldErr('errName', 'Please enter your name.'); valid = false; } else setFieldErr('errName', '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setFieldErr('errEmail', 'Enter a valid email address.'); valid = false; } else setFieldErr('errEmail', '');
    if (!branch) { setFieldErr('errBranch', 'Choose your branch.'); valid = false; } else setFieldErr('errBranch', '');
    if (!sem) { setFieldErr('errSemester', 'Select semester.'); valid = false; } else setFieldErr('errSemester', '');
    if (!category) { setFieldErr('errCategory', 'Pick a topic.'); valid = false; } else setFieldErr('errCategory', '');
    if (question.length < 15) { setFieldErr('errQuestion', 'Please write at least 15 characters so we understand your issue.'); valid = false; } else setFieldErr('errQuestion', '');
    if (!valid) return;

    const btn = document.getElementById('askSubmitBtn');
    const ticketId = 'GD-' + Math.floor(1000 + Math.random() * 9000);
    let sentRemote = false;

    if (FORM_ENDPOINT) {
      btn.disabled = true;
      btn.textContent = 'Sending...';
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ticketId, name, email, branch, semester: sem, category, question, _replyto: email })
        });
        if (!res.ok) throw new Error('Network response was not ok');
        sentRemote = true;
      } catch {
        showToast('Could not send right now — saved locally instead.');
      } finally {
        btn.disabled = false;
        btn.innerHTML = '<i data-lucide="send" class="w-4 h-4"></i> Submit Question';
        refreshIcons();
      }
    }

    state.submitted.unshift({ id: ticketId, name, email, branch, sem, category, question, sentRemote, time: new Date().toISOString() });
    STORAGE.set('gd_soet_submitted', state.submitted);
    document.getElementById('askForm').reset();
    updateAskCharCount();
    document.getElementById('duplicateBox').classList.add('hidden');
    renderSubmittedList();
    showToast(sentRemote ? `Sent! Reference ID: ${ticketId}` : `Saved locally as ${ticketId}`);
    const sBtn = document.getElementById('askSubmitBtn');
if (sBtn) {
  const origHTML = sBtn.innerHTML;
  sBtn.disabled = true;
  sBtn.classList.remove('bg-brand-500', 'hover:bg-brand-600');
  sBtn.classList.add('bg-emerald-600', 'hover:bg-emerald-600', 'pop-once');
  sBtn.innerHTML = '<i data-lucide="check-circle-2" class="w-4 h-4"></i> Question Submitted!';
  refreshIcons();
  setTimeout(() => {
    sBtn.disabled = false;
    sBtn.classList.remove('bg-emerald-600', 'hover:bg-emerald-600', 'pop-once');
    sBtn.classList.add('bg-brand-500', 'hover:bg-brand-600');
    sBtn.innerHTML = origHTML;
    refreshIcons();
  }, 2500);
}
  });
}

// ==================== SHARED INIT ====================
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  updateSavedBadge();

  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('hidden');
  });

  document.addEventListener('keydown', e => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
      const searchBox = document.getElementById('faqSearchInput') || document.getElementById('heroSearchInput');
      if (searchBox) {
        e.preventDefault();
        searchBox.focus();
      }
    }
  });

  const page = document.body.dataset.page;
  if (page === 'welcome') initWelcomePage();
  if (page === 'faq') initFaqPage();
  if (page === 'ask') initAskPage();

  refreshIcons();
});
// ==================== EXTRA POLISH PACK ====================
(function addPolishPack() {
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth 0 -> 20 count-up on Welcome page
    const countEl = document.getElementById('statFaqCount');
    if (countEl) {
      const target = FAQ_ENTRIES.length;
      let current = 0;
      const stepTime = Math.max(20, Math.floor(550 / target));
      const timer = setInterval(() => {
        current++;
        countEl.textContent = current;
        if (current >= target) clearInterval(timer);
      }, stepTime);
    }

    // 2. Smart "X of Y open" or "Opens next at..." status on Welcome page
    const statusEl = document.getElementById('statOfficeStatus');
    const clockEl = document.getElementById('statClockText');
    if (statusEl && clockEl) {
      const openCount = FAQ_ENTRIES.filter(f => isOfficeOpen(f.openTime).open).length;
      const ist = getISTNow();
      const timeStr = ist.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
      if (openCount > 0) {
        statusEl.innerHTML = `<span class="text-emerald-600 dark:text-emerald-400">${openCount} of ${FAQ_ENTRIES.length} Services Open</span>`;
        clockEl.textContent = `${timeStr} IST · Live office status`;
      } else {
        const nextDay = ist.getDay() === 6 ? 'Monday' : (ist.getHours() < 9 ? 'Today' : 'Tomorrow');
        statusEl.innerHTML = `<span class="text-slate-600 dark:text-slate-300">Offices Closed Now</span>`;
        clockEl.textContent = `${timeStr} IST · Opens ${nextDay} at 9:30 AM`;
      }
    }

    // 3. Top scroll progress bar + Floating Back-to-Top on FAQ page
    if (document.body.dataset.page === 'faq') {
      const bar = document.createElement('div');
      bar.id = 'scrollProgressBar';
      document.body.appendChild(bar);

      const topBtn = document.createElement('button');
      topBtn.id = 'backToTopBtn';
      topBtn.type = 'button';
      topBtn.setAttribute('aria-label', 'Back to top');
      topBtn.innerHTML = '↑';
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(topBtn);

      window.addEventListener('scroll', () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        bar.style.width = pct + '%';
        topBtn.classList.toggle('show', window.scrollY > 280);
      }, { passive: true });
    }
  });
})();