window.GD_MODES = {
  default: { name: "SOET Marigold", tag: "Default campus look", img: "", hoverPos: "50% 25%", colors: ["#E07A22", "#2B303A"] },
  ironman: { name: "Iron Man", tag: "Arc Reactor cursor", img: "Pimages/ironman.jpg", hoverPos: "62% 20%", colors: ["#F5B700", "#DC2626"] },
  cap: { name: "Captain America", tag: "Mini Shield cursor", img: "Pimages/captain.jpg", hoverPos: "52% 18%", colors: ["#3B82F6", "#DC2626"] },
  spiderman: { name: "Spider-Man", tag: "Spider cursor + nets", img: "Pimages/spiderman.jpg", hoverPos: "64% 22%", colors: ["#EF4444", "#2563EB"] },
  doomsday: { name: "Doomsday", tag: "Doomsday Mask cursor", img: "Pimages/domsday.jpg", hoverPos: "56% 24%", colors: ["#22C55E", "#0F766E"] },
  wakanda: { name: "Black Panther", tag: "Panther Mask cursor", img: "Pimages/blackpanther.jpg", hoverPos: "52% 20%", colors: ["#8B5CF6", "#6D28D9"] },
  strange: { name: "Doctor Strange", tag: "Sling-Ring cursor", img: "Pimages/doctor.jpg", hoverPos: "50% 28%", colors: ["#F59E0B", "#B91C1C"] },
  hulk: { name: "Hulk", tag: "Gamma Fist cursor", img: "Pimages/hulk.jpg", hoverPos: "56% 22%", colors: ["#84CC16", "#6D28D9"] },
  superman: { name: "Superman", tag: "S-Crest cursor", img: "Pimages/superman.jpg", hoverPos: "50% 42%", colors: ["#EF4444", "#FACC15"] },
  batman: { name: "Batman", tag: "Bat cursor + swarm", img: "Pimages/batman.jpg", hoverPos: "50% 24%", colors: ["#0F172A", "#FACC15"] }
};

const GD_QUESTIONS_KEY = "gd_soet_submitted";

window.gdApplyMode = function (mode) {
  if (!window.GD_MODES[mode]) mode = "default";
  const m = window.GD_MODES[mode];
  localStorage.setItem("gd_mode", mode);
  document.documentElement.setAttribute("data-mode", mode);
  const fullUrl = m.img ? new URL(m.img, window.location.href).href : "";
  document.documentElement.style.setProperty("--bg-image", fullUrl ? `url("${fullUrl}")` : "none");
  document.documentElement.style.setProperty("--hover-image", fullUrl ? `url("${fullUrl}")` : "none");
  const savedPos = localStorage.getItem("gd_eye_" + mode) || m.hoverPos;
  document.documentElement.style.setProperty("--hover-pos", savedPos);
};

