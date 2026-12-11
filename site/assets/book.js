// Turns the Doctrine's single long folio into a book with turnable leaves.
// The original <main class="folio"> stays in the page as the fallback for
// no-JS and print; this script paginates a copy of its content into fixed
// pages, binds them into leaves and turns them in 3D.

const main = document.querySelector("main.folio");
const root = main && main.closest(".root");
const wrap = main && main.querySelector(".wrap");

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const BOOK_TITLE = "The Doctrine";

function el(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

/* ---------- Units: the content, cut into pieces that pages are filled with ---------- */

// The folio is spaced for one tall sheet; pages need tighter spacing.
function tidy(node) {
  if (!(node instanceof HTMLElement)) return node;
  const s = node.style;
  if (parseFloat(s.marginTop) > 24) s.marginTop = "14px";
  if (parseFloat(s.paddingTop) > 24) s.padding = "10px 2px 0";
  if (s.maxWidth) s.maxWidth = "";
  return node;
}

let groupId = 0;
function unitsFor(node) {
  const clone = () => tidy(node.cloneNode(true));
  if (node.matches(".sec")) {
    return [{ node: clone(), keep: true, chapter: (node.querySelector(".sec-title") || node).textContent.trim() }];
  }
  if (node.matches("h3.sub, .sub-ep")) return [{ node: clone(), keep: true }];
  if (node.matches(".tbox") && node.querySelector("table tbody")) {
    const table = node.querySelector("table");
    const g = ++groupId;
    const make = () => {
      const box = tidy(node.cloneNode(false));
      const t = table.cloneNode(false);
      if (table.tHead) t.append(table.tHead.cloneNode(true));
      const tb = document.createElement("tbody");
      t.append(tb);
      box.append(t);
      return { outer: box, inner: tb };
    };
    return [...table.tBodies[0].rows].map((r) => ({ node: r.cloneNode(true), group: g, make }));
  }
  if (node.matches(".prose, .g2, .g3") || (node.matches(".panel") && node.querySelector(":scope > p.oath"))) {
    const g = ++groupId;
    const make = () => {
      const c = tidy(node.cloneNode(false));
      return { outer: c, inner: c };
    };
    return [...node.children].map((c) => ({ node: c.cloneNode(true), group: g, make }));
  }
  return [{ node: clone() }];
}

function buildUnits() {
  const units = [];
  for (const child of wrap.children) {
    if (child.matches("section.hero")) {
      units.push({ node: tidy(child.cloneNode(true)), breakBefore: true, breakAfter: true, kind: "title" });
      continue;
    }
    if (child.matches("nav")) {
      units.push({ node: tidy(child.cloneNode(true)), breakBefore: true, breakAfter: true, kind: "toc" });
      continue;
    }
    const isSection = child.matches("section");
    const parts = (isSection ? [...child.children] : [child]).flatMap(unitsFor);
    if (parts.length && isSection) {
      parts[0].breakBefore = true;
      parts[0].anchor = child.id || null;
    }
    units.push(...parts);
  }
  units.forEach((u, i) => (u.idx = i));
  return units;
}

/* ---------- Pages ---------- */

function contentPage() {
  const page = el("div", "page page-content", '<div class="page-head"></div><div class="page-body"></div><div class="page-foot"></div>');
  return { el: page, body: page.querySelector(".page-body"), items: [] };
}

function paginate(units, host) {
  const pages = [];
  let cur;
  const newPage = () => {
    cur = contentPage();
    host.append(cur.el);
    pages.push(cur);
  };
  const over = () => cur.body.scrollHeight > cur.body.clientHeight + 1;
  const place = (u) => {
    u.created = null;
    if (u.group) {
      if (cur.lastGroup !== u.group) {
        const c = u.make();
        cur.body.append(c.outer);
        cur.lastGroup = u.group;
        cur.lastInner = c.inner;
        u.created = c.outer;
      }
      cur.lastInner.append(u.node);
    } else {
      cur.body.append(u.node);
      cur.lastGroup = null;
    }
    cur.items.push(u);
  };
  const unplace = () => {
    const u = cur.items.pop();
    u.node.remove();
    if (u.created) u.created.remove();
    const prev = cur.items[cur.items.length - 1];
    if (prev && prev.group) {
      cur.lastGroup = prev.group;
      cur.lastInner = prev.node.parentNode;
    } else cur.lastGroup = null;
    return u;
  };

  newPage();
  let breakAfter = false;
  for (const u of units) {
    if ((u.breakBefore || breakAfter) && cur.items.length) newPage();
    breakAfter = !!u.breakAfter;
    place(u);
    if (!over()) continue;
    unplace();
    if (!cur.items.length) {
      place(u);
      cur.body.classList.add("page-scroll");
      continue;
    }
    // Headings go over with the text they introduce.
    const carry = [];
    while (cur.items.length > 1 && cur.items[cur.items.length - 1].keep) carry.unshift(unplace());
    newPage();
    for (const k of carry) place(k);
    place(u);
    if (over()) cur.body.classList.add("page-scroll");
  }

  // Numbers, running heads and anchors.
  const anchors = {};
  let chapter = "";
  pages.forEach((p, i) => {
    const n = i + 1;
    p.number = n;
    const opensChapter = p.items.find((u) => u.chapter);
    const special = p.items.some((u) => u.kind);
    if (opensChapter) chapter = opensChapter.chapter;
    const head = p.el.querySelector(".page-head");
    head.textContent = special || opensChapter ? "" : n % 2 === 0 ? BOOK_TITLE : chapter;
    p.el.querySelector(".page-foot").textContent = special && p.items[0].kind === "title" ? "" : String(n);
    p.el.setAttribute("aria-label", "Folio " + n);
    for (const u of p.items) if (u.anchor) anchors[u.anchor] = n;
  });

  // Page numbers in the contents.
  for (const p of pages) {
    p.el.querySelectorAll('.toc a[href^="#"]').forEach((a) => {
      const n = anchors[a.getAttribute("href").slice(1)];
      if (n) a.append(el("span", "toc-pg", String(n)));
    });
  }
  return { pages: pages.map((p) => p.el), anchors, firstUnits: pages.map((p) => p.items[0].idx) };
}

/* ---------- Covers and endpapers ---------- */

const sigilMini = () => {
  const m = main.querySelector(".mini");
  return m ? m.outerHTML : "";
};
const brandSigil = () => {
  const s = document.querySelector(".brand svg");
  return s ? s.outerHTML : "";
};
const cornerSvg = () => {
  const c = main.querySelector(".corner svg");
  return c ? c.outerHTML : "";
};
const corners = () =>
  ["tl", "tr", "bl", "br"].map((k) => `<span class="cover-corner cover-${k}" aria-hidden="true">${cornerSvg()}</span>`).join("");

function frontCover() {
  return el(
    "div",
    "page page-cover",
    `<div class="cover-tool" aria-hidden="true"></div>${corners()}
<div class="cover-inner">${sigilMini()}
<p class="cover-ed">Founding Doctrine · Second Edition</p>
<h2 class="cover-title">The Doctrine</h2>
<p class="cover-sub">of the Order of the Iron Flame</p></div>`,
  );
}

function backCover() {
  return el(
    "div",
    "page page-cover page-cover-back",
    `<div class="cover-tool" aria-hidden="true"></div>${corners()}
<div class="cover-inner"><div class="cover-sigil">${brandSigil()}</div>
<p class="cover-ed">❦ The forge is not cold ❦</p></div>`,
  );
}

function endpaper(plate) {
  const p = el("div", "page page-endpaper", '<svg class="endpaper-ground" aria-hidden="true"><rect width="100%" height="100%" fill="url(#diaper)"></rect></svg>');
  if (plate) {
    p.append(
      el(
        "div",
        "bookplate",
        `<p class="cap">Ex libris</p><p class="bp-name">The Order of the Iron Flame</p>
<p class="bp-line">Iron without flame becomes cold and rigid. Flame without iron becomes uncontrolled and destructive.</p>`,
      ),
    );
  }
  return p;
}

const blank = () => el("div", "page page-blank");

/* ---------- The book ---------- */

const stage = el("div", "book-stage");
const viewport = el("div", "book-viewport");
const book = el("div", "book");
book.setAttribute("role", "region");
book.setAttribute("aria-roledescription", "book");
book.setAttribute("aria-label", BOOK_TITLE);
const stackL = el("div", "book-stack book-stack-l");
const stackR = el("div", "book-stack book-stack-r");
const controls = el(
  "div",
  "book-controls",
  `<button class="btn" type="button" data-act="prev">‹ Turn back</button>
<p class="book-status" aria-live="polite"></p>
<button class="btn" type="button" data-act="next">Turn forward ›</button>`,
);
const hint = el("p", "book-hint", 'Turn with the arrow keys, a click on the page or a swipe. <button class="btn-quiet" type="button" data-act="contents">Contents</button>');
const measure = el("div", "book-measure");
measure.setAttribute("aria-hidden", "true");

let units = null;
let mode = "spread";
let leaves = [];
let seq = []; // what each sequence slot holds: {type, n}
let turned = 0;
let anchors = {};
let contentCount = 0;
let firstUnits = []; // index of the first unit on each content page
let size = { pw: 0, ph: 0 };

function computeSize() {
  const avail = root.clientWidth - 2 * parseFloat(getComputedStyle(root).paddingLeft || "0");
  const nav = root.querySelector(".nav");
  const top = nav ? nav.getBoundingClientRect().bottom + scrollY : 140;
  const spread = avail >= 860;
  let ph = Math.round(Math.min(880, Math.max(spread ? 560 : 540, innerHeight - top - 132)));
  let pw;
  if (spread) {
    pw = Math.min(Math.round(ph * 0.72), Math.floor((avail - 32) / 2));
    ph = Math.min(ph, Math.round(pw / 0.6));
  } else {
    pw = Math.min(Math.floor(avail), 520);
  }
  return { mode: spread ? "spread" : "single", pw, ph };
}

const maxTurn = () => (mode === "spread" ? leaves.length : leaves.length - 1);

function turnForContent(n) {
  // Sequence index of content page n, then the turn that shows it.
  const s = mode === "spread" ? n + 1 : n;
  return mode === "spread" ? Math.ceil(s / 2) : s;
}

function firstVisibleContent() {
  const slots = visibleSlots();
  for (const s of slots) if (seq[s] && seq[s].type === "content") return seq[s].n;
  return 0;
}

function visibleSlots() {
  if (mode === "spread") return [2 * turned - 1, 2 * turned].filter((s) => s >= 0 && s < seq.length);
  return [turned];
}

function bind() {
  const { pages, anchors: a, firstUnits: fu } = paginate(units.map((u) => ({ ...u, node: u.node.cloneNode(true) })), measure);
  anchors = a;
  firstUnits = fu;
  contentCount = pages.length;
  const slots = [];
  const items = [];
  const add = (page, type, n) => {
    items.push(page);
    slots.push({ type, n });
  };
  add(frontCover(), "cover");
  if (mode === "spread") add(endpaper(true), "endpaper");
  pages.forEach((p, i) => add(p, "content", i + 1));
  if (mode === "spread") {
    if (pages.length % 2) add(blank(), "blank");
    add(endpaper(false), "endpaper");
  }
  add(backCover(), "back");
  seq = slots;

  book.querySelectorAll(".bk-leaf").forEach((l) => l.remove());
  leaves = [];
  const leafCount = mode === "spread" ? items.length / 2 : items.length;
  for (let i = 0; i < leafCount; i++) {
    const leaf = el("div", "bk-leaf");
    const front = el("div", "face face-front");
    const back = el("div", "face face-back");
    if (mode === "spread") {
      front.append(items[2 * i]);
      back.append(items[2 * i + 1]);
    } else {
      front.append(items[i]);
      back.append(blank());
    }
    leaf.append(front, back);
    book.append(leaf);
    leaves.push(leaf);
  }
  measure.textContent = "";
}

function finalZ(i) {
  return i < turned ? i + 1 : leaves.length - i;
}

function layout(animate) {
  const L = leaves.length;
  book.classList.toggle("is-closed-front", mode === "spread" && turned === 0);
  book.classList.toggle("is-closed-back", mode === "spread" && turned === L);
  stackL.hidden = turned < 2;
  stackR.hidden = turned > L - 2;
  leaves.forEach((leaf, i) => {
    if (!leaf.classList.contains("turning")) leaf.style.zIndex = String(finalZ(i));
    leaf.classList.toggle("turned", i < turned);
    if (!animate) leaf.style.transitionDuration = "0ms";
    const front = leaf.children[0];
    const back = leaf.children[1];
    const frontShown = i === turned;
    const backShown = mode === "spread" && i === turned - 1;
    front.inert = !frontShown;
    back.inert = !backShown;
    front.setAttribute("aria-hidden", frontShown ? "false" : "true");
    back.setAttribute("aria-hidden", backShown ? "false" : "true");
  });
  if (!animate) {
    void book.offsetWidth;
    leaves.forEach((leaf) => (leaf.style.transitionDuration = ""));
  }
  status();
}

function status() {
  const L = leaves.length;
  const out = controls.querySelector(".book-status");
  let text;
  if (turned === 0) text = "The cover · turn to open the book";
  else if (turned >= maxTurn() && seq[seq.length - 1].type === "back" && visibleSlots().includes(seq.length - 1) && !visibleSlots().some((s) => seq[s].type === "content")) text = "The back cover";
  else {
    const nums = visibleSlots()
      .map((s) => seq[s])
      .filter((x) => x && x.type === "content")
      .map((x) => x.n);
    text = nums.length === 2 ? `Folios ${nums[0]}–${nums[1]} of ${contentCount}` : nums.length === 1 ? `Folio ${nums[0]} of ${contentCount}` : "The endpapers";
  }
  out.textContent = text;
  controls.querySelector('[data-act="prev"]').disabled = turned === 0;
  controls.querySelector('[data-act="next"]').disabled = turned >= maxTurn();
  const n = firstVisibleContent();
  const hash = n ? "#page-" + n : "";
  if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname + location.search);
  if (L === 0) out.textContent = "";
}

