// Pixel-art sprites for the three tabs. Each sprite is a 16x16 grid drawn
// as SVG squares; the moving parts animate only while the tab is hovered
// or keyboard-focused (see "Tab sprites" in style.css).

(function () {
  const SVGNS = "http://www.w3.org/2000/svg";
  const N = 16;

  function svg() {
    const s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("viewBox", `0 0 ${N} ${N}`);
    s.setAttribute("class", "sprite");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("shape-rendering", "crispEdges");
    return s;
  }
  function px(parent, x, y, fill, cls, style) {
    const r = document.createElementNS(SVGNS, "rect");
    r.setAttribute("x", x); r.setAttribute("y", y);
    r.setAttribute("width", 1); r.setAttribute("height", 1);
    r.setAttribute("fill", fill);
    if (cls) r.setAttribute("class", cls);
    if (style) r.setAttribute("style", style);
    parent.append(r);
    return r;
  }
  function group(parent, cls) {
    const g = document.createElementNS(SVGNS, "g");
    if (cls) g.setAttribute("class", cls);
    parent.append(g);
    return g;
  }

  // ---------- Experience: a little PCB with signals running down the traces ----------
  function pcb() {
    const s = svg();
    const board = "#2f6b45", edge = "#1f4a30", hole = "#173322";
    const copper = "#c9a24a", chip = "#1d1d1f", pin = "#c9a24a";
    for (let y = 1; y <= 14; y++) for (let x = 1; x <= 14; x++) {
      const isEdge = x === 1 || x === 14 || y === 1 || y === 14;
      px(s, x, y, isEdge ? edge : board);
    }
    [[2, 2], [13, 2], [2, 13], [13, 13]].forEach(([x, y]) => px(s, x, y, hole));

    // Layout: MCU off to the upper-left, a small IC (top right) and an SOIC
    // (lower right), a passive on the left edge. Every trace is its own run:
    // pin -> pin or pin -> pad, never touching another trace.
    const pad = copper;   // same color as the traces
    const traces = [
      { path: [[4, 3]], end: [4, 2] },                    // MCU top pin -> pad
      { path: [[7, 3], [8, 3]] },                         // MCU -> small IC (left pin)
      { path: [[9, 5]] },                                 // MCU -> small IC (bottom pin)
      { path: [[9, 8]] },                                 // MCU -> SOIC
      { path: [[7, 10], [8, 11], [9, 11]] },              // MCU -> SOIC (45° jog)
      { path: [[12, 5]] },                                // small IC -> LED
      { path: [], end: [2, 5] },                          // MCU left pins -> edge pads
      { path: [], end: [2, 8] },
      { path: [[4, 10], [4, 11]], end: [5, 12] },         // MCU bottom pin -> pad
      { path: [[13, 10]], end: [13, 11] },                // SOIC -> pad
    ];
    traces.forEach((t) => {
      t.path.forEach(([x, y]) => px(s, x, y, copper));
      if (t.end) px(s, t.end[0], t.end[1], pad);
    });

    const box = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) px(s, x, y, c); };
    // MCU (4x4) + pin 1 dot
    box(4, 5, 7, 8, chip);
    px(s, 4, 5, "#4a4a4e");
    [[4, 4], [7, 4], [4, 9], [7, 9], [3, 5], [3, 8], [8, 5], [8, 8]].forEach(([x, y]) => px(s, x, y, pin));
    // small IC (2x2)
    box(10, 3, 11, 4, "#2a2a2e");
    [[9, 3], [10, 5], [12, 4]].forEach(([x, y]) => px(s, x, y, pin));
    // SOIC (2x3)
    box(11, 8, 12, 10, "#2a2a2e");
    px(s, 11, 8, "#55555a");
    [[10, 8], [10, 10], [13, 9]].forEach(([x, y]) => px(s, x, y, pin));
    // resistor on the left edge
    px(s, 2, 10, "#8a5a32"); px(s, 2, 11, "#c08a4a");

    // pulse paths include the end pad so the signal lands somewhere
    const pulsePaths = traces.map((t) => [...t.path, ...(t.end ? [t.end] : [])]).filter((t) => t.length);

    // signal pulses
    const sig = group(s, "sig");
    pulsePaths.forEach((t, ti) =>
      t.forEach(([x, y], i) => px(sig, x, y, "#ffcf3a", "pulse", `animation-delay:${(i * 0.09 + ti * 0.07).toFixed(2)}s`))
    );
    // LED
    px(s, 12, 6, "#5a1a1a");
    px(s, 12, 6, "#ff4b4b", "led");
    return s;
  }

  // ---------- Coursework: a pencil writing lines on a sheet of paper ----------
  function paper() {
    const s = svg();
    const sheet = "#ffffff", shade = "#cfc5b6", rule = "#a9c4e0", margin = "#e39a9a", hole = "#9c9184";
    for (let y = 1; y <= 14; y++) for (let x = 2; x <= 12; x++) {
      const isEdge = x === 12 || y === 14;
      px(s, x, y, isEdge ? shade : sheet);
    }
    px(s, 12, 1, "transparent"); px(s, 11, 1, shade); px(s, 12, 2, shade); // folded corner
    for (let y = 2; y <= 13; y++) px(s, 4, y, margin);                     // margin line
    [3, 7, 11].forEach((y) => px(s, 2, y, hole));                           // binder holes
    const lines = [4, 7, 10, 13];
    lines.forEach((y) => { for (let x = 5; x <= 11; x++) px(s, x, y, rule); });

    // ink, written word by word (gaps between "words")
    const ink = group(s, "ink");
    const words = [[5, 6, 7, 9, 10], [5, 6, 8, 9, 10, 11], [5, 7, 8, 9]];
    const strokes = [];
    words.forEach((xs, li) => xs.forEach((x) => strokes.push([x, lines[li] - 1])));
    const step = 0.16, total = strokes.length * step + 0.8;
    // one keyframe set per stroke so all strokes share a single cycle
    let inkCSS = "";
    strokes.forEach(([x, y], i) => {
      px(ink, x, y, "#3b3f5c", `stroke stroke-${i}`);
      const on = ((i + 1) * step) / total * 100;
      inkCSS += `@keyframes ink-${i} { 0%, ${on.toFixed(2)}% { opacity: 0; } ${(on + 0.01).toFixed(2)}%, 94% { opacity: 1; } 100% { opacity: 0; } }
      .tabs a:hover .stroke-${i}, .tabs a:focus-visible .stroke-${i} { animation: ink-${i} ${total.toFixed(2)}s steps(1, end) infinite; }\n`;
    });
    addCSS(inkCSS);

    // pencil, drawn with its tip at (0,0) and moved to each stroke in turn
    const pencil = group(s, "pencil");
    [[0, 0, "#2b2b2b"], [1, -1, "#e8c39a"], [2, -2, "#f2c230"], [3, -3, "#f2c230"],
     [4, -4, "#f2c230"], [5, -5, "#b8b8b8"], [6, -6, "#e88a9a"]].forEach(([x, y, c]) => px(pencil, x, y, c));
    pencil.setAttribute("transform", `translate(${strokes[0][0]} ${strokes[0][1]})`);
    // keyframes for the pencil path, built from the stroke list
    const frames = strokes.map(([x, y], i) =>
      `${((i * step) / total * 100).toFixed(2)}% { transform: translate(${x}px, ${y}px); }`).join("\n");
    const last = strokes[strokes.length - 1];
    addCSS(`@keyframes pencil-write {\n${frames}\n100% { transform: translate(${last[0]}px, ${last[1]}px); }\n}
      .tabs a:hover .pencil, .tabs a:focus-visible .pencil { animation: pencil-write ${total.toFixed(2)}s steps(1, end) infinite; }`);
    pencil.style.transform = `translate(${strokes[0][0]}px, ${strokes[0][1]}px)`;
    pencil.removeAttribute("transform");
    return s;
  }

  // ---------- Research: a magnifying glass sweeping over a data sheet ----------
  function research() {
    const s = svg();
    const sheet = "#fbf8f1", shade = "#d9d2c5", text = "#b9b1a6", bar = "#9a4d4f", edge = "#8c8074";
    for (let y = 1; y <= 14; y++) for (let x = 1; x <= 11; x++) {
      px(s, x, y, x === 11 || y === 14 ? shade : sheet);
    }
    // outline so the sheet stands out on the light background
    for (let x = 1; x <= 11; x++) { px(s, x, 0, edge); px(s, x, 15, edge); }
    for (let y = 1; y <= 14; y++) { px(s, 0, y, edge); px(s, 12, y, edge); }
    [[2, 2, 7], [2, 4, 8], [2, 6, 5]].forEach(([x, y, w]) => { for (let i = 0; i < w; i++) px(s, x + i, y, text); });
    // little bar chart
    [[3, 3], [5, 5], [7, 2], [9, 4]].forEach(([x, h]) => { for (let i = 0; i < h; i++) px(s, x, 12 - i, bar, "bar"); });
    for (let x = 2; x <= 10; x++) px(s, x, 13, "#6b605a");

    // magnifier, drawn around (0,0) = lens centre
    const glass = group(s, "glass");
    const ring = "#4a1b1f", lens = "rgba(170, 210, 240, .45)", handle = "#5a4a40";
    const ringPx = [[-1, -2], [0, -2], [1, -2], [-2, -1], [2, -1], [-2, 0], [2, 0], [-2, 1], [2, 1], [-1, 2], [0, 2], [1, 2]];
    const lensPx = [[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
    lensPx.forEach(([x, y]) => px(glass, x, y, lens));
    ringPx.forEach(([x, y]) => px(glass, x, y, ring));
    [[2, 2], [3, 3], [4, 4]].forEach(([x, y]) => px(glass, x, y, handle));
    px(glass, -1, -1, "#ffffff", "glint");
    glass.style.transform = "translate(10px, 9px)";
    return s;
  }

  function addCSS(css) {
    const st = document.createElement("style");
    st.textContent = css;
    document.head.append(st);
  }

  // ---------- Small sprites: theme toggle and detail headings ----------
  function mini(cls) {
    const s = svg();
    s.setAttribute("class", `mini-sprite ${cls}`);
    return s;
  }
  const disc = (cx, cy, r) => (x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;

  // Sun: two sets of rays that take turns on hover so it twinkles
  function sun() {
    const s = mini("sun");
    const inSun = disc(7.5, 7.5, 4.1);
    for (let y = 3; y <= 12; y++) for (let x = 3; x <= 12; x++) {
      if (inSun(x, y)) px(s, x, y, (x + y < 13) ? "#f7c600" : "#e0a100");
    }
    const a = group(s, "ray-a"), b = group(s, "ray-b");
    [[7, 0], [8, 0], [7, 1], [8, 1], [7, 14], [8, 14], [7, 15], [8, 15],
     [0, 7], [0, 8], [1, 7], [1, 8], [14, 7], [14, 8], [15, 7], [15, 8]].forEach(([x, y]) => px(a, x, y, "#d18a00"));
    [[2, 2], [3, 3], [13, 2], [12, 3], [2, 13], [3, 12], [13, 13], [12, 12]].forEach(([x, y]) => px(b, x, y, "#d18a00"));
    return s;
  }

  // Moon: a plain crescent
  function moon() {
    const s = mini("moon");
    const full = disc(7.5, 8, 6), bite = disc(10.5, 5, 5);
    for (let y = 1; y <= 15; y++) for (let x = 1; x <= 14; x++) {
      if (full(x, y) && !bite(x, y)) {
        const rim = !full(x - 1, y) || !full(x, y + 1);
        px(s, x, y, rim ? "#cfc4a4" : "#efe6cc");
      }
    }
    px(s, 4, 10, "#cfc4a4"); px(s, 6, 12, "#cfc4a4");                     // craters
    return s;
  }

  // Camera: the flash fires while you hover the photo gallery
  function camera() {
    const s = mini("camera");
    const body = "#6e6e77", top = "#85858f", lens = disc(7.5, 9, 3.1), glass = disc(7.5, 9, 1.8);
    for (let y = 5; y <= 13; y++) for (let x = 1; x <= 14; x++) px(s, x, y, y === 5 ? top : body);
    for (let x = 5; x <= 9; x++) { px(s, x, 3, top); px(s, x, 4, top); }   // viewfinder hump
    px(s, 11, 4, "#9a4d4f"); px(s, 12, 4, "#9a4d4f");                       // shutter button
    for (let y = 5; y <= 13; y++) for (let x = 3; x <= 12; x++) {
      if (lens(x, y)) px(s, x, y, glass(x, y) ? "#4a7fb0" : "#1d1d1f");
    }
    px(s, 7, 8, "#cfe6ff");                                                  // glint
    px(s, 12, 7, "#e8e0c8");                                                 // flash window
    const f = group(s, "flash");
    [[12, 7, "#ffffff"], [13, 6, "#fff3b0"], [14, 5, "#fff3b0"], [11, 6, "#fff3b0"], [13, 8, "#fff3b0"], [15, 4, "#fff3b0"]]
      .forEach(([x, y, c]) => px(f, x, y, c));
    return s;
  }

  // Film reel: spokes step around and the film advances while you hover the videos
  function reel() {
    const s = mini("reel");
    const outer = disc(7, 7, 5.6), rim = disc(7, 7, 4.6);
    for (let y = 1; y <= 13; y++) for (let x = 1; x <= 13; x++) {
      if (outer(x, y)) px(s, x, y, rim(x, y) ? "#a4a4aa" : "#7a7a80");
    }
    px(s, 7, 7, "#3a3a3e");                                                  // hub
    const a = group(s, "holes-a"), b = group(s, "holes-b");
    [[7, 4], [10, 7], [7, 10], [4, 7]].forEach(([x, y]) => px(a, x, y, "#3a3a3e"));
    [[9, 5], [9, 9], [5, 9], [5, 5]].forEach(([x, y]) => px(b, x, y, "#3a3a3e"));
    for (let y = 12; y <= 14; y++) for (let x = 9; x <= 15; x++) px(s, x, y, "#3b2f2a");
    const sa = group(s, "sprk-a"), sb = group(s, "sprk-b");
    [9, 11, 13, 15].forEach((x) => { px(sa, x, 12, "#d8cdb8"); px(sa, x, 14, "#d8cdb8"); });
    [10, 12, 14].forEach((x) => { px(sb, x, 12, "#d8cdb8"); px(sb, x, 14, "#d8cdb8"); });
    return s;
  }

  // Swap the toggle's line icons for the pixel ones
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.querySelector("svg.sun")?.replaceWith(sun());
    toggle.querySelector("svg.moon")?.replaceWith(moon());
  }
  window.Sprites = { camera, reel };
  // A project opened from a direct link was drawn before this file loaded: add its sprites now
  document.querySelectorAll(".gallery-h-camera, .gallery-h-reel").forEach((h) => {
    if (!h.querySelector("svg")) h.prepend(h.classList.contains("gallery-h-camera") ? camera() : reel());
  });

  const makers = { experience: pcb, coursework: paper, research };
  Object.entries(makers).forEach(([name, make]) => {
    const tab = document.getElementById(`tab-${name}`);
    if (!tab) return;
    const label = document.createElement("span");
    label.className = "tab-label";
    label.textContent = tab.textContent.trim();
    tab.replaceChildren(make(), label);
  });
})();
