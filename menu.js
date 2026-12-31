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
  return pg([[x,Q,z],[X,Q,z],[X,Q,Z],[x,Q,Z]],c)+pg([[X,Q,z],[X,y,z],[X,y,Z],[X,Q,Z]],shade(c,-.24))+pg([[x,y,Z],[X,y,Z],[X,Q,Z],[x,Q,Z]],shade(c,.34));}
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

// each picture: [what stands still, what moves]
var I={
home:function(){return[bx(.6,.6,0,8.8,8.8,.6,C)+bx(1.8,1.8,.6,6.4,6.4,3.5,O)+lw(8.2,4.1,5.7,.6,3.1,D)+lw(8.2,2.3,3.5,1.7,3,S)+lw(8.2,6.3,7.6,1.7,3,S)+rw(8.2,3,4.5,1.6,3,S)+rw(8.2,5.4,6.9,1.6,3,S),
  pg([[8.2,8.2,4.1],[8.2,1.8,4.1],[8.2,5,6.9]],shade(O,-.24))+pg([[1.2,1.3,3.9],[8.9,1.3,3.9],[8.9,5,7.1],[1.2,5,7.1]],shade(B,-.3))+pg([[1.2,8.8,3.8],[8.9,8.8,3.8],[8.9,5,7.1],[1.2,5,7.1]],B)];},
projects:function(){return[bx(.6,1.6,0,8.8,7,1.5,shade(G,-.12))+bx(1.2,2.1,1.5,7.6,6,.5,W),bx(.6,1.6,2,8.8,7,1.1,G)+bx(.6,.7,2,3.6,.9,1.1,G)+lw(8.6,3.4,6.6,2.3,2.8,W)];},
clients:function(){return[person(7,3,N),person(3.6,6.8,B)];},
templates:function(){return[bx(.4,.4,0,9.2,3.6,1.3,N)+bx(5.4,4.6,0,4.2,5,1.3,C),bx(.4,4.6,0,4.4,5,2.9,G)];},
boqtpl:function(){return[bx(1.4,.3,0,7.2,9.4,1.1,N)+bx(2,.9,1.1,6,8.2,.5,W),[2.4,3.8,5.2,6.6,8].map(function(y,i){return ln([[2.9,y,1.6],[i==4?5.4:7.1,y,1.6]],i?Y:B,1.3);}).join("")+bx(3.4,0,1.6,3.2,1.3,.9,G)];},
drawing:function(){return[bx(.3,.3,0,9.4,9.4,.6,N)+ln([[2,2,.6],[8,2,.6],[8,8,.6],[2,8,.6],[2,2,.6]],"#fff",1.1)+ln([[5.4,2,.6],[5.4,5,.6],[8,5,.6]],"#fff",.9)+ln([[2,5.6,.6],[4,5.6,.6]],"#fff",.9),
  '<g transform="translate(25 25) rotate(38)"><path d="M-2.6-19h5.2v15L0 1l-2.6-5Z" fill="'+G+'"/><path d="M0-19h2.6v15L0 1Z" fill="'+shade(G,-.2)+'"/><path d="M-2.6-4h5.2L0 1Z" fill="#f3dcc0"/><path d="M-.9-.8H.9L0 1Z" fill="'+D+'"/><rect x="-2.6" y="-21.5" width="5.2" height="3" rx="1" fill="'+B+'"/></g>'];},
rates:function(){return[[0,1.2].map(function(z){return cy(3,7,z,2,1,G);}).join("")+[0,1.2,2.4].map(function(z){return cy(7,3.4,z,2,1,G);}).join(""),cy(3,7,2.4,2,1,G)+cy(7,3.4,3.6,2,1,G)+cy(7,3.4,4.8,2,1,G)];},
calc:function(){var s="",i,k;for(i=0;i<3;i++)for(k=0;k<3;k++)s+=bx(2.3+i*2,4+k*1.8,1.5,1.4,1.2,.6,i==2&&k==2?B:i==2?G:W);return[bx(1.4,.3,0,7.2,9.4,1.5,D)+pg([[2.2,1.1,1.5],[7.8,1.1,1.5],[7.8,3,1.5],[2.2,3,1.5]],S),s];},
rcc:function(){return[bx(1,1,0,1.3,1.3,4.2,C)+bx(7.7,1,0,1.3,1.3,4.2,C)+bx(1,7.7,0,1.3,1.3,4.2,C)+bx(7.7,7.7,0,1.3,1.3,4.2,C),bx(.2,.2,4.2,9.6,9.6,1.4,C)+lw(9.8,1.2,1.7,4.6,5.1,D)+lw(9.8,4.7,5.2,4.6,5.1,D)+lw(9.8,8.2,8.7,4.6,5.1,D)];},
pcc:function(){return[bx(.4,.4,0,9.2,9.2,2,E),bx(1.2,1.2,2,7.6,7.6,1.5,C)+dot(4,5,3.5,.9,Y)+dot(6.6,4,3.5,.8,Y)+dot(5.4,7.2,3.5,.8,Y)];},
brick:function(){return[bx(.4,2.4,0,4.4,2.4,1.7,B)+bx(5.2,2.4,0,4.4,2.4,1.7,B)+bx(.4,5.4,0,4.4,2.4,1.7,B)+bx(5.2,5.4,0,4.4,2.4,1.7,B),bx(2.7,3.6,1.7,4.6,2.6,1.7,shade(B,.12))+bx(3.6,3.9,3.4,3.6,2,1.7,B)];},
earth:function(){return[bx(.3,.3,0,9.4,9.4,2.4,E)+pg([[.3,.3,2.4],[9.7,.3,2.4],[9.7,9.7,2.4],[.3,9.7,2.4]],V)+pg([[2,3.6,2.4],[6.6,3.6,2.4],[6.6,8,2.4],[2,8,2.4]],"#4d3122")+pg([[2,3.6,2.4],[6.6,3.6,2.4],[6.6,4.7,1.2],[2,4.7,1.2]],"#6d4730"),
  '<g transform="translate(27 21) rotate(24)"><rect x="-1" y="-19" width="2" height="14" rx="1" fill="'+T+'"/><rect x="-3" y="-20.5" width="6" height="2.4" rx="1.2" fill="'+T+'"/><path d="M-3.6-6.4h7.2V-1Q0 4.4 0 4.4T-3.6-1Z" fill="'+Y+'"/><path d="M0-6.4h3.6V-1Q0 4.4 0 4.4Z" fill="'+shade(Y,-.2)+'"/></g>'];},
rebar:function(){var s="",i;for(i=0;i<4;i++)s+=bx(.2,1+i*2.1,0,9.6,1.4,1.2,Y);var t="";for(i=0;i<3;i++)t+=bx(.2,2+i*2.1,1.3,9.6,1.4,1.2,shade(Y,.1));return[s,t+ln([[2.4,1.6,2.6],[2.4,8,2.6],[2.4,9,1]],G,1.6)+ln([[7.4,1.6,2.6],[7.4,8,2.6],[7.4,9,1]],G,1.6)];},
formwork:function(){return[bx(.8,.8,0,8.4,.8,4.6,T)+bx(.8,.8,0,.8,8.4,4.6,T)+bx(1.6,1.6,0,6.8,6.8,2.4,C),bx(8.4,1.6,0,.8,7.6,3.6,T)+bx(.8,8.4,0,8.4,.8,3.6,T)+ln([[.8,9.2,1.2],[9.2,9.2,1.2]],shade(T,-.35),.7)+ln([[.8,9.2,2.4],[9.2,9.2,2.4]],shade(T,-.35),.7)+bx(2.4,9.2,0,.7,.4,3.8,shade(T,-.15))+bx(6.6,9.2,0,.7,.4,3.8,shade(T,-.15))];},
dpc:function(){return[bx(.6,2,0,8.8,6,1.8,C)+bx(1,2.4,1.8,8,5.2,.8,D),bx(1.4,3,2.6,7.2,4,3.2,B)+bricks(1.4,7,2.6,7.2,3.2,3)];},
aac:function(){return[bx(.4,1,0,9.2,3.6,2.5,"#dfe2e2")+bx(.4,5.4,0,9.2,3.6,2.5,"#dfe2e2"),bx(1.4,3,2.5,7.4,3.8,2.5,W)+dot(3.4,6.8,3.8,.5,C)+dot(5.6,6.8,3.2,.5,C)+dot(7.4,6.8,4,.5,C)];},
soling:function(){var h=[1.6,2.2,1.4,2,1.5,2.4,1.5,2.1,1.7],s="",u="",i;for(i=0;i<9;i++){var r=bx(.4+i%3*3.2,.4+(i/3|0)*3.2,0,2.8,2.8,h[i],[Y,"#a9aeb0","#7f8c9c"][(i*2+(i/3|0))%3]);if(i==5||i==7)u+=r;else s+=r;}return[s,u];},
waterproof:function(){return[bx(.4,.4,0,9.2,9.2,1.6,C)+bx(.8,.8,1.6,8.4,8.4,.6,N),drop(6.6,3.4,5.4,1.1,"#5fa8d3")+drop(3.2,5.6,4.6,.8,"#5fa8d3")];},
roof:function(){var s="",i;for(i=1;i<6;i++)s+=ln([[.4+i*1.55,9.6,3.2],[.4+i*1.55,5,6.4]],shade(N,-.25),.8);return[bx(1.4,1.2,0,.9,.9,4,Y)+bx(8,1.2,0,.9,.9,4,Y)+bx(1.4,8,0,.9,.9,4,Y)+bx(8,8,0,.9,.9,4,Y)+ln([[8.9,.6,3.3],[8.9,9.4,3.3],[8.9,5,6.2],[8.9,.6,3.3]],D,1.2)+ln([[8.9,5,6.2],[8.9,5,3.3]],D,1),
  pg([[.2,.4,3.2],[9.8,.4,3.2],[9.8,5,6.5],[.2,5,6.5]],shade(N,-.3))+pg([[.2,9.7,3.1],[9.8,9.7,3.1],[9.8,5,6.5],[.2,5,6.5]],shade(N,.12))+s];},
plaster:function(){return[bx(.6,3.6,0,8.8,2,6,B)+bricks(.6,5.6,0,8.8,6,5)+pg([[.6,5.6,0],[4.8,5.6,0],[5.6,5.6,1.6],[4.6,5.6,3],[5.8,5.6,4.6],[5,5.6,6],[.6,5.6,6]],"#e4dfd3"),
  '<g transform="translate(26 24)"><path d="M-8-3 6-8 7-5-7 0Z" fill="'+Y+'"/><path d="M-8-3-7 0-7.4 1-8.6-2.4Z" fill="'+shade(Y,-.3)+'"/><path d="M-.6-6.4 1-10.6 4-11.4" fill="none" stroke="'+D+'" stroke-width="1.4"/><rect x="2" y="-13.6" width="9" height="3" rx="1.5" transform="rotate(-18 6 -12)" fill="'+T+'"/></g>'];},
tile:function(){var s="",u="",i;for(i=0;i<9;i++){var a=i%3,b=i/3|0,c=(a+b)%2?S:W;if(i==4)u=bx(.4+a*3.2,.4+b*3.2,.9,2.8,2.8,.9,G);else s+=bx(.4+a*3.2,.4+b*3.2,0,2.8,2.8,.9,c);}return[s,u];},
paint:function(){return[cy(3.9,6,0,2.5,4.4,W,B)+ln([[1.6,8.3,3],[3.9,8.3,1.6],[6.2,6,3]],Y,1),'<g transform="translate(33 16) rotate(18)"><rect x="-7" y="-9" width="14" height="6" rx="2.4" fill="'+B+'"/><rect x="-7" y="-9" width="14" height="2.2" rx="1.1" fill="'+shade(B,.35)+'"/><path d="M7-6h2.6v5H0v4" fill="none" stroke="'+Y+'" stroke-width="1.5"/><rect x="-1.5" y="3" width="3" height="9" rx="1.4" fill="'+D+'"/></g>'];},
gypsum:function(){return[bx(.8,.8,0,8.4,8.4,.5,C)+ln([[2,2,7.4],[2,2,5]],Y,1)+ln([[8,2,7.4],[8,2,5]],Y,1),bx(.4,.4,3.9,9.2,9.2,1,W)+pg([[2.6,2.6,4.9],[7.4,2.6,4.9],[7.4,7.4,4.9],[2.6,7.4,4.9]],"#fff")+ln([[2.6,2.6,4.9],[7.4,2.6,4.9],[7.4,7.4,4.9],[2.6,7.4,4.9],[2.6,2.6,4.9]],G,1.2)+lw(9.6,1,9,4.1,4.4,G)];},
upvc:function(){return[bx(.6,4,0,8.8,1.6,6.8,W)+lw(5.6,1.4,8.6,.9,6,S)+lw(5.6,1.4,8.6,.9,1.4,Y),lw(5.8,4.8,8.6,.9,6,W)+lw(5.8,5.4,8,1.5,5.4,"#c9e6f1")+ln([[6,5.8,2.4],[7.4,5.8,4.6]],"#fff",1.2)];},
door:function(){return[bx(1.6,3.8,0,7,1.3,7.6,W)+lw(5.1,2.5,7.7,0,6.8,D),pg([[2.5,5.1,0],[3.6,9.7,0],[3.6,9.7,6.8],[2.5,5.1,6.8]],T)+pg([[2.8,6,3.8],[3.4,8.8,3.8],[3.4,8.8,6],[2.8,6,6]],shade(T,.28))+pg([[2.8,6,.9],[3.4,8.8,.9],[3.4,8.8,3],[2.8,6,3]],shade(T,.28))+pg([[3.6,9.7,0],[3.95,9.6,0],[3.95,9.6,6.8],[3.6,9.7,6.8]],shade(T,-.3))+dot(3.5,9.2,3.4,1,G)];},
railing:function(){return[bx(.2,3.6,0,9.6,2.8,1.1,C)+lw(5.2,1.2,8.8,1.4,4.6,"rgba(143,199,222,.75)"),bx(.8,4.6,1.1,.7,.7,4.2,Y)+bx(4.7,4.6,1.1,.7,.7,4.2,Y)+bx(8.5,4.6,1.1,.7,.7,4.2,Y)+bx(.4,4.5,5.3,9.2,.9,.7,T)];},
kitchen:function(){return[bx(.4,2.6,0,9.2,4.6,3.6,N)+lw(7.2,.9,3.3,.5,3.1,shade(N,.18))+lw(7.2,3.8,6.2,.5,3.1,shade(N,.18))+lw(7.2,6.7,9.1,.5,3.1,shade(N,.18))+bx(.2,2.4,3.6,9.6,5,.6,W)+pg([[1,3.6,4.2],[3.6,3.6,4.2],[3.6,6.2,4.2],[1,6.2,4.2]],Y),cy(7,4.8,4.2,1.25,1.5,B)+ln([[7,4.8,6.1],[7,4.8,6.5]],D,1.6)];},
wardrobe:function(){return[bx(1.6,2.8,0,6.8,4,7.2,T)+lw(6.8,2.1,4.8,.6,6.7,shade(T,.2))+lw(6.8,5.2,7.9,.6,6.7,shade(T,.2)),pg([[7.9,6.8,.6],[6.6,9.2,.6],[6.6,9.2,6.7],[7.9,6.8,6.7]],shade(T,.05))+lw(6.8,5.2,7.7,.6,6.7,D)+ln([[5.6,6.8,5.6],[7.4,6.8,5.6]],Y,1)+lw(6.8,5.7,6.3,3,5.5,B)+lw(6.8,6.5,7.1,3.4,5.5,G)+dot(4.4,6.8,3.6,.9,G)+pg([[7.9,6.8,.6],[6.9,9.4,.6],[6.9,9.4,6.7],[7.9,6.8,6.7]],shade(T,.12))];},
prefab:function(){return[bx(.6,1.8,0,8.8,.7,6,N)+bx(.6,2.5,0,8.8,2.6,6,W),bx(.6,5.1,0,8.8,.7,6,N)+[2,3.6,5.2,6.8,8.2].map(function(x){return ln([[x,5.8,0],[x,5.8,6]],shade(N,.35),.8);}).join("")];},
parquet:function(){var s="",i;for(i=0;i<5;i++)if(i!=3)s+=bx(.4,.4+i*1.86,0,9.2,1.7,.8,[T,shade(T,.18),shade(T,-.12)][i%3]);return[s,bx(.4,.4+3*1.86,1.1,9.2,1.7,.8,G)];},
skylight:function(){return[bx(.4,.4,0,9.2,9.2,1.4,C)+cy(5,5,1.4,2.5,1,Y,S),dot(5,5,6.2,4,G)+[0,1,2,3,4,5,6,7].map(function(i){var a=at(5,5,6.2),t=i*Math.PI/4;return'<path d="M'+(a[0]+5.6*Math.cos(t)).toFixed(1)+" "+(a[1]+5.6*Math.sin(t)).toFixed(1)+"L"+(a[0]+7.6*Math.cos(t)).toFixed(1)+" "+(a[1]+7.6*Math.sin(t)).toFixed(1)+'" stroke="'+G+'" stroke-width="1.5" stroke-linecap="round"/>';}).join("")];},
solar:function(){var s="",i;function q(u,v){return[u,9.2-v*.78,1+v*.46];}for(i=1;i<4;i++)s+=ln([q(.4+i*2.3,0),q(.4+i*2.3,9.6)],"#9fc0ea",.7);for(i=1;i<3;i++)s+=ln([q(.4,i*3.2),q(9.6,i*3.2)],"#9fc0ea",.7);
  return[bx(1.4,2.4,0,.7,.7,4.2,Y)+bx(7.9,2.4,0,.7,.7,4.2,Y)+pg([q(.4,0),q(9.6,0),q(9.6,9.6),q(.4,9.6)],N)+pg([[9.6,9.2,1],[9.6,9.2,.5],[9.6,1.7,4.9],[9.6,1.7,5.4]],D)+pg([[.4,9.2,1],[9.6,9.2,1],[9.6,9.2,.5],[.4,9.2,.5]],D)+s,dot(.2,6.6,7,3.6,G)];},
solarwh:function(){var s="",i;function q(u,v){return[u,9.2-v*.78,.8+v*.46];}for(i=0;i<6;i++)s+=ln([q(1.4+i*1.45,.4),q(1.4+i*1.45,8.6)],i%2?N:D,2.2);return[ln([q(.6,.4),q(9.6,.4)],Y,2)+bx(1.2,1.6,0,.6,.6,4.6,Y)+bx(8.6,1.6,0,.6,.6,4.6,Y)+s,bx(.2,1,4.6,9.6,2.4,2,W)+lw(3.4,.9,1.6,4.9,6.3,B)];},
elec:function(){return[bx(1,3.8,0,8,1.8,6.4,W)+lw(5.6,2.2,7.8,1.1,5.4,"#dfe5ec")+dot(3.7,5.6,3.4,1.3,D)+dot(6.2,5.6,3.4,1.3,D)+dot(5,5.6,4.7,1,D),'<path transform="translate(33 13)" d="M3-9-6 3h5l-2 9L7-1H1.6Z" fill="'+G+'" stroke="#fff" stroke-width="1"/>'];},
plumb:function(){return[bx(.4,4,3.6,6.6,1.8,1.8,Y)+bx(.2,3.6,3.2,.9,2.6,2.6,shade(Y,-.2))+bx(6.2,4,1.8,1.8,1.8,3.6,Y)+bx(5.9,3.7,1.4,2.4,2.4,.7,shade(Y,-.2))+bx(3.4,4.5,5.4,.8,.8,1.2,Y)+bx(2,4.4,6.6,3.6,1,.7,B),drop(7.1,5.2,-.6,.75,"#5fa8d3")];},
custom:function(){return[bx(.6,.6,0,8.8,8.8,1.6,N),bx(3.9,1.7,1.6,2.2,2.2,1.6,G)+bx(1.7,3.9,1.6,2.2,2.2,1.6,G)+bx(3.9,3.9,1.6,2.2,2.2,1.6,G)+bx(6.1,3.9,1.6,2.2,2.2,1.6,G)+bx(3.9,6.1,1.6,2.2,2.2,1.6,G)];}
};
var GROUP={Manage:"drawing",Structure:"rcc",Finishing:"paint",Interior:"wardrobe",MEP:"solar",Custom:"custom"},done={};
window.epIcon=function(key){
  key=GROUP[key]||key;if(!I[key])key="custom";
  if(!done[key]){var p=I[key]();done[key]='<svg class="i3" viewBox="2 2 44 38.5" aria-hidden="true"><ellipse cx="24" cy="29.5" rx="20" ry="9.5" fill="#14233d" opacity=".07"/><g>'+p[0]+'</g><g class="mv">'+p[1]+"</g></svg>";}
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
  sec.firstChild.setAttribute("aria-expanded",on);
  if(save){if(on)open[sec.dataset.grp]=1;else delete open[sec.dataset.grp];try{localStorage.setItem("ep-menu",JSON.stringify(open));}catch(e){}}
}
/* the group that holds the page in view is always open */
window.epNavShow=function(nav){
  var c=nav.querySelector('.nav-item[aria-current="true"]'),sec=c&&c.closest(".nav-sec");
  if(sec&&!sec.classList.contains("on"))set(sec,true);
  if(c&&c.offsetParent){var t=c.getBoundingClientRect(),n=nav.getBoundingClientRect();if(t.top<n.top||t.bottom>n.bottom)nav.scrollTop+=t.top-n.top-n.height/3;}
};

