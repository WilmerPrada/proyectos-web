"use strict";
(function () {
  function lang() { return window.FFLang ? window.FFLang.current() : "en"; }
  var T = {
    added: { en: "Added to your basket ✓", es: "Añadido a tu cesta ✓" },
    basket: { en: "Your basket", es: "Tu cesta" },
    items: { en: "items", es: "artículos" },
    empty: { en: "Your basket is empty — add a plant from the catalogue.", es: "Tu cesta está vacía: añade una planta del catálogo." },
    total: { en: "Total", es: "Total" },
    noResults: { en: "No plants match that search. Try another name or category.", es: "Ninguna planta coincide. Prueba otro nombre o categoría." },
    booked: { en: "Workshop booked! Your confirmation code is", es: "¡Taller reservado! Tu código de confirmación es" },
    sent: { en: "Message received! We will reply within two working days. Reference:", es: "¡Mensaje recibido! Responderemos en dos días laborables. Referencia:" },
    pick: { en: "Your match", es: "Tu planta ideal" }
  };

  /* Reveal on scroll + animated counters */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add("in"); });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseInt(el.dataset.count, 10), started = false;
    var cio = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || started) return;
      started = true;
      var n = 0, step = Math.max(1, Math.round(target / 40));
      var timer = setInterval(function () {
        n += step; if (n >= target) { n = target; clearInterval(timer); }
        el.textContent = n.toLocaleString();
      }, 30);
    }, { threshold: 0.4 });
    cio.observe(el);
  });

  /* Shop: filter + search + basket */
  var cards = Array.prototype.slice.call(document.querySelectorAll(".plant-card"));
  if (cards.length) {
    var activeCat = "all";
    function render() {
      var q = (document.getElementById("plantSearch").value || "").toLowerCase();
      var visible = 0;
      cards.forEach(function (c) {
        var ok = (activeCat === "all" || c.dataset.cat === activeCat) &&
                 c.dataset.search.toLowerCase().indexOf(q) !== -1;
        c.closest(".plant-col").style.display = ok ? "" : "none";
        if (ok) visible++;
      });
      document.getElementById("noResults").textContent = visible ? "" : T.noResults[lang()];
    }
    document.querySelectorAll(".filter-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".filter-btn").forEach(function (x) { x.classList.remove("on"); });
        b.classList.add("on"); activeCat = b.dataset.filter; render();
      });
    });
    document.getElementById("plantSearch").addEventListener("input", render);
    document.addEventListener("langchange", render);

    var basket = JSON.parse(localStorage.getItem("ff-basket") || "[]");
    function saveBasket() {
      localStorage.setItem("ff-basket", JSON.stringify(basket));
      var bar = document.getElementById("basketBar");
      var total = basket.reduce(function (s, i) { return s + i.price; }, 0);
      bar.innerHTML = basket.length
        ? "<span>🧺 <strong>" + T.basket[lang()] + ":</strong> " + basket.length + " " + T.items[lang()] + "</span><span>" + T.total[lang()] + ": <strong>€" + total.toFixed(2) + "</strong></span>"
        : "<span>🧺 " + T.empty[lang()] + "</span>";
    }
    document.querySelectorAll("[data-add]").forEach(function (b) {
      b.addEventListener("click", function () {
        basket.push({ name: b.dataset.add, price: parseFloat(b.dataset.price) });
        saveBasket();
        var old = b.innerHTML; b.textContent = T.added[lang()];
        setTimeout(function () { b.innerHTML = old; }, 1400);
      });
    });
    document.addEventListener("langchange", saveBasket);
    saveBasket(); render();
  }

  /* Care guide: plant match checker */
  var careForm = document.getElementById("careForm");
  if (careForm) {
    var matches = {
      "bright|weekly|no": ["🌵", "Sunroom Cactus Trio", "Trío de cactus de sol"],
      "bright|weekly|yes": ["🪴", "Golden Pothos", "Potos dorado"],
      "bright|rarely|no": ["🌵", "Sunroom Cactus Trio", "Trío de cactus de sol"],
      "bright|rarely|yes": ["🌿", "Spider Plant", "Cinta"],
      "medium|weekly|no": ["🌴", "Areca Palm", "Palmera areca"],
      "medium|weekly|yes": ["🌿", "Boston Fern", "Helecho de Boston"],
      "medium|rarely|no": ["🐍", "Snake Plant", "Sansevieria"],
      "medium|rarely|yes": ["🪴", "Golden Pothos", "Potos dorado"],
      "low|weekly|no": ["🍃", "ZZ Plant", "Zamioculca"],
      "low|weekly|yes": ["🌿", "Boston Fern", "Helecho de Boston"],
      "low|rarely|no": ["🍃", "ZZ Plant", "Zamioculca"],
      "low|rarely|yes": ["🐍", "Snake Plant", "Sansevieria"]
    };
    careForm.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var key = [document.getElementById("lightSel").value,
                 document.getElementById("waterSel").value,
                 document.getElementById("petSel").value].join("|");
      var m = matches[key];
      var out = document.getElementById("careResult");
      out.className = "alert alert-success mt-4";
      out.innerHTML = m[0] + " <strong>" + T.pick[lang()] + ":</strong> " + (lang() === "es" ? m[2] : m[1]);
    });
  }

  /* Forms with confirmation codes */
  function code(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  }
  [["workshopForm", "workshopResult", "booked", "FFW"],
   ["contactForm", "contactResult", "sent", "FFC"]].forEach(function (cfg) {
    var form = document.getElementById(cfg[0]);
    if (!form) return;
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.checkValidity()) { form.classList.add("was-validated"); return; }
      var out = document.getElementById(cfg[1]);
      out.className = "alert alert-success mt-4";
      out.innerHTML = "✅ " + T[cfg[2]][lang()] + " <strong>" + code(cfg[3]) + "</strong>";
      form.reset(); form.classList.remove("was-validated");
    });
  });
})();
