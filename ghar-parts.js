/* Parts of a house that a visitor can change on the turning house (/ghar): the names, the looks, and the short code
   that goes along in the inquiry link (x=ws-rg-vw), which the owner's answer page reads back.
   No amount stands here. */
(function(){
"use strict";
var G=[
 {k:"w",n:"भित्ता",o:[["s","सेतो","#f4f1ea"],["c","क्रिम","#ead9b8"],["p","पिच","#e9b98f"],["y","पहेँलो","#d8a45a"],["g","हल्का हरियो","#b9cfc0"],["b","हल्का नीलो","#b3c6d4"],["r","इँटा रङ","#a7543c"]]},
 {k:"r",n:"रेलिङ",o:[["s","स्टिल","#b4bbbf"],["g","सिसा","#bfe0ea"],["i","फलाम","#1d2124"]]},
 {k:"v",n:"झ्याल ढोका",o:[["w","सेतो UPVC","#f6f6f3"],["a","कालो एल्युमिनियम","#23282b"],["k","काठ","#8a5630"]]},
 {k:"e",n:"मोहडा",o:[["b","इँटा","#a0563f"],["p","पोखरेली ढुङ्गा","#96958f"],["n","सादा","#efe5d2"]]},
 {k:"o",n:"छाना",o:[["t","रातो टायल","#a65236"],["d","कालो टायल","#474c50"],["c","नीलो जस्ता","#3a76a8"],["g","हरियो जस्ता","#41785a"]]}];
function opt(k,c){for(var i=0;i<G.length;i++)if(G[i].k===k)for(var j=0;j<G[i].o.length;j++)if(G[i].o[j][0]===c)return G[i].o[j];return null;}
// what can be changed on a house: a house of one storey may have no railing, a flat roof has nothing to change, the Newar house stays as it is
function has(m,f){
  if(!m||m==="newa"||!/^(box|classic|corner|curve|dachib|frameb|jaali|jasta|louver|narrow|open|pasal|porch|prerak|rang|roundb|sada|shutter|slope|slopet|stoneb|terrace|towerb)$/.test(m))return "";
  return (/^(classic|dachib)$/.test(m)?"":"w")+(+f===1&&/^(box|corner|dachib|louver|open|sada|shutter|slope|slopet)$/.test(m)?"":"r")+"ve"+(/^(jasta|slope|slopet)$/.test(m)?"o":"");}
window.EP_PARTS={groups:G,opt:opt,has:has,
  // only the choices that this house can show
  fit:function(P,m,f){var h=has(m,f),q={};for(var k in P)if(h.indexOf(k)>=0&&opt(k,P[k]))q[k]=P[k];return q;},
  read:function(s){var P={};String(s||"").split("-").forEach(function(t){if(t.length===2&&opt(t[0],t[1]))P[t[0]]=t[1];});return P;},
  code:function(P){return G.filter(function(g){return P[g.k]&&opt(g.k,P[g.k]);}).map(function(g){return g.k+P[g.k];}).join("-");},
  words:function(P){return G.filter(function(g){return P[g.k]&&opt(g.k,P[g.k]);}).map(function(g){return[g.n,opt(g.k,P[g.k])[1]];});}};
})();
