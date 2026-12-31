/* Bóveda, lado del navegador. Con cuenta, el oro, la plata y las cartas son los del servidor (servidor/boveda.js); aquí solo se muestran.
   Lo que se gana jugando se ve al instante, se anota en una fila y se confirma en grupo cada pocos minutos: así también se puede jugar un rato sin internet. Lo que sale por suerte o se compra (sobres, Mercader, cartas de jefe) lo decide el servidor en el momento.
   Sin cuenta, o con NUBE_CONFIG.boveda apagada, activa() es falso y el juego lleva todo en este navegador.
   konvokus.boveda.<uid> = {anota: ya se apunta lo ganado, abierta: el servidor ya tiene su bóveda, fila:[pedidos; _p: lo que se sumó en pantalla]} */
const BOVEDA=(()=>{
const LOTE=30,JUNTA=15e4,K='konvokus.boveda.',uid=()=>NUBE.boveda&&NUBE.uid||'';
const lee=u=>{try{return JSON.parse(localStorage.getItem(K+u))||{fila:[]}}catch{return {fila:[]}}},pon=(u,s)=>{try{localStorage.setItem(K+u,JSON.stringify(s))}catch{}};
const id=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>x.toString(16).padStart(2,'0')).join(''),limpio=({_p,...x})=>x,reloj=()=>window.AHORA||Date.now();
const plazo=(p,ms=12000)=>Promise.race([p,new Promise((_,x)=>setTimeout(()=>x(Error('plazo')),ms))]),espera={};
let turno=Promise.resolve(),cita=0;
/* Un pedido a la vez, para que el servidor los reciba en orden */
const enFila=f=>{const r=turno.then(f);turno=r.catch(()=>{});return r};
const activa=()=>!!uid()&&!!lee(uid()).anota;
async function llama(lista){const u=uid();if(!u||NUBE.yo?.uid!==u)throw Error('sin sesión');const r=await plazo(NUBE.api.boveda({lista:lista.map(limpio),equipo:NUBE.equipo}));if(!r||r.error)throw Error(r?.error||'vacío');if(uid()!==u||NUBE.cerrada)throw Error('otra cuenta');return r}
/* Lo del servidor más lo que aún está en la fila */
function aplica(b){{const s=lee(uid());s.boletos=b.boletos;pon(uid(),s)}const f=lee(uid()).fila,mas=k=>f.reduce((a,x)=>a+(x._p?.[k]||0),0),v=Math.floor(ahora()/TURNO);G.oro=Math.max(0,b.oro+mas('oro'));G.plata=Math.max(0,b.plata+mas('plata'));G.cartas=b.cartas;G.semilla=b.semilla;G.abiertos=b.abiertos;G.tienda={v,c:b.tienda[v]||[]};datos();guarda()}
function resuelve(resp){const u=uid(),s=lee(u),ya=new Set(resp.map(r=>r.id));s.fila=s.fila.filter(x=>!ya.has(x.id));pon(u,s);
 for(const r of resp){if(r.no)console.warn('Bóveda: no aceptó',r.no);if(r.no==='version')aviso('Hay una versión nueva del juego. Vuelve a abrirlo para seguir ganando fichas.');if(espera[r.id]){espera[r.id](r);delete espera[r.id]}else if(r.cofre)aviso(`El cofre del jefe traía a ${r.cofre.c} (${RANGOS[r.cofre.k][0]}). Ya está en tu colección.`)}}
async function manda(){for(let f;(f=lee(uid()).fila).length;){const r=await llama(f.slice(0,LOTE));resuelve(r.resp);aplica(r.b)}}
/* Primera vez en esta cuenta: se sube la partida y el servidor crea la bóveda con ella. Lo ganado desde esa copia ya va en la fila, para no contarlo dos veces ni perderlo */
async function abre(){const u=uid();if(!u)throw Error('sin cuenta');if(!lee(u).abierta){await NUBE.quieta();const s=lee(u),corte=s.fila.length;s.anota=true;pon(u,s);if(!await NUBE.sube())throw Error('sin subir');const r=await llama([]),t=lee(u);t.abierta=true;if(r.nueva)t.fila.splice(0,corte);pon(u,t);aplica(r.b);await manda()}}
/* Se llama al entrar, al volver a la página y después de guardar. Trae lo más reciente aunque no haya nada pendiente */
const pone=(trae)=>uid()?enFila(async()=>{try{clearTimeout(cita);cita=0;const ya=lee(uid()).abierta;await abre();if(lee(uid()).fila.length)await manda();else if(ya&&trae)aplica((await llama([])).b);return true}catch(e){console.warn('Bóveda:',e.message);return false}}):Promise.resolve(true);
const agenda=()=>{if(!cita)cita=setTimeout(()=>{cita=0;pone().then(ok=>{if(!ok&&lee(uid()).fila.length)agenda()})},JUNTA)};
/* Algo que se ganó. p: lo que ya se sumó en pantalla */
function gana(t,x,p){if(!activa())return null;const u=uid(),s=lee(u),y={id:id(),t,...x,_p:{oro:p?.oro||0,plata:p?.plata||0}};if(x.b)s.uso=(s.uso||[]).filter(e=>e[0]!==x.b);s.fila.push(y);pon(u,s);agenda();return y.id}
/* Boletos: cada duelo con premio usa la semilla de uno; el servidor lo repite con ella antes de pagar. Hay varios de reserva para jugar un rato sin internet. uso: los de duelos sin terminar */
const reserva=()=>{const s=lee(uid()),no=new Set([...(s.uso||[]).map(e=>e[0]),...s.fila.map(x=>x.b)]);return (s.boletos||[]).filter(b=>!no.has(b[0]))};
async function hayBoleto(){if(!reserva().length)await Promise.race([pone(true),new Promise(r=>setTimeout(r,window.PLAZO_COFRE||9000))]);return reserva().length>0}
async function boleto(){if(!activa()||!await hayBoleto())return null;const u=uid(),s=lee(u),b=reserva()[0],hace=Date.now()-72e5;for(const [i,t] of s.uso||[])if(t<hace)s.fila.push({id:id(),t:'usa',b:i});s.uso=[...(s.uso||[]).filter(e=>e[1]>=hace),[b[0],Date.now()]];pon(u,s);if(reserva().length<8)pone(true);return b}
/* Perdió o dejó el duelo: ese boleto ya no sirve */
const usado=b=>{gana('usa',{b})};
/* Cofre del jefe: el servidor dice si trae carta. {tarde:true} si no hubo respuesta a tiempo; la carta llega después */
async function cofre(i){const r=new Promise(ok=>espera[i]=ok);pone();const x=await Promise.race([r,new Promise(ok=>setTimeout(()=>ok(null),window.PLAZO_COFRE||9000))]);if(!x)delete espera[i];return x||{tarde:true}}
/* Compra: primero se confirma lo ganado y luego se paga. Si falla la conexión se repite el mismo pedido, que nunca se cobra dos veces */
function compra(t,x){const lento=setTimeout(()=>aviso('Conectando con tu cuenta…'),700);return enFila(async()=>{const y={id:id(),t,...x};try{await abre();await manda();let r;try{r=await llama([y])}catch{r=await llama([y])}aplica(r.b);return r.resp[0]}catch(e){console.warn('Bóveda:',e.message);return {no:'red'}}}).finally(()=>{clearTimeout(lento);aviso('')})}
const falla=r=>ventana(r.no==='red'?'<h2>Sin conexión</h2><p>No pudimos confirmar tu compra. Si se alcanzó a hacer, las cartas ya estarán en tu colección cuando vuelva el internet. Nunca se cobra dos veces.</p>':'<h2>No se hizo la compra</h2><p>Tu oro, tu plata y tus cartas ya están al día. Revisa e intenta de nuevo.</p>',[['Entendido',1]]);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&activa()&&lee(uid()).fila.length)pone()});
return {activa,gana,hayBoleto,boleto,usado,cofre,compra,falla,pone,reloj,get abierta(){return !!lee(uid()).abierta},get debe(){return activa()?lee(uid()).fila.length:0}}})();
