// PulseTrail Bike Studio — ES/EN translator + reveal animations
// © 2026 Wilmer Prada. All rights reserved.
(function () {
  "use strict";
  var lang = localStorage.getItem("pulsetrail-lang") || "en";
  function apply(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-es]").forEach(function (el) {
      el.textContent = el.dataset[lang];
    });
    var btn = document.getElementById("langToggle");
    if (btn) btn.textContent = lang === "en" ? "ES / EN" : "EN / ES";
    localStorage.setItem("pulsetrail-lang", lang);
  }
  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(lang === "en" ? "es" : "en");
    });
  }
  apply(lang);

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { observer.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("visible"); });
  }
})();
