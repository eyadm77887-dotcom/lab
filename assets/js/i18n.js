/* =========================================================
   Language layer — Arabic (default) / English
   The Arabic markup is the source. In English mode the site's
   own copy is swapped from EYAD.en, the document becomes
   lang="en" dir="ltr", and any Arabic that stays Arabic (novel
   titles, character names, quotes) is marked dir="rtl" inline.
   ========================================================= */
(function () {
  "use strict";
  var KEY = "eyad.lang";
  var D = window.EYAD;
  var EN = (D && D.en) || { ui: {}, books: {}, brand: {} };

  function lang() {
    try { return localStorage.getItem(KEY) === "en" ? "en" : "ar"; } catch (e) { return "ar"; }
  }
  function setLang(l) {
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }

  /* page titles + descriptions for the English build */
  var PAGES = {
    "index.html": { t: "Eyad's Literary Universe — EYAD'S UNIVERSE", d: "The official home of Eyad's three worlds: Where We Don't Reach (science fiction), Lost Horizon (adventure and mystery), and What Are You Waiting For (a human story). Read the books, enter the worlds, meet the characters." },
    "world-hayth.html": { t: "Where We Don't Reach — Eyad's Literary Universe", d: "The world of Where We Don't Reach: characters, quotes, a world map and every chapter, readable in full." },
    "world-lost.html": { t: "Lost Horizon — Eyad's Literary Universe", d: "The world of Lost Horizon: characters, quotes, a route map and every chapter, readable in full." },
    "world-matha.html": { t: "What Are You Waiting For — Eyad's Literary Universe", d: "The world of What Are You Waiting For: Haruto's story between Osaka and Tokyo, with characters, quotes and chapters." },
    "library.html": { t: "Library — Eyad's Literary Universe", d: "All three books in one place: read the novels in full and follow your reading progress." },
    "about.html": { t: "About the author — Eyad's Literary Universe", d: "Eyad, author and creative visionary: a short biography, the creative philosophy, and the three works." },
    "reader.html": { t: "Reader — Eyad's Literary Universe", d: "Read Eyad's novels in full, with your place and bookmarks saved." },
    "404.html": { t: "Page not found — Eyad's Literary Universe", d: "The page you are looking for does not exist." }
  };

  /* patterns that are cheaper as rules than as dictionary entries */
  var RULES = [
    [/^ص\s*(\d+)$/, "p. $1"],
    [/^(\d+)\s*صفحة$/, "$1 pages"],
    [/^عالم\s*([١٢٣])$/, function (m) { return "World " + ({ "١": 1, "٢": 2, "٣": 3 }[m[1]] || m[1]); }],
    [/^(.*?)\s*·\s*(\d+)\s*صفحة$/, function (m) { return translate(m[1]) + " · " + m[2] + " pages"; }]
  ];

  /* the books' own copy (blurbs, taglines, genres, map titles) joins the dictionary */
  (function mergeBooks() {
    var B = (window.EYAD && window.EYAD.books) || [];
    B.forEach(function (b) {
      var e = EN.books && EN.books[b.id];
      if (!e) return;
      if (b.blurb && e.blurb) EN.ui[b.blurb] = e.blurb;
      if (b.tagline && e.tagline) EN.ui[b.tagline] = e.tagline;
      if (b.genre && e.genre) EN.ui[b.genre] = e.genre;
      if (b.map && b.map.title && e.mapTitleEn) EN.ui[b.map.title] = e.mapTitleEn;
      if (b.map && b.map.sub && e.mapSubEn) EN.ui[b.map.sub] = e.mapSubEn;
    });
  })();

  var AR = /[\u0600-\u06FF]/;
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, CANVAS: 1, SVG: 1 };
  var orig = new WeakMap();

  function translate(str) {
    var key = str.trim();
    if (!key) return str;
    if (Object.prototype.hasOwnProperty.call(EN.ui, key)) {
      return str.replace(key, EN.ui[key]);
    }
    for (var i = 0; i < RULES.length; i++) {
      var m = key.match(RULES[i][0]);
      if (m) {
        var out = typeof RULES[i][1] === "function" ? RULES[i][1](m) : key.replace(RULES[i][0], RULES[i][1]);
        return str.replace(key, out);
      }
    }
    return str;
  }

  function walkText(root) {
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!n.nodeValue || !AR.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        while (p) { if (SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT; p = p.parentElement; }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var nodes = [], n;
    while ((n = tw.nextNode())) nodes.push(n);
    nodes.forEach(function (node) {
      if (!orig.has(node)) orig.set(node, node.nodeValue);
      node.nodeValue = translate(orig.get(node));
    });
  }

  function walkAttrs(root) {
    var SEL = "[placeholder],[aria-label],[title],[alt]";
    root.querySelectorAll(SEL).forEach(function (el) {
      ["placeholder", "aria-label", "title", "alt"].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var k = "data-ar-" + a;
        if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(a));
        var v = el.getAttribute(k);
        if (v && AR.test(v)) el.setAttribute(a, translate(v));
      });
    });
  }

  /* Arabic that stays Arabic inside the English page */
  function markArabic(root) {
    var els = root.querySelectorAll("h1,h2,h3,h4,p,span,a,li,b,i,em,strong,figcaption,cite,blockquote,div,dt,dd");
    els.forEach(function (el) {
      if (el.children.length) return;
      var txt = (el.textContent || "").trim();
      if (!txt) return;
      if (AR.test(txt) && !/[A-Za-z]{3}/.test(txt)) {
        el.setAttribute("dir", "rtl");
        el.setAttribute("lang", "ar");
      } else if (el.getAttribute("lang") === "ar" && !AR.test(txt)) {
        el.removeAttribute("dir"); el.removeAttribute("lang");
      }
    });
  }

  function brandSwap() {
    if (lang() !== "en") return;
    document.querySelectorAll("[data-brand]").forEach(function (el) {
      var k = el.getAttribute("data-brand");
      var v = EN.brand && EN.brand[k];
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-brand-html]").forEach(function (el) {
      var k = el.getAttribute("data-brand-html");
      var v = EN.brand && EN.brand[k];
      if (v) el.innerHTML = v;
    });
    var hero = document.querySelector(".hero__title");
    if (hero) hero.innerHTML = 'The literary worlds of <span data-brand="name">' + (EN.brand.name || "Eyad") + "</span>";
  }

  function headSwap() {
    if (lang() !== "en") return;
    var file = (location.pathname.split("/").pop() || "index.html");
    var p = PAGES[file];
    if (!p) return;
    document.title = p.t;
    ["description"].forEach(function () {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", p.d);
      var og = document.querySelector('meta[property="og:title"]');
      if (og) og.setAttribute("content", p.t);
      var od = document.querySelector('meta[property="og:description"]');
      if (od) od.setAttribute("content", p.d);
    });
  }

  function syncToggles() {
    var en = lang() === "en";
    document.querySelectorAll("[data-lang-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", en ? "التبديل إلى العربية" : "Switch to English");
      b.setAttribute("title", en ? "العربية" : "English");
      var lbl = b.querySelector("[data-lang-label]");
      if (lbl) lbl.textContent = en ? "ع" : "EN";
      b.classList.toggle("is-en", en);
    });
  }

  function apply() {
    var en = lang() === "en";
    var root = document.documentElement;
    root.setAttribute("lang", en ? "en" : "ar");
    root.setAttribute("dir", en ? "ltr" : "rtl");
    root.classList.toggle("lang-en", en);
    if (en) {
      headSwap();
      brandSwap();
      walkText(document.body);
      walkAttrs(document.body);
      markArabic(document.body);
    }
    syncToggles();
  }

  function toggle() {
    setLang(lang() === "en" ? "ar" : "en");
    location.reload();
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-lang-toggle]")) { e.preventDefault(); toggle(); }
  });

  window.EYADi18n = {
    lang: lang,
    apply: apply,
    t: function (s) { return lang() === "en" ? translate(s) : s; },
    book: function (b) {
      var e = EN.books && EN.books[b.id];
      if (lang() !== "en" || !e) return b;
      return Object.assign({}, b, {
        title: e.title || b.title,
        genre: e.genre || b.genre,
        tagline: e.tagline || b.tagline,
        blurb: e.blurb || b.blurb,
        firstChapter: e.firstChapter || b.firstChapter
      });
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", apply);
  } else { apply(); }
})();
