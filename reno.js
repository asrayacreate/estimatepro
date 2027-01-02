/* An old house and the same house after renovation: one picture over the other, the line between them is dragged.
   Put <div data-reno></div> on a page and load this file. Our own drawings, not photos of a finished job (made with reno.py). */
(function(){
"use strict";
var D=document,W={h:["पुरानो","Before"],n:["मर्मतपछि","After"],k:["पुरानो र मर्मतपछिको घर, दायाँबायाँ सार्नुहोस्","Old and renovated house, slide left or right"]};
function en(){var l="";try{l=localStorage.getItem("ep-lang")||"";}catch(e){}return l?l==="en":D.documentElement.lang==="en";}
var css=D.createElement("style");css.textContent=
".rn{--p:50%;position:relative;aspect-ratio:5/4;border-radius:18px;overflow:hidden;background:#9fb6cc;touch-action:pan-y;cursor:ew-resize;user-select:none;-webkit-user-select:none}"+
".rn img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;-webkit-user-drag:none}.rn .o{clip-path:inset(0 calc(100% - var(--p)) 0 0)}"+
".rn b{position:absolute;top:14px;padding:8px 13px 5px;border-radius:9px;font-size:17px;line-height:1.1;font-weight:750;color:#fff;background:rgba(19,33,58,.82);pointer-events:none}.rn .bo{left:14px}.rn .bn{right:14px;background:#a03a22}"+
".rn i{position:absolute;top:0;bottom:0;left:var(--p);width:4px;margin-left:-2px;background:#fff;box-shadow:0 0 10px rgba(0,0,0,.35);pointer-events:none}"+
".rn button{position:absolute;left:var(--p);top:56%;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;border:4px solid #fff;background:#a03a22;color:#fff;padding:0;cursor:ew-resize;box-shadow:0 5px 16px rgba(0,0,0,.4);touch-action:pan-y}.rn button:focus-visible{outline:4px solid #f2a41f;outline-offset:2px}.rn svg{display:block;width:30px;height:30px;margin:auto}";
D.head.appendChild(css);
function make(el){
  if(el._rn)return;el._rn=1;el.className+=" rn";
  function im(k,c){return '<img class="'+c+'" alt="" loading="lazy" decoding="async" draggable="false" width="1280" height="1024" src="reno/'+k+'-720.webp" srcset="reno/'+k+'-720.webp 720w, reno/'+k+'-1280.webp 1280w" sizes="(max-width:860px) 94vw, 720px">';}
  el.innerHTML=im("new","w")+im("old","o")+'<b class="bo"></b><b class="bn"></b><i></i><button type="button" role="slider" aria-valuemin="0" aria-valuemax="100"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5"/></svg></button>';
  var k=el.querySelector("button"),bo=el.querySelector(".bo"),bn=el.querySelector(".bn"),p=50,drag=false,raf=0,touched=false;
  function set(v){p=Math.max(2,Math.min(98,v));el.style.setProperty("--p",p+"%");k.setAttribute("aria-valuenow",Math.round(p));k.setAttribute("aria-valuetext",Math.round(p)+"%");bo.style.opacity=p<24?0:1;bn.style.opacity=p>76?0:1;}
  function at(e){var r=el.getBoundingClientRect();set((e.clientX-r.left)/r.width*100);}
  function mine(){touched=true;cancelAnimationFrame(raf);}
  function words(){var x=en()?1:0;bo.textContent=W.h[x];bn.textContent=W.n[x];k.setAttribute("aria-label",W.k[x]);}
  // a finger moving up or down scrolls the page (touch-action: pan-y); only sideways moves the line
  el.addEventListener("pointerdown",function(e){if(e.button)return;mine();drag=true;try{el.setPointerCapture(e.pointerId);}catch(x){}if(e.pointerType==="mouse")at(e);});
  el.addEventListener("pointermove",function(e){if(drag)at(e);});
  ["pointerup","pointercancel","lostpointercapture"].forEach(function(n){el.addEventListener(n,function(){drag=false;});});
  k.addEventListener("keydown",function(e){var d={ArrowLeft:-5,ArrowDown:-5,ArrowRight:5,ArrowUp:5,PageDown:-20,PageUp:20}[e.key],v=e.key==="Home"?2:e.key==="End"?98:d?p+d:null;if(v!==null){e.preventDefault();mine();set(v);}});
  words();set(50);new MutationObserver(words).observe(D.documentElement,{attributes:true,attributeFilter:["lang"]});
  // once it is on screen the line moves by itself, one time, to show that it can be moved
  if(window.IntersectionObserver&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)){var io=new IntersectionObserver(function(x){if(!x[0].isIntersecting)return;
    var g=el.querySelectorAll("img");if(!g[0].complete||!g[1].complete){setTimeout(function(){io.unobserve(el);io.observe(el);},400);return;}
    io.disconnect();var t0=0;raf=requestAnimationFrame(function f(t){if(touched)return;t0=t0||t;var q=(t-t0)/3600;if(q>=1){set(50);return;}set(50+32*Math.sin(q*2*Math.PI)*(1-q*.25));raf=requestAnimationFrame(f);});},{threshold:.5});io.observe(el);}
}
function all(){D.querySelectorAll("[data-reno]").forEach(make);}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",all);else all();
})();
