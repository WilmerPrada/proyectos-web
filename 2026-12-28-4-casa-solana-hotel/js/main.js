/* Casa Solana — ES/EN translator, counters, filters, testimonials,
   booking price calculator and form validation. No data leaves the browser. */
(function () {
  "use strict";

  /* ---------- ES/EN translator ---------- */
  var lang = localStorage.getItem("casa-solana-lang") || "en";
  var toggle = document.getElementById("langToggle");

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en][data-es]").forEach(function (el) {
      el.textContent = lang === "es" ? el.dataset.es : el.dataset.en;
    });
    document.querySelectorAll("[data-en-ph][data-es-ph]").forEach(function (el) {
      el.placeholder = lang === "es" ? el.dataset.esPh : el.dataset.enPh;
    });
    if (toggle) {
      toggle.textContent = lang === "es" ? "EN" : "ES";
      toggle.setAttribute("aria-label",
        lang === "es" ? "Translate to English" : "Traducir al español");
    }
    localStorage.setItem("casa-solana-lang", lang);
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLang(lang === "es" ? "en" : "es");
    });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll(".counter");
  if (counters.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, target = +el.dataset.target, start = null;
        io.unobserve(el);
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / 1200, 1);
          el.textContent = Math.round(target * p);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.dataset.target; });
  }

  /* ---------- Testimonials ---------- */
  var QUOTES = [
    { en: "“We arrived for two nights and stayed for five. Breakfast until eleven should be law.”",
      es: "«Llegamos para dos noches y nos quedamos cinco. El desayuno hasta las once debería ser ley.»",
      author: "— Marta & Jon" },
    { en: "“The sunrise swim, the olive courtyard, the quiet. The best sleep of our year.”",
      es: "«El baño al amanecer, el patio de olivos, el silencio. El mejor sueño de nuestro año.»",
      author: "— Priya S." },
    { en: "“Small, warm and beautifully run. Our kids still talk about rooftop cinema night.”",
      es: "«Pequeño, cálido y muy bien llevado. Nuestros hijos aún hablan de la noche de cine en la azotea.»",
      author: "— The Alvarez family" }
  ];
  var quoteEl = document.getElementById("testimonial");
  var authorEl = document.getElementById("testimonialAuthor");
  var qi = 0, timer = null;
  function showQuote() {
    if (!quoteEl) return;
    quoteEl.textContent = lang === "es" ? QUOTES[qi].es : QUOTES[qi].en;
    authorEl.textContent = QUOTES[qi].author;
  }
  function moveQuote(d) {
    qi = (qi + d + QUOTES.length) % QUOTES.length;
    showQuote();
    restartTimer();
  }
  function restartTimer() {
    if (!quoteEl) return;
    clearInterval(timer);
    timer = setInterval(function () { qi = (qi + 1) % QUOTES.length; showQuote(); }, 6000);
  }
  var prev = document.getElementById("prevQuote"), next = document.getElementById("nextQuote");
  if (prev) prev.addEventListener("click", function () { moveQuote(-1); });
  if (next) next.addEventListener("click", function () { moveQuote(1); });
  showQuote(); restartTimer();

  /* ---------- Room filters ---------- */
  var filterBtns = document.querySelectorAll("[data-filter]");
  var roomItems = document.querySelectorAll(".room-item");
  var roomCount = document.getElementById("roomCount");
  var activeFilter = "all";
  function paintRoomCount(shown) {
    if (!roomCount) return;
    roomCount.textContent = lang === "es"
      ? "Mostrando " + shown + " de " + roomItems.length + " habitaciones"
      : "Showing " + shown + " of " + roomItems.length + " rooms";
  }
  function applyFilter() {
    var shown = 0;
    roomItems.forEach(function (item) {
      var visible = activeFilter === "all" || item.dataset.category === activeFilter;
      item.classList.toggle("d-none", !visible);
      if (visible) shown++;
    });
    paintRoomCount(shown);
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      activeFilter = btn.dataset.filter;
      applyFilter();
    });
  });
  if (roomItems.length && filterBtns.length) applyFilter();

  /* ---------- Booking calculator ---------- */
  var form = document.getElementById("bookingForm");
  var money = function (n) { return "€" + n.toLocaleString(lang === "es" ? "es-ES" : "en-GB"); };
  function nights() {
    var ci = document.getElementById("checkIn"), co = document.getElementById("checkOut");
    if (!ci || !co || !ci.value || !co.value) return 0;
    return Math.round((new Date(co.value) - new Date(ci.value)) / 86400000);
  }
  function updateSummary() {
    var room = document.getElementById("roomSelect");
    if (!room) return;
    var n = nights(), price = +room.value;
    var extras = 0;
    document.querySelectorAll(".extra:checked").forEach(function (x) { extras += +x.value; });
    document.getElementById("sumNights").textContent = n > 0 ? n : "—";
    document.getElementById("sumRoom").textContent = n > 0 ? money(price * n) : "—";
    document.getElementById("sumExtras").textContent = money(extras);
    document.getElementById("sumTotal").textContent = n > 0 ? money(price * n + extras) : "—";
  }
  if (form) {
    var today = new Date(), iso = function (d) { return d.toISOString().slice(0, 10); };
    var ciEl = document.getElementById("checkIn"), coEl = document.getElementById("checkOut");
    ciEl.min = iso(today);
    ciEl.value = iso(new Date(today.getTime() + 7 * 86400000));
    coEl.value = iso(new Date(today.getTime() + 10 * 86400000));
    coEl.min = ciEl.value;
    form.addEventListener("input", updateSummary);
    form.addEventListener("change", updateSummary);
    updateSummary();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("guestName").value.trim();
      var error = document.getElementById("bookingError");
      var success = document.getElementById("bookingSuccess");
      var n = nights();
      if (!name || n <= 0) {
        error.textContent = lang === "es"
          ? "Escribe tu nombre y elige una salida posterior a la entrada."
          : "Please add your name and choose a check-out after check-in.";
        success.classList.add("d-none");
        return;
      }
      error.textContent = "";
      var code = "SOL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      var total = document.getElementById("sumTotal").textContent;
      success.textContent = lang === "es"
        ? "¡Gracias, " + name + "! Solicitud recibida (demo): " + n + " noches, total " + total + ". Tu código es " + code + "."
        : "Thank you, " + name + "! Request received (demo): " + n + " nights, total " + total + ". Your code is " + code + ".";
      success.classList.remove("d-none");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- Contact form ---------- */
  var contact = document.getElementById("contactForm");
  if (contact) {
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cName").value.trim();
      var msg = document.getElementById("cMsg").value.trim();
      var error = document.getElementById("contactError");
      var success = document.getElementById("contactSuccess");
      if (!name || msg.length < 10) {
        error.textContent = lang === "es"
          ? "Escribe tu nombre y un mensaje de al menos 10 caracteres."
          : "Please add your name and a message of at least 10 characters.";
        success.classList.add("d-none");
        return;
      }
      error.textContent = "";
      success.textContent = lang === "es"
        ? "¡Gracias, " + name + "! Tu mensaje (demo) quedó listo; recepción respondería en un día laborable."
        : "Thank you, " + name + "! Your demo message is ready; the front desk would reply within one working day.";
      success.classList.remove("d-none");
      contact.reset();
    });
  }

  /* Re-render dynamic text when language changes */
  document.addEventListener("langchange", function () {
    showQuote();
    if (roomItems.length && filterBtns.length) applyFilter();
    updateSummary();
  });

  applyLang(lang);
})();
