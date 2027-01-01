(function () {
  "use strict";
  var btn = document.getElementById("langToggle");
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      var text = el.getAttribute("data-" + lang);
      if (text) el.innerHTML = text;
    });
    document.querySelectorAll("[data-en-ph]").forEach(function (el) {
      var ph = el.getAttribute("data-" + lang + "-ph");
      if (ph) el.setAttribute("placeholder", ph);
    });
    if (btn) {
      btn.textContent = lang === "en" ? "ES" : "EN";
      btn.setAttribute("aria-label", lang === "en" ? "Traducir al español" : "Translate to English");
    }
    try { localStorage.setItem("stockpilot-lang", lang); } catch (e) {}
  }
  var saved = "en";
  try { saved = localStorage.getItem("stockpilot-lang") || "en"; } catch (e) {}
  apply(saved === "es" ? "es" : "en");
  if (btn) btn.addEventListener("click", function () {
    apply(document.documentElement.lang === "en" ? "es" : "en");
  });
})();
