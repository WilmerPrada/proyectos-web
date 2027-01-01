// Aurora Language Academy: ES/EN translator, course filter and counters.
(function () {
  "use strict";

  var STORAGE_KEY = "aurora-lang";

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var text = el.getAttribute("data-" + lang);
      if (text) el.textContent = text;
    });
    document.querySelectorAll("[data-en-ph]").forEach(function (el) {
      var text = el.getAttribute("data-" + lang + "-ph");
      if (text) el.setAttribute("placeholder", text);
    });
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "en" ? "ES" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "Traducir al español" : "Translate to English");
    }
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }

  var saved = "en";
  try { saved = localStorage.getItem(STORAGE_KEY) || "en"; } catch (e) { saved = "en"; }
  applyLanguage(saved === "es" ? "es" : "en");

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLanguage(document.documentElement.lang === "en" ? "es" : "en");
    });
  }

  // Course filter by language.
  var filterButtons = document.querySelectorAll("[data-filter]");
  if (filterButtons.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (b) { b.classList.remove("active"); });
        button.classList.add("active");
        var value = button.getAttribute("data-filter");
        document.querySelectorAll("[data-language]").forEach(function (card) {
          var show = value === "all" || card.getAttribute("data-language") === value;
          card.closest(".course-col").style.display = show ? "" : "none";
        });
      });
    });
  }

  // Animated counters on the home page.
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseInt(el.getAttribute("data-count"), 10);
        var current = 0;
        var step = Math.max(1, Math.round(target / 40));
        var timer = setInterval(function () {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current.toLocaleString();
        }, 30);
        observer.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { observer.observe(el); });
  }
})();
