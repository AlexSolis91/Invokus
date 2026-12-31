/* Repetir un duelo contra la computadora a partir de su semilla y de lo que decidió el jugador. Lo usan el juego (para apuntar) y la bóveda del servidor (para comprobar antes de pagar).
   Cada decisión se guarda como su lugar en la lista de opciones: una jugada que el motor no ofreció no se puede escribir */
(function(raiz){
const nodo=typeof module!=='undefined'&&module.exports,Motor=nodo?require('./motor.js'):raiz.Motor,Rival=nodo?require('./rival.js'):raiz.Rival,Mazos=nodo?require('./mazos.js'):raiz.Mazos;
const MUESTRAS=3,MAX=1500;
/* Respuesta → número(s); -1 si no está entre las opciones */
function apunta(q,x){
 if(q.q==='accion')return q.ops.findIndex(o=>o.t===x.t&&o.id===x.id&&o.a===x.a&&o.modo===x.modo&&o.h===x.h);
 if(q.q==='elegir')return x.map(i=>q.ops.indexOf(i));
 if(q.q==='si')return x?1:0;
 return q.ops.findIndex(o=>o.v===x)}
/* Número(s) → respuesta; undefined si no se vale */
function lee(q,n){const vale=i=>Number.isInteger(i)&&i>=0&&i<q.ops.length;
 if(q.q==='elegir'){if(!Array.isArray(n)||!n.every(vale)||new Set(n).size!==n.length||n.length>q.max||n.length<q.min)return;return n.map(i=>q.ops[i])}
 if(q.q==='si')return n===1?true:n===0?false:undefined;
 if(!vale(n))return;return q.q==='accion'?q.ops[n]:q.ops[n].v}
const delRival=(E,q)=>Rival.contestar(E,q,{muestras:MUESTRAS});
/* mio, rival: mazos con {cartas}. Los dos lados del juego arman el duelo aquí, para que salga igual */
const crea=(mio,rival,semilla,heroe)=>Motor.crear([Mazos.lista(mio,'mezcla'),Mazos.lista(rival,'mezcla')],semilla,undefined,[heroe]);
/* Devuelve quién ganó (0 el jugador, 1 el rival, -1 empate), o null si las decisiones no sirven o no llegan al final.
   juega(E,q): si se da, decide ella en vez de `resp`, que se va llenando (para las pruebas) */
function repite({mio,rival,semilla,heroe,resp},juega){if(!juega&&resp.length>MAX)return null;const E=crea(mio,rival,semilla,heroe),g=Motor.partida(E);let r=g.next(),n=0;
 while(!r.done){const q=r.value;if(!q.q){r=g.next();continue}let x;
  if(q.j===1)x=delRival(E,q);else{if(juega)resp.push(apunta(q,juega(E,q)));if(n>=resp.length)return null;x=lee(q,resp[n++]);if(x===undefined)return null}
  r=g.next(x)}
 return n===resp.length?E.fin.gana:null}
const api={apunta,lee,delRival,crea,repite,MAX};
if(nodo)module.exports=api;else raiz.Repeticion=api;
})(typeof window!=='undefined'?window:globalThis);
