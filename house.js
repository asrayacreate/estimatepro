/* EstimatePro: a house drawn from its own measurements.
   epHouse(el, {l, w, f, m, lv, k, dims}) draws into el.
   l, w: front and depth in feet. f: storeys (1, 1.5, 2, 3). lv: basic | mid | good.
   m: which of the modern designs in epHouse.models. They are our own drawings, only a picture: no cost depends on them.
   k: how far it is built, -1 (empty site) to 6 (finished); same order as the seven stages of the cost.
   dims: write the measurements on it, for example {l:"32 फिट", w:"26 फिट"}. */
(function(){
"use strict";
var OX=.5,OY=.26,H=10,G=212,SOIL=220,still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,uid=0;
var LOOK={
  basic:{wall:"#f3ecdd",side:"#d2c8b3",band:"#fffdf7",bandS:"#c9c1b0",acc:"#7f959b",accS:"#64797f",frame:"#ffffff",glass:"#7fb0bf",door:"#8a5a34",roof:"#6d7f86"},
  mid:{wall:"#fbfaf6",side:"#d3d8d9",band:"#ffffff",bandS:"#bfc7ca",acc:"wood",accS:"woodS",frame:"#38434a",glass:"#6fa5b8",door:"#9a6335",roof:"#46535a"},
  good:{wall:"#f5f4ef",side:"#c8cac8",band:"#353f45",bandS:"#232b30",acc:"stone",accS:"stoneS",frame:"#1d2528",glass:"#5f98ae",door:"#a8703c",roof:"#2c363b"}
};
var MODELS=[["box","बक्स घर"],["open","खुला बार्दली"],["slope","भिरालो छाना"],["tower","ठाडो सहरी"],["terrace","छत बगैँचा"]];
var TOP={box:3.6,open:3.4,slope:8.6,tower:7.4,terrace:10.6};
var css=".eph{display:block;width:100%;height:100%;overflow:visible}"+
  ".eph .p{transform-box:fill-box;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.2,.9,.3,1.15),opacity .3s}"+
  ".eph text{font:700 13px 'Anek Devanagari',Mukta,sans-serif}";
var from=["scaleY(.2)","translateY(-16px)","scaleY(0)","scale(.5)","translateY(6px)","translateY(-12px)","scaleY(0)"];
for(var j=-1;j<6;j++)for(var n=j+1;n<7;n++)css+=".eph.k"+(j<0?"x":j)+" .p"+n+"{opacity:0;transform:"+from[n]+"}";
css+="@keyframes ephnew{from{opacity:0;transform:translateY(-34px)}}.eph .nw{animation:ephnew .55s cubic-bezier(.2,.9,.3,1.1) backwards}"+
  "@media(prefers-reduced-motion:reduce){.eph .p{transition:none}.eph .nw{animation:none}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function draw(o,oldN){
  var L=o.l,W=o.w,n=Math.ceil(o.f),half=o.f%1>0,c=LOOK[o.lv]||LOOK.mid,id=o.id,out=[],M=TOP[o.m]?o.m:"box",good=o.lv==="good",plain=o.lv==="basic";
  var full=L+OX*W+12.2,s=Math.min(340/full,200/(n*H+TOP[M]+OY*W+1.5),58/(OY*W)),x0=12+6.8*s+(340-full*s)/2;
  function X(x,z){return x0+(x+OX*z)*s;}function Y(y,z){return G-(y+OY*z)*s;}
  function pt(a){return X(a[0],a[2]).toFixed(1)+","+Y(a[1],a[2]).toFixed(1);}
  function mat(f){return /^(wood|stone)/.test(f)?"url(#"+id+f+")":f;}
  function poly(a,fill,x){return '<polygon points="'+a.map(pt).join(" ")+'" fill="'+mat(fill)+'"'+(x||"")+'/>';}
  function front(x1,x2,y1,y2,z,fill,x){return poly([[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]],fill,x);}
  function side(z1,z2,y1,y2,x,fill,e){return poly([[x,y1,z1],[x,y1,z2],[x,y2,z2],[x,y2,z1]],fill,e);}
  function top(x1,x2,z1,z2,y,fill){return poly([[x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2]],fill);}
  function edge(f){return ' stroke="'+mat(f)+'" stroke-width=".9"';} // paint covers the brick right to its edges
  function box(x1,x2,y1,y2,z1,z2,a,b,d){return top(x1,x2,z1,z2,y2,a)+side(z1,z2,y1,y2,x2,d)+front(x1,x2,y1,y2,z1,b);}
  function line(p,col,w){return '<path d="'+p.map(function(q){return "M"+q.map(pt).join("L");}).join("")+'" fill="none" stroke="'+col+'" stroke-width="'+w.toFixed(2)+'"/>';}
  function add(stage,floor,m){if(m)out.push('<g class="p p'+stage+(oldN&&floor>=oldN?" nw":"")+'">'+m+"</g>");}
  var brick="url(#"+id+"b)",brickS="url(#"+id+"c)",B0=1.4,fw=Math.max(.9,.32*s),i,b;

  /* ---- the parts every design is put together from ---- */
  // columns, then brick, then paint; f and d are the front and the side finish
  function wall(i,a,b,z0,z1,y,t,f,d){
    var nb=Math.max(1,Math.min(6,Math.round((b-a)/12))),nd=Math.max(1,Math.min(4,Math.round((z1-z0)/13))),cw=Math.max(.9,2/s),m="",k,q;
    for(k=nd;k>0;k--)m+=side(z0+(z1-z0)*k/nd-cw,z0+(z1-z0)*k/nd,y,t,b,"#8f8d86");
    for(k=0;k<=nb;k++){q=a+(b-a)*k/nb-(k===nb?cw:k?cw/2:0);m+=front(q,q+cw,y,t,z0,"#c3c1b9");}
    add(1,i,m);add(2,i,side(z0,z1,y,t,b,brickS)+front(a,b,y,t,z0,brick));add(6,i,side(z0,z1,y,t,b,d||c.side,edge(d||c.side))+front(a,b,y,t,z0,f||c.wall,edge(f||c.wall)));
  }
  // a slab: concrete first, painted at the end
  function slab(i,x1,x2,y1,y2,z0,z1,fl){
    add(1,i,box(x1,x2,y1,y2,z0,z1,"#dedcd5","#c6c4bc","#a2a099"));
    add(6,i,box(x1,x2,y1,y2,z0,z1,fl||(good?"#c9ccca":"#e9ebe9"),c.band,c.bandS));
  }
  function lid(i,a,b,z0,z1,y){add(1,i,top(a,b,z0,z1,y,"#dedcd5"));add(6,i,top(a,b,z0,z1,y,good?"#c9ccca":"#eceeec"));}
  function clad(i,m){add(6,i,m);}
  function glass(i,x1,x2,y1,y2,z,p){
    if(x2-x1<.8)return;p=p||Math.max(1,Math.round((x2-x1)/4.6));var g=[],k,w=x2-x1,h=y2-y1;
    for(k=1;k<p;k++)g.push([[x1+w*k/p,y1,z],[x1+w*k/p,y2,z]]);g.push([[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z],[x1,y1,z]]);
    add(3,i,front(x1,x2,y1,y2,z,c.glass)+poly([[x1+w*.12,y1,z],[x1+w*.34,y1,z],[x1+w*.62,y2,z],[x1+w*.4,y2,z]],"#fff",' opacity=".2"')+line(g,c.frame,fw));
    add(5,i,front(x1,x2,y1,y1+h*.98,z,"url(#"+id+"g)"));
  }
  function glassS(i,z1,z2,y1,y2,x){
    add(3,i,side(z1,z2,y1,y2,x,c.glass)+line([[[x,y1,z1],[x,y1,z2],[x,y2,z2],[x,y2,z1],[x,y1,z1]],[[x,y1,(z1+z2)/2],[x,y2,(z1+z2)/2]]],c.frame,fw*.9));
    add(5,i,side(z1,z2,y1,y2,x,"url(#"+id+"g)"));
  }
  function sideWins(i,z0,z1,y,t,x){var nd=Math.max(1,Math.min(3,Math.round((z1-z0)/14))),d=(z1-z0)/nd,k;for(k=0;k<nd;k++)glassS(i,z0+k*d+d*.26,z0+k*d+d*.74,y+(good?1:2.6),t-1.3,x);}
  function door(x,y,z){var q=3.6;add(3,0,front(x-.35,x+q+.35,y,y+7.7,z,c.frame)+front(x,x+q,y,y+7.4,z,c.door)+line([[[x+q*.8,y+2,z],[x+q*.8,y+5,z]]],"#f3e6c8",Math.max(1.1,.3*s)));}
  function rail(i,x1,x2,y,z,zs,xs){ // along the front, and along the right side from z to zs
    var m="",g=[],k,h=3,col=plain?"#8d989c":good?"#2c363b":"#7b878c";
    if(plain){for(k=1;k<4;k++)g.push([[x1,y+h*k/3,z],[x2,y+h*k/3,z]].concat(zs!=null?[[x2,y+h*k/3,zs]]:[]));}
    else{m+=(zs!=null?side(z,zs,y,y+h,x2,"rgba(150,200,214,.42)"):"")+front(x1,x2,y,y+h,z,"rgba(176,219,231,.5)");g.push([[x1,y+h,z],[x2,y+h,z]].concat(zs!=null?[[x2,y+h,zs]]:[]));}
    var np=Math.max(1,Math.round((x2-x1)/7));for(k=0;k<=np;k++)g.push([[x1+(x2-x1)*k/np,y,z],[x1+(x2-x1)*k/np,y+h,z]]);
    if(zs!=null)g.push([[x2,y,zs],[x2,y+h,zs]]);
    add(6,i,m+line(g,col,Math.max(.9,.26*s)));
  }
  // thin upright strips in front of a wall
  function fins(i,x1,x2,y1,y2,z,col,gap){var g=[],q;gap=Math.max(gap||1.1,2.6/s);for(q=x1;q<=x2+.01;q+=gap)g.push([[q,y1,z],[q,y2,z]]);add(6,i,line(g,col,Math.max(1,.42*s)));}
  function post(i,x,y1,y2,z,col){var w=Math.max(.55,1.6/s);add(1,i,front(x,x+w,y1,y2,z,"#a9a79f"));add(6,i,box(x,x+w,y1,y2,z,z+w,col,col,"#1b2226"));}
  // an opening set back into the wall: we look in from the right and from above
  function recess(i,x1,x2,y1,y2,z,d,back,fl,p){
    var bx=x2-OX*d,by=y2-OY*d;
    add(2,i,front(x1,x2,y1,y2,z,"#7c7a73"));
    add(6,i,front(x1,bx,y1,by,z+d,back)+poly([[x1,y1,z],[x1,y1,z+d],[x1,by,z+d],[x1,y2,z]],c.side)+poly([[x1,y1,z],[x2,y1,z],[bx,y1,z+d],[x1,y1,z+d]],fl||"#d9c3a4")+poly([[x1,y2,z],[x2,y2,z],[bx,by,z+d],[x1,by,z+d]],good?"#8a5f3a":"#c9cdcc")+poly([[x2,y1,z],[x2,y2,z],[bx,by,z+d],[bx,y1,z+d]],good?"#4d5558":"#aeb6b8"));
    if(bx-x1>3)glass(i,x1+(bx-x1)*.16,bx-(bx-x1)*.06,y1,by-.5,z+d,p);
  }
  function bush(i,x,y,z,k){var a=X(x,z),b=Y(y,z),v=k*s;add(6,i,'<g transform="translate('+a.toFixed(1)+" "+b.toFixed(1)+") scale("+v.toFixed(3)+')"><path d="M-2 0q-1.4-1.6 0-2.6-.2-2 1.6-2 1.4-1.4 2.6 0 1.8 0 1.4 2 1.3 1.2 0 2.6z" fill="#3c7a52"/><path d="M-1.2-.9q-.4-1.4.8-1.7 0-1.5 1.4-1.3" fill="none" stroke="#6fae7c" stroke-width=".5" stroke-linecap="round"/></g>');}
  // water tank and solar panels on a flat roof
  function roofKit(i,a,b,y,z0,z1){
    var r=Math.max(4,Math.min(8,1.7*s)),tx=X(a+(b-a)*.8,z0+(z1-z0)*.72),ty=Y(y,z0+(z1-z0)*.72);
    var m='<rect x="'+(tx-r)+'" y="'+(ty-r*2)+'" width="'+2*r+'" height="'+r*2+'" fill="#30383b"/><ellipse cx="'+tx+'" cy="'+(ty-r*2)+'" rx="'+r+'" ry="'+r*.32+'" fill="#59646a"/><path d="M'+(tx-r)+' '+(ty-r*1.2)+'h'+2*r+'" stroke="#59646a"/>';
    if(!plain){var k,w=Math.min(5,(b-a)*.16),x=a+(b-a)*.14,zm=z0+(z1-z0)*.45,h=2.4;for(k=0;k<3;k++){var u=x+k*(w+.4);m+=poly([[u,y+.3,zm],[u+w,y+.3,zm],[u+w,y+h,zm+3.6],[u,y+h,zm+3.6]],"#24507e",' stroke="#cfe3ee" stroke-width=".9"');}}
    add(5,i,m);
  }
  function roof(i,a,b,y,z0,z1,P){ // flat roof with a low wall round it
    var th=.5;add(6,i,front(a,b,y,y+P,z1,c.side)+side(z0,z1,y,y+P,a,c.side));
    roofKit(i,a,b,y,z0,z1);
    add(2,i,side(z0,z1,y,y+P,b,brickS)+front(a,b,y,y+P,z0,brick));
    add(6,i,side(z0,z1,y,y+P,b,c.side,edge(c.side))+front(a,b,y,y+P,z0,c.wall,edge(c.wall))+side(z0,z1,y+P-th,y+P+.15,b+.2,c.bandS)+front(a-.2,b+.2,y+P-th,y+P+.15,z0-.2,c.band));
  }

  /* ---- the ground: footings in the cut earth, plinth, steps ---- */
  var nb=Math.max(1,Math.min(6,Math.round(L/12))),m="";
  for(b=0;b<=nb;b++)m+='<path d="M'+(X(L*b/nb,0)-2.4)+' '+SOIL+'h4.8v17h5.6v7h-16v-7h5.6z" fill="#cfcdc6"/>';
  add(0,0,m);
  function plinth(x1,x2,z0){add(0,0,box(x1,x2,0,B0,z0,W,"#d9d7d0","#b4b2ab","#98968f"));add(4,0,box(x1,x2,B0-.3,B0,z0,W,"#e8dcc8","#c9b698","#a08d72"));}
  function steps(x,z){var q=Math.max(2.6,Math.min(4.6,L*.12));add(4,0,box(x-q,x+q,0,B0*.5,z-3.2,z,"#e6dccd","#b9a88f","#8f8069")+box(x-q+.6,x+q-.6,B0*.5,B0,z-1.7,z,"#efe7da","#c6b59b","#8f8069"));}
  function yo(i){return B0+i*H;}
  function lo(i){return half&&i===n-1?L*.45:0;}
  var R=yo(n),A=lo(n-1);

  if(M==="box"){ // a framed box that hangs forward over a set back ground floor
    plinth(-1,L+1,n>1?-1:-2);
    if(n===1){
      wall(0,0,L*.46,1.5,W,B0,R-.9,c.acc,c.accS);door(L*.27,B0,1.5);glass(0,L*.05,L*.2,B0+2.6,R-2.4,1.5,1);
      slab(0,-2,L*.5,R-.9,R,-2.5,W);
      wall(0,L*.4,L+1.4,-3.4,W,B0+.5,R+1.2);sideWins(0,1,W,B0,R,L+1.4);
      recess(0,L*.4+1.2,L+.3,B0+1.4,R-.2,-3.4,2.6,c.acc);
      roof(0,0,L*.4,R,-1,W,1.2);lid(0,L*.4,L+1.4,-3.4,W,R+1.2);roofKit(0,L*.4,L+1.4,R+1.2,-3.4,W);
      steps(L*.27+1.8,-2);
    }else{
      wall(0,0,L,3,W,B0,yo(1)-.9,null,null);clad(0,front(0,L*.36,B0,yo(1)-.9,3,c.acc));door(L*.42,B0,3);
      glass(0,L*.6,L*.96,B0+(plain?2.4:.6),yo(1)-1.8,3);glass(0,L*.08,L*.27,B0+3,yo(1)-2.4,3,2);sideWins(0,3,W,B0,yo(1)-.9,L);
      post(0,-.6,B0,yo(1)-.9,-2.4,c.frame==="#ffffff"?"#8d989c":c.frame);post(0,L*.98,B0,yo(1)-.9,-2.4,c.frame==="#ffffff"?"#8d989c":c.frame);
      steps(L*.42+1.8,-1);
      for(i=1;i<n;i++){var a=lo(i),y=yo(i)-.9,t=yo(i+1)-(i===n-1?-.6:.9),sh=i%2?0:Math.min(5,L*.12),fr=1.25;
        if(a){slab(i-1,-1.6,a+1,y,y+.9,-3.6,W);rail(i,-1.4,a,y+.9,-3.4);}
        else if(sh){slab(i-1,-1.6,L+2,y,y+.9,-3.6,W);rail(i,-1.4,sh,y+.9,-3.4);}
        a=a||sh-(sh?0:1.6);
        var dark=i%2===0;
        slab(i-1,a,L+2,y-.15,y+.6,-3.6,W);
        wall(i,a,L+2,-3.6,W,y+.6,t,dark?c.acc:c.wall,dark?c.accS:c.side);
        sideWins(i,2,W,yo(i),t-.6,L+2);
        var mid=a+(L+2-a)*.4;
        recess(i,mid,L+2-fr,y+fr+.4,t-fr,-3.6,2.8,dark?c.wall:c.acc);rail(i,mid,L+2-fr,y+fr+.4,-3.6);
        glass(i,a+(mid-a)*.24,a+(mid-a)*.76,y+(good?2:3.4),t-fr-.6,-3.6,2);
      }
      lid(n-1,A||(n%2?Math.min(5,L*.12):-1.6),L+2,-3.6,W,R+.6);roofKit(n-1,A,L,R+.6,0,W);
    }
  }
  else if(M==="open"){ // long thin slabs, glass from wall to wall
    plinth(-2,L+3,-4);steps(L*.2,-4);
    for(i=0;i<n;i++){var a=lo(i),y=yo(i),t=yo(i+1)-.8,sp=L-a;
      wall(i,a,L,0,W,y,t);clad(i,front(a,a+sp*.13,y,t,0,c.acc));
      if(i===0){door(L*.2-1.8,B0,0);glass(0,L*.36,L*.98,y+(plain?1.6:.2),t-.5,0);}
      else glass(i,a+sp*.2,a+sp*.98,y+(plain?1.6:.2),t-.5,0);
      if(plain)glassS(i,W*.3,W*.62,y+2.6,t-1.2,L);else{glassS(i,W*.03,W*.36,y+.2,t-.5,L);glassS(i,W*.56,W*.82,y+2.6,t-1.2,L);}
      post(i,L+2,y,t,-3.6,good?"#2c363b":"#f0f1ef");if(!a)post(i,-1.6,y,t,-3.6,good?"#2c363b":"#f0f1ef");
      if(i)rail(i,(a?a-1.6:-1.8),L+2.8,y,-4,W*.4);
      if(a)rail(i,-1.8,a-1.6,y,-4);
      slab(i,a-(a?2:2.4),L+3.2,t,yo(i+1),-4.6,W+1);
    }
    if(n>1&&!plain)fins(n-1,A+(L-A)*.03,A+(L-A)*.13,yo(n-1),R-.8,-3.9,o.lv==="mid"?"#a06a3a":"#8a5f3a");
    roofKit(n-1,A,L,R,0,W);
  }
  else if(M==="slope"){ // two roof slopes at different heights with a strip of glass between
    plinth(-1,L+1,-1);
    for(i=0;i<n;i++){var a=lo(i),y=yo(i),last=i===n-1,t=yo(i+1)-(last?0:.8),sp=L-a,md=a+sp*.54;
      wall(i,a,L,0,W,y,t);
      if(i===0){door(L*.36,B0,0);glass(0,L*.07,L*.29,y+(good?.6:2.6),y+7.8,0);clad(0,front(L*.33,L*.36+4.6,y+8,t,0,c.acc));}
      else glass(i,a+sp*.08,a+sp*.4,y+(good?.6:2.6),y+7.6,0);
      sideWins(i,0,W,y,t,L);
      clad(i,front(md,md+sp*.1,y,t,0,c.acc));glass(i,md+sp*.12,L-sp*.05,y+(plain?2.4:.3),y+8.2,0);
      if(!last){slab(i,-2,L+2,t,yo(i+1),-2.6,W);
        var nx=lo(i+1);if(nx){rail(i+1,-1.8,nx,yo(i+1),-2.4);}else rail(i+1,md,L+1.8,yo(i+1),-2.4,1);}
    }
    var a1=A,rg=A+(L-A)*.56,hl=Math.min(5.6,(L-A)*.2+1),e=2.2,hr=hl-2.2,eR=.4;
    // front and right walls up to the slopes
    var gl=[[a1,R,0],[rg,R,0],[rg,R+hl,0],[a1,R+.5,0]],gr=[[rg,R,0],[L,R,0],[L,R+eR,0],[rg,R+hr,0]];
    add(2,n-1,poly(gl,brick)+poly(gr,brick));add(6,n-1,poly(gl,c.wall,edge(c.wall))+poly(gr,c.acc,edge(c.acc)));
    if(hl>2.6)add(3,n-1,poly([[rg-(rg-a1)*.42,R+.2,0],[rg-.9,R+.2,0],[rg-.9,R+hl-1,0],[rg-(rg-a1)*.42,R+.5+(hl-.5)*.58-1,0]],c.glass)+line([[[rg-(rg-a1)*.42,R+.2,0],[rg-.9,R+.2,0],[rg-.9,R+hl-1,0],[rg-(rg-a1)*.42,R+.5+(hl-.5)*.58-1,0],[rg-(rg-a1)*.42,R+.2,0]]],c.frame,fw));
    var sl=(hl-.5)/(rg-a1),sr=(hr-eR)/(L-rg),lx=a1-e,ly=R+.5-sl*e,rx=L+e,ry=R+eR-sr*e,z0=-e-.6,z1=W+1,th=.75;
    // the strip of glass faces right, so it is seen above the lower slope
    var lf=poly([[lx,ly+th,z0],[rg+.5,R+hl+th,z0],[rg+.5,R+hl+th,z1],[lx,ly+th,z1]],c.roof),fa=poly([[lx,ly,z0],[rg+.5,R+hl,z0],[rg+.5,R+hl+th,z0],[lx,ly+th,z0]],c.band);
    add(1,n-1,poly([[lx,ly+th,z0],[rg+.5,R+hl+th,z0],[rg+.5,R+hl+th,z1],[lx,ly+th,z1]],"#c9c7c0")+poly([[lx,ly,z0],[rg+.5,R+hl,z0],[rg+.5,R+hl+th,z0],[lx,ly+th,z0]],"#a9a79f"));
    add(6,n-1,lf);
    add(3,n-1,side(0,W,R+hr,R+hl,rg,c.glass)+line([0,.25,.5,.75,1].map(function(q){return[[rg,R+hr,W*q],[rg,R+hl,W*q]];}),c.frame,fw*.8));add(5,n-1,side(0,W,R+hr,R+hl,rg,"url(#"+id+"g)"));
    add(6,n-1,fa+side(z0,z1,R+hl,R+hl+th,rg+.5,c.bandS));
    var rt=[[rg,R+hr+th,z0],[rx,ry+th,z0],[rx,ry+th,z1],[rg,R+hr+th,z1]],rf=[[rg,R+hr,z0],[rx,ry,z0],[rx,ry+th,z0],[rg,R+hr+th,z0]];
    add(1,n-1,poly(rt,"#d3d1ca")+poly(rf,"#a9a79f"));
    var seams=[];for(b=1;b<7;b++)seams.push([[rg,R+hr+th,z0+(z1-z0)*b/7],[rx,ry+th,z0+(z1-z0)*b/7]]);
    add(6,n-1,poly(rt,plain?"#83969d":good?"#46535a":"#5f6f77")+line(seams,"rgba(255,255,255,.28)",Math.max(.8,.16*s))+side(z0,z1,ry,ry+th,rx,c.bandS)+poly(rf,c.band));
    if(!plain){m="";for(b=0;b<2;b++){var u1=rg+(L-rg)*(.12+b*.4),u2=u1+(L-rg)*.34,za=W*.34,zb=W*.72;function yy(x){return R+hr+th+.15-sr*(x-rg);}m+=poly([[u1,yy(u1),za],[u2,yy(u2),za],[u2,yy(u2),zb],[u1,yy(u1),zb]],"#24507e",' stroke="#cfe3ee" stroke-width=".9"');}add(5,n-1,m);}
    steps(L*.36+1.8,-1);
  }
  else if(M==="tower"){ // a tall stair wall with one long window, and upright strips
    plinth(-1,L+1,-2);var tw=Math.max(6,Math.min(L*.27,13)),TT=R+5.2;
    for(i=0;i<n;i++)if(lo(i))wall(i,0,tw,0,W*.45,yo(i),yo(i+1),c.acc,c.accS);
    for(i=0;i<n;i++){var a=Math.max(tw,lo(i)),y=yo(i),t=yo(i+1)-.8,sp=L-a;
      if(lo(i))rail(i,tw,a,y,-1.4);
      wall(i,a,L,0,W,y,t);sideWins(i,0,W,y,t,L);
      if(i===0){door(a+sp*.07,B0,0);glass(0,a+sp*.4,L-sp*.07,y+(plain?2.4:.4),t-1,0);}
      else{glass(i,a+sp*.06,a+sp*.42,y+(good?.4:1.8),t-1,0);
        clad(i,front(a+sp*.5,L,y,t,0,c.acc));glass(i,a+sp*.54,L-sp*.05,y+1,t-1,0);fins(i,a+sp*.5,L-.1,y,t,-.9,plain?"#ffffff":good?"#2c363b":"#8f5f35",1.5);
        slab(i-1,a,a+sp*.47,y-.8,y,-3.6,0);rail(i,a,a+sp*.47,y,-3.6,0);}
      slab(i,a-(lo(i)?1:0),L+1.2,t,yo(i+1),-1.4,W);
    }
    roof(n-1,Math.max(tw,A),L,R,0,W,1.8);
    // the stair wall stands in front, so it comes last
    for(i=0;i<=n;i++){var y=i?yo(i):B0,t=i<n?yo(i+1):TT;wall(Math.min(i,n-1),0,tw,-2,i<n?0:W*.45,y,t,c.acc,c.accS);}
    add(1,n-1,top(0,tw,-2,W*.45,TT,"#dedcd5"));
    add(6,n-1,box(-.3,tw+.3,TT,TT+.6,-2.3,W*.45,good?"#c9ccca":"#eceeec",c.band,c.bandS));
    glass(n-1,tw*.36,tw*.66,B0+3,TT-1.6,-2,1);
    m=[];for(b=B0+3+3.2;b<TT-2;b+=3.2)m.push([[tw*.36,b,-2],[tw*.66,b,-2]]);add(3,n-1,line(m,c.frame,fw));
    steps(Math.max(tw,lo(0))+(L-tw)*.07+1.8,-2);
  }
  else{ // terrace: every storey steps back, green on the open roof
    plinth(-1,L+1,-2);var stp=Math.min(5,W*.16);
    for(i=0;i<n;i++){var a=lo(i),y=yo(i),t=yo(i+1)-.8,sp=L-a,z=i?stp*Math.min(i,2):0;
      wall(i,a,L,z,W,y,t,i%2?c.acc:null,i%2?c.accS:null);sideWins(i,z,W,y,t,L);
      if(i===0){clad(0,front(L*.7,L,y,t,0,c.acc));door(L*.52,B0,0);glass(0,L*.06,L*.46,y+(plain?2.4:.4),t-.9,0);glass(0,L*.77,L*.93,y+2.8,t-1.2,0,1);}
      else glass(i,a+sp*.12,a+sp*.9,y+(plain?2.2:.3),t-.9,z);
      if(i){var zf=i>1?stp*(i-1)-1.8:-1.8;rail(i,-1.2,L+1.2,y,zf,z+W*.12);
        for(b=0;b<3;b++)bush(i,L*(.06+b*.13),y,zf+.7,.62);}
      slab(i,a-(a?.8:1.4),L+1.4,t,yo(i+1),z-2,W);
    }
    var zt=n>1?stp*Math.min(n-1,2)-1.8:-1.8,xa=A+(L-A)*.4,xb=L,za=Math.min(zt+3,W*.3),zb=W*.86,ph=7.6,col=plain?"#8d989c":good?"#2c363b":"#9a6335",pw=Math.max(1.2,.6*s);
    roofKit(n-1,A,A+(L-A)*.42,R,zt+W*.2,W);
    add(1,n-1,line([[[xa,R,zb],[xa,R+ph,zb]],[[xb,R,zb],[xb,R+ph,zb]]],col,pw));
    add(4,n-1,top(xa-1,xb,za-1,zb,R+.1,good?"#b98a5c":"#d8c3a2"));
    add(6,n-1,box(xa+(xb-xa)*.25,xa+(xb-xa)*.75,R,R+1.5,(za+zb)/2-1.4,(za+zb)/2+1.4,"#f3efe6","#d9d0bf","#b5aa95"));
    m=[];for(b=0;b<=6;b++){var q=xa-.8+(xb-xa+1.6)*b/6;m.push([[q,R+ph+.5,za-1.2],[q,R+ph+.5,zb+.8]]);}
    add(1,n-1,line([[[xa,R,za],[xa,R+ph,za]],[[xb,R,za],[xb,R+ph,za]]],col,pw)+line([[[xa-1,R+ph,za],[xb+1,R+ph,za]],[[xa-1,R+ph,zb],[xb+1,R+ph,zb]]],col,pw*1.1));
    add(6,n-1,line(m,plain?"#a9b4b8":good?"#46535a":"#b67a45",pw));
    rail(n-1,A-(A?.8:1.2),L+1.2,R,zt,W*.9);
    for(b=0;b<5;b++)bush(n-1,A+(L-A)*(.05+b*.075),R,zt+.8,.68+(b%2)*.16);
    steps(L*.52+1.8,-2);
  }
  for(b=0;b<3;b++)bush(0,L*(.82+b*.08),0,-4.4,.62+(b%2)*.2);

  var html=out.join("");
  // मान्छे: 5.6 फिट, घर कत्रो छ भन्ने देखाउन
  var ph=5.6*s,man="";
  if(ph>7&&!o.thumb){var mx=X(-6,-.5),my=Y(0,-.5),v=ph/28;man='<g transform="translate('+mx.toFixed(1)+' '+my.toFixed(1)+') scale('+v.toFixed(3)+')"><path d="M-4 0l1-12h6l1 12h-3l-1-9-1 9z" fill="#26343a"/><path d="M-5-12q0-9 5-9t5 9z" fill="#2f6b4f"/><circle cy="-24" r="3.6" fill="#a86b45"/><path d="M-3.8-25.4l.8-3.4 6.4 1.2.4 2.2z" fill="#b4482e"/></g>';}
  var d="";
  if(o.dims){var x1=X(0,0),x2=X(L,0),wy=259,ex=L+5.4,p1=[X(ex,0),Y(0,0)],p2=[X(ex,W),Y(0,W)];
    d='<g stroke="#fff" stroke-width="1.4" fill="none"><path d="M'+x1+' '+(wy-5)+'v10M'+x2+' '+(wy-5)+'v10M'+x1+' '+wy+'H'+((x1+x2)/2-26)+'M'+((x1+x2)/2+26)+' '+wy+'H'+x2+'"/></g><text x="'+(x1+x2)/2+'" y="'+(wy+4.6)+'" text-anchor="middle" fill="#fff">'+o.dims.l+'</text>'+
      '<path d="M'+(p1[0]-4)+' '+p1[1]+'h8M'+(p2[0]-4)+' '+p2[1]+'h8M'+p1+'L'+p2+'" stroke="#1d3a2b" stroke-width="1.4"/><text x="'+((p1[0]+p2[0])/2+8)+'" y="'+((p1[1]+p2[1])/2+9)+'" fill="#17302a">'+o.dims.w+'</text>';}
  function pat(k,w,h,skew,body){return '<pattern id="'+id+k+'" width="'+w+'" height="'+h+'" patternUnits="userSpaceOnUse"'+(skew?' patternTransform="skewY(-27.5)"':"")+'>'+body+'</pattern>';}
  var ww=Math.max(2.4,Math.min(4,s)).toFixed(1);
  return '<defs>'+pat("b",12,8,0,'<path fill="#dfae95" d="M0 0h12v8H0z"/><path fill="#b4482e" d="M0 0h11v3.2H0zM0 4h5v3.2H0zM6 4h6v3.2H6z"/>')+
    pat("c",12,8,1,'<path fill="#b98670" d="M0 0h12v8H0z"/><path fill="#8c3721" d="M0 0h11v3.2H0zM0 4h5v3.2H0zM6 4h6v3.2H6z"/>')+
    pat("wood",ww,40,0,'<path fill="#b67a45" d="M0 0h9v40H0z"/><path fill="#8f5c30" d="M0 0h.8v40H0z"/>')+pat("woodS",ww,40,0,'<path fill="#8d5c33" d="M0 0h9v40H0z"/><path fill="#6f4625" d="M0 0h.8v40H0z"/>')+
    pat("stone",18,8,0,'<path fill="#4b5356" d="M0 0h18v8H0z"/><path fill="#69726f" d="M0 0h10v3.3H0zM11 0h7v3.3h-7zM0 4h4v3.3H0zM5 4h13v3.3H5z"/><path fill="#7d8582" d="M11 0h7v3.3h-7zM5 4h6v3.3H5z"/>')+pat("stoneS",18,8,1,'<path fill="#363d40" d="M0 0h18v8H0z"/><path fill="#4c5452" d="M0 0h10v3.3H0zM11 0h7v3.3h-7zM0 4h4v3.3H0zM5 4h13v3.3H5z"/>')+
    '<linearGradient id="'+id+'g" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#ffe2a0" stop-opacity=".12"/><stop offset="1" stop-color="#ffcf73" stop-opacity=".78"/></linearGradient></defs>'+
    man+html+d;
}
function paint(el,o,oldN){
  var svg=el._svg;if(!svg){svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("viewBox","0 0 400 270");svg.setAttribute("role","img");el._svg=svg;el._id="eph"+(++uid);el.appendChild(svg);}
  if(o.thumb){svg.setAttribute("viewBox","24 2 326 221");svg.setAttribute("preserveAspectRatio","xMidYMax meet");svg.setAttribute("aria-hidden","true");}
  o.id=el._id;svg.setAttribute("aria-label",o.alt||"घरको चित्र");svg.innerHTML=draw(o,oldN);stage(el,o.k);
}
function stage(el,k){el._svg.setAttribute("class","eph k"+(k<0?"x":k));}
window.epHouse=function(el,o){
  o=Object.assign({f:1,lv:"mid",m:"box",k:6},o);o.l=Math.max(8,o.l);o.w=Math.max(8,o.w);
  var p=el._h;el._h=o;
  var same=p&&p.f===o.f&&p.lv===o.lv&&p.m===o.m&&p.l===o.l&&p.w===o.w&&JSON.stringify(p.dims)===JSON.stringify(o.dims);
  if(same){stage(el,o.k);return;}
  cancelAnimationFrame(el._r);
  var oldN=p&&o.f>p.f?Math.ceil(p.f):0;
  if(!p||still||(p.l===o.l&&p.w===o.w)){paint(el,o,still?0:oldN);return;}
  var a={l:el._cl||p.l,w:el._cw||p.w},t0=0,last=0;
  (function step(t){if(!t0)t0=t||performance.now();var e=Math.min(1,((t||t0)-t0)/320),v=1-Math.pow(1-e,3);
    if(e===1||(t||0)-last>30){last=t||0;el._cl=a.l+(o.l-a.l)*v;el._cw=a.w+(o.w-a.w)*v;paint(el,Object.assign({},o,{l:el._cl,w:el._cw,k:el._h.k}),0);}
    if(e<1)el._r=requestAnimationFrame(step);else el._cl=el._cw=0;})(0);
};
window.epHouse.models=MODELS;
// build it up from the empty site once
window.epBuild=function(el,o,ms,each,done){
  if(still){epHouse(el,o);if(done)done();return function(){};}
  var k=-1,t;epHouse(el,Object.assign({},o,{k:-1}));
  (function go(){t=setTimeout(function(){k++;epHouse(el,Object.assign({},el._h,{k:k}));if(each)each(k);if(k<6)go();else if(done)done();},k<0?200:ms);})();
  return function(){clearTimeout(t);};
};
})();

