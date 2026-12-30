/* Personajes del jugador: aspecto y tamaño. Sus bonos están en juego/js/personajes.js. W,H: tamaño en el mapa; x,y: dónde quedan los pies; luz: aclara a los de ropa oscura. Los números salen de herramientas/recortar-heroes.py.
   Los nuevos se agregan aquí y dicen cómo se consiguen (ver pideNivel). */
const HEROES={
caballero:{n:'Caballero',d:'Armadura gastada, capa roja y ninguna prisa.',W:137,H:203,x:68,y:190},
hechicero:{n:'Hechicero',d:'Lee el destino en su libro y lo corrige con su bastón.',W:122.4,H:202.6,x:54.6,y:192.3,luz:1.15},
enano:{n:'Enano',d:'Bajo, ancho y armado con la mandíbula de un dragón.',W:124.8,H:159.9,x:53.6,y:149.3,luz:1.15},
elfa:{n:'Elfa oscura',d:'Si la viste llegar, es porque ella quiso.',W:139.1,H:178.8,x:78.4,y:168.4,luz:1.45},
segadora:{n:'Segadora',d:'Su guadaña brilla cuando hay almas cerca.',W:151.7,H:196.9,x:95.6,y:186.3,luz:1.35},
astado:{n:'Druida',d:'Las runas de su armadura son más viejas que los reinos.',W:150.9,H:203,x:79.6,y:192.2,luz:1.35}};
/* Bono y habilidad para leer: los mismos datos que usa el duelo */
const bonoHeroe=k=>{const p=PERSONAJES[k];return `<span class="estilo">${p.estilo}</span><p><b>Bono fijo</b>${p.fijo}</p><p><b>${p.n} · 1 vez por duelo</b>${p.t}</p>`};
const heroe=()=>HEROES[G.heroe]?G.heroe:'caballero',caraHeroe=(k=heroe())=>k==='caballero'?'../imagenes/tablero/caballero-cara.jpg':`../imagenes/heroes/${k}-cara.jpg`,apodo=()=>G.nombre||'Viajero';
/* Imagen de perfil: con cuenta sale la foto de Google, salvo que el jugador elija la de su personaje (G.cara='heroe'). La ficha del mapa siempre es el personaje */
const caraPerfil=()=>G.cara!=='heroe'&&NUBE.foto||caraHeroe(),pintaCara=()=>{const i=$('perfil').querySelector('img');i.referrerPolicy='no-referrer';i.src=caraPerfil()};
async function cambiaImagen(){const g=NUBE.foto,mia=caraPerfil()===g&&!!g,op=(o,src,t,si)=>`<button class="cara" data-o="${o}" aria-pressed="${si}"><img src="${src}" alt="" referrerpolicy="no-referrer"><span>${t}</span></button>`;
 const o=await ventana(`<h2>Imagen de perfil</h2><div class="caras">${op(10,caraHeroe(),'Tu personaje',!mia)}${g?op(11,g,'Tu foto de Google',mia):''}</div>${g?'':`<p class="nota">${NUBE.yo?'Tu foto de Google no está disponible en este momento.':NUBE.hay?'Entra con Google para usar la foto de tu cuenta.':'La foto de Google solo se puede usar en la versión de internet del juego.'}</p>`}`,[['Volver',1],...(NUBE.hay&&!NUBE.yo?[['Entrar con Google']]:[])]);
 if(o===1)await NUBE.entra();if(o>9){G.cara=o===10?'heroe':'google';guarda();pintaCara()}}
