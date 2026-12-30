/* Tutorial guiado por Galek. G.tuto: 0 sin empezar, 1 lanzar el dado, 2 duelo de práctica, 3 recorrido por la pantalla, 9 terminado */
const TUTO=(()=>{
const GUIA=()=>NPCS.galek,COFRE=57,DADO=1; // el cofre de al lado: el de 3 pasos lo ocupa un personaje de misión
const enInicio=()=>G.m==='reino'&&G.c===TABLEROS.reino.inicio,hay=()=>TABLEROS.reino.casillas[COFRE]?.t==='cofre';
/* Primera tirada: siempre sale 1 y lleva al cofre, para que nadie empiece con un duelo sin explicación */
const tirada=()=>G.tuto===1&&enInicio()&&hay()?{n:DADO,a:COFRE}:null;
const hasta=f=>new Promise(r=>{const v=()=>f()?r():setTimeout(v,120);v()});
/* Ilumina una parte de la pantalla con su explicación. toca: el botón que hay que tocar para seguir; si falta, hay un botón «Siguiente» */
function senala(sel,texto,toca){return new Promise(fin=>{const e=document.querySelector(sel),bt=toca&&document.querySelector(toca);if(!e||!e.getClientRects().length)return fin();const d=document.createElement('div');d.id='guia';d.setAttribute('role','dialog');d.setAttribute('aria-label','Tutorial');
 d.innerHTML=`<div class="sombra"></div><div class="aro"></div><div class="globo"><img src="${retrato(GUIA())}" alt=""><p>${texto}</p>${toca?'':'<button class="op f">Siguiente</button>'}</div>`;document.body.append(d);const [so,aro,gl]=d.children;
 const pon=()=>{const r=e.getBoundingClientRect(),x=Math.max(4,r.left-9),y=Math.max(4,r.top-9),X=Math.min(innerWidth-4,r.right+9),Y=Math.min(innerHeight-4,r.bottom+9),W=gl.offsetWidth,H=gl.offsetHeight;aro.style.cssText=`left:${x}px;top:${y}px;width:${X-x}px;height:${Y-y}px`;
  so.style.clipPath=`path(evenodd,"M0 0H${innerWidth}V${innerHeight}H0ZM${x} ${y}V${Y}H${X}V${y}Z")`;
  const abajo=innerHeight-Y-18>=H,arriba=y-18>=H,ty=abajo?Y+16:arriba?y-H-16:Math.max(12,Math.min(innerHeight-H-12,(y+Y-H)/2)),tx=abajo||arriba?(x+X-W)/2:innerWidth-X>x?X+16:x-W-16;gl.style.left=Math.max(12,Math.min(innerWidth-W-12,tx))+'px';gl.style.top=ty+'px'};
 pon();const t=setInterval(pon,200),quita=()=>{clearInterval(t);if(bt){bt.removeEventListener('pointerdown',quita,true);bt.removeEventListener('click',quita,true)}d.remove();fin()};
 if(bt){bt.addEventListener('pointerdown',quita,true);bt.addEventListener('click',quita,true);bt.focus({preventScroll:true})}else{const b=d.querySelector('button');b.onclick=quita;b.focus({preventScroll:true})}})}
const paso=n=>{G.tuto=n;guarda()};
async function practica(){const N=GUIA();if(await platica(N,'<p>«En los caminos te van a retar. Practica conmigo: empiezo con 300 HP y te voy diciendo qué hacer.»</p><p class="nota">Este duelo no da premios ni quita nada.</p>',[['Comenzar práctica',1],['Saltar la práctica']]))return;
 for(;;){const g=await DUELOS.duelo('Kogarashi','duelo',null,{n:'Galek',img:GUIA().img},{hp:300});if(g===0){await platica(N,'<p>«¡Bien jugado! Con otros rivales serán 1000 HP, así que cuida tu mana y arma un buen mazo.»</p>',[['Continuar',1]]);return}
  if(await platica(N,'<p>«No pasa nada, para eso es la práctica. ¿Lo intentamos otra vez?»</p>',[['Otra vez',1],['Seguir adelante']]))return}}
async function recorrido(){const chica=$('misiones').hidden;
 await senala('.fichas','El oro se gana en duelos, cofres y misiones de pelear: con 200 compras un sobre de 5 cartas. La plata sale de las misiones de explorar y sirve para comprar cartas sueltas.');
 await senala(chica?'#bMisiones':'#misiones','Habla con los personajes del mapa para recibir misiones. Aquí ves las que llevas; puedes tener 3 a la vez. Toca una y la brújula te dirá hacia dónde ir.');
 await senala('#bMazos','Aquí armas tu mazo con las cartas que consigas: de 20 a 30 cartas.');
 await senala('#bMapa','Con este botón ves el mapa completo. Las casillas verdes con espiral son pasadizos a otras tierras.');
 await platica(GUIA(),'<p>«Eso es todo. Con el oro, busca al Mercader en las casillas naranjas. Cuidado con las coronas rojas: ahí esperan los jefes. Y si necesitas trabajo, aquí me encuentras, junto a la plaza.»</p>',[['¡A la aventura!',1]])}
/* repetir: desde Configuración; no mueve al personaje */
async function corre(repetir){if(!repetir&&(G.tuto===9||PRUEBA))return;const bloquea=x=>{libre=!x;$('dado').disabled=x};const pega=repetir?2:G.tuto||0;
 if(repetir||!pega){bloquea(true);const no=await platica(GUIA(),repetir?'<p>«¿Repasamos lo básico? Un duelo de práctica y un vistazo a la pantalla.»</p>':'<p>«Cara nueva en Libanus. Soy Galek. Antes de que cruces esa puerta, ¿te enseño cómo moverte por estos reinos? Son unos minutos.»</p>',[[repetir?'Sí, repasemos':'Enséñame',1],[repetir?'Ahora no':'Ya sé jugar']]);bloquea(false);if(no){if(!repetir)paso(9);return}if(!repetir)paso(1)}
 if(!repetir&&G.tuto===1){if(tirada()){await senala('#tirada','Lanza el dado para avanzar. Si hay varios caminos, tú eliges a dónde llegar.','#dado');await hasta(()=>G.tiros&&!enInicio()&&libre&&$('velo').hidden);bloquea(true);await platica(GUIA(),'<p>«¡Un cofre! Cada casilla guarda algo: cofres, duelos, personajes, sorpresas… y en la niebla, a veces, un rival.»</p>',[['Continuar',1]])}paso(2)}
 bloquea(true);if(repetir||G.tuto===2){await practica();if(!repetir)paso(3)}
 await recorrido();if(!repetir)paso(9);bloquea(false)}
return {corre,tirada,senala}})();
