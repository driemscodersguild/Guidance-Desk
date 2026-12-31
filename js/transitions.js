(function () {
  const CSS = `
    #gd-fx-layer{position:fixed;inset:0;z-index:2147483000;pointer-events:none;overflow:hidden}
    @keyframes gdScreenShake{0%,100%{transform:translate(0,0)}15%{transform:translate(-8px,6px)}30%{transform:translate(9px,-7px)}45%{transform:translate(-6px,-5px)}60%{transform:translate(7px,5px)}75%{transform:translate(-4px,3px)}}
    .gd-shake-now{animation:gdScreenShake 0.45s ease-in-out}
    @keyframes gdHulkShake{0%,100%{transform:translate(0,0)}12%{transform:translate(-14px,10px)}24%{transform:translate(15px,-12px)}36%{transform:translate(-12px,-9px)}48%{transform:translate(13px,10px)}60%{transform:translate(-10px,7px)}72%{transform:translate(9px,-6px)}85%{transform:translate(-5px,4px)}}
    .gd-shake-hulk{animation:gdHulkShake 0.72s ease-in-out}
    @keyframes gdWebWhip{0%{transform:translate(-100%,-100%) scale(0.4) rotate(-8deg);opacity:0}18%{opacity:1}48%{transform:translate(0,0) scale(1.18) rotate(0);opacity:1}62%{transform:translate(0,0) scale(1.2) rotate(0);opacity:1}100%{transform:translate(-105%,-105%) scale(0.35) rotate(-6deg);opacity:0}}
    @keyframes gdWebFlash{0%,100%{opacity:0}44%,58%{opacity:0.72}}
    @keyframes gdPortalSpin{0%{transform:translate(-50%,-50%) scale(0.05) rotate(0);opacity:0}30%{opacity:1}52%{transform:translate(-50%,-50%) scale(2.8) rotate(220deg);opacity:1}70%{transform:translate(-50%,-50%) scale(3.1) rotate(310deg);opacity:0.9}100%{transform:translate(-50%,-50%) scale(3.8) rotate(420deg);opacity:0}}
    @keyframes gdRepulsor{0%{opacity:0;transform:scale(0.2)}42%{opacity:1;transform:scale(1.8)}58%{opacity:0.95;transform:scale(2.2)}100%{opacity:0;transform:scale(2.8)}}
    @keyframes gdShieldFly{0%{transform:translate(-30vw,-20vh) scale(0.4) rotate(0);opacity:0}20%{opacity:1}50%{transform:translate(42vw,38vh) scale(2.6) rotate(420deg);opacity:1}100%{transform:translate(120vw,105vh) scale(1.1) rotate(840deg);opacity:0}}
    @keyframes gdShieldStreak{0%{transform:translate(-110%,-110%) rotate(32deg);opacity:0}48%{transform:translate(0,0) rotate(32deg);opacity:0.9}100%{transform:translate(110%,110%) rotate(32deg);opacity:0}}
    @keyframes gdMaskPop{0%{opacity:0;transform:translate(-50%,-50%) scale(0.65)}32%{opacity:1;transform:translate(-50%,-50%) scale(1.02)}62%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.3)}}
    @keyframes gdGammaWave{0%{transform:translate(-50%,-50%) scale(0.05);opacity:0}35%{opacity:0.95}55%{transform:translate(-50%,-50%) scale(2.4);opacity:0.9}100%{transform:translate(-50%,-50%) scale(3.5);opacity:0}}
    @keyframes gdBoomRing{0%,20%{opacity:0;transform:translate(-50%,-50%) scale(0.12)}46%{opacity:1;transform:translate(-50%,-50%) scale(1.55)}100%{opacity:0;transform:translate(-50%,-50%) scale(2.8)}}
    @keyframes gdCrackSpread{0%,22%{opacity:0;transform:translate(-50%,-50%) scale(0.35)}36%{opacity:1;transform:translate(-50%,-50%) scale(1)}66%{opacity:0.95;transform:translate(-50%,-50%) scale(1.08)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.25)}}
    @keyframes gdDoomGlitch{0%,100%{transform:translateX(0);opacity:0}20%{transform:translateX(-12px);opacity:0.85}38%{transform:translateX(10px);opacity:0.95}55%{transform:translateX(-8px);opacity:0.9}75%{transform:translateX(6px);opacity:0.5}}
    @keyframes gdSonicBlur{0%{transform:translate(-120%,20%) skewX(-24deg);opacity:0}45%{transform:translate(0,0) skewX(-24deg);opacity:0.96}60%{transform:translate(10%,-2%) skewX(-24deg);opacity:0.9}100%{transform:translate(130%,-20%) skewX(-24deg);opacity:0}}
    @keyframes gdCrestFlash{0%,24%{opacity:0;transform:translate(-50%,-50%) scale(0.35)}48%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}66%{opacity:0.95;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.7)}}
    @keyframes gdFade{0%{opacity:0}48%{opacity:0.88}100%{opacity:0}}
    @keyframes gdGothamFade{0%{opacity:0}22%,72%{opacity:0.96}100%{opacity:0}}
    @keyframes gdSignalSweep{0%{opacity:0;transform:translate(-50%,60%) rotate(-18deg) scale(0.7)}28%{opacity:1;transform:translate(-50%,0) rotate(0) scale(1)}68%{opacity:1;transform:translate(-50%,0) rotate(0) scale(1.06)}100%{opacity:0;transform:translate(-50%,-18%) rotate(6deg) scale(1.22)}}
    @keyframes gdBatSignal{0%{opacity:0;transform:translate(-50%,-50%) scale(0.5)}32%{opacity:1;transform:translate(-50%,-50%) scale(1)}64%{opacity:1;transform:translate(-50%,-50%) scale(1.08)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.65)}}
    @keyframes gdBatFly{0%{opacity:0;transform:translate(var(--sx),var(--sy)) scale(var(--sc)) rotate(var(--rot))}16%{opacity:1}82%{opacity:0.95}100%{opacity:0;transform:translate(var(--ex),var(--ey)) scale(calc(var(--sc)*1.65)) rotate(calc(var(--rot) + 12deg))}}
    @keyframes gdBatFlap{0%,100%{transform:scaleY(1)}50%{transform:scaleY(0.45)}}
    @keyframes gdBatRain{0%{transform:translate(0,-100vh);opacity:0}20%{opacity:0.4}100%{transform:translate(-18vw,110vh);opacity:0.1}}
  `;

  function ensureLayer() {
    if (!document.getElementById("gd-fx-style")) {
      const s = document.createElement("style");
      s.id = "gd-fx-style";
      s.textContent = CSS;
      document.head.appendChild(s);
    }
    let layer = document.getElementById("gd-fx-layer");
   if (!layer) {
      layer = document.createElement("div");
      layer.id = "gd-fx-layer";
      document.body.appendChild(layer);
    }
    layer.style.setProperty("position", "fixed", "important");
    layer.style.setProperty("inset", "0", "important");
    layer.style.setProperty("width", "100vw", "important");
    layer.style.setProperty("height", "100vh", "important");
    layer.style.setProperty("z-index", "2147483000", "important");
    layer.style.setProperty("pointer-events", "none", "important");
    layer.style.setProperty("display", "block", "important");
    layer.style.setProperty("opacity", "1", "important");
    return layer;
  }
  function webSVG() {
    const sp = [];
    for (let i = 0; i <= 14; i++) {
      const a = (i * 90) / 14 * Math.PI / 180;
      sp.push(`<line x1="0" y1="0" x2="${(Math.cos(a)*1400).toFixed(1)}" y2="${(Math.sin(a)*1400).toFixed(1)}" stroke="rgba(255,255,255,0.92)" stroke-width="3.2"/>`);
    }
    const rg = [120,220,340,470,610,760,920,1100,1280].map(r => {
      let d = "";
      for (let i = 0; i <= 14; i++) {
        const a = (i * 90) / 14 * Math.PI / 180;
        const x = (Math.cos(a)*r).toFixed(1), y = (Math.sin(a)*r).toFixed(1);
        if (!i) d += `M ${x} ${y}`;
        else {
          const p = ((i - 0.5) * 90) / 14 * Math.PI / 180;
          d += ` Q ${(Math.cos(p)*r*0.88).toFixed(1)} ${(Math.sin(p)*r*0.88).toFixed(1)} ${x} ${y}`;
        }
      }
      return `<path d="${d}" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="2.6"/>`;
    });
    return `<svg viewBox="0 0 1100 1100" preserveAspectRatio="none" style="width:130vmax;height:130vmax;filter:drop-shadow(0 0 10px rgba(239,68,68,0.85));">${sp.join("")}${rg.join("")}</svg>`;
  }

  function portalSVG() {
    let rays = "";
    for (let i = 0; i < 16; i++) rays += `<line x1="200" y1="20" x2="200" y2="55" stroke="#fde68a" stroke-width="3" transform="rotate(${i*22.5} 200 200)"/>`;
    return `<svg viewBox="0 0 400 400" style="width:48vmax;height:48vmax;filter:drop-shadow(0 0 28px #f59e0b);"><circle cx="200" cy="200" r="180" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="8" stroke-dasharray="18 8"/><circle cx="200" cy="200" r="145" fill="none" stroke="#fde68a" stroke-width="3"/><rect x="98" y="98" width="204" height="204" fill="none" stroke="#fbbf24" stroke-width="4" transform="rotate(45 200 200)"/><rect x="98" y="98" width="204" height="204" fill="none" stroke="#f97316" stroke-width="4"/><circle cx="200" cy="200" r="78" fill="rgba(251,191,36,0.35)" stroke="#fef08a" stroke-width="5"/>${rays}</svg>`;
  }

  function arcSVG() {
    let segs = "";
    for (let i = 0; i < 10; i++) segs += `<rect x="193" y="34" width="14" height="32" rx="3" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2" transform="rotate(${i*36} 200 200)"/>`;
    return `<svg viewBox="0 0 400 400" style="width:44vmax;height:44vmax;filter:drop-shadow(0 0 34px #38bdf8);"><circle cx="200" cy="200" r="176" fill="rgba(14,165,233,0.12)" stroke="#38bdf8" stroke-width="10"/><circle cx="200" cy="200" r="154" fill="none" stroke="#f59e0b" stroke-width="4" stroke-dasharray="20 12"/>${segs}<circle cx="200" cy="200" r="108" fill="rgba(56,189,248,0.22)" stroke="#bae6fd" stroke-width="6"/><polygon points="200,118 276,248 124,248" fill="rgba(224,242,254,0.35)" stroke="#e0f2fe" stroke-width="10" stroke-linejoin="round"/><circle cx="200" cy="200" r="36" fill="#e0f2fe" stroke="#38bdf8" stroke-width="8"/></svg>`;
  }

  function shieldSVG() {
    return `<svg viewBox="0 0 120 120" style="width:20vmax;height:20vmax;filter:drop-shadow(0 0 24px rgba(59,130,246,0.85));"><circle cx="60" cy="60" r="56" fill="#dc2626"/><circle cx="60" cy="60" r="43" fill="#f8fafc"/><circle cx="60" cy="60" r="30" fill="#dc2626"/><circle cx="60" cy="60" r="18" fill="#1d4ed8"/><polygon points="60,44 64.5,56 77,56 67,63.5 70.8,76 60,68.5 49.2,76 53,63.5 43,56 55.5,56" fill="#fff"/></svg>`;
  }

  function pantherSVG() {
    return `<svg viewBox="0 0 260 280" style="width:24vmax;height:26vmax;filter:drop-shadow(0 0 26px rgba(168,85,247,0.85));"><path d="M58,26 L94,68 L130,62 L166,68 L202,26 L212,118 L194,202 L154,256 L106,256 L66,202 L48,118 Z" fill="#090611" stroke="#a855f7" stroke-width="4"/><path d="M74,116 L116,132 L110,148 L70,136 Z" fill="#f3e8ff" stroke="#c084fc" stroke-width="3"/><path d="M186,116 L144,132 L150,148 L190,136 Z" fill="#f3e8ff" stroke="#c084fc" stroke-width="3"/><path d="M130,84 L130,190 M106,192 L130,210 L154,192 M88,76 L104,106 M172,76 L156,106" fill="none" stroke="#a855f7" stroke-width="3" opacity="0.85"/></svg>`;
  }

  function clawsSVG() {
    return `<svg viewBox="0 0 900 500" preserveAspectRatio="none" style="width:115vw;height:115vh;filter:drop-shadow(0 0 22px #a855f7);"><path d="M 60,40 C 260,125 500,205 830,290 C 520,235 280,155 52,64 Z" fill="#f5d0fe" stroke="#a855f7" stroke-width="4"/><path d="M 20,170 C 260,245 530,315 880,385 C 540,348 270,280 12,198 Z" fill="#f5d0fe" stroke="#a855f7" stroke-width="5"/><path d="M 75,305 C 295,365 545,425 845,470 C 540,450 285,395 66,330 Z" fill="#f5d0fe" stroke="#a855f7" stroke-width="4"/></svg>`;
  }

  function cracksSVG() {
    return `<svg viewBox="0 0 800 500" preserveAspectRatio="none" style="width:110vw;height:110vh;filter:drop-shadow(0 0 14px #10b981);"><g fill="none" stroke="#34d399" stroke-width="3.5" stroke-linecap="round"><polyline points="400,250 320,180 240,165 130,80"/><polyline points="400,250 480,175 590,145 710,50"/><polyline points="400,250 310,315 190,340 60,440"/><polyline points="400,250 510,320 620,350 750,450"/><polyline points="400,250 390,130 430,20"/><polyline points="400,250 415,380 370,490"/><polyline points="320,180 270,220 150,245"/><polyline points="480,175 530,225 680,250"/></g></svg>`;
  }

  function crestSVG() {
    return `<svg viewBox="0 0 260 220" style="width:28vmax;height:24vmax;filter:drop-shadow(0 0 30px rgba(250,204,21,0.9));"><polygon points="56,22 204,22 246,78 130,204 14,78" fill="#facc15" stroke="#dc2626" stroke-width="11" stroke-linejoin="round"/><polygon points="66,34 194,34 228,80 130,186 32,80" fill="none" stroke="#dc2626" stroke-width="4"/><path d="M180,62 C164,46 98,46 88,78 C78,108 170,104 166,134 C162,162 102,162 84,142" fill="none" stroke="#dc2626" stroke-width="22" stroke-linecap="round"/></svg>`;
  }
  function batPath(fill) {
    return `<svg viewBox="0 0 64 36" style="width:100%;height:100%;overflow:visible;"><path d="M32,4 C30,10 27,11 25,11 C22,7 19,6 15,6 C10,6 4,10 1,18 C8,16 14,19 16,26 C21,21 26,22 32,32 C38,22 43,21 48,26 C50,19 56,16 63,18 C60,10 54,6 49,6 C45,6 42,7 39,11 C37,11 34,10 32,4 Z" fill="${fill}"/></svg>`;
  }

  function batmanFX() {
    let bats = "", rain = "";
    for (let i = 0; i < 18; i++) {
      const l = i % 2 === 0;
      const sx = l ? -18 - Math.random() * 14 : 112 + Math.random() * 16;
      const ex = l ? 115 + Math.random() * 18 : -18 - Math.random() * 16;
      const sy = 10 + Math.random() * 82, ey = sy + (Math.random() * 34 - 24);
      const sc = (0.45 + Math.random() * 0.95).toFixed(2);
      const rot = ((l ? -1 : 1) * (6 + Math.random() * 14)).toFixed(1);
      const sz = Math.round(48 + Math.random() * 72);
      bats += `<div style="position:absolute;top:0;left:0;width:${sz}px;height:${Math.round(sz*0.56)}px;--sx:${sx}vw;--sy:${sy}vh;--ex:${ex}vw;--ey:${ey}vh;--sc:${sc};--rot:${rot}deg;animation:gdBatFly 0.95s ${(Math.random()*0.3).toFixed(2)}s cubic-bezier(0.22,1,0.36,1) forwards;filter:drop-shadow(0 0 12px rgba(250,204,21,0.45));"><div style="width:100%;height:100%;animation:gdBatFlap ${(0.18+Math.random()*0.14).toFixed(2)}s ease-in-out infinite;">${batPath("#050608")}</div></div>`;
    }
    for (let i = 0; i < 24; i++) {
      rain += `<div style="position:absolute;top:-120px;left:${Math.round(Math.random()*120)}vw;width:1.5px;height:${Math.round(50+Math.random()*90)}px;background:linear-gradient(180deg,transparent,rgba(250,204,21,0.38));transform:rotate(14deg);animation:gdBatRain 0.78s ${(Math.random()*0.32).toFixed(2)}s linear forwards;"></div>`;
    }
    return `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 44%,#1f2937 0%,#090b10 52%,#020305 100%);animation:gdGothamFade 1.05s ease-in-out forwards;"></div>${rain}<div style="position:absolute;bottom:-12vh;left:50%;width:68vmax;height:120vh;background:conic-gradient(from 165deg at 50% 100%,transparent 0deg,rgba(250,204,21,0.48) 14deg,rgba(254,240,138,0.62) 16deg,transparent 32deg);filter:blur(10px);transform-origin:50% 100%;animation:gdSignalSweep 1.05s cubic-bezier(0.22,1,0.36,1) forwards;"></div><div style="position:absolute;top:46%;left:50%;width:32vmax;height:32vmax;border-radius:50%;background:radial-gradient(circle,#fef08a 0%,#facc15 58%,rgba(250,204,21,0.18) 85%,transparent 100%);box-shadow:0 0 100px 30px rgba(250,204,21,0.6);display:flex;align-items:center;justify-content:center;padding:5vmax;animation:gdBatSignal 1.05s cubic-bezier(0.22,1,0.36,1) forwards;">${batPath("#050608")}</div>${bats}`;
  }

  function fxHTML(mode) {
    const d = "0.85s";
    switch (mode) {
      case "spiderman":
        return `<div style="position:absolute;inset:0;background:radial-gradient(circle at 12% 12%,rgba(239,68,68,0.85),rgba(12,6,9,0.92) 70%);animation:gdWebFlash ${d} ease-in-out forwards;"></div><div style="position:absolute;top:-5vmax;left:-5vmax;transform-origin:0 0;animation:gdWebWhip ${d} cubic-bezier(0.22,1,0.36,1) forwards;">${webSVG()}</div>`;
      case "strange":
        return `<div style="position:absolute;inset:0;background:radial-gradient(circle,rgba(251,191,36,0.65),rgba(12,6,2,0.92) 72%);animation:gdFade ${d} ease-in-out forwards;"></div><div style="position:absolute;top:50%;left:50%;animation:gdPortalSpin ${d} cubic-bezier(0.22,1,0.36,1) forwards;">${portalSVG()}</div>`;
      case "ironman":
        return `<div style="position:absolute;inset:0;background:radial-gradient(circle,rgba(186,230,253,0.92) 0%,rgba(56,189,248,0.68) 28%,rgba(185,28,28,0.65) 68%,rgba(9,6,5,0.94) 95%);animation:gdFade ${d} ease-in-out forwards;"></div><div style="position:absolute;top:50%;left:50%;width:38vmax;height:38vmax;border-radius:50%;border:10px solid #38bdf8;box-shadow:0 0 60px #38bdf8,inset 0 0 40px #f59e0b;animation:gdBoomRing ${d} cubic-bezier(0.16,1,0.3,1) forwards;"></div><div style="position:absolute;top:50%;left:50%;animation:gdPortalSpin ${d} cubic-bezier(0.22,1,0.36,1) forwards;">${arcSVG()}</div>`;
      case "cap":
        return `<div style="position:absolute;inset:-40%;background:linear-gradient(90deg,transparent 25%,rgba(220,38,38,0.55) 40%,rgba(248,250,252,0.65) 50%,rgba(37,99,235,0.7) 60%,transparent 75%);animation:gdShieldStreak ${d} ease-in-out forwards;"></div><div style="position:absolute;top:0;left:0;animation:gdShieldFly ${d} cubic-bezier(0.25,0.8,0.25,1) forwards;">${shieldSVG()}</div>`;
      case "wakanda":
        return `<div style="position:absolute;inset:0;background:radial-gradient(circle,rgba(126,34,206,0.72),rgba(9,6,17,0.96) 72%);animation:gdFade ${d} ease-in-out forwards;"></div><div style="position:absolute;top:50%;left:50%;animation:gdMaskPop ${d} cubic-bezier(0.22,1,0.36,1) forwards;">${pantherSVG()}</div><div style="position:absolute;top:50%;left:50%;transform-origin:center;animation:gdCrackSpread ${d} cubic-bezier(0.16,1,0.3,1) forwards;">${clawsSVG()}</div>`;
      case "hulk":
        return `<div style="position:absolute;inset:0;background:radial-gradient(circle,#f0fdf4 0%,#4ade80 20%,#15803d 48%,rgba(88,28,135,0.88) 78%,#050d07 100%);animation:gdRepulsor ${d} cubic-bezier(0.16,1,0.3,1) forwards;"></div><div style="position:absolute;top:50%;left:50%;width:30vmax;height:30vmax;border-radius:50%;background:radial-gradient(circle,#fff 0%,#86efac 40%,transparent 72%);box-shadow:0 0 110px 40px #22c55e;animation:gdGammaWave ${d} cubic-bezier(0.16,1,0.3,1) forwards;"></div><div style="position:absolute;top:50%;left:50%;width:42vmax;height:42vmax;border-radius:50%;border:18px solid #4ade80;box-shadow:0 0 80px #22c55e,inset 0 0 55px #a855f7;animation:gdGammaWave ${d} 0.05s cubic-bezier(0.16,1,0.3,1) forwards;"></div><div style="position:absolute;top:50%;left:50%;width:28vmax;height:28vmax;border-radius:50%;border:12px solid #c084fc;box-shadow:0 0 60px #9333ea;animation:gdBoomRing ${d} 0.1s cubic-bezier(0.16,1,0.3,1) forwards;"></div>`;
      case "doomsday":
        return `<div style="position:absolute;inset:0;background:radial-gradient(circle,rgba(16,185,129,0.72),rgba(4,9,8,0.96) 70%);animation:gdFade ${d} ease-in-out forwards;"></div><div style="position:absolute;top:50%;left:50%;animation:gdCrackSpread ${d} cubic-bezier(0.16,1,0.3,1) forwards;">${cracksSVG()}</div><div style="position:absolute;top:50%;left:50%;width:36vmax;height:36vmax;border-radius:50%;border:10px solid #10b981;box-shadow:0 0 70px #10b981,inset 0 0 50px #064e3b;animation:gdBoomRing ${d} cubic-bezier(0.16,1,0.3,1) forwards;"></div><div style="position:absolute;top:0;bottom:0;left:50%;width:12px;margin-left:-6px;background:linear-gradient(180deg,transparent,#6ee7b7,#ecfdf5,#10b981,transparent);box-shadow:0 0 42px #10b981;animation:gdDoomGlitch ${d} steps(5,end) forwards;"></div>`;
      case "superman":
        return `<div style="position:absolute;inset:-20%;background:linear-gradient(115deg,transparent 14%,rgba(220,38,38,0.82) 34%,rgba(250,204,21,0.86) 48%,rgba(37,99,235,0.9) 64%,transparent 82%);animation:gdSonicBlur ${d} cubic-bezier(0.22,1,0.36,1) forwards;"></div><div style="position:absolute;top:50%;left:50%;width:42vmax;height:42vmax;border-radius:50%;border:10px solid rgba(255,255,255,0.92);box-shadow:0 0 50px #facc15,inset 0 0 40px rgba(37,99,235,0.7);animation:gdBoomRing ${d} cubic-bezier(0.16,1,0.3,1) forwards;"></div><div style="position:absolute;top:50%;left:50%;animation:gdCrestFlash ${d} cubic-bezier(0.22,1,0.36,1) forwards;">${crestSVG()}</div>`;
        case "batman":
        return batmanFX();
      default:
        return `<div style="position:absolute;inset:0;background:#faf7f2;animation:gdFade 0.55s ease-in-out forwards;"></div>`;
    }
  }

  let timers = [];
  window.gdPlayTransition = function (mode, onSwap) {
    timers.forEach(clearTimeout);
    timers = [];
    const layer = ensureLayer();
    layer.innerHTML = fxHTML(mode);
    if (mode === "hulk" || mode === "wakanda") {
      const cls = mode === "hulk" ? "gd-shake-hulk" : "gd-shake-now";
      document.body.classList.remove("gd-shake-now", "gd-shake-hulk");
      void document.body.offsetWidth;
      document.body.classList.add(cls);
    }
    const swapMs = mode === "default" ? 240 : 390;
    const endMs = mode === "default" ? 600 : 950;
    timers.push(setTimeout(() => { if (onSwap) onSwap(); }, swapMs));
    timers.push(setTimeout(() => {
      layer.innerHTML = "";
      document.body.classList.remove("gd-shake-now");
    }, endMs));
  };
})();