function goTo(target, animate = true) {
  target = Math.max(0, Math.min(maxTurn(), target));
  if (target === turned) return;
  const from = turned;
  turned = target;
  const fwd = target > from;
  const moving = [];
  if (fwd) for (let i = from; i < target; i++) moving.push(i);
  else for (let i = from - 1; i >= target; i--) moving.push(i);
  const quick = moving.length > 1;
  const dur = !animate || reduceMotion.matches ? 0 : quick ? 620 : 900;
  const step = quick ? Math.min(90, 900 / moving.length) : 0;
  moving.forEach((i, k) => {
    const leaf = leaves[i];
    const delay = dur ? Math.round(k * step) : 0;
    clearTimeout(leaf._done);
    leaf.style.transitionDuration = dur + "ms";
    leaf.style.transitionDelay = delay + "ms";
    leaf.style.setProperty("--turn-ms", dur + "ms");
    leaf.style.zIndex = String(leaves.length * 2 + k);
    leaf.classList.add("turning");
    leaf._done = setTimeout(() => {
      leaf.classList.remove("turning");
      leaf.style.transitionDelay = "";
      leaf.style.zIndex = String(finalZ(i));
    }, dur + delay + 40);
  });
  layout(true);
}

const next = () => goTo(turned + 1);
const prev = () => goTo(turned - 1);

