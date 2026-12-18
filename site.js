(function(){
  var T={
    ca:{menu:"Menú",photos:"Fotos",morePhotos:"Veure més fotos",back:"Tornar a Nosaltres",about:"Nosaltres",music:"Música",shows:"Concerts",contact:"Contacte",lang:"Idioma",
      aboutP1:"The Rumbles Blues Trio som tres músics que toquem versions de blues en directe.",
      aboutP2:"La història del grup, properament.",altBand1:"The Rumbles Blues Trio recolzats en una paret de maons, amb la guitarra, el baix i les baquetes",altBand2:"The Rumbles Blues Trio davant d'una porta metàl·lica, en blanc i negre",altGuitar:"El guitarrista tocant una guitarra elèctrica",altBass:"El baixista tocant el baix",altDrums:"El bateria tocant la bateria",
      musicP:"Enllaços per escoltar la nostra música, properament.",
      showsP:"Encara no hi ha concerts anunciats. Torna aviat.",
      contactP:"Vols contractar-nos o tens alguna pregunta? Escriu-nos.",fName:"Nom",fEmail:"Correu electrònic",fMsg:"Missatge",fSend:"Envia",fSending:"Enviant...",fOk:"Missatge enviat. Gràcies, et respondrem aviat.",fErr:"No s'ha pogut enviar el missatge. Torna-ho a provar.",
      ig:"Instagram de The Rumbles Blues Trio",
      desc:"The Rumbles Blues Trio: versions de blues en directe. Música, concerts i contractació."},
    es:{menu:"Menú",photos:"Fotos",morePhotos:"Ver más fotos",back:"Volver a Sobre nosotros",about:"Sobre nosotros",music:"Música",shows:"Conciertos",contact:"Contacto",lang:"Idioma",
      aboutP1:"The Rumbles Blues Trio son tres músicos que tocan versiones de blues en directo.",
      aboutP2:"La historia del grupo, próximamente.",altBand1:"The Rumbles Blues Trio apoyados en una pared de ladrillo, con la guitarra, el bajo y las baquetas",altBand2:"The Rumbles Blues Trio ante una puerta metálica, en blanco y negro",altGuitar:"El guitarrista tocando una guitarra eléctrica",altBass:"El bajista tocando el bajo",altDrums:"El batería tocando la batería",
      musicP:"Enlaces para escuchar nuestra música, próximamente.",
      showsP:"Todavía no hay conciertos anunciados. Vuelve pronto.",
      contactP:"¿Quieres contratarnos o tienes alguna pregunta? Escríbenos.",fName:"Nombre",fEmail:"Correo electrónico",fMsg:"Mensaje",fSend:"Enviar",fSending:"Enviando...",fOk:"Mensaje enviado. Gracias, te responderemos pronto.",fErr:"No se ha podido enviar el mensaje. Inténtalo de nuevo.",
      ig:"Instagram de The Rumbles Blues Trio",
      desc:"The Rumbles Blues Trio: versiones de blues en directo. Música, conciertos y contratación."},
    en:{menu:"Menu",photos:"Photos",morePhotos:"See more photos",back:"Back to About",about:"About",music:"Music",shows:"Shows",contact:"Contact",lang:"Language",
      aboutP1:"The Rumbles Blues Trio is three musicians playing blues covers live.",
      aboutP2:"Band story coming soon.",altBand1:"The Rumbles Blues Trio leaning on a brick wall with guitar, bass and drumsticks",altBand2:"The Rumbles Blues Trio in front of a metal door, in black and white",altGuitar:"The guitarist playing an electric guitar",altBass:"The bassist playing bass",altDrums:"The drummer playing drums",
      musicP:"Listening links coming soon.",
      showsP:"No shows listed yet. Check back soon.",
      contactP:"Want to book us or have a question? Write to us.",fName:"Name",fEmail:"Email",fMsg:"Message",fSend:"Send",fSending:"Sending...",fOk:"Message sent. Thank you, we will reply soon.",fErr:"The message could not be sent. Please try again.",
      ig:"The Rumbles Blues Trio on Instagram",
      desc:"The Rumbles Blues Trio: live blues covers. Music, shows and booking."}
  };
  var burger=document.getElementById("burger"), panel=document.getElementById("panel");
  function setLang(l,save){
    var t=T[l]; if(!t) return;
    document.documentElement.lang=l;
    if(document.body.getAttribute("data-page")==="photos")document.title=t.photos+" | The Rumbles Blues Trio";
    document.querySelectorAll("[data-i18n]").forEach(function(e){e.textContent=t[e.getAttribute("data-i18n")]});
    document.querySelectorAll("[data-i18n-aria]").forEach(function(e){e.setAttribute("aria-label",t[e.getAttribute("data-i18n-aria")])});
    document.querySelectorAll("[data-i18n-alt]").forEach(function(e){e.setAttribute("alt",t[e.getAttribute("data-i18n-alt")])});
    document.querySelectorAll("[data-lang]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-lang")===l))});
    document.querySelector("meta[name=description]").setAttribute("content",t.desc);
    document.querySelector("meta[property='og:description']").setAttribute("content",t.desc.split(": ")[1]);
    if(save){try{localStorage.setItem("lang",l)}catch(e){}}
  }
  function toggle(open){
    panel.hidden=!open; burger.setAttribute("aria-expanded",String(open));
  }
  burger.addEventListener("click",function(e){e.stopPropagation();toggle(panel.hidden)});
  panel.addEventListener("click",function(e){e.stopPropagation()});
  panel.querySelectorAll("nav a").forEach(function(a){a.addEventListener("click",function(){toggle(false)})});
  panel.querySelectorAll("[data-lang]").forEach(function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"),true);toggle(false);burger.focus()})});
  document.addEventListener("click",function(){toggle(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden){toggle(false);burger.focus()}});
  var form=document.getElementById("cf"), btn=document.getElementById("cf-btn"), st=document.getElementById("cf-status");
  function msg(k,err){if(!st)return;st.setAttribute("data-i18n",k);st.textContent=T[document.documentElement.lang][k];st.className="st "+(err?"err":"ok")}
  if(form)form.addEventListener("submit",function(e){
    e.preventDefault();
    btn.disabled=true; btn.textContent=T[document.documentElement.lang].fSending;
    st.removeAttribute("data-i18n"); st.textContent=""; st.className="st";
    fetch("https://api.web3forms.com/submit",{method:"POST",headers:{Accept:"application/json"},body:new FormData(form)})
      .then(function(r){return r.json()})
      .then(function(d){if(d.success){form.reset();msg("fOk",false)}else{msg("fErr",true)}})
      .catch(function(){msg("fErr",true)})
      .then(function(){btn.disabled=false;btn.textContent=T[document.documentElement.lang].fSend});
  });
  var saved=null; try{saved=localStorage.getItem("lang")}catch(e){}
  if(saved&&saved!=="ca") setLang(saved,false);
  document.getElementById("y").textContent=new Date().getFullYear();
})();
