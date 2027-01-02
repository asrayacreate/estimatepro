/* The side menu of the homeowner's pages (/ghar and /namuna): who is asking, settings, and the way to everything else.
   The name and phone number stay on the visitor's own phone ("ep-visitor") and go out only inside the WhatsApp message they send.
   It is not a sign-in. Nothing here is needed to look at houses or to ask. */
(function(){
"use strict";
var KEY="ep-visitor",D=document,page=D.getElementById("form")?"ghar":"namuna";
function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function put(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}}
function visit(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v);}catch(e){return "1";}}
function who(){try{var o=JSON.parse(get(KEY));return o&&o.name&&o.phone?o:null;}catch(e){return null;}}
function digits(s){return String(s).replace(/[०-९]/g,function(c){return c.charCodeAt(0)-2406;}).replace(/[^\d+]/g,"").replace(/^(\+|00)?977(?=\d{7,10}$)/,"");}
function clean(s){return String(s||"").replace(/\s+/g," ").trim().slice(0,60);}
window.epWho=function(){var w=who();return w?"\nनाम: "+w.name+"\nफोन: "+w.phone+(w.place?"\nठेगाना: "+w.place:""):"";};
var I={pic:'<path d="M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5v.1"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',keep:'<path d="M6 3h12v18l-6-4-6 4z"/>',set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.4"/><circle cx="8" cy="17" r="2.4"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.2v.1"/>',
  lang:'<path d="M4 5h9M8.5 3v2M11 5c-1 4-4 7-7 8M6 8c1 2.5 3 4 5.5 5"/><path d="M12.5 21l4-10 4 10M14 17.5h5"/>',chat:'<path d="M4 20l1.3-4A8 8 0 1 1 8.3 18.9z"/><path d="M8.5 10.5h7M8.5 13.5h4"/>',call:'<path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/>',web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',app:'<path d="M5 3h14v18H5zM8 7h8M8 11h2M12 11h1M15 11h1M8 15h2M12 15h1M15 15h1"/>',man:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3.5-7 8-7s8 2 8 7"/>'};
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+"</svg>";}
var st=D.createElement("style");st.textContent=
  ".mbar{position:sticky;top:0;z-index:6;background:#fff;border-bottom:1px solid #d3dcda;padding-top:env(safe-area-inset-top)}.mbar div{max-width:900px;margin:0 auto;display:flex;align-items:center;gap:8px;padding:4px 10px 4px 4px}"+
  ".mbar button{border:0;background:none;min-width:48px;height:48px;display:grid;place-items:center;border-radius:10px;padding:0 10px}.mbar svg{width:27px;height:27px}.mbar b{flex:1;min-width:0;font-size:20px;font-weight:800;line-height:1.2;padding-top:3px}.mbar b small{display:block;font-size:13.5px;font-weight:600;color:#52636a}"+
  ".mbar .bk{flex:none;min-height:44px;display:flex;align-items:center;padding:3px 12px 0;border:2px solid #1f5a45;border-radius:999px;color:#1f5a45;text-decoration:none;font-weight:750;font-size:16px;white-space:nowrap}"+
  ".mbar .me{width:40px;min-width:40px;height:40px;border-radius:50%;background:#1f5a45;color:#fff;font-weight:800;font-size:18px;padding:3px 0 0}.mbar .me svg{width:22px;height:22px;margin-top:-3px}"+
  "dialog.mn{border:0;padding:0;margin:0;position:fixed;inset:0 auto 0 0;width:min(340px,88vw);height:100%;max-height:none;max-width:none;background:#fff;color:#17252b;overflow:auto;overscroll-behavior:contain;box-shadow:8px 0 40px rgba(14,24,29,.35)}"+
  "dialog.mn[open]{animation:mnin .24s cubic-bezier(.2,.7,.3,1)}@keyframes mnin{from{transform:translateX(-100%)}}dialog.mn::backdrop,dialog.ms::backdrop{background:rgba(14,24,29,.6)}"+
  ".mn .hd{background:#1f5a45;color:#fff;padding:calc(18px + env(safe-area-inset-top)) 12px 16px 18px;position:relative}.mn .hd b{display:block;font-size:21px;font-weight:800;line-height:1.25;padding-right:48px;overflow-wrap:anywhere}.mn .hd small{display:block;font-size:16px;color:#d5e8df}"+
  ".mn .hd .ed{border:2px solid #fff;background:none;color:#fff;border-radius:999px;font-weight:700;font-size:16px;padding:7px 16px 5px;margin-top:10px;min-height:44px}.mn .cl{position:absolute;right:6px;top:calc(6px + env(safe-area-inset-top));width:46px;height:46px;border:0;background:none;color:#fff;font-size:30px;line-height:1}"+
  ".mn nav{padding:8px 0 calc(20px + env(safe-area-inset-bottom))}.mn nav a,.mn nav>button{display:flex;align-items:center;gap:14px;width:100%;min-height:52px;padding:8px 18px 6px;border:0;background:none;text-align:left;text-decoration:none;color:inherit;font-size:18px;font-weight:650;line-height:1.3}.mn nav svg{width:25px;height:25px;flex:none;color:#a63f27}.mn nav a:active,.mn nav>button:active{background:#edf1ef}.mn hr{border:0;border-top:1px solid #d3dcda;margin:6px 0}"+
  ".mtab{background:#fff;border-bottom:1px solid #d3dcda}.mtab{display:flex;justify-content:center;gap:2px;padding:4px 6px}.mtab a,.mtab button{flex:1;max-width:210px;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;border:0;background:none;text-decoration:none;color:#3c4d54;font-size:15px;font-weight:700;line-height:1.25;padding:6px 2px 4px;border-radius:10px;min-height:52px}.mtab svg{width:23px;height:23px;color:#a63f27}.mtab [aria-current]{background:#f6e6df;color:#7d2a17}.mtab a:active,.mtab button:active{background:#edf1ef}.mtab span{white-space:nowrap}"+
  ".sh{display:flex;align-items:center;justify-content:space-between}.sh button{width:46px;height:46px;border:0;background:none;font-size:29px;line-height:1;margin:-10px -10px -6px 0}.ms .sg+small{display:block;color:#52636a;font-size:14.5px;margin-top:5px}.ms p:has(+.sg){margin:14px 0 5px;color:inherit;font-weight:700}.sg{display:flex;gap:6px}.sg button{flex:1;min-height:46px;border:2px solid #d3dcda;background:#fff;border-radius:9px;font-weight:700;font-size:16.5px;padding:5px 4px 3px}.sg button[aria-pressed=true]{background:#17252b;border-color:#17252b;color:#fff}.ms .del{border:0;background:none;color:#a5231b;font-weight:700;font-size:16.5px;padding:10px 0;min-height:44px;margin-top:6px;text-align:left}"+
  "dialog.ms{border:0;padding:20px 18px calc(18px + env(safe-area-inset-bottom));margin:auto auto 0;width:min(560px,100%);max-width:100%;border-radius:18px 18px 0 0;background:#fff;color:#17252b}dialog.ms[open]{animation:msin .26s ease-out}@keyframes msin{from{transform:translateY(60px);opacity:0}}@media(min-width:640px){dialog.ms{margin:auto;border-radius:18px}}"+
  ".ms h2:focus{outline:none}.ms h2{margin:0 0 4px;font-size:24px;line-height:1.25;font-weight:800}.ms p{margin:0 0 12px;color:#52636a;font-size:16px;line-height:1.45}.ms label{display:block;font-weight:700;font-size:17px;margin:10px 0 4px}.ms input{width:100%;border:2px solid #b9c6c3;border-radius:10px;font:inherit;font-size:19px;padding:11px 12px 9px;background:#fff;color:inherit}.ms input[aria-invalid=true]{border-color:#a5231b}.ms .er{color:#a5231b;font-weight:650;margin:8px 0 0}.ms .er:empty{display:none}"+
  ".ms .ok{width:100%;border:0;border-radius:10px;background:#f2a41f;color:#2a1a00;font-weight:750;font-size:18px;padding:14px 12px 12px;margin-top:16px}.ms .la{width:100%;border:0;background:none;color:#1f5a45;font-weight:700;font-size:17px;min-height:48px;margin-top:4px}"+
  ".goup{position:fixed;right:12px;bottom:calc(22px + env(safe-area-inset-bottom));z-index:4;width:50px;height:50px;border:3px solid #fff;border-radius:50%;background:#1f5a45;color:#fff;display:grid;place-items:center;padding:0;box-shadow:0 6px 18px rgba(14,24,29,.34);transition:opacity .2s,transform .2s,visibility .2s}.goup[hidden]{display:grid!important;opacity:0;visibility:hidden;transform:translateY(14px)}.goup svg{width:25px;height:25px}"+
  "@media(prefers-reduced-motion:reduce){.goup{transition:none}dialog.mn[open],dialog.ms[open]{animation:none}}@media print{.goup,.mbar,.mtab,dialog.mn,dialog.ms{display:none!important}}";
