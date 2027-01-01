// Chapter & Ember — ES/EN translator and small enhancements.
// English is the default. Every translatable element carries
// data-en / data-es attributes (data-en-ph / data-es-ph for placeholders).
(function () {
  "use strict";

  var STORAGE_KEY = "chapter-ember-lang";
  var current = "en";
  try {
    current = localStorage.getItem(STORAGE_KEY) === "es" ? "es" : "en";
  } catch (e) { /* storage unavailable: keep English */ }

  function apply(lang) {
    current = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var text = el.getAttribute(lang === "es" ? "data-es" : "data-en");
      if (text !== null) el.textContent = text;
    });
    document.querySelectorAll("[data-en-ph]").forEach(function (el) {
      var ph = el.getAttribute(lang === "es" ? "data-es-ph" : "data-en-ph");
      if (ph !== null) el.setAttribute("placeholder", ph);
    });
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "es" ? "EN" : "ES";
      btn.setAttribute("aria-label",
        lang === "es" ? "Translate to English" : "Traducir al español");
    }
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(current === "es" ? "en" : "es");
    });
  }
  apply(current);

  // Animated counters on the home page (respect reduced motion).
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduceMotion) { el.textContent = target.toLocaleString(); return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var progress = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.round(target * progress).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
})();
