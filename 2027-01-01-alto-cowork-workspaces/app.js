// © Wilmer Prada. All rights reserved.
(function(){
  "use strict";
  var lang = localStorage.getItem("alto-lang") || "en";
  var spaces=[
    {name:"Summit Room",type:"meeting",capacity:8,rate:18,icon:"bi-people",color:"linear-gradient(135deg,#0f2040,#0b6565)",en:"Bright meeting room with screen, whiteboard and video calls.",es:"Sala luminosa con pantalla, pizarra y videollamadas."},
    {name:"Focus Pod",type:"focus",capacity:1,rate:9,icon:"bi-headphones",color:"linear-gradient(135deg,#7c2d12,#b45309)",en:"Silent pod for deep work and private calls.",es:"Cabina silenciosa para trabajo profundo y llamadas privadas."},
    {name:"Boardroom Alto",type:"meeting",capacity:14,rate:32,icon:"bi-briefcase",color:"linear-gradient(135deg,#312e81,#6d28d9)",en:"Boardroom for decisions, presentations and clients.",es:"Sala de juntas para decisiones, presentaciones y clientes."},
    {name:"Workshop Loft",type:"team",capacity:20,rate:24,icon:"bi-easel",color:"linear-gradient(135deg,#831843,#be185d)",en:"Open loft for workshops, training and team days.",es:"Loft abierto para talleres, formación y jornadas de equipo."},
    {name:"Quiet Library",type:"focus",capacity:6,rate:7,icon:"bi-book",color:"linear-gradient(135deg,#14532d,#15803d)",en:"No-calls library desks for reading and writing.",es:"Puestos de biblioteca sin llamadas para leer y escribir."},
    {name:"Team Suite North",type:"team",capacity:10,rate:28,icon:"bi-building",color:"linear-gradient(135deg,#164e63,#0e7490)",en:"Private suite with dedicated desks for a growing team.",es:"Suite privada con puestos fijos para un equipo en crecimiento."}
  ];
  function t(en,es){return lang==="es"?es:en;}
  function applyLang(){
    document.documentElement.lang=lang;
    document.querySelectorAll("[data-en]").forEach(function(el){el.textContent=lang==="es"?el.dataset.es:el.dataset.en;});
    document.querySelectorAll("[data-en-placeholder]").forEach(function(el){el.placeholder=lang==="es"?el.dataset.esPlaceholder:el.dataset.enPlaceholder;});
    var btn=document.getElementById("langToggle");
    if(btn) btn.textContent=lang==="es"?"EN":"ES";
    renderSpaces(); updateCalc(false); updateBookingSummary();
  }
  var toggle=document.getElementById("langToggle");
  if(toggle) toggle.addEventListener("click",function(){lang=lang==="es"?"en":"es";localStorage.setItem("alto-lang",lang);applyLang();});

  // Animated counters
  document.querySelectorAll("[data-counter]").forEach(function(el){
    var target=+el.dataset.counter,start=null;
    function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1100,1);el.textContent=Math.round(target*p);if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  });

  // Spaces catalogue
  var activeFilter="all";
  function renderSpaces(){
    var grid=document.getElementById("spaceGrid"); if(!grid) return;
    var q=(document.getElementById("spaceSearch").value||"").toLowerCase();
    var list=spaces.filter(function(s){
      var hay=(s.name+" "+s.en+" "+s.es+" "+s.type).toLowerCase();
      return (activeFilter==="all"||s.type===activeFilter)&&hay.indexOf(q)>-1;
    });
    document.getElementById("spaceCount").textContent=list.length+" "+t("space(s) found","espacio(s) encontrado(s)");
    grid.innerHTML=list.map(function(s){
      return '<div class="col-md-6 col-lg-4"><article class="space-card"><div class="space-thumb" style="background:'+s.color+'"><i class="bi '+s.icon+'" aria-hidden="true"></i></div><h3>'+s.name+'</h3><p>'+t(s.en,s.es)+'</p><p class="space-meta">'+t("Up to","Hasta")+" "+s.capacity+" "+t("people","personas")+" · €"+s.rate+"/"+t("hour","hora")+'</p><a class="btn btn-navy" href="booking.html">'+t("Book","Reservar")+'</a></article></div>';
    }).join("")||'<p class="fw-bold">'+t("No spaces match your search.","Ningún espacio coincide con tu búsqueda.")+"</p>";
  }
  var search=document.getElementById("spaceSearch");
  if(search){search.addEventListener("input",renderSpaces);
    document.querySelectorAll("[data-filter]").forEach(function(b){b.addEventListener("click",function(){
      document.querySelectorAll("[data-filter]").forEach(function(x){x.classList.remove("active");});
      b.classList.add("active");activeFilter=b.dataset.filter;renderSpaces();});});}

  // Pricing calculator
  function updateCalc(announce){
    var plan=document.getElementById("planSelect"); if(!plan) return;
    var seats=Math.max(1,Math.min(50,+document.getElementById("seatCount").value||1));
    var yearly=document.getElementById("billingSelect").value==="yearly";
    var monthly=+plan.value*seats;
    var total=yearly?monthly*12*0.85:monthly;
    var label=yearly?t("Estimated yearly total (15% saved)","Total anual estimado (15 % de ahorro)"):t("Estimated monthly total","Total mensual estimado");
    document.getElementById("calcResult").textContent=label+": €"+total.toFixed(2).replace(".",",")+" · "+seats+" "+t("person(s)","persona(s)");
  }
  var calc=document.getElementById("calcBtn");
  if(calc){calc.addEventListener("click",function(){updateCalc(true);});
    ["planSelect","seatCount","billingSelect"].forEach(function(id){document.getElementById(id).addEventListener("change",function(){updateCalc(false);});});}

  // Booking
  function bookingData(){
    var room=document.getElementById("roomSelect"); if(!room) return null;
    var parts=room.value.split("|");
    var hours=Math.max(1,Math.min(10,+document.getElementById("bookHours").value||1));
    return {room:parts[0],rate:+parts[1],hours:hours,total:+parts[1]*hours};
  }
  function updateBookingSummary(){
    var box=document.getElementById("bookingSummary"); if(!box) return;
    var d=bookingData();
    box.innerHTML="<strong>"+d.room+"</strong><br>"+d.hours+" "+t("hour(s)","hora(s)")+" × €"+d.rate+" = <strong>€"+d.total+"</strong>";
  }
  var form=document.getElementById("bookingForm");
  if(form){
    var date=document.getElementById("bookDate");
    date.min=new Date().toISOString().slice(0,10);
    ["roomSelect","bookHours"].forEach(function(id){document.getElementById(id).addEventListener("change",updateBookingSummary);});
    form.addEventListener("submit",function(ev){
      ev.preventDefault();
      var name=document.getElementById("guestName").value.trim();
      var email=document.getElementById("guestEmail").value.trim();
      var err=document.getElementById("bookingError");
      if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!date.value){
        err.textContent=t("Please complete your name, a valid email and a date.","Completa tu nombre, un correo válido y una fecha.");
        return;
      }
      err.textContent="";
      var d=bookingData();
      var code="ALTO-"+Math.random().toString(36).slice(2,8).toUpperCase();
      var box=document.getElementById("bookingSuccess");
      box.classList.remove("d-none");
      box.innerHTML=t("Booking confirmed (demo).","Reserva confirmada (demo).")+"<br>"+t("Code","Código")+": <strong>"+code+"</strong><br>"+d.room+" · "+date.value+" · €"+d.total;
    });
  }
  applyLang();
})();