D.head.appendChild(st);
function dlg(c,label){var d=D.createElement("dialog");d.className=c;d.setAttribute("aria-label",label);D.body.appendChild(d);d.addEventListener("click",function(e){if(e.target===d)shut(d);});return d;}
function show(d){if(d.open)return;if(d.showModal)d.showModal();else d.setAttribute("open","");}
function shut(d){if(!d.open)return;if(d.close)d.close();else{d.removeAttribute("open");d.dispatchEvent(new Event("close"));}}

/* ---- name and phone ---- */
var ms=dlg("ms","नाम र फोन नम्बर"),next=null;
ms.innerHTML='<form novalidate><h2 id="msH" tabindex="-1" autofocus></h2><p>प्रेरकले तपाईंलाई चिन्न र फोन गर्न यो चाहिन्छ। यो तपाईंकै फोनमा रहन्छ, सोधपुछ पठाउँदा मात्र प्रेरककहाँ जान्छ।</p>'+
  '<label for="msN">तपाईंको नाम</label><input id="msN" name="name" autocomplete="name" maxlength="60"><label for="msP">फोन नम्बर</label><input id="msP" name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="98XXXXXXXX"><label for="msA">घर बनाउने ठाउँ (नराखे पनि हुन्छ)</label><input id="msA" name="place" maxlength="60" placeholder="हेटौँडा-2"><p class="er" role="alert"></p>'+
  '<button class="ok" type="submit"></button><button class="la" type="button"></button></form>';
