// ES/EN translator: English by default, Spanish on demand.
// Every translatable element carries data-en / data-es attributes;
// inputs use data-en-ph / data-es-ph for placeholders.
(function () {
  "use strict";

  var STORAGE_KEY = "form-field-lang";
  var button = document.getElementById("langToggle");

  function currentLang() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "es" ? "es" : "en";
    } catch (err) {
      return "en";
    }
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var text = el.getAttribute(lang === "es" ? "data-es" : "data-en");
      if (text !== null) {
        el.textContent = text;
      }
    });
    document.querySelectorAll("[data-en-ph]").forEach(function (el) {
      var placeholder = el.getAttribute(lang === "es" ? "data-es-ph" : "data-en-ph");
      if (placeholder !== null) {
        el.setAttribute("placeholder", placeholder);
      }
    });
    if (button) {
      button.textContent = lang === "es" ? "EN" : "ES";
      button.setAttribute(
        "aria-label",
        lang === "es" ? "Translate to English" : "Traducir al español"
      );
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* storage unavailable: language simply will not persist */
    }
  }

  apply(currentLang());

  if (button) {
    button.addEventListener("click", function () {
      apply(currentLang() === "es" ? "en" : "es");
    });
  }
})();
