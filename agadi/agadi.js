/* The front page. Two things are meant to be filled in later:
   PLAY_LINK  the Google Play address of EstimatePro. Empty = "download" puts the app on the phone from this website
              (the browser's own install). With an address, every download button goes to Google Play instead.
   PRODUCTS   url: "" = shown with its icon only; put the address there when an app opens to the public. */
var PLAY_LINK="";
var PRODUCTS=[
  {icon:"ganak",ne:"गणक",en:"Ganak",pne:"नेपाली क्यालकुलेटर र नाप बदल्ने टुल",pen:"Nepali calculators and unit converters",url:"https://asrayacreate.github.io/ganak/",play:"https://play.google.com/store/apps/details?id=io.github.asrayacreate.twa"},
  {icon:"yaan",ne:"यान",en:"Yaan",pne:"सुमो र EV को टिकट बुकिङ",pen:"Ticket booking for Sumo and EV",url:"https://yaan-customer.vercel.app",play:""},
  {icon:"prerak",ne:"प्रेरक मल्टिपर्पज",en:"Prerak Multipurpose",pne:"घर निर्माण र इन्टेरियर",pen:"House building and interiors",url:"https://prerakmultipurpose.com/",play:""},
  {icon:"bolne",ne:"बोल्ने सूचना",en:"Bolne Suchana",pne:"पैसा आएको वा गएको नेपालीमा बोलेर सुनाउने",pen:"Says it aloud in Nepali when money comes in or goes out",url:"",play:""},
  {icon:"khata",ne:"एकाउन्ट किपर",en:"Account Keeper",pne:"पसल र साना व्यवसायको हिसाबकिताब",pen:"Accounts for shops and small businesses",url:"",play:""},
  {icon:"shuddha",ne:"शुद्धटाइप",en:"ShuddhaType",pne:"नेपाली किबोर्ड",pen:"Nepali keyboard",url:"",play:""},
  {icon:"",ini:"डा",ne:"डाक्टर साप",en:"Doctor Saap",pne:"स्वास्थ्य सम्बन्धी एप",pen:"A health app",url:"",play:""}
];
(function(){
"use strict";
var D=document,$=function(i){return D.getElementById(i);},each=function(s,f,r){[].forEach.call((r||D).querySelectorAll(s),f);};
var EN=false;try{EN=localStorage.getItem("ep-lang")==="en";}catch(e){}
var still=matchMedia("(prefers-reduced-motion:reduce)").matches,light=navigator.connection&&navigator.connection.saveData;
function t(n,e){return EN?e:n;}

/* ---- language: the page is written in Nepali, English sits beside it ---- */
function words(){
  D.documentElement.lang=EN?"en":"ne";
  each("[data-en]",function(x){if(x._ne==null)x._ne=x.innerHTML;x.innerHTML=EN?x.getAttribute("data-en"):x._ne;});
  $("lang").textContent=EN?"नेपाली":"EN";$("lang").setAttribute("aria-label",EN?"नेपालीमा हेर्ने":"Read in English");$("lang").lang=EN?"ne":"en";$("up").setAttribute("aria-label",EN?"Back to the top":"माथि जाने");
  prods();reel();homes();say();tell();
}
$("lang").onclick=function(){EN=!EN;try{localStorage.setItem("ep-lang",EN?"en":"ne");}catch(e){}words();};

/* ---- somebody who already has work in the app on this phone ---- */
try{var P=JSON.parse(localStorage.getItem("prerak-projects")||"[]"),Q=JSON.parse(localStorage.getItem("prerak-est")||"{}");
  if((P&&P.length)||(Q&&Q.quote&&Q.quote.items&&Q.quote.items.length)||localStorage.getItem("prerak-profile"))$("back").hidden=false;}catch(e){}
// opened from an older icon on the phone: the same line, beside the two buttons for the app
var alone=false;try{alone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;if(alone)$("back").hidden=false;}catch(e){}

/* ---- download: the browser's own install where there is one, short steps where there is none. What is installed opens the app (start_url in manifest.json) ---- */
var dlAsk=null,dlMine=false,dlBox=$("get"),dlUA=navigator.userAgent,dlIos=/iphone|ipad|ipod/i.test(dlUA)||(/Macintosh/.test(dlUA)&&navigator.maxTouchPoints>1),dlAnd=/android/i.test(dlUA),dlIn=/FBAN|FBAV|FB_IAB|Instagram|Messenger|TikTok|Viber|; wv\)/i.test(dlUA);
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();dlAsk=e;if(dlBox.open)dlSheet("ready");});
window.addEventListener("appinstalled",function(){dlAsk=null;if(dlMine)dlSheet("done");});
// on a computer the browser turns this very tab into the app's window: show the app there, not the website
if(!alone)try{matchMedia("(display-mode: standalone)").addEventListener("change",function(e){if(e.matches&&dlMine)location.href="app";});}catch(e){}
function dlSheet(k){var h,l=[],n="",b='<a class="btn go" href="app">'+t("एप खोल्नुहोस्","Open the app")+"</a>";
  if(k==="done"){h=t("एप राखियो","The app is installed");n=dlAnd?t("फोनको स्क्रिन वा एपको सूचीमा EstimatePro को आइकोन हेर्नुस्। आइकोन आउन एकछिन लाग्न सक्छ।","Look for the EstimatePro icon on your screen or in the app list. It can take a moment to appear."):t("EstimatePro को आइकोनबाट एप खुल्छ।","The EstimatePro icon opens the app.");}
  else if(k==="ready"){h=t("एप डाउनलोड","Download the app");n=t("तल थिच्नुस्, अनि Install थिच्नुस्।","Press below, then press Install.");b='<button type="button" class="btn go" id="gi">'+t("डाउनलोड गर्नुहोस्","Download")+"</button>";}
  else{h=t("एप फोनमा यसरी राख्नुस्","How to put the app on your phone");
    if(dlIn){l=[t("माथिको <b>⋮</b> वा <b>⋯</b> थिच्नुस्","Press <b>⋮</b> or <b>⋯</b> at the top"),dlIos?t("<b>Open in Safari</b> छान्नुस्","Choose <b>Open in Safari</b>"):t("<b>Open in Chrome</b> छान्नुस्","Choose <b>Open in Chrome</b>"),t("त्यहाँ फेरि <b>एप डाउनलोड</b> थिच्नुस्","Press <b>Download the app</b> there again")];}
    else if(dlIos)l=[t("<b>Share</b> थिच्नुस्, तीर माथि गएको चिन्ह","Press <b>Share</b>, the box with an arrow"),t("<b>Add to Home Screen</b> छान्नुस्","Choose <b>Add to Home Screen</b>"),t("<b>Add</b> थिच्नुस्","Press <b>Add</b>")];
    else if(dlAnd)l=[t("Chrome को माथि <b>⋮</b> थिच्नुस्","Press <b>⋮</b> at the top of Chrome"),t("<b>Add to Home screen</b> वा <b>Install app</b> छान्नुस्","Choose <b>Add to Home screen</b> or <b>Install app</b>"),t("<b>Install</b> थिच्नुस्","Press <b>Install</b>")];
    else{h=t("एप कम्प्युटरमा यसरी राख्नुस्","How to put the app on your computer");l=[t("Chrome वा Edge मा यो वेबसाइट खोल्नुस्","Open this website in Chrome or Edge"),t("ठेगाना लेख्ने ठाउँको दायाँपट्टि <b>Install</b> चिन्ह थिच्नुस्","Press the <b>Install</b> sign at the right of the address"),t("<b>Install</b> थिच्नुस्","Press <b>Install</b>")];}
    if(!dlIos&&!dlIn)n=t("Install नदेखिए एप पहिल्यै राखिएको हुन सक्छ, EstimatePro को आइकोन हेर्नुस्।","If Install isn't there, the app may already be on it: look for the EstimatePro icon.");}
  $("gh").textContent=h;$("gs").innerHTML=l.map(function(x){return "<li>"+x+"</li>";}).join("");$("gs").hidden=!l.length;$("gn").textContent=n;$("gn").hidden=!n;$("gb").innerHTML=b;
  if($("gi"))$("gi").onclick=dlGo;if(!dlBox.open)dlBox.showModal?dlBox.showModal():dlBox.setAttribute("open","");}
