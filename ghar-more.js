/* घरधनीको पाना: the estimate as a PDF, saved estimates, and the small "call Prerak" box.
   Loaded after the page's own script and uses its S, RATE, calc()... Without this file the page still works. */
(function(){
"use strict";
var TEL=["9801069733","9855069733"],MON=["जनवरी","फेब्रुअरी","मार्च","अप्रिल","मे","जुन","जुलाई","अगस्ट","सेप्टेम्बर","अक्टोबर","नोभेम्बर","डिसेम्बर"];
function day(t){var d=new Date(t);return d.getDate()+" "+MON[d.getMonth()]+" "+d.getFullYear();}
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d;}catch(e){return d;}}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function size(s){return (+num(s.len))+" × "+(+num(s.wid))+(s.m?" मिटर":" फिट");}

/* ---------- PDF: one A4 page, drawn on a canvas so that Devanagari is shaped by the browser ---------- */
var F='"Anek Devanagari",Mukta,"Noto Sans Devanagari","Nirmala UI",sans-serif',W=1240,H=1754,Z=4/3;
function pdfFile(jpg,links){ // smallest PDF that holds one picture and tappable links
  var enc=new TextEncoder(),parts=[],at=[],n=0;
  function put(x){var b=typeof x==="string"?enc.encode(x):x;parts.push(b);n+=b.length;}
  function obj(i,head,body){at[i]=n;put(i+" 0 obj\n"+head);if(body){put("\nstream\n");put(body);put("\nendstream");}put("\nendobj\n");}
  var c=enc.encode("q 595 0 0 842 0 0 cm /I Do Q"),k=595/W,y=842/H;
  put("%PDF-1.4\n%\u00e2\u00e3\n");
  obj(1,"<</Type/Catalog/Pages 2 0 R>>");obj(2,"<</Type/Pages/Kids[3 0 R]/Count 1>>");
  obj(3,"<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I 5 0 R>>>>/Contents 4 0 R/Annots["+links.map(function(l){
    return "<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect["+[l.x*k,842-(l.y+l.h)*y,(l.x+l.w)*k,842-l.y*y].map(function(v){return v.toFixed(1);}).join(" ")+"]/A<</S/URI/URI("+l.u+")>>>>";}).join("")+"]>>");
  obj(4,"<</Length "+c.length+">>",c);
  obj(5,"<</Type/XObject/Subtype/Image/Width "+Math.round(W*Z)+"/Height "+Math.round(H*Z)+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+jpg.length+">>",jpg);
  obj(6,"<</Title(House cost estimate - Prerak Multipurpose Pvt. Ltd.)>>");
  var x=n;put("xref\n0 7\n0000000000 65535 f \n"+[1,2,3,4,5,6].map(function(i){return String(at[i]).padStart(10,"0")+" 00000 n \n";}).join(""));
  put("trailer\n<</Size 7/Root 1 0 R/Info 6 0 R>>\nstartxref\n"+x+"\n%%EOF");
  return new Blob(parts,{type:"application/pdf"});
}
function draw(c,img){
  var cv=document.createElement("canvas");cv.width=Math.round(W*Z);cv.height=Math.round(H*Z);
  var g=cv.getContext("2d"),L=70,R=W-70,y=0,links=[];g.scale(Z,Z);g.fillStyle="#fff";g.fillRect(0,0,W,H);g.textBaseline="alphabetic";
  function t(s,x,yy,px,wt,col,al){g.font=(wt||400)+" "+px+"px "+F;g.fillStyle=col||"#17252b";g.textAlign=al||"left";g.fillText(s,x,yy);return g.measureText(s).width;}
  function wrap(s,x,yy,px,w,lh,col){g.font="400 "+px+"px "+F;var line="";s.split(" ").forEach(function(v){var q=line?line+" "+v:v;if(g.measureText(q).width>w&&line){t(line,x,yy,px,400,col);yy+=lh;line=v;}else line=q;});t(line,x,yy,px,400,col);return yy+lh;}
  t("घरको अनुमानित खर्च",L,112,52,800);t(day(Date.now()),R,80,25,600,"#52636a","right");t("प्रेरक मल्टिपर्पज प्रा. लि.",R,114,25,700,"#a63f27","right");
  y=146;
  if(img){var hh=c.A?575:687,ww=R-L,s=Math.max(ww/img.naturalWidth,hh/img.naturalHeight),sw=ww/s,sh=hh/s;g.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)*.12,sw,sh,L,y,ww,hh);y+=hh;}
  var lv=RATE[S.lv],f=c.A?[["घरको नाप",S.m?size(S):Math.round(c.l)+" × "+Math.round(c.w)+" फिट"]]:[["बजेट","रू "+lakh(c.b)]];
  f.push(["तला",c.f+" तला"],["स्तर",lv.nm],["मोडल",mdName()]);
  y+=44;f.forEach(function(q,i){var x=L+i*(R-L)/4;t(q[0],x,y,23,400,"#52636a");t(q[1],x,y+38,30,700);});
  y+=70;g.fillStyle="#a63f27";g.fillRect(L,y,R-L,158);
  if(c.A){t(from(c.lo),L+32,y+80,62,800,"#fff");t(rs(lv.r)+" प्रति वर्गफिट। घर "+area(c.A)+" वर्गफिट, छज्जासहित स्ल्याब करिब "+area(c.B)+" वर्गफिट।",L+32,y+128,26,500,"#ffe3d6");}
  else{var m=c.b/lv.r/SLAB;t("बढीमा करिब "+area(m)+" वर्गफिटको घर",L+32,y+80,54,800,"#fff");t(rs(lv.r)+" प्रति वर्गफिट। घर ओगट्ने ठाउँ करिब "+side(m/c.f)+"।",L+32,y+128,26,500,"#ffe3d6");}
  y+=158+52;
  if(c.A){t("कहिले कति पैसा चाहिन्छ",L,y,32,750);y+=18;
    sums(c).forEach(function(v,i){y+=46;t(stageName(i),L,y,27,500);t("कम्तीमा रू "+lakh(v[0]),R,y,27,700,"#17252b","right");g.fillStyle="#d3dcda";g.fillRect(L,y+13,R-L,1.5);});y+=56;}
  else{t("अरू स्तरमा",L,y,32,750);y+=18;Object.keys(RATE).filter(function(k){return k!==S.lv;}).forEach(function(k){y+=46;t(RATE[k].nm,L,y,27,500);t("बढीमा "+area(c.b/RATE[k].r/SLAB)+" वर्गफिट",R,y,27,700,"#17252b","right");g.fillStyle="#d3dcda";g.fillRect(L,y+13,R-L,1.5);});y+=56;}
  y=wrap("यसमा नपरेको: जग्गा, नक्सा पासको दस्तुर, कम्पाउन्ड वाल, सेप्टिक ट्यांकी, "+(lv.kit?"फर्निचर":"मोड्युलर किचन, दराज, फर्निचर")+" र VAT।",L,y,23,R-L,33,"#52636a");
  wrap(RATE_NOTE,L,y,23,R-L,33,"#52636a");
  var b=H-212;g.fillStyle="#17252b";g.fillRect(0,b,W,212);
  t("घर बनाउनु परे, इन्टेरियर गर्नु परे प्रेरकलाई सम्झनुहोस्",L,b+56,31,700,"#fff");
  var x=L;TEL.forEach(function(n){var w=t(n,x,b+118,50,800,"#f2a41f");links.push({x:x,y:b+72,w:w,h:60,u:"tel:+977"+n});x+=w+50;});
  t("प्रेरक मल्टिपर्पज प्रा. लि., हेटौँडा-2, कान्तिराजपथ, मकवानपुर",L,b+164,25,500,"#dbe6e3");
  var a=t("prerakmultipurpose.com",R,b+118,26,700,"#fff","right");links.push({x:R-a,y:b+88,w:a,h:42,u:"https://prerakmultipurpose.com/"});
  a=t("estimateproerp.com/ghar",R,b+164,26,700,"#fff","right");links.push({x:R-a,y:b+134,w:a,h:42,u:"https://estimateproerp.com/ghar"});
  return{cv:cv,links:links,y:y};
}
function wait(p,ms){return Promise.race([p,new Promise(function(r){setTimeout(r,ms);})]);}
var made=null;
async function pdf(){
  var c=calc(),key=text(c)+JSON.stringify(S)+day(Date.now());if(made&&made.key===key)return made.file;
  var img=null;
  if(window.epPhoto&&epPhoto.get){var i=new Image();i.crossOrigin="anonymous";i.src=epPhoto.get(pic()).src;await wait(i.decode?i.decode().catch(function(){}):new Promise(function(r){i.onload=i.onerror=r;}),2500);if(i.complete&&i.naturalWidth)img=i;}
  if(document.fonts&&document.fonts.load)await wait(Promise.all([400,500,600,700,750,800].map(function(w){return document.fonts.load(w+' 30px "Anek Devanagari"',"घर 1");})).catch(function(){}),2000);
  var d,blob;function paint(im){d=draw(c,im);return new Promise(function(r){d.cv.toBlob(r,"image/jpeg",.88);});}
  try{blob=await paint(img);}catch(e){blob=await paint(null);} // a picture the browser won't let out of the canvas: leave it out
  var out=pdfFile(new Uint8Array(await blob.arrayBuffer()),d.links);
  var name="ghar-kharcha-"+(c.A?Math.round(c.l)+"x"+Math.round(c.w)+"-":"")+c.f+"tala.pdf";
  made={key:key,file:new File([out],name,{type:"application/pdf"})};return made.file;
}
window.epGharPdf=pdf;
function down(f){var a=document.createElement("a"),u=URL.createObjectURL(f);a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u);},60000);}
async function send(b){
  var was=b.innerHTML,f;b.disabled=true;b.textContent="PDF बन्दैछ…";
  try{f=await pdf();}catch(e){b.disabled=false;b.textContent="PDF बनेन, \"छाप्ने\" थिच्नुस्";return;}
  b.disabled=false;b.innerHTML=was;
  if(navigator.canShare&&navigator.canShare({files:[f]})){
    try{await navigator.share({files:[f],title:"घरको अनुमानित खर्च"});}
    catch(e){if(e.name==="NotAllowedError")b.textContent="PDF तयार भयो, सेयर गर्न फेरि थिच्नुस्";else if(e.name!=="AbortError")down(f);}
  }else{down(f);b.textContent="PDF डाउनलोड भयो, मन लागेको एपबाट पठाउनुस्";}
}

