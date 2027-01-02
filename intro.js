/* Pictures that slide by each time the app is opened: who to ask for a house, and what the app can do.
   Once in a visit, closed with one tap, and switched off in Settings (ep-intro-off); epIntro(true) shows them on request. */
(function(){
"use strict";
var HERE=/\/ghar(\.html)?$/.test(location.pathname),KEY="ep-intro-at",AWAY=18e5,still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,EACH=4200;
var S=[
  {h:"घर बनाउँदै हुनुहुन्छ?",p:"प्रेरकलाई सम्पर्क गर्नुहोस्, घर र इन्टेरियर दुवै",e:"Building a house? Talk to Prerak",pics:["ghar-img/stoneb-2-6.webp","ghar-img/prerak-2-6.webp","ghar-img/porch-2-6.webp"],call:1},
  {h:"आफ्नो घर रोज्नुस्",p:"24 थरी नेपाली घर, 1 देखि 3 तलासम्म",e:"Pick a house you like",pics:["ghar-img/towerb-2-6.webp","ghar-img/jaali-2-6.webp","ghar-img/sada-2-6.webp"]},
  {h:"घुमाएर हेर्नुस्",p:"कोठा, पिलर, बिम र स्ल्याब छुट्टाछुट्टै",e:"Turn it with a finger in 3D",pics:["ghar-img/intro-3d-1.webp","ghar-img/intro-3d-2.webp","ghar-img/intro-3d-3.webp","ghar-img/intro-3d-4.webp"]},
  {h:"खर्च सोध्नुस्",p:"नाप, तला र स्तर रोजेर प्रेरकलाई पठाउनुस्",e:"Ask Prerak what it costs",grow:1,pics:["ghar-img/prerak-2-1.webp","ghar-img/prerak-2-2.webp","ghar-img/prerak-2-4.webp","ghar-img/prerak-2-6.webp"]}
];
var css=
  ".epin0{position:fixed;inset:0;z-index:100000;background:linear-gradient(#e8f1f6,#b9d2e4);color:#17252b;display:flex;flex-direction:column;font-family:'Anek Devanagari',Mukta,'Noto Sans Devanagari','Nirmala UI',system-ui,sans-serif;transition:opacity .25s}"+
  ".epin0.bye{opacity:0;pointer-events:none}.epin0 button{font-family:inherit;cursor:pointer}"+
  ".epin0 .sk{position:absolute;right:10px;top:calc(8px + env(safe-area-inset-top));z-index:2;border:0;background:rgba(255,255,255,.75);color:#17252b;border-radius:999px;padding:9px 18px 7px;min-height:44px;font-size:16px;font-weight:700}"+
  ".epin0 .tr{flex:1;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.epin0 .tr::-webkit-scrollbar{display:none}"+
  ".epin0 section{flex:0 0 100%;scroll-snap-align:center;scroll-snap-stop:always;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0;padding:calc(56px + env(safe-area-inset-top)) 0 0;text-align:center}"+
  ".epin0 h2{font-size:clamp(31px,9vw,44px);line-height:1.2;font-weight:800;color:#a63f27;margin:0;padding:0 16px}"+
  ".epin0 p{font-size:clamp(19px,5.2vw,25px);line-height:1.4;font-weight:650;margin:4px 0 0;padding:0 18px}"+
  ".epin0 small{font-size:15px;color:#2b4650;margin-top:2px;padding:0 18px}"+
  ".epin0 .pic{position:relative;flex:0 1 auto;min-height:0;aspect-ratio:1/1;width:min(100% - 32px,600px);margin:20px 0 4px;border-radius:20px;overflow:hidden;background:#a9c8e2;box-shadow:0 16px 40px rgba(23,37,43,.26)}"+
  ".epin0 .pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}.epin0 .pic img.on{opacity:1}"+
  ".epin0 .tel{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:8px}.epin0 .tel a{flex:1;min-width:0;background:#f3a51d;color:#17252b;text-decoration:none;font-size:18px;font-weight:800;border-radius:12px;padding:13px 4px 11px;font-variant-numeric:tabular-nums;white-space:nowrap}"+
  ".epin0 .bt{display:flex;align-items:center;justify-content:space-between;gap:14px;width:min(100%,672px);margin:0 auto;padding:14px 16px calc(16px + env(safe-area-inset-bottom))}"+
  ".epin0 .dt{display:flex;gap:7px}.epin0 .dt i{width:9px;height:9px;border-radius:9px;background:#fff;transition:width .25s,background .25s}.epin0 .dt i.on{width:26px;background:#a63f27}"+
  ".epin0 .nx{border:0;background:#17252b;color:#fff;border-radius:13px;font-size:18px;font-weight:750;padding:13px 26px 11px;min-width:150px;min-height:50px}"+
  "@media(max-height:480px){.epin0 section{padding-top:12px}.epin0 small{display:none}.epin0 .pic{margin-top:8px}.epin0 h2{font-size:26px}.epin0 .bt{padding-top:8px;padding-bottom:8px}}"+
  "@media(prefers-reduced-motion:reduce){.epin0,.epin0 .pic img,.epin0 .dt i{transition:none}}@media print{.epin0{display:none!important}}";
function open(){
  if(document.querySelector(".epin0"))return;
  if(!document.getElementById("epin0css")){var st=document.createElement("style");st.id="epin0css";st.textContent=css;document.head.appendChild(st);}
  var d=document.createElement("div"),back=document.activeElement,cur=0,auto=!still,t=0,pt=0,n=S.length;
  d.className="epin0 no-tr";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","इस्टिमेट प्रोले के गर्छ");
  d.innerHTML='<button type="button" class="sk">छोड्नुस्</button><div class="tr" tabindex="-1">'+S.map(function(s){
    return '<section><h2>'+s.h+'</h2><p>'+s.p+'</p><small lang="en">'+s.e+'</small><div class="pic">'+(s.call?'<div class="tel"><a href="tel:+9779801069733">9801069733</a><a href="https://wa.me/9779801069733?text='+encodeURIComponent("EstimatePro बाट: घर बनाउने कुरा गर्न चाहन्छु।")+'" target="_blank" rel="noopener">WhatsApp</a></div>':'')+'</div></section>';
  }).join("")+'</div><div class="bt"><div class="dt" aria-hidden="true">'+S.map(function(){return "<i></i>";}).join("")+'</div><button type="button" class="nx">अर्को</button></div>';
  document.body.appendChild(d);
  var tr=d.querySelector(".tr"),sec=d.querySelectorAll("section"),dt=d.querySelectorAll(".dt i"),nx=d.querySelector(".nx");
  function load(i){ // the pictures of a slide are fetched when it is next in turn, not all at the start
    if(!S[i]||sec[i]._l)return;sec[i]._l=1;var box=sec[i].querySelector(".pic");
    S[i].pics.forEach(function(u,k){var im=new Image();im.alt="";im.onload=function(){im._ok=1;if(!box.querySelector("img.on"))im.classList.add("on");};im.onerror=function(){im.remove();};im.src=u;box.insertBefore(im,box.querySelector(".tel"));});
  }
  function turn(){ // within a slide: the next picture that has come in
    clearInterval(pt);var box=sec[cur].querySelector(".pic"),a=box.querySelectorAll("img");
    if(a.length<2)return;
    if(still){for(var i=0;i<a.length;i++)a[i].classList.toggle("on",i===(S[cur].grow?a.length-1:0));return;}
    pt=setInterval(function(){var a=[].slice.call(box.querySelectorAll("img")).filter(function(x){return x._ok;}),k=a.findIndex(function(x){return x.classList.contains("on");});
      if(a.length<2)return;if(S[cur].grow&&k===a.length-1)return;var q=(k+1)%a.length;a.forEach(function(x,i){x.classList.toggle("on",i===q);});},S[cur].grow?950:S[cur].call?1900:1250);
  }
  function at(i){cur=i;for(var k=0;k<n;k++){dt[k].classList.toggle("on",k===i);sec[k].inert=k!==i;}
    nx.textContent=i===n-1?"सुरु गर्नुस्":"अर्को";load(i);load(i+1);turn();
    clearTimeout(t);if(auto&&i<n-1)t=setTimeout(function(){go(i+1);},EACH);}
  function go(i){var x=i*tr.clientWidth;if(tr.scrollTo)tr.scrollTo({left:x,behavior:still?"auto":"smooth"});else tr.scrollLeft=x;at(i);}
  function hold(){auto=false;clearTimeout(t);}
  function close(){clearTimeout(t);clearInterval(pt);removeEventListener("keydown",key,true);removeEventListener("resize",fit);d.classList.add("bye");document.dispatchEvent(new Event("epintroclose"));setTimeout(function(){d.remove();},still?0:260);
    try{if(back&&back.focus&&back!==document.body)back.focus({preventScroll:true});}catch(e){}}
  function key(e){if(e.key==="Escape"){e.stopPropagation();close();}else if(e.key==="ArrowRight"&&cur<n-1){hold();go(cur+1);}else if(e.key==="ArrowLeft"&&cur>0){hold();go(cur-1);}
    else if(e.key==="Tab"){var f=[].slice.call(d.querySelectorAll("button,section:not([inert]) a")),k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?f.length-1:1))%f.length].focus();}}
  function fit(){tr.scrollLeft=cur*tr.clientWidth;}
  tr.addEventListener("pointerdown",hold,{passive:true});tr.addEventListener("touchstart",hold,{passive:true});
  tr.addEventListener("scroll",function(){if(auto)return;var i=Math.round(tr.scrollLeft/(tr.clientWidth||1));if(i!==cur&&sec[i])at(i);},{passive:true});
  nx.onclick=function(){hold();if(cur<n-1)go(cur+1);else close();};d.querySelector(".sk").onclick=close;
  addEventListener("keydown",key,true);addEventListener("resize",fit);
  at(0);try{nx.focus({preventScroll:true});}catch(e){}
}
function off(){try{return localStorage.getItem("ep-intro-off")==="1";}catch(e){return false;}}
function seen(v){try{if(v)sessionStorage.setItem(KEY,String(Date.now()));return +sessionStorage.getItem(KEY)||0;}catch(e){return Date.now();}} // no memory: never show, or it would come on every page
window.epIntroOff=function(v){if(v===undefined)return off();try{if(v)localStorage.setItem("ep-intro-off","1");else localStorage.removeItem("ep-intro-off");}catch(e){}return off();};
window.epIntro=function(force){
  if(!force){
    // a visit ends when the app is closed, or has been away for half an hour
    var fresh=Date.now()-seen()>AWAY;if(!seen(1)||!fresh||off())return;
    // on the cost page: not over a choice that somebody sent or picked in the gallery
    if(HERE&&window.epQuiet)return;
  }
  open();
};
epIntro();
// the time of leaving is what counts; on coming back after long, not over something half done
document.addEventListener("visibilitychange",function(){
  if(document.hidden){seen(1);return;}
  var a=document.activeElement;
  if(document.querySelector(".overlay.open,dialog[open],.nav-open,.epin0")||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))||Date.now()-seen()<=AWAY)return;
  epIntro();
});
addEventListener("pagehide",function(){if(!document.hidden)seen(1);});
})();