function initialTurn() {
  const h = decodeURIComponent(location.hash.slice(1));
  const m = /^page-(\d+)$/.exec(h);
  if (m) return turnForContent(Math.min(contentCount, Math.max(1, +m[1])));
  if (h && anchors[h]) return turnForContent(anchors[h]);
  return 0;
}

// Where the reader is, as a position in the content rather than a folio
// number, so a re-bind at another page size opens at the same text.
function readingPosition() {
  const n = firstVisibleContent();
  return n ? { unit: firstUnits[n - 1] } : null;
}
function pageForUnit(idx) {
  let n = 1;
  firstUnits.forEach((f, i) => {
    if (f <= idx) n = i + 1;
  });
  return n;
}

function build(keep) {
  const s = computeSize();
  mode = s.mode;
  size = s;
  root.dataset.book = mode;
  root.style.setProperty("--pw", s.pw + "px");
  root.style.setProperty("--ph", s.ph + "px");
  bind();
  // Read the target before layout(): layout() rewrites the URL hash.
  const t = keep ? turnForContent(pageForUnit(keep.unit)) : initialTurn();
  turned = 0;
  layout(false);
  if (t) goTo(t, false);
}

/* ---------- Input ---------- */

controls.addEventListener("click", (e) => {
  const act = e.target.closest("[data-act]")?.dataset.act;
  if (act === "next") next();
  if (act === "prev") prev();
});
hint.addEventListener("click", (e) => {
  if (e.target.closest('[data-act="contents"]')) goTo(turnForContent(2));
});

