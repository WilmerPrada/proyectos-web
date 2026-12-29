"use strict";
/* ES/EN translator: English by default, one button in the navigation.
   Every translatable node carries data-en / data-es (text) or
   data-en-ph / data-es-ph (placeholder). */
(function () {
  var KEY = "fern-field-lang";
  function current() { return localStorage.getItem(KEY) === "es" ? "es" : "en"; }
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    document.querySelectorAll("[data-en-ph]").forEach(function (el) {
      el.placeholder = el.dataset[lang + "Ph"];
    });
    document.querySelectorAll("[data-en-aria]").forEach(function (el) {
      el.setAttribute("aria-label", el.dataset[lang + "Aria"]);
    });
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = lang === "en" ? "🌐 ES" : "🌐 EN";
      btn.setAttribute("aria-label", lang === "en" ? "Traducir al español" : "Translate to English");
    }
    localStorage.setItem(KEY, lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }
  window.FFLang = { current: current, apply: apply };
  document.addEventListener("DOMContentLoaded", function () {
    apply(current());
    var btn = document.getElementById("langToggle");
    if (btn) btn.addEventListener("click", function () {
      apply(current() === "en" ? "es" : "en");
    });
  });
})();