var q=function(s){return ms.querySelector(s);};
function ask(after){ // after: the inquiry link that was pressed, if any
  var w=who()||{};next=after||null;q("h2").textContent=w.name?"मेरो विवरण":"आफ्नो नाम र फोन राख्नुस्";
  q("#msN").value=w.name||clean((function(){try{return JSON.parse(get("ep-login")).name;}catch(e){return "";}})());q("#msP").value=w.phone||"";q("#msA").value=w.place||"";q(".er").textContent="";
  q("#msN").removeAttribute("aria-invalid");q("#msP").removeAttribute("aria-invalid");
  q(".ok").textContent=after?"राखेर सोधपुछ पठाउने":"राख्ने";q(".la").textContent=after?"पछि गर्छु, सोधपुछ मात्र पठाउने":w.name?"फर्कने":"पछि गर्छु";show(ms);
}
function onward(){var a=next;next=null;shut(ms);if(a){if(window.epAgain)epAgain();a._go=1;a.click();}}
q("form").addEventListener("submit",function(e){e.preventDefault();
  var n=clean(q("#msN").value),p=digits(q("#msP").value),good=/^(9[678]\d{8}|0?\d{2}\d{6,7})$/.test(p),er=q(".er");
  q("#msN").setAttribute("aria-invalid",!n);q("#msP").setAttribute("aria-invalid",!good);
  if(!n){er.textContent="नाम राख्नुस्।";q("#msN").focus();return;}if(!good){er.textContent="फोन नम्बर मिलेन। मोबाइल भए 10 अंकको हुन्छ।";q("#msP").focus();return;}
  put(KEY,JSON.stringify({name:n,phone:p,place:clean(q("#msA").value)}));paint();if(window.epAgain)epAgain();onward();});
q(".la").addEventListener("click",onward);ms.addEventListener("close",function(){next=null;});
// before an inquiry goes out: once more, as long as there is no name
D.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("#ask,#wa");if(!a)return;if(a._go){a._go=0;return;}if(who())return;e.preventDefault();ask(a);});

/* ---- the menu ---- */
var bar=D.createElement("div");bar.className="mbar noprint";bar.innerHTML='<div><button type="button" class="op" aria-label="मेनु खोल्ने" aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><b>इस्टिमेट प्रो<small>प्रेरक मल्टिपर्पज, हेटौँडा</small></b><button type="button" class="me" aria-label="मेरो विवरण"></button></div>';
// opened from the app's own menu: a clear way back
var fromApp=false;try{fromApp=sessionStorage.getItem("ep-from-app")==="1";}catch(e){}
if(fromApp){var bk=D.createElement("a");bk.className="bk";bk.href="app";bk.textContent="‹ एपमा फर्कने";bar.firstChild.insertBefore(bk,bar.querySelector(".me"));bar.querySelector("small").remove();}
D.body.insertBefore(bar,D.body.firstChild);
// the same four everywhere: house cost, gallery, settings, language
var tabs=D.createElement("nav");tabs.className="mtab noprint";tabs.setAttribute("aria-label","पाना");
tabs.innerHTML=[["home","घरको खर्च","ghar",page==="ghar"],["pic","ग्यालरी","namuna",page==="namuna"]].map(function(t){return '<a href="'+t[2]+'"'+(t[3]?' aria-current="page"':"")+">"+ic(t[0])+"<span>"+t[1]+"</span></a>";}).join("")+
  '<button type="button" data-t="set">'+ic("set")+"<span>सेटिङ्स</span></button>"+(window.epGharLang?'<button type="button" data-t="lang">'+ic("lang")+"<span>"+(window.epEN?"नेपाली":"English")+"</span></button>":"");
