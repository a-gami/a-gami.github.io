// Renders the page from projects.js and photos.js. You shouldn't need to edit this file.

const $ = (id) => document.getElementById(id);
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};
const photosFor = (p) => (typeof PHOTOS !== "undefined" && PHOTOS[p.id]) || [];
const initials = (t) => t.split(/[\s:]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

// ---------- Profile ----------
document.title = `${PROFILE.name} — Portfolio`;
$("name").textContent = PROFILE.name;
$("title").textContent = PROFILE.title;
$("tagline").textContent = PROFILE.tagline;
$("location").textContent = PROFILE.location;
$("footer-name").textContent = PROFILE.name;
$("year").textContent = new Date().getFullYear();

PROFILE.links.forEach((l) => {
  const a = el("a", null, l.label);
  a.href = l.url;
  if (/^https?:/.test(l.url)) {
    a.target = "_blank"; a.rel = "noopener";
    a.classList.add("ext-link");
    a.setAttribute("aria-label", `${l.label} (opens in a new tab)`);
    const icon = el("span", "ext-icon");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
    a.append(icon);
  }
  $("links").append(a);
});

// Email: shown as text with a copy icon; clicking anywhere on it copies the address.
if (PROFILE.email) {
  const b = el("button", "copy-email");
  b.type = "button";
  b.title = "Copy email address";
  b.setAttribute("aria-label", `Copy email address ${PROFILE.email}`);
  b.append(el("span", "copy-text", PROFILE.email));
  const icon = el("span", "copy-icon");
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  b.append(icon);
  const status = el("span", "copy-status");
  status.setAttribute("role", "status");
  b.append(status);
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = el("textarea");
      ta.value = PROFILE.email;
      document.body.append(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    status.textContent = "Copied!";
    b.classList.add("copied");
    clearTimeout(b._t);
    b._t = setTimeout(() => { status.textContent = ""; b.classList.remove("copied"); }, 1800);
  };
  $("links").append(b);
}
PROFILE.skills.forEach((s) => $("skills").append(el("li", "chip", s)));

// ---------- Tabs ----------
const TABS = ["experience", "coursework", "research"];
let currentTab = "experience";
function showTab(name) {
  currentTab = name;
  TABS.forEach((t) => {
    $(`panel-${t}`).hidden = t !== name;
    $(`tab-${t}`).setAttribute("aria-selected", t === name);
  });
}

// ---------- Project grid ----------
// Cards are ordered by when each role or project ended (newest first), read
// from its "dates" text. "present" counts as ongoing and sorts to the top.
// Seasons end in: Spring = May, Summer = Aug, Fall = Dec.
const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
  spring: 5, summer: 8, fall: 12, winter: 2 };
const SEASON_START = { spring: 1, summer: 6, fall: 9, winter: 12 };
function parseDates(p) {
  const parts = String(p.dates || "").split(/\s*[–-]\s*/);
  const read = (s, start) => {
    const w = (s || "").toLowerCase().match(/[a-z]+|\d{4}/g) || [];
    const yr = +(w.find((x) => /^\d{4}$/.test(x)) || 0);
    const word = w.find((x) => /^[a-z]+$/.test(x)) || "";
    const key = word.slice(0, 3) in MONTHS && !(word in SEASON_START) ? word.slice(0, 3) : word;
    const mo = (start && SEASON_START[key]) || MONTHS[key] || (start ? 1 : 12);
    return { yr, mo, present: word === "present" };
  };
  const end = read(parts[parts.length - 1], false);
  const start = read(parts[0], true);
  if (!start.yr) start.yr = end.yr || p.year;
  const now = new Date();
  if (end.present) { end.yr = now.getFullYear(); end.mo = now.getMonth() + 1; }
  if (!end.yr) end.yr = p.year;
  return { endYear: end.yr, endKey: end.present ? Infinity : end.yr * 12 + end.mo, startKey: start.yr * 12 + start.mo };
}
PROJECTS.forEach((p) => Object.assign(p, parseDates(p)));
const projects = [...PROJECTS].sort((a, b) => b.endKey - a.endKey || b.startKey - a.startKey);
const filters = ["All", ...CATEGORIES];
let active = "All";

function renderFilters() {
  $("filters").replaceChildren(
    ...filters.map((t) => {
      const b = el("button", "filter", t);
      b.type = "button";
      b.setAttribute("aria-pressed", t === active);
      b.onclick = () => { active = t; renderFilters(); renderGrid(); };
      return b;
    })
  );
}