function dlShut(){dlBox.close?dlBox.close():dlBox.removeAttribute("open");}
function dlGo(){if(PLAY_LINK){window.open(PLAY_LINK,"_blank","noopener");return;}
  if(!dlAsk){dlSheet("how");return;}
  var a=dlAsk;dlAsk=null;dlMine=true;if(dlBox.open)dlShut();
  Promise.resolve(a.prompt()).then(function(){return a.userChoice;}).then(function(c){if(!c||c.outcome!=="accepted")dlMine=false;}).catch(function(){dlMine=false;dlSheet("how");});}
each("[data-dl]",function(b){b.onclick=dlGo;});$("gx").onclick=dlShut;dlBox.onclick=function(e){if(e.target===dlBox)dlShut();};

/* ---- the app plays by itself: first page, menu, work, size, result, quotation ---- */
var ph=$("ph"),tap=ph.querySelector(".tap"),s=0,tm=0,held=still,seen=true,ready=false;
var CAP=[["कम्पनीको नामसहित आफ्नै पहिलो पाना","Your own first page, with your company's name"],0,["बायाँको मेनु खुल्छ","The menu opens from the left"],["कुन काम हो, छान्नुस्","Pick the work"],["नाप हाल्नुस्","Enter the size"],["सामान, ज्याला र जम्मा निस्कियो","Materials, labour and total are out"],["कोटेसन तयार","The quotation is ready"]];
var STAY=[2300,2300,2500,2300,2700,2900,3800],TAP={1:[8,4.2],2:[36,16],3:[81,22],5:[50,96.6]};
function say(){var c=CAP[s]||CAP[0];$("cap").textContent=EN?c[1]:c[0];$("hold").setAttribute("aria-label",held?t("चलाउने","Play"):t("रोक्ने","Pause"));$("demo").classList.toggle("held",held);}
function show(n){s=n;ph.setAttribute("data-s",n);say();}
function next(){clearTimeout(tm);if(held||!seen||!ready)return;
  var at=TAP[s];if(at)setTimeout(function(){if(held)return;tap.style.left=at[0]+"%";tap.style.top=at[1]+"%";tap.classList.remove("hit");void tap.offsetWidth;tap.classList.add("hit");},STAY[s]-620);
  tm=setTimeout(function(){show((s+1)%7);next();},STAY[s]);}
