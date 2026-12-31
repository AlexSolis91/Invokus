/* Cuenta con Google: la partida se guarda en la cuenta y se recupera en cualquier equipo.
   La copia del navegador sigue siendo la principal mientras se juega; aquí se sube cada minuto si cambió, al ocultar la página y al cerrar sesión.
   konvokus.nube = {uid, rev: última versión de la cuenta que conoce este navegador, sucio: hay avance sin subir, equipo} */
const NUBE=(()=>{
/* La misma ?v= de esta página, para no juntar una conexión vieja con un juego nuevo */
const VERSION=(document.currentScript?.src.match(/\?v=\d+/)||[''])[0];
const K='konvokus.nube',lee=k=>{try{return localStorage.getItem(k)}catch{return null}},pon=(k,v)=>{try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}};
const falsa=location.protocol==='file:'&&location.search.includes('nubefalsa'),hay=falsa||!!NUBE_CONFIG&&location.protocol!=='file:',boveda=falsa?location.search.includes('boveda'):hay&&!!NUBE_CONFIG.boveda;
let M;try{M=JSON.parse(lee(K))||{}}catch{M={}}M.equipo??=Math.random().toString(36).slice(2,12);const anota=()=>pon(K,JSON.stringify(M));
let N=null,yo=null,foto='',estado='',jugando=false,cerrada=false,subiendo=null,espera=null,avisaLista;const lista=new Promise(r=>avisaLista=r);
const plazo=(p,ms=15000)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(Error('plazo')),ms))]);
const abre=s=>{try{const g=JSON.parse(s);return g&&g.nombre&&TABLEROS[g.m]?g:null}catch{return null}};
/* Lo que cambia solo por pasar el día no cuenta como avance */
const huella=s=>{try{const {dia,usadas,jefes,...g}=JSON.parse(s);return JSON.stringify(g)}catch{return s}};
const esc=t=>String(t).replace(/[&<>"']/g,x=>`&#${x.charCodeAt(0)};`);
const nivelDe=e=>{let n=1;while((e||0)>=sumaNivel(n+1))n++;return n};
const cuando=t=>{if(!t)return '';const m=Math.round((Date.now()-t)/6e4);return m<1?'hace un momento':m<60?`hace ${m} min`:new Date(t).toLocaleString('es',{day:'numeric',month:'long',hour:'numeric',minute:'2-digit'})};
const resumen=(g,t)=>`<b>${esc(g.nombre)}</b> · Nivel ${nivelDe(g.exp)}<br>${Object.keys(g.cartas||{}).length} cartas · ${g.oro} de oro · ${g.plata} de plata<br>${TABLEROS[g.m].nombre}${t?`<br><small>Guardada ${cuando(t)}</small>`:''}`;
/* Momento seguro para abrir una ventana o recargar: sin duelo, sin ventanas y sin una tirada a medias */
const tranquila=()=>$('velo').hidden&&$('apertura').hidden&&!DUELOS.abierto()&&(libre||document.body.classList.contains('en-portada'));
const calma=()=>new Promise(r=>{const ve=()=>tranquila()?r():setTimeout(ve,400);ve()});
const recarga=()=>{cerrada=true;location.reload()};
function pinta(){for(const b of document.querySelectorAll('[data-nube]'))b.textContent=yo?'Mi cuenta':'Entrar con Google';const b=$('bSesion');b.classList.toggle('conectada',!!yo);CHAT.cambia()}
/* La foto solo se usa cuando ya cargó, para que nunca quede un hueco */
function traeFoto(){foto='';const u=yo?.foto;if(!u)return pintaCara();const i=new Image();i.referrerPolicy='no-referrer';i.onload=()=>{if(yo?.foto===u){foto=u;pintaCara()}};i.onerror=pintaCara;i.src=u}
/* guarda() del tablero avisa aquí con lo de antes y lo de ahora */
function cambio(antes,ahora){if(jugando&&M.uid&&!M.sucio&&huella(antes)!==huella(ahora)){M.sucio=true;anota()}}
function sube(){return subiendo||=(async()=>{try{
 if(!yo||cerrada||M.uid!==yo.uid)return false;const s=lee(CLAVE),g=abre(s);if(!g)return false;
 const doc={datos:s,nombre:g.nombre,heroe:g.heroe||'',nivel:nivelDe(g.exp),equipo:M.equipo};let r=await plazo(N.guarda(yo.uid,doc,M.rev||0));
 /* Lo último lo subió este mismo navegador y no llegó la respuesta: se sigue desde ahí */
 if(r.choque!==undefined&&(!r.choque||r.choque.equipo===M.equipo)){M.rev=r.choque?.rev||0;r=await plazo(N.guarda(yo.uid,doc,M.rev))}
 if(r.choque!==undefined){elige(r.choque);return false}
 M.rev=r.rev;M.sucio=huella(lee(CLAVE))!==huella(s);M.cuando=Date.now();anota();estado='';return true
}catch(e){estado='Sin conexión con tu cuenta. Se guardará al volver.';return false}finally{subiendo=null}})()}
function baja(d){const s=lee(CLAVE);if(abre(s))pon('konvokus.respaldo',s);cerrada=true;pon(CLAVE,d.datos);Object.assign(M,{uid:yo.uid,rev:d.rev,sucio:false,cuando:d.cuando});anota();recarga()}
/* Dos partidas distintas: decide el jugador. La que se reemplaza queda en konvokus.respaldo */
function elige(d){return espera||=(async()=>{try{await calma();const a=abre(d.datos),b=abre(lee(CLAVE));if(!a)return;if(!b)return baja(d);
 const o=await ventana(`<h2>Tienes dos partidas</h2><p>¿Con cuál quieres seguir? La otra se reemplaza.</p><div class="dosP"><div><h3>En tu cuenta</h3><p>${resumen(a,d.cuando)}</p></div><div><h3>En este equipo</h3><p>${resumen(b)}</p></div></div>${boveda?'<p class="nota">Tu oro, tu plata y tus cartas son siempre los de tu cuenta. Aquí solo eliges tu lugar en el mapa, tus misiones, tu nivel y tus mazos.</p>':''}`,[['Usar la de mi cuenta',1],['Usar la de este equipo',1]]);
 if(o===0)return baja(d);pon('konvokus.respaldo',d.datos);Object.assign(M,{uid:yo.uid,rev:d.rev,sucio:true});anota();await subiendo;await sube()}finally{espera=null}})()}
/* Al entrar, al abrir el juego y al volver a la página: compara la cuenta con este navegador */
async function compara(){if(!yo||cerrada||espera)return;await subiendo;const uid=yo.uid,d=await plazo(N.lee(uid));if(yo?.uid!==uid)return;estado='';
 const s=lee(CLAVE),g=abre(s),mia=M.uid===uid,ajena=M.uid&&!mia,nuestra=()=>{Object.assign(M,{uid,rev:d?.rev||0,cuando:d?.cuando});anota()};
 if(d&&!abre(d.datos))throw Error('partida ilegible');
 if(!d){if(ajena&&g){pon('konvokus.respaldo',s);cerrada=true;pon(CLAVE,null);M={equipo:M.equipo,uid,rev:0};anota();return recarga()}M.sucio=!!g;nuestra();if(g)await sube();return}
 if(!g||ajena){await calma();return baja(d)}
 if(d.datos===s){M.sucio=false;return nuestra()}
 if(mia&&(d.rev===(M.rev||0)||d.equipo===M.equipo)){nuestra();if(M.sucio)await sube();return}
 if(mia&&!M.sucio){await calma();return M.sucio?elige(d):baja(d)}
 return elige(d)}
const intenta=()=>compara().then(()=>{if(yo&&M.uid===yo.uid&&!cerrada&&!espera)return BOVEDA.pone(true)}).catch(e=>{estado=e.message==='partida ilegible'?'No se pudo leer la partida de tu cuenta.':'Sin conexión con tu cuenta. Se guardará al volver.'});
async function entra(){if(!N){await ventana('<h2>Sin conexión</h2><p>No se pudo conectar con el servicio de cuentas. Revisa tu internet y vuelve a abrir el juego.</p>',[['Entendido',1]]);return}
 try{if(M.sucio)await sube();await N.entra()}catch(e){console.warn('Cuenta:',e.message);await ventana('<h2>No se pudo entrar</h2><p>Google no respondió. Revisa tu internet e intenta de nuevo en un momento.</p>',[['Entendido',1]])}}
async function sale(){aviso('');await subiendo;if(BOVEDA.debe&&!await BOVEDA.pone()||M.sucio&&!await sube()){if(!espera)await ventana('<h2>Aún no se guarda tu avance</h2><p>No hay conexión con tu cuenta. Cerrar la sesión ahora borraría lo último que jugaste, así que intenta cuando vuelva el internet.</p>',[['Entendido',1]]);return}
 try{await N.sale()}catch{return}cerrada=true;pon(CLAVE,null);M={equipo:M.equipo};anota();recarga()}
/* Ventana de sesión, desde el mapa y desde la portada */
async function abreVentana(portada){
 if(!hay)return ventana(`<h2>Sesión</h2><p>Tu avance se guarda en este navegador. ${NUBE_CONFIG?'Las cuentas de Google solo funcionan en la versión de internet del juego.':'Las cuentas llegarán más adelante.'}</p>`,[['Seguir jugando',1],...(portada?[]:[['Volver a la portada',0,!libre]])]).then(o=>{if(o)alInicio()});
 if(!yo){const o=await ventana('<h2>Guarda tu progreso</h2><p>Entra con tu cuenta de Google para no perder tu avance y seguir tu partida en cualquier equipo.</p><p class="nota">Solo se guarda tu partida. El juego no puede ver tus correos ni tu contraseña.</p>',[['Entrar con Google',1],['Seguir sin cuenta'],...(portada?[]:[['Volver a la portada',0,!libre]])]);if(o===0)await entra();if(o===2)alInicio();return}
 const o=await ventana(`<h2>Tu cuenta</h2>${yo.foto?`<img class="fotoG" src="${esc(yo.foto)}" alt="" referrerpolicy="no-referrer">`:''}<p>${esc(yo.correo)}</p><p class="nota">${estado||(M.sucio?'Tienes avance por subir. Se guarda solo cada minuto.':M.cuando?`Partida guardada ${cuando(M.cuando)}.`:'Tu partida se guardará sola.')}</p>`,[['Seguir jugando',1],['Guardar ahora'],['Cerrar sesión',0,!portada&&!libre],...(portada?[]:[['Volver a la portada',0,!libre]])]);
 if(o===1){const ok=await sube()&&await BOVEDA.pone();if(!espera)await ventana(ok?'<h2>Partida guardada</h2><p>Tu avance está seguro en tu cuenta.</p>':`<h2>No se guardó</h2><p>${estado||'Primero comienza tu aventura.'}</p>`,[['Continuar',1]])}
 if(o===2)await sale();if(o===3)alInicio()}
async function inicia(){pinta();if(!hay)return avisaLista();
 try{if(falsa){await new Promise((r,x)=>{const s=document.createElement('script');s.src='../pruebas/nube-falsa.js';s.onload=r;s.onerror=x;document.head.append(s)});N=window.NUBE_FALSA}else N=await plazo((await import('./nube-supabase.js'+VERSION)).conecta(NUBE_CONFIG))}catch(e){console.warn('Cuenta:',e.message);estado='Sin conexión con tu cuenta.';return avisaLista()}
 N.alCambiar(async u=>{yo=u;pinta();traeFoto();if(u)await intenta();avisaLista()});
 /* Minimizado solo se sube si hay un duelo abierto: es quien deja la revancha en Auto */
 setInterval(()=>{if(M.sucio&&(!document.hidden||DUELOS.abierto()))sube().then(ok=>{if(ok&&boveda&&!BOVEDA.abierta)BOVEDA.pone()})},6e4);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(M.sucio)sube()}else intenta()});addEventListener('online',()=>{if(!foto)traeFoto();intenta()})}
return {hay,boveda,quieta:()=>Promise.resolve(subiendo),get uid(){return M.uid||''},get equipo(){return M.equipo},inicia,cambio,entra,abre:abreVentana,sube,calma,pinta,empieza(){jugando=true},get cerrada(){return cerrada},get yo(){return yo},get foto(){return foto},get api(){return N},
 /* Abierto desde el disco es la copia de trabajo: ahí también se puede acelerar */
 /* Velocidad más alta de los duelos: 1 gratis; aquí irán el Pase Premium (2) y el Pase Leyenda (4) cuando el servidor los compruebe */
 get vmax(){return (yo?CUENTAS_VELOCES.includes(yo.uid):location.protocol==='file:'&&!falsa)?4:1},
 /* Antes de jugar: si este navegador tiene sesión, espera un momento a saber si hay avance de otro equipo */
 lista:()=>hay&&M.uid?Promise.race([lista,new Promise(r=>setTimeout(r,5000))]):Promise.resolve()}})();
