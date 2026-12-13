// Light motion layer: scroll reveals, counters, timeline progress.
// Everything degrades to static content without JS or with reduced motion.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) root.classList.add("fx");

  function ready(fn) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }

  ready(function () {
    // ---- Reveal on scroll ----
    var revealEls = document.querySelectorAll(".reveal");
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }

    // ---- Counters: <span data-count="8.03" data-decimals="2" data-suffix="M"> ----
    var counters = document.querySelectorAll("[data-count]");
    function render(el, v) {
      var d = +(el.getAttribute("data-decimals") || 0);
      el.textContent = (el.getAttribute("data-prefix") || "") + v.toFixed(d) + (el.getAttribute("data-suffix") || "");
    }
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count")), t0 = null, dur = 1400;
      function step(now) {
        if (!t0) t0 = now;
        var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        render(el, target * e);
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (reduce || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) { render(el, parseFloat(el.getAttribute("data-count"))); });
    } else {
      counters.forEach(function (el) { render(el, 0); });
      var cio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); cio.unobserve(e.target); } });
      }, { threshold: 0.6 });
      counters.forEach(function (el) { cio.observe(el); });
    }

    // ---- Timeline fill follows scroll ----
    var tl = document.querySelector(".timeline");
    if (tl && !reduce) {
      var items = tl.querySelectorAll("li");
      var ticking = false;
      function update() {
        ticking = false;
        var r = tl.getBoundingClientRect(), vh = window.innerHeight;
        var p = (vh * 0.62 - r.top) / r.height;
        p = Math.max(0, Math.min(1, p));
        tl.style.setProperty("--fill", (p * 100).toFixed(1) + "%");
        items.forEach(function (li) {
          var lr = li.getBoundingClientRect();
          li.classList.toggle("lit", lr.top < vh * 0.62);
        });
      }
      window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener("resize", update);
      update();
    }

  });
})();