const NOMBRE_OK=/^[\p{L}\p{N}](?:[\p{L}\p{N} _-]{1,14})[\p{L}\p{N}]$/u,limpiaNombre=s=>s.normalize('NFC').replace(/\s+/g,' ').trim();
/* La figura animada va en su propio archivo y se carga solo la del personaje elegido */
const cargaHeroe=k=>k==='caballero'?Promise.resolve(CABALLERO):window.HEROES_IMG?.[k]?Promise.resolve(HEROES_IMG[k]):new Promise((r,x)=>{const s=document.createElement('script');s.src=`../imagenes/heroes/${k}.js`;s.onload=()=>r(HEROES_IMG[k]);s.onerror=()=>x(Error('No cargó '+k));document.head.append(s)});
async function vistePersonaje(){const k=heroe();pintaCara();$('perfil').querySelector('b').textContent=apodo();const j=$('jinete');j.querySelector('#heroe')?.remove();try{await FICHA.monta(j,await cargaHeroe(k),HEROES[k])}catch(e){console.error('Personaje sin animación: '+e.message)}}
/* ---- Nivel: solo sirve en el mapa y desbloquea personajes. Del nivel n al siguiente hacen falta 100+20·(n−1) puntos ---- */
const EXP={duelo:35,jefe:120,mision:25,cofre:10,evento:10,fijo:10},sumaNivel=n=>100*(n-1)+10*(n-1)*(n-2);
const nivel=()=>{let n=1;while(G.exp>=sumaNivel(n+1))n++;return n},avance=()=>{const n=nivel(),a=sumaNivel(n);return (G.exp-a)/(sumaNivel(n+1)-a)},faltaNivel=()=>`Te faltan ${sumaNivel(nivel()+1)-G.exp} puntos de experiencia para el nivel ${nivel()+1}.`;
/* Cómo se consigue cada personaje: por defecto, por nivel. Los 5 que no elegiste al empezar se abren en orden en los niveles 5, 10, 15, 20 y 25.
   Uno nuevo puede llevar nivel:N, o via:'tienda' o via:'evento' con donde:'texto'; esos se entregan guardando su clave en G.propios */
const pideNivel=k=>{const h=HEROES[k];if(h.via)return Infinity;if(h.nivel)return h.nivel;return 5*(Object.keys(HEROES).filter(x=>x!==G.inicial&&!HEROES[x].via&&!HEROES[x].nivel).indexOf(k)+1)};
const abierto=k=>k===G.inicial||G.propios.includes(k)||pideNivel(k)<=nivel(),comoSeAbre=k=>HEROES[k].via?HEROES[k].donde||{tienda:'En la tienda',evento:'Recompensa de evento'}[HEROES[k].via]:'Nivel '+pideNivel(k);
async function subeNivel(){const n=nivel(),a=G.nivelVisto;if(n<=a)return;const nuevos=Object.keys(HEROES).filter(k=>k!==G.inicial&&!G.propios.includes(k)&&pideNivel(k)>a&&pideNivel(k)<=n);G.nivelVisto=n;guarda();
 if(!nuevos.length){aviso(`¡Subiste al nivel ${n}!`);return}
 await ventana(`<h2>¡Nivel ${n}!</h2><p>${nuevos.length>1?'Desbloqueaste nuevos personajes':'Desbloqueaste un nuevo personaje'}. Puedes cambiar desde tu perfil.</p><div class="nuevosH">${nuevos.map(k=>`<div><img src="../imagenes/heroes/${k}.webp" alt=""><b>${HEROES[k].n}</b></div>`).join('')}</div>${nuevos.length===1?`<div class="bono">${bonoHeroe(nuevos[0])}</div>`:''}`,[['Continuar',1]])}