/* ---------- saved estimates: kept on this phone; the page tells what changed when Prerak's rates change ---------- */
var KEY="ep-ghar-saved",MAX=6;
function all(){var a=load(KEY,[]);return Array.isArray(a)?a.filter(function(x){return x&&x.s&&RATE[x.s.lv]&&x.r>0&&(x.B>0||x.b>0);}):[];}
function same(a,b){return ["mode","m","len","wid","bud","fl","lv","md"].every(function(k){return (a.mode==="size"&&k==="bud")||(a.mode==="budget"&&(k==="len"||k==="wid"||k==="m"))||String(a[k])===String(b[k]);});}
function keep(c){
  var s={mode:S.mode,m:S.m,len:S.len,wid:S.wid,bud:S.bud,fl:S.fl,lv:S.lv,md:S.md},a=all().filter(function(x){return !same(x.s,s);});
  a.unshift({t:Date.now(),s:s,r:RATE[S.lv].r,B:c.B||0,b:c.b||0});return store(KEY,a.slice(0,MAX));
}
function diff(x){var r=RATE[x.s.lv].r;return x.B?{now:x.B*r,was:x.B*x.r,d:x.B*(r-x.r),r:r}:{now:x.b/r/SLAB,was:x.b/x.r/SLAB,d:r-x.r,r:r};}
function why(x,d){return "प्रेरकको सुरुको दर प्रति वर्गफिट "+rs(x.r)+" बाट "+rs(d.r)+(d.d>0?" पुगेकाले।":" मा झरेकाले।");}
function line(x,d){
  if(!d.d)return "<small>भाउ फेरिएको छैन</small>";
  if(x.B)return '<small class="'+(d.d>0?"up":"dn")+'">रू '+lakh(Math.abs(d.d))+(d.d>0?" बढ्यो":" घट्यो")+", अघि रू "+lakh(d.was)+" थियो</small>";
  return '<small class="'+(d.d>0?"up":"dn")+'">त्यही बजेटमा अघि '+area(d.was)+" वर्गफिट बन्थ्यो</small>";
}
var box=document.createElement("section");box.className="card kept noprint";box.id="kept";box.hidden=true;
function kept(){
  var a=all(),out=$("out"),ch=a.filter(function(x){return diff(x).d;}),up=ch[0];box.hidden=!a.length;if(!a.length){box.innerHTML="";return;}
  var h="<h2>तपाईंले राखेका हिसाब</h2>";
  if(up){var d=diff(up);h='<h2 class="'+(d.d>0?"up":"dn")+'">'+(up.B?"तपाईंको घरको खर्च रू "+lakh(Math.abs(d.d))+(d.d>0?" बढ्यो":" घट्यो"):"तपाईंको बजेटमा अब "+(d.d>0?"अलि सानो":"अलि ठूलो")+" घर बन्छ")+'</h2><p class="note" style="margin:-4px 0 8px">'+why(up,d)+"</p>";}
  h+=a.map(function(x,i){var d=diff(x);return '<div class="kp"><button type="button" class="kpo" data-i="'+i+'"><i></i><span><b>'+(x.B?"रू "+lakh(d.now)+" देखि सुरु":"करिब "+area(d.now)+" वर्गफिट")+"</b><small>"+(x.B?size(x.s):"बजेट रू "+lakh(x.b))+", "+num(x.s.fl)+" तला, "+RATE[x.s.lv].nm+" · "+day(x.t)+"</small>"+line(x,d)+'</span></button><button type="button" class="kpx" data-i="'+i+'" aria-label="यो हिसाब हटाउने">×</button></div>';}).join("");
  box.innerHTML=h;
  if(up)document.querySelector("main").insertBefore(box,document.querySelector("main").firstChild);else out.parentNode.insertBefore(box,out.nextSibling);
  box.querySelectorAll(".kpo").forEach(function(b){var x=a[+b.dataset.i];if(window.epPhoto)epPhoto(b.firstChild,{m:x.s.md,f:num(x.s.fl)||1,small:1});
    b.addEventListener("click",function(){Object.assign(S,x.s);if(MD.length&&!MD.some(function(m){return m[0]===S.md;}))S.md="prerak";gr=(MD.find(function(m){return m[0]===S.md;})||[0,0,"p"])[2];["len","wid","bud"].forEach(function(id){$(id).value=S[id];});render();
      if($("out").scrollIntoView)$("out").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});});});
  box.querySelectorAll(".kpx").forEach(function(b){b.addEventListener("click",function(){var z=all();z.splice(+b.dataset.i,1);store(KEY,z);kept();mark();});});
}
function mark(){var b=$("save");if(!b)return;var on=all().some(function(x){return same(x.s,S)&&x.r===RATE[x.s.lv].r;});b.textContent=on?"हिसाब राखियो":"यो हिसाब राख्ने";b.setAttribute("aria-pressed",on);$("saveN").textContent=on?"यही फोनमा बस्छ। पछि यो पाना खोल्दा दर फेरिएको भए खर्च कति फरक पर्‍यो देखिन्छ।":"";}