let swiped = false;
let down = null;
function swipeStart(x, y) {
  down = { x, y };
  swiped = false;
}
function swipeEnd(x, y) {
  if (!down) return;
  const dx = x - down.x;
  const dy = y - down.y;
  down = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    swiped = true;
    dx < 0 ? next() : prev();
  }
}
// Touch uses touch events (they still end when the browser takes the gesture);
// mouse and pen use pointer events.
book.addEventListener("pointerdown", (e) => e.pointerType !== "touch" && swipeStart(e.clientX, e.clientY));
book.addEventListener("pointerup", (e) => e.pointerType !== "touch" && swipeEnd(e.clientX, e.clientY));
book.addEventListener("touchstart", (e) => e.touches.length === 1 && swipeStart(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
book.addEventListener("touchend", (e) => e.changedTouches.length && swipeEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY), { passive: true });
book.addEventListener("touchcancel", () => (down = null), { passive: true });

book.addEventListener("click", (e) => {
  if (swiped) {
    swiped = false;
    return;
  }
  const a = e.target.closest("a");
  if (a) {
    const href = a.getAttribute("href") || "";
    if (href.startsWith("#") && anchors[href.slice(1)]) {
      e.preventDefault();
      goTo(turnForContent(anchors[href.slice(1)]));
    }
    return;
  }
  if (e.target.closest("button, input, textarea, select")) return;
  if (String(getSelection() || "").length) return;
  const face = e.target.closest(".face");
  if (!face) return;
  if (face.classList.contains("face-back")) return prev();
  if (mode === "single") {
    const r = face.getBoundingClientRect();
    return e.clientX - r.left < r.width * 0.3 ? prev() : next();
  }
  next();
});

document.addEventListener("keydown", (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
  const k = e.key;
  if (k === "ArrowRight" || k === "PageDown") next();
  else if (k === "ArrowLeft" || k === "PageUp") prev();
  else if (k === "Home") goTo(0);
  else if (k === "End") goTo(maxTurn());
  else return;
  e.preventDefault();
});

addEventListener("hashchange", () => {
  const t = initialTurn();
  if (t !== turned) goTo(t);
});

let resizeTimer;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const s = computeSize();
    if (s.mode === size.mode && s.pw === size.pw && s.ph === size.ph) return;
    build(readingPosition());
  }, 220);
});

/* ---------- Start ---------- */

async function fontsReady() {
  if (!document.fonts) return;
  const faces = [
    '16px "EB Garamond"',
    'italic 16px "EB Garamond"',
    '16px "Pirata One"',
    '500 16px "Cormorant Garamond"',
    '600 16px "Cormorant Garamond"',
    '700 16px "Cormorant Garamond"',
    'italic 500 16px "Cormorant Garamond"',
    'italic 600 16px "Cormorant Garamond"',
  ];
  const all = Promise.all(faces.map((f) => document.fonts.load(f))).catch(() => {});
  await Promise.race([all, new Promise((r) => setTimeout(r, 3000))]);
}

async function start() {
  if (!main || !wrap) return;
  units = buildUnits();
  viewport.append(book);
  book.append(stackL, stackR);
  stage.append(viewport, controls, hint);
  main.before(stage);
  root.append(measure);
  main.hidden = true;
  root.classList.add("has-book");
  await fontsReady();
  build(null);
  // Fonts that arrive late change line lengths: bind the pages again.
  document.fonts &&
    document.fonts.addEventListener("loadingdone", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => build(readingPosition()), 120);
    });
}

start();