/* now and then one picture in view makes a small hop */
var calm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)");
setInterval(function(){
  if(document.hidden||calm&&calm.matches)return;
  var a=[].filter.call(document.querySelectorAll(".sb-nav .i3,.launch .i3"),function(e){if(!e.getClientRects().length)return false;var r=e.getBoundingClientRect();return r.top>0&&r.bottom<innerHeight&&r.left>=0;});
  var e=a[Math.random()*a.length|0];if(!e)return;
  e.classList.add("hop");setTimeout(function(){e.classList.remove("hop");},900);
},2600);

var st=document.createElement("style");
st.textContent=`
.i3{display:block;width:100%;height:100%;overflow:visible}
.i3 .mv{transition:transform .28s cubic-bezier(.3,1.5,.5,1)}
.i3.hop .mv{animation:i3hop .85s ease-in-out}
@keyframes i3hop{0%,100%{transform:none}35%{transform:translateY(-4px)}60%{transform:none}78%{transform:translateY(-1.5px)}}
@keyframes i3drop{from{opacity:0;transform:translateY(-12px)}}
@keyframes i3bob{50%{transform:translateY(-2.4px)}}
.pl{flex:none;display:block;width:44px;height:38px;padding:1px 2px;border-radius:10px;background:linear-gradient(#f7f9fc,#dfe7f1);box-shadow:0 2px 0 #aebbd0,0 4px 8px rgba(5,12,28,.28)}

.shell{grid-template-columns:276px 1fr}
.sb-nav{padding:12px 11px 16px;background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.028) 1px,transparent 1px);background-size:22px 22px;scrollbar-color:rgba(255,255,255,.22) transparent}
body.nav-open .calc-fab{display:none}
.sb-nav .nav-item{gap:12px;padding:5px 8px 6px 7px;border-radius:12px;margin:0 0 3px;color:#d5deec;min-height:50px;position:relative}
.sb-nav .nav-item .nm{font-size:14px;font-weight:600;white-space:normal;line-height:1.25;overflow:visible}
.sb-nav .nav-item:hover{background:rgba(255,255,255,.08)}
.sb-nav .nav-item:hover .mv,.launch:hover .mv,.nav-head:hover .mv{transform:translateY(-3px)}
.sb-nav .nav-item:active .pl,.nav-head:active .pl{transform:translateY(2px);box-shadow:0 0 0 #aebbd0,0 1px 3px rgba(5,12,28,.3)}
.sb-nav .nav-item[aria-current="true"]{background:#f3e3c4;color:#22304b;box-shadow:0 3px 0 #c9a566,0 7px 14px rgba(5,12,28,.25)}
.sb-nav .nav-item[aria-current="true"] .nm{font-weight:700}
.sb-nav .nav-item[aria-current="true"] .mv{animation:i3bob 2.8s ease-in-out infinite}
.sb-nav .nav-item[aria-current="true"] .nav-del{color:#8a5a2a;opacity:1}
.sb-nav .nav-home{min-height:64px;padding:8px 12px 9px 9px;margin-bottom:12px;border-radius:15px;background:linear-gradient(#f2bd5c,#e5a238);color:#2a1c00;box-shadow:0 4px 0 #a86f17,0 9px 18px rgba(5,12,28,.28)}
.sb-nav .nav-home:hover{background:linear-gradient(#f5c66d,#e8a842);color:#2a1c00}
.sb-nav .nav-home[aria-current="true"]{background:linear-gradient(#f2bd5c,#e5a238);color:#2a1c00;box-shadow:0 4px 0 #a86f17,0 9px 18px rgba(5,12,28,.28)}
.sb-nav .nav-home .nm{font-size:16.5px;font-weight:700}
.sb-nav .nav-home .pl{width:58px;height:48px;background:linear-gradient(#fffaf0,#fbe8c5);box-shadow:0 2px 0 #c98a2a}
.nav-sec{margin-bottom:10px;border-radius:15px;background:rgba(6,14,32,.3)}
.nav-head{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:7px 12px 8px 9px;border:0;border-radius:15px;cursor:pointer;font-family:inherit;text-align:left;color:#fff;background:linear-gradient(color-mix(in srgb,var(--navy) 78%,#8fb0e0),color-mix(in srgb,var(--navy) 94%,#8fb0e0));box-shadow:0 4px 0 color-mix(in srgb,var(--navy) 55%,#050b18),0 8px 16px rgba(5,12,28,.26);position:relative;z-index:1;transition:transform .12s,box-shadow .12s}
.nav-head:active{transform:translateY(3px);box-shadow:0 1px 0 color-mix(in srgb,var(--navy) 55%,#050b18),0 3px 6px rgba(5,12,28,.26)}
.nav-head .pl{width:50px;height:42px}
.nav-head .gt{flex:1;min-width:0;line-height:1.2}.nav-head .gt b{display:block;font-size:15px;font-weight:700}
.nav-head .gt small{display:block;font-size:12px;color:#c8d6ec;margin-top:2px}
.nav-head .ch{width:20px;height:20px;flex:none;transition:transform .22s}.nav-sec.on .ch{transform:rotate(180deg)}
.nav-body{display:none;padding:10px 6px 6px}.nav-sec.on .nav-body{display:block}
.nav-sec.play .nav-body .nav-item{animation:navin .3s ease-out backwards}
.nav-sec.play .nav-body .mv{animation:i3drop .42s cubic-bezier(.3,1.4,.5,1) .12s backwards}
.nav-sec.play .nav-item:nth-child(2){animation-delay:.03s}.nav-sec.play .nav-item:nth-child(3){animation-delay:.06s}.nav-sec.play .nav-item:nth-child(4){animation-delay:.09s}.nav-sec.play .nav-item:nth-child(5){animation-delay:.12s}.nav-sec.play .nav-item:nth-child(n+6){animation-delay:.15s}
@keyframes navin{from{opacity:0;transform:translateX(-10px)}}
.sb-nav .nav-addcat{border:1px dashed rgba(255,255,255,.28);margin-top:4px}
.nav-head:focus-visible,.sb-nav .nav-item:focus-visible,.launch:focus-visible{outline:3px solid #ffd98a;outline-offset:2px}

.home-sec-t{font-family:inherit;font-size:17px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--ink);margin:10px 2px 0}
.launch-grid{display:block}
.lg-t{font-size:14px;font-weight:700;color:var(--ink-soft);margin:12px 2px 8px}
.lg-r{display:grid;grid-template-columns:repeat(auto-fill,minmax(116px,1fr));gap:12px 10px}
.launch{flex-direction:column;justify-content:flex-start;gap:7px;padding:10px 6px 11px;border:1px solid #dbe3ee;border-radius:15px;text-align:center;color:var(--ink);background:linear-gradient(#fff,#f3f6fb);box-shadow:0 4px 0 #cbd6e5,0 8px 14px rgba(19,33,58,.07);transition:transform .12s,box-shadow .12s}
.launch:hover{transform:translateY(-2px);border-color:#c3d0e2;box-shadow:0 6px 0 #cbd6e5,0 12px 18px rgba(19,33,58,.1)}
.launch:active{transform:translateY(3px);box-shadow:0 1px 0 #cbd6e5,0 2px 5px rgba(19,33,58,.1)}
.launch .li{width:76px;height:64px;background:none;border-radius:0}.launch .li svg.i3{width:100%;height:100%}
.launch .lt{width:100%;overflow:visible}.launch .lt .ln{font-size:13.5px;font-weight:600;white-space:normal;overflow:visible;line-height:1.3}
@media(max-width:820px){.shell{grid-template-columns:1fr}.sidebar{width:min(312px,88vw)}}
@media(max-width:640px){.lg-r{grid-template-columns:repeat(3,minmax(0,1fr));gap:11px 8px}.launch{padding:8px 4px 10px}.launch .li{width:68px;height:58px}.launch .lt .ln{font-size:13px;overflow-wrap:anywhere}}
@media(prefers-reduced-motion:reduce){.i3 .mv,.nav-sec .nav-item,.nav-sec .mv,.nav-head,.launch,.nav-head .ch{animation:none!important;transition:none!important}}
`;
document.head.appendChild(st);
})();
