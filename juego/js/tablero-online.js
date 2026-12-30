/* Duelos online: salas, desafíos y el puente entre la ventana del duelo y el servidor.
   El servidor (servidor/arbitro.js) decide todo; aquí solo se muestra y se mandan las decisiones. Usa la conexión del chat: cuenta y normas aceptadas */
const ONLINE=(()=>{
const H={va:false,salas:[],mia:'',no:false,cargo:false,abre:false,pide:''};let caja=null,reloj,canto='',mudo='',falla='',tarea=false,D=null,previo='';
const api=()=>NUBE.api?.online,ficha=j=>`Nivel ${j.nivel} · ${(HEROES[j.heroe]||HEROES.caballero).n}`;
const nodo=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},boton=(t,f,c='op')=>{const b=nodo('button',c,t);b.type='button';b.onclick=f;return b};
const cara=h=>{const i=nodo('img');i.src=caraHeroe(HEROES[h]?h:'caballero');i.alt='';return i};
const DICE={sesion:'Tu sesión terminó. Entra otra vez con Google.',partida:'Tu partida aún no se guarda en tu cuenta. Intenta en un momento.',duelo:'Ya tienes un duelo en curso.',sala:'Esa sala ya no está disponible.',clave:'La contraseña no es correcta.',rapido:'Espera un momento antes de intentarlo otra vez.',ausente:'Ese jugador ya no está conectado.',noquiere:'Ese jugador no recibe desafíos por ahora.',ocupado:'Ese jugador está en otro duelo.',vencido:'El desafío ya venció.',red:'Sin conexión. Intenta de nuevo.',fin:'Ese duelo ya terminó.'};
const motivo=r=>DICE[r.error]||DICE.red;
const pide=async(f,ms=12e3)=>{try{return await Promise.race([f(api()),new Promise((_,x)=>setTimeout(()=>x(Error('plazo')),ms))])||{}}catch(e){console.warn('Online:',e.message);return {error:'red'}}};
/* Antes de un duelo se sube la partida: el servidor usa el mazo que está guardado en la cuenta */
const conMazo=async f=>{await NUBE.sube();return pide(f)};
const ocupado=()=>DUELOS.abierto();

/* ---------- Pestaña Duelos ---------- */
function monta(d){caja=d;pinta()}
const dice=t=>{falla=t;pinta()};
/* Una sola orden a la vez, para que dos toques no abran dos salas */
const haz=f=>async()=>{if(tarea)return;tarea=true;falla='';pinta();try{await f()}finally{tarea=false;pinta()}};
function pinta(){if(!caja?.isConnected)return;const foco=caja.contains(document.activeElement)&&document.activeElement.dataset.k,val=caja.querySelector('input[type=text]')?.value||'',sube=caja.scrollTop,l=[];
 l.push(nodo('p','intro',`Duelos gratis contra otros jugadores: no dan premio y no pierdes nada. Juegas con tu mazo «${MAZO.activo().n}».`));
 const c=nodo('div','mia');
 if(H.mia){c.append(nodo('b','','Tu sala está abierta'),nodo('small','','Puedes seguir en el mapa. El duelo empieza cuando alguien entre.'),boton('Cerrar sala',haz(async()=>{await pide(a=>a.cierra());H.mia='';await trae()})))}
 else if(H.abre){const i=nodo('input');i.type='text';i.maxLength=20;i.placeholder='Contraseña (opcional)';i.setAttribute('aria-label','Contraseña de la sala, opcional');i.dataset.k='clave';i.value=val;const f=nodo('div','fila');f.append(boton('Abrir sala',haz(()=>crea(i.value)),'op f'),boton('Cancelar',()=>{H.abre=false;dice('')}));i.onkeydown=e=>{if(e.key==='Enter')f.firstChild.click()};c.append(nodo('b','','Nueva sala gratis'),i,f)}
 else c.append(boton('Crear sala',()=>{H.abre=true;H.pide='';dice('');caja.querySelector('input[type=text]')?.focus()},'op f'));
 l.push(c);if(falla)l.push(Object.assign(nodo('p','error',falla),{role:'alert'}));
 l.push(nodo('h3','','Salas abiertas'));const S=H.salas.filter(s=>s.uid!==NUBE.yo?.uid&&s.quien);
 for(const s of S){const f=nodo('div','sala'),t=nodo('span');t.append(nodo('b','',s.quien.nombre),nodo('small','',ficha(s.quien)+(s.candado?' · Con contraseña':'')));const e=boton('Entrar',haz(async()=>{if(s.candado&&H.pide!==s.id){H.pide=s.id;H.abre=false;pinta();caja.querySelector('input[type=text]')?.focus();return}await entra(s,caja.querySelector('.sala input')?.value||'')}));e.dataset.k='s'+s.id;f.append(cara(s.quien.heroe),t,e);
  if(H.pide===s.id){const i=nodo('input');i.type='text';i.maxLength=20;i.placeholder='Contraseña de la sala';i.setAttribute('aria-label',`Contraseña de la sala de ${s.quien.nombre}`);i.dataset.k='clave';i.value=val;i.onkeydown=x=>{if(x.key==='Enter')e.click()};f.append(i)}l.push(f)}
 if(!S.length)l.push(nodo('p','vacio',H.cargo?'No hay salas abiertas. Crea la tuya o desafía a alguien en Conectados.':'Buscando salas…'));
 const o=nodo('label','interr'),k=nodo('input');k.type='checkbox';k.checked=!H.no;k.dataset.k='no';k.onchange=haz(async()=>{const r=await pide(a=>a.no(!k.checked));if(r.error)falla=motivo(r);else H.no=r.no});o.append(k,nodo('span','','Recibir desafíos de otros jugadores'));l.push(o);
 caja.replaceChildren(...l);if(tarea)caja.querySelectorAll('button').forEach(b=>b.disabled=true);caja.scrollTop=sube;if(foco)caja.querySelector(`[data-k="${foco}"]`)?.focus({preventScroll:true})}
async function trae(){const r=await pide(a=>a.salas());if(!H.va||r.error)return;H.cargo=true;H.no=r.no;H.salas=r.salas;H.mia=r.salas.find(s=>s.uid===NUBE.yo?.uid)?.id||'';pinta();return r}
async function crea(clave){const r=await conMazo(a=>a.crea(clave));if(r.error){falla=motivo(r);return}H.mia=r.id;H.abre=false}
async function entra(s,clave){if(ocupado())return;const r=await conMazo(a=>a.entra(s.id,clave));if(r.duelo){H.pide='';return juega(r.duelo)}falla=motivo(r);if(r.error!=='clave'){H.pide='';await trae()}}
/* Cada 4 segundos: la sala propia sigue abierta, y si la pestaña está a la vista se renueva la lista */
let paso=0;async function late(){if(!H.va||D)return;paso++;
 if(H.mia){if(ocupado()){H.mia='';pide(a=>a.cierra());return}const r=await pide(a=>a.late());if(r.duelo&&!D){H.mia='';return ocupado()?0:juega(r.duelo)}if(r.abierta===false)H.mia=''}
 if(caja?.isConnected&&!caja.hidden&&!document.hidden&&(paso%2||!H.cargo)&&!tarea)await trae()}

/* ---------- Desafíos ---------- */
/* Un solo aviso a la vez, arriba de todo menos de un duelo */
let av=null;
function avisoD(j,texto,seg,botones,alVencer){quitaD();const d=nodo('div');d.id='desafio';d.setAttribute('role','alertdialog');d.setAttribute('aria-label',texto);const t=nodo('div');t.append(nodo('b','',j.nombre),nodo('small','',ficha(j)),nodo('p','',texto));const b=nodo('div','bs');b.append(...botones);d.append(cara(j.heroe),t,b);if(seg){const r=nodo('i','resta');r.style.animationDuration=seg+'s';d.append(r)}document.body.append(d);const e=av={d,fin:seg&&setTimeout(()=>{if(av===e)alVencer()},seg*1e3)};for(const n of ['keydown','keyup'])d.addEventListener(n,x=>x.stopPropagation());return e}
function quitaD(){if(!av)return;clearTimeout(av.fin);av.d.remove();av=null}
const cuenta=(j,texto)=>avisoD(j,texto,6,[boton('Entendido',quitaD)],quitaD);
async function desafia(j){if(ocupado()||av?.id)return;const e=avisoD(j,'Enviando el desafío…',0,[]);const r=await conMazo(a=>a.desafia(j.uid));if(av!==e)return;if(r.error)return cuenta(j,motivo(r));
 const n=avisoD(j,'Esperando su respuesta…',30,[boton('Cancelar',()=>cancela(n,j))],()=>cancela(n,j,true));n.id=r.id;n.mio=true;n.j=j;if(previo&&previo.id===r.id)responde(previo)}
async function cancela(n,j,vencio){const r=await pide(a=>a.cancela(n.id));if(r.duelo)return juega(r.duelo);if(av===n)vencio?cuenta(j,'No respondió a tiempo.'):quitaD()}
/* Llegó un cambio en un desafío mío o para mí */
function responde(x){const yo=NUBE.yo?.uid;previo=x;if(!yo||D)return;
 if(x.de===yo){if(!av?.mio||av.id!==x.id)return;const j=av.j;if(x.estado==='acepta'&&x.duelo)return juega(x.duelo);if(x.estado==='rechaza')cuenta(j,'Rechazó tu desafío.');if(x.estado==='ocupado')cuenta(j,'Está ocupado en este momento.');if(x.estado==='cancela'&&!tarea)cuenta(j,'El desafío ya no está disponible.');return}
 if(x.estado!=='espera'){if(av?.id===x.id&&!av.mio)cuenta(x,'Canceló el desafío.');return}
 if(Date.now()-Date.parse(x.cuando)>3e5)return;
 if((G.mudos||[]).includes(x.de))return void pide(a=>a.responde(x.id,'rechaza'));if(ocupado()||av?.id||document.hidden||!$('apertura').hidden)return void pide(a=>a.responde(x.id,'ocupado'));
 const di=r=>async()=>{const e=av;e.d.querySelectorAll('button').forEach(b=>b.disabled=true);const y=await(r==='acepta'?conMazo:pide)(a=>a.responde(x.id,r));if(y.duelo)return juega(y.duelo);if(av!==e)return;if(r==='acepta')cuenta(x,motivo(y));else quitaD()};
 const e=avisoD(x,'¡Te desafía a un duelo!',30,[boton('Aceptar',di('acepta'),'op f'),boton('Rechazar',di('rechaza'))],()=>{pide(a=>a.responde(x.id,'rechaza'));quitaD()});e.id=x.id;suena('moneda')}

/* ---------- El duelo ---------- */
/* D={id, n: decisiones que ya conoce, marco, cola: lo que espera a que la ventana cargue, fin} */
const manda=x=>{if(!D)return;if(D.listo)D.marco.contentWindow.postMessage(x,'*');else D.cola.push(x)};
async function juega(id){if(D)return;quitaD();const d=D={id,n:-1,cola:[],listo:false,fin:false,pend:null};H.mia='';CHAT.cierra();BANDA.pausa();
 const v=nodo('div');v.id='espera';v.append(nodo('p','','Preparando el duelo…'));document.body.append(v);let r;for(let k=0;k<3;k++){r=await pide(a=>a.pide({accion:'entra',duelo:id}),2e4);if(!['red','servidor','ocupado'].includes(r.error))break;await new Promise(s=>setTimeout(s,1200))}
 if(D!==d){v.remove();return}
 if(!r.envio){v.remove();D=null;BANDA.sigue();await NUBE.calma();return ventana(`<h2>No se pudo empezar</h2><p>${r.fin?DICE.fin:motivo(r)}</p>`,[['Entendido',1]])}
 const [yo,el]=r.jugadores,m=d.marco=nodo('iframe');m.id='duelo';m.title='Duelo contra '+el.nombre;m.allow='autoplay *; fullscreen *';
 m.src='duelo.html#reto='+encodeURIComponent(JSON.stringify({online:true,yo:yo.nombre,rival:el.nombre,cara:caraPerfil(),caraRival:caraHeroe(HEROES[el.heroe]?el.heroe:'caballero'),heroes:r.heroes}));
 document.body.append(m);m.onload=()=>{m.focus();setTimeout(()=>v.remove(),400)};recibe(r.envio);d.late=setInterval(()=>latido(d),5e3);latido(d)}
/* Lo que manda el servidor llega por dos lados (la respuesta y el aviso en vivo): se usa una sola vez y en orden */
function recibe(e){const d=D;if(!d||d.fin)return;if(e.ini||e.foto){if(e.foto?0:d.n>=0)return}else{if(e.n<=d.n)return;if(e.desde!==d.n)return void atrasa()}
 d.n=e.n;if(e.fin)d.fin=true;manda({online:'paso',e});d.de=e.de;d.vence=Date.now()+(e.seg||0)*1e3}
let trayendo=false;async function atrasa(){const d=D;if(!d||trayendo)return;trayendo=true;try{const l=await pide(a=>a.pasos(d.id,d.n));if(D!==d||!Array.isArray(l))return;for(const x of l)if(x.desde===d.n)recibe(x);if(l.length&&l[0].desde>d.n)await repone()}finally{trayendo=false}}
/* Algo no cuadra: se pide el duelo tal como está */
async function repone(){const d=D,r=await pide(a=>a.pide({accion:'entra',duelo:d.id}));if(D!==d)return;if(r.envio&&!r.envio.ini)recibe(r.envio);else if(r.fin)await atrasa()}
async function contesta(n,x){const d=D;for(let k=0;D===d&&!d.fin&&d.n===n&&k<8;k++){const r=await pide(a=>a.pide({accion:'responde',duelo:d.id,n,x}),15e3);if(D!==d)return;if(r.envio){manda({online:'red',ok:true});return recibe(r.envio)}if(r.error==='viejo'||r.fin)return atrasa();if(r.error==='jugada'||r.error==='turno')return repone();if(r.error==='tarde')return;manda({online:'red',ok:false});await new Promise(s=>setTimeout(s,Math.min(4e3,800*(k+1))))}}
async function latido(d){if(D!==d||d.fin)return;const r=await pide(a=>a.latido(d.id),4500);if(D!==d||d.fin)return;if(r.error==='red')return manda({online:'red',ok:false});if(r.error)return;manda({online:'red',ok:true});
 if(r.n>d.n||r.fin)await atrasa();if(D!==d||d.fin)return;
 if(r.n===d.n)manda({online:'reloj',n:r.n,seg:r.seg,ausente:r.ausente>13?Math.max(0,60-r.ausente):null});
 /* Se acabó el tiempo de alguien: avisa el que espera; si no lo hace, el otro */
 if(r.n===d.n&&(r.seg<(r.de?-3.5:-9)||r.ausente>=60.5)){const y=await pide(a=>a.pide({accion:'tiempo',duelo:d.id,n:d.n}));if(D===d&&y.envio)recibe(y.envio)}}
async function rinde(){const d=D;for(let k=0;D===d&&!d.fin&&k<5;k++){const r=await pide(a=>a.pide({accion:'rinde',duelo:d.id}));if(D!==d)return;if(r.envio){d.n=r.envio.desde;return recibe(r.envio)}if(r.fin)return atrasa();await new Promise(s=>setTimeout(s,900))}if(D===d&&!d.fin)manda({online:'red',ok:false})}
function acaba(){const d=D;if(!d)return;D=null;clearInterval(d.late);volumen();BANDA.sigue();d.marco.classList.add('sale');setTimeout(()=>d.marco.remove(),window.RAPIDO?0:350);esperan.splice(0).forEach(f=>f());trae()}
addEventListener('message',e=>{if(!D?.marco||e.source!==D.marco.contentWindow)return;const m=e.data||{};if(m.konvokus==='completa')return COMPLETA.alterna();if(m.konvokus==='listo'){D.listo=true;for(const x of D.cola.splice(0))D.marco.contentWindow.postMessage(x,'*');return}
 if(m.konvokus==='responde')contesta(m.n,m.x);if(m.konvokus==='rinde')rinde();if(m.konvokus==='duelo')acaba()});
/* Los duelos del mapa esperan a que termine el que se juega online */
const esperan=[],libera=()=>D?new Promise(r=>esperan.push(r)):Promise.resolve();
/* Quedó un duelo a medias (se cerró o se recargó la página) */
async function pendiente(id){if(D||ocupado())return;const e=avisoD({nombre:'Duelo en curso',nivel:nivel(),heroe:heroe()},'Tu rival te espera. Vuelve antes de que se acabe el tiempo.',45,[boton('Volver al duelo',()=>juega(id),'op f')],quitaD);e.id='mio';e.d.querySelector('small').remove()}

/* ---------- Conexión: la enciende y la apaga el chat ---------- */
function enciende(si){if(si===H.va||si&&!api())return;H.va=si;
 if(si){api().escucha(x=>{if(H.va)responde(x)},x=>{if(D&&x.duelo===D.id)recibe(x.datos)},ok=>{if(ok&&D)atrasa()});reloj=setInterval(late,4e3);trae().then(r=>{if(r?.duelo)pendiente(r.duelo)})}
 else{clearInterval(reloj);if(H.mia)pide(a=>a.cierra());api()?.para();quitaD();Object.assign(H,{salas:[],mia:'',cargo:false,abre:false,pide:''});falla='';pinta()}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&D)latido(D)});
return {enciende,monta,trae,desafia,ocupado,libera,get jugando(){return !!D},estado:H,get duelo(){return D}}})();