/* Pictures of the same kind of houses, made by us in 3D (ghar-img/<model>-<storeys>-<stage>.webp, t: small).
   epPhoto(el, {m, f, k, alt, small, still}) shows one; if it can't be loaded, the drawn house above stands in.
   A picture is kept by the browser under its name, so a changed picture needs a new name. */
(function(){
"use strict";
var still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,FL=[1,1.5,2,2.5,3];
// name on file, name shown, group: p better finished, s plain, o other designs. The groups are about looks only, never the rate.
var G=(window.EP_GALLERY||{}).houses||[],BY={},MODELS=G.map(function(h){BY[h.id]=h;return[h.id,h.name,h.group||"o",h.en||h.name];}); // the list itself is in gallery.js
var DRAWN={box:"box",open:"open",slope:"slope",tower:"tower",terrace:"terrace",prerak:"tower",stoneb:"tower",towerb:"tower",narrow:"tower",slopet:"slope",roundb:"open",jasta:"open",shutter:"tower",newa:"slope",corner:"open",jaali:"tower",porch:"tower",dachib:"open",curve:"open",classic:"open"};
window.epDrawn=function(m){return DRAWN[m]||DRAWN[BY[m]&&BY[m].like]||"box";}; // which of the five drawings is nearest to a model
var st=document.createElement("style");st.textContent=
  ".eppic{position:relative;overflow:hidden;background:#b4c9d8}.eppic.epd{background:linear-gradient(#a9c8e2,#e9e6de 58%,#8fb36c 58%,#6f9a50)}"+
  ".eppic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .45s;display:block}.eppic img.epin{opacity:1}"+
  ".eppic img.epgo{transition:transform .85s cubic-bezier(.45,.05,.25,1)}.eppic img.epin-r{transform:translateX(100%)}.eppic img.epin-l{transform:translateX(-100%)}"+
  ".epvid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .45s;z-index:1}"+
  ".eppic.zoom img{animation:epzoom 16s ease-in-out infinite alternate;transform-origin:46% 62%}@keyframes epzoom{to{transform:scale(1.06)}}"+
  "@media(prefers-reduced-motion:reduce){.eppic img{transition:none;animation:none!important}}";
document.head.appendChild(st);
function floors(f){f=parseFloat(f)||1;return FL.reduce(function(a,b){return Math.abs(b-f)<Math.abs(a-f)?b:a;});}
/* The look ("थिम"): day, evening or night. Kept in "ep-look"; without a choice every house keeps the light it was drawn in
   (group o by day, the others in the evening), so only the other two have a picture of their own: <model>-<storeys>-6<d|e|n>.webp */
var LOOKS={d:1,e:1,n:1},LOOKF=[1,1.5,2,2.5,3];
function getLook(){try{var l=localStorage.getItem("ep-look");return LOOKS[l]?l:"";}catch(e){return "";}}
window.epLook=getLook;window.epLookReady=function(f){return LOOKF.indexOf(floors(f))>=0;};
window.epSetLook=function(l){try{if(LOOKS[l])localStorage.setItem("ep-look",l);else localStorage.removeItem("ep-look");}catch(e){}document.dispatchEvent(new Event("eplook"));};
window.epLookOf=function(m){return getLook()||(BY[m]&&(BY[m].group||"o")==="o"?"d":"e");};
function lit(o){var l=getLook();return l&&BY[o.m]&&LOOKF.indexOf(floors(o.f))>=0&&l!==((BY[o.m].group||"o")==="o"?"d":"e")?l:"";}
function photo(m){return !!(BY[m]&&BY[m].photo);}
function src(o){
  if(photo(o.m)){if(o.small||o.k===undefined||+o.k>5)return BY[o.m].photo;o=Object.assign({},o,{m:BY[o.m].like||"sada"});} // an uploaded photo has no stages of its own
  return "ghar-img/"+o.m+"-"+floors(o.f)+"-"+(o.small?"t":o.k)+(o.plain||!(o.small||+o.k===6)?"":lit(o))+".webp";}
window.epPhoto=function(el,o){
  o=Object.assign({m:"prerak",f:1,k:6},o);var u=src(o);
  if(!el.classList.contains("eppic"))el.classList.add("eppic");
  if(el._u===u){if(el._im&&el._im.classList.contains("epin"))film(el,o);if(el._im&&!o.small)el._im.alt=o.alt||"";return;}
  el._u=u;
  var im=new Image();im.decoding="async";if(o.small)im.loading="lazy";im.alt=o.small?"":o.alt||"घरको चित्र";
  function show(){if(el._u!==u){im.remove();return;}
    if(el._svg){el._svg.remove();el._svg=el._h=null;el.classList.remove("epd");}
    film(el,o);im.classList.add("epin");var a=el.querySelectorAll("img");for(var i=0;i<a.length;i++)if(a[i]!==im)(function(x){setTimeout(function(){x.remove();},still?0:480);})(a[i]);}
  im.onload=function(){requestAnimationFrame(function(){requestAnimationFrame(show);});};
  im.onerror=function(){if(el._u!==u){im.remove();return;}var p=src(Object.assign({},o,{plain:1}));if(p!==u&&im._p!==p){im._p=p;im.src=p;return;}drawn(el,o);};
  el._im=im;el.appendChild(im);im.src=u;
};
// an uploaded video plays without sound over its photo, in the big picture only
function film(el,o){
  var v=el.querySelector("video"),g=BY[o.m],c=navigator.connection,want=o.film&&g&&g.video&&+o.k>5&&!o.small&&!still&&!(c&&c.saveData)?g.video:"";
  if(v&&v.dataset.of===want)return;if(v)v.remove();if(!want)return;
  v=document.createElement("video");v.muted=v.loop=v.playsInline=true;v.setAttribute("muted","");v.setAttribute("playsinline","");v.preload="metadata";v.className="epvid";v.dataset.of=want;v.src=g.video;el.appendChild(v);
  v.oncanplay=function(){v.style.opacity=1;var p=v.play();if(p&&p.catch)p.catch(function(){v.remove();});};v.onerror=function(){v.remove();};
}
function drawn(el,o){ // no picture (offline and never opened): the drawing
  if(!window.epHouse)return;el.classList.add("epd");var a=el.querySelectorAll("img");for(var i=0;i<a.length;i++)a[i].remove();
  epHouse(el,{l:34,w:24,f:floors(o.f),lv:"mid",m:epDrawn(o.m),k:o.small?6:o.k,thumb:o.small?1:0,alt:o.alt});
}
window.epPhoto.models=MODELS;window.epPhoto.isPhoto=photo;
window.epPhoto.get=function(o){var i=new Image();i.src=src(o);return i;};
// one stage after the other; the next picture is fetched ahead and waited for
window.epPlay=function(el,o,ks,ms,each,done){
  var i=0,t,off=false;if(still){ks=[ks[ks.length-1]];}
  var ims=ks.map(function(k){return epPhoto.get(Object.assign({},o,{k:k}));});
  (function go(){if(off)return;if(i>=ks.length){if(done)done();return;}
    var im=ims[i],k=ks[i++],t0=Date.now();
    (function wait(){if(off)return;if(!im.complete&&Date.now()-t0<6000){t=setTimeout(wait,80);return;}
      epPhoto(el,Object.assign({},o,{k:k}));if(each)each(k);t=setTimeout(go,i<ks.length?ms:0);})();
  })();
  return function(){off=true;clearTimeout(t);};
};
// finished houses that slide by, one after the other: epSlide(el, [model names], ms). Nothing moves (or is fetched)
// while the picture isn't on screen, with reduced motion, or when the phone saves data.
window.epSlide=function(el,ms_,every){
  var c=navigator.connection;if(still||(c&&c.saveData)||ms_.length<2)return;
  var i=0;setInterval(function(){
    if(document.hidden||!el.offsetWidth||el._sl)return;
    if(el.getBoundingClientRect){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;}
    var old=el.querySelector("img.epin");if(!old)return;
    var n=(i+1)%ms_.length,im=new Image(),u=src({m:ms_[n],f:2,k:6});el._sl=1;im.alt="";im.decoding="async";im.className="epin epin-r";
    im.onerror=function(){el._sl=0;i=n;};
    im.onload=function(){el.appendChild(im);void im.offsetWidth;
      requestAnimationFrame(function(){im.classList.add("epgo");im.classList.remove("epin-r");old.classList.add("epgo","epin-l");
        setTimeout(function(){old.remove();im.classList.remove("epgo");el._u=u;el._im=im;i=n;el._sl=0;},950);});};
    im.src=u;
  },every||4000);
};
})();