bar.after(tabs);
tabs.addEventListener("click",function(e){var b=e.target.closest("[data-t]");if(b){if(b.dataset.t==="set")settings();else epGharLang(window.epEN?"ne":"en");return;}
  var a=e.target.closest("a");if(a&&a.hasAttribute("aria-current")){e.preventDefault();window.scrollTo&&window.scrollTo(0,0);}});
var mn=dlg("mn","मेनु"),sd=dlg("ms","सेटिङ्स");
function link(i,t,h,x){return '<a href="'+h+'"'+(x||"")+">"+ic(i)+"<span>"+t+"</span></a>";}
function btn(i,t,a){return '<button type="button" data-a="'+a+'">'+ic(i)+"<span>"+t+"</span></button>";}
function seg(t,k,v,o){return "<p>"+t+'</p><div class="sg" role="group" aria-label="'+t+'">'+o.map(function(x){return '<button type="button" data-k="'+k+'" data-v="'+x[0]+'" aria-pressed="'+(x[0]===v)+'">'+x[1]+"</button>";}).join("")+"</div>";}
function kept(){try{return JSON.parse(get("ep-ghar-saved")).length;}catch(e){return 0;}}
function paint(){
  var w=who(),k=kept(),wa=D.getElementById("wa");
  var me=bar.querySelector(".me");if(w)me.textContent=Array.from(w.name)[0].toUpperCase();else me.innerHTML=ic("man");
  mn.innerHTML='<div class="hd"><button type="button" class="cl" data-a="close" aria-label="मेनु बन्द गर्ने">×</button><b></b><small></small><button type="button" class="ed" data-a="me"></button></div><nav>'+
    (page==="ghar"?btn("home","घरको खर्च सोध्ने","form"):link("home","घरको खर्च सोध्ने","ghar"))+link("pic","ग्यालरी","namuna")+(k?(page==="ghar"?btn("keep","मैले राखेका घर ("+k+")","kept"):link("keep","मैले राखेका घर ("+k+")","ghar#kept")):"")+
    (window.epGharLang?btn("lang",window.epEN?"नेपालीमा हेर्ने":"English","lang"):"")+"<hr>"+
    link("call","प्रेरकलाई बोलाउने","tel:+9779801069733")+(wa?btn("chat","WhatsApp मा सोध्ने","wa"):"")+link("home","इस्टिमेट प्रोको वेबसाइट","./")+link("web","प्रेरकको वेबसाइट","https://prerakmultipurpose.com/",' target="_blank" rel="noopener"')+"<hr>"+
    (window.epIntro?btn("info","यो पानाको परिचय","intro"):"")+link("app",fromApp?"एपमा फर्कने":"ठेकेदार र इन्जिनियरको एप","app")+btn("set","सेटिङ्स","set")+"</nav>";
  var hb=mn.querySelector(".hd b"),hs=mn.querySelector(".hd small");if(w){hb.dataset.raw=hs.dataset.raw="";}hb.textContent=w?w.name:"नमस्ते";mn.querySelector(".hd small").textContent=w?w.phone+(w.place?", "+w.place:""):"नाम र फोन राख्नुभयो भने प्रेरकले चिन्छ।";mn.querySelector(".ed").textContent=w?"विवरण फेर्ने":"नाम र फोन राख्ने";
}
function settings(){
  sd.innerHTML='<div class="sh"><h2 tabindex="-1" autofocus>सेटिङ्स</h2><button type="button" data-a="close" aria-label="बन्द गर्ने">×</button></div>'+
    (window.epSetLook?seg("थिम","look",epLook(),[["d","दिन"],["e","साँझ"],["n","रात"]])+'<small>एउटै घर फरक उज्यालोमा देखिन्छ।</small>':"")+
    (window.epGharLang?seg("भाषा","lang",window.epEN?"en":"ne",[["ne","नेपाली"],["en","English"]]):"")+
    (page==="ghar"?seg("घरको नाप","unit",S.m?"m":"f",[["f","फिट"],["m","मिटर"]]):"")+seg("चित्र आफैँ चल्ने","still",get("ep-ghar-still")==="1"?"1":"0",[["0","चल्ने"],["1","नचल्ने"]])+(window.epIntroOff?seg("सुरुका चित्र","intro",epIntroOff()?"1":"0",[["0","देखाउने"],["1","नदेखाउने"]]):"")+
    (who()||kept()?'<button type="button" class="del" data-a="del">मेरो विवरण र राखेका घर मेटाउने</button>':"");
  show(sd);
}
sd.addEventListener("click",function(e){var b=e.target.closest("[data-a],[data-k]");if(!b)return;var k=b.dataset.k,v=b.dataset.v,on=b.getAttribute("aria-pressed")==="true";
  if(k==="look"){epSetLook(on?"":v);settings();}
  else if(k==="lang"){if(!on)epGharLang(v);}
  else if(k==="intro"){epIntroOff(v==="1");settings();}
  else if(k==="unit"){if(!on){D.getElementById("unit").click();settings();}}
  else if(k==="still"){if(!on){put("ep-ghar-still",v==="1"?"1":null);location.reload();}}
  else if(b.dataset.a==="close")shut(sd);
  else if(b.dataset.a==="del"){if(b._sure){put(KEY,null);put("ep-ghar-saved",null);put("ep-ghar",null);location.reload();}else{b._sure=1;b.textContent="साँच्चै मेटाउने? फेरि थिच्नुस्";}}});
