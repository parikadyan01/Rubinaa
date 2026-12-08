/* ==========================================================================
   LABEL RUBANI — home.js  (homepage only; loaded after main.js)
   1. Opening sequence — plays once per browser session, skippable, never with
      "reduce motion". Timeline (ms): wipe 350 → dot 1700 → tagline 2650 → flight 4150.
      The wordmark then flies (FLIP) onto the header's .brand__mark, so the
      centre logo and the header logo read as ONE object.
   2. Hero photo(s), collection preview photos and founders-banner photo —
      all read from js/image-config.js (placeholders stay when no photo exists).
   ========================================================================== */
(function () {
  "use strict";

  var doc = document.documentElement;
  var IMG = window.RubaniImages;
  var reduced = window.RubaniAnim ? window.RubaniAnim.reduced : window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready() { window.__homeReady = true; doc.classList.add("home-ready"); }

  /* ---------- 1. OPENING SEQUENCE ---------- */
  function intro() {
    var el = document.querySelector(".intro");
    var logo = el && el.querySelector(".intro__logo");
    var skip = el && el.querySelector(".intro__skip");
    var target = document.querySelector(".brand__mark");
    if (!el || !logo || !target) { doc.classList.remove("intro-pending"); ready(); return; }

    var timers = [], done = false, flying = false;
    var guarded = ["main", "site-header", "site-footer"].map(function (id) { return document.getElementById(id); })
      .concat([document.querySelector(".skip-link")]).filter(Boolean);
    function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
    function clearTimers() { timers.forEach(clearTimeout); timers.length = 0; }
    function setInert(on) { guarded.forEach(function (n) { if (on) n.setAttribute("inert", ""); else n.removeAttribute("inert"); }); }

    window.scrollTo(0, 0);
    setInert(true);

    function finish() {
      if (done) return; done = true; clearTimers();
      try { sessionStorage.setItem("rubani-intro", "1"); } catch (e) {}
      document.removeEventListener("keydown", onKey);
      // same frame: real header mark appears, intro overlay disappears → no flash, no jump
      doc.classList.remove("intro-pending", "intro-flying");
      setInert(false);
      window.__introDone = true;
      ready();
    }

    function fly(fast) {
      if (flying || done) return; flying = true; clearTimers();
      var from = logo.getBoundingClientRect(), to = target.getBoundingClientRect();
      var s = to.width / from.width;
      var dx = to.left - from.left, dy = to.top - from.top;
      var dur = fast ? 0.75 : 1.2;
      el.classList.add("is-flying");
      doc.classList.add("intro-flying");
      ready();                                                            // hero entrance starts as the logo flies
      logo.style.transition = "transform " + dur + "s cubic-bezier(0.76, 0, 0.24, 1)";
      logo.style.transform = "translate(" + dx + "px," + dy + "px) scale(" + s + ")";
      logo.addEventListener("transitionend", function (e) { if (e.propertyName === "transform") finish(); });
      later(finish, dur * 1000 + 250);                                    // safety net
    }

    function skipNow() {
      if (done) return;
      if (flying) { finish(); return; }
      clearTimers();
      el.classList.add("is-wipe", "is-dot", "is-tag", "is-static");
      requestAnimationFrame(function () { fly(true); });
    }
    function onKey(e) { if (e.key === "Escape") skipNow(); }

    if (skip) skip.addEventListener("click", skipNow);
    document.addEventListener("keydown", onKey);

    later(function () { el.classList.add("is-wipe"); }, 350);
    later(function () { el.classList.add("is-dot"); }, 1700);
    later(function () { el.classList.add("is-tag"); }, 2650);
    later(function () { fly(false); }, 4150);
  }

  /* ---------- 2. PHOTOS ---------- */
  function hero() {
    var box = document.getElementById("hero-media");
    if (!box || !IMG) return;
    IMG.resolve("hero").then(function (list) {
      if (!list.length) return;
      box.innerHTML = "";
      list.forEach(function (e, i) {
        var img = new Image();
        img.src = e.src; img.alt = e.alt;
        img.decoding = "async";
        if (i === 0) { img.className = "is-active"; img.setAttribute("fetchpriority", "high"); }
        box.appendChild(img);
      });
      if (list.length < 2 || reduced) return;
      var imgs = box.querySelectorAll("img"), n = 0;
      setInterval(function () { imgs[n].classList.remove("is-active"); n = (n + 1) % imgs.length; imgs[n].classList.add("is-active"); }, 5500);
    });
  }

  function tiles() {
    if (!IMG) return;
    Array.prototype.forEach.call(document.querySelectorAll(".tile[data-gallery]"), function (tile) {
      var keys = tile.getAttribute("data-gallery").split(/\s+/);
      IMG.first(keys).then(function (e) {
        if (!e) return;
        var media = tile.querySelector(".tile__media");
        var img = new Image();
        img.src = e.src; img.alt = e.alt; img.loading = "lazy"; img.decoding = "async";
        img.width = 800; img.height = 1000;
        media.innerHTML = ""; media.appendChild(img);
      });
    });
  }

  function banner() {
    var sec = document.getElementById("founders-banner"), bg = document.getElementById("banner-bg");
    if (!sec || !bg || !IMG) return;
    IMG.first("founders-banner").then(function (e) {
      if (!e) return;
      bg.style.backgroundImage = "url('" + e.src + "')";
      sec.classList.add("has-photo");
    });
  }

  /* ---------- start ---------- */
  if (doc.classList.contains("intro-pending") && !reduced) intro();
  else { doc.classList.remove("intro-pending"); ready(); }
  hero(); tiles(); banner();
})();
