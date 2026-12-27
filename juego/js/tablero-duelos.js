/* Duelos reales del tablero: arma el mazo de cada rival y abre el juego (../juego) encima del mapa. */
const DUELOS=(()=>{
const EN=new Set(Mazos.MAZOS.flatMap(m=>m.cartas.map(c=>c[0]))),C=n=>CARTAS.find(c=>c.nombre===n),costo=c=>+c.costo||3;
// nivel 0: niebla y duelo (20 Comunes) · 1: élite (22, mezcla hasta Rara) · 2: jefe (26, mezcla hasta Secreta)
const NIVEL={niebla:0,duelo:0,fijo:0,elite:1,jefe:2},NOMBRE=['Rival','Rival de élite','Jefe'];
function mazo(n,nivel){const s=C(n),total=[20,22,26][nivel],mon=[13,14,17][nivel],caras=[4,5,7][nivel];
 const valor=c=>{let h=0;for(const x of n+c.nombre)h=(h*31+x.charCodeAt(0))>>>0;return (c.elemento===s.elemento?3:0)+(c.raza===s.raza?3:0)+(c.clase===s.clase?1:0)+h%100/40};
 const L=[[n,costo(s)>=9?2:3]],suma=f=>L.reduce((a,[x,k])=>a+(f(C(x))?k:0),0),pon=(c,k)=>{if(k>0)L.push([c.nombre,k])};
 const ms=CARTAS.filter(c=>c.tipo==='monstruo'&&EN.has(c.nombre)&&c!==s).sort((a,b)=>valor(b)-valor(a));
 for(const c of ms.filter(c=>costo(c)<=3)){if(suma(x=>costo(x)<=3)>=7)break;pon(c,Math.min(3,8-suma(x=>costo(x)<=3)))} // primeros turnos
 for(const c of ms){const falta=mon-suma(x=>x.tipo==='monstruo');if(falta<=0)break;if(L.some(x=>x[0]===c.nombre))continue;const k=Math.min(costo(c)>=7?1:2,falta);if(costo(c)>=7&&suma(x=>costo(x)>=7)+k>caras)continue;pon(c,k)}
 // Reliquias y Hechizos: los del mazo del juego que más se parece
 const pares=Mazos.MAZOS.filter(m=>!['arsenal','reliquiario'].includes(m.id)).map(m=>[m.cartas.reduce((a,[x,k])=>a+(C(x).tipo==='monstruo'?valor(C(x))*k:0),0)/m.cartas.reduce((a,c)=>a+c[1],0),m]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 const ap=[...new Set(pares.flatMap(m=>m.cartas.map(c=>c[0]).filter(x=>C(x).tipo!=='monstruo')))];for(const x of ap){const falta=total-suma(()=>1);if(falta<=0)break;pon(C(x),Math.min(2,falta))}
 return {nombre:n,rareza:nivel?null:0,cartas:L.map(([x,k],i)=>nivel===0?[x,k]:[x,k,nivel===2?(i?2:3):(i?0:1)])}}
let marco=null,avisa=null,cada=null;
/* Duelo rápido: el menú de mazos en el mismo marco, para no cambiar de página y que el audio siga encendido */
let cierra=null;const abreMarco=(titulo,src)=>{marco=document.createElement('iframe');marco.id='duelo';marco.title=titulo;marco.allow='autoplay *; fullscreen *';marco.src=src;document.body.append(marco);marco.onload=()=>marco?.focus()};
function rapido(){BANDA.pausa();return new Promise(r=>{cierra=r;abreMarco('Duelo rápido','duelo.html#rapido')})}
addEventListener('message',e=>{if(marco&&e.source===marco.contentWindow){if(e.data?.konvokus==='completa')return COMPLETA.alterna();if(e.data?.konvokus==='portada'&&cierra){const r=cierra;marco.remove();marco=cierra=null;volumen();BANDA.sigue();return r()}}if(!marco||e.source!==marco.contentWindow||e.data?.konvokus!=='duelo')return;if(e.data.sigue)return cada?.(e.data.gana);const r=avisa,m=marco;marco=avisa=null;volumen();BANDA.sigue();m.classList.add('sale');setTimeout(()=>m.remove(),window.RAPIDO?0:350);r(e.data.gana)});
/* serie(g): si se da, hay revancha automática y se llama al terminar cada duelo; al volver al mapa la promesa da null.
   Devuelve 0 si ganas, 1 si pierdes o te rindes, -1 si empatan */
/* D: el duelista del mapa, si tiene nombre y cara propios; n es la carta principal de su mazo */
/* guia: duelo de práctica del tutorial, con los HP del rival */
function duelo(n,k,serie,D,guia){cada=serie;BANDA.pausa();if(window.RAPIDO&&!window.DUELO_AUTO){const g=guia||Math.random()<.6?0:1;serie?.(g);BANDA.sigue();return Promise.resolve(serie?null:g)}const v=NIVEL[k];
 return new Promise(r=>{avisa=r;abreMarco('Duelo contra '+(D?.n||n),'duelo.html#reto='+encodeURIComponent(JSON.stringify({guia,mio:guia?Mazos.MAZOS.find(m=>m.id==='inicial'):MAZO.paraDuelo(),yo:apodo(),cara:caraHeroe(),heroe:heroe(),rival:D?.n||n,caraRival:D?.img?'../imagenes/npc/'+D.img:'',cartas:mazo(n,v),auto:window.DUELO_AUTO||false,sigue:serie?PREMIOS.fijo.oro:0})))})}
return {duelo,rapido,mazo,NIVEL,NOMBRE,abierto:()=>!!marco}})();