$("hold").onclick=function(){held=!held;if(!held&&still){still=false;}say();next();};
window.epDemo=function(n){held=true;clearTimeout(tm);show(n);};

/* ---- the house at the top goes up stage by stage. A button picks a stage and keeps it there ---- */
var mq=matchMedia("(max-width:860px)"),box=$("scene"),strip=$("strip"),bt=strip.querySelectorAll("button"),pic={6:box.querySelector("img")},st=6,stm=0,mine=false,top1=true;
function pick(k,f){ // the picture is changed only once it has come
  function go(){if(k!==st&&f!==want)return;st=k;box.querySelectorAll(".st").forEach(function(m){m.classList.toggle("on",+m.getAttribute("data-k")===k);});
    [].forEach.call(bt,function(b,i){b.setAttribute("aria-pressed",i===k);});tell();
    var b=bt[k],x=b.offsetLeft-(strip.clientWidth-b.offsetWidth)/2;if(strip.scrollWidth>strip.clientWidth)strip.scrollTo({left:x,behavior:still?"auto":"smooth"});}
  if(pic[k]){go();return;}
  var i=new Image();i.className="st";i.alt="";i.setAttribute("data-k",k);i.onload=function(){pic[k]=i;box.insertBefore(i,$("tag"));void i.offsetWidth;go();};i.src="agadi/"+(mq.matches?"p":"h")+k+".webp";}
var want=0;function put(k){want++;pick(k,want);}
function tell(){var b=bt[st],g=$("tag");g.firstChild.textContent=b.textContent;g.lastChild.textContent=t("लाग्ने सामान: ","Materials: ")+b.getAttribute(EN?"data-mate":"data-mat");}
function grow(){clearTimeout(stm);if(mine||still||light)return;stm=setTimeout(function(){if(top1&&!D.hidden)put((st+1)%7);grow();},st===6?5200:1900);}
[].forEach.call(bt,function(b,k){b.onclick=function(){mine=true;clearTimeout(stm);put(k);};});

/* ---- the menu on a phone ---- */
var mb=$("mb"),top_=$("top");
function menu(o){top_.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);}
mb.onclick=function(){menu(mb.getAttribute("aria-expanded")!=="true");};
each("a,button",function(a){a.addEventListener("click",function(){menu(false);});},$("nav"));
D.addEventListener("click",function(e){if(!top_.contains(e.target))menu(false);});
D.addEventListener("keydown",function(e){if(e.key==="Escape"&&top_.classList.contains("open")){menu(false);mb.focus();}});

