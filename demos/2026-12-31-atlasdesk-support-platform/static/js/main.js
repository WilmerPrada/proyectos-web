(function(){
"use strict";
var btn=document.getElementById("langToggle");
var lang=localStorage.getItem("atlasdesk-lang")||"en";
var SLA={Critical:4,High:8,Medium:24,Low:72};
function applyLang(){
document.querySelectorAll("[data-en]").forEach(function(el){el.textContent=el.dataset[lang];});
document.querySelectorAll("[data-ph-en]").forEach(function(el){el.placeholder=el.dataset[lang==="en"?"phEn":"phEs"];});
document.documentElement.lang=lang;
if(btn){btn.textContent=lang==="en"?"ES":"EN";btn.setAttribute("aria-label",lang==="en"?"Cambiar a español":"Switch to English");}
localStorage.setItem("atlasdesk-lang",lang);
updateCount();updateSlaPreview();
}
if(btn){btn.addEventListener("click",function(){lang=lang==="en"?"es":"en";applyLang();});}
var items=Array.prototype.slice.call(document.querySelectorAll(".ticket-item"));
var q=document.getElementById("q"),sf=document.getElementById("statusFilter"),
pf=document.getElementById("priorityFilter"),af=document.getElementById("agentFilter"),
count=document.getElementById("ticketCount"),empty=document.getElementById("noResults");
function filterTickets(){
var term=(q&&q.value||"").trim().toLowerCase(),shown=0;
items.forEach(function(it){
var ok=(!term||it.dataset.search.indexOf(term)>-1)
&&(!sf||!sf.value||it.dataset.status===sf.value)
&&(!pf||!pf.value||it.dataset.priority===pf.value)
&&(!af||!af.value||it.dataset.agent===af.value);
it.classList.toggle("d-none",!ok);if(ok)shown++;
});
if(empty)empty.classList.toggle("d-none",shown>0);
return shown;
}
function updateCount(){
if(!count)return;
var shown=filterTickets();
count.textContent=lang==="es"?("Mostrando "+shown+" de "+items.length+" tickets")
:("Showing "+shown+" of "+items.length+" tickets");
}
[q,sf,pf,af].forEach(function(el){if(el){el.addEventListener("input",updateCount);el.addEventListener("change",updateCount);}});
var clear=document.getElementById("clearFilters");
if(clear){clear.addEventListener("click",function(){[q,sf,pf,af].forEach(function(el){if(el)el.value="";});updateCount();});}
if(items.length){
var params=new URLSearchParams(location.search);
if(params.get("status")&&sf)sf.value=params.get("status");
if(params.get("priority")&&pf)pf.value=params.get("priority");
if(params.get("agent")&&af)af.value=params.get("agent");
if(params.get("q")&&q)q.value=params.get("q");
}
var prioritySel=document.getElementById("priority"),slaPreview=document.getElementById("slaPreview");
function updateSlaPreview(){
if(!prioritySel||!slaPreview)return;
var h=SLA[prioritySel.value];
slaPreview.textContent=lang==="es"
?("Objetivo SLA: primera respuesta en "+h+" h.")
:("SLA target: first response within "+h+" h.");
}
if(prioritySel)prioritySel.addEventListener("change",updateSlaPreview);
var form=document.getElementById("newTicketForm");
if(form){
form.addEventListener("submit",function(ev){
ev.preventDefault();
if(!form.checkValidity()){form.classList.add("was-validated");return;}
var code="AT-"+Math.random().toString(16).slice(2,8).toUpperCase();
document.getElementById("successCode").textContent=code;
var subject=document.getElementById("subject").value.trim();
var h=SLA[prioritySel.value];
document.getElementById("successSummary").textContent=lang==="es"
?("\u00AB"+subject+"\u00BB quedó registrado. Primera respuesta en "+h+" h según su prioridad.")
:("\u201C"+subject+"\u201D is registered. First response within "+h+" h for its priority.");
form.classList.add("d-none");
document.getElementById("ticketSuccess").classList.remove("d-none");
});
var another=document.getElementById("createAnother");
if(another)another.addEventListener("click",function(){
form.reset();form.classList.remove("was-validated","d-none");
document.getElementById("ticketSuccess").classList.add("d-none");
updateSlaPreview();
});
}
var reply=document.getElementById("replyForm");
if(reply){
reply.addEventListener("submit",function(ev){
ev.preventDefault();
var body=document.getElementById("replyBody");
if(!reply.checkValidity()){reply.classList.add("was-validated");return;}
var art=document.createElement("article");
art.className="comment mb-3";
var head=document.createElement("p");head.className="mb-1";
var who=document.createElement("strong");
who.textContent=lang==="es"?"Tú":"You";
var badge=document.createElement("span");
badge.className="badge text-bg-secondary ms-2";
badge.textContent=lang==="es"?"Solicitante":"Requester";
head.appendChild(who);head.appendChild(badge);
var text=document.createElement("p");text.className="mb-0";
text.textContent=body.value.trim();
art.appendChild(head);art.appendChild(text);
document.getElementById("commentList").appendChild(art);
body.value="";reply.classList.remove("was-validated");
});
}
var statusSel=document.getElementById("statusSelect");
if(statusSel){
if(window.ATLASDESK_STATUS)statusSel.value=window.ATLASDESK_STATUS;
statusSel.addEventListener("change",function(){
var badges=document.querySelectorAll("#ticketBadges .badge");
if(badges.length>1){
var es={"Open":"Abierto","In progress":"En curso","Waiting":"En espera","Resolved":"Resuelto"};
badges[1].dataset.en=statusSel.value;
badges[1].dataset.es=es[statusSel.value];
badges[1].textContent=lang==="es"?es[statusSel.value]:statusSel.value;
}
});
}
applyLang();
})();
