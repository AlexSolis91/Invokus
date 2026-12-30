/* Chat global: mensajes y jugadores conectados. El servidor pone el nombre, filtra y calla (herramientas/supabase-chat.sql); aquí solo se muestra.
   G.chat: aceptó las normas · G.mudos: jugadores que este jugador silenció */
const CHAT=(()=>{
const LATIDO=45e3,MAX=120,H={mensajes:[],gente:[],n:0,mod:false,pest:'chat',nuevo:false,red:'',va:false};let caja,reloj,quien='',fin=0;
const api=()=>NUBE.api?.chat,mudos=()=>G.mudos||[],q=s=>caja.querySelector(s),abierto=()=>caja&&!caja.hidden;
const nodo=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const cara=h=>{const i=nodo('img');i.src=caraHeroe(HEROES[h]?h:'caballero');i.alt='';return i};
const hora=t=>new Date(t).toLocaleTimeString('es',{hour:'numeric',minute:'2-digit'});
const falta=t=>{const m=Math.max(1,Math.ceil((Date.parse(t)-Date.now())/6e4));return m<60?`${m} min`:`${Math.ceil(m/60)} h`};
const DICE={groseria:'Ese mensaje tiene una grosería o un insulto. Cámbialo para enviarlo.',datos:'Por seguridad, no se pueden enviar enlaces, correos ni teléfonos.',rapido:'Vas muy rápido. Espera unos segundos.',repetido:'Ya enviaste ese mensaje.',largo:'El mensaje debe tener entre 1 y 200 letras.',nombre:'Tu nombre no está permitido en el chat.',sesion:'Tu sesión terminó. Entra otra vez con Google.',partida:'Tu partida aún no se guarda en tu cuenta. Intenta en un momento.',red:'Sin conexión. Intenta de nuevo.'};
const motivo=r=>r.hasta?`${r.error==='groseria'?'Ese mensaje tiene una grosería. ':''}No puedes escribir durante ${falta(r.hasta)}.`:DICE[r.error]||DICE.red;
const pide=async f=>{try{return await Promise.race([f(),new Promise((_,x)=>setTimeout(()=>x(Error('plazo')),12e3))])||{}}catch(e){console.warn('Chat:',e.message);return {error:'red'}}};

/* La ventana se crea una vez; según la cuenta muestra la invitación, las normas o el chat */
function crea(){if(caja)return;caja=nodo('aside');caja.id='chat';caja.hidden=true;caja.setAttribute('aria-label','Chat global');document.body.append(caja);
 for(const e of ['keydown','keyup','wheel','pointerdown'])caja.addEventListener(e,x=>{if(x.key==='Escape'&&e==='keydown'){if(q('.menuJ'))cierraMenu();else cierra()}x.stopPropagation()});
 caja.addEventListener('click',e=>{if(!e.target.closest('.menuJ,[data-uid]'))cierraMenu()})}
function arma(){const cab='<header><h2>Chat global</h2><button class="redondo" data-x aria-label="Cerrar el chat">'+ico('cierra')+'</button></header>';
 if(!NUBE.yo){caja.innerHTML=cab+`<div class="entrada"><p>${NUBE.hay?'Entra con tu cuenta de Google para platicar con otros jugadores.':'El chat solo funciona en la versión de internet del juego.'}</p>${NUBE.hay?'<button class="op f" data-g>Entrar con Google</button>':''}</div>`;q('[data-g]')?.addEventListener('click',()=>NUBE.entra())}
 else if(!G.chat){caja.innerHTML=cab+'<div class="entrada"><h3>Normas del chat</h3><ul><li>Trata a todos con respeto. No se permiten insultos ni groserías.</li><li>No compartas tu teléfono, tu dirección ni tus contraseñas.</li><li>Los demás verán tu nombre en el juego, tu personaje, tu nivel y cuándo estás conectado. Nunca tu correo ni tu foto.</li><li>Los mensajes se borran a los 7 días. Quien no respete las normas se queda sin poder escribir por un tiempo.</li></ul><button class="op f" data-a>Acepto las normas</button></div>';q('[data-a]').onclick=()=>{G.chat=1;guarda();arma();cambia()}}
 else{caja.innerHTML=cab+'<div class="pest" role="tablist"><button role="tab" data-p="chat">Chat</button><button role="tab" data-p="gente"></button><button role="tab" data-p="duelos">Duelos</button></div><div class="lista" data-l="chat" tabindex="0" aria-live="polite"></div><div class="lista" data-l="gente" tabindex="0" hidden></div><div class="lista duelosO" data-l="duelos" hidden></div><p class="red" role="status"></p><p class="falla" role="alert"></p><form autocomplete="off"><input maxlength="200" aria-label="Tu mensaje" placeholder="Escribe un mensaje" enterkeyhint="send"><button class="op f" aria-label="Enviar">'+ico('envia')+'</button></form>';
  caja.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{H.pest=b.dataset.p;pestanas();if(H.pest==='duelos')ONLINE.trae();else late()});q('form').onsubmit=e=>{e.preventDefault();manda()};q('form input').oninput=()=>dice('');ONLINE.monta(q('[data-l=duelos]'));pestanas();pintaTodo();pintaGente()}
 q('[data-x]').onclick=cierra;pintaRed()}
function pestanas(){for(const b of caja.querySelectorAll('[data-p]'))b.setAttribute('aria-selected',b.dataset.p===H.pest);for(const l of caja.querySelectorAll('[data-l]'))l.hidden=l.dataset.l!==H.pest;q('form').hidden=H.pest!=='chat';q('h2').textContent=H.pest==='duelos'?'Duelos online':'Chat global';dice('');if(H.pest==='chat')abajo()}
const dice=t=>{const p=abierto()&&q('.falla');if(p)p.textContent=t},abajo=()=>{const l=q('[data-l=chat]');if(l)l.scrollTop=l.scrollHeight};
function pintaRed(){const p=caja&&q('.red');if(p)p.textContent=H.red;const b=caja&&q('[data-p=gente]');if(b)b.textContent=`Conectados ${H.n||''}`}
function fila(m){const mia=m.uid===NUBE.yo?.uid,d=nodo('div','msj'+(mia?' mio':''));d.dataset.id=m.id;const b=nodo('button','de');b.type='button';b.dataset.uid=m.uid;b.append(cara(m.heroe),nodo('b','',m.nombre),nodo('small','',`Nv ${m.nivel}`));if(mia)b.disabled=true;else b.onclick=()=>menu(b,m);const t=nodo('time','',hora(m.cuando));d.append(b,t,nodo('p',m.borrado?'nada':'',m.borrado?'Mensaje eliminado':m.texto));return d}
function pintaTodo(){const l=caja&&q('[data-l=chat]');if(!l)return;const pegado=l.scrollHeight-l.scrollTop-l.clientHeight<60,v=H.mensajes.filter(m=>!mudos().includes(m.uid));l.replaceChildren(...v.length?v.map(fila):[nodo('p','vacio','Aún no hay mensajes. Saluda tú primero.')]);if(pegado)abajo()}
function pintaGente(){const l=caja&&q('[data-l=gente]');/* Con un menú abierto no se renueva la lista: se cerraría bajo el dedo */if(!l||l.querySelector('.menuJ'))return pintaRed();const yo=NUBE.yo?.uid;l.replaceChildren(...H.gente.slice().sort((a,b)=>(b.uid===yo)-(a.uid===yo)||a.nombre.localeCompare(b.nombre)).map(j=>{const b=nodo('button','jug');b.type='button';b.dataset.uid=j.uid;const s=nodo('span');s.append(nodo('b','',j.nombre+(j.uid===yo?' (tú)':'')),nodo('small','',`${(HEROES[j.heroe]||HEROES.caballero).n} · Nivel ${j.nivel}${mudos().includes(j.uid)?' · Silenciado':''}`));b.append(cara(j.heroe),s);if(j.uid===yo)b.disabled=true;else b.onclick=()=>menu(b,j);return b}));if(!H.gente.length)l.append(nodo('p','vacio','Buscando jugadores…'));pintaRed()}

/* Opciones al tocar a un jugador */
function cierraMenu(){q('.menuJ')?.remove()}
function menu(b,m){const ya=q('.menuJ')?.de===b;cierraMenu();if(ya)return;const d=Object.assign(nodo('div','menuJ'),{de:b}),pon=(t,f)=>{const x=nodo('button','op',t);x.type='button';x.onclick=()=>{cierraMenu();f()};d.append(x)},callado=mudos().includes(m.uid);
 if(!callado)pon('Desafiar a un duelo',()=>ONLINE.desafia(m));
 pon(callado?'Dejar de silenciar':'Silenciar',()=>{G.mudos=callado?mudos().filter(x=>x!==m.uid):[...mudos(),m.uid].slice(-200);guarda();pintaTodo();pintaGente();dice(callado?`Verás otra vez los mensajes de ${m.nombre}.`:`Ya no verás los mensajes de ${m.nombre}. Puedes cambiarlo en Conectados.`)});
 if(m.id&&!m.borrado){pon('Reportar',async()=>{const r=await pide(()=>api().reporta(m.id));dice(r.ok?'Gracias. Revisaremos ese mensaje.':r.error==='mensaje'?'Ese mensaje ya no existe.':motivo(r))});
  if(H.mod)for(const [t,min] of [['Eliminar mensaje',0],['Eliminar y callar 1 hora',60],['Eliminar y callar 1 día',1440]])pon(t,async()=>{const r=await pide(()=>api().modera(m.id,min));dice(r.ok?'Listo.':motivo(r))})}
 m.id?b.parentNode.append(d):b.after(d);d.scrollIntoView({block:'nearest'});d.querySelector('button').focus({preventScroll:true})}

async function manda(){const i=q('form input'),b=q('form button'),t=i.value.trim();if(!t||b.disabled)return;
 if(FILTRO.datos(t))return dice(DICE.datos);
 b.disabled=true;let r=await pide(()=>api().envia(t));if(r.error==='partida'&&await NUBE.sube())r=await pide(()=>api().envia(t));b.disabled=false;if(!abierto()||!q('form input'))return;
 if(r.error)return dice(motivo(r));if(i.value.trim()===t)i.value='';dice('');if(!H.mensajes.some(m=>m.id===r.id))await trae();abajo();i.focus()}
/* Junta lo que llega solo con lo que se pide, sin repetir */
function suma(l){const eran=H.mensajes.at(-1)?.id||0,M=new Map(H.mensajes.map(m=>[m.id,m]));for(const m of l)M.set(m.id,m);H.mensajes=[...M.values()].sort((a,b)=>a.id-b.id).slice(-MAX);
 if(eran&&!abierto()&&H.mensajes.some(m=>m.id>eran&&!m.borrado&&m.uid!==quien&&!mudos().includes(m.uid)))H.nuevo=true;pintaTodo();punto()}
const punto=()=>$('bChat').classList.toggle('nueva-n',H.nuevo);
async function trae(){const l=await pide(()=>api().lee());if(Array.isArray(l))suma(l)}
async function late(){if(!H.va||document.hidden)return;const con=abierto();let r=await pide(()=>api().presente(con));if(r.error==='partida'&&await NUBE.sube())r=await pide(()=>api().presente(con));if(!H.va||r.error)return;H.n=r.n;H.mod=r.mod;if(r.lista){H.gente=r.lista;pintaGente()}pintaRed()}
/* Se conecta solo con cuenta, normas aceptadas y ya dentro del mapa */
function cambia(){const u=NUBE.yo?.uid||'',debe=!!(u&&G.chat&&api()&&!document.body.classList.contains('en-portada'));
 if(u!==quien||!debe&&H.va){quien=u;if(H.va){H.va=false;fin++;ONLINE.enciende(false);clearInterval(reloj);if(u)api()?.adios();api()?.para()}Object.assign(H,{mensajes:[],gente:[],n:0,mod:false,nuevo:false,red:''});punto();if(abierto())arma()}
 if(debe&&!H.va){H.va=true;const v=++fin;H.red='Conectando…';pintaRed();api().escucha(m=>{if(v===fin)suma([m])},ok=>{if(v!==fin)return;H.red=ok?'':'Reconectando…';pintaRed();if(ok)trae()});ONLINE.enciende(true);late();reloj=setInterval(late,LATIDO)}}
function abre(p){crea();if(p)H.pest=p;H.nuevo=false;punto();caja.hidden=false;arma();cambia();late();abajo();if(innerWidth>900&&H.pest==='chat')q('form input')?.focus({preventScroll:true})}
function cierra(){if(!abierto())return;caja.hidden=true;$('bChat').focus({preventScroll:true})}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&H.va){late();trae()}});
return {abre,cierra,cambia,alterna:p=>!abierto()?abre(p):p&&H.pest!==p&&G.chat&&NUBE.yo?q(`[data-p=${p}]`).click():p||H.pest!=='duelos'||!G.chat||!NUBE.yo?cierra():q('[data-p=chat]').click(),estado:H}})();
