/* Reglas del oro, la plata y las cartas. Es la única copia: la usan el juego (sin cuenta) y la bóveda del servidor (con cuenta).
   Economia(D) recibe los datos de sobres y cofres. r() da un número al azar de 0 a 1.
   cartas: {nombre: [rareza de cada copia, de mejor a peor]}, hasta 3 copias */
(function(raiz){
const PRECIO_SOBRE=200;
/* nombre, % en sobres y Mercader, precio en plata, plata al reciclarla */
const RANGOS=[['Común',91,100,5],['Rara',8,800,25],['Dorada',.9,3000,75],['Secreta',.1,10000,150]];
/* Oro por victoria según la dificultad: fácil, moderado, difícil, muy difícil (números del usuario, 2026-12-31). Nunca se anuncia antes del duelo: es un misterio hasta ganar. El jefe paga más cuanto más lejos del Reino está su tierra. fijo: duelistas con revancha */
const PREMIOS={jefe:[300,325,350,375],elite:[25,30,35,40],duelo:[15,20,25,30],niebla:[15,20,25,30],fijo:[10,15,20,25]};
const premio=(k,dif,lejos)=>PREMIOS[k][k==='jefe'?Math.min(3,lejos??3):dif||0];
const sortea=d=>{let k=0;while(k<3&&d>=RANGOS[k][1])d-=RANGOS[k++][1];return k};
/* Suma una copia. Al llegar la cuarta se recicla la de menor rareza: la devuelve; si no, null */
function guarda(cartas,n,k){const l=cartas[n]=cartas[n]||[];l.push(k);l.sort((a,b)=>b-a);return l.length>3?l.pop():null}
function Economia(D){
 /* Saca de L una carta al azar según su porcentaje */
 function saca(L,r){let x=r*L.reduce((a,n)=>a+D.peso[n],0),i=0;while(i<L.length-1&&x>=D.peso[L[i]])x-=D.peso[L[i++]];return L.splice(i,1)[0]}
 /* Abre un sobre: 5 cartas distintas, cada una con su sorteo de rareza */
 function sobre(cartas,r){const L=[...cartas],o=[];for(let i=0;i<5;i++){const n=saca(L,r());o.push({n,k:sortea(r()*100)})}return o.sort((a,b)=>a.k-b.k)}
 /* Mercader: las 5 cartas del turno v (cambia cada 8 horas). Con la misma semilla siempre salen las mismas */
 function surtido(semilla,v){let x=(semilla^Math.imul(v,2654435761))>>>0;const r=()=>{x=(x+0x6D2B79F5)>>>0;let q=Math.imul(x^x>>>15,1|x);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296},L=[...D.venta],o=[];
  for(let i=0;i<5;i++){const n=saca(L,r());o.push({n,k:sortea(r()*100)})}
  /* Un sorteo más: puede entrar una exclusiva del Mercader en lugar de otra que no sea Anubis */
  let d=r()*100;const n=Object.keys(D.feria).find(n=>(d-=D.feria[n])<0),i=Math.floor(r()*5),k=sortea(r()*100);if(n)o[D.soloMercader.includes(o[i].n)?(i+1)%5:i]={n,k,x:true};
  return o}
 /* Cofre del jefe: una carta o null. Primero sale la carta y luego su rareza */
 function cofre(jefe,r){const C=D.cofres[jefe];if(!C)return null;const L=[...(C.deidades||[]).map(c=>[c,D.deidad/C.deidades.length]),...C.cartas];let x=r()*100,c=null;for(const [k,p] of L){if(x<p){c=k;break}x-=p}if(!c)return null;let k=0,q=r()*100;while(k<3&&q>=D.rarezaJefe[k])q-=D.rarezaJefe[k++];return {c,k}}
 return {saca,sobre,surtido,cofre}}
const api={Economia,PRECIO_SOBRE,RANGOS,PREMIOS,premio,sortea,guarda};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else Object.assign(raiz,{ECONOMIA:api});
})(typeof window!=='undefined'?window:globalThis);