window.gdApplyAppearance = function (choice) {
  localStorage.setItem("gd_theme", choice);
  const dark =
    choice === "dark" ||
    (choice === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.classList.toggle("dark", dark);
  localStorage.setItem("gd_soet_theme", JSON.stringify(dark ? "dark" : "light"));
  if (typeof state !== "undefined") state.theme = dark ? "dark" : "light";
};

window.gdApplyAppearance(localStorage.getItem("gd_theme") || "light");
window.gdApplyMode(localStorage.getItem("gd_mode") || "default");

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("gd-u-bg")) {
    const bg = document.createElement("div"); bg.id = "gd-u-bg";
    const atmo = document.createElement("div"); atmo.id = "gd-u-atmo";
    const canvas = document.createElement("canvas"); canvas.id = "gd-u-canvas";
    document.body.prepend(canvas);
    document.body.prepend(atmo);
    document.body.prepend(bg);

    const webSVG = `<path d="M0 0 L220 0 M0 0 L205 68 M0 0 L165 135 M0 0 L108 190 M0 0 L42 215 M0 0 L0 220"/><path d="M40 0 Q38 14 34 26 Q22 34 0 40"/><path d="M82 0 Q76 28 65 52 Q42 70 0 82"/><path d="M128 0 Q116 44 96 80 Q62 108 0 128"/><path d="M174 0 Q158 60 132 108 Q84 148 0 174"/>`;
    ["tl", "tr"].forEach(pos => {
      const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      s.setAttribute("viewBox", "0 0 220 220");
      s.setAttribute("fill", "none");
      s.setAttribute("stroke", "rgba(255,255,255,0.75)");
      s.setAttribute("stroke-width", "1.4");
      s.classList.add("gd-web-net", "gd-web-" + pos);
      s.innerHTML = webSVG;
      document.body.appendChild(s);
    });

    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize(); addEventListener("resize", resize);
    const pts = Array.from({ length: 34 }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: Math.random() * 2 + 0.6, vy: Math.random() * 0.55 + 0.25,
      vx: (Math.random() - 0.5) * 0.3, a: Math.random() * 0.55 + 0.2, alt: Math.random() > 0.5
    }));
    (function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mode = document.documentElement.getAttribute("data-mode");
      if (mode && mode !== "default") {
        const st = getComputedStyle(document.documentElement);
        const c1 = st.getPropertyValue("--u-glow-1").trim();
        const c2 = st.getPropertyValue("--u-glow-2").trim();
        for (const p of pts) {
          p.y -= p.vy; p.x += p.vx;
          if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.globalAlpha = p.a; ctx.fillStyle = p.alt ? c1 : c2;
          ctx.shadowBlur = 10; ctx.shadowColor = ctx.fillStyle; ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(loop);
    })();
  }

  document.addEventListener("pointerdown", e => {
    const mode = document.documentElement.getAttribute("data-mode");
    if (!mode || mode === "default") return;
    const wave = document.createElement("span");
    wave.className = "gd-shockwave";
    wave.style.left = `${e.clientX}px`; wave.style.top = `${e.clientY}px`;
    document.body.appendChild(wave); setTimeout(() => wave.remove(), 560);
    const st = getComputedStyle(document.documentElement);
    const c1 = st.getPropertyValue("--u-glow-1").trim();
    const c2 = st.getPropertyValue("--u-glow-2").trim();
    for (let i = 0; i < 8; i++) {
      const sp = document.createElement("span"); sp.className = "gd-spark";
      const ang = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const dist = 30 + Math.random() * 28;
      const col = i % 2 === 0 ? c1 : c2;
      sp.style.left = `${e.clientX}px`; sp.style.top = `${e.clientY}px`;
      sp.style.background = col; sp.style.boxShadow = `0 0 10px ${col}`;
      sp.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      sp.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      document.body.appendChild(sp); setTimeout(() => sp.remove(), 540);
    }
  });

  const modal = document.createElement("div");
  modal.id = "gd-settings-modal";
  modal.className = "fixed inset-0 z-[9990] hidden items-center justify-center p-4 bg-black/65 backdrop-blur-sm";
  modal.innerHTML = `
    <div class="gd-u-card w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl p-5 sm:p-7 space-y-5 shadow-2xl" style="color: var(--u-text);">
      <div class="flex items-center justify-between gap-3">
        <div>
          <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--u-accent);">Hidden Settings</div>
          <h2 class="text-xl font-bold">Appearance &amp; Storage</h2>
        </div>
        <button id="gd-close-settings" class="px-4 py-1.5 rounded-xl border text-xs font-semibold hover:opacity-80" style="border-color: var(--u-accent); color: var(--u-accent);">← Return</button>
      </div>

      <div>
        <div class="text-xs font-semibold mb-2 opacity-80">Appearance Mode</div>
        <div class="grid grid-cols-3 gap-2.5">
          <button data-gd-theme="light" class="py-2 rounded-xl border text-xs font-semibold" style="border-color: var(--u-border);">Light</button>
          <button data-gd-theme="dark" class="py-2 rounded-xl border text-xs font-semibold" style="border-color: var(--u-border);">Dark</button>
          <button data-gd-theme="system" class="py-2 rounded-xl border text-xs font-semibold" style="border-color: var(--u-border);">System</button>
        </div>
      </div>

      <div>
        <div class="text-xs font-semibold mb-2 opacity-80">Superhero Universe Modes</div>
        <div id="gd-mode-grid" class="grid grid-cols-2 sm:grid-cols-3 gap-2.5"></div>
      </div>

      <div class="space-y-2.5">
        <div class="flex items-center justify-between text-xs">
          <span class="font-semibold opacity-80">FAQ Card Eye / Chest Framing</span>
          <span id="gd-eye-readout" class="font-mono" style="color: var(--u-accent);">50% 22%</span>
        </div>
        <div class="gd-u-card rounded-xl p-3 h-16 flex items-center">
          <div class="gd-hover-eye" style="opacity:0.85; transform:none;"></div>
          <span class="relative z-10 text-xs font-semibold">Live Sample FAQ Preview</span>
        </div>
        <div class="grid grid-cols-2 gap-3 text-[11px]">
          <label class="block"><span class="opacity-70">Horizontal</span><input id="gd-eye-x" type="range" min="0" max="100" class="w-full" /></label>
          <label class="block"><span class="opacity-70">Vertical</span><input id="gd-eye-y" type="range" min="0" max="100" class="w-full" /></label>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style="border-color: var(--u-border);">
        <div class="text-xs">
          <span class="font-semibold text-red-400">Clear Saved Questions Only</span>
          <span class="opacity-70 ml-1">(<span id="gd-q-count">0</span> saved — bookmarks stay safe)</span>
        </div>
        <div class="flex items-center gap-2">
          <button id="gd-clear-q" class="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-40">Clear Questions</button>
          <button id="gd-reset-look" class="px-3 py-1.5 rounded-xl border text-xs opacity-80 hover:opacity-100" style="border-color: var(--u-border);">Reset Default</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const grid = modal.querySelector("#gd-mode-grid");
  grid.innerHTML = Object.entries(window.GD_MODES).filter(([k]) => k !== "default").map(([k, m]) => `
    <button data-gd-mode="${k}" class="rounded-xl border p-2.5 text-left transition hover:scale-[1.02]" style="border-color: var(--u-border);">
      <div class="flex gap-1 mb-1.5">
        <span class="w-3.5 h-3.5 rounded-full" style="background:${m.colors[0]};"></span>
        <span class="w-3.5 h-3.5 rounded-full" style="background:${m.colors[1]};"></span>
      </div>
      <div class="font-bold text-xs">${m.name}</div>
      <div class="text-[10px] opacity-70">${m.tag}</div>
    </button>
  `).join("");

  const eyeX = modal.querySelector("#gd-eye-x");
  const eyeY = modal.querySelector("#gd-eye-y");
  const eyeOut = modal.querySelector("#gd-eye-readout");

  function syncSettings() {
    const mode = localStorage.getItem("gd_mode") || "default";
    const theme = localStorage.getItem("gd_theme") || "light";
    modal.querySelectorAll("[data-gd-mode]").forEach(b => {
      const on = b.dataset.gdMode === mode;
      b.style.borderColor = on ? "var(--u-accent)" : "var(--u-border)";
      b.style.boxShadow = on ? "0 0 0 2px var(--u-accent)" : "none";
    });
    modal.querySelectorAll("[data-gd-theme]").forEach(b => {
      const on = b.dataset.gdTheme === theme;
      b.style.borderColor = on ? "var(--u-accent)" : "var(--u-border)";
      b.style.boxShadow = on ? "0 0 0 2px var(--u-accent)" : "none";
    });
    const pos = localStorage.getItem("gd_eye_" + mode) || window.GD_MODES[mode].hoverPos;
    const [x, y] = pos.replace(/%/g, "").split(/\s+/);
    eyeX.value = parseInt(x, 10) || 50;
    eyeY.value = parseInt(y, 10) || 22;
    eyeOut.textContent = `${eyeX.value}% ${eyeY.value}%`;

    let arr = [];
    try { arr = JSON.parse(localStorage.getItem(GD_QUESTIONS_KEY)) || []; } catch {}
    const n = Array.isArray(arr) ? arr.length : 0;
    modal.querySelector("#gd-q-count").textContent = n;
    modal.querySelector("#gd-clear-q").disabled = n === 0;
  }

  const openSettings = () => { syncSettings(); modal.classList.remove("hidden"); modal.classList.add("flex"); };
  const closeSettings = () => { modal.classList.add("hidden"); modal.classList.remove("flex"); };

  modal.querySelector("#gd-close-settings").addEventListener("click", closeSettings);
  modal.addEventListener("click", e => { if (e.target === modal) closeSettings(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeSettings(); });

  modal.querySelectorAll("[data-gd-mode]").forEach(b =>
    b.addEventListener("click", () => {
      const m = b.dataset.gdMode;
      if (window.gdPlayTransition) {
        window.gdPlayTransition(m, () => { window.gdApplyMode(m); syncSettings(); });
      } else {
        window.gdApplyMode(m); syncSettings();
      }
    })
  );
  modal.querySelectorAll("[data-gd-theme]").forEach(b =>
    b.addEventListener("click", () => { window.gdApplyAppearance(b.dataset.gdTheme); syncSettings(); })
  );
  const saveEye = () => {
    const mode = localStorage.getItem("gd_mode") || "default";
    const pos = `${eyeX.value}% ${eyeY.value}%`;
    localStorage.setItem("gd_eye_" + mode, pos);
    document.documentElement.style.setProperty("--hover-pos", pos);
    eyeOut.textContent = pos;
  };
  eyeX.addEventListener("input", saveEye);
  eyeY.addEventListener("input", saveEye);

  modal.querySelector("#gd-clear-q").addEventListener("click", () => {
    if (!confirm("Delete only your saved questions? Bookmarks and themes stay safe.")) return;
    localStorage.removeItem(GD_QUESTIONS_KEY);
    syncSettings();
  });
  modal.querySelector("#gd-reset-look").addEventListener("click", () => {
    window.gdApplyAppearance("light");
    window.gdApplyMode("default");
    syncSettings();
  });

  const isHome = /\/(index\.html)?$/i.test(location.pathname);
  if (isHome) {
    const logoLink = document.querySelector("header a[href='settings.html'], header a[href='index.html']");
    if (logoLink) {
      logoLink.addEventListener("click", e => {
        e.preventDefault();
        openSettings();
      });
    }
  }
});