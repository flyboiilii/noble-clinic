/* Noble Dental Clinics — preview behaviour.
   Two rules this file exists to keep:
   1. The loader only ever covers paint; the hero is already painted underneath it,
      so no hero element is animated in or hidden at any moment.
   2. Reveal-on-scroll is armed by this script, after measuring, and only for blocks
      that sit below the first viewport. If the script fails, nothing is hidden. */

(function () {
  var html = document.documentElement;

  /* ---------- loader ---------- */
  var MIN_VISIBLE = 260;
  var MAX_VISIBLE = 900;
  var started = Date.now();
  var done = false;

  function lift() {
    if (done) return;
    done = true;
    var wait = Math.max(0, MIN_VISIBLE - (Date.now() - started));
    window.setTimeout(function () {
      html.classList.remove("is-loading");
      html.classList.add("is-loaded");
    }, wait);
  }

  window.setTimeout(lift, MAX_VISIBLE);
  if (document.readyState === "complete") {
    lift();
  } else {
    window.addEventListener("load", function () {
      if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
        document.fonts.ready.then(lift).catch(lift);
      } else {
        lift();
      }
    });
  }

  /* ---------- sticky header hairline ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 8) header.classList.add("is-scrolled");
      else header.classList.remove("is-scrolled");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- reveal below the fold ---------- */
  var blocks = document.querySelectorAll("[data-reveal]");
  if (blocks.length && "IntersectionObserver" in window) {
    var viewport = window.innerHeight || 800;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
    Array.prototype.forEach.call(blocks, function (el) {
      var top = el.getBoundingClientRect().top;
      if (top < viewport * 0.92) return; /* in the first view: leave it visible */
      el.classList.add("is-armed");
      io.observe(el);
    });
  }

  /* ---------- before/after component slot ----------
     The shared component lands as assets/cases.js and defines
     window.mountBeforeAfter(container). Until it exists the section stays
     hidden rather than shipping a placeholder that pretends to be results. */
  var slot = document.getElementById("case-slot");
  var casesSection = document.getElementById("illustrations");
  if (slot && typeof window.mountBeforeAfter === "function") {
    try {
      var mounted = window.mountBeforeAfter(slot);
      if (mounted && casesSection) casesSection.hidden = false;
    } catch (err) {
      /* leave the slot hidden if the component throws */
    }
  }
})();
