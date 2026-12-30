/* Duelo online, lado del jugador: arma el estado que dibuja la pantalla con lo que manda el servidor.
   Las cartas que no se deben ver (la mano y el mazo del rival y el orden del mazo propio) nunca llegan: en su lugar hay cartas vacías */
(function(raiz){
'use strict';
const nada=n=>Array.from({length:n},()=>({id:'?',n:'',r:0,dueno:0,gen:false,f:null}));
/* PJ: los personajes; heroes: [el mío, el del rival] */
function nuevo(heroes,PJ){return {cartas:new Map(),E:{heroe:heroes.map(h=>PJ[h]||null),sem:0,uid:0,alFinal:[],num:1,turno:0,fase:'inicio',usos:{},partida:{},invocados:[0,0],fin:null,j:[0,1].map(()=>({hp:0,mana:0,mazo:[],mano:[],tumba:[],m:Array(5).fill(null),a:Array(5).fill(null)}))}}}
/* Una carta es siempre el mismo objeto: la pantalla lo guarda en cada pieza */
function pon(R,c){const v=R.cartas.get(c.id);if(v){if(v.f&&c.f){for(const k in v.f)if(!(k in c.f))delete v.f[k];Object.assign(v.f,c.f);const f=v.f;Object.assign(v,c);v.f=f}else Object.assign(v,c);return v}R.cartas.set(c.id,c);return c}
function aplica(R,p){const E=R.E,de=id=>id?R.cartas.get(id):null;for(const c of p.c||[])pon(R,c);for(const c of p.v?.cartas||[])pon(R,c);
 if(p.g)Object.assign(E,p.g);if(p.z)p.z.forEach((z,s)=>{const {mazo,mano,tumba,m,a,...o}=z,j=E.j[s];for(const k in j)if(!(k in z))delete j[k];Object.assign(j,o);j.mazo=nada(mazo);j.mano=s?nada(mano):mano.map(de);j.tumba=tumba.map(de);j.m=m.map(de);j.a=a.map(de)});return E}
const api={nuevo,aplica,pon};if(typeof module!=='undefined')module.exports=api;else raiz.Remoto=api;
})(typeof window!=='undefined'?window:globalThis);
