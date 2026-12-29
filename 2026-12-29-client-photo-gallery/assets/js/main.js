/* © Wilmer Prada. All rights reserved. */
const PHOTOS=[
["wedding","Golden Hour Vows","lumen-w1",900,1200],["portrait","Studio Light No. 4","lumen-p1",900,1100],
["travel","Coastal Silence","lumen-t1",900,650],["brand","Campaign — Aurora","lumen-b1",900,700],
["wedding","The First Dance","lumen-w2",900,650],["travel","Mountain Air","lumen-t2",900,1200],
["portrait","Natural Grace","lumen-p2",900,700],["brand","Product Story","lumen-b2",900,1100],
["wedding","Rings & Promises","lumen-w3",900,700],["portrait","Editorial Mood","lumen-p3",900,1200],
["travel","City at Dusk","lumen-t3",900,700],["brand","Studio Session","lumen-b3",900,650]];
const I18N={
en:{navGallery:"Gallery",navServices:"Services",navStories:"Stories",navBook:"Book a shoot",eyebrow:"PHOTOGRAPHY STUDIO · EST. 2018",h1:"Moments that deserve a frame.",lead:"Weddings, portraits and brands — a cinematic gallery crafted for clients who want images that feel alive.",cta1:"Explore gallery",cta2:"Check availability",s1:"Shoots",s2:"Awards",s3:"% happy clients",badge:"client rating",gEyebrow:"SELECTED WORK",gTitle:"The Gallery",fAll:"All",fWedding:"Weddings",fPortrait:"Portraits",fTravel:"Travel",fBrand:"Brands",svEyebrow:"WHAT WE DO",svTitle:"Services & packs",stEyebrow:"CLIENT STORIES",stTitle:"Loved by our clients",bEyebrow:"BOOKING",bTitle:"Tell us about your day",bText:"Pick a date and a pack. We reply within 24 hours with availability and a tailored quote.",name:"Name",date:"Date",pack:"Pack",msg:"Message",send:"Request availability",
packs:[["Essential","€490",["2-hour session","40 edited photos","Private online gallery"]],["Signature","€990",["Full-day coverage","150 edited photos","Fine-art album 30×30"]],["Cinematic","€1,890",["Photo + film team","300 edited photos","Album + framed prints"]]],
quotes:[["“Every photo feels like a film still. Our guests still talk about the gallery.”","— Marta & Leo, wedding"],["“Booked for our brand launch; the images doubled our engagement.”","— Aurora Studio"],["“Calm, professional and invisible on the day. Pure magic in the results.”","— Sofia R., portrait session"]],
ok:"✓ Thanks! Your request was recorded (demo). We reply within 24 hours.",err:"Please complete name, a valid email and a date."},
es:{navGallery:"Galería",navServices:"Servicios",navStories:"Historias",navBook:"Reservar sesión",eyebrow:"ESTUDIO DE FOTOGRAFÍA · DESDE 2018",h1:"Momentos que merecen un marco.",lead:"Bodas, retratos y marcas: una galería cinematográfica para clientes que quieren imágenes con vida.",cta1:"Explorar galería",cta2:"Consultar disponibilidad",s1:"Sesiones",s2:"Premios",s3:"% clientes felices",badge:"valoración de clientes",gEyebrow:"TRABAJO SELECCIONADO",gTitle:"La Galería",fAll:"Todo",fWedding:"Bodas",fPortrait:"Retratos",fTravel:"Viajes",fBrand:"Marcas",svEyebrow:"QUÉ HACEMOS",svTitle:"Servicios y packs",stEyebrow:"HISTORIAS DE CLIENTES",stTitle:"Nuestros clientes nos adoran",bEyebrow:"RESERVA",bTitle:"Cuéntanos tu día",bText:"Elige fecha y pack. Respondemos en 24 horas con disponibilidad y presupuesto a medida.",name:"Nombre",date:"Fecha",pack:"Pack",msg:"Mensaje",send:"Solicitar disponibilidad",
packs:[["Esencial","490 €",["Sesión de 2 horas","40 fotos editadas","Galería privada online"]],["Signature","990 €",["Cobertura de día completo","150 fotos editadas","Álbum fine-art 30×30"]],["Cinematográfico","1.890 €",["Equipo foto + vídeo","300 fotos editadas","Álbum + copias enmarcadas"]]],
quotes:[["«Cada foto parece un fotograma de cine. Nuestros invitados aún hablan de la galería.»","— Marta y Leo, boda"],["«Contratados para nuestro lanzamiento; las imágenes duplicaron el alcance.»","— Aurora Studio"],["«Tranquilos, profesionales e invisibles ese día. Magia pura en el resultado.»","— Sofía R., retrato"]],
ok:"✓ ¡Gracias! Tu solicitud quedó registrada (demo). Respondemos en 24 horas.",err:"Completa nombre, un correo válido y una fecha."}};
let lang="en",filter="all",visible=[],idx=0;
const grid=document.getElementById("grid");
function render(){
 visible=PHOTOS.filter(p=>filter==="all"||p[0]===filter);
 grid.innerHTML=visible.map((p,i)=>`<button class="tile" data-i="${i}" aria-label="${p[1]}"><figure class="m-0">
 <img loading="lazy" src="https://picsum.photos/seed/${p[2]}/${p[3]}/${p[4]}" alt="${p[1]}">
 <figcaption><small>${p[0]}</small>${p[1]}</figcaption></figure></button>`).join("");
 grid.querySelectorAll(".tile").forEach(t=>t.onclick=()=>openLb(+t.dataset.i));
 document.getElementById("packs").innerHTML=I18N[lang].packs.map(p=>`<div class="col-md-4 reveal in"><div class="pack">
 <h3>${p[0]}</h3><p class="price">${p[1]}</p><ul>${p[2].map(x=>`<li>${x}</li>`).join("")}</ul>
 <a href="#book" class="btn btn-gold w-100">${I18N[lang].navBook}</a></div></div>`).join("");
 document.getElementById("quotes").innerHTML=I18N[lang].quotes.map(q=>`<div class="col-md-4 reveal in"><blockquote class="quote">
 <p>${q[0]}</p><footer>${q[1]}</footer></blockquote></div>`).join("");
}
function setLang(l){lang=l;document.documentElement.lang=l;
 document.querySelectorAll("[data-i18n]").forEach(e=>{const k=e.dataset.i18n;if(I18N[l][k])e.textContent=I18N[l][k]});
 document.getElementById("btn-en").classList.toggle("active",l==="en");
 document.getElementById("btn-es").classList.toggle("active",l==="es");render();}