// ---------- Coursework & research extras ----------
if (typeof EDUCATION !== "undefined") $("education").textContent = EDUCATION;
COURSES.forEach((g) => {
  const box = el("div", "course-group");
  box.append(el("h3", "sub-h", g.group));
  const ul = el("ul", "course-list");
  g.items.forEach((c) => {
    const li = el("li");
    const up = c.match(/^(.*) \((Spring|Summer|Fall) (\d{4})\)$/); // planned/upcoming class
    const name = up ? up[1] : c;
    const mm = name.match(/^([A-Z]{2,5} \d{4}) · (.*)$/);
    if (mm) { li.append(el("span", "course-code", mm[1])); li.append(mm[2]); }
    else li.append(name);
    if (up) li.append(el("span", "upcoming", `${up[2]} ${up[3]}`));
    ul.append(li);
  });
  box.append(ul);
  $("courses").append(box);
});
(typeof RESEARCH !== "undefined" ? RESEARCH : []).forEach((r) => {
  const item = el("article", "research-item");
  if (r.posterThumb || r.poster) {
    const btn = el("button", "poster-btn");
    btn.type = "button";
    btn.setAttribute("aria-label", `Enlarge poster: ${r.title}`);
    const img = el("img");
    img.src = r.posterThumb || r.poster;
    img.alt = `Poster: ${r.title}`;
    img.loading = "lazy";
    btn.append(img);
    btn.append(el("span", "poster-hint", "Click to enlarge"));
    btn.onclick = () => openLightbox([{ src: r.poster || r.posterThumb }], 0);
    item.append(btn);
  }
  const body = el("div", "research-body");
  body.append(el("h3", null, r.title));
  if (r.meta) body.append(el("p", "pub-venue", r.meta));
  body.append(el("p", null, r.summary));
  if (r.presented) body.append(el("p", "presented", r.presented));
  if (r.pdf) {
    const a = el("a", "link-btn", "Full poster (PDF) ↗");
    a.href = r.pdf; a.target = "_blank"; a.rel = "noopener";
    const row = el("div", "link-row"); row.append(a); body.append(row);
  }
  item.append(body);
  $("research-items").append(item);
});
if (ORCID) { $("orcid").href = ORCID; $("orcid").hidden = false; }
PUBLICATIONS.forEach((p) => {
  const li = el("li", "pub");
  if (p.authors) {
    const a = el("p", "pub-authors");
    p.authors.split(/(A\. Gami)/).forEach((part) => a.append(part === "A. Gami" ? el("strong", null, part) : part));
    li.append(a);
  }
  const t = el(p.link ? "a" : "p", "pub-title", p.title);
  if (p.link) { t.href = p.link; t.target = "_blank"; t.rel = "noopener"; }
  li.append(t);
  li.append(el("p", "pub-venue", p.venue));
  if (p.note) li.append(el("p", "pub-venue", p.note));
  $("pubs").append(li);
});

function thumb(p, cls) {
  if (p.image) {
    const img = el("img", cls);
    img.src = p.image;
    img.alt = "";
    img.loading = "lazy";
    if (p.imagePos) img.style.objectPosition = p.imagePos;
    if (p.imageFit === "logo" || p.imageFit === "logo-large") img.classList.add("logo-fit");
    if (p.imageFit === "logo-large") img.classList.add("logo-large");
    return img;
  }
  const ph = el("div", `${cls} placeholder`);
  ph.append(el("span", null, initials(p.org || p.title)));
  return ph;
}

function card(p) {
  const a = el("a", "card");
  a.href = `#${p.id}`;
  a.append(thumb(p, "card-img"));
  const body = el("div", "card-body");
  body.append(el("h3", null, p.title));
  body.append(el("p", "card-org", p.org));
  if (p.dates) body.append(el("p", "dates", p.dates));
  a.append(body);
  return a;
}

function renderGrid() {
  const list = projects.filter((p) => active === "All" || (p.category || []).includes(active));
  renderTimeline("timeline-experience", list);
}

function renderTimeline(target, list) {
  const byYear = new Map();
  list.forEach((p) => {
    const y = p.endYear ?? p.year;
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y).push(p);
  });
  $(target).replaceChildren(
    ...[...byYear].map(([year, ps]) => {
      const li = el("li", "year-group");
      li.append(el("h3", "year", String(year)));
      const grid = el("div", "grid");
      ps.forEach((p) => grid.append(card(p)));
      li.append(grid);
      return li;
    })
  );
}

// ---------- Project detail (opens at #project-id) ----------
// Section heading with a little pixel sprite (camera for photos, reel for videos)
function galleryHeading(kind, text) {
  const h = el("h3", `gallery-h gallery-h-${kind}`);
  const make = window.Sprites && window.Sprites[kind];
  if (make) h.append(make());
  h.append(document.createTextNode(text));
  return h;
}

