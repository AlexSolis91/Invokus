/* Portada: el campo de batalla difuminado con niebla, el logotipo y las opciones. ?jugar la salta (pruebas) */
const PORTADA=(()=>{
let tocado=false;
const FONDO=['vista','barra','misiones','mini','tirada','region'];
const salta=()=>PRUEBA||location.search==='?jugar';
const chispas=()=>Array.from({length:24},(_,i)=>`<i style="left:${(i*37+11)%100}%;--t:${8+i*13%9}s;--r:${-(i*1.7%16)}s;--d:${(i*29%90)-45}px;--s:${2+i%4}px"></i>`).join('');
/* Termina cuando el jugador entra al mapa */
function abre(){return new Promise(entra=>{const p=$('portada'),mia=!!G.nombre;
 p.className='';p.innerHTML=`<div class="campo-b"></div><div class="nieblas"><i></i><i></i><i></i></div><div class="luces">${chispas()}</div>
 <div class="centro"><h1>${LOGO}</h1><p class="toca">Toca para comenzar</p><p class="lema">Recorre los reinos. Reúne tus cartas. Vence a sus jefes.</p><nav class="menu">
 <button class="principal" data-k="entra">${mia?'Continuar':'Comenzar aventura'}</button>${mia?`<p class="mia"></p>`:''}
 ${mia?'<button data-k="nueva">Nueva partida</button>':''}<button data-k="rapido">Duelo rápido</button><button data-k="ajustes">Configuración</button></nav></div><button class="completa" data-completa>${ico('completa')}<span>Pantalla completa</span></button>`;
 if(mia)p.querySelector('.mia').textContent=`${apodo()} · Nivel ${nivel()} · ${T().nombre}`;
 p.hidden=false;document.body.classList.add('en-portada');FONDO.forEach(i=>$(i).inert=true);
 const cierra=()=>{document.body.classList.remove('en-portada');FONDO.forEach(i=>$(i).inert=false);p.classList.add('sale');centra(true);setTimeout(()=>{p.hidden=true;p.replaceChildren();p.classList.remove('sale')},window.RAPIDO?0:550);entra()};
 const H={entra:cierra,rapido:()=>{p.inert=true;DUELOS.rapido().then(()=>{p.inert=false;p.querySelector('.principal').focus({preventScroll:true})})},ajustes:()=>$('bAjustes').onclick(),nueva:async()=>{if(await ventana('<h2>¿Empezar de nuevo?</h2><p>Perderás tus cartas, tus fichas y tu avance. No se puede deshacer.</p>',[['Cancelar',1],['Empezar de nuevo']])===1){if(G.quieto)VIDA.prende();G=NUEVO();G.fantasma=2;guarda();renueva();pinta();cierra()}}};
 p.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if($('velo').hidden)H[b.dataset.k]()});const listo=()=>{p.classList.remove('espera');p.querySelector('.principal').focus({preventScroll:true})};COMPLETA.pinta();
 /* El navegador solo deja sonar y ocupar la pantalla después de un toque: si hace falta, se pide aquí, una sola vez */
 if(tocado)return listo();p.classList.add('espera');Sonido.enciende().then(ok=>{if(tocado)return;if(ok&&!COMPLETA.conviene()){tocado=true;return listo()}
  p.classList.add('pide');const va=e=>{if(e.key==='Tab')return;removeEventListener('click',va,true);removeEventListener('keydown',va,true);e.preventDefault();e.stopPropagation();tocado=true;p.classList.remove('pide');if(COMPLETA.conviene())COMPLETA.entra();suena('boton');listo()};addEventListener('click',va,true);addEventListener('keydown',va,true)})})}
return {abre,salta}})();
