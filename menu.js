/* EstimatePro - the small 3D pictures of the menu and the home page tiles.
   epIcon(key)  one picture, drawn from simple blocks in one light and one small set of colours
   epNav(...)   opening and closing the menu groups
   Nothing here calculates or saves an estimate. If this file is missing the app shows its plain icons. */
(function(){
"use strict";
var B="#c4583a",O="#e6a56c",G="#eaa93a",C="#cdd2d6",N="#3a66ae",D="#2c3a55",W="#f5f3ec",E="#8d5f41",V="#6a9f63",S="#a9d3e6",T="#bd8250",Y="#93a1b3";

function shade(c,k){var n=parseInt(c.slice(1),16);return"#"+[n>>16,n>>8&255,n&255].map(function(v){return("0"+Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16)).slice(-2);}).join("");}
// a 10 x 10 floor seen from one corner; z goes up
function P(p){return(24+(p[0]-p[1])*1.92).toFixed(1)+","+(26+(p[0]+p[1]-10)*1.02-p[2]*2.1).toFixed(1);}
function pg(a,f){return'<polygon points="'+a.map(P).join(" ")+'" fill="'+f+'"/>';}
function ln(a,c,w){return'<polyline points="'+a.map(P).join(" ")+'" fill="none" stroke="'+c+'" stroke-width="'+(w||1)+'" stroke-linecap="round" stroke-linejoin="round"/>';}
function bx(x,y,z,w,d,h,c){var X=x+w,Q=y+d,Z=z+h;
  return pg([[x,Q,z],[X,Q,z],[X,Q,Z],[x,Q,Z]],c)+pg([[X,Q,z],[X,y,z],[X,y,Z],[X,Q,Z]],shade(c,-.3))+pg([[x,y,Z],[X,y,Z],[X,Q,Z],[x,Q,Z]],shade(c,.36));}
function at(x,y,z){return P([x,y,z]).split(",").map(Number);}
function cy(x,y,z,r,h,c,t){var a=at(x,y,z),b=at(x,y,z+h),rx=r*2.7,ry=r*1.44;
  return'<path d="M'+(a[0]-rx)+" "+a[1]+"V"+b[1]+"H"+(a[0]+rx)+"V"+a[1]+"A"+rx+" "+ry+" 0 0 1 "+(a[0]-rx)+" "+a[1]+'" fill="'+c+'"/><path d="M'+a[0]+" "+(a[1]+ry)+"V"+b[1]+"H"+(a[0]+rx)+"V"+a[1]+"A"+rx+" "+ry+" 0 0 1 "+a[0]+" "+(a[1]+ry)+'" fill="'+shade(c,-.2)+'"/><ellipse cx="'+b[0]+'" cy="'+b[1]+'" rx="'+rx+'" ry="'+ry+'" fill="'+(t||shade(c,.34))+'"/>';}
function dot(x,y,z,r,c){var a=at(x,y,z);return'<circle cx="'+a[0]+'" cy="'+a[1]+'" r="'+r+'" fill="'+c+'"/><circle cx="'+(a[0]-r*.32)+'" cy="'+(a[1]-r*.34)+'" r="'+r*.34+'" fill="#fff" opacity=".45"/>';}
function drop(x,y,z,s,c){var a=at(x,y,z);return'<path transform="translate('+a+") scale("+s+')" d="M0-7C3-3 4.4-.8 4.4 1.6A4.4 4.4 0 0 1-4.4 1.6C-4.4-.8-3-3 0-7Z" fill="'+c+'"/><circle cx="'+(a[0]-1.4*s)+'" cy="'+(a[1]+1.6*s)+'" r="'+1.1*s+'" fill="#fff" opacity=".6"/>';}
function person(x,y,c){return cy(x,y,0,1.35,4,c)+dot(x,y,5.6,3.5,"#e9b48c");}
// left wall (faces left-front) and right wall helpers
function lw(y,x1,x2,z1,z2,f){return pg([[x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2]],f);}
function rw(x,y1,y2,z1,z2,f){return pg([[x,y1,z1],[x,y2,z1],[x,y2,z2],[x,y1,z2]],f);}
function grid(x,y,z,w,d,nx,ny,c,k){var s="",i;for(i=1;i<nx;i++)s+=ln([[x+w*i/nx,y,z],[x+w*i/nx,y+d,z]],c,k);for(i=1;i<ny;i++)s+=ln([[x,y+d*i/ny,z],[x+w,y+d*i/ny,z]],c,k);return s;}
function bricks(x,y,z,w,h,rows){var s="",i,k,r=h/rows;for(i=1;i<rows;i++)s+=ln([[x,y,z+r*i],[x+w,y,z+r*i]],"#e9b9a5",.6);for(i=0;i<rows;i++)for(k=(i%2?1:2);k<w;k+=2)s+=ln([[x+k,y,z+r*i],[x+k,y,z+r*i+r]],"#e9b9a5",.6);return s;}

/* Each picture is a list of parts. A plain string stands still. K("dr",.3,…) is a part that arrives .3 s
   after the picture starts to play: the work is seen being done, and the finished work is what stays. */
function K(how,at,s){return'<g class="k '+how+'" style="--d:'+at+'s">'+s+"</g>";}
function seq(n,at,step,how,f){var s="",i;for(i=0;i<n;i++)s+=K(how,(at+i*step).toFixed(2),f(i));return s;}
// flat work on a face: inside, u runs along the face and v goes up
function fy(y,s){return'<g transform="matrix(1.92 1.02 0 -2.1 '+(24-y*1.92)+" "+(15.8+y*1.02)+')">'+s+"</g>";}
function fz(z,s){return'<g transform="matrix(1.92 1.02 -1.92 1.02 24 '+(15.8-z*2.1)+')">'+s+"</g>";}
function rc(u,v,w,h,c){return'<rect x="'+u+'" y="'+v+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';}
function dl(a,c,w){return ln(a,c,w).replace("<polyline",'<polyline pathLength="1"');}
function sun(x,y,z,r){var a=at(x,y,z),s="",i,t;for(i=0;i<8;i++){t=i*Math.PI/4;s+='<path d="M'+(a[0]+(r+1.6)*Math.cos(t)).toFixed(1)+" "+(a[1]+(r+1.6)*Math.sin(t)).toFixed(1)+"L"+(a[0]+(r+3.6)*Math.cos(t)).toFixed(1)+" "+(a[1]+(r+3.6)*Math.sin(t)).toFixed(1)+'" stroke="'+G+'" stroke-width="1.6" stroke-linecap="round"/>';}
  return K("sp",0,s)+dot(x,y,z,r,G);}
// a door leaf hung on its right side; w along the wall, h up
function leaf(x,y,z,s){return'<g transform="translate('+at(x,y,z)+')"><g class="k dg" style="--d:.35s">'+s+"</g></g>";}
function lr(u,v,w,h,c){return'<rect x="'+u+'" y="'+(-(v+h)*2.1).toFixed(2)+'" width="'+w+'" height="'+(h*2.1).toFixed(2)+'" fill="'+c+'"/>';}
var WB="#4f9fd0";

var I={
home:function(){return bx(.4,.4,0,9.2,9.2,.6,V)+K("up",.1,bx(2,1.6,.6,6.4,5.6,2.6,T))+K("pp",.55,lw(7.2,2.6,5.4,.6,2.8,S)+ln([[4,7.2,.7],[4,7.2,2.8]],D,.7))+K("pp",.65,lw(7.2,6,7.6,.6,2.8,D))+K("pp",.75,rw(8.4,2.8,5.8,1.3,2.7,S))+
  K("dr",.95,bx(1.2,1.2,3.2,8,7.4,2.7,W))+K("pp",1.45,lw(8.6,3,7.8,3.7,5.3,S)+ln([[5.4,8.6,3.8],[5.4,8.6,5.3]],D,.7))+K("pp",1.55,rw(9.2,3,6.8,3.8,5.3,S))+K("dr",1.75,bx(.9,.9,5.9,8.6,8,.45,D));},
ghar:function(){return bx(.2,.2,0,9.6,9.6,.5,V)+K("up",.1,bx(1,1,.5,5.6,6,3.2,W))+K("pp",.5,lw(7,2.9,4.7,.5,2.7,T))+K("pp",.6,rw(6.6,2.6,5.2,1.6,3,S))+K("dr",.8,bx(.6,.6,3.7,6.4,6.8,.6,B))+seq(4,1.1,.28,"dr",function(i){return cy(7.9,7.9,.5+i*1.1,1.7,.95,G);});},
projects:function(){return bx(.6,1.6,0,8.8,7,1.4,N)+bx(.6,.7,0,3.6,.9,1.4,N)+K("dr",.2,bx(1.2,2.1,1.4,7.6,6,.4,W))+K("dr",.5,bx(1.2,2.1,1.8,7.6,6,.4,W))+K("dr",.85,bx(.6,1.6,2.2,8.8,7,1.2,G)+bx(.6,.7,2.2,3.6,.9,1.2,G)+lw(8.6,3.4,6.6,2.5,3.1,W));},
clients:function(){return K("dr",.1,person(7.6,2.4,N))+K("dr",.4,person(2.4,6,G))+K("dr",.7,person(6.6,7.2,B));},
templates:function(){return K("dr",.1,bx(.4,.4,0,9.2,3.6,1.3,N))+K("dr",.45,bx(.4,4.6,0,4.4,5,2.9,G))+K("dr",.8,bx(5.4,4.6,0,4.2,5,1.3,C));},
boqtpl:function(){return bx(1.4,.3,0,7.2,9.4,1.1,N)+bx(2,.9,1.1,6,8.2,.5,W)+[2.4,3.8,5.2,6.6,8].map(function(y,i){return K("lk",.2+i*.28,dl([[2.9,y,1.6],[i==4?5.4:7.1,y,1.6]],i?Y:B,1.4));}).join("")+bx(3.4,0,1.6,3.2,1.3,.9,G);},
drawing:function(){return bx(.3,.3,0,9.4,9.4,.6,N)+K("lk",.1,dl([[2,8,.6],[8,8,.6],[8,2,.6],[2,2,.6],[2,8,.6]],"#fff",1.2).replace("polyline",'polyline'))+K("lk",1.3,dl([[5.4,2,.6],[5.4,5,.6],[8,5,.6]],"#fff",1))+K("lk",1.6,dl([[2,5.6,.6],[4,5.6,.6]],"#fff",1))+
  '<g class="k pc"><g transform="translate(25 25) rotate(38)"><path d="M-2.6-19h5.2v15L0 1l-2.6-5Z" fill="'+G+'"/><path d="M0-19h2.6v15L0 1Z" fill="'+shade(G,-.2)+'"/><path d="M-2.6-4h5.2L0 1Z" fill="#f3dcc0"/><path d="M-.9-.8H.9L0 1Z" fill="'+D+'"/><rect x="-2.6" y="-21.5" width="5.2" height="3" rx="1" fill="'+B+'"/></g></g>';},
rates:function(){return seq(4,.1,.32,"dr",function(i){return cy(7,3.2,i*1.2,2,1,G);})+seq(3,.25,.32,"dr",function(i){return cy(2.8,5.6,i*1.2,2,1,G);})+seq(2,.5,.4,"dr",function(i){return cy(6.6,8,i*1.2,2,1,"#c9d0d8");});},
calc:function(){var s="",i,k;for(i=0;i<3;i++)for(k=0;k<3;k++)s+=K("pr",[.5,1.7,.9,2,.2,1.2,1.4,.7,2.1][i*3+k],bx(2.3+i*2,4+k*1.8,1.5,1.4,1.2,.8,i==2&&k==2?B:i==2?G:W));return bx(1.4,.3,0,7.2,9.4,1.5,D)+pg([[2.2,1.1,1.5],[7.8,1.1,1.5],[7.8,3,1.5],[2.2,3,1.5]],S)+K("lk",.3,dl([[3,2.1,1.5],[7,2.1,1.5]],D,1.5))+s;},
rcc:function(){var c=[[1,1],[7.7,1],[1,7.7],[7.7,7.7]];return bx(.2,.2,-.5,9.6,9.6,.5,E)+c.map(function(p,i){return K("up",i*.12,bx(p[0],p[1],0,1.4,1.4,3.9,C));}).join("")+
  seq(5,.75,.24,"pour",function(i){return bx(.2+i*1.92,.2,3.9,1.94,9.6,1.5,C);})+c.map(function(p,i){return K("up",2+i*.06,ln([[p[0]+.4,p[1]+.7,5.4],[p[0]+.4,p[1]+.7,7]],D,.8)+ln([[p[0]+1,p[1]+.7,5.4],[p[0]+1,p[1]+.7,7]],D,.8));}).join("");},
pcc:function(){return bx(.2,.2,0,9.6,9.6,1.6,E)+pg([[1,1,1.6],[9,1,1.6],[9,9,1.6],[1,9,1.6]],"#5f3d28")+seq(4,.15,.3,"pour",function(i){return bx(1,1+i*2,1.6,8,2.02,1.3,C);})+
  [[3,2.6,1.1],[6.6,3.4,.9],[4.6,5.2,1],[7.6,6.4,1.1],[2.6,7,.9],[5.6,7.8,1]].map(function(p,i){return K("dr",1.35+i*.1,dot(p[0],p[1],3,p[2],Y));}).join("");},
brick:function(){var a=[[.4,2.4,0],[5.2,2.4,0],[.4,5.4,0],[5.2,5.4,0],[2.8,2.9,1.8],[2.8,5.3,1.8],[2.8,4,3.6]];return a.map(function(p,i){return K("dr",i*.27,bx(p[0],p[1],p[2],4.5,2.3,1.6,i%2?shade(B,.1):B)+(i<6?"":""));}).join("");},
earth:function(){return bx(.3,.3,0,9.4,9.4,2.4,E)+pg([[.3,.3,2.4],[9.7,.3,2.4],[9.7,9.7,2.4],[.3,9.7,2.4]],V)+K("pp",.35,pg([[1.2,3.6,2.4],[5.8,3.6,2.4],[5.8,8.6,2.4],[1.2,8.6,2.4]],"#4d3122")+pg([[1.2,3.6,2.4],[5.8,3.6,2.4],[5.8,4.9,1.1],[1.2,4.9,1.1]],"#6d4730"))+
  K("up",.8,(function(){var a=at(7.8,3,2.4);return'<path d="M'+(a[0]-6.5)+" "+(a[1]+1)+"Q"+(a[0]-3)+" "+(a[1]-7)+" "+a[0]+" "+(a[1]-7.4)+"T"+(a[0]+6.5)+" "+(a[1]+1)+"Q"+a[0]+" "+(a[1]+4.4)+" "+(a[0]-6.5)+" "+(a[1]+1)+'Z" fill="#7a5036"/><path d="M'+a[0]+" "+(a[1]-7.4)+"Q"+(a[0]+3.5)+" "+(a[1]-7)+" "+(a[0]+6.5)+" "+(a[1]+1)+"Q"+(a[0]+3)+" "+(a[1]+3)+" "+a[0]+" "+(a[1]+2.8)+'Z" fill="#5f3d28"/>';})())+
  '<g class="k dig"><g transform="translate(19 24) rotate(20)"><rect x="-1" y="-20" width="2" height="15" rx="1" fill="'+T+'"/><rect x="-3" y="-21.5" width="6" height="2.4" rx="1.2" fill="'+T+'"/><path d="M-3.6-6.4h7.2V-1Q0 4.4 0 4.4T-3.6-1Z" fill="'+Y+'"/><path d="M0-6.4h3.6V-1Q0 4.4 0 4.4Z" fill="'+shade(Y,-.2)+'"/></g></g>';},
rebar:function(){return seq(4,.1,.18,"ax",function(i){return bx(.2,1+i*2.1,0,9.6,1.3,1.1,"#76859a");})+seq(4,.9,.18,"ay",function(i){return bx(1+i*2.1,.2,1.1,1.3,9.6,1.1,"#8e9db1");})+[[1,1],[3,3],[1,3],[3,1]].map(function(p,i){return K("pp",1.75+i*.1,dot(1.65+p[0]*2.1,1.65+p[1]*2.1,2.3,1,G));}).join("");},
formwork:function(){return K("ay",.05,bx(.6,.6,0,8.8,.7,4.4,T))+K("ax",.25,bx(.6,1.3,0,.7,8.1,4.4,T))+K("up",1.2,bx(1.3,1.3,0,7.4,7.4,3.7,C))+K("dr",.5,bx(8.7,1.3,0,.7,8.1,4.4,T))+K("dr",.75,bx(.6,8.7,0,8.1,.7,4.4,T)+ln([[.6,9.4,1.5],[8.7,9.4,1.5]],shade(T,-.35),.7)+ln([[.6,9.4,3],[8.7,9.4,3]],shade(T,-.35),.7)+bx(2.2,9.4,0,.7,.4,4,shade(T,-.15))+bx(6.2,9.4,0,.7,.4,4,shade(T,-.15)));},
dpc:function(){return bx(.6,2,0,8.8,6,1.8,C)+seq(4,.15,.22,"pour",function(i){return bx(1+i*2,2.4,1.8,2.02,5.2,.8,D);})+K("dr",1.2,bx(1.4,3,2.6,7.2,4,1.7,B)+bricks(1.4,7,2.6,7.2,1.7,1))+K("dr",1.6,bx(1.4,3,4.3,7.2,4,1.7,shade(B,.08))+bricks(1.4,7,4.3,7.2,1.7,1));},
aac:function(){return K("dr",.1,bx(.4,1,0,4.5,3.8,2.3,W)+dot(2,4.8,1.2,.5,C))+K("dr",.4,bx(5.1,1,0,4.5,3.8,2.3,W)+dot(7.6,4.8,1.4,.5,C))+K("dr",.7,bx(.4,5.2,0,4.5,3.8,2.3,W)+dot(1.6,9,1.4,.5,C)+dot(3.6,9,.8,.5,C))+K("dr",1,bx(5.1,5.2,0,4.5,3.8,2.3,W)+dot(7,9,1,.5,C)+dot(8.6,9,1.5,.5,C))+K("dr",1.4,bx(2.7,3.2,2.3,4.6,3.8,2.3,"#ffffff")+dot(4,7,3.6,.5,C)+dot(6,7,3,.5,C));},
soling:function(){var h=[1.6,2.2,1.4,2,1.5,2.4,1.5,2.1,1.7];return bx(.1,.1,-.7,9.8,9.8,.7,E)+seq(9,.05,.2,"dr",function(i){return bx(.4+i%3*3.2,.4+(i/3|0)*3.2,0,2.8,2.8,h[i],[Y,"#a9aeb0","#7f8c9c"][(i*2+(i/3|0))%3]);});},
waterproof:function(){return bx(.4,.4,0,9.2,9.2,1.6,C)+seq(4,.05,.25,"pour",function(i){return bx(.8+i*2.1,.8,1.6,2.12,8.4,.7,N);})+K("rip",1.75,fz(2.3,'<circle cx="6.4" cy="4" r="1.7" fill="none" stroke="#a9d3e6" stroke-width=".45"/>'))+K("rip",2.05,fz(2.3,'<circle cx="3.4" cy="6" r="1.5" fill="none" stroke="#a9d3e6" stroke-width=".45"/>'))+K("fall",1.15,drop(6.4,4,4.6,1.05,WB))+K("fall",1.45,drop(3.4,6,4.4,.85,WB));},
roof:function(){var s="",i,c=shade(N,.12);function st(i){var a=.2+i*1.92,b=a+1.94;return pg([[a,9.7,3.1],[b,9.7,3.1],[b,5,6.5],[a,5,6.5]],i%2?c:shade(N,.26));}
  return [[1.4,1.2],[8,1.2],[1.4,8],[8,8]].map(function(p,i){return K("up",i*.08,bx(p[0],p[1],0,.9,.9,4,Y));}).join("")+K("lk",.5,dl([[8.9,.6,3.3],[8.9,9.4,3.3],[8.9,5,6.2],[8.9,.6,3.3]],D,1.2))+K("lk",.8,dl([[8.9,5,6.2],[8.9,5,3.3]],D,1))+K("dr",.9,pg([[.2,.4,3.2],[9.8,.4,3.2],[9.8,5,6.5],[.2,5,6.5]],shade(N,-.3)))+seq(5,1.05,.2,"dr",st);},
plaster:function(){return bx(.4,3.4,0,9.2,2,6.6,B)+bricks(.4,5.4,0,9.2,6.6,5)+fy(5.4,K("fx",.2,rc(.4,3.4,8.2,3.2,"#ece7db"))+K("fx",1.15,rc(.4,0,5.6,3.4,"#e2dccd")))+
  '<g class="k tr"><g transform="translate(26 26)"><path d="M-8-3 6-8 7-5-7 0Z" fill="'+Y+'"/><path d="M-8-3-7 0-7.4 1-8.6-2.4Z" fill="'+shade(Y,-.3)+'"/><path d="M-.6-6.4 1-10.6 4-11.4" fill="none" stroke="'+D+'" stroke-width="1.4"/><rect x="2" y="-13.6" width="9" height="3" rx="1.5" transform="rotate(-18 6 -12)" fill="'+T+'"/></g></g>';},
tile:function(){return bx(.1,.1,-.6,9.8,9.8,.6,Y)+seq(9,.05,.22,"dr",function(i){var a=i%3,b=i/3|0;return bx(.4+a*3.2,.4+b*3.2,0,2.95,2.95,.8,i==4?G:(a+b)%2?S:W);});},
paint:function(){return bx(.2,2.6,0,9.6,1.6,7,W)+fy(4.2,K("fx",.15,rc(.2,3.7,9,2.9,B))+K("fx",1.15,rc(.2,.5,5.8,2.9,B)))+
  '<g class="k rl"><g transform="translate(27 20.5)"><path d="M0-3.4 6.4 0V4L.6 7.4v3.4" fill="none" stroke="'+D+'" stroke-width="1.4" stroke-linejoin="round"/><rect x="-1.4" y="10" width="3.6" height="8" rx="1.6" fill="'+D+'"/><path d="M-2.7-7.2h5.4V1.8h-5.4Z" fill="'+G+'"/><ellipse cy="1.8" rx="2.7" ry="1.4" fill="'+shade(G,-.18)+'"/><ellipse cy="-7.2" rx="2.7" ry="1.4" fill="'+shade(G,.35)+'"/></g></g>'+cy(8.4,8.4,0,1.5,2.4,Y,B);},
gypsum:function(){return bx(.6,.6,0,8.8,8.8,.5,C)+K("glow",1.3,pg([[2.6,2.6,4],[7.4,2.6,4],[9,1,.5],[1,1,.5]],"rgba(255,214,120,.55)")+pg([[2.6,7.4,4],[7.4,7.4,4],[9,9,.5],[1,9,.5]],"rgba(255,214,120,.5)")+pg([[7.4,2.6,4],[7.4,7.4,4],[9,9,.5],[9,1,.5]],"rgba(255,214,120,.36)"))+
  K("lift",.35,bx(.4,.4,4,9.2,9.2,1,W)+ln([[2.6,2.6,5],[7.4,2.6,5],[7.4,7.4,5],[2.6,7.4,5],[2.6,2.6,5]],G,1.4))+K("lk",.05,dl([[2,2,7.6],[2,2,5]],Y,1.2))+K("lk",.05,dl([[8,2,7.6],[8,2,5]],Y,1.2))+K("lk",.05,dl([[2,8,7.6],[2,8,5]],Y,1.2))+K("lk",.05,dl([[8,8,7.6],[8,8,5]],Y,1.2));},
upvc:function(){return bx(.4,4,0,9.2,1.6,7.2,W)+lw(5.6,1.2,8.8,.9,6.4,WB)+lw(5.6,1.2,8.8,.9,2.4,V)+fy(5.7,rc(1.2,.9,3.9,5.5,"rgba(214,236,246,.55)")+'<path d="M1.2.9h3.9v5.5H1.2Z" fill="none" stroke="#fff" stroke-width=".55"/>')+fy(5.9,K("slide",.35,rc(4.9,.9,3.9,5.5,"rgba(214,236,246,.62)")+'<path d="M4.9.9h3.9v5.5H4.9Z" fill="none" stroke="#fff" stroke-width=".6"/><path d="M5.8 3.4 7.2 5.4M6.6 3 8 5" stroke="#fff" stroke-width=".28"/>'+rc(5,3,.35,1.4,D)));},
door:function(){return bx(1.6,3.8,0,7,1.3,7.6,W)+lw(5.1,2.5,7.7,0,6.8,D)+K("glow",.7,lw(5.1,2.5,7.7,0,6.8,"rgba(255,205,105,.75)"))+
  leaf(7.7,5.1,0,lr(0,0,5.2,6.8,T)+lr(.7,.8,3.8,2.2,shade(T,.26))+lr(.7,3.7,3.8,2.4,shade(T,.26))+'<ellipse cx="4.7" cy="-6.9" rx=".36" ry=".9" fill="'+G+'"/>');},
railing:function(){return bx(.2,3.6,0,9.6,2.8,1.1,C)+[.8,4.7,8.5].map(function(x,i){return K("up",.1+i*.25,bx(x,4.6,1.1,.7,.7,4.2,Y));}).join("")+K("dr",.95,lw(5.4,1.7,4.6,1.5,4.9,"rgba(120,190,222,.72)"))+K("dr",1.2,lw(5.4,5.5,8.4,1.5,4.9,"rgba(120,190,222,.72)"))+K("ax",1.6,bx(.4,4.5,5.3,9.2,.9,.8,T));},
kitchen:function(){return [0,1,2].map(function(i){var x=.4+i*3.08;return K("dr",.1+i*.28,bx(x,2.6,0,3.06,4.6,3.4,N)+lw(7.2,x+.35,x+2.7,.5,2.9,shade(N,.2))+lw(7.2,x+1.1,x+2,2.35,2.6,W));}).join("")+K("ax",1.05,bx(.2,2.4,3.4,9.6,5,.6,W)+pg([[1,3.6,4],[3.8,3.6,4],[3.8,6.2,4],[1,6.2,4]],Y))+K("dr",1.5,cy(7,4.8,4,1.25,1.5,B)+ln([[7,4.8,5.9],[7,4.8,6.3]],D,1.6))+K("steam",1.8,(function(){var a=at(7,4.8,6.6);return'<path d="M'+(a[0]-1.6)+" "+a[1]+"q-2-2 0-4t0-4M"+(a[0]+2)+" "+a[1]+'q-2-2 0-4t0-4" fill="none" stroke="#9fb0c6" stroke-width="1.2" stroke-linecap="round"/>';})());},
wardrobe:function(){return bx(1.2,2.8,0,7.4,4,7.2,T)+lw(6.8,1.6,8.2,.6,6.7,D)+ln([[4.9,6.8,5.9],[8,6.8,5.9]],Y,1)+K("sway",.9,lw(6.8,5.3,6.1,2.6,5.8,B)+lw(6.8,6.3,7,3.2,5.8,G)+lw(6.8,7.2,7.9,2.2,5.8,S))+lw(6.8,1.6,4.8,.6,6.7,shade(T,.22))+dot(4.4,6.8,3.6,.9,G)+leaf(8.2,6.8,.6,lr(0,0,3.3,6.1,shade(T,.14))+lr(.45,.6,2.4,4.9,shade(T,.3))+'<ellipse cx="2.95" cy="-6.6" rx=".3" ry=".9" fill="'+G+'"/>');},
prefab:function(){return bx(.2,1.2,-.6,9.6,6.6,.6,C)+seq(4,.1,.38,"dr",function(i){var x=.6+i*2.2;return bx(x,2.6,0,2.2,.6,6,N)+bx(x,3.2,0,2.2,2,6,W)+bx(x,5.2,0,2.2,.6,6,N)+ln([[x+1.1,5.8,0],[x+1.1,5.8,6]],shade(N,.35),.8);});},
parquet:function(){return bx(.1,.1,-.6,9.8,9.8,.6,Y)+seq(5,.1,.32,"ax",function(i){return bx(.4,.4+i*1.86,0,9.2,1.8,.8,[T,shade(T,.2),shade(T,-.12),G,T][i]);});},
skylight:function(){return bx(.4,.4,0,9.2,9.2,1.4,C)+cy(5,5,1.4,2.7,1,Y,S)+K("glow",.4,(function(){var a=at(5,5,2.4),b=at(5,5,6.6);return'<path d="M'+(b[0]-3)+" "+b[1]+"L"+(a[0]-6.6)+" "+a[1]+"A6.6 3.6 0 0 0 "+(a[0]+6.6)+" "+a[1]+"L"+(b[0]+3)+" "+b[1]+'Z" fill="rgba(255,206,96,.55)"/>';})())+sun(5,5,7,3.4);},
solar:function(){var i;function q(u,v){return[u,9.2-v*.78,1+v*.46];}function pn(k){var a=.4+k*3.07,b=a+3.05,s=pg([q(a,0),q(b,0),q(b,9.6),q(a,9.6)],N)+pg([[a,9.2,1],[b,9.2,1],[b,9.2,.4],[a,9.2,.4]],D);for(i=1;i<4;i++)s+=ln([q(a,i*2.4),q(b,i*2.4)],"#9fc0ea",.7);s+=ln([q((a+b)/2,0),q((a+b)/2,9.6)],"#9fc0ea",.6);return s+ln([q(a,0),q(a,9.6),q(b,9.6),q(b,0),q(a,0)],"#dfe9f7",.8);}
  return bx(1.4,2.4,0,.7,.7,4.2,Y)+bx(7.9,2.4,0,.7,.7,4.2,Y)+pg([[9.6,9.2,1],[9.6,9.2,.4],[9.6,1.7,4.8],[9.6,1.7,5.4]],D)+seq(3,.1,.38,"dr",pn)+K("shine",1.5,pg([q(1,0),q(2.4,0),q(6.4,9.6),q(5,9.6)],"rgba(255,255,255,.5)"))+sun(.4,6.6,7.1,2.9);},
solarwh:function(){function q(u,v){return[u,9.2-v*.78,.8+v*.46];}return ln([q(.6,.4),q(9.6,.4)],Y,2)+bx(1.2,1.6,0,.6,.6,4.6,Y)+bx(8.6,1.6,0,.6,.6,4.6,Y)+seq(6,.1,.18,"lk",function(i){return dl([q(1.4+i*1.45,.4),q(1.4+i*1.45,8.6)],i%2?N:D,2.3);})+K("dr",1.25,bx(.2,1,4.6,9.6,2.4,2,W))+fy(3.42,K("fx",1.7,rc(.8,5,8.2,.9,B)));},
elec:function(){return bx(.8,3.8,0,8.4,1.8,6.8,W)+lw(5.6,2,8,1.1,5.8,"#dfe5ec")+dot(3.7,5.6,3.5,1.3,D)+dot(6.2,5.6,3.5,1.3,D)+dot(5,5.6,5,1,D)+K("zap",.3,'<path transform="translate(34 12.5)" d="M3-9.5-6.4 3H-1l-2 9.4L7.4-1.2H1.6Z" fill="'+G+'" stroke="#fff" stroke-width="1"/>')+K("zap",.45,'<path d="M43 8l3-2M44.5 14h3.4M25.5 5.5 23 3.4" stroke="'+G+'" stroke-width="1.5" stroke-linecap="round"/>');},
plumb:function(){return K("rip",1.05,fz(0,'<ellipse cx="8" cy="6.2" rx="2.4" ry="2.4" fill="rgba(79,159,208,.45)"/>'))+bx(.4,4,4.2,6.6,1.8,1.8,Y)+bx(.2,3.6,3.8,.9,2.6,2.6,shade(Y,-.2))+K("fall",.55,drop(7.1,5,1.9,.75,WB))+K("fall",1.05,drop(7.1,5,1.9,.75,WB))+K("fall",1.55,drop(7.1,5,1.9,.75,WB))+bx(6.2,4,2.4,1.8,1.8,3.6,Y)+bx(5.9,3.7,2,2.4,2.4,.7,shade(Y,-.2))+bx(3.4,4.5,6,.8,.8,1.2,Y)+K("turn",.1,bx(2,4.4,7.2,3.6,1,.7,B));},
custom:function(){return bx(.6,.6,0,8.8,8.8,1.6,N)+[[3.9,1.7],[1.7,3.9],[3.9,3.9],[6.1,3.9],[3.9,6.1]].map(function(p,i){return K("dr",.1+i*.24,bx(p[0],p[1],1.6,2.2,2.2,1.6,G));}).join("");}
};
var GROUP={Manage:"drawing",Structure:"rcc",Finishing:"paint",Interior:"wardrobe",MEP:"solar",Custom:"custom"},done={};
window.epIcon=function(key){
  key=GROUP[key]||key;if(!I[key])key="custom";
  if(!done[key])done[key]='<svg class="i3" viewBox="1 0 46 41" aria-hidden="true"><ellipse cx="24" cy="29.5" rx="21" ry="10" fill="#14233d" opacity=".09"/>'+I[key]()+"</svg>";
  return done[key];
};
window.epIcon.keys=Object.keys(I);

/* menu groups: which ones are open is remembered on this device */
var open={Manage:1};
try{var o=JSON.parse(localStorage.getItem("ep-menu"));if(o&&typeof o==="object")open=o;}catch(e){}
function nums(n){var ne=window.epLang==="ne",s=String(n);return ne?s.replace(/\d/g,function(d){return"०१२३४५६७८९"[d];})+" वटा":n+(n===1?" item":" items");}
window.epNavGroup=function(name,count){
  var sec=document.createElement("div"),h=document.createElement("button"),b=document.createElement("div");
  sec.className="nav-sec"+(open[name]?" on":"");sec.dataset.grp=name;
  h.type="button";h.className="nav-head";h.setAttribute("aria-expanded",!!open[name]);
  h.innerHTML='<span class="pl">'+window.epIcon(name)+'</span><span class="gt"><b>'+name+'</b><small class="no-tr">'+nums(count)+'</small></span><svg class="ch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  b.className="nav-body";
  h.addEventListener("click",function(){set(sec,!sec.classList.contains("on"),true);});
  sec.append(h,b);sec.body=b;return sec;
};
function set(sec,on,save){
  sec.classList.toggle("on",on);sec.classList.toggle("play",on);
  if(save&&on)cascade([].slice.call(sec.body.querySelectorAll(".i3")).slice(0,12));
  sec.firstChild.setAttribute("aria-expanded",on);
  if(save){if(on)open[sec.dataset.grp]=1;else delete open[sec.dataset.grp];try{localStorage.setItem("ep-menu",JSON.stringify(open));}catch(e){}}
}
/* the group that holds the page in view is always open */
window.epNavShow=function(nav){
  var c=nav.querySelector('.nav-item[aria-current="true"]'),sec=c&&c.closest(".nav-sec");
  if(sec&&!sec.classList.contains("on"))set(sec,true);
  if(c&&c.offsetParent){var t=c.getBoundingClientRect(),n=nav.getBoundingClientRect();if(t.top<n.top||t.bottom>n.bottom)nav.scrollTop+=t.top-n.top-n.height/3;}
};

/* Playing the pictures. A picture plays when it comes into view or is touched, and then the ones in view
   take turns, a few at a time, so that a small phone keeps up. It all rests while a box is being filled in,
   while a drawer covers the page, when nobody has touched the screen for a while, and always if the device
   asks for less motion. */
var LONG=2900,calm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)"),weak=(navigator.deviceMemory||4)<=2||(navigator.hardwareConcurrency||4)<=2;
var touched=Date.now(),turn=0;
function play(e){
  if(!e||calm&&calm.matches||e.classList.contains("go"))return;
  e.classList.add("go");setTimeout(function(){e.classList.remove("go");},LONG);
}
function inView(){
  var body=document.body,menu=innerWidth<=820&&body.classList.contains("nav-open"),out=[],q=innerWidth<=820&&!menu?".launch .i3":menu?".sb-nav .i3":".i3";
  [].forEach.call(document.querySelectorAll(q),function(e){
    if(!e.getClientRects().length)return;
    var r=e.getBoundingClientRect(),n=e.closest(".sb-nav"),b=n&&n.getBoundingClientRect();
    if(r.bottom<=8||r.top>=innerHeight-8||r.right<=0||b&&(r.bottom<b.top+8||r.top>b.bottom-8))return;
    out.push(e);
  });
  return out;
}
function cascade(list){list.forEach(function(e,i){setTimeout(function(){play(e);},Math.min(i,11)*110);});}
setInterval(function(){
  if(document.hidden||calm&&calm.matches||Date.now()-touched>90000)return;
  var f=document.activeElement;
  if(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)||document.querySelector(".overlay.open,.drawer-wrap.open"))return;
  var a=inView();if(!a.length)return;
  // the page in view plays more often than the rest
  if(turn%5===4){var c=document.querySelector('.sb-nav .nav-item[aria-current="true"] .i3');if(c&&a.indexOf(c)>=0)play(c);}
  play(a[(turn++*7)%a.length]);
},weak?1500:700);
["pointerdown","pointermove","scroll","keydown","touchstart"].forEach(function(n){addEventListener(n,function(){touched=Date.now();},{passive:true,capture:true});});
["pointerover","focusin","touchstart"].forEach(function(n){document.addEventListener(n,function(ev){
  var h=ev.target.closest&&ev.target.closest(".sb-nav .nav-item,.nav-head,.launch");if(h)play(h.querySelector(".i3"));
},{passive:true});});
if(window.MutationObserver)new MutationObserver(function(){
  var on=document.body.classList.contains("nav-open");if(on&&!wasOpen)setTimeout(function(){cascade(inView());},160);wasOpen=on;
}).observe(document.body,{attributes:true,attributeFilter:["class"]});
var wasOpen=false;
// home tiles: play each one the first time it scrolls into view
if(window.IntersectionObserver){
  var io=new IntersectionObserver(function(es){cascade(es.filter(function(x){return x.isIntersecting;}).map(function(x){io.unobserve(x.target);return x.target.querySelector(".i3");}));},{threshold:.35});
  window.epTiles=function(root){[].forEach.call(root.querySelectorAll(".launch"),function(b){io.observe(b);});};
}

