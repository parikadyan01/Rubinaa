/* ==========================================================================
   LABEL RUBANI — navigation.js
   Header behaviour: mobile left drawer, dropdowns (hover / keyboard / touch),
   Esc to close, scrolled-header state. Called by main.js after the header
   has been built:  RubaniNav.init()
   ========================================================================== */
(function () {
  "use strict";
  var MOBILE = window.matchMedia("(max-width: 980px)");
  var header, toggle, nav, backdrop;

  function items() { return nav.querySelectorAll(".nav__item--has-sub"); }

  function closeDropdowns(except) {
    items().forEach(function (li) {
      if (li === except) return;
      li.classList.remove("is-open");
      var c = li.querySelector(".nav__caret");
      if (c) c.setAttribute("aria-expanded", "false");
    });
  }

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("nav-open", open);
    backdrop.classList.toggle("is-visible", open);
    document.body.classList.toggle("nav-lock", open && MOBILE.matches);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (!open) closeDropdowns();
  }

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 8); }

  function init() {
    header = document.querySelector(".site-header");
    if (!header) return;
    toggle = header.querySelector(".menu-toggle");
    nav = header.querySelector(".nav");
    backdrop = document.querySelector(".nav-backdrop");

    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    backdrop.addEventListener("click", function () { setMenu(false); });

    // caret buttons toggle their dropdown (works for touch + keyboard)
    items().forEach(function (li) {
      var caret = li.querySelector(".nav__caret");
      caret.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = !li.classList.contains("is-open");
        closeDropdowns(li);
        li.classList.toggle("is-open", open);
        caret.setAttribute("aria-expanded", open ? "true" : "false");
      });
      // desktop: leaving the item with the keyboard closes it
      li.addEventListener("focusout", function (e) {
        if (!MOBILE.matches && !li.contains(e.relatedTarget)) {
          li.classList.remove("is-open");
          caret.setAttribute("aria-expanded", "false");
        }
      });
    });

    // choosing a link closes the mobile drawer
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && MOBILE.matches) setMenu(false);
    });

    // click outside closes desktop dropdowns
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav__item--has-sub")) closeDropdowns();
    });

    // Esc closes everything and returns focus sensibly
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var wasOpen = nav.classList.contains("is-open");
      var focused = document.activeElement;
      var inItem = focused && focused.closest && focused.closest(".nav__item--has-sub");
      closeDropdowns();
      if (inItem) { var c = inItem.querySelector(".nav__caret"); if (c) c.focus(); }
      if (wasOpen) { setMenu(false); toggle.focus(); }
    });

    // switching between mobile and desktop layouts resets state
    var onChange = function () { setMenu(false); closeDropdowns(); };
    if (MOBILE.addEventListener) MOBILE.addEventListener("change", onChange); else MOBILE.addListener(onChange);

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();
  }

  window.RubaniNav = { init: init };
})();