window.addEventListener("load",function(){
  grow();
  var im=ph.querySelectorAll("img[data-src]"),n=im.length;
  each("img[data-src]",function(x){x.onload=x.onerror=function(){if(!--n){ready=true;next();}};x.src=x.getAttribute("data-src");},ph);
});
if(window.IntersectionObserver){
  new IntersectionObserver(function(e){seen=e[0].isIntersecting;next();}).observe(ph);
  new IntersectionObserver(function(e){top1=e[0].isIntersecting;}).observe(box);
}

/* ---- one brick wall: the app's own sum (app.html, brick) ---- */
function fmt(x,d){return x.toLocaleString("en-IN",{maximumFractionDigits:d||0});}
function wall(){
  var l=Math.min(1000,Math.max(0,parseFloat($("cl").value)||0)),h=Math.min(100,Math.max(0,parseFloat($("ch").value)||0)),th=+D.querySelector("input[name=t]:checked").value;
  var v=l*h*th/12,net=v*1728/(9.4*4.9*3.4),br=Math.ceil(net*1.05),dry=Math.max(0,v-net*9*4.5*3/1728)*1.3;
  $("rb").textContent=fmt(br);$("rc").textContent=fmt(dry/7/1.226*1.05,1);$("rs").textContent=fmt(dry*6/7*1.05);
  draw(l,h,th);
}
function draw(l,h,th){
  var W=600,H=300,g="";if(!l||!h){$("wsvg").innerHTML="";return;}
  var z=Math.min(W/l,(H-8)/h),w=l*z,y=h*z,rows=Math.max(3,Math.min(26,Math.round(h*3))),rh=y/rows,bw=rh*(th===9?2.9:2.9),x0=(W-w)/2;
  for(var r=0;r<rows;r++){var top=H-(r+1)*rh,row="",x=r%2?-bw/2:0;
    for(;x<w;x+=bw){var a=Math.max(0,x),b=Math.min(w,x+bw);if(b-a>1)row+='<rect x="'+(x0+a+.6).toFixed(1)+'" y="'+(top+.6).toFixed(1)+'" width="'+Math.max(.5,b-a-1.2).toFixed(1)+'" height="'+(rh-1.2).toFixed(1)+'" fill="'+["#b5492d","#a63f27","#bd5535","#ad4529"][(r*7+Math.round(x/bw)*3+40)%4]+'"/>';}
    g+='<g class="course" style="animation-delay:'+(r*28)+'ms"><rect x="'+x0.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(rh+.4).toFixed(1)+'" fill="#d9cfc2"/>'+row+"</g>";}
  $("wsvg").innerHTML=g;
}
$("cf").addEventListener("input",wall);wall();

/* ---- pictures of the works, each with three moments ---- */
var W=[["jag","जग","Foundation"],["dhalan","ढलान","Concrete"],["garo","इँटाको गारो","Brick wall"],["plaster","प्लास्टर","Plaster"],["tile","टाइल","Tile"],["jhyal","झ्याल","Windows"],["rang","रङ","Paint"],["bijuli","बिजुली","Electrical"],["dhara","धारापानी","Plumbing"],["kitchen","किचन","Kitchen"]];
function reel(){var r=$("reel");if(r._d){each("figcaption",function(c,i){c.textContent=t(W[i][1],W[i][2]);},r);return;}r._d=1;
  r.innerHTML=W.map(function(w){return '<figure><div class="f">'+[0,1,2].map(function(k){return '<img loading="lazy" alt="" width="860" height="484" src="ghar-work/'+w[0]+"-"+k+'.webp"'+(k?"":' class="on"')+">";}).join("")+"</div><figcaption>"+t(w[1],w[2])+"</figcaption></figure>";}).join("");
  // one picture moves at a time, and only while the row is on the screen
  if(still||!window.IntersectionObserver)return;var on=false,k=0,all=r.querySelectorAll(".f");
  new IntersectionObserver(function(e){on=e[0].isIntersecting;}).observe(r);
  setInterval(function(){if(!on||D.hidden)return;var R=innerWidth,see=[].filter.call(all,function(f){var b=f.getBoundingClientRect();return b.left>-60&&b.right<R+60;});if(!see.length)return;
    var f=see[Math.floor(k/8)%see.length],q=[0,1,2,1][k%4];each(".f img",function(m){var h=m.parentNode===f?q:0;m.classList.toggle("on",[].indexOf.call(m.parentNode.children,m)===h);},r);k++;},480);}