var st=document.createElement("style");
st.textContent=`
.i3{display:block;width:100%;height:100%;overflow:visible}
.go .k{animation:.55s cubic-bezier(.3,1.35,.5,1) calc(var(--d,0s) - var(--t,0s)) backwards}
.go .dr{animation-name:kdr}.go .up{animation-name:kup;animation-timing-function:cubic-bezier(.2,.9,.4,1)}
.go .ax{animation-name:kax;animation-timing-function:cubic-bezier(.2,.9,.4,1)}.go .ay{animation-name:kay;animation-timing-function:cubic-bezier(.2,.9,.4,1)}
.go .pp{animation-name:kpp}.go .pour{animation-name:kpour;animation-timing-function:cubic-bezier(.3,.7,.4,1)}
.go .fx{animation-name:kfx;animation-duration:.95s;animation-timing-function:ease-in-out}
.go .lk{animation-name:kfd;animation-duration:.05s}.go .lk polyline{stroke-dasharray:1.02;animation:kln .5s ease-out calc(var(--d,0s) - var(--t,0s)) backwards}
.go .lift{animation-name:klift;animation-duration:.8s;animation-timing-function:ease-out}
.go .slide{animation-name:kslide;animation-duration:1.9s;animation-timing-function:ease-in-out}
.go .glow{animation-name:kglow;animation-duration:1.4s;animation-timing-function:ease-in-out}
.go .shine{animation-name:kshine;animation-duration:.9s;animation-timing-function:ease-in-out}.shine{opacity:0}
.go .zap{animation-name:kzap;animation-duration:1.8s;animation-timing-function:linear}
.go .fall{animation-name:kfall;animation-duration:.85s;animation-timing-function:cubic-bezier(.5,0,.9,.6)}
.go .rip{animation-name:krip;animation-duration:.9s;animation-timing-function:ease-out}
.go .steam{animation-name:ksteam;animation-duration:1.05s;animation-timing-function:ease-out}
.go .sway{animation-name:ksway;animation-duration:1.5s;animation-timing-function:ease-in-out}
.go .turn{animation-name:kturn;animation-duration:.6s;animation-timing-function:ease-in-out}
.go .pr{animation-name:kpr;animation-duration:.26s;animation-timing-function:ease-in-out}
.go .sp{animation-name:ksp;animation-duration:2.8s;animation-timing-function:ease-in-out}
.go .rl{animation-name:krl;animation-duration:2.1s;animation-delay:calc(.15s - var(--t,0s));animation-timing-function:ease-in-out}
.go .tr{animation-name:ktr;animation-duration:2s;animation-delay:calc(.2s - var(--t,0s));animation-timing-function:ease-in-out}
.go .pc{animation-name:kpc;animation-duration:2.2s;animation-timing-function:linear}
.go .dig{animation-name:kdig;animation-duration:2.2s;animation-timing-function:ease-in-out}
.dg{transform:skewY(2.7deg) scaleX(-2.7)}.go .dg{animation-name:kdg;animation-duration:1.5s;animation-timing-function:cubic-bezier(.4,0,.3,1)}
.up,.fx,.pp,.rip,.sp,.turn,.sway{transform-box:fill-box}
.up{transform-origin:50% 100%}.fx{transform-origin:0 50%}.pp,.rip,.sp,.turn{transform-origin:50% 50%}.sway{transform-origin:50% 0}
@keyframes kdr{from{opacity:0;transform:translateY(-15px)}45%{opacity:1}}
@keyframes kup{from{opacity:0;transform:scaleY(.04)}20%{opacity:1}}
@keyframes kax{from{opacity:0;transform:translate(-17px,-9px)}40%{opacity:1}}
@keyframes kay{from{opacity:0;transform:translate(17px,-9px)}40%{opacity:1}}
@keyframes kpp{from{opacity:0;transform:scale(.1)}30%{opacity:1}}
@keyframes kpour{from{opacity:0;transform:translateY(-8px)}55%{opacity:1;transform:translateY(1px)}}
@keyframes kfx{from{transform:scaleX(.001)}}
@keyframes kfd{from{opacity:0}}@keyframes kln{from{stroke-dashoffset:1.02}to{stroke-dashoffset:0}}
@keyframes klift{from{transform:translateY(8px)}}
@keyframes kslide{0%,8%{transform:none}45%,58%{transform:translateX(-3.4px)}100%{transform:none}}
@keyframes kglow{0%,18%{opacity:0}30%{opacity:.8}38%{opacity:.25}55%{opacity:1}}
@keyframes kshine{from{opacity:0;transform:translateX(-6px)}50%{opacity:1}to{opacity:0;transform:translate(8px,4px)}}
@keyframes kzap{0%,12%,24%,60%{opacity:1}6%,18%{opacity:.1}30%{opacity:1;transform:translateY(-1.5px)}}
@keyframes kfall{0%{opacity:0;transform:translateY(-3px)}25%{opacity:1;transform:none}90%{opacity:1}100%{opacity:0;transform:translateY(9px)}}
@keyframes krip{0%{opacity:0;transform:scale(.1)}35%{opacity:1}100%{opacity:.2;transform:scale(1.5)}}
@keyframes ksteam{0%{opacity:0;transform:translateY(4px)}45%{opacity:1}100%{opacity:0;transform:translateY(-4px)}}
@keyframes ksway{0%{transform:none}25%{transform:skewX(9deg)}50%{transform:skewX(-6deg)}75%{transform:skewX(3deg)}}
@keyframes kturn{from{transform:scaleX(.25)}}
@keyframes kpr{50%{transform:translateY(1.9px)}}
@keyframes ksp{to{transform:rotate(180deg)}}
@keyframes krl{0%{transform:translate(-17px,-9px)}45%{transform:none}54%{transform:translate(-17px,-2.2px)}92%{transform:translate(-6.6px,3.4px)}}
@keyframes ktr{0%{transform:translate(-15px,-12px)}46%{transform:translate(0,-4px)}56%{transform:translate(-15px,-5px)}100%{transform:none}}
@keyframes kpc{0%{transform:translate(-13px,2.4px)}18%{transform:translate(-1px,8.6px)}30%{transform:translate(10.6px,2.4px)}42%{transform:translate(-1px,-3.8px)}54%{transform:translate(-13px,2.4px)}66%{transform:translate(5px,-.6px)}80%{transform:translate(4.6px,5px)}}
@keyframes kdig{0%{transform:translate(0,-9px)}14%{transform:translate(0,2px)}26%{transform:translate(4px,-8px) rotate(6deg)}40%{transform:translate(0,-8px)}54%{transform:translate(0,2px)}68%{transform:translate(5px,-8px) rotate(6deg)}82%{transform:translate(0,-6px)}}
@keyframes kdg{0%,6%{transform:skewY(28deg) scaleX(-1.92)}}
.pl{flex:none;display:block;width:58px;height:50px;padding:1px 2px;border-radius:11px;overflow:hidden;background:linear-gradient(#fbfcfe 30%,#d8e2ef);box-shadow:0 2px 0 #aebbd0,0 4px 8px rgba(5,12,28,.28)}

.shell{grid-template-columns:276px 1fr}
.sb-nav{padding:12px 11px 16px;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.028) 1px,transparent 1px);background-size:22px 22px;scrollbar-color:rgba(255,255,255,.22) transparent}
body.nav-open .calc-fab{display:none}
.sb-nav .nav-item{gap:12px;padding:5px 8px 6px 6px;border-radius:13px;margin:0 0 3px;color:#d5deec;min-height:61px;position:relative}
.sb-nav .nav-item .nm{font-size:14px;font-weight:600;white-space:normal;line-height:1.25;overflow:visible}
.sb-nav .nav-item:hover{background:rgba(255,255,255,.08)}
.sb-nav .nav-item:active .pl,.nav-head:active .pl{transform:translateY(2px);box-shadow:0 0 0 #aebbd0,0 1px 3px rgba(5,12,28,.3)}
.sb-nav .nav-item[aria-current="true"]{background:#f3e3c4;color:#22304b;box-shadow:0 3px 0 #c9a566,0 7px 14px rgba(5,12,28,.25)}
.sb-nav .nav-item[aria-current="true"] .nm{font-weight:700}
.sb-nav .nav-item[aria-current="true"] .nav-del{color:#8a5a2a;opacity:1}
.sb-nav .nav-home{min-height:74px;padding:8px 12px 9px 9px;margin-bottom:12px;border-radius:15px;background:linear-gradient(#f2bd5c,#e5a238);color:#2a1c00;box-shadow:0 4px 0 #a86f17,0 9px 18px rgba(5,12,28,.28)}
.sb-nav .nav-home:hover{background:linear-gradient(#f5c66d,#e8a842);color:#2a1c00}
.sb-nav .nav-home[aria-current="true"]{background:linear-gradient(#f2bd5c,#e5a238);color:#2a1c00;box-shadow:0 4px 0 #a86f17,0 9px 18px rgba(5,12,28,.28)}
.sb-nav .nav-home .nm{font-size:16.5px;font-weight:700}
.sb-nav .nav-home .pl{width:68px;height:58px;background:linear-gradient(#fffaf0,#fbe8c5);box-shadow:0 2px 0 #c98a2a}
.nav-sec{margin-bottom:10px;border-radius:15px;background:rgba(6,14,32,.3)}
.nav-head{display:flex;align-items:center;gap:12px;width:100%;min-height:67px;padding:7px 12px 8px 8px;border:0;border-radius:15px;cursor:pointer;font-family:inherit;text-align:left;color:#fff;background:linear-gradient(color-mix(in srgb,var(--navy) 78%,#8fb0e0),color-mix(in srgb,var(--navy) 94%,#8fb0e0));box-shadow:0 4px 0 color-mix(in srgb,var(--navy) 55%,#050b18),0 8px 16px rgba(5,12,28,.26);position:relative;z-index:1;transition:transform .12s,box-shadow .12s}
.nav-head:active{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--navy) 55%,#050b18),0 3px 6px rgba(5,12,28,.26)}
.nav-head .pl{width:60px;height:52px}
.nav-head .gt{flex:1;min-width:0;line-height:1.2}.nav-head .gt b{display:block;font-size:15px;font-weight:700}
.nav-head .gt small{display:block;font-size:12px;color:#c8d6ec;margin-top:2px}
.nav-head .ch{width:20px;height:20px;flex:none;transition:transform .22s}.nav-sec.on .ch{transform:rotate(180deg)}
.nav-body{display:none;padding:10px 6px 6px}.nav-sec.on .nav-body{display:block}
.nav-sec.play .nav-body .nav-item{animation:navin .3s ease-out backwards}
.nav-sec.play .nav-item:nth-child(2){animation-delay:.03s}.nav-sec.play .nav-item:nth-child(3){animation-delay:.06s}.nav-sec.play .nav-item:nth-child(4){animation-delay:.09s}.nav-sec.play .nav-item:nth-child(5){animation-delay:.12s}.nav-sec.play .nav-item:nth-child(n+6){animation-delay:.15s}
@keyframes navin{from{opacity:0;transform:translateX(-10px)}}
.sb-nav .nav-addcat{border:1px dashed rgba(255,255,255,.28);margin-top:4px}
.nav-head:focus-visible,.sb-nav .nav-item:focus-visible,.launch:focus-visible{outline:3px solid #ffd98a;outline-offset:2px}

.home-sec-t{font-family:inherit;font-size:17px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--ink);margin:10px 2px 0}
.launch-grid{display:block}
.lg-t{font-size:14px;font-weight:700;color:var(--ink-soft);margin:12px 2px 8px}
.lg-r{display:grid;grid-template-columns:repeat(auto-fill,minmax(126px,1fr));gap:12px 10px}
.launch{flex-direction:column;justify-content:flex-start;gap:8px;padding:5px 5px 11px;border:1px solid #dbe3ee;border-radius:15px;text-align:center;color:var(--ink);background:linear-gradient(#fff,#f3f6fb);box-shadow:0 4px 0 #cbd6e5,0 8px 14px rgba(19,33,58,.07);transition:transform .12s,box-shadow .12s}
.launch:hover{transform:translateY(-2px);border-color:#c3d0e2;box-shadow:0 6px 0 #cbd6e5,0 12px 18px rgba(19,33,58,.1)}
.launch:active{transform:translateY(3px);box-shadow:0 1px 0 #cbd6e5,0 2px 5px rgba(19,33,58,.1)}
.launch .li{width:100%;height:98px;padding:3px 0 0;border-radius:11px;overflow:hidden;background:linear-gradient(#eef4fb 25%,#cfdced)}.launch .li svg.i3{width:auto;height:100%;max-width:100%}
.lg-r:nth-of-type(4n) .li{background:linear-gradient(#fdf6ea 25%,#ecdcc0)}
.launch .lt{width:100%;overflow:visible}.launch .lt .ln{font-size:13.5px;font-weight:600;white-space:normal;overflow:visible;line-height:1.3}
@media(max-width:820px){.shell{grid-template-columns:1fr}.sidebar{width:min(312px,88vw)}}
@media(max-width:640px){.lg-r{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px 8px}.launch{padding:4px 4px 10px}.launch .li{height:84px}.launch .lt .ln{font-size:13px;overflow-wrap:anywhere}}
@media(prefers-reduced-motion:reduce){.i3 .k,.i3 .k polyline,.nav-sec .nav-item,.nav-head,.launch,.nav-head .ch{animation:none!important;transition:none!important}}
`;
document.head.appendChild(st);
})();