function to(id){shut(mn);var e=D.getElementById(id);if(e)setTimeout(function(){e.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});},30);}
mn.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b)return;var a=b.dataset.a;
  if(a==="close")shut(mn);else if(a==="me"){shut(mn);ask();}else if(a==="set"){shut(mn);settings();}
  else if(a==="lang")epGharLang(window.epEN?"ne":"en");else if(a==="form"||a==="kept")to(a);else if(a==="wa"){shut(mn);D.getElementById("wa").click();}else if(a==="intro"){shut(mn);epIntro(true);}});
bar.querySelector(".op").addEventListener("click",function(){paint();show(mn);});bar.querySelector(".me").addEventListener("click",function(){ask();});
paint();
/* ---- back to the top, above the fixed buttons where the page has them ---- */
var up=D.createElement("button"),foot=D.querySelector(".foot");up.type="button";up.className="goup noprint";up.hidden=true;up.setAttribute("aria-label","माथि जाने");
up.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';D.body.appendChild(up);
function upShow(){up.hidden=window.scrollY<innerHeight*1.2;if(foot&&!up.hidden)up.style.bottom=(foot.offsetHeight+12)+"px";}
window.addEventListener("scroll",upShow,{passive:true});
up.addEventListener("click",function(){window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});});
/* A tab left open for days, or one the browser brings back from its own store, must not go on showing an old page:
   when it comes to the front it asks for the newest version number (the one in service-worker.js) and loads again if it is behind.
   The choices are kept (ep-ghar). Not while somebody types, and at most once in 11 minutes for a version, since the host itself may lag. */
var me=D.querySelector('script[src*="ghar-menu.js"]'),VER=me&&+(/[?&]v=(\d+)/.exec(me.getAttribute("src"))||[])[1]||0,asked=0;
function newest(){var n=Date.now();if(!VER||!window.fetch||D.visibilityState==="hidden"||n-asked<60000)return;asked=n;
  fetch("service-worker.js?_="+n,{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).then(function(t){
    var v=+(/estimatepro-v(\d+)/.exec(t)||[])[1]||0,a=D.activeElement,g=(visit("ep-newest")||"").split(":");
    if(v<=VER||(a&&/^(INPUT|TEXTAREA)$/.test(a.nodeName))||(+g[0]===v&&n-g[1]<66e4))return;
    visit("ep-newest",v+":"+n);location.reload();}).catch(function(){asked=0;});}
D.addEventListener("visibilitychange",newest);window.addEventListener("pageshow",newest);window.addEventListener("focus",newest);setInterval(newest,9e5);setTimeout(newest,2500);
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener("message",function(e){if(e.data==="ep-version"&&e.ports[0])e.ports[0].postMessage(VER);});
// once in a visit, after the opening pictures; never over a choice somebody sent or picked in the gallery
if(page==="ghar"&&!who()&&!window.epQuiet&&!visit("ep-asked")){
  var go=function(){if(who()||ms.open||mn.open||sd.open||visit("ep-asked"))return;visit("ep-asked","1");ask();};
  if(D.querySelector(".epin0"))D.addEventListener("epintroclose",function(){setTimeout(go,600);},{once:true});else setTimeout(go,6000);
}
})();