/* ---- houses. All of it is read from gallery.js, so a house uploaded there shows up in all three places below ---- */
var G=(window.EP_GALLERY||{}).houses||[],nm=function(h){return EN&&h.en||h.name||"";},FL=[1,1.5,2,2.5,3];
/* a house with its own renders has five storey counts and three lights; an uploaded one has its photo */
function src(h,f,small,look){if(h.photo)return h.photo;var own=(h.group||"o")==="o"?"d":"e";return "ghar-img/"+h.id+"-"+f+"-"+(small?"t":"6")+(look&&look!==own?look:"")+".webp";}
function swap(box,u,alt){ // the old picture stays until the new one has come
  if(box._u===u)return;box._u=u;var i=new Image();i.alt=alt;i.onload=function(){if(box._u!==u)return;box.appendChild(i);setTimeout(function(){each("img",function(m){if(m!==i&&m.parentNode===box)m.remove();},box);},still?0:620);};i.src=u;}
function ask(h,f){return "ghar?m="+encodeURIComponent(h.id)+"&t="+f;}
var byNew=G.slice().sort(function(a,b){return (b.added||"")>(a.added||"")?1:(b.added||"")<(a.added||"")?-1:G.indexOf(a)-G.indexOf(b);});

/* a house with its estimate: quantities worked out in the app, never an amount */
var ES=byNew.filter(function(h){return h.est;}).slice(0,5),ea=0,et=0,emine=false;
function estShow(k,count){
  var h=ES[k],e=h.est,b=$("est");ea=k;
  swap($("epic"),src(h,e.f,0,"e"),nm(h));each(".ethumb button",function(x,i){x.setAttribute("aria-pressed",i===k);},b);
  $("en").textContent=nm(h);$("es").innerHTML="<b>"+e.l+" × "+e.w+" "+t("फिट","ft")+", "+e.f+" "+t("तला",e.f>1?"storeys":"storey")+"</b>, "+t("जम्मा ","")+fmt(e.l*e.w*e.f)+" "+t("वर्गफिट","sq.ft in all");$("ea").href=ask(h,e.f);
  clearInterval(et);var n=0;each("dd b",function(d){d._t=e[d.getAttribute("data-q")];},b);
  (function put(){each("dd b",function(d){d.textContent=fmt(count?Math.round(d._t*(1-Math.pow(1-n/14,3))/10)*10:d._t);if(n>=14)d.textContent=fmt(d._t);},b);if(count&&n<14){n++;et=setTimeout(put,40);}})();
}
function est(){
  if(!ES.length){$("yasto").hidden=true;return;}
  var q=[["brick",t("इँटा","Bricks"),t("वटा","pcs")],["cement",t("सिमेन्ट","Cement"),t("बोरा","bags")],["steel",t("डन्डी","Steel"),t("किलो","kg")],["sand",t("बालुवा","Sand"),t("घनफिट","cu.ft")]];
  $("est").innerHTML='<div class="epic"><div id="epic"></div><div class="ethumb">'+ES.map(function(h){return '<button type="button" aria-label="'+nm(h)+'"><img loading="lazy" alt="" width="256" height="160" src="'+src(h,h.est.f,1,"e")+'"></button>';}).join("")+'</div></div><div class="edat"><h3 id="en"></h3><p class="sz" id="es"></p><dl>'+
    q.map(function(x){return "<div><dt>"+x[1]+'</dt><dd><b data-q="'+x[0]+'"></b><small>'+x[2]+"</small></dd></div>";}).join("")+'</dl><p class="fine">'+t("एपले निकालेको मोटामोटी हिसाब, जगदेखि छत, गारो, प्लास्टर र टाइलसम्म। माटो र नक्सा अनुसार घटबढ हुन्छ।","A rough sum from the app: foundation to roof, walls, plaster and tiles. Soil and drawing change it.")+'</p><a class="btn go" id="ea">'+t("यस्तै घरको खर्च सोध्नुस्","Ask the cost of a house like this")+"</a></div>";
  each(".ethumb button",function(x,i){x.onclick=function(){emine=true;estShow(i,!still);};});estShow(ea);
}
if(ES.length>1&&!still&&window.IntersectionObserver){var eon=false;new IntersectionObserver(function(e){if(e[0].isIntersecting&&!eon)estShow(ea,true);eon=e[0].isIntersecting;},{threshold:.35}).observe($("est"));
  setInterval(function(){if(eon&&!emine&&!D.hidden)estShow((ea+1)%ES.length,true);},6500);}

