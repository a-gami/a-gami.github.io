// Dynamic layer, loaded only by dynamic.html (the "more dynamic" design option).
// Adds: an oscilloscope trace under the hero, a staggered hero entrance, cards
// that rise in as you scroll and tilt toward the cursor, a sliding tab underline,
// a fade between tabs, a slim header that appears once you scroll past the top,
// and a timeline line that fills in as you read down it.
// Everything respects "reduce motion": the page then stays still.

(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const cssVar = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const main = document.querySelector("main");
  const hero = document.querySelector("header.hero");
  const tabs = document.querySelector(".tabs");

  document.body.classList.add("dyn");
  if (!reduce) document.body.classList.add("dyn-motion");

  // ---------- 1. Draw a signal, see its spectrum ----------
  // The pad is a 10 ms window sampled 512 times (51.2 kHz), so FFT bins are
  // 100 Hz apart, shown up to 20 kHz on a log axis. Draw in the top panel
  // (time); drag bars in the bottom panel (frequency) to add or remove a tone,
  // which is the easy way to get high frequencies in without wiggling the mouse.
  const N = 512, BINS = 200, T_MS = 10, DF = 1000 / T_MS;     // DF = 100 Hz per bin
  const FLO = 80, FHI = 22000;                                  // log axis limits, Hz
  const logX = (f) => Math.log(f / FLO) / Math.log(FHI / FLO);  // Hz -> 0..1 across the panel
  const TICKS = [[100, "100"], [200, "200"], [500, "500"], [1000, "1k"], [2000, "2k"], [5000, "5k"], [10000, "10k"], [20000, "20 k"]];   // ticks() adds the unit: last label reads "20 kHz"
  const lab = document.createElement("section");
  lab.className = "fft-lab";
  lab.setAttribute("aria-label", "Signal sketchpad: draw a waveform to see its frequency spectrum");
  lab.innerHTML = `
    <div class="fft-head">
      <span class="fft-title">Draw a signal</span>
      <span class="fft-hint">draw in the top panel, or drag the bars below to add frequencies</span>
      <button type="button" class="fft-btn" data-act="sine">Sine</button>
      <button type="button" class="fft-btn" data-act="square">Square</button>
      <button type="button" class="fft-btn" data-act="clear">Clear</button>
    </div>
    <div class="fft-panel fft-time"><canvas></canvas><span class="fft-tag">x(t)</span></div>
    <div class="fft-axis fft-axis-t"></div>
    <div class="fft-panel fft-freq"><canvas></canvas><span class="fft-tag">|X(f)| · log f</span></div>
    <div class="fft-axis fft-axis-f"></div>`;
  hero.append(lab);   // sits beside the intro on wide screens (see .dyn .hero in dynamic.css)
  const timeBox = lab.querySelector(".fft-time"), freqBox = lab.querySelector(".fft-freq");
  const tc = timeBox.querySelector("canvas"), fc = freqBox.querySelector("canvas");
  const tx = tc.getContext("2d"), fx = fc.getContext("2d");

  // axis tick labels (HTML, so they use the page font)
  function ticks(el, marks, unit, title) {
    el.replaceChildren(...marks.map(([pos, text], i) => {
      const s = document.createElement("span");
      s.style.left = `${pos * 100}%`;
      s.className = i === 0 ? "first" : i === marks.length - 1 ? "last" : "";
      s.textContent = text;
      s.dataset.v = text;
      return s;
    }));
    el.lastChild.textContent += el.lastChild.textContent.endsWith("k") ? unit : ` ${unit}`;   // units on the last tick, plot-style
  }
  ticks(lab.querySelector(".fft-axis-t"), [0, 2, 4, 6, 8, 10].map((ms) => [ms / T_MS, String(ms)]), "ms");
  ticks(lab.querySelector(".fft-axis-f"), TICKS.map(([f, t]) => [logX(f), t]), "Hz");

  const sig = new Float32Array(N);
  const presets = {
    sine: (u) => 0.75 * Math.sin(2 * Math.PI * 4 * u),
    square: (u) => (Math.sin(2 * Math.PI * 3 * u) >= 0 ? 0.6 : -0.6),
    clear: () => 0,
  };
  const load = (name) => { for (let i = 0; i < N; i++) sig[i] = presets[name](i / N); };
  load("sine");    // starts as a clean 400 Hz sine

  // radix-2 FFT (N is a power of two); amp/phase hold bins 1..BINS
  const re = new Float32Array(N), im = new Float32Array(N);
  const amp = new Float32Array(BINS + 1), phs = new Float32Array(BINS + 1), shown = new Float32Array(BINS + 1);
  function fft() {
    let mean = 0;
    for (let i = 0; i < N; i++) mean += sig[i];
    mean /= N;
    for (let i = 0, j = 0; i < N; i++) {            // bit-reversed copy, DC removed
      re[j] = sig[i] - mean; im[j] = 0;
      let bit = N >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j |= bit;
    }
    for (let len = 2; len <= N; len <<= 1) {
      const ang = (-2 * Math.PI) / len, wr = Math.cos(ang), wi = Math.sin(ang);
      for (let s = 0; s < N; s += len) {
        let cr = 1, ci = 0;
        for (let q = 0; q < len / 2; q++) {
          const a = s + q, b = a + len / 2;
          const xr = re[b] * cr - im[b] * ci, xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi; re[a] += xr; im[a] += xi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
    for (let q = 1; q <= BINS; q++) { amp[q] = (2 / N) * Math.hypot(re[q], im[q]); phs[q] = Math.atan2(im[q], re[q]); }
  }
  // the signal can go past ±1 once tones are added; the views scale to fit
  const yScale = () => { let m = 1; for (let i = 0; i < N; i++) m = Math.max(m, Math.abs(sig[i])); return m; };
  const fScale = () => { let m = 1; for (let q = 1; q <= BINS; q++) m = Math.max(m, shown[q], amp[q]); return m; };

  function fit(c, box) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = box.clientWidth, h = box.clientHeight;
    c.width = w * dpr; c.height = h * dpr; c.style.width = w + "px"; c.style.height = h + "px";
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
    return [w, h];
  }
  let TW, TH, FW, FH, dirty = true;
  function sizeAll() { [TW, TH] = fit(tc, timeBox); [FW, FH] = fit(fc, freqBox); dirty = true; }

  function lines(ctx, w, h, xs, rows) {
    ctx.strokeStyle = cssVar("--line"); ctx.lineWidth = 1;
    xs.forEach((f) => { const x = Math.round(f * w) + 0.5; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); });
    for (let i = 1; i < rows; i++) { const y = Math.round((h * i) / rows) + 0.5; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }
  const binEdges = (q) => [logX((q - 0.5) * DF) * FW, logX((q + 0.5) * DF) * FW];
  function drawTime() {
    tx.clearRect(0, 0, TW, TH);
    lines(tx, TW, TH, [1, 2, 3, 4, 5, 6, 7, 8, 9].map((m) => m / T_MS), 4);
    const sc = yScale();
    tx.beginPath();
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1)) * TW, y = TH / 2 - (sig[i] / sc) * (TH / 2 - 5);
      i ? tx.lineTo(x, y) : tx.moveTo(x, y);
    }
    tx.strokeStyle = cssVar("--accent"); tx.lineWidth = 1.75; tx.lineJoin = "round"; tx.stroke();
  }
  let hoverBin = 0;
  function drawFreq() {
    fx.clearRect(0, 0, FW, FH);
    lines(fx, FW, FH, TICKS.map(([f]) => logX(f)), 2);
    const sc = fScale();
    for (let q = 1; q <= BINS; q++) {
      const h = Math.max(shown[q] > 0.004 ? 1 : 0, (shown[q] / sc) * (FH - 6));
      if (!h) continue;
      // a stem per bin, same width everywhere (log bins vary a lot in width)
      const [x0, x1] = binEdges(q), w = Math.max(1.5, Math.min(4, x1 - x0 - 1)), cx = (x0 + x1) / 2;
      fx.globalAlpha = q === hoverBin ? 1 : 0.9;
      fx.fillStyle = q === hoverBin ? cssVar("--text") : cssVar("--accent");
      fx.fillRect(cx - w / 2, FH - h, w, h);
    }
    fx.globalAlpha = 1;
  }

  // ---- draw in the time panel: fill every column between the last point and this one
  let last = null;
  function paint(e) {
    const r = tc.getBoundingClientRect(), sc = yScale();
    const i = Math.round(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * (N - 1));
    const v = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - 0.5) * 2.1)) * sc;
    if (last) {
      const [i0, v0] = last, n = Math.abs(i - i0);
      for (let s = 0; s <= n; s++) sig[i0 + Math.sign(i - i0) * s] = v0 + (v - v0) * (n ? s / n : 1);
    } else sig[i] = v;
    last = [i, v]; dirty = true;
  }
  tc.addEventListener("pointerdown", (e) => { tc.setPointerCapture(e.pointerId); last = null; paint(e); });
  tc.addEventListener("pointermove", (e) => { if (tc.hasPointerCapture(e.pointerId)) paint(e); });
  tc.addEventListener("pointerup", () => { last = null; });

  // ---- drag a bar in the frequency panel: set that tone's amplitude, keep its phase
  let dragBin = 0, dragScale = 1;
  function binAt(e) {
    const r = fc.getBoundingClientRect();
    const u = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    return Math.max(1, Math.min(BINS, Math.round((FLO * Math.pow(FHI / FLO, u)) / DF)));
  }
  function setTone(e) {
    const r = fc.getBoundingClientRect();
    const q = dragBin;
    const target = Math.max(0, Math.min(1, (r.bottom - e.clientY - 1) / (r.height - 6))) * dragScale;
    const a = amp[q], p = a > 1e-3 ? phs[q] : -Math.PI / 2;     // a new tone starts as a sine
    const d = target - a;
    for (let n = 0; n < N; n++) sig[n] += d * Math.cos((2 * Math.PI * q * n) / N + p);
    fft(); dirty = true;
  }
  fc.addEventListener("pointerdown", (e) => {
    fc.setPointerCapture(e.pointerId);
    dragBin = binAt(e); dragScale = fScale(); hoverBin = dragBin; setTone(e);
  });
  fc.addEventListener("pointermove", (e) => {
    if (fc.hasPointerCapture(e.pointerId)) setTone(e);
    else hoverBin = binAt(e);
    const f = hoverBin * DF;
    fc.title = `${f >= 1000 ? (f / 1000).toFixed(1) + " kHz" : f + " Hz"}: amplitude ${amp[hoverBin].toFixed(2)}`;
  });
  fc.addEventListener("pointerleave", () => { if (!dragBin) hoverBin = 0; });
  fc.addEventListener("pointerup", () => { dragBin = 0; });

  lab.addEventListener("click", (e) => {
    const b = e.target.closest(".fft-btn"); if (!b) return;
    load(b.dataset.act); dirty = true;
  });

  sizeAll();
  addEventListener("resize", sizeAll);
  new MutationObserver(() => { dirty = true; }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  (function loop() {
    if (dirty) { fft(); drawTime(); dirty = false; }
    for (let q = 1; q <= BINS; q++) {
      const d = amp[q] - shown[q];
      shown[q] = Math.abs(d) > 0.0005 && !reduce && !dragBin ? shown[q] + d * 0.35 : amp[q];
    }
    drawFreq();
    requestAnimationFrame(loop);
  })();

  if (reduce) return; // everything below is motion

  // ---------- 2. Things rise in as they scroll into view ----------
  const REVEAL = ".card, .pub, .research-item, .course-group, .skills-block, .section-head, .panel > h2, .panel-intro";
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  function arm(scopeEl) {
    scopeEl.querySelectorAll(REVEAL).forEach((n) => {
      if (n.classList.contains("reveal")) return;
      const sibs = n.parentElement ? [...n.parentElement.children] : [];
      n.style.setProperty("--d", `${(sibs.indexOf(n) % 2) * 80}ms`);
      n.classList.add("reveal");
      io.observe(n);
    });
  }
  arm(document);
  // re-arm when filters or tabs re-render content
  new MutationObserver(() => arm(document)).observe(main, { childList: true, subtree: true });

  // ---------- 3. Cards tilt toward the cursor ----------
  if (canHover) {
    main.addEventListener("pointermove", (e) => {
      const c = e.target.closest?.(".card");
      if (!c) return;
      const r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.setProperty("--rx", `${(-y * 6).toFixed(2)}deg`);
      c.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
      c.classList.add("tilting");
    }, { passive: true });
    main.addEventListener("pointerout", (e) => {
      const c = e.target.closest?.(".card");
      if (c && !c.contains(e.relatedTarget)) {
        c.classList.remove("tilting");
        c.style.removeProperty("--rx"); c.style.removeProperty("--ry");
      }
    });
  }

  // ---------- 4. Sliding tab underline + fade between tabs ----------
  const ink = document.createElement("span");
  ink.className = "tab-ink";
  tabs.append(ink);
  function moveInk(animate = true) {
    const sel = tabs.querySelector('[aria-selected="true"]');
    if (!sel) return;
    const label = sel.querySelector(".tab-label") || sel;
    ink.style.transition = animate ? "" : "none";
    ink.style.left = `${label.offsetLeft}px`;
    ink.style.width = `${label.offsetWidth}px`;
  }
  requestAnimationFrame(() => moveInk(false));
  addEventListener("resize", () => moveInk(false));
  new MutationObserver(() => moveInk()).observe(tabs, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
  document.querySelectorAll(".panel").forEach((p) => {
    new MutationObserver(() => {
      if (p.hidden) return;
      p.classList.remove("panel-in"); void p.offsetWidth; p.classList.add("panel-in");
    }).observe(p, { attributes: true, attributeFilter: ["hidden"] });
  });

  // ---------- 5. Slim header once you scroll past the top ----------
  const bar = document.createElement("div");
  bar.className = "minibar";
  const name = document.createElement("a");
  name.className = "minibar-name";
  name.href = "#top";
  name.textContent = (typeof PROFILE !== "undefined" && PROFILE.name) || document.title;
  name.onclick = (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };
  const nav = document.createElement("nav");
  [...tabs.querySelectorAll('a[role="tab"]')].forEach((t) => {
    const a = document.createElement("a");
    a.href = t.getAttribute("href");
    a.textContent = (t.querySelector(".tab-label") || t).textContent.trim();
    a.onclick = (e) => {
      e.preventDefault();
      location.hash = a.getAttribute("href");
      tabs.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    nav.append(a);
  });
  bar.append(name, nav);
  document.body.append(bar);
  const syncBar = () => nav.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("on", tabs.querySelector(`a[href="${a.getAttribute("href")}"]`)?.getAttribute("aria-selected") === "true"));
  syncBar();
  new MutationObserver(syncBar).observe(tabs, { attributes: true, subtree: true, attributeFilter: ["aria-selected"] });
  new IntersectionObserver(([e]) => bar.classList.toggle("show", !e.isIntersecting && e.boundingClientRect.top < 0))
    .observe(hero);

  // ---------- 6. Timeline line fills in as you read ----------
  let ticking = false;
  function fill() {
    ticking = false;
    const line = innerHeight * 0.35;
    document.querySelectorAll(".year-group").forEach((g) => {
      const r = g.getBoundingClientRect();
      const f = Math.max(0, Math.min(1, (line - r.top - 36) / Math.max(1, r.height - 36)));
      g.style.setProperty("--fill", f.toFixed(3));
    });
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(fill); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  new MutationObserver(queue).observe(main, { childList: true, subtree: true });
  queue();
})();