document.getElementById("btn-en").onclick=()=>setLang("en");
document.getElementById("btn-es").onclick=()=>setLang("es");
document.querySelectorAll(".btn-filter").forEach(b=>b.onclick=()=>{
 document.querySelectorAll(".btn-filter").forEach(x=>x.classList.remove("active"));
 b.classList.add("active");filter=b.dataset.filter;render();});
const lb=new bootstrap.Modal(document.getElementById("lightbox"));
function showLb(){const p=visible[idx];
 document.getElementById("lbImg").src=`https://picsum.photos/seed/${p[2]}/1400/1000`;
 document.getElementById("lbImg").alt=p[1];document.getElementById("lbTitle").textContent=p[1];
 document.getElementById("lbCount").textContent=(idx+1)+" / "+visible.length;}
function openLb(i){idx=i;showLb();lb.show();}
document.getElementById("lbPrev").onclick=()=>{idx=(idx-1+visible.length)%visible.length;showLb();};
document.getElementById("lbNext").onclick=()=>{idx=(idx+1)%visible.length;showLb();};
document.addEventListener("keydown",e=>{if(!document.getElementById("lightbox").classList.contains("show"))return;
 if(e.key==="ArrowLeft")document.getElementById("lbPrev").click();
 if(e.key==="ArrowRight")document.getElementById("lbNext").click();});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(e=>io.observe(e));
document.querySelectorAll("[data-count]").forEach(el=>{const target=+el.dataset.count;let n=0;
 const step=()=>{n+=Math.ceil(target/40);if(n>=target)n=target;el.textContent=n+(target===98?"%":"");if(n<target)requestAnimationFrame(step)};step();});
document.getElementById("bookForm").addEventListener("submit",e=>{e.preventDefault();
 const ok=document.getElementById("fName").value.trim()&&/^\S+@\S+\.\S+$/.test(document.getElementById("fEmail").value)&&document.getElementById("fDate").value;
 const m=document.getElementById("formMsg");m.textContent=ok?I18N[lang].ok:I18N[lang].err;
 m.className="mt-3 mb-0 "+(ok?"text-success":"text-danger");if(ok)e.target.reset();});
render();
