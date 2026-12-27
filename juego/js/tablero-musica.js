/* Música de los mapas. Cada pista trae 1.5 s extra al final (su principio repetido): ahí entra la copia nueva y no se nota la repetición.
   Al viajar se cruzan las dos pistas; en un duelo se pausa y al volver sigue donde iba. */
const BANDA=(()=>{
const VIAJE=1600,TOPE=.8;let mapa=null,vol=.5,quieta=false,actual=null,tic=null,espera=false;const donde={};
const pon=a=>a.volume=Math.min(1,Math.max(0,a.k*vol*TOPE));
/* Sube o baja el volumen propio de una pista en ms */
function lleva(a,meta,ms,fin){clearInterval(a.sube);const de=a.k,t0=performance.now();a.sube=setInterval(()=>{const x=Math.min(1,(performance.now()-t0)/ms);a.k=de+(meta-de)*x;pon(a);if(x===1){clearInterval(a.sube);fin?.()}},30)}
const calla=(a,ms)=>{a.fuera=true;clearTimeout(a.vuelta);lleva(a,0,ms,()=>{a.pause();a.removeAttribute('src')})};
const nueva=m=>{const a=new Audio(`../sonidos/musica/mapas/${m}.mp3`);a.preload='auto';a.k=0;a.m=m;pon(a);a.onerror=()=>{if(a===actual)actual=null};return a};
/* Vigila el final de la pista: deja lista la copia siguiente y la suelta justo en el punto de repetición */
function vigila(a){const c=PISTAS_MAPA[a.m].ciclo;a.ontimeupdate=()=>{const f=c-a.currentTime;if(a.fuera||f>8)return;a.sig??=nueva(a.m);if(!a.vuelta&&f<1.2)a.vuelta=setTimeout(()=>releva(a),Math.max(0,f*1000))};a.onended=()=>{if(a===actual&&!a.fuera){actual=null;donde[a.m]=0;arranca()}}}
/* La copia arranca muda, corrige su retraso cambiando un poco la velocidad y luego se cruzan; así no se pierde el compás */
function releva(a){if(a.fuera||a!==actual)return;if(a.paused||a.currentTime<PISTAS_MAPA[a.m].ciclo-1){a.vuelta=0;return}const b=a.sig,c=PISTAS_MAPA[a.m].ciclo;b.play().catch(()=>{});let n=0;
 const t=setInterval(()=>{if(a.fuera||a!==actual){clearInterval(t);b.pause();return}const d=a.currentTime-c-b.currentTime,fin=a.currentTime-c>.75||a.ended;b.preservesPitch=false;b.playbackRate=fin?1:1+Math.max(-.6,Math.min(.9,d*6));if(b.currentTime>0&&(fin||Math.abs(d)<.008&&++n>3)){clearInterval(t);b.playbackRate=1;b.desfase=d;actual=b;vigila(b);lleva(b,1,450);calla(a,450)}},25)}
function abre(m,seg,ms){const a=nueva(m);if(seg)a.currentTime=seg;actual=a;vigila(a);a.play().then(()=>{espera=false;if(!a.fuera)lleva(a,1,ms)}).catch(()=>{if(a===actual){actual=null;espera=true}})}
/* El navegador no deja sonar nada hasta el primer clic: se reintenta ahí */
const arranca=()=>{if(!mapa||quieta||document.hidden||!vol||actual)return;abre(mapa,donde[mapa]||0,1200)};
const guarda=()=>{if(actual)donde[actual.m]=actual.currentTime%PISTAS_MAPA[actual.m].ciclo};
const para=ms=>{if(!actual)return;guarda();const a=actual;actual=null;calla(a,ms)};
for(const e of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,()=>{if(espera)arranca()},true);
document.addEventListener('visibilitychange',()=>document.hidden?para(60):arranca());
return {mapa(m){if(m===mapa||!PISTAS_MAPA[m])return;para(VIAJE);mapa=m;arranca()},
 volumen(v){vol=v;if(!v)para(200);else if(actual)pon(actual);else arranca()},
 pausa(){quieta=true;para(700)},sigue(){quieta=false;arranca()},
 estado:()=>({mapa,espera,quieta,vol,en:actual&&{m:actual.m,t:actual.currentTime,v:actual.volume,p:actual.paused}}),salta(t){if(actual)actual.currentTime=t}}})();