/* ---------- "प्रेरकलाई सम्झनुहोस्": once the cost has been seen, and then not again for a month ---------- */
var rem=document.createElement("div"),timer=0,eye=null,done=Date.now()-load("ep-ghar-call",0)<30*864e5;
rem.className="rem";rem.hidden=true;rem.setAttribute("role","region");rem.setAttribute("aria-label","प्रेरकलाई सम्झनुहोस्");
rem.innerHTML='<i></i><p><b>यो घर बनाउनु परे प्रेरकलाई सम्झनुहोस्</b><small>पक्का खर्च निकाल्न फोन गर्नुस्।</small></p><a class="btn call" href="tel:+977'+TEL[0]+'">फोन गर्नुस्</a><button type="button" aria-label="बन्द गर्ने">×</button>';
document.querySelector(".foot").appendChild(rem);
rem.querySelector("button").addEventListener("click",function(){rem.hidden=true;});rem.querySelector("a").addEventListener("click",function(){rem.hidden=true;});
function call(){
  if(done)return;var c=calc(),a=document.activeElement;if(!(c.A||c.b))return;
  if(part||stop||(a&&a.tagName==="INPUT")){clearTimeout(timer);timer=setTimeout(call,4000);return;} // still typing, turning the house or watching it being built
  done=true;store("ep-ghar-call",Date.now());if(window.epPhoto)epPhoto(rem.firstChild,Object.assign(pic(),{small:1}));rem.hidden=false;
}
window.epMore=function(c){
  var p=$("pdf");if(p){p.hidden=false;$("share").hidden=true;p.addEventListener("click",function(){send(p);});var s=$("save");s.hidden=false;s.addEventListener("click",function(){var ok=keep(calc());kept();mark();if(!ok)$("saveN").textContent="यो ब्राउजरमा राख्न मिलेन।";});mark();}
  if(!(c.A||c.b))rem.hidden=true;
  if(!done&&window.IntersectionObserver&&$("acts")){if(eye)eye.disconnect();eye=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){eye.disconnect();clearTimeout(timer);timer=setTimeout(call,900);}},{rootMargin:"0px 0px -140px 0px"});eye.observe($("acts"));}
};
["len","wid","bud"].forEach(function(id){$(id).addEventListener("input",function(){if(!done){clearTimeout(timer);timer=setTimeout(call,15000);}});});
kept();window.epMore(calc());
})();
