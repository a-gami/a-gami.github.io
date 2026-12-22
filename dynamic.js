// Dynamic layer, loaded only by dynamic.html (the "more dynamic" design option).
// Adds: a belt of PCBs under the intro, a staggered hero entrance, cards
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

  // ---------- 0. Belt of PCBs sliding across the screen under the intro ----------
  // Each board is a background-free photo (images/belt). Every board body is the same height;
  // parts that hang off the board (ESP32 antennas, connectors) stick out past it.
  // Clicking a board scrolls to its project card and highlights it.
  // [file, board width, board height, photo width, photo height, photo offset x, photo offset y] in px
  const BOARDS = [
    ["gce-power", 131.0, 90.0, 134.9, 90.9, -1.5, -0.4],
    ["mtv3-front", 89.9, 90.0, 99.8, 105.7, -8.3, -12.2],
    ["matcha", 108.5, 90.0, 109.9, 92.8, -0.7, -1.7],
    ["blt-imu", 82.4, 67.5, 84.2, 71.4, -1.4, -1.4],
    ["gce-main", 90.1, 90.0, 90.4, 90.6, -0.1, -0.3],
    ["mtv3-back", 90.1, 90.0, 90.8, 101.0, -0.2, -10.6],
    ["blt-main", 109.1, 90.0, 110.6, 92.1, -0.9, -0.2],
  ];
  const PROJECT_OF = { "gce-power": "gce", "gce-main": "gce", "mtv3-front": "space-drone", "mtv3-back": "space-drone",
    "matcha": "matcha-flow", "blt-imu": "baselinetech", "blt-main": "baselinetech" };
  const projectTitle = (id) => ((typeof PROJECTS !== "undefined" && PROJECTS.find((p) => p.id === id)) || {}).title || id;
  const belt = document.createElement("div");
  belt.className = "pcb-belt";
  belt.setAttribute("role", "group");
  belt.setAttribute("aria-label", "Boards I've built: choose one to jump to its project");
  const beltTrack = document.createElement("div");
  beltTrack.className = "pcb-track";
  const set = document.createDocumentFragment();
  BOARDS.forEach(([f, bw, bh, w, h, x, y]) => {
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "pcb";
    slot.dataset.project = PROJECT_OF[f];
    slot.setAttribute("aria-label", `Jump to ${projectTitle(PROJECT_OF[f])}`);
    slot.style.cssText = `width:${bw}px;height:${bh}px`;
    const img = document.createElement("img");
    img.src = `images/belt/${f}.png?v=2`;   // bump when the images change
    img.alt = "";
    img.decoding = "async";
    img.style.cssText = `width:${w}px;height:${h}px;left:${x}px;top:${y}px`;
    slot.append(img);
    set.append(slot);
  });
  beltTrack.append(set);
  belt.append(beltTrack);
  hero.after(belt);
  // repeat the set until it covers the screen twice over, then slide by exactly one set so it loops seamlessly
  const one = beltTrack.children.length;
  function fillBelt() {
    const setW = beltTrack.scrollWidth / (beltTrack.children.length / one);
    while (beltTrack.scrollWidth < innerWidth + setW * 1.05) {
      for (let i = 0; i < one; i++) {
        const copy = beltTrack.children[i].cloneNode(true);
        copy.tabIndex = -1;                       // keyboard users get each board once
        copy.setAttribute("aria-hidden", "true");
        beltTrack.append(copy);
      }
    }
    beltTrack.style.setProperty("--set", `${setW}px`);
    beltTrack.style.setProperty("--dur", `${setW / 28}s`);   // about 28 px per second
  }
  fillBelt();
  addEventListener("resize", fillBelt);

  // click a board: show the Experience tab (with every card), scroll to the project's card and light it up
  beltTrack.addEventListener("click", (e) => {
    const b = e.target.closest(".pcb"); if (!b) return;
    const id = b.dataset.project;
    const expTab = document.getElementById("tab-experience");
    if (expTab && expTab.getAttribute("aria-selected") !== "true") {   // tabs follow the URL hash
      addEventListener("hashchange", () => requestAnimationFrame(() => spotlight(id)), { once: true });
      location.hash = "experience";
    } else spotlight(id);
  });
  function spotlight(id) {
    let target = document.querySelector(`#timeline-experience a.card[href="#${id}"]`);
    if (!target) {   // a filter is hiding it: switch back to All
      const all = [...document.querySelectorAll("#filters button")].find((x) => x.textContent.trim() === "All");
      if (all) all.click();
      target = document.querySelector(`#timeline-experience a.card[href="#${id}"]`);
    }
    if (!target) return;
    target.classList.add("in");                 // skip its scroll-in animation
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    target.classList.remove("spotlight");
    void target.offsetWidth;                    // restart the glow if it's clicked again
    target.classList.add("spotlight");
    clearTimeout(target._spot);
    target._spot = setTimeout(() => target.classList.remove("spotlight"), 3200);
  }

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

  // ---------- 5b. Centred timeline: cards alternate sides across the whole timeline, not per year ----------
  function sides() {
    document.querySelectorAll("#timeline-experience .card").forEach((c, i) => c.classList.toggle("side-r", i % 2 === 1));
    document.querySelectorAll("#timeline-experience .year-group").forEach((g) =>
      g.classList.toggle("few", g.querySelectorAll(".card").length <= 2));
  }
  // Tuck each year up into the free space beside the year above it: the cards of one year may hang
  // below their year's box on the side the next year leaves empty, so nothing overlaps.
  const GAP = 22;
  const docTop = (el) => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };   // ignores the rise-in transform
  function tuck() {
    const groups = [...document.querySelectorAll("#timeline-experience .year-group")];
    groups.forEach((g) => { const gr = g.querySelector(".grid"); if (gr) gr.style.marginBottom = ""; });
    if (innerWidth < 761) return;
    const low = { l: -Infinity, r: -Infinity };   // lowest card bottom so far on each side
    groups.forEach((g, k) => {
      const cards = [...g.querySelectorAll(".card")];
      if (k > 0) {
        const prevGrid = groups[k - 1].querySelector(".grid");
        let shift = Infinity;
        cards.forEach((c) => {
          const side = c.classList.contains("side-r") ? "r" : "l";
          shift = Math.min(shift, docTop(c) - (low[side] + GAP));
        });
        shift = Math.max(0, Math.min(shift, prevGrid.offsetHeight - 90));
        if (shift > 0) prevGrid.style.marginBottom = `${-shift}px`;
      }
      cards.forEach((c) => {
        const side = c.classList.contains("side-r") ? "r" : "l";
        low[side] = Math.max(low[side], docTop(c) + c.offsetHeight);
      });
    });
  }
  function layout() { sides(); tuck(); }
  layout();
  const tl = document.getElementById("timeline-experience");
  if (tl) new MutationObserver(layout).observe(tl, { childList: true });
  addEventListener("resize", tuck);
  addEventListener("load", tuck);
  if (document.fonts) document.fonts.ready.then(tuck);

  // Hovering a card lights the stretch of line from its year down to the card, and the year itself
  const stem = document.createElement("div");
  stem.className = "stem";
  stem.setAttribute("aria-hidden", "true");
  document.body.append(stem);
  let lit = null;   // the card being pointed at
  function drawStem() {
    if (!lit || innerWidth < 761 || !lit.offsetParent) { stem.classList.remove("on"); return; }   // nothing lit, narrow layout, or the card's tab is hidden
    const pill = lit.closest(".year-group").querySelector(".year").getBoundingClientRect();
    const c = lit.getBoundingClientRect();
    const tick = c.top + 40, mid = pill.top + pill.height / 2;
    stem.style.left = `${pill.left + pill.width / 2}px`;   // fixed to the window, so it never makes the page longer
    stem.style.top = `${Math.min(tick, mid)}px`;
    stem.style.height = `${Math.abs(tick - mid)}px`;
    stem.classList.add("on");
  }
  function light(card) {
    if (lit === card) return;
    if (lit) { lit.closest(".year-group")?.classList.remove("hl"); lit.classList.remove("lit"); }
    lit = card;
    if (lit) { lit.closest(".year-group").classList.add("hl"); lit.classList.add("lit"); }
    drawStem();
  }
  if (tl) {
    tl.addEventListener("pointerover", (e) => light(e.target.closest(".card")));
    tl.addEventListener("pointerleave", () => light(null));
    tl.addEventListener("focusin", (e) => light(e.target.closest(".card")));
    tl.addEventListener("focusout", () => light(null));
  }
  addEventListener("scroll", () => { if (lit) drawStem(); }, { passive: true });
  addEventListener("hashchange", () => light(null));   // switching tabs clears the hover line   // the year label is sticky, so follow it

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
