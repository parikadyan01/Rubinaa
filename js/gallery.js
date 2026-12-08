/* ==========================================================================
   LABEL RUBANI — gallery.js  (added in Phase 4)
   Fills every  <div data-gallery="KEY"></div>  on the page with the photographs
   listed for KEY in js/image-config.js — so nobody edits HTML to add photos.
   If a gallery has no photographs yet, elegant placeholder tiles are shown.

   Optional attributes on the gallery element:
     data-offset="1"        start at the 2nd photo           (default 0)
     data-limit="2"         show at most 2 photos            (default: all)
     data-placeholders="3"  how many placeholders when empty (default: settings.placeholderCount)
     data-ph-label="Fusion" text printed on each placeholder
     data-ph-blank="1"      no text at all on the placeholders (founder photo spaces)
     data-lightbox="1"      click a photo to open it full screen
   ========================================================================== */
(function () {
  "use strict";
  if (!window.RubaniImages) return;

  var RATIOS = ["4 / 5", "2 / 3", "1 / 1", "3 / 4", "2 / 3", "4 / 5"]; // cycled so the grid is never a wall of identical squares
  var cache = {};                                                          // one network check per gallery key, even if used twice

  function el(tag, cls, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function resolved(key) {
    if (!cache[key]) cache[key] = window.RubaniImages.resolve(key);
    return cache[key];
  }

  /* ---------- placeholders (drawn immediately so the page height never jumps) ---------- */
  function drawPlaceholders(box, count, label) {
    box.innerHTML = "";
    for (var i = 0; i < count; i++) {
      var cell = el("div", "gallery__cell");
      var fig = el("figure", "gallery__item gallery__item--ph", { "data-reveal": "image", "data-delay": String((i % 3) * 0.12) });
      var ph = el("div", "ph");
      fig.appendChild(ph); cell.appendChild(fig); box.appendChild(cell);
    }
  }

  /* ---------- real photographs ---------- */
  function drawPhotos(box, list, lightbox, label) {
    box.innerHTML = "";
    list.forEach(function (e, i) {
      var cell = el("div", "gallery__cell");
      var fig = el("figure", "gallery__item", { "data-reveal": "image", "data-delay": String((i % 3) * 0.12) });
      var img = el("img", "", { src: e.src, alt: e.alt || label, loading: i < 3 ? "eager" : "lazy", decoding: "async" });
      if (lightbox) {
        var btn = el("button", "gallery__btn", { type: "button", "aria-label": "View larger: " + (e.alt || label) + " (" + (i + 1) + " of " + list.length + ")" });
        btn.appendChild(img); fig.appendChild(btn);
        btn.addEventListener("click", function () { openLightbox(list, i, btn, label); });
      } else {
        fig.appendChild(img);
      }
      cell.appendChild(fig); box.appendChild(cell);
    });
  }

  function setup(box) {
    var key = box.getAttribute("data-gallery");
    var offset = parseInt(box.getAttribute("data-offset") || "0", 10);
    var limit = box.getAttribute("data-limit") ? parseInt(box.getAttribute("data-limit"), 10) : Infinity;
    var group = window.RubaniImages.group(key);
    var label = box.getAttribute("data-ph-label") || (group && group.label) || "";
    var phCount = parseInt(box.getAttribute("data-placeholders") || window.RubaniImages.settings.placeholderCount, 10);
    var phText = "";   // empty photo spaces are always completely blank (no caption)
    var lightbox = box.getAttribute("data-lightbox") === "1";

    drawPlaceholders(box, phCount, phText);
    if (window.RubaniAnim) window.RubaniAnim.init(box);

    return resolved(key).then(function (all) {
      var list = all.slice(offset, offset + limit);
      if (!list.length) return;                       // nothing uploaded yet → keep the placeholders
      drawPhotos(box, list, lightbox, label);
      box.classList.add("has-photos");
      if (window.RubaniAnim) window.RubaniAnim.init(box);
    });
  }

  /* ---------- lightbox ---------- */
  var lb = null, lbList = [], lbIndex = 0, lbOpener = null;

  function buildLightbox() {
    lb = el("div", "lightbox", { role: "dialog", "aria-modal": "true", "aria-label": "Photograph viewer", hidden: "" });
    lb.innerHTML =
      '<button type="button" class="lightbox__close" aria-label="Close">&times;</button>' +
      '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous photograph">&#8592;</button>' +
      '<figure class="lightbox__figure"><img class="lightbox__img" alt=""><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next photograph">&#8594;</button>';
    document.body.appendChild(lb);
    lb.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
    lb.querySelector(".lightbox__nav--prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lightbox__nav--next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lightbox__figure")) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "Tab") {                       // keep keyboard focus inside the viewer
        var f = lb.querySelectorAll("button"); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var x0 = null;                                       // swipe left / right on touch screens
    lb.addEventListener("touchstart", function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function show() {
    var e = lbList[lbIndex];
    var img = lb.querySelector(".lightbox__img");
    img.src = e.src; img.alt = e.alt || "";
    lb.querySelector(".lightbox__cap").textContent = lbList.length > 1 ? (lbIndex + 1) + " / " + lbList.length : "";
    var multi = lbList.length > 1;
    lb.querySelector(".lightbox__nav--prev").style.display = multi ? "" : "none";
    lb.querySelector(".lightbox__nav--next").style.display = multi ? "" : "none";
  }
  function step(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; show(); }
  function openLightbox(list, i, opener, label) {
    if (!lb) buildLightbox();
    lbList = list; lbIndex = i; lbOpener = opener;
    lb.setAttribute("aria-label", (label || "Photograph") + " — viewer");
    show(); lb.hidden = false;
    document.documentElement.classList.add("lb-open");
    lb.querySelector(".lightbox__close").focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.documentElement.classList.remove("lb-open");
    if (lbOpener) lbOpener.focus();
  }

  /* ---------- start ---------- */
  var boxes = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
  Promise.all(boxes.map(setup)).then(function () {
    // Photos change the page height after a link like collection.html#kaftans has jumped; jump again so it lands correctly.
    var id = decodeURIComponent((location.hash || "").slice(1));
    var t = id && document.getElementById(id);
    if (t && document.querySelector(".has-photos")) t.scrollIntoView({ behavior: "instant", block: "start" });
  });
})();
