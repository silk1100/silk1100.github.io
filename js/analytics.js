// Microsoft Clarity analytics + application tracking (?ref=<company>).
//
// Setup: paste your Clarity project ID below (clarity.microsoft.com → your project →
// Settings → Overview → Project ID). Until then this file does nothing.
(function () {
  var CLARITY_ID = "zu3ms0esr4";
  if (!CLARITY_ID || CLARITY_ID === "YOUR_CLARITY_ID") return;

  // Load Clarity (Microsoft's standard snippet).
  (function (c, l, a, r, i, t, y) {
    c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
    t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
    y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
  })(window, document, "clarity", "script", CLARITY_ID);

  // Application tag: a visit from mohamedtarekali.com/?ref=brightvision is tagged ref=brightvision.
  // The tag is remembered for the rest of the visit, so later pages carry it too.
  var ref = null;
  try {
    var m = window.location.search.match(/[?&]ref=([^&#]*)/);
    if (m) {
      ref = decodeURIComponent(m[1]).toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 40);
      if (ref) sessionStorage.setItem("ref", ref);
    }
    if (!ref) ref = sessionStorage.getItem("ref");
  } catch (e) {}
  if (ref) {
    window.clarity("set", "ref", ref);
    window.clarity("event", "ref_visit");
  }

  // Events worth knowing about: email clicks and role choices on the hiring page.
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("a, button") : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    if (href.indexOf("mailto:") === 0 || el.id === "fit-email") window.clarity("event", "email_click");
    else if (el.getAttribute("data-role")) window.clarity("event", "role_" + el.getAttribute("data-role"));
    else if (/linkedin\.com/.test(href)) window.clarity("event", "linkedin_click");
    else if (/github\.com/.test(href)) window.clarity("event", "github_click");
  });
})();