/* The strip that runs like on TV: who to call for building a house or an interior. epTicker(el) */
(function(){
"use strict";
var st=document.createElement("style");st.textContent=
  ".eptk{overflow:hidden;background:#17252b;color:#fff;font-family:'Anek Devanagari',Mukta,'Noto Sans Devanagari','Nirmala UI',system-ui,sans-serif;font-size:16px;font-weight:600;line-height:1.3;white-space:nowrap}"+
  ".eptk .run{display:inline-flex;animation:eptk 38s linear infinite;will-change:transform}.eptk:hover .run,.eptk:focus-within .run,.eptk.hold .run{animation-play-state:paused}"+
  ".eptk .one{display:inline-flex;align-items:center;gap:22px;padding:0 22px 0 0}"+
  ".eptk a{color:#ffc65c;font-weight:800;text-decoration:none;display:inline-flex;align-items:center;gap:6px;padding:7px 0 5px;font-variant-numeric:tabular-nums}.eptk svg{width:15px;height:15px;flex:none}"+
  ".eptk .one::after{content:'';width:7px;height:7px;border-radius:50%;background:#a63f27}"+
  "@keyframes eptk{to{transform:translateX(-50%)}}"+
  "@media(prefers-reduced-motion:reduce){.eptk{overflow-x:auto}.eptk .run{animation:none}.eptk .one+.one{display:none}}@media print{.eptk{display:none!important}}";
document.head.appendChild(st);
window.epTicker=function(el){
  var ph='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
  function one(hid){var t=hid?' tabindex="-1"':'';return '<span class="one"'+(hid?' aria-hidden="true"':'')+'><span>घर बनाउनु परे, इन्टेरियर गर्नु परे प्रेरकलाई सम्झनुहोस्</span><a href="tel:+9779801069733"'+t+'>'+ph+'9801069733</a><a href="tel:+9779855069733"'+t+'>'+ph+'9855069733</a></span>';}
  // twice the same, so that it runs on without a gap; two copies in each half for wide screens
  el.classList.add("eptk","no-tr");el.innerHTML='<div class="run">'+one()+one(1)+one(1)+one(1)+one(1)+one(1)+'</div>';
  el.addEventListener("touchstart",function(){el.classList.add("hold");clearTimeout(el._t);el._t=setTimeout(function(){el.classList.remove("hold");},2500);},{passive:true});
};
var a=document.querySelectorAll("[data-ticker]");for(var i=0;i<a.length;i++)epTicker(a[i]);
})();
