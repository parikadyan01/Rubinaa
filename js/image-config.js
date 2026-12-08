/* ==========================================================================
   LABEL RUBANI — image-config.js
   PHOTOGRAPHS APPEAR AUTOMATICALLY. You never edit this file to add a photo.

   Upload a photograph to the right folder inside  assets/images/  using the
   exact file name from README.md ("Photograph upload guide"), e.g.
        assets/images/collections/fusion/fusion1.jpg
   and it shows up in its place on the website. Until then the space is blank.

   RULES FOR FILE NAMES
   • All lowercase, no spaces. Number from 1 upwards with NO gaps
     (fusion1.jpg, fusion2.jpg, fusion3.jpg …). The site stops looking at the
     first missing number.
   • .jpg is the standard. .jpeg, .png and .webp are also found.
   • To replace a photo, upload a new file with exactly the same name.

   (Developers only: "prefix" + "max" define the numbered names the site looks
    for; "names" defines fixed names. Nothing here needs changing for photos.)
   ========================================================================== */
window.RUBANI_IMAGES = {

  settings: {
    placeholderCount: 3,                       // empty (blank) spaces shown when a gallery has no photographs yet
    extensions: ["jpg", "jpeg", "png", "webp"] // looked for in this order
  },

  "hero":            { label: "Hero images",            folder: "assets/images/hero",        prefix: "hero",      max: 5,  alt: "Label Rubani — curated fashion and lifestyle for her" },
  "about":           { label: "About page image",       folder: "assets/images/about",       prefix: "about",     max: 1,  alt: "Label Rubani boutique" },
  "story":           { label: "Our Story images",       folder: "assets/images/about",       prefix: "story",     max: 3,  alt: "The Label Rubani story" },
  "founders":        { label: "Founder portraits",      folder: "assets/images/founders",    prefix: "founder",   max: 2,  alt: "A founder of Label Rubani" },
  "founders-banner": { label: "Founders banner",        folder: "assets/images/founders",    names: ["founders-banner"],     alt: "Sonal and Reena, founders of Label Rubani" },

  "suits-stitched":   { label: "Suits — Stitched",   folder: "assets/images/collections/suits-stitched",   prefix: "suit-stitched",   max: 24, alt: "Stitched suit from the Label Rubani collection" },
  "fusion":           { label: "Fusion",             folder: "assets/images/collections/fusion",           prefix: "fusion",          max: 24, alt: "Fusion wear from the Label Rubani collection" },
  "co-ords":          { label: "Co-ords",            folder: "assets/images/collections/co-ords",          prefix: "co-ord",          max: 24, alt: "Co-ord set from the Label Rubani collection" },
  "dresses":          { label: "Dresses",            folder: "assets/images/collections/dresses",          prefix: "dress",           max: 24, alt: "Dress from the Label Rubani collection" },
  "drape-sarees":     { label: "Drape Sarees",       folder: "assets/images/collections/drape-sarees",     prefix: "saree",           max: 24, alt: "Drape saree from the Label Rubani collection" },
  "kaftans":          { label: "Kaftans",            folder: "assets/images/collections/kaftans",          prefix: "kaftan",          max: 24, alt: "Kaftan from the Label Rubani collection" },
  "accessories-bags-potlis": { label: "Accessories — Bags and Potlis", folder: "assets/images/collections/accessories", prefix: "accessory", max: 24, alt: "Bag or potli from the Label Rubani collection" },

  "testimonials": { label: "Happy Customers", folder: "assets/images/testimonials", prefix: "testimonial", max: 24, alt: "Happy Label Rubani customer" },
  "exhibitions":  { label: "Exhibitions",     folder: "assets/images/exhibitions",  prefix: "exhibition",  max: 24, alt: "Label Rubani at an exhibition" }
};

/* ==========================================================================
   DO NOT EDIT BELOW THIS LINE — the loader.
   RubaniImages.resolve(key) → Promise of the photographs that really exist [{src, alt, key}]
   RubaniImages.first(keys)  → Promise of the first existing photograph (key or list of keys), or null
   RubaniImages.group(key)   → the settings block for a gallery
   ========================================================================== */
window.RubaniImages = (function () {
  "use strict";
  var DATA = window.RUBANI_IMAGES;
  var EXT = DATA.settings.extensions;

  function root() { return (document.body && document.body.getAttribute("data-root")) || ""; }

  function load(src) {
    return new Promise(function (done) {
      var img = new Image();
      img.onload = function () { done(true); };
      img.onerror = function () { done(false); };
      img.src = src;
    });
  }

  // Finds "<base>.<ext>" for the first extension that exists → Promise of src or null
  function find(base) {
    var i = 0;
    return (function next() {
      if (i >= EXT.length) return Promise.resolve(null);
      var src = base + "." + EXT[i++];
      return load(src).then(function (ok) { return ok ? src : next(); });
    })();
  }

  // Walks a gallery: fixed names are all checked; numbered names are followed 1, 2, 3 … until one is missing.
  // onFound(entry) is called as soon as each photograph is confirmed.
  function walk(key, onFound, stopAfterFirst) {
    var g = DATA[key], out = [];
    if (!g) return Promise.resolve(out);
    var base = root() + g.folder + "/";
    function add(src) { var e = { src: src, alt: g.alt || "", key: key }; out.push(e); if (onFound) onFound(e); return e; }
    if (g.names) {
      return g.names.reduce(function (p, n) {
        return p.then(function () { if (stopAfterFirst && out.length) return; return find(base + n).then(function (s) { if (s) add(s); }); });
      }, Promise.resolve()).then(function () { return out; });
    }
    var n = 1;
    return (function next() {
      if (n > g.max || (stopAfterFirst && out.length)) return Promise.resolve(out);
      return find(base + g.prefix + n++).then(function (s) { if (!s) return out; add(s); return next(); });
    })();
  }

  var cache = {};
  function resolve(key) { if (!cache[key]) cache[key] = walk(key); return cache[key]; }

  function first(keys) {
    var list = [].concat(keys), i = 0;
    return (function next() {
      if (i >= list.length) return Promise.resolve(null);
      return walk(list[i++], null, true).then(function (r) { return r.length ? r[0] : next(); });
    })();
  }

  return { resolve: resolve, first: first, group: function (k) { return DATA[k] || null; }, settings: DATA.settings };
})();
