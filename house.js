/* EstimatePro: a house drawn from its own measurements.
   epHouse(el, {l, w, f, lv, k, dims}) draws into el.
   l, w: front and depth in feet. f: storeys (1, 1.5, 2, 3). lv: basic | mid | good.
   k: how far it is built, -1 (empty site) to 6 (finished); same order as the seven stages of the cost.
   dims: write the measurements on it, for example {l:"32 फिट", w:"26 फिट"}. */
(function(){
"use strict";
var OX=.5,OY=.26,H=10,G=212,SOIL=220,still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,uid=0;
var LOOK={
  basic:{wall:"#f2dfb4",side:"#d3bd8c",frame:"#7a4a2a",glass:"#9cc3cc",door:"#7a4a2a",rail:"#8b8f90"},
  mid:{wall:"#ee9d62",side:"#c97842",frame:"#ffffff",glass:"#8fc4d4",door:"#5b3320",rail:"#ffffff"},
  good:{wall:"#f7f3ea",side:"#d5cfc2",frame:"#2c3437",glass:"#7fb8cb",door:"#4a2a1c",rail:"#2c3437"}
};
var css=".eph{display:block;width:100%;height:100%;overflow:visible}"+
  ".eph .p{transform-box:fill-box;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.2,.9,.3,1.15),opacity .3s}"+
  ".eph text{font:700 13px 'Anek Devanagari',Mukta,sans-serif}";
var from=["scaleY(.2)","translateY(-16px)","scaleY(0)","scale(.5)","translateY(6px)","translateY(-12px)","scaleY(0)"];
for(var j=-1;j<6;j++)for(var n=j+1;n<7;n++)css+=".eph.k"+(j<0?"x":j)+" .p"+n+"{opacity:0;transform:"+from[n]+"}";
css+="@keyframes ephnew{from{opacity:0;transform:translateY(-34px)}}.eph .nw{animation:ephnew .55s cubic-bezier(.2,.9,.3,1.1) backwards}"+
  "@media(prefers-reduced-motion:reduce){.eph .p{transition:none}.eph .nw{animation:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function draw(o,oldN){
  var L=o.l,W=o.w,n=Math.ceil(o.f),half=o.f%1>0,c=LOOK[o.lv]||LOOK.mid,id=o.id,out=[];
  var full=L+OX*W+12.2,s=Math.min(340/full,198/(n*H+OY*W+6),58/(OY*W)),x0=12+6.8*s+(340-full*s)/2;
  function X(x,z){return x0+(x+OX*z)*s;}function Y(y,z){return G-(y+OY*z)*s;}
  function pt(a){return X(a[0],a[2]).toFixed(1)+","+Y(a[1],a[2]).toFixed(1);}
  function poly(a,fill,x){return '<polygon points="'+a.map(pt).join(" ")+'" fill="'+fill+'"'+(x||"")+'/>';}
  function front(x1,x2,y1,y2,z,fill,x){return poly([[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]],fill,x);}
  function side(z1,z2,y1,y2,x,fill,e){return poly([[x,y1,z1],[x,y1,z2],[x,y2,z2],[x,y2,z1]],fill,e);}
  function top(x1,x2,z1,z2,y,fill){return poly([[x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2]],fill);}
  function box(x1,x2,y1,y2,z1,z2,a,b,d){return top(x1,x2,z1,z2,y2,a)+side(z1,z2,y1,y2,x2,d)+front(x1,x2,y1,y2,z1,b);}
  function add(stage,floor,m){out.push('<g class="p p'+stage+(oldN&&floor>=oldN?" nw":"")+'">'+m+"</g>");}
  var nb=Math.max(1,Math.min(6,Math.round(L/12))),nd=Math.max(1,Math.min(4,Math.round(W/13))),i,b,m,g,q;
  var brick="url(#"+id+"b)",brickS="url(#"+id+"c)",O=3;

  // जग: footings in the cut ground, then the plinth
  m="";for(b=0;b<=nb;b++){var fx=X(L*b/nb,0);m+='<path d="M'+(fx-2.4)+' '+SOIL+'h4.8v17h5.6v7h-16v-7h5.6z" fill="#cfcdc6"/>';}
  add(0,0,m);
  add(0,0,box(-1,L+1,0,1.5,-1,W,"#d9d7d0","#b4b2ab","#98968f"));

  for(i=0;i<n;i++){
    var a=half&&i===n-1?L*.45:0,y=1.5+i*H,t=y+H-.8,bays=a?Math.max(1,Math.round(nb*.55)):nb,bw=(L-a)/bays,cw=Math.max(.9,2/s);
    // पिल्लर
    m="";for(b=0;b<=bays;b++)m+=front(a+b*bw-(b?cw:0),a+b*bw+(b?0:cw),y,t,W,"#a9a79f");
    for(b=nd;b>0;b--)m+=side(W*b/nd-cw,W*b/nd,y,t,L,"#8f8d86");
    for(b=0;b<=bays;b++){q=a+b*bw-(b===bays?cw:b?cw/2:0);m+=front(q,q+cw,y,t,0,"#c3c1b9");}
    add(1,i,m);
    // गारो, त्यसमाथि रङ
    add(2,i,side(0,W,y,t,L,brickS)+front(a,L,y,t,0,brick));
    m=side(0,W,y,t,L,c.side)+front(a,L,y,t,0,c.wall);
    if(o.lv==="good")m+=front(a,a+bw*.3,y,t,0,"url(#"+id+"s)");
    if(o.lv==="basic")m+=side(0,W,y,y+2.6,L,"#a8583a")+front(a,L,y,y+2.6,0,"#c06a45");
    add(6,i,m);
    // झ्याल र ढोका
    m=g="";var big=o.lv==="good",door=i===0?Math.floor(bays/2):-1,ww=big?.6:.46,sl=y+(big?1.6:3),hd=y+7.6,fr=Math.max(.35,1/s);
    for(b=0;b<bays;b++){
      var wx=a+b*bw+bw*(big&&!b?.36:(1-ww)/2),we=Math.min(wx+bw*ww,a+(b+1)*bw-.8);
      if(b===door){q=Math.min(4,bw*.4);wx=a+b*bw+(bw-q)/2;
        m+=front(wx-fr,wx+q+fr,y,y+7.6,0,c.frame)+front(wx,wx+q,y,y+7.2,0,c.door)+'<circle cx="'+X(wx+q*.8,0).toFixed(1)+'" cy="'+Y(y+3.4,0).toFixed(1)+'" r="1.1" fill="#f0c04a"/>';continue;}
      m+=front(wx-fr,we+fr,sl-fr,hd+fr,0,c.frame)+front(wx,we,sl,hd,0,c.glass)+front((wx+we-fr)/2,(wx+we+fr)/2,sl,hd,0,c.frame);
      g+=front(wx,(wx+we-fr)/2,sl,hd,0,"#ffd978")+front((wx+we+fr)/2,we,sl,hd,0,"#ffe6a3");
    }
    for(b=0;b<nd;b++){var dz=W/nd,z1=b*dz+dz*.28,z2=b*dz+dz*.72;
      m+=side(z1-fr,z2+fr,sl-fr,hd+fr,L,c.frame)+side(z1,z2,sl,hd,L,c.glass);g+=side(z1,z2,sl,hd,L,"#f3c65c");}
    add(3,i,m);add(5,i,'<g opacity=".62">'+g+"</g>");
    // छत ढलान, छज्जासहित
    add(1,i,box(a-(a?0:O),L+O,t,y+H,-O,W,"#dedcd5","#c6c4bc","#a2a099"));
    // बार्दली वा छतको रेलिङ
    var up=i<n-1,rx=up&&half&&i===n-2?L*.45:null;
    if(up){m="";var ry=y+H,e=rx!==null?rx:L+O;
      for(q=-O;q<=e+.01;q+=Math.max(2.4,(e+O)/16))m+=front(q,q+Math.max(.25,.9/s),ry,ry+3,-O,c.rail);
      m+=front(-O,e,ry+2.7,ry+3.1,-O,c.rail);if(rx===null){for(q=0;q<=W;q+=Math.max(3,W/8))m+=side(q,q+Math.max(.4,1.4/s),ry,ry+3,L+O,c.rail);m+=side(-O,W,ry+2.7,ry+3.1,L+O,c.rail);}
      out.push("@"+(i+1)+"@"+m);}
  }
  // माथिल्लो छत
  var ra=half?L*.45:0,R=1.5+n*H,P=2.8;
  function par(f,sd,inn){return front(ra,L,R,R+P,W,inn)+(ra?"":side(0,W,R,R+P,ra,inn));}
  function parF(f,sd){return side(0,W,R,R+P,L,sd)+front(ra,L,R,R+P,0,f);}
  add(2,n-1,par(0,0,brickS));add(6,n-1,par(0,0,c.side));
  var tx=X(ra+(L-ra)*.7,W*.62),ty=Y(R,W*.62),r=Math.max(5,Math.min(10,2.2*s));
  m='<rect x="'+(tx-r)+'" y="'+(ty-r*2.3)+'" width="'+2*r+'" height="'+r*2.3+'" fill="#2b2f31"/><ellipse cx="'+tx+'" cy="'+(ty-r*2.3)+'" rx="'+r+'" ry="'+r*.32+'" fill="#4a5053"/><path d="M'+(tx-r)+' '+(ty-r*1.5)+'h'+2*r+'M'+(tx-r)+' '+(ty-r*.8)+'h'+2*r+'" stroke="#4a5053" stroke-width="1"/>';
  if(o.lv!=="basic"){var sx=X(ra+(L-ra)*.28,W*.6),sy=Y(R,W*.6),u=r*1.5;
    m+='<path d="M'+(sx-u)+' '+(sy-2)+'h'+2*u+'l'+u*.5+' -'+u*1.05+'h-'+2*u+'z" fill="#24507e" stroke="#cfe3ee" stroke-width="1"/><path d="M'+(sx-u*.33)+' '+(sy-2)+'l'+u*.5+' -'+u*1.05+'M'+(sx+u*.33)+' '+(sy-2)+'l'+u*.5+' -'+u*1.05+'" stroke="#cfe3ee" stroke-width=".8"/>';}
  add(5,n-1,m);
  add(2,n-1,parF(brick,brickS));add(6,n-1,parF(c.wall,c.side)+front(ra-.4,L+.4,R+P-.4,R+P+.3,-.3,"#ffffff"));
  // भुइँ र टाइल: the tiled steps at the door
  var db=Math.floor(nb/2)*(L/nb)+(L/nb)/2,sw=Math.min(5,L/nb*.4);
  add(4,0,box(db-sw,db+sw,0,.75,-4.6,-1,"#e9d9c4","#b98b63","#94694a")+box(db-sw+.8,db+sw-.8,.75,1.5,-2.8,-1,"#f1e5d4","#c89a72","#94694a"));
  // तुलसीको मठ
  var qx=X(L*.93,-5),qy=Y(0,-5),z=Math.max(.8,Math.min(1.3,s/6));
  add(6,0,'<g transform="translate('+qx.toFixed(1)+' '+qy.toFixed(1)+') scale('+z+')"><path d="M-6 0h12l-1.5-9h-9z" fill="#c2553a"/><path d="M-7-9h14v-2.4h-14z" fill="#f2dfb4"/><path d="M0-11c-6-1-7-7-4-9 0-4 6-5 7-1 4 1 4 8-3 10z" fill="#2f6b4f"/></g>');
  // railings go in front of the storey above them
  var html="",hold=null;
  for(i=0;i<out.length;i++){if(out[i].charAt(0)==="@"){q=out[i].split("@");hold='<g class="p p6'+(oldN&&+q[1]>=oldN?" nw":"")+'">'+q[2]+"</g>";continue;}
    html+=out[i];if(hold&&out[i].indexOf('class="p p5')>0){html+=hold;hold=null;}}
  if(hold)html+=hold;
  // मान्छे: 5.6 फिट, घर कत्रो छ भन्ने देखाउन
  var ph=5.6*s,man="";
  if(ph>7){var mx=X(-O-3.4,-4),my=Y(0,-4),v=ph/28;man='<g transform="translate('+mx.toFixed(1)+' '+my.toFixed(1)+') scale('+v.toFixed(3)+')"><path d="M-4 0l1-12h6l1 12h-3l-1-9-1 9z" fill="#26343a"/><path d="M-5-12q0-9 5-9t5 9z" fill="#2f6b4f"/><circle cy="-24" r="3.6" fill="#a86b45"/><path d="M-3.8-25.4l.8-3.4 6.4 1.2.4 2.2z" fill="#b4482e"/></g>';}
  var d="";
  if(o.dims){var xa=X(0,0),xb=X(L,0),wy=259,ex=L+O+2.4,p1=[X(ex,0),Y(0,0)],p2=[X(ex,W),Y(0,W)];
    d='<g stroke="#fff" stroke-width="1.4" fill="none"><path d="M'+xa+' '+(wy-5)+'v10M'+xb+' '+(wy-5)+'v10M'+xa+' '+wy+'H'+((xa+xb)/2-26)+'M'+((xa+xb)/2+26)+' '+wy+'H'+xb+'"/></g><text x="'+(xa+xb)/2+'" y="'+(wy+4.6)+'" text-anchor="middle" fill="#fff">'+o.dims.l+'</text>'+
      '<path d="M'+(p1[0]-4)+' '+p1[1]+'h8M'+(p2[0]-4)+' '+p2[1]+'h8M'+p1+'L'+p2+'" stroke="#1d3a2b" stroke-width="1.4"/><text x="'+((p1[0]+p2[0])/2+8)+'" y="'+((p1[1]+p2[1])/2+9)+'" fill="#17302a">'+o.dims.w+'</text>';}
  return '<defs><pattern id="'+id+'b" width="12" height="8" patternUnits="userSpaceOnUse"><path fill="#dfae95" d="M0 0h12v8H0z"/><path fill="#b4482e" d="M0 0h11v3.2H0zM0 4h5v3.2H0zM6 4h6v3.2H6z"/></pattern>'+
    '<pattern id="'+id+'c" width="12" height="8" patternUnits="userSpaceOnUse" patternTransform="skewY(-27.5)"><path fill="#b98670" d="M0 0h12v8H0z"/><path fill="#8c3721" d="M0 0h11v3.2H0zM0 4h5v3.2H0zM6 4h6v3.2H6z"/></pattern>'+
    '<pattern id="'+id+'s" width="16" height="10" patternUnits="userSpaceOnUse"><path fill="#6d706c" d="M0 0h16v10H0z"/><path fill="#9a9c95" d="M0 0h9v4.4H0zM10 0h6v4.4h-6zM0 5.2h4v4.2H0zM5 5.2h11v4.2H5z"/></pattern></defs>'+
    man+html+d;
}
function paint(el,o,oldN){
  var svg=el._svg;if(!svg){svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 400 270");svg.setAttribute("role","img");el._svg=svg;el._id="eph"+(++uid);el.appendChild(svg);}
  o.id=el._id;svg.setAttribute("aria-label",o.alt||"घरको चित्र");svg.innerHTML=draw(o,oldN);stage(el,o.k);
}
function stage(el,k){el._svg.setAttribute("class","eph k"+(k<0?"x":k));}
window.epHouse=function(el,o){
  o=Object.assign({f:1,lv:"mid",k:6},o);o.l=Math.max(8,o.l);o.w=Math.max(8,o.w);
  var p=el._h;el._h=o;
  var same=p&&p.f===o.f&&p.lv===o.lv&&p.l===o.l&&p.w===o.w&&JSON.stringify(p.dims)===JSON.stringify(o.dims);
  if(same){stage(el,o.k);return;}
  cancelAnimationFrame(el._r);
  var oldN=p&&o.f>p.f?Math.ceil(p.f):0;
  if(!p||still||(p.l===o.l&&p.w===o.w)){paint(el,o,still?0:oldN);return;}
  var a={l:el._cl||p.l,w:el._cw||p.w},t0=0,last=0;
  (function step(t){if(!t0)t0=t||performance.now();var e=Math.min(1,((t||t0)-t0)/320),v=1-Math.pow(1-e,3);
    if(e===1||(t||0)-last>30){last=t||0;el._cl=a.l+(o.l-a.l)*v;el._cw=a.w+(o.w-a.w)*v;paint(el,Object.assign({},o,{l:el._cl,w:el._cw,k:el._h.k}),0);}
    if(e<1)el._r=requestAnimationFrame(step);else el._cl=el._cw=0;})(0);
};
// build it up from the empty site once
window.epBuild=function(el,o,ms,each,done){
  if(still){epHouse(el,o);if(done)done();return function(){};}
  var k=-1,t;epHouse(el,Object.assign({},o,{k:-1}));
  (function go(){t=setTimeout(function(){k++;epHouse(el,Object.assign({},el._h,{k:k}));if(each)each(k);if(k<6)go();else if(done)done();},k<0?200:ms);})();
  return function(){clearTimeout(t);};
};
})();