/* Cambiar de personaje: solo entre los desbloqueados. Cambia el aspecto, el bono y la habilidad */
function cambiaPersonaje(){return new Promise(fin=>{const p=$('panel');let k=heroe();
 p.innerHTML=`<h2>Tus personajes</h2><div class="listaH" role="radiogroup" aria-label="Personajes">${Object.entries(HEROES).map(([x,h])=>`<button type="button" role="radio" data-h="${x}" class="${abierto(x)?'':'cerrado'}"><img src="../imagenes/heroes/${x}.webp" alt="" style="height:${Math.round(h.H/203*100)}%"><b>${h.n}</b><small>${x===heroe()?'En uso':abierto(x)?'Disponible':comoSeAbre(x)}</small></button>`).join('')}</div><div class="bono"></div><div class="ops"><button class="op">Volver</button><button class="op f"></button></div>`;$('velo').hidden=false;
 const L=[...p.querySelectorAll('[data-h]')],[no,si]=p.querySelectorAll('.op'),pon=x=>{k=x;L.forEach(b=>{b.setAttribute('aria-checked',b.dataset.h===x);b.tabIndex=b.dataset.h===x?0:-1});p.querySelector('.bono').innerHTML=bonoHeroe(x);si.textContent=x===heroe()?'En uso':abierto(x)?'Usar '+HEROES[x].n:'Se abre en: '+comoSeAbre(x);si.disabled=x===heroe()||!abierto(x)};
 L.forEach((b,n)=>{b.onclick=()=>pon(b.dataset.h);b.onkeydown=e=>{const s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();const y=L[(n+s+L.length)%L.length];y.focus();pon(y.dataset.h)}}});pon(k);
 const cierra=()=>{$('velo').hidden=true;fin()};no.onclick=cierra;si.onclick=async()=>{if(!abierto(k))return;G.heroe=k;guarda();cierra();await vistePersonaje()};L.find(b=>b.dataset.h===k).focus()})}
/* Al empezar una partida: elegir personaje y nombre. No se puede cerrar sin elegir */
function eligePersonaje(){return new Promise(listo=>{const d=document.createElement('div');d.id='eleccion';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','elTit');
 d.innerHTML=`<h1 id="elTit">Elige a tu personaje</h1><div id="filaH" role="radiogroup" aria-labelledby="elTit">${Object.entries(HEROES).map(([k,h])=>`<button type="button" role="radio" aria-checked="false" data-h="${k}" style="--a:${(h.H/203).toFixed(3)}"><span class="pose"><img src="../imagenes/heroes/${k}.webp" alt="" draggable="false"></span><b>${h.n}</b></button>`).join('')}</div>
 <form id="datosH" autocomplete="off"><p id="descH" aria-live="polite">Cada uno impulsa una estrategia distinta. Los demás se desbloquean al subir de nivel.</p><div id="bonoH" aria-live="polite"></div><label for="nomH">Tu nombre</label><input id="nomH" maxlength="16" spellcheck="false" placeholder="De 3 a 16 letras o números"><p id="errH" role="alert"></p><button class="op f" disabled>Comenzar aventura</button></form>`;
 document.body.append(d);const L=[...d.querySelectorAll('[data-h]')],i=d.querySelector('#nomH'),b=d.querySelector('.op'),er=d.querySelector('#errH');let k=null;
 const mira=()=>{const n=limpiaNombre(i.value),mal=!!FILTRO.grosero(n),ok=NOMBRE_OK.test(n)&&!mal;b.disabled=!(k&&ok);er.textContent=mal?'Ese nombre no está permitido. Elige otro.':n.length>=3&&!ok?'Usa solo letras, números, espacios y guiones.':''};
 const pon=x=>{k=x.dataset.h;L.forEach(y=>{y.setAttribute('aria-checked',y===x);y.tabIndex=y===x?0:-1});d.classList.add('hay');d.querySelector('#descH').textContent=HEROES[k].d;d.querySelector('#bonoH').innerHTML=bonoHeroe(k);x.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'});mira()};
 L.forEach((x,n)=>{x.tabIndex=n?-1:0;x.onclick=()=>pon(x);x.onkeydown=e=>{const s={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(s){e.preventDefault();const y=L[(n+s+L.length)%L.length];y.focus();pon(y)}}});
 i.oninput=mira;d.querySelector('form').onsubmit=e=>{e.preventDefault();if(b.disabled)return;G.heroe=G.inicial=k;G.nombre=limpiaNombre(i.value);daPacto();guarda();document.activeElement?.blur();d.classList.add('sale');setTimeout(()=>d.remove(),window.RAPIDO?0:500);listo()};L[0].focus({preventScroll:true})})}
