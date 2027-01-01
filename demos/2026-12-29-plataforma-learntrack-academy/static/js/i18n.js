/* LearnTrack Academy ES/EN toggle.
   English is the default. Every translatable element carries
   data-en / data-es (text) or data-en-ph / data-es-ph (placeholder). */
(function () {
  "use strict";
  var STORAGE_KEY = "learntrack-lang";

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-es]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });
    document.querySelectorAll("[data-en-ph][data-es-ph]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute("data-" + lang + "-ph"));
    });
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "en" ? "ES / EN" : "EN / ES";
      btn.setAttribute("aria-pressed", lang === "es" ? "true" : "false");
    }
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }

  function currentLanguage() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "es" ? "es" : "en";
    } catch (e) {
      return "en";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(currentLanguage());
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(document.documentElement.lang === "es" ? "en" : "es");
      });
    }
  });
})();
