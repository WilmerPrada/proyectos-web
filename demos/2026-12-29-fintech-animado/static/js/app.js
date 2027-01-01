// Velora interactions. © 2026 Wilmer Prada. All rights reserved.
(function(){"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// ES/EN toggle
var btn=document.getElementById("langToggle");
function apply(lang){document.documentElement.lang=lang;
 document.querySelectorAll("[data-en]").forEach(function(el){var t=el.getAttribute("data-"+lang);if(t)el.innerHTML=t;});
 btn.textContent=lang==="en"?"ES":"EN";
 btn.setAttribute("aria-label",lang==="en"?"Traducir al español":"Translate to English");
 try{localStorage.setItem("velora-lang",lang);}catch(e){}}
var saved="en";try{saved=localStorage.getItem("velora-lang")||"en";}catch(e){}
apply(saved==="es"?"es":"en");
btn.addEventListener("click",function(){apply(document.documentElement.lang==="en"?"es":"en");});
// Reveal on scroll + counters
function count(el){var target=+el.dataset.target;if(reduced){el.textContent=target;return;}
 var start=null;function step(ts){if(!start)start=ts;var p=Math.min((ts-start)/1200,1);
 el.textContent=Math.round(target*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);}
var io=new IntersectionObserver(function(entries){entries.forEach(function(en){
 if(en.isIntersecting){en.target.classList.add("visible");
  en.target.querySelectorAll(".counter").forEach(count);io.unobserve(en.target);}});},{threshold:.15});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
// Gentle 3D tilt on hover
if(!reduced&&window.matchMedia("(hover:hover)").matches){
 document.querySelectorAll(".tilt").forEach(function(card){
  card.addEventListener("pointermove",function(e){var r=card.getBoundingClientRect();
   var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   card.style.transform="perspective(800px) rotateY("+(x*8)+"deg) rotateX("+(-y*8)+"deg) translateY(-4px)";});
  card.addEventListener("pointerleave",function(){card.style.transform="";});});}
// Currency converter demo
var amount=document.getElementById("amount"),currency=document.getElementById("currency"),out=document.getElementById("converted");
function convert(){if(!amount)return;var v=parseFloat(amount.value)||0;
 var opt=currency.options[currency.selectedIndex];
 out.textContent=opt.dataset.symbol+(v*parseFloat(currency.value)).toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2});}
if(amount){amount.addEventListener("input",convert);currency.addEventListener("change",convert);convert();}
// Pricing yearly toggle: yearly = 10 monthly payments / 12
var yearly=document.getElementById("yearly");
if(yearly){yearly.addEventListener("change",function(){
 document.querySelectorAll(".plan-price").forEach(function(el){var m=parseFloat(el.dataset.monthly);
  el.textContent=(yearly.checked?m*10/12:m).toFixed(2);});});}
})();