const dlg = $("detail");
const box = $("lightbox");

function renderDetail(p) {
  const c = $("detail-content");
  c.replaceChildren();
  if (p.banner) {
    const b = el("img", "detail-banner");
    b.src = p.banner;
    b.alt = p.org || "";
    c.append(b);
  }
  if (p.dates) c.append(el("p", "dates", p.dates));
  const h = el("h2", null, p.title);
  h.id = "detail-title";
  c.append(h);
  // role and org as separate spans so each can be edited on its own
  if (p.role || p.org) {
    const meta = el("p", "meta");
    [p.role, p.org].filter(Boolean).forEach((t, i) => {
      if (i) meta.append(" · ");
      meta.append(el("span", null, t));
    });
    c.append(meta);
  }
  // a "\n" in the summary starts a new paragraph
  (p.summary || "").split("\n").forEach((t) => c.append(el("p", "summary", t)));
  if (p.highlights?.length) {
    const ul = el("ul", "highlights");
    p.highlights.forEach((t) => ul.append(el("li", null, t)));
    c.append(ul);
  }
  if (p.slides?.length) {
    c.append(el("h3", "detail-section-h", p.slidesTitle || "Slides"));
    const wrap = el("div", "deck");
    const track = el("div", "deck-track");
    track.tabIndex = 0;
    track.setAttribute("aria-label", "Slides: scroll or use the arrows");
    const photos = p.slides.map((src) => ({ src }));
    p.slides.forEach((src, k) => {
      const img = el("img", "deck-slide");
      img.src = src;
      img.alt = `Slide ${k + 1} of ${p.slides.length}`;
      img.loading = "lazy";
      img.onclick = () => openLightbox(photos, k);
      track.append(img);
    });
    const count = el("span", "deck-count", `1 / ${p.slides.length}`);
    const go = (d) => track.scrollBy({ left: d * track.clientWidth, behavior: "smooth" });
    const prev = el("button", "deck-nav prev", "‹");
    const next = el("button", "deck-nav next", "›");
    prev.type = next.type = "button";
    prev.setAttribute("aria-label", "Previous slide");
    next.setAttribute("aria-label", "Next slide");
    prev.onclick = () => go(-1);
    next.onclick = () => go(1);
    track.addEventListener("scroll", () => {
      count.textContent = `${Math.round(track.scrollLeft / track.clientWidth) + 1} / ${p.slides.length}`;
    });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    });
    wrap.append(track, prev, next);
    c.append(wrap, el("p", "deck-hint", "Scroll or use the arrows · click a slide to enlarge"), count);
  }
  (p.sections || []).forEach((sec) => {
    c.append(el("h3", "detail-section-h", sec.heading));
    if (sec.text) c.append(el("p", "summary", sec.text));
    if (sec.bullets?.length) {
      const ul = el("ul", "highlights");
      sec.bullets.forEach((t) => ul.append(el("li", null, t)));
      c.append(ul);
    }
  });
  if (p.tags?.length) {
    const tl = el("ul", "chips small");
    p.tags.forEach((t) => tl.append(el("li", "chip", t)));
    c.append(tl);
  }
  if (p.links?.length) {
    const row = el("div", "link-row");
    p.links.forEach((l) => {
      const b = el("a", "link-btn", `${l.label} ↗`);
      b.href = l.url;
      b.target = "_blank";
      b.rel = "noopener";
      row.append(b);
    });
    c.append(row);
  }
  if (p.link) {
    const a = el("a", "more", p.linkLabel || "View project →");
    a.href = p.link;
    a.target = "_blank";
    a.rel = "noopener";
    c.append(a);
  }
  if (p.videos?.length) {
    c.append(galleryHeading("reel", `Videos (${p.videos.length})`));
    const g = el("div", "videos");
    p.videos.forEach((v) => {
      const fig = el("figure", "video");
      const vid = el("video");
      vid.src = v.src;
      if (v.poster) vid.poster = v.poster;
      vid.controls = true;
      vid.preload = "metadata";
      vid.playsInline = true;
      if (v.muted) { vid.muted = true; vid.defaultMuted = true; }
      // size the frame to the clip's own shape (tall phone video or wide)
      vid.addEventListener("loadedmetadata", () => {
        if (!vid.videoWidth) return;
        vid.style.aspectRatio = `${vid.videoWidth} / ${vid.videoHeight}`;
        fig.style.width = `${Math.round((320 * vid.videoWidth) / vid.videoHeight)}px`;
      });
      if (v.title) vid.setAttribute("aria-label", v.title);
      fig.append(vid);
      const cap = el("figcaption");
      if (v.title) cap.append(el("strong", null, v.title));
      if (v.caption) cap.append(el("span", null, v.caption));
      fig.append(cap);
      g.append(fig);
    });
    c.append(g);
  }
  const photos = photosFor(p);
  if (photos.length) {
    c.append(galleryHeading("camera", `Photos (${photos.length})`));
    const g = el("div", "gallery");
    photos.forEach((ph, i) => {
      const fig = el("figure");
      const btn = el("button", "gallery-btn");
      btn.type = "button";
      btn.setAttribute("aria-label", `Enlarge photo ${i + 1}`);
      const img = el("img");
      img.src = ph.src;
      img.alt = `${p.title}, photo ${i + 1}`;
      img.loading = "lazy";
      if (ph.fit === "contain") { img.classList.add("fit-contain"); fig.classList.add("wide"); }
      btn.append(img);
      btn.onclick = () => openLightbox(photos, i);
      fig.append(btn);
      fig.append(el("figcaption", null, String(i + 1)));
      g.append(fig);
    });
    c.append(g);
  }
}