/* the newest ones that are not already shown above */
function fresh(){$("newh").innerHTML=byNew.filter(function(h){return ES.indexOf(h)<0;}).slice(0,6).map(function(h){return '<a href="'+ask(h,2)+'"><img loading="lazy" alt="" width="960" height="600" src="'+src(h,2,0,"d")+'"><i>'+t("नयाँ","New")+"</i><span>"+nm(h)+"</span></a>";}).join("");}

/* the gallery */
var sky="e",gk="",gi=0,gf=2;
function glist(){return G.filter(function(h){return !gk||(h.group||"o")===gk;});}
function gshow(){var L=glist(),h=L[gi];if(!h)return;swap($("gpic"),src(h,gf,0,sky),nm(h));$("gname").textContent=nm(h);$("gask").href=$("g3d").href=ask(h,gf);
  $("gfl").hidden=$("glab").hidden=!!h.photo;$("g3d").hidden=!!h.photo;each("button",function(b,i){b.setAttribute("aria-pressed",FL[i]===gf);},$("gfl"));each("button",function(b,i){b.setAttribute("aria-pressed",i===gi);},$("gth"));}
function gdraw(){
  $("gchips").innerHTML=[["",t("सबै","All")],["p",t("प्रिमियम","Premium")],["s",t("स्ट्यान्डर्ड","Standard")],["o",t("अरू डिजाइन","Other designs")]].map(function(c){return '<button type="button" data-g="'+c[0]+'" aria-pressed="'+(c[0]===gk)+'">'+c[1]+" "+G.filter(function(h){return !c[0]||(h.group||"o")===c[0];}).length+"</button>";}).join("");
  each("button",function(b){b.onclick=function(){gk=b.getAttribute("data-g");gi=0;gdraw();};},$("gchips"));
  $("gth").innerHTML=glist().map(function(h){return '<button type="button"><img loading="lazy" alt="" width="256" height="160" src="'+src(h,2,1,sky)+'">'+nm(h)+"</button>";}).join("");
  each("button",function(b,i){b.onclick=function(){gi=i;gshow();var r=$("gpic").getBoundingClientRect();if(r.top<60||r.top>innerHeight*.6)scrollTo({top:scrollY+r.top-76,behavior:still?"auto":"smooth"});};},$("gth"));gshow();
}
$("gfl").innerHTML=FL.map(function(f){return '<button type="button">'+f+"</button>";}).join("");each("button",function(b,i){b.onclick=function(){gf=FL[i];gshow();};},$("gfl"));
each(".sky button",function(b){b.onclick=function(){sky=b.getAttribute("data-k");each(".sky button",function(c){c.setAttribute("aria-pressed",c===b);});gdraw();};});
function homes(){est();fresh();gdraw();}

/* ---- other products ---- */
function prods(){$("prods").innerHTML=PRODUCTS.map(function(p){var go=p.url||p.play,n=t(p.ne,p.en);
  return '<article class="pr'+(go?"":" off")+'">'+(p.icon?'<img loading="lazy" src="agadi/i-'+p.icon+'.webp" width="72" height="72" alt="">':'<span class="ini" aria-hidden="true">'+p.ini+"</span>")+"<h3>"+n+"</h3><p>"+t(p.pne,p.pen)+"</p>"+
  (go?'<div class="ls">'+(p.url?'<a target="_blank" rel="noopener" href="'+p.url+'" aria-label="'+n+": "+t("खोल्नुहोस्","Open")+'">'+t("खोल्नुहोस्","Open")+"</a>":"")+(p.play?'<a target="_blank" rel="noopener" href="'+p.play+'" aria-label="'+n+': Google Play">Google Play</a>':"")+"</div>":'<div class="by">'+t("प्रेरकले बनाएको","Developed by Prerak")+"</div>")+"</article>";}).join("");}

