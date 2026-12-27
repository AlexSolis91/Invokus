/* Pantalla completa y giro horizontal. Dentro del marco del duelo se lo pide a la página del tablero */
const COMPLETA=(()=>{
const R=document.documentElement,D=document,marco=parent!==window,pide=R.requestFullscreen||R.webkitRequestFullscreen,modo=matchMedia('(display-mode: fullscreen)');
const llena=()=>!!(D.fullscreenElement||D.webkitFullscreenElement)||marco&&modo.matches;
const instalada=!llena()&&(modo.matches||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true),iphone=/iPhone|iPod/.test(navigator.userAgent);
const puede=()=>!instalada&&!!pide&&(D.fullscreenEnabled??D.webkitFullscreenEnabled??false),tactil=()=>matchMedia('(pointer:coarse)').matches;
async function entra(){try{await pide.call(R,{navigationUI:'hide'})}catch{return}try{await screen.orientation.lock('landscape')}catch{/* en computadora no hay giro */}}
const sale=()=>(D.exitFullscreen||D.webkitExitFullscreen).call(D);
function alterna(){if(marco)parent.postMessage({konvokus:'completa'},'*');else if(llena())sale();else entra()}
function pinta(){const l=llena(),t=l?'Salir de pantalla completa':'Pantalla completa';D.querySelectorAll('[data-completa]').forEach(b=>{b.hidden=!puede();b.title=t;b.setAttribute('aria-label',t);b.setAttribute('aria-pressed',l);const s=b.querySelector('span');if(s)s.textContent=t})}
D.addEventListener('click',e=>{if(e.target.closest?.('[data-completa]'))alterna();else if(e.target.closest?.('[data-gira]'))entra()});
for(const e of ['fullscreenchange','webkitfullscreenchange'])D.addEventListener(e,pinta);modo.addEventListener?.('change',pinta);
D.querySelectorAll('[data-gira]').forEach(b=>b.hidden=!(puede()&&screen.orientation?.lock&&tactil()));pinta();
return {entra,alterna,pinta,conviene:()=>puede()&&tactil()&&!llena(),nota:()=>iphone&&!instalada?'<p class="nota">En iPhone, para jugar a pantalla completa: Compartir → Agregar a inicio.</p>':''}})();
if(location.protocol.startsWith('http')&&parent===window){const l=document.createElement('link');l.rel='manifest';l.href='juego.webmanifest';document.head.append(l)}
