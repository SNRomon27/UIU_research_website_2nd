/* Builds every page from data.js. Group members do not need to edit this file. */
(function () {
  "use strict";

  var D = window.SITE;
  var main = document.getElementById("main");

  /* ---------- data.js has a mistake: say so instead of a blank page ---------- */
  if (!D) {
    if (main) {
      var where = window.__dataError ? " (around line " + window.__dataError.line + ")" : "";
      main.textContent = "";
      var box = document.createElement("div");
      box.className = "container problem";
      var h = document.createElement("h2");
      h.textContent = "The page content could not be loaded";
      var p = document.createElement("p");
      p.textContent = "There is probably a mistake in data.js" + where + ", such as a missing comma, quote or bracket. Open data.js on GitHub and check the last edit, or use History to restore the previous version.";
      box.appendChild(h); box.appendChild(p); main.appendChild(box);
    }
    return;
  }

  /* =====================================================================
     Helpers
     ===================================================================== */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var page = document.body.getAttribute("data-page");
  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var pi = D.pi;
  var G = D.group || {};

  // Build an element safely: text is always inserted as text, never as HTML.
  function el(tag, props, children) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      if (k === "class") { node.className = props[k]; }
      else if (k === "text") { node.textContent = props[k]; }
      else { node.setAttribute(k, props[k]); }
    });
    (children || []).forEach(function (c) {
      if (c == null) { return; }
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  // "Designing **low-power** circuits" -> text with <strong> around the starred words (no HTML is parsed).
  function mixText(node, str) {
    String(str || "").split(/\*\*(.+?)\*\*/).forEach(function (part, i) {
      if (!part) { return; }
      node.appendChild(i % 2 ? el("strong", { text: part }) : document.createTextNode(part));
    });
    return node;
  }
  function plain(str) { return String(str || "").replace(/\*\*/g, ""); }
  // Titles and overviews may contain _{...} for subscripts (e.g. "MoS_{2}"). Built as nodes, never parsed as HTML.
  function richText(node, str) {
    String(str || "").split(/_\{([^}]*)\}/).forEach(function (part, i) {
      if (!part) { return; }
      node.appendChild(i % 2 ? el("sub", { text: part }) : document.createTextNode(part));
    });
    return node;
  }
  function plainSub(str) { return String(str || "").replace(/_\{([^}]*)\}/g, "$1"); }
  function safeUrl(u) { return typeof u === "string" && /^https?:\/\//i.test(u.trim()) ? u.trim() : null; }
  // A file name inside "images", optionally in a sub-folder (e.g. "team/name.jpg"). No "..", no leading slash.
  function imgSrc(file) {
    var f = String(file || "");
    return /^[\w.\- ]+(\/[\w.\- ]+)*$/.test(f) && f.indexOf("..") === -1 ? "images/" + encodeURI(f) : "";
  }
  function visible(x) { return x && x.hidden !== true; }
  function paras(v) { return Array.isArray(v) ? v.filter(Boolean) : (v ? [v] : []); }
  function initials(name) {
    var cleaned = String(name || "");
    while (/^(?:Md|Mr|Ms|Mrs|Mst|Dr|Prof)\.?\s+/i.test(cleaned) || /^M\.\s+/.test(cleaned)) {
      cleaned = cleaned.replace(/^(?:(?:Md|Mr|Ms|Mrs|Mst|Dr|Prof)\.?|M\.)\s+/i, "");
    }
    var parts = cleaned.split(/\s+/).filter(Boolean);
    if (!parts.length) { return "?"; }
    return (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : "")).toUpperCase();
  }
  // A photo, or the person's initials when there is no photo (or it fails to load).
  function photo(name, file, cls, phCls, full) {
    var src = imgSrc(file);
    var ph = function () { return el("div", { class: phCls, "aria-hidden": "true", text: initials(name) }); };
    if (!src) { return ph(); }
    var img = el("img", { class: cls + (full ? " is-full" : ""), src: src, alt: "Photo of " + name, loading: "lazy" });
    img.addEventListener("error", function () { if (img.parentNode) { img.parentNode.replaceChild(ph(), img); } });
    return img;
  }
  // Lab members (names exactly as in MEMBERS) are shown a little bolder in author lists.
  function isMemberName(n) { return (D.members || []).some(function (m) { return m.name === n; }); }
  function authorList(authors) {
    var wrap = el("span");
    (authors || []).forEach(function (a, i) {
      if (i > 0) { wrap.appendChild(document.createTextNode(i === authors.length - 1 ? " and " : ", ")); }
      wrap.appendChild(a === pi.authorName ? el("span", { class: "is-pi", text: a }) : (isMemberName(a) ? el("span", { class: "is-member", text: a }) : document.createTextNode(a)));
    });
    return wrap;
  }
  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    if (!m) { return iso || ""; }
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(d);
  }
  function chev() { return el("span", { class: "chev", "aria-hidden": "true" }); }

  /* ---------- Icons (inline SVG, built safely) ---------- */
  var SVG_NS = "http://www.w3.org/2000/svg";
  var ICONS = {
    linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    uiu: "M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z",
    email: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
  };
  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function iconSvg(kind) {
    var svg = svgEl("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" });
    svg.appendChild(svgEl("path", { d: ICONS[kind] }));
    return svg;
  }
  // LinkedIn for everyone, UIU profile when given (faculty), email when a valid address is given.
  function profileIcons(o) {
    var kinds = [["linkedin", "LinkedIn", o.linkedin]];
    if (Object.prototype.hasOwnProperty.call(o, "uiu")) { kinds.push(["uiu", "UIU profile", o.uiu]); }
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(o.email || ""))) { kinds.push(["email", "Email", "mailto:" + o.email]); }
    var row = el("div", { class: "icons" }, kinds.map(function (k) {
      var isMail = k[0] === "email";
      var url = isMail ? k[2] : safeUrl(k[2]);
      var label = isMail ? "Email " + o.name : k[1] + " of " + o.name;
      if (!url) {
        var off = el("span", { class: "icon is-off", role: "img", "aria-label": label + " (not added yet)", title: k[1] + " (not added yet)" });
        off.appendChild(iconSvg(k[0]));
        return off;
      }
      var a = el("a", { class: "icon", href: url, "aria-label": label, title: isMail ? o.email : k[1] });
      if (!isMail) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
      a.appendChild(iconSvg(k[0]));
      return a;
    }));
    (o.links || []).forEach(function (l) {
      var u = safeUrl(l && l.url);
      if (u) { row.appendChild(el("a", { class: "btn btn-line btn-sm", href: u, target: "_blank", rel: "noopener", text: l.label || "Link" })); }
    });
    return row;
  }
  // Small animated line icons for the focus areas, chosen from the area's title:
  // transistor (devices), amplifier (analog), logic pulses (digital), antenna (RF), drop on a sensor (biomedical).
  function areaKind(title, i) {
    var t = String(title || "");
    if (/device/i.test(t)) { return "device"; }
    if (/digital/i.test(t)) { return "digital"; }
    if (/\bRF\b|microwave/i.test(t)) { return "rf"; }
    if (/bio|sensor/i.test(t)) { return "bio"; }
    if (/analog|mixed/i.test(t)) { return "analog"; }
    return ["analog", "device", "bio"][i % 3];
  }
  function focusIcon(i, title) {
    var svg = svgEl("svg", { class: "pillar-icon", viewBox: "0 0 64 40", fill: "none", stroke: "currentColor", "stroke-width": "2.2", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
    var kind = areaKind(title, i);
    if (kind === "device") {
      svg.appendChild(svgEl("rect", { x: "4", y: "24", width: "56", height: "12", rx: "2" }));
      svg.appendChild(svgEl("rect", { x: "8", y: "16", width: "12", height: "8", rx: "1.5" }));
      svg.appendChild(svgEl("rect", { x: "44", y: "16", width: "12", height: "8", rx: "1.5" }));
      svg.appendChild(svgEl("rect", { x: "24", y: "6", width: "16", height: "7", rx: "1.5", fill: "currentColor", stroke: "none", class: "anim-blink" }));
      svg.appendChild(svgEl("path", { d: "M32 13v6M20 21h24", class: "anim-dash" }));
    } else if (kind === "analog") {
      svg.appendChild(svgEl("path", { d: "M14 6v28l24-14z" }));
      svg.appendChild(svgEl("path", { d: "M3 13h11M3 27h11" }));
      svg.appendChild(svgEl("path", { d: "M38 20h5l3-9 4 16 3-7h9", class: "anim-dash" }));
    } else if (kind === "digital") {
      svg.appendChild(svgEl("path", { d: "M4 30h8V10h12v20h8V10h12v20h8V10h6", class: "anim-dash" }));
      [12, 32, 52].forEach(function (x, k) {
        var d = svgEl("circle", { cx: String(x + 6), cy: "36", r: "2", fill: "currentColor", stroke: "none", class: "anim-blink" });
        d.style.animationDelay = (k * 0.3) + "s"; svg.appendChild(d);
      });
    } else if (kind === "rf") {
      svg.appendChild(svgEl("path", { d: "M32 18v20M24 38h16M32 18l-6-10M32 18l6-10" }));
      [[10, 0], [16, 0.35], [22, 0.7]].forEach(function (r) {
        var a = svgEl("path", { d: "M" + (32 - r[0]) + " " + (18 - r[0] * 0.6) + "a" + r[0] + " " + r[0] + " 0 0 1 " + (2 * r[0]) + " 0", class: "anim-blink" });
        a.style.animationDelay = r[1] + "s"; svg.appendChild(a);
      });
    } else {
      svg.appendChild(svgEl("path", { d: "M18 3c0 0-11 12-11 19a11 11 0 0 0 22 0C29 15 18 3 18 3z" }));
      [[14, 22, 0], [21, 26, 0.4], [19, 17, 0.8]].forEach(function (c) {
        var dot = svgEl("circle", { cx: String(c[0]), cy: String(c[1]), r: "2", fill: "currentColor", stroke: "none", class: "anim-blink" });
        dot.style.animationDelay = c[2] + "s"; svg.appendChild(dot);
      });
      svg.appendChild(svgEl("path", { d: "M34 36h28" }));
      svg.appendChild(svgEl("path", { d: "M36 26h6l3-8 4 14 3-6h8", class: "anim-dash" }));
    }
    return svg;
  }

  /* =====================================================================
     Data
     ===================================================================== */
  var papers = (D.papers || []).filter(visible);
  var ongoing = papers.filter(function (p) { return p.type === "ongoing"; });
  var published = papers.filter(function (p) { return p.type === "published"; });
  var members = (D.members || []).filter(visible);
  var current = members.filter(function (m) { return m.status !== "alumni"; });
  var alumni = members.filter(function (m) { return m.status === "alumni"; });
  // Team groups: chosen from "group" in data.js, else from the role. Shared by the Home and Team pages.
  function groupOf(m) {
    if (m.isPi) { return "Supervisor"; }
    if (m.status === "alumni") { return "Alumni"; }
    if (m.group) { return m.group; }
    return /assistant/i.test(m.role || "") ? "Research Assistants" : "Undergraduate Researchers";
  }
  // Fixed order for the usual groups; any other custom group comes after the undergraduates and before Alumni.
  var GROUP_RANK = { "Supervisor": 0, "Research Associates": 0.5, "Research Assistants": 1, "Undergraduate Researchers": 2, "Alumni": 9 };
  function groupRank(g) { return g in GROUP_RANK ? GROUP_RANK[g] : 5; }
  var supervisor = { name: pi.name, role: pi.title + ", " + pi.department, bio: pi.bio, photo: pi.photo, linkedin: pi.linkedin, uiu: pi.uiu, email: pi.email, links: pi.links, isPi: true };
  // Newest first (by "date" when given, otherwise by year); same date keeps the order in data.js.
  var publishedSorted = published.map(function (p, i) { return { p: p, i: i, k: p.date || (String(p.year) + "-00-00") }; })
    .sort(function (a, b) { return b.k.localeCompare(a.k) || (a.i - b.i); })
    .map(function (x) { return x.p; });

  /* ---------- Publication helpers ---------- */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function kindOf(p) { return p.kind || "Journal article"; }
  function pubWhen(p) {
    var m = /^(\d{4})-(\d{2})/.exec(p.date || "");
    return m ? MONTHS[Number(m[2]) - 1] + " " + m[1] : String(p.year || "");
  }
  function doiOf(p) {
    var all = [p.url].concat((p.links || []).map(function (l) { return l && l.url; }));
    for (var i = 0; i < all.length; i++) {
      var m = /doi\.org\/(10\.\S+)/i.exec(String(all[i] || ""));
      if (m) { return m[1]; }
    }
    return "";
  }
  function citation(p) {
    var au = (p.authors || []).slice();
    var names = au.length > 1 ? au.slice(0, -1).join(", ") + ", and " + au[au.length - 1] : (au[0] || "");
    var venue = [p.venue, p.pages].filter(Boolean).join(", ");
    var doi = doiOf(p);
    return [names, "(" + (p.year || "") + ").", p.title + ".", venue ? venue + "." : "", doi ? "https://doi.org/" + doi : (safeUrl(p.url) || "")].filter(Boolean).join(" ");
  }
  function copyText(text, done) {
    var fallback = function () {
      var ta = el("textarea", { "aria-hidden": "true" });
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(ta); done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, fallback); }
    else { fallback(); }
  }
  // "Read more" appears only when the text is longer than its visible lines (call _fit after it is on the page).
  function clampToggle(textEl, label) {
    var btn = el("button", { class: "more-btn", type: "button", "aria-expanded": "false", hidden: "", text: label });
    btn.addEventListener("click", function () {
      var open = textEl.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Show less" : label;
    });
    btn._fit = function () { if (textEl.scrollHeight > textEl.clientHeight + 1) { btn.hidden = false; } };
    return btn;
  }
  function pubRow(p) {
    var url = safeUrl(p.url), venue = [p.venue, p.pages].filter(Boolean).join(", "), doi = doiOf(p), thumb = imgSrc(p.image);
    var fitters = [];
    var body = [
      el("p", { class: "pub-meta" }, [el("span", { class: "badge", text: kindOf(p) }), el("span", { class: "pub-when", text: pubWhen(p) })]),
      el("h3", { class: "pub-title" }, [url ? el("a", { href: url, target: "_blank", rel: "noopener", text: p.title }) : p.title]),
      el("p", { class: "pub-authors" }, [authorList(p.authors)]),
      venue ? el("p", { class: "pub-venue", text: venue }) : null,
      doi ? el("p", { class: "pub-doi" }, ["DOI: ", el("a", { href: "https://doi.org/" + doi, target: "_blank", rel: "noopener", text: doi })]) : null
    ];
    if (p.description) {
      var t = el("p", { class: "pub-abs-text", text: p.description });
      var more = clampToggle(t, "Read more");
      fitters.push(more);
      body.push(el("div", { class: "pub-abs" }, [t, more]));
    }
    var cite = el("button", { class: "btn btn-line btn-sm", type: "button", text: "Cite" });
    cite.addEventListener("click", function () {
      copyText(citation(p), function () { cite.textContent = "Citation copied"; setTimeout(function () { cite.textContent = "Cite"; }, 2000); });
    });
    body.push(el("div", { class: "pub-actions" }, [url ? el("a", { class: "btn btn-dark btn-sm", href: url, target: "_blank", rel: "noopener" }, ["View paper", chev()]) : null, cite]));
    var kids = [el("div", {}, body)];
    if (thumb) {
      var img = el("img", { class: "pub-thumb", src: thumb, alt: p.imageAlt || "First page of the paper", loading: "lazy" });
      var holder = url ? el("a", { class: "pub-thumb-link", href: url, target: "_blank", rel: "noopener", tabindex: "-1", "aria-hidden": "true" }, [img]) : img;
      img.addEventListener("error", function () { if (holder.parentNode) { holder.parentNode.classList.add("no-thumb"); holder.remove(); } });
      kids.push(holder);
    }
    var li = el("li", { class: "pub" + (thumb ? "" : " no-thumb") }, kids);
    li._fit = function () { fitters.forEach(function (b) { b._fit(); }); };
    return li;
  }
  // Where a project sits on the Ongoing page, taken from its status: "Accepted ..." -> accepted, "Under review" -> review, anything else -> ongoing.
  function stageOf(p) {
    var st = String(p.status || "");
    if (/accept/i.test(st)) { return "accepted"; }
    if (/review/i.test(st)) { return "review"; }
    return "ongoing";
  }
  // Ongoing project tile: picture, number and status, focus areas, title, one line, authors, "View details".
  // Serial number of each project inside its own segment (0-based): the first ongoing project is 01, the first project under review is 01, ...
  function serials(list) {
    var c = {};
    return list.map(function (p) { var k = stageOf(p); c[k] = (c[k] || 0) + 1; return c[k] - 1; });
  }
  // i = serial number inside the segment (0-based)
  function projectCard(p, i) {
    var src = imgSrc(p.image), num = (i < 9 ? "0" : "") + (i + 1);
    var btn = el("button", { class: "btn btn-dark btn-sm ptile-btn", type: "button" }, ["View details", chev()]);
    btn.addEventListener("click", function () { openProject(p, i); });
    var areas = p.areas || [];
    return el("article", { class: "ptile" + (src ? "" : " no-img"), id: "project-" + stageOf(p) + "-" + (i + 1), "data-stage": stageOf(p), "data-areas": areas.join("|"), "data-reveal": "" }, [
      el("div", { class: "ptile-media" }, [src ? el("img", { class: "ptile-img", src: src, alt: "", loading: "lazy" }) : null]),
      el("div", { class: "ptile-body" }, [
        el("p", { class: "ptile-meta" }, [
          el("span", { class: "ptile-num", text: num }),
          p.status ? el("span", { class: "ptile-status" + (stageOf(p) === "accepted" ? " is-accepted" : (stageOf(p) === "review" ? " is-review" : "")), text: p.status }) : null
        ]),
        areas.length ? el("p", { class: "ptile-tags" }, areas.map(function (a) { return el("span", { text: a }); })) : null,
        richText(el("h3", {}), p.title),
        p.description ? richText(el("p", { class: "ptile-desc" }), p.description) : null,
        el("p", { class: "ptile-authors" }, (p.authors || []).length ? [authorList(p.authors)] : [el("em", { text: "Authors to be added." })]),
        btn
      ])
    ]);
  }
  // "View details": a short overview of the project and who did what.
  var projDialog = null;
  function openProject(p, i) {
    if (!projDialog) {
      projDialog = el("dialog", { class: "profile-dialog project-dialog", "aria-labelledby": "pd-title" });
      projDialog.addEventListener("click", function (e) { if (e.target === projDialog) { projDialog.close(); } });
      document.body.appendChild(projDialog);
    }
    projDialog.textContent = "";
    var src = imgSrc(p.image), contrib = (p.contributions || []).filter(function (c) { return c && c.name; });
    var close = el("button", { class: "dialog-close", type: "button", "aria-label": "Close details", text: "\u00d7" });
    close.addEventListener("click", function () { projDialog.close(); });
    var people;
    if (contrib.length) {
      people = el("ul", { class: "pd-contrib" }, contrib.map(function (c) {
        return el("li", {}, [authorList([c.name]), c.role ? el("span", { class: "pd-role", text: c.role }) : null]);
      }));
    } else {
      people = el("div", {}, [
        (p.authors || []).length ? el("ol", { class: "pd-authors" }, p.authors.map(function (a) { return el("li", {}, [authorList([a])]); })) : null,
        el("p", { class: "pd-note", text: (p.authors || []).length ? "Each author's contribution will be added here." : "Authors to be added." })
      ]);
    }
    var links = (p.links || []).map(function (l) { var u = safeUrl(l && l.url); return u ? el("a", { class: "btn btn-line btn-sm", href: u, target: "_blank", rel: "noopener" }, [l.label || "Link", chev()]) : null; }).filter(Boolean);
    projDialog.appendChild(el("div", { class: "pd" }, [
      src ? el("img", { class: "pd-img", src: src, alt: "" }) : null,
      el("div", { class: "pd-body" }, [
        el("p", { class: "pd-meta" }, [el("span", { class: "pd-num", text: "Project " + (i < 9 ? "0" : "") + (i + 1) }), p.status ? el("span", { class: "status", text: p.status }) : null]),
        richText(el("h2", { id: "pd-title" }), p.title),
        p.venue ? el("p", { class: "pd-venue", text: p.venue }) : null,
        el("h3", { class: "pd-h", text: "Overview" }),
        el("div", { class: "pd-text" }, paras(p.overview || p.description).map(function (t) { return richText(el("p"), t); })),
        el("h3", { class: "pd-h", text: contrib.length ? "Author contributions" : "Authors" }),
        people,
        links.length ? el("div", { class: "pub-actions" }, links) : null
      ])
    ]));
    projDialog.appendChild(close);
    if (typeof projDialog.showModal === "function") { projDialog.showModal(); } else { projDialog.setAttribute("open", ""); }
  }
  function pillar(a, i) {
    return el("a", { class: "pillar", href: "ongoing.html", "data-reveal": "" }, [
      focusIcon(i, a.title),
      el("span", { class: "pillar-num", text: (i < 9 ? "0" : "") + (i + 1) }),
      el("h3", { text: a.title }),
      a.text ? el("p", { text: a.text }) : null
    ]);
  }

  // A person's own page: profile.html?m=<slug>. "View profile" opens it in a new tab.
  function slugOf(name) { return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }
  function profileUrl(m) { return "profile.html?m=" + encodeURIComponent(slugOf(m.name)); }
  function personCard(m) {
    var a = el("a", { class: "person-card", href: profileUrl(m), target: "_blank", rel: "noopener", title: "View profile of " + m.name + " (opens in a new tab)" }, [
      photo(m.name, m.photo, "person-photo", "person-ph", m.photoFull),
      el("p", { class: "person-name", text: m.name }),
      m.role ? el("p", { class: "person-role", text: m.role }) : null,
      el("p", { class: "person-more", text: "View profile" })
    ]);
    return el("li", { "data-reveal": "" }, [a]);
  }

  /* =====================================================================
     Animations: waves (hero), oscilloscope (About), reveal, pause switch
     ===================================================================== */
  var paused = false;
  try { paused = window.localStorage.getItem("animPaused") === "1"; } catch (e) { /* storage blocked */ }
  var animations = [];
  function setPaused(v) {
    paused = v;
    document.documentElement.classList.toggle("paused", v);
    try { window.localStorage.setItem("animPaused", v ? "1" : "0"); } catch (e) { /* ignore */ }
    var b = $("#pause-anim");
    if (b) { b.textContent = v ? "Play animations" : "Pause animations"; b.setAttribute("aria-pressed", String(v)); }
    animations.forEach(function (a) { a.kick(); });
  }

  // Draws on a canvas every frame while it is on screen and animations are running.
  function animateCanvas(canvas, draw) {
    var ctx = canvas.getContext("2d");
    if (!ctx) { return; }
    var w = 0, h = 0, onScreen = true, raf = 0, t0 = performance.now(), tPause = 0;
    function size() {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function frame(now) {
      raf = 0;
      var t = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      draw(ctx, w, h, reduced ? 2 : t);
      if (!reduced && !paused && onScreen) { raf = requestAnimationFrame(frame); }
      else { tPause = now; }
    }
    var api = { kick: function () { if (!raf) { if (tPause) { t0 += performance.now() - tPause; tPause = 0; } raf = requestAnimationFrame(frame); } } };
    size(); api.kick();
    window.addEventListener("resize", function () { size(); api.kick(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { onScreen = es[0].isIntersecting; if (onScreen) { api.kick(); } }).observe(canvas);
    }
    animations.push(api);
  }
  // Hero: a chip with circuit traces; signal pulses travel along the traces into the chip,
  // a nod to devices (the die), analog ICs (the traces) and sensors (signals coming in).
  var circuitLayout = null;
  function buildCircuit(w, h) {
    var seed = 11;
    function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    var narrow = w < 1000;   // below this the headline needs the full width, so the drawing is dimmed behind it
    var s = Math.max(110, Math.min(230, Math.min(w, h) * (narrow ? 0.34 : 0.3)));
    var cx = narrow ? w * 0.84 : w * 0.8, cy = narrow ? h * 0.3 : h * 0.4, half = s / 2;
    var minX = narrow ? 0 : w * 0.6;   // keep the traces out from under the headline on wide screens
    var traces = [];
    [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
      for (var i = 0; i < 6; i++) {
        var off = (i - 2.5) / 2.5 * half * 0.72;
        var x = cx + d[0] * half + (d[0] ? 0 : off), y = cy + d[1] * half + (d[1] ? 0 : off);
        var pts = [[x, y]];
        var l1 = 14 + rnd() * 50;
        x += d[0] * l1; y += d[1] * l1; pts.push([x, y]);
        var side = (off >= 0 ? 1 : -1), l2 = 20 + rnd() * 90;   // fan out, away from the chip's middle
        if (d[0]) { y += side * l2; } else { x += side * l2; }
        pts.push([x, y]);
        var l3 = 60 + rnd() * 340;
        x += d[0] * l3; y += d[1] * l3;
        if (x < minX) { x = minX; }
        pts.push([x, y]);
        var len = 0, cum = [0];
        for (var k = 1; k < pts.length; k++) { len += Math.abs(pts[k][0] - pts[k - 1][0]) + Math.abs(pts[k][1] - pts[k - 1][1]); cum.push(len); }
        traces.push({ pts: pts, cum: cum, len: len, speed: 0.10 + rnd() * 0.14, phase: rnd() * 3, out: rnd() < 0.25 });
      }
    });
    return { w: w, h: h, cx: cx, cy: cy, s: s, half: half, traces: traces, dim: narrow ? 0.3 : 1 };
  }
  function pointOn(tr, dist) {
    for (var k = 1; k < tr.pts.length; k++) {
      if (dist <= tr.cum[k]) {
        var a = tr.pts[k - 1], b = tr.pts[k], f = (dist - tr.cum[k - 1]) / ((tr.cum[k] - tr.cum[k - 1]) || 1);
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
    }
    return tr.pts[tr.pts.length - 1];
  }
  function drawCircuit(ctx, w, h, t) {
    if (!circuitLayout || circuitLayout.w !== w || circuitLayout.h !== h) { circuitLayout = buildCircuit(w, h); }
    var L = circuitLayout, dim = L.dim;
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    // traces and their end pads
    L.traces.forEach(function (tr) {
      ctx.beginPath();
      tr.pts.forEach(function (p, k) { if (k) { ctx.lineTo(p[0], p[1]); } else { ctx.moveTo(p[0], p[1]); } });
      ctx.strokeStyle = "rgba(246,240,233," + (0.13 * dim) + ")"; ctx.lineWidth = 1.2; ctx.stroke();
      var e = tr.pts[tr.pts.length - 1];
      ctx.beginPath(); ctx.arc(e[0], e[1], 3, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245,103,38," + (0.45 * dim) + ")"; ctx.stroke();
    });
    // pulses: travel along a trace (mostly into the chip), then rest for a moment
    L.traces.forEach(function (tr) {
      var cyc = (t * tr.speed + tr.phase) % 1.5;
      if (cyc > 1) { return; }
      var u = tr.out ? cyc : 1 - cyc;
      for (var j = 0; j < 5; j++) {
        var uj = u + (tr.out ? -1 : 1) * j * 0.012;
        if (uj < 0 || uj > 1) { continue; }
        var p = pointOn(tr, uj * tr.len), a = (1 - j / 5) * dim;
        ctx.beginPath(); ctx.arc(p[0], p[1], j ? 2 : 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245,103,38," + a + ")"; ctx.fill();
      }
      var p0 = pointOn(tr, u * tr.len);
      ctx.beginPath(); ctx.arc(p0[0], p0[1], 7, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(245,103,38," + (0.16 * dim) + ")"; ctx.fill();
    });
    // the chip: package, pins, die with a grid, softly glowing core
    var x0 = L.cx - L.half, y0 = L.cy - L.half, s = L.s, r = 10;
    ctx.save(); ctx.globalAlpha = dim;
    ctx.beginPath();
    ctx.moveTo(x0 + r, y0); ctx.arcTo(x0 + s, y0, x0 + s, y0 + s, r); ctx.arcTo(x0 + s, y0 + s, x0, y0 + s, r);
    ctx.arcTo(x0, y0 + s, x0, y0, r); ctx.arcTo(x0, y0, x0 + s, y0, r); ctx.closePath();
    ctx.fillStyle = "#171412"; ctx.fill();
    ctx.strokeStyle = "rgba(245,103,38,0.55)"; ctx.lineWidth = 1.5; ctx.stroke();
    var d = s * 0.22, ds = s - 2 * d;
    var glow = 0.16 + 0.1 * Math.sin(t * 1.6);
    var g = ctx.createRadialGradient(L.cx, L.cy, 0, L.cx, L.cy, s * 0.6);
    g.addColorStop(0, "rgba(245,103,38," + glow + ")"); g.addColorStop(1, "rgba(245,103,38,0)");
    ctx.fillStyle = g; ctx.fillRect(x0, y0, s, s);
    ctx.strokeStyle = "rgba(246,240,233,0.10)"; ctx.lineWidth = 1;
    for (var q = 1; q < 4; q++) {
      ctx.beginPath(); ctx.moveTo(x0 + d + ds * q / 4, y0 + d); ctx.lineTo(x0 + d + ds * q / 4, y0 + d + ds); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x0 + d, y0 + d + ds * q / 4); ctx.lineTo(x0 + d + ds, y0 + d + ds * q / 4); ctx.stroke();
    }
    ctx.strokeStyle = "rgba(243,178,78,0.6)"; ctx.strokeRect(x0 + d, y0 + d, ds, ds);
    ctx.fillStyle = "rgba(246,240,233,0.9)";
    ctx.font = "800 " + Math.round(s * 0.13) + "px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(String(G.name || "SDIC Lab").replace(/\s*Lab(oratory)?$/i, ""), L.cx, L.cy);
    ctx.restore();
  }
  // About: three oscilloscope channels (sine, heartbeat-like pulse, clock) drawn straight on the section's
  // background, over the same faint blueprint grid as the Ongoing page. They sit above the facts in the right
  // column, bleed off the right edge and fade out towards the text, so they read as part of the page.
  function drawScope(ctx, w, h, t) {
    var canvas = ctx.canvas, side = $("#about-side"), stats = $("#lab-stats");
    if (!side || !stats) { return; }
    var c = canvas.getBoundingClientRect(), sr = side.getBoundingClientRect(), st = stats.getBoundingClientRect();
    var wide = w >= 960;
    var x0 = wide ? sr.left - c.left - 120 : 0, x1 = w;
    var y0 = wide ? sr.top - c.top : sr.top - c.top - 10, y1 = st.top - c.top - 14;
    if (y1 - y0 < 120) { return; }
    var rw = x1 - x0, rh = y1 - y0;
    ctx.save();
    ctx.beginPath(); ctx.rect(x0, y0, rw, rh); ctx.clip();
    // grid
    ctx.strokeStyle = "rgba(179,68,14,0.09)"; ctx.lineWidth = 1;
    for (var gx = Math.floor(x0 / 44) * 44; gx <= x1; gx += 44) { ctx.beginPath(); ctx.moveTo(gx + 0.5, y0); ctx.lineTo(gx + 0.5, y1); ctx.stroke(); }
    for (var gy = Math.floor(y0 / 44) * 44; gy <= y1; gy += 44) { ctx.beginPath(); ctx.moveTo(x0, gy + 0.5); ctx.lineTo(x1, gy + 0.5); ctx.stroke(); }
    var band = rh / 3, amp = band * 0.28, ph0 = x0;
    // CH1: sine
    ctx.beginPath();
    for (var x = x0; x <= x1; x += 3) { var y = y0 + band * 0.55 + Math.sin((x - ph0) / 470 * Math.PI * 2 - t * 2.2) * amp; if (x === x0) { ctx.moveTo(x, y); } else { ctx.lineTo(x, y); } }
    ctx.strokeStyle = "#D98A1E"; ctx.lineWidth = 2; ctx.stroke();
    // CH2: pulse
    ctx.beginPath();
    var period = 220, shift = (t * 70) % period, base2 = y0 + band * 1.55;
    for (var x2 = x0; x2 <= x1; x2 += 2) {
      var ph = ((x2 - ph0 + shift) % period) / period, y2 = base2;
      if (ph > 0.40 && ph < 0.44) { y2 -= (ph - 0.40) / 0.04 * amp * 0.3; }
      else if (ph >= 0.44 && ph < 0.47) { y2 -= amp * 0.3 - (ph - 0.44) / 0.03 * amp * 1.4; }
      else if (ph >= 0.47 && ph < 0.52) { y2 += amp * 1.1 - (ph - 0.47) / 0.05 * amp * 1.25; }
      else if (ph >= 0.52 && ph < 0.55) { y2 -= amp * 0.15 - (ph - 0.52) / 0.03 * amp * 0.15; }
      if (x2 === x0) { ctx.moveTo(x2, y2); } else { ctx.lineTo(x2, y2); }
    }
    ctx.strokeStyle = "#F56726"; ctx.lineWidth = 2; ctx.stroke();
    // CH3: clock
    ctx.beginPath();
    var p3 = 60, s3 = (t * 40) % p3, base3 = y0 + band * 2.5;
    for (var x3 = x0; x3 <= x1; x3 += 1) {
      var hi = ((x3 - ph0 + s3) % p3) < p3 / 2, y3 = base3 + (hi ? -amp * 0.6 : amp * 0.6);
      if (x3 === x0) { ctx.moveTo(x3, y3); } else { ctx.lineTo(x3, y3); }
    }
    ctx.strokeStyle = "rgba(30,25,22,0.38)"; ctx.lineWidth = 1.5; ctx.stroke();
    // sweeping cursor
    var cx = x0 + (t * 60) % rw;
    ctx.fillStyle = "rgba(245,103,38,0.08)"; ctx.fillRect(cx - 14, y0, 28, rh);
    ctx.fillStyle = "rgba(245,103,38,0.45)"; ctx.fillRect(cx, y0, 1, rh);
    // channel labels, aligned with the facts column
    var lx = (wide ? sr.left - c.left : 16) + 2;
    ctx.fillStyle = "rgba(30,25,22,0.5)"; ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("CH1  SINE", lx, y0 + 26); ctx.fillText("CH2  PULSE", lx, y0 + band + 18); ctx.fillText("CH3  CLOCK", lx, y0 + band * 2 + 18);
    // fade out towards the text (left) and softly at the top and bottom
    ctx.globalCompositeOperation = "destination-in";
    var fx = ctx.createLinearGradient(x0, 0, x0 + (wide ? 160 : 1), 0);
    fx.addColorStop(0, "rgba(0,0,0,0)"); fx.addColorStop(1, "rgba(0,0,0,1)");
    ctx.fillStyle = fx; ctx.fillRect(x0, y0, rw, rh);
    var fy = ctx.createLinearGradient(0, y0, 0, y1);
    fy.addColorStop(0, "rgba(0,0,0,0)"); fy.addColorStop(0.08, "rgba(0,0,0,1)"); fy.addColorStop(0.92, "rgba(0,0,0,1)"); fy.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = fy; ctx.fillRect(x0, y0, rw, rh);
    ctx.restore();
  }

  /* =====================================================================
     Shared: brand, title, menus, footer
     ===================================================================== */
  $("#brand-name").textContent = G.name || "SDIC Lab";
  var titles = { home: (G.name || "SDIC Lab") + " | " + pi.university, ongoing: "Ongoing Research | " + G.name, publications: "Publications | " + G.name, team: "Team | " + G.name };
  document.title = titles[page] || G.name;
  if ($("#u-where")) { $("#u-where").textContent = pi.department + " \u00b7 " + pi.university; }

  var navBtn = $(".nav-toggle"), nav = $("#site-nav"), sub = $(".has-sub"), subBtn = $(".sub-toggle");
  navBtn.addEventListener("click", function () { var o = nav.classList.toggle("open"); navBtn.setAttribute("aria-expanded", String(o)); });
  subBtn.addEventListener("click", function (e) { e.stopPropagation(); var o = sub.classList.toggle("open"); subBtn.setAttribute("aria-expanded", String(o)); });
  document.addEventListener("click", function (e) { if (!sub.contains(e.target)) { sub.classList.remove("open"); subBtn.setAttribute("aria-expanded", "false"); } });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { sub.classList.remove("open"); subBtn.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); navBtn.setAttribute("aria-expanded", "false"); }
  });

  $("#f-name").textContent = G.name || "SDIC Lab";
  // Lab card at the top of the footer: short name, full name and the research areas with small chip icons.
  (function () {
    var host = document.querySelector(".site-footer .container");
    var areasF = (G.areas || []).filter(visible);
    if (!host || !G.fullName) { return; }
    function chipIcon() {
      var svg = svgEl("svg", { class: "lab-card-ic", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round", "aria-hidden": "true" });
      svg.appendChild(svgEl("rect", { x: "6", y: "6", width: "12", height: "12", rx: "2" }));
      svg.appendChild(svgEl("rect", { x: "9.5", y: "9.5", width: "5", height: "5", rx: "1" }));
      svg.appendChild(svgEl("path", { d: "M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" }));
      return svg;
    }
    host.insertBefore(el("div", { class: "lab-card" }, [
      el("p", { class: "lab-card-name", text: G.name }),
      el("p", { class: "lab-card-full", text: G.fullName }),
      areasF.length ? el("p", { class: "lab-card-h", text: "Research areas" }) : null,
      areasF.length ? el("ul", { class: "lab-card-areas" }, areasF.map(function (a) { return el("li", {}, [chipIcon(), a.title]); })) : null
    ]), host.firstChild);
  })();
  $("#f-where").textContent = pi.department + ", " + pi.university + ", Dhaka, Bangladesh.";
  if (pi.email) { var fm = $("#f-mail"); fm.textContent = pi.email; fm.setAttribute("href", "mailto:" + pi.email); } else { $("#f-mail").hidden = true; }
  $("#f-sup").textContent = pi.name;
  (G.affiliations || []).filter(visible).forEach(function (a) {
    var u = safeUrl(a.url), src = imgSrc(a.logo);
    var inner = src ? el("img", { src: src, alt: a.name, loading: "lazy" }) : document.createTextNode(a.name);
    if (src) { $("#f-logos").appendChild(u ? el("a", { href: u, target: "_blank", rel: "noopener", title: a.name }, [inner]) : el("span", {}, [inner])); }
    $("#f-affils").appendChild(u ? el("a", { href: u, target: "_blank", rel: "noopener", text: a.name }) : el("p", { text: a.name }));
  });
  // "Designed by ..." in the footer. Each name opens that person's profile page in a new tab (same as "View profile").
  var credits = (G.credits && G.credits.people) || [];
  if (credits.length) {
    var cr = $("#f-credit");
    var everyoneForCredit = [supervisor].concat(current, alumni);
    cr.appendChild(document.createTextNode((G.credits.label || "Designed by") + " "));
    credits.forEach(function (c, i) {
      var person = everyoneForCredit.filter(function (m) { return m.name === c.name; })[0];
      if (i > 0) { cr.appendChild(document.createTextNode(i === credits.length - 1 ? " and " : ", ")); }
      if (person) {
        cr.appendChild(el("a", { class: "credit-link", href: profileUrl(person), target: "_blank", rel: "noopener", title: "View profile of " + person.name + " (opens in a new tab)", text: c.show || person.name }));
      } else {
        cr.appendChild(document.createTextNode(c.show || c.name));
      }
    });
    cr.hidden = false;
  }
  $("#f-copy").textContent = "\u00a9 " + new Date().getFullYear() + " " + (G.name || "SDIC Lab") + " \u00b7 " + pi.university + (D.lastUpdated ? " \u00b7 Last updated " + formatDate(D.lastUpdated) : "");

  /* =====================================================================
     Pages
     ===================================================================== */
  if (page === "home") {
    var about = paras(G.about);
    $("#hero-where").textContent = pi.university + " \u00b7 " + pi.department;
    mixText($("#hero-title"), G.heroTitle || G.aboutHeadline || G.name);
    mixText($("#hero-text"), G.heroText || about[0] || G.tagline || "");
    var heroImg = imgSrc(G.heroImage);
    if (heroImg) { $("#hero-bg").appendChild(el("img", { src: heroImg, alt: "" })); }
    var J = G.join || {};
    $("#hero-join-text").textContent = J.text ? J.text.split(". ")[0].replace(/\.$/, "") + "." : "";

    var strip = $("#hero-latest");
    if (!publishedSorted.length) { strip.hidden = true; }
    publishedSorted.slice(0, 2).forEach(function (p) {
      var u = safeUrl(p.url);
      strip.appendChild(el(u ? "a" : "div", u ? { class: "hero-card", href: u, target: "_blank", rel: "noopener" } : { class: "hero-card" }, [
        el("p", { class: "kicker" }, [kindOf(p), el("span", { text: pubWhen(p) })]),
        el("p", { text: p.title })
      ]));
    });

    mixText($("#about-lead"), G.aboutLead || about[0] || "");
    about.slice(1).forEach(function (t) { $("#about-body").insertBefore(el("p", { "data-reveal": "", text: t }), $("#about-sup")); });
    // Small facts under the oscilloscope: counted from data.js, so they stay up to date.
    var stats = $("#lab-stats");
    if (stats) {
      [[publishedSorted.length, "Publications"], [1 + current.length, "Members"], [(G.areas || []).filter(visible).length, "Research areas"]].forEach(function (f) {
        stats.appendChild(el("div", { class: "lab-stat" }, [el("dt", { text: f[1] }), el("dd", { text: String(f[0]) })]));
      });
    }
    var sup = $("#about-sup");
    sup.appendChild(document.createTextNode("Led by "));
    sup.appendChild(el("a", { href: "team.html", text: pi.name }));
    sup.appendChild(document.createTextNode(", " + pi.title + ", " + pi.department + "."));

    mixText($(".focus-statement"), G.focusStatement || G.researchIntro || "");
    $("#focus-text").textContent = about[1] || "";
    var areas = (G.areas || []).filter(visible);
    areas.forEach(function (a, i) { $("#pillars").appendChild(pillar(a, i)); });
    if (!areas.length) { $("#pillars").hidden = true; }

    var tiles = $("#tiles");
    if (!publishedSorted.length) { $("#featured").hidden = true; }
    publishedSorted.slice(0, 4).forEach(function (p) {
      var u = safeUrl(p.url), th = imgSrc(p.image);
      tiles.appendChild(el(u ? "a" : "div", u ? { class: "tile", href: u, target: "_blank", rel: "noopener", "data-reveal": "" } : { class: "tile", "data-reveal": "" }, [
        th ? el("img", { class: "tile-thumb", src: th, alt: "", loading: "lazy" }) : null,
        el("p", { class: "tile-kicker", text: kindOf(p) + " \u00b7 " + pubWhen(p) }),
        el("h3", { text: p.title }),
        p.venue ? el("p", { class: "tile-venue", text: p.venue }) : null
      ]));
    });

    var ho = $("#home-ongoing");
    if (!ongoing.length) { ho.appendChild(el("p", { class: "empty", text: "Ongoing research will be listed here soon." })); }
    // Home shows the projects in progress (the "Ongoing projects" segment); the rest are on the Ongoing Research page.
    var homeList = ongoing.filter(function (p) { return stageOf(p) === "ongoing"; });
    if (!homeList.length) { homeList = ongoing; }
    var homeSer = serials(homeList);
    homeList.slice(0, 3).forEach(function (p, i) { ho.appendChild(projectCard(p, homeSer[i])); });

    var hp = $("#home-people");
    // Home row follows the same group order as the Team page (stable: people in one group keep their order in data.js).
    hp.appendChild(personCard(supervisor));
    current.map(function (m, i) { return { m: m, i: i }; })
      .sort(function (a, b) { return groupRank(groupOf(a.m)) - groupRank(groupOf(b.m)) || a.i - b.i; })
      .forEach(function (x) { hp.appendChild(personCard(x.m)); });

    mixText($("#join-title"), G.joinTitle || J.title || "Join the group");
    $("#join-text").textContent = J.text || "";
    var jb = $("#join-btn");
    if (pi.email) { jb.setAttribute("href", "mailto:" + pi.email); } else { jb.setAttribute("href", "team.html"); }
    jb.firstChild.textContent = (J.button || "Get in touch") + " ";

    if ($("#scope")) { animateCanvas($("#scope"), drawScope); }
  }

  if (page === "ongoing") {
    var areas2 = (G.areas || []).filter(visible);
    areas2.forEach(function (a, i) { $("#pillars").appendChild(pillar(a, i)); });
    if (!areas2.length) { $("#focus").hidden = true; }
    var pr = $("#projects");
    if (!ongoing.length) { pr.appendChild(el("p", { class: "empty", text: "Ongoing research will be listed here soon." })); }
    var projSer = serials(ongoing);
    ongoing.forEach(function (p, i) { pr.appendChild(projectCard(p, projSer[i])); });

    // Hero numbers, counted from data.js
    var accepted = ongoing.filter(function (p) { return stageOf(p) === "accepted"; }).length;
    var people = {};
    ongoing.forEach(function (p) { (p.authors || []).forEach(function (a) { people[a] = 1; }); });
    [[ongoing.length, "Projects"], [accepted, "Accepted"], [Object.keys(people).length, "Authors"]].forEach(function (f) {
      $("#og-stats").appendChild(el("div", {}, [el("dt", { text: f[1] }), el("dd", { text: String(f[0]) })]));
    });

    // Three segments, by stage: Ongoing projects (default), Under review, Accepted. The two buttons show how many projects each holds
    // (also 0). A project moves between segments automatically when its "status" in data.js changes.
    var STAGES = [
      { key: "ongoing", hash: "ongoing", label: "Ongoing projects", note: "Work in progress", empty: "No other project is in progress right now." },
      { key: "review", hash: "under-review", label: "Under review", note: "Submitted, waiting for a decision", empty: "No project is under review right now. Papers will appear here as soon as they are submitted." },
      { key: "accepted", hash: "accepted", label: "Accepted", note: "Accepted for publication", empty: "No accepted paper yet. Accepted papers will appear here." }
    ];
    var stageCount = {};
    STAGES.forEach(function (g) { stageCount[g.key] = ongoing.filter(function (p) { return stageOf(p) === g.key; }).length; });
    var skey = "ongoing", fkey = "all";
    var emptyEl = el("p", { class: "og-empty" }); emptyEl.hidden = true;
    pr.parentNode.insertBefore(emptyEl, pr.nextSibling);
    function render() {
      var stage = STAGES.filter(function (g) { return g.key === skey; })[0], shown = 0;
      Array.prototype.forEach.call(pr.querySelectorAll(".ptile"), function (t) {
        var on = t.getAttribute("data-stage") === skey && (fkey === "all" || (t.getAttribute("data-areas") || "").split("|").indexOf(fkey) !== -1);
        t.hidden = !on; if (on) { shown++; }
      });
      Array.prototype.forEach.call($("#og-stages").children, function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-key") === skey)); });
      // area buttons count only the projects of the open segment
      Array.prototype.forEach.call($("#og-filter").children, function (b) {
        var k = b.getAttribute("data-key"), n = ongoing.filter(function (p) { return stageOf(p) === skey && (k === "all" || (p.areas || []).indexOf(k) !== -1); }).length;
        b.querySelector(".n").textContent = String(n);
        b.setAttribute("aria-pressed", String(k === fkey));
        b.hidden = k !== "all" && !n && k !== fkey;
      });
      var noun = skey === "review" ? (shown === 1 ? "project" : "projects") + " under review" : (skey === "accepted" ? "accepted " : "ongoing ") + (shown === 1 ? "project" : "projects");
      $("#og-count").textContent = shown ? "Showing " + shown + " " + noun + (fkey === "all" ? "" : " in " + fkey) + "." : "";
      emptyEl.hidden = !!shown;
      emptyEl.textContent = shown ? "" : (fkey === "all" || !stageCount[skey] ? stage.empty : "No " + stage.label.toLowerCase() + " project in " + fkey + ".");
    }
    function setStage(key, keepArea) { skey = key; if (!keepArea) { fkey = "all"; } render(); }
    STAGES.forEach(function (g) {
      var b = el("button", { class: "og-stage", type: "button", "data-key": g.key, "aria-pressed": "false" }, [
        el("span", { class: "og-stage-n", text: String(stageCount[g.key]) }),
        el("span", { class: "og-stage-t" }, [el("strong", { text: g.label }), el("span", { text: g.note })])
      ]);
      b.addEventListener("click", function () { setStage(g.key); try { history.replaceState(null, "", "#" + g.hash); } catch (e) { /* previews */ } });
      $("#og-stages").appendChild(b);
    });
    [["all", "All areas"]].concat(areas2.map(function (a) { return [a.title, a.title]; })).forEach(function (f) {
      var b = el("button", { class: "chip", type: "button", "data-key": f[0], "aria-pressed": "false" }, [f[1], el("span", { class: "n", text: "0" })]);
      b.addEventListener("click", function () { fkey = f[0]; render(); });
      $("#og-filter").appendChild(b);
    });
    // Open the segment named in the address (#accepted, #under-review, #ongoing)
    function stageFromHash() { var h = (window.location.hash || "").slice(1); return STAGES.filter(function (g) { return g.hash === h; })[0]; }
    setStage(stageFromHash() ? stageFromHash().key : "ongoing");
    window.addEventListener("hashchange", function () { var g = stageFromHash(); if (g) { setStage(g.key); } });
    // Focus-area cards below filter the projects too: open a segment that has projects in that area
    Array.prototype.forEach.call($("#pillars").children, function (card, k) {
      card.setAttribute("href", "#projects-title");
      card.addEventListener("click", function () {
        var title = areas2[k] && areas2[k].title; if (!title) { return; }
        var inArea = function (g) { return ongoing.some(function (p) { return stageOf(p) === g && (p.areas || []).indexOf(title) !== -1; }); };
        var pick = inArea(skey) ? skey : (["ongoing", "review", "accepted"].filter(inArea)[0] || skey);
        fkey = title; setStage(pick, true);
      });
    });

  }

  if (page === "publications") {
    var perLoad = Math.max(1, parseInt(G.publicationsPerLoad, 10) || 3);
    var listEl = $("#pubs-list"), statusEl = $("#pubs-status"), moreEl = $("#pubs-btn"), sentinel = $("#pubs-sentinel"), chipsEl = $("#pub-chips"), q = $("#pub-search");
    var key = "all", filtered = publishedSorted, shown = 0, io = null;
    $("#pubs-count").textContent = publishedSorted.length ? publishedSorted.length + (publishedSorted.length === 1 ? " paper" : " papers") + " by the group, newest first." : "";

    function updateStatus() {
      if (!publishedSorted.length) { statusEl.textContent = "The group's first publications will be listed here once they are published."; moreEl.hidden = true; return; }
      if (!filtered.length) { statusEl.textContent = "No papers match."; moreEl.hidden = true; return; }
      if (shown < filtered.length) { statusEl.textContent = "Showing " + shown + " of " + filtered.length + ". Scroll down for more."; moreEl.hidden = false; }
      else { statusEl.textContent = "End of list: " + filtered.length + (filtered.length === 1 ? " paper" : " papers") + " shown."; moreEl.hidden = true; }
    }
    function renderMore() {
      filtered.slice(shown, shown + perLoad).forEach(function (p, i) {
        var li = pubRow(p);
        if (!reduced) { li.classList.add("is-new"); li.style.animationDelay = (i * 70) + "ms"; }
        listEl.appendChild(li); li._fit();
      });
      shown = Math.min(filtered.length, shown + perLoad);
      updateStatus();
    }
    function apply() {
      var term = q.value.trim().toLowerCase();
      filtered = publishedSorted.filter(function (p) {
        if (key !== "all" && kindOf(p) !== key) { return false; }
        if (!term) { return true; }
        return [p.title, p.venue, (p.authors || []).join(" ")].join(" ").toLowerCase().indexOf(term) !== -1;
      });
      listEl.textContent = ""; shown = 0;
      Array.prototype.forEach.call(chipsEl.children, function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-key") === key)); });
      renderMore();
      if (io) { io.unobserve(sentinel); io.observe(sentinel); }
    }
    var counts = {}, order = [];
    publishedSorted.forEach(function (p) { var k = kindOf(p); if (!counts[k]) { counts[k] = 0; order.push(k); } counts[k]++; });
    [["all", "All", publishedSorted.length]].concat(order.map(function (k) { return [k, k + "s", counts[k]]; })).forEach(function (f) {
      var b = el("button", { class: "chip", type: "button", "data-key": f[0], "aria-pressed": "false" }, [f[1], el("span", { class: "n", text: String(f[2]) })]);
      b.addEventListener("click", function () { key = f[0]; apply(); });
      chipsEl.appendChild(b);
    });
    q.addEventListener("input", apply);
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting && shown < filtered.length) { renderMore(); io.unobserve(sentinel); io.observe(sentinel); }
      }, { rootMargin: "0px 0px 120px 0px" });
      io.observe(sentinel);
    }
    moreEl.addEventListener("click", renderMore);
    apply();
  }

  if (page === "profile") {
    var wanted = (new URLSearchParams(window.location.search).get("m") || "").toLowerCase();
    var allPeople = [supervisor].concat(current, alumni);
    var who = allPeople.filter(function (m) { return slugOf(m.name) === wanted; })[0];
    var pf = $("#pf");
    if (!who) {
      document.title = "Profile not found | " + G.name;
      $("#pf-crumb").textContent = "Not found";
      pf.className = "pf pf-missing";
      pf.appendChild(el("h1", { id: "pf-name", text: "We could not find that profile" }));
      pf.appendChild(el("p", { text: "The link may be old or mistyped. You can find everyone on the Team page." }));
    } else {
      document.title = who.name + " | " + G.name;
      $("#pf-crumb").textContent = who.name;
      pf.appendChild(el("div", { class: "pf-photo-col" }, [photo(who.name, who.photo, "pf-photo", "pf-ph")]));
      pf.appendChild(el("div", { class: "pf-body" }, [
        el("p", { class: "eyebrow", text: groupOf(who) === "Supervisor" ? "Supervisor" : (groupOf(who) === "Alumni" ? "Alumni" : "Team member") }),
        el("h1", { id: "pf-name", text: who.name }),
        who.role ? el("p", { class: "pf-role", text: who.role }) : null,
        profileIcons(who),
        el("div", { class: "pf-bio" }, paras(who.bio || who.interest).map(function (t) { return el("p", { text: t }); }))
      ]));
    }
  }

  if (page === "team") {
    $("#team-lead").textContent = G.teamSubtitle || "";
    // Decorative mosaic beside the title: six tiles on each side (photo, initials tile or solid colour).
    // Left:  [solid orange] [supervisor]  [cream]       / [Member 1 initials on black] [soft orange] [Rifatuzzaman]
    // Right: [Samaun]       [solid orange] [Towhid]     / [Raghib on black]            [soft orange] [Dipu]
    // People are taken from the list in data.js by position (1st member, 2nd member, ...); a missing person shows a solid tile.
    var byIdx = function (i) { return current[i] || null; };
    var tile = function (cls, m) {
      var s = el("span", { class: cls || "" });
      if (!m) { return s; }
      var src = imgSrc(m.photo);
      if (src) { s.style.backgroundImage = "url('" + src + "')"; s.className = (cls ? cls + " " : "") + "pic" + (m.photoFull ? " full" : ""); }
      else { s.className = (cls ? cls + " " : "") + "ini"; s.textContent = initials(m.name); }
      return s;
    };
    var mosaics = {
      "#mosaic-left":  [tile("o"), tile("", supervisor), tile("c"), tile("n", byIdx(0)), tile("t"), tile("g", byIdx(1))],
      "#mosaic-right": [tile("", byIdx(2)), tile("o"), tile("", byIdx(3)), tile("n", byIdx(4)), tile("t"), tile("g", byIdx(5))]
    };
    Object.keys(mosaics).forEach(function (sel) { mosaics[sel].forEach(function (t) { $(sel).appendChild(t); }); });

    var everyone = [supervisor].concat(current, alumni);
    var groups = [];
    everyone.forEach(function (m) { var g = groupOf(m); if (groups.indexOf(g) === -1) { groups.push(g); } });
    // Fixed order for the usual groups; any other group (a custom "group" in data.js) comes before Alumni.
    groups.sort(function (a, b) { return groupRank(a) - groupRank(b); });
    var tkey = "all", chips = $("#team-chips"), tq = $("#team-search"), out = $("#team-groups");
    function draw() {
      var term = tq.value.trim().toLowerCase();
      out.textContent = "";
      var any = false;
      groups.forEach(function (g) {
        if (tkey !== "all" && tkey !== g) { return; }
        var list = everyone.filter(function (m) { return groupOf(m) === g && (!term || m.name.toLowerCase().indexOf(term) !== -1); });
        if (!list.length) { return; }
        any = true;
        var ul = el("ul", { class: "people" });
        list.forEach(function (m) { ul.appendChild(personCard(m)); });
        out.appendChild(el("section", { class: "group-block" }, [el("h2", { text: g }), ul]));
      });
      if (!any) { out.appendChild(el("p", { class: "empty", text: "No one matches that search." })); }
      Array.prototype.forEach.call(chips.children, function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-key") === tkey)); });
      reveal();
    }
    [["all", "All", everyone.length]].concat(groups.map(function (g) { return [g, g, everyone.filter(function (m) { return groupOf(m) === g; }).length]; })).forEach(function (f) {
      var b = el("button", { class: "chip", type: "button", "data-key": f[0], "aria-pressed": "false" }, [f[1], el("span", { class: "n", text: String(f[2]) })]);
      b.addEventListener("click", function () { tkey = f[0]; draw(); });
      chips.appendChild(b);
    });
    tq.addEventListener("input", draw);
    draw();
  }

  /* ---------- Hero chip animation ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-circuit]"), function (c) { animateCanvas(c, drawCircuit); });

  /* ---------- Reveal on scroll ---------- */
  var revealIO = ("IntersectionObserver" in window && !reduced) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); revealIO.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-reveal]:not(.is-visible)"), function (n) {
      if (revealIO) { revealIO.observe(n); } else { n.classList.add("is-visible"); }
    });
  }
  reveal();
  setPaused(paused);

  /* ---------- In-page links: smooth scroll (also inside preview frames) ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) { return; }
    var id = a.getAttribute("href").slice(1), target = id ? document.getElementById(id) : null;
    if (!target) { return; }
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    try { history.replaceState(null, "", "#" + id); } catch (err) { /* not allowed in some previews */ }
  });
})();