/* ---- arrows beside the two rows of pictures ---- */
each(".arr",function(a){var r=$(a.getAttribute("data-for"));["M15 5l-7 7 7 7","M9 5l7 7-7 7"].forEach(function(p,i){var b=D.createElement("button");b.type="button";b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';b.setAttribute("aria-label",i?"अर्को":"अघिल्लो");b.onclick=function(){if(!r){var n=glist().length;gi=(gi+(i?1:-1)+n)%n;gshow();return;}r.scrollBy({left:(i?1:-1)*r.clientWidth*.7,behavior:still?"auto":"smooth"});};a.appendChild(b);});});

/* ---- the message: written here, sent by the visitor from WhatsApp or SMS ---- */
function note(){var n=$("mn").value.trim(),p=$("mp").value.trim(),m=$("mm").value.trim(),e=$("me"),bad=!n?t("आफ्नो नाम लेख्नुस्।","Please write your name."):!m?t("सन्देश लेख्नुस्।","Please write a message."):"";
  e.hidden=!bad;e.textContent=bad;if(bad){(n?$("mm"):$("mn")).focus();return "";}
  var w=$("mw");return [t("नमस्कार, इस्टिमेट प्रोको वेबसाइटबाट।","Hello, from the EstimatePro website."),t("नाम: ","Name: ")+n,p?t("फोन: ","Phone: ")+p:"",t("विषय: ","About: ")+w.options[w.selectedIndex].text,m].filter(Boolean).join("\n");}
$("mf").onsubmit=function(ev){ev.preventDefault();var x=note();if(x)window.open("https://wa.me/9779801069733?text="+encodeURIComponent(x),"_blank","noopener");};
$("ms").onclick=function(){var x=note();if(x)location.href="sms:+9779801069733"+(/iphone|ipad|ipod/i.test(navigator.userAgent)?"&":"?")+"body="+encodeURIComponent(x);};

/* ---- sections come in gently as they are reached; without this script they are simply there ---- */
if(!still&&window.IntersectionObserver){var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in2");io.unobserve(e.target);}});},{rootMargin:"0px 0px -8% 0px"});
  each("main>section:not(.hero)>.in>*,main>section.in>*,.row,.bento>*",function(x){if(x.getBoundingClientRect().top>innerHeight){x.classList.add("rv");io.observe(x);}});}

/* ---- back to the top ---- */
var upB=$("up");function upShow(){upB.hidden=scrollY<innerHeight*1.2;}
addEventListener("scroll",upShow,{passive:true});upShow();
upB.onclick=function(){scrollTo({top:0,behavior:still?"auto":"smooth"});};

words();
/* A tab left open from before, or one the phone brings back as it was, must not go on showing an old front page:
   when it comes to the front it asks for the newest version number (the one in service-worker.js) and loads again if it is behind.
   Not while a message is being written, and at most once in 11 minutes for a version, since the host itself may lag. Same as in ghar-menu.js. */
var ME=D.querySelector('script[src*="agadi.js"]'),VER=ME&&+(/[?&]v=(\d+)/.exec(ME.getAttribute("src"))||[])[1]||0,asked=0;
function newest(){var n=Date.now();if(!VER||!window.fetch||D.visibilityState==="hidden"||n-asked<60000)return;asked=n;
  fetch("service-worker.js?_="+n,{cache:"no-store"}).then(function(r){return r.ok?r.text():"";}).then(function(x){
    var v=+(/estimatepro-v(\d+)/.exec(x)||[])[1]||0,a=D.activeElement,g=[];try{g=(sessionStorage.getItem("ep-newest-site")||"").split(":");}catch(e){}
    if(v<=VER||(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.nodeName))||$("mn").value||$("mp").value||$("mm").value||(+g[0]===v&&n-g[1]<66e4))return;
    try{sessionStorage.setItem("ep-newest-site",v+":"+n);}catch(e){return;}location.reload();}).catch(function(){asked=0;});}
D.addEventListener("visibilitychange",newest);window.addEventListener("pageshow",newest);window.addEventListener("focus",newest);setInterval(newest,9e5);setTimeout(newest,2500);
if(navigator.serviceWorker)navigator.serviceWorker.addEventListener("message",function(e){if(e.data==="ep-version"&&e.ports[0])e.ports[0].postMessage(VER);});
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("service-worker.js").catch(function(){});});
})();