function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  const p = projects.find((x) => x.id === id);
  if (TABS.includes(id)) showTab(id);
  if (id === "projects") showTab("experience"); // old links
  if (p) {
    showTab("experience");
    renderDetail(p);
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  } else if (dlg.open) {
    dlg.close();
  }
}

function closeDetail() {
  // go back to the tab the project lives on
  history.pushState("", document.title, `${location.pathname}${location.search}#${currentTab}`);
  if (dlg.open) dlg.close();
}

$("detail-close").onclick = closeDetail;
dlg.addEventListener("cancel", (e) => {
  e.preventDefault();
  // Esc with a photo open closes only the photo, not the project behind it
  if (box.open) box.close();
  else if (performance.now() - lbClosedAt > 300) closeDetail();
});
let lbClosedAt = -1e9;
box.addEventListener("close", () => { lbClosedAt = performance.now(); });
dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDetail(); });
window.addEventListener("hashchange", route);

// ---------- Lightbox ----------
let lbPhotos = [], lbIndex = 0;
function showLb() {
  const ph = lbPhotos[lbIndex];
  $("lightbox-img").src = ph.src;
  $("lightbox-img").alt = ph.caption || "";
  $("lightbox-caption").textContent = ph.caption || "";
  $("lightbox-caption").hidden = !ph.caption;
  $("lightbox-count").textContent = lbPhotos.length > 1 ? `${lbIndex + 1} / ${lbPhotos.length}` : "";
  const single = lbPhotos.length < 2;
  $("lightbox-prev").hidden = single;
  $("lightbox-next").hidden = single;
}
function openLightbox(photos, i) {
  lbPhotos = photos; lbIndex = i; showLb();
  box.showModal();
}
const step = (d) => { lbIndex = (lbIndex + d + lbPhotos.length) % lbPhotos.length; showLb(); };
$("lightbox-prev").onclick = () => step(-1);
$("lightbox-next").onclick = () => step(1);
$("lightbox-close").onclick = () => box.close();
box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
box.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

renderFilters();
renderGrid();
// Photo credits for borrowed images
const credits = PROJECTS.filter((p) => p.imageCredit).map((p) => p.imageCredit);
if (credits.length) $("credits").textContent = credits.join(" · ");

showTab("experience");
route();

// ---------- Light / dark theme ----------
(function () {
  const btn = $("theme-toggle");
  const root = document.documentElement;
  const sync = () => {
    const dark = root.dataset.theme === "dark";
    btn.querySelector(".theme-label").textContent = dark ? "Dark" : "Light";
    btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  };
  btn.onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    sync();
  };
  // Follow the device setting until the visitor picks one.
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) { root.dataset.theme = e.matches ? "dark" : "light"; sync(); }
  });
  sync();
})();

// ---------- Timeline: the year you're reading grows; years above it count as seen ----------
(() => {
  let ticking = false;
  function update() {
    ticking = false;
    const line = window.innerHeight * 0.35;
    document.querySelectorAll(".timeline").forEach((tl) => {
      const groups = [...tl.querySelectorAll(".year-group")];
      let active = null;
      groups.forEach((g) => { if (g.getBoundingClientRect().top <= line) active = g; });
      if (!active && groups.length) active = groups[0];
      let seen = true;
      groups.forEach((g) => {
        g.classList.toggle("active", g === active);
        g.classList.toggle("seen", seen && g !== active);
        if (g === active) seen = false;
      });
    });
  }
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  addEventListener("hashchange", queue);
  new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });
  queue();
})();
