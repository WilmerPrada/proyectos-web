// Tidepool interactions: animated counters + live ticket total.
// The server re-validates and re-calculates everything on submit.
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Animated counters (home page) ---
  var counters = document.querySelectorAll(".counter");
  counters.forEach(function (el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      el.textContent = target.toLocaleString("en-GB");
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        var start = null;
        var duration = 1200;
        function step(timestamp) {
          if (start === null) {
            start = timestamp;
          }
          var progress = Math.min((timestamp - start) / duration, 1);
          el.textContent = Math.round(target * progress).toLocaleString("en-GB");
          if (progress < 1) {
            window.requestAnimationFrame(step);
          }
        }
        window.requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    observer.observe(el);
  });

  // --- Live ticket total (visit page) ---
  var ticketInputs = document.querySelectorAll(".ticket-count");
  var liveTotal = document.getElementById("liveTotal");
  if (ticketInputs.length && liveTotal) {
    function updateTotal() {
      var total = 0;
      ticketInputs.forEach(function (input) {
        var count = parseInt(input.value, 10);
        var price = parseInt(input.getAttribute("data-price"), 10) || 0;
        if (!isNaN(count) && count > 0) {
          total += count * price;
        }
      });
      liveTotal.textContent = "€" + total;
    }
    ticketInputs.forEach(function (input) {
      input.addEventListener("input", updateTotal);
      input.addEventListener("change", updateTotal);
    });
    updateTotal();
  }
})();
