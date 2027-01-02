/* The house that can be turned with a finger. gharView(el) gives {show(o,view), stop()}.
   o: {m: model, f: storeys}; view: x outside, 0 1 2 one storey without its roof, c b s w one part in colour, the rest see-through.
   The houses are our own drawings (ghar-3d/<model>-<storeys>.bin, made from the same models as the pictures). Nothing here is needed for the estimate. */
(function(){
"use strict";
var FL=[1,1.5,2,2.5,3],still=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,lib=null;
var ON={c:"#d8432a",b:"#1f6fd0",s:"#e6a21e",w:"#b5573a"};
function floors(f){f=parseFloat(f)||1;return FL.reduce(function(a,b){return Math.abs(b-f)<Math.abs(a-f)?b:a;});}
function engine(){return lib=lib||new Promise(function(ok,no){if(window.THREE)return ok();var s=document.createElement("script");s.src="vendor/three-0.128.min.js";s.onload=ok;s.onerror=function(){lib=null;no();};document.head.appendChild(s);});}
window.gharCan3d=(function(){try{var c=document.createElement("canvas");return !!(window.WebGLRenderingContext&&(c.getContext("webgl2")||c.getContext("webgl")));}catch(e){return false;}})();

// brick, stone, wood and tile are drawn by the graphics chip itself, so there are no picture files to load
var PAT={
  b:"vec2 q=uv/vec2(.24,.08);float r=floor(q.y);q.x+=.5*mod(r,2.);vec2 c=floor(q),d=abs(fract(q)-.5);float j=max(smoothstep(.46,.48,d.x),smoothstep(.38,.44,d.y));k=mix(.82+.32*h(c),.62,j);u=fwidth(q.x)+fwidth(q.y);",
  t:"vec2 q=uv/vec2(.24,.26);float r=floor(q.y);q.x+=.5*mod(r,2.);vec2 c=floor(q);k=(.8+.3*h(c))*(.72+.4*fract(q.y));u=fwidth(q.x)+fwidth(q.y);",
  s:"vec2 q=uv/vec2(.6,.6);vec2 c=floor(q),d=abs(fract(q)-.5);float j=max(smoothstep(.485,.492,d.x),smoothstep(.485,.492,d.y));k=mix(.86+.16*h(c)+.16*(h(floor(uv*14.))-.5),1.35,j);u=fwidth(q.x)+fwidth(q.y);",
  r:"vec2 q=uv/vec2(.42,.13);float r=floor(q.y);q.x=q.x*(.8+.5*h(vec2(r,3.)))+h(vec2(r,7.))*5.;vec2 c=floor(q),d=abs(fract(q)-.5);float j=max(smoothstep(.45,.49,d.x),smoothstep(.40,.47,d.y));k=mix(.62+.62*h(c),.34,j);u=fwidth(q.x)+fwidth(q.y);",
  c:"float q=uv.x/.085;k=.86+.2*sin(q*6.2832)-.25*smoothstep(.47,.5,abs(fract(uv.x/.85)-.5));u=fwidth(q)*1.6;",
  w:"vec2 q=vec2(uv.x/.13,uv.y/2.4);float r=floor(q.x);float g=h(vec2(r,floor(uv.y/2.4+r*.37)));k=.8+.34*g+.05*sin(uv.x*160.+sin(uv.y*3.+r)*2.);k*=1.-.45*smoothstep(.46,.49,abs(fract(q.x)-.5));u=fwidth(q.x);"};
function material(col,pat,o){
  var m=new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(col).convertSRGBToLinear(),roughness:.86,metalness:0,flatShading:true,side:THREE.DoubleSide,clipShadows:true},o||{}));
  if(pat)m.onBeforeCompile=function(s){
    s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vW;").replace("#include <begin_vertex>","#include <begin_vertex>\nvW=position;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 vW;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}")
      .replace("#include <color_fragment>","#include <color_fragment>\n{vec3 n=abs(normalize(cross(dFdx(vW),dFdy(vW))));vec2 uv=n.y>.6?vW.xz:(n.x>.6?vW.zy:vW.xy);"+(/[tc]/.test(pat)?"if(n.y>.3)uv=n.x>n.z+.02?vW.zx:vW.xz;":"")+"float k=1.,u=0.;"+PAT[pat]+"diffuseColor.rgb*=mix(k,1.,smoothstep(.6,1.6,u));}");};
  m.customProgramCacheKey=function(){return "p"+pat;};
  return m;
}
window.gharView=function(el){
  var R,scene,cam,sun,hemi,gnd,mood="",paint="",P={},house=null,key="",want=0,view="x",th=0,ph=1.2,dist=20,far=20,mid,raf=0,spin=0,last=0,z=[],msg,cache={};
  el.style.touchAction="none";
  msg=document.createElement("div");msg.className="v3m";el.appendChild(msg);
  function say(t){msg.textContent=t;msg.hidden=!t;}
  function init(){
    R=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"low-power"});R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
    var c=R.domElement;c.setAttribute("role","img");c.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab";el.insertBefore(c,msg);
    scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(32,1,.5,300);
    hemi=new THREE.HemisphereLight(0xdfe9f7,0x8d7c68,.62);scene.add(hemi);sun=new THREE.DirectionalLight(0xffe2ba,.78);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun);scene.add(sun.target);
    var g=gnd=new THREE.Mesh(new THREE.CircleGeometry(60,40),new THREE.MeshStandardMaterial({color:new THREE.Color("#a3a88f").convertSRGBToLinear(),roughness:1}));g.rotation.x=-Math.PI/2;g.position.y=-.03;g.receiveShadow=true;scene.add(g);
    c.addEventListener("webglcontextlost",function(e){e.preventDefault();say("3D रोकियो। फोटो थिचेर फेरि खोल्नुस्।");});
    hands(c);if(window.ResizeObserver)new ResizeObserver(size).observe(el);else addEventListener("resize",size);
  }
  function size(){if(!R)return;var w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();fit();draw();}
  function fit(){if(!mid)return;var v=cam.fov*Math.PI/360,a=Math.min(v,Math.atan(Math.tan(v)*cam.aspect));var was=far;far=house.r/Math.sin(a)*.93;dist=dist/was*far;}
  function draw(){if(!raf)raf=requestAnimationFrame(frame);}
  function frame(t){raf=0;if(!R||!house||!el.offsetWidth)return;
    if(spin>0){var d=Math.min(60,t-(last||t));last=t;th+=d*.00042;spin-=d;if(spin>0)raf=requestAnimationFrame(frame);}else last=0;
    var y=mid.y-(/[012]/.test(view)&&z.length>1?(z.length-1-(+view))*1.1:0),s=Math.sin(ph)*dist;
    cam.position.set(mid.x+Math.sin(th)*s,Math.max(.6,y+Math.cos(ph)*dist),mid.z+Math.cos(th)*s);cam.lookAt(mid.x,y,mid.z);R.render(scene,cam);}
  function hands(c){
    var P={},gap=0;
    c.addEventListener("pointerdown",function(e){P[e.pointerId]=[e.clientX,e.clientY];gap=0;spin=0;c.setPointerCapture&&c.setPointerCapture(e.pointerId);c.style.cursor="grabbing";});
    c.addEventListener("pointermove",function(e){var p=P[e.pointerId];if(!p)return;var k=Object.keys(P),w=el.clientWidth;
      if(k.length===1){th-=(e.clientX-p[0])/w*4.2;ph=Math.max(.25,Math.min(1.53,ph-(e.clientY-p[1])/w*2.6));}
      P[e.pointerId]=[e.clientX,e.clientY];
      if(k.length===2){var a=P[k[0]],b=P[k[1]],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(gap/g);gap=g;}
      draw();});
    ["pointerup","pointercancel"].forEach(function(n){c.addEventListener(n,function(e){delete P[e.pointerId];gap=0;c.style.cursor="grab";});});
    c.addEventListener("wheel",function(e){if(!e.ctrlKey&&Math.abs(e.deltaY)<1)return;e.preventDefault();spin=0;zoom(Math.exp(e.deltaY*.0011));draw();},{passive:false});
  }
  function zoom(k){dist=Math.max(far*.35,Math.min(far*1.5,dist*k));}
  function build(buf){
    var n=new DataView(buf).getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),nv=0,o=4+n;H.g.forEach(function(g){nv+=g[3];});
    var pos=new Int16Array(buf,o,nv*3),io=o+nv*6,a=0,g=new THREE.Group(),lo=new THREE.Vector3(1e9,1e9,1e9),hi=new THREE.Vector3(-1e9,-1e9,-1e9);
    H.g.forEach(function(h){
      var v=new Float32Array(h[3]*3);for(var i=0;i<h[3];i++){v[i*3]=pos[a++]/100;v[i*3+2]=-pos[a++]/100;v[i*3+1]=pos[a++]/100;}
      var ix=new Uint16Array(buf.slice(io,io+h[4]*2));io+=h[4]*2;
      var b=new THREE.BufferGeometry();b.setAttribute("position",new THREE.BufferAttribute(v,3));b.setIndex(new THREE.BufferAttribute(ix,1));b.computeBoundingBox();b.computeBoundingSphere();lo.min(b.boundingBox.min);hi.max(b.boundingBox.max);
      var c=H.c[h[1]],glass=h[0]==="g",mt=glass?new THREE.MeshStandardMaterial({color:0xa9c6d2,transparent:true,opacity:.34,roughness:.08,metalness:.1,depthWrite:false,side:THREE.DoubleSide,flatShading:true}):material(c[0],c[1],/steel|black|cgi/.test(h[1])?{metalness:.35,roughness:.45}:0);
      var m=new THREE.Mesh(b,mt);m.castShadow=!glass;m.receiveShadow=true;m.userData={p:h[0],lv:h[2],mt:mt,n:h[1],t:h[5]||"",glow:/lamp|glow/.test(h[1]),wall:h[0]==="w"&&!c[1]&&/^(creamt|white|whitet|peach|ochre|sky|mint|greyt|grwhite|maroon|terr|terra)$/.test(h[1])?c[0]:""};if(m.userData.glow){mt.emissive=new THREE.Color("#ffce86");mt.emissiveIntensity=.7;}g.add(m);
    });
    g.rails=H.r||[];kinds(g);g.lo=lo;g.hi=hi;g.z=H.z.map(function(q){return q/100;});g.mid=lo.clone().add(hi).multiplyScalar(.5);g.r=hi.clone().sub(lo).length()/2;return g;
  }
  /* parts that can be changed: u.t is r (railing), v (frame of a window or door) or d (door leaf); u.e is the cladding on the
     front, and where a house has none, the walls of its ground floor; u.o is a sloping roof. A flat roof has nothing to change. */
  var CLAD=/^(brick|buff|dachi|brickr|brickt|stone|slate|fstone|gstone|pstone|trav)$/,MT={};
  function kinds(g){var has={w:0,r:g.rails.length,v:0,e:0,o:0},c=g.children;
    c.forEach(function(m){var u=m.userData;u.e=/[wc]/.test(u.p)&&CLAD.test(u.n);if(u.e)has.e++;if(u.t==="v")has.v++;if(u.wall)has.w++;u.o=u.p==="f"&&/^(tile|roof|cgi)$/.test(u.n);if(u.o)has.o++;});
    if(!has.e)c.forEach(function(m){var u=m.userData;if(u.p==="w"&&!u.lv&&(u.wall||/^(grey|greyt|char)$/.test(u.n))){u.e=true;has.e++;}});
    g.has=has;}
  function stuff(k){ // one material for each choice
    if(MT[k])return MT[k];var M={smooth:{metalness:.5,roughness:.35}};
    return MT[k]=k==="vw"?material("#f4f4f0","",{roughness:.5}):k==="va"?material("#23282b","",{metalness:.35,roughness:.45}):k==="vk"?material("#85522d","w"):
      k==="eb"?material("#9c5540","b"):k==="ep"?material("#9b9a94","r"):k==="en"?material("#efe5d2",""):
      k==="ot"?material("#a65236","t"):k==="od"?material("#474c50","t"):k==="oc"?material("#3a76a8","c",{metalness:.3,roughness:.5}):k==="og"?material("#41785a","c",{metalness:.3,roughness:.5}):
      k==="rs"?material("#b9c0c4","",M.smooth):k==="ri"?material("#1b1f22","",{metalness:.35,roughness:.5}):
      new THREE.MeshStandardMaterial({color:0xc4e6ee,transparent:true,opacity:.42,roughness:.12,metalness:0,depthWrite:false,side:THREE.DoubleSide,flatShading:true});}
  function dress(u){ // what a mesh is made of now
    if(u.x)return u.mt;if((u.t==="v"||u.t==="d")&&P.v)return stuff("v"+P.v);if(u.e&&P.e)return stuff("e"+P.e);if(u.o&&P.o)return stuff("o"+P.o);return u.mt;}
  // another railing along the lines of the first one: posts, bars and glass are plain boxes
  function railing(g,kind){
    (g.extra||[]).forEach(function(m){g.remove(m);m.geometry.dispose();});g.extra=[];if(!kind)return;
    var B={};
    function put(k,lv,a,dx,dy,len,w,z0,z1){ // a box that begins at a and runs len along (dx,dy), w to each side
      var v=B[k+lv]=B[k+lv]||{k:k,lv:lv,v:[]},nx=-dy*w,ny=dx*w,q=[[a[0]+nx,a[1]+ny],[a[0]-nx,a[1]-ny],[a[0]+dx*len-nx,a[1]+dy*len-ny],[a[0]+dx*len+nx,a[1]+dy*len+ny]];
      function f(p,zp,r,zr,s,zs,t,zt){[[p,zp],[r,zr],[s,zs],[p,zp],[s,zs],[t,zt]].forEach(function(c){v.v.push(c[0][0],c[1],-c[0][1]);});}
      for(var i=0;i<4;i++){var j=(i+1)%4;f(q[i],z0,q[j],z0,q[j],z1,q[i],z1);}f(q[0],z1,q[1],z1,q[2],z1,q[3],z1);}
    g.rails.forEach(function(L){
      var z=L[0]/100,h=L[1]/100,lv=L[2],pts=[],run=0,i,post=kind==="g"?1.5:kind==="s"?1.25:1.6,bar=.115,np=0,nb=.06,mt=kind==="s"?"rs":"ri";
      for(i=3;i<L.length;i+=2)pts.push([L[i]/100,L[i+1]/100]);
      for(i=1;i<pts.length;i++){
        var a=pts[i-1],b=pts[i],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<.02)continue;var dx=(b[0]-a[0])/len,dy=(b[1]-a[1])/len,o=.01;
        function at(t){return[a[0]+dx*t,a[1]+dy*t];}
        var s0=at(-o),ll=len+2*o;
        if(kind==="s"){put("rs",lv,s0,dx,dy,ll,.028,z+h-.05,z+h);var n=Math.max(1,Math.round(h/.2)-1);for(var j=1;j<=n;j++){var y=z+(h-.05)*j/(n+1);put("rs",lv,s0,dx,dy,ll,.012,y-.012,y+.012);}}
        else if(kind==="g"){put("rg",lv,s0,dx,dy,ll,.006,z+.05,z+h-.03);put("rs",lv,s0,dx,dy,ll,.022,z+h-.035,z+h);}
        else{put("ri",lv,s0,dx,dy,ll,.026,z+h-.045,z+h);put("ri",lv,s0,dx,dy,ll,.016,z+.06,z+.085);if(h>.6)put("ri",lv,s0,dx,dy,ll,.012,z+h-.2,z+h-.18);for(;nb<run+len;nb+=bar)put("ri",lv,at(nb-run-.008),dx,dy,.016,.008,z+.07,z+h-.03);}
        // posts: at every corner and at even steps between
        var corner=i===1||Math.abs(dx*(a[0]-pts[i-2][0])+dy*(a[1]-pts[i-2][1]))<.9*Math.hypot(a[0]-pts[i-2][0],a[1]-pts[i-2][1]);
        if(corner){put(kind==="g"?"rs":mt,lv,at(-.02),dx,dy,.04,.02,z,z+(kind==="g"?.16:h));np=run+post;}
        for(;np<run+len-.3;np+=post)put(kind==="g"?"rs":mt,lv,at(np-run-.02),dx,dy,.04,.02,z,z+(kind==="g"?.16:h-.02));
        if(i===pts.length-1)put(kind==="g"?"rs":mt,lv,at(len-.02),dx,dy,.04,.02,z,z+(kind==="g"?.16:h));
        run+=len;}
    });
    Object.keys(B).forEach(function(k){var b=B[k],q=new THREE.BufferGeometry(),mt=stuff(b.k);q.setAttribute("position",new THREE.BufferAttribute(new Float32Array(b.v),3));q.computeBoundingSphere();
      var m=new THREE.Mesh(q,mt);m.receiveShadow=true;m.userData={p:b.k==="rg"?"g":"f",lv:b.lv,mt:mt,n:"",t:"r",x:1};g.add(m);g.extra.push(m);});
  }
  var ghost,solid={};
  // the light of the day: sky, sun, and how much of it comes from the house itself
  var MOOD={"":{h:[0xdfe9f7,0x8d7c68,.62],s:[0xffe2ba,.78],p:[-13,15,10],l:.7,g:0,a:.34,b:""},
    d:{h:[0xeaf3ff,0xa39a86,.74],s:[0xfffaf0,.95],p:[-10,20,12],l:.15,g:0,a:.34,b:"linear-gradient(#6fa9dd,#d6e8f4 72%)"},
    e:{h:[0xc9c4e0,0x8a6a52,.5],s:[0xffa867,.85],p:[-18,8,9],l:1,g:.35,a:.5,b:"linear-gradient(#5f86b8,#f0c49a 62%,#f3a45c)"},
    n:{h:[0x8fa6dd,0x2c2a33,.2],s:[0xa9c0ff,.2],p:[-9,16,9],l:1.3,g:.95,a:.72,b:"linear-gradient(#0a1128,#24304f 75%)"}};
  function lights(){
    if(!R)return;var M=MOOD[mood]||MOOD[""],lin=function(c,x){c.setHex(x);return c;};
    lin(hemi.color,M.h[0]);lin(hemi.groundColor,M.h[1]);hemi.intensity=M.h[2];lin(sun.color,M.s[0]);sun.intensity=M.s[1];el.style.background=M.b;
    if(house)house.children.forEach(function(m){var u=m.userData,t=u.mt;
      if(u.glow)t.emissiveIntensity=M.l;
      else if(u.p==="g"&&u.t!=="r"){t.emissive.set("#ffc27a");t.emissiveIntensity=M.g;t.opacity=M.a;}
      if(u.wall){t.color.set(paint||u.wall);t.color.convertSRGBToLinear();}});
  }
  function look(){
    if(house.rk!==(P.r||"")){house.rk=P.r||"";railing(house,house.rk);}
    if(P.e==="n"){var pn=stuff("en");pn.color.set(paint||"#efe5d2");pn.color.convertSRGBToLinear();}
    var room=/[012]/.test(view),i=+view,part=ON[view];
    ghost=ghost||new THREE.MeshBasicMaterial({color:0x5c7480,transparent:true,opacity:.065,depthWrite:false,side:THREE.DoubleSide});
    if(part&&!solid[view])solid[view]=material(part,"");
    R.clippingPlanes=room&&i<z.length?[new THREE.Plane(new THREE.Vector3(0,-1,0),z[i]-.13)]:[];
    house.children.forEach(function(m){var u=m.userData;m.visible=!(u.t==="r"&&P.r&&!u.x);m.material=dress(u);m.castShadow=u.p!=="g";
      if(room){m.visible=m.visible&&u.lv<=i&&!(u.p==="b"&&u.lv>=i)&&!(u.p==="s"&&u.lv>i);}
      else if(part){var on=u.p===view;m.material=on?solid[view]:ghost;m.castShadow=on;m.renderOrder=on?0:1;}
    });
    var c=house.mid,s=house.r*1.25,sp=(MOOD[mood]||MOOD[""]).p;sun.position.set(c.x+sp[0],c.y+sp[1],c.z+sp[2]);sun.target.position.copy(c);Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:60});sun.shadow.camera.updateProjectionMatrix();R.shadowMap.needsUpdate=true;
  }
  function put(g,fresh_,o){
    if(house)scene.remove(house);house=g;scene.add(g);z=g.z;mid=g.mid.clone();
    if(fresh_){th=o.m==="prerak"?-.5:.5;ph=1.32;far=dist=20;}
    look();lights();size();if(fresh_&&!still){spin=9000;last=0;}draw();
  }
  function show(o,v){
    var n=++want,k=o.m+"-"+floors(o.f),first=!house,nv=v!==view;view=v;
    if(key===k&&house){if(nv){spin=0;ph=/[012]/.test(v)?.72:1.25;look();}draw();return Promise.resolve(true);}
    if(first)say("3D खुल्दैछ…");
    return engine().then(function(){if(!R)init();return cache[k]||fetch("ghar-3d/"+k+".bin").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer();}).then(build).then(function(g){return cache[k]=g;});})
      .then(function(g){if(n!==want)return true;key=k;put(g,first,o);if(/[012]/.test(v)){ph=.72;spin=0;}say("");R.domElement.setAttribute("aria-label","घरको 3D, तानेर घुमाउन मिल्छ");draw();return true;})
      .catch(function(){if(n===want)say("3D खुलेन। इन्टरनेट हेरेर फेरि थिच्नुस्, वा फोटो हेर्नुस्।");return false;});
  }
  return {show:show,look:function(l,c,p){mood=l||"";if(c!==undefined)paint=c;if(p)P=p;if(house){look();lights();draw();}},has:function(){return house?house.has:null;},stop:function(){want++;spin=0;if(raf)cancelAnimationFrame(raf);raf=0;},_:function(){return{th:th,ph:ph,dist:dist,house:house,R:R};}};
};
})();
