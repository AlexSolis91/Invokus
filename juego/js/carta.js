/* Diseño de las cartas de Invoria. Requiere cartas.js */
const RAREZAS=['Común','Rara','Dorada','Secreta'];
const COLOR={Fuego:'#ff7a3d',Agua:'#4aa8ff',Tierra:'#d9a55c',Aire:'#c4f1e4',Hielo:'#86dcff',Natura:'#4fd273',Veneno:'#c6e82f',Acero:'#b7c3d3',Rayo:'#ffe14a',Luz:'#fff2b8',Oscuridad:'#9a7dff',reliquia:'#4fe0bd',hechizo:'#e07bff'};
[...CARTAS,...GENERADOS].forEach(c=>c.color=COLOR[c.elemento||c.tipo]);
const W=400,H=560;
/* Altura del dibujo que se muestra al recortarlo (0 = borde superior, 50 = centro), para que el personaje se aprecie bien */
/* Altura del encuadre en %, o [horizontal, vertical] */
const FOCO={Quelodron:[40,46],Tauroskar:[70,4],'Leviatrón':[60,0],Zarcelion:[70,14],Nevaskar:[50,30],'Lluvia de Gracia':[50,30],'Orbe del Vendaval':[50,10],Aeronyx:[56,14],Drosarion:[62,34],Gorumbak:[50,24],Rakauro:[52,14],Carmesius:[50,4],Calderyx:[34,14],Halkyron:[42,46],Corvenath:[50,20],Behemor:[70,14],'Dados de Jade':[46,30],'Cepo Infernal':[50,44],Nemeroth:[52,22],Thalgorak:[50,14],Kaldrion:[54,10],Lithorok:[56,16],Krisorax:[70,12],Nacarion:[62,20],Araknyss:[50,36],Thordrim:[50,12],Cindralok:[48,14],Krokthul:[30,12],Ferrokhar:[46,18],Cervandor:[46,20],Zarkhul:[44,26],Gravemor:[44,14],Jotunvar:[54,16],Karvoth:[62,10],Grizzak:[50,24],Terragor:[50,12],Leondar:[56,16],Eldoran:[50,26],Kaelion:[52,18],Nahirion:[60,16],Raigorn:[62,34],Altharion:[56,16],Zephyrak:[58,56],Velisath:[30,28],Skolgarth:[58,28],Serkator:[46,14],Coralion:[48,14],Gorvath:[70,14],Espinarok:[66,16],Krionthar:[48,4],Runakhar:[50,24],Magnethar:[42,30],Kolossar:[46,26],Pestalgor:[56,22],Skarvyn:[60,30],Vorhalt:[52,28],Fenrath:[74,14],Osgorath:[50,24],Pyraxes:[58,34],Brasgorn:[44,28],Azgareth:[52,8],Thanakar:[58,10],Mogrulth:[46,4],Yvandor:[46,18],Bjornak:[26,14],Kazrel:[50,18],Voltusk:[38,48],Kogarashi:[52,14],Ofidrax:[42,8],Robotus:[48,30],Aurokron:[56,12],Bastior:[50,18],Vesperak:[42,40],Carnathor:[60,10],Marekai:[50,8],Aquilor:[50,4],Faelkor:[42,10],'Dark Castus':[52,6],Kaprion:[62,14],Meltus:[30,2],Doryan:[50,12],'Rey Galandur':[74,10],Pladyades:[42,4],Seth:[47,18],Ra:[50,20],'Inmortal Osiris':[50,0],Anubis:[50,0],Hidrolanza:[50,50],'Ritual de las Mil Almas':[50,40],'Lamento Encadenado':[40,20],'Llamado del Averno':[50,46],'Demonio del Averno':[68,30],'Apocalipsis Solar':[48,60],'Vórtice Profundo':[56,55],Grifaldor:[50,14],Ursakar:[50,4],Monolithor:[50,0],Akagetsu:[50,24],Vaelorn:[60,14],Ferrumgar:[50,0],Mortagar:[50,0],Sanguira:[50,4],Calabrixa:[50,0],'Calabaza Voraz':[40,60],Falcedrax:[50,10],Zarzavor:[50,6],Magmarius:[48,4],'Castor el Nórdico':[58,6],Selendur:[50,8],Hrimgar:[42,20],Musgarok:[34,6],Valkirius:[42,60],Egidion:[62,50],'Oráculo del Destino':[72,6],'Mega Descarga':[50,38],Dracodarkness:[30,100,42],'Tectodón':[60,62],Obsidrax:[50,12],Aldebrand:[50,4],Hirkanor:[62,18],Sylvaron:[50,10],Ventharis:[60,12],Astraeon:[70,6],Noctharion:[50,6],Ossarkan:[58,8],'Grand Pretorius':[45,12],'Bola de Fuego':88,Cinerath:10,Cernaris:10,'Pacto de Sangre y Muerte':34,Vanargand:25,Xenodactyl:55,Arkael:12,Petrauro:14,Ascuara:4,'Ignadón':8,Akravex:46,Tsunagor:4,Morvenox:[50,22],Zahrakan:12,Fulgoroth:18,Rapaxia:12,Mekatronidas:14,'Dragón Espectral':[14,100],Esqueleto:0,Arcana:0,Azekiel:8,Erenmus:0,Gamasil:10,Karonte:9,Kogarashi:4,Nagunko:2,Oceanus:[62,0],Roruk:4,Volcanus:22,'Yagumaki el Castigo':10};
/* El tercer valor es la altura en el formato reducido, si necesita otra */
const foco=(c,chica)=>{const [x,y,z]=[FOCO[c.nombre]??50].flat().length>1?FOCO[c.nombre]:[50,FOCO[c.nombre]??50];return `object-position:${x}% ${chica&&z!=null?z:y}%`};

/* Contorno: esquinas cortadas en monstruos, cóncavas en reliquias */
function contorno(tipo,i){
  if(tipo==='reliquia'){const R=24+i,x=Math.sqrt(R*R-i*i);
    return `M${x} ${i}H${W-x}A${R} ${R} 0 0 0 ${W-i} ${x}V${H-x}A${R} ${R} 0 0 0 ${W-x} ${H-i}H${x}A${R} ${R} 0 0 0 ${i} ${H-x}V${x}A${R} ${R} 0 0 0 ${x} ${i}Z`}
  if(tipo==='hechizo'){ /* lados y base en punta */
    const a=i+11,c=a+24-i*.586,p=i*1.35,m=H/2,k=20+i*.3;
    return `M${c} ${i}H${W-c}L${W-a} ${c-11}V${m-k}L${W-p} ${m}L${W-a} ${m+k}V${H-c}L${W-c} ${H-a}H${W/2+k}L${W/2} ${H-p}L${W/2-k} ${H-a}H${c}L${a} ${H-c}V${m+k}L${p} ${m}L${a} ${m-k}V${c-11}Z`}
  const c=i+26-i*.586;
  return `M${c} ${i}H${W-c}L${W-i} ${c}V${H-c}L${W-c} ${H-i}H${c}L${i} ${H-c}V${c}Z`}
const aro=(t,a,b)=>contorno(t,a)+contorno(t,b);

const TONO=['#fff','#a9d4ff','#ffcf5a','url(#iris)'];
const GLIFO=['M12 6V18','M12 6L17.4 15.4H6.6Z','M12 5.6L18.4 12L12 18.4L5.6 12Z','M12 4.6L14 10L19.4 12L14 14L12 19.4L10 14L4.6 12L10 10Z'];
const sello=n=>`<circle cx="12" cy="12" r="10"/><path d="${GLIFO[n]}"/>`;
const iris='<defs><linearGradient id="iris" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ff7ba6"/><stop offset=".35" stop-color="#ffe07a"/><stop offset=".65" stop-color="#6df0b0"/><stop offset="1" stop-color="#8fa8ff"/></linearGradient></defs>';

/* Alfabeto rúnico propio para el círculo de invocación */
const RUNAS=['M0 -6V6M0 -6L5 -1','M-4 -6L4 6M4 -6V0','M-4 6V-6L4 0','M0 -6V6M-4 0H4','M-4 -6H4L-4 6H4','M0 6V-2M-4 -6L0 -2L4 -6','M-4 -6V6M4 -6V6M-4 0L4 -3','M0 -6L4 0L0 6L-4 0Z','M-4 6L0 -6L4 6'];
function circulo(){let s='';for(let k=0;k<100;k++){const a=k*3.6;
  s+=`<path transform="rotate(${a} 200 855) translate(200 350)" d="${RUNAS[(k*7+(k>>2))%RUNAS.length]}"/>`}return s}

const ICONO={
 Hielo:[0,60,120].map(a=>`<path transform="rotate(${a} 33 33)" d="M33 17V49M28 21L33 26L38 21M28 45L33 40L38 45"/>`).join(''),
 Fuego:'<path d="M33 15C41 24 45 29 43 38A10.5 10.5 0 0 1 23 38C22 32 26 30 27 24C31 27 32 29 32 32C35 28 35 21 33 15Z"/>',
 Agua:'<path d="M33 15C41 26 45 32 45 38A12 12 0 0 1 21 38C21 32 25 26 33 15ZM27 39A6.5 6.5 0 0 0 33 45"/>',
 Tierra:'<path d="M15 46L28 22L36 36L40 30L51 46ZM24 30L28 33L32 30"/>',
 Aire:'<path d="M16 27H38A5.5 5.5 0 1 0 33 20M16 34H46A5.5 5.5 0 1 1 41 41M16 41H32A4.5 4.5 0 1 1 28 48"/>',
 Natura:'<path d="M20 45C16 28 27 18 48 18C49 38 39 50 20 45ZM18 49C24 38 31 31 39 27"/>',
 Veneno:'<path d="M21 32A12 12 0 1 1 45 32C45 36 42 38 41 40V46H25V40C24 38 21 36 21 32ZM28.5 32V33.5M37.5 32V33.5M31 46V42M35 46V42"/>',
 Acero:'<path d="M33 16L47.7 24.500V41.500L33 50L18.300 41.500V24.500Z"/><circle cx="33" cy="33" r="6"/>',
 Rayo:'<path d="M37 14L21 36H32L28 52L45 29H34Z"/>',
 Luz:'<circle cx="33" cy="33" r="7"/>'+[0,45,90,135,180,225,270,315].map(a=>`<path transform="rotate(${a} 33 33)" d="M33 21V15"/>`).join(''),
 Oscuridad:'<path d="M40 17A17 17 0 1 0 49 41A14 14 0 0 1 40 17Z"/>',
 hechizo:'<path d="M33 15L37.500 28.500L51 33L37.500 37.500L33 51L28.500 37.500L15 33L28.500 28.500Z"/><circle cx="33" cy="33" r="3"/>',
 reliquia:'<path d="M33 17L46 24V37L33 50L20 37V24Z M33 25L39 32L33 41L27 32Z"/>'};
const anillo=(id)=>`<circle cx="33" cy="33" r="29" fill="#0d1015" stroke="url(#${id})" stroke-width="3"/><circle cx="33" cy="33" r="23.5" fill="#1a1f27" stroke="var(--c)" stroke-opacity=".55"/>`+
 Array.from({length:12},(_,k)=>`<path transform="rotate(${k*30} 33 33)" d="M33 6.5V9" stroke="var(--c)" stroke-width="1.6"/>`).join('');
const PARADAS=[['#fff','#fff'],['#f4faff','#5f7796'],['#fff0b5','#b0781a'],['#ff7ba6','#ffe07a','#6df0b0','#8fa8ff']];
const ESPADA='<svg class="ico" viewBox="0 0 24 24" role="img" aria-label="ATK"><g transform="rotate(45 12 12)" stroke="#150a04" stroke-width="1.1" stroke-linejoin="round"><path d="M12 -2.5L15 2V15H9V2Z" fill="#f4f7fb"/><path d="M12 -2.5L15 2V15H12Z" fill="#a9b6c6" stroke="none"/><path d="M5.5 14.5L18.5 14.5L17.3 17.6H6.7Z" fill="#ff9d3c"/><path d="M10.6 17.6H13.4V22.5H10.6Z" fill="#b8561c"/><circle cx="12" cy="24" r="2" fill="#ff9d3c"/></g></svg>';
const CORAZON='<svg class="ico" viewBox="0 0 24 24" role="img" aria-label="HP"><path d="M12 22C4.5 16 1.5 12.4 1.5 8A5.6 5.6 0 0 1 12 5.4A5.6 5.6 0 0 1 22.5 8C22.5 12.4 19.500 16 12 22Z" fill="#f23a4e" stroke="#2a0409" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 22C19.500 16 22.500 12.400 22.500 8A5.600 5.600 0 0 0 18 2.700C20 9 17 16 12 22Z" fill="#a8142c"/><path d="M4.600 8.200A3 3 0 0 1 7.400 5.200" fill="none" stroke="#ffc2c9" stroke-width="1.800" stroke-linecap="round"/></svg>';
let uid=0;
/* Fondos de la Dorada: banda de oro pulido y panel oscuro con rayos grabados */
const ORO_BANDA=`<defs><linearGradient id="oroB" gradientUnits="userSpaceOnUse" x1="0" x2="400" y1="0" y2="0"><stop stop-color="#a8701a"/><stop offset=".22" stop-color="#ffe59a"/><stop offset=".42" stop-color="#c98c25"/><stop offset=".6" stop-color="#fff0b8"/><stop offset=".8" stop-color="#c0831f"/><stop offset="1" stop-color="#f2c868"/></linearGradient>
<radialGradient id="oroF" gradientUnits="userSpaceOnUse" cx="200" cy="364" r="330"><stop stop-color="#5a3c0f"/><stop offset=".45" stop-color="#2c1d08"/><stop offset="1" stop-color="#150d03"/></radialGradient></defs>
<circle cx="200" cy="855" r="520" fill="url(#oroB)"/>`;
const ORO_FONDO=`<circle cx="200" cy="855" r="491" fill="url(#oroF)" stroke="#6b430a" stroke-width="2"/><g stroke="#ffd36b" stroke-opacity=".09">${Array.from({length:41},(_,k)=>{const a=(k-20)*4.5*Math.PI/180;return `<path d="M${200+Math.sin(a)*30} ${364+Math.cos(a)*30}L${200+Math.sin(a)*520} ${364+Math.cos(a)*520}"/>`}).join('')}</g>`;
/* Fondos de la Rara: banda de platino pulido y panel de acero azulado */
const PLATA_BANDA=`<defs><linearGradient id="plaB" gradientUnits="userSpaceOnUse" x1="0" x2="400" y1="0" y2="0"><stop stop-color="#6f86a3"/><stop offset=".2" stop-color="#f3f9ff"/><stop offset=".4" stop-color="#8ba3c0"/><stop offset=".6" stop-color="#fff"/><stop offset=".8" stop-color="#8098b6"/><stop offset="1" stop-color="#d5e4f4"/></linearGradient>
<radialGradient id="plaF" gradientUnits="userSpaceOnUse" cx="200" cy="364" r="330"><stop stop-color="#3d5270"/><stop offset=".45" stop-color="#1b2636"/><stop offset="1" stop-color="#0b111a"/></radialGradient></defs>
<circle cx="200" cy="855" r="520" fill="url(#plaB)"/>`;
const PLATA_FONDO=ORO_FONDO.replace('url(#oroF)','url(#plaF)').replace('#6b430a','#4c607b').replace('#ffd36b','#d8ecff');
/* Llama de mana: siempre azul, para que el costo se reconozca en cualquier carta */
function llama(costo){const i='l'+(++uid);return `<div class="mana"><svg viewBox="0 0 100 132"><defs>
<linearGradient id="${i}a" x1=".2" y1="0" x2=".7" y2="1"><stop stop-color="#8fe6ff"/><stop offset=".45" stop-color="#2b8dff"/><stop offset="1" stop-color="#0c3fd0"/></linearGradient>
<radialGradient id="${i}b" cx=".5" cy=".62" r=".6"><stop stop-color="#0d3fa8"/><stop offset="1" stop-color="#04123f"/></radialGradient></defs>
<g class="fuego"><path d="M46 2C61 20 61 34 55 45C62 39 66 31 65 20C77 38 73 50 80 62C84 65 85 61 85 55C99 76 97 99 80 111C68 119 56 121 50 130C44 121 32 119 20 111C3 99 1 82 5 65C8 73 11 76 15 76C9 58 13 46 24 35C23 43 25 47 28 49C33 32 51 22 46 2Z" fill="url(#${i}a)" stroke="#03102e" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/>
<path d="M46 2C61 20 61 34 55 45C62 39 66 31 65 20C77 38 73 50 80 62C84 65 85 61 85 55C99 76 97 99 80 111C68 119 56 121 50 130C44 121 32 119 20 111C3 99 1 82 5 65C8 73 11 76 15 76C9 58 13 46 24 35C23 43 25 47 28 49C33 32 51 22 46 2Z" fill="none" stroke="#a9efff" stroke-width="2" stroke-linejoin="round"/>
<path d="M49 14C53 32 42 40 33 52C25 63 20 74 24 90M67 32C70 46 72 54 80 68C86 80 84 92 78 99" fill="none" stroke="#c9f6ff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/></g>
<path d="M51 45C54 58 80 66 79 88C78 105 64 113 50 114C36 113 22 105 21 88C21 70 46 64 51 45Z" fill="url(#${i}b)" stroke="#7fdcff" stroke-width="2"/>
</svg><strong>${costo}</strong></div>`}
function insignia(r){const id='m'+(++uid),p=PARADAS[r];
 return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${p.map((c,i)=>`<stop offset="${i/(p.length-1)}" style="stop-color:${c}"/>`).join('')}</linearGradient></defs>`+anillo(id)}

const resaltar=t=>t.replace(/ %/g,'\u00a0%').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/Auras? de (?:Protección Sagrada|Escudo Sagrado|\p{Lu}\p{L}+)|Aura (?:Gélida|Tóxica)|Congelación|Encadenado|Incitar|Quemadura|Debilidad|Sangrado|Confusión|Posesión|Agotamiento|Quebranto|Putrefacción|Silencio/gu,'<em>$&</em>');

function crear(c,r){
 const t=c.tipo,el=document.createElement('article');
 el.className=`carta ${t} r${r+1}`;el.style.setProperty('--c',c.color);
 el.setAttribute('aria-label',`${c.nombre}, ${RAREZAS[r]}`);
 el.style.setProperty('--fuera',`path("${contorno(t,0)}")`);
 el.style.setProperty('--banda',`path(evenodd,"${aro(t,0,11)}")`);
 const g=r?4.5:3;
 el.style.setProperty('--filo',`path(evenodd,"${aro(t,0,r?3.5:3)}${aro(t,11-g,11)}")`);
 const x=[131,177,223,269],y=v=>855-Math.sqrt(520*520-(v-200)**2);
 const sellos=x.map((v,n)=>`<g class="sello ${n<=r?'on':''}" style="--n:${n}" transform="translate(${v-16} ${y(v)-16}) scale(1.333)"><circle cx="12" cy="12" r="12" fill="#0b0d11"/><g class="apagado" fill="none" stroke-width="1.3">${sello(n)}</g>${n<=r?`<g class="enc" fill="none" stroke="${TONO[n]}" stroke-width="2" style="filter:drop-shadow(0 0 3px ${n===3?'#fff':TONO[n]})">${sello(n)}</g>`:''}</g>`).join('');
 let ch='';for(let k=0;k<[0,12,14,22][r];k++)ch+=`<i class="chispa" style="left:${4+Math.random()*90}%;top:${3+Math.random()*(k%4?46:92)}%;--d:${8+Math.random()*13}px;--v:${2.4+Math.random()*3}s;--r:${-Math.random()*5}s"></i>`;
 el.innerHTML=`<div class="lienzo"><div class="inclina"><div class="halo"></div>
 <div class="cara">
  <img class="arte" src="${c.img}" style="${foco(c)}" alt=""><div class="arte-luz"></div><div class="foil"></div>
  <div class="hoja"><svg class="panel" viewBox="0 0 400 860">${iris}
   ${r===2?ORO_BANDA:r===1?PLATA_BANDA:`<circle cx="200" cy="855" r="520" fill="#10141a"/><circle cx="200" cy="855" r="520" fill="var(--c)" fill-opacity=".05"/>`}
   <circle cx="200" cy="855" r="520" fill="none" stroke="${r===2?"#fff0b5":r===1?"#f4faff":"var(--c)"}" stroke-width="2"/>
   ${r===2?ORO_FONDO:r===1?PLATA_FONDO:`<circle cx="200" cy="855" r="491" fill="#0c0f14" stroke="var(--c)" stroke-opacity=".4"/>`}
   <g class="runas" fill="none" stroke="${r===2?"#3a2405":r===1?"#1d2b3e":"var(--c)"}" stroke-opacity="${r===2||r===1?1:.75}" stroke-width="${r===2||r===1?2:1.5}" stroke-linejoin="round">${circulo()}</g>
   ${sellos}
   <path d="M40 430H360" stroke="${r===2?"#e0ab45":r===1?"#cfe2f6":"var(--c)"}" stroke-opacity="${r===2||r===1?.7:.3}"/></svg>
  <div class="nombre"><span>${c.nombre}</span></div>
  <div class="linea">${t==='monstruo'?`<b>${c.elemento}</b><i>/</i>${c.raza}<i>/</i>${c.clase==='sin clase'?'Invocación':c.clase}`:t==='hechizo'?`<b>Hechizo</b>${c.efectos.slice(0,r+1).filter(e=>!e.startsWith('**')).length>1?'<i>/</i>Elige 1 efecto':''}`:'<b>Reliquia</b>'}</div>
  ${t==='monstruo'?`<div class="dato atk">${ESPADA}<strong>${c.atk}</strong></div><div class="dato hp">${CORAZON}<strong>${c.hp}</strong></div>`:''}
  <ul class="efectos">${c.efectos.slice(0,r+1).map((e,n)=>`<li><svg viewBox="0 0 24 24" fill="none" stroke="${TONO[n]}" stroke-width="1.8" role="img" aria-label="${RAREZAS[n]}">${sello(n)}</svg><span>${resaltar(e)}</span></li>`).join('')}</ul></div>
  <button type="button" class="ver-ef" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15L12 8L19 15"/></svg><span>Ver efectos</span></button>
  <div class="marco-osc"></div><div class="marco"></div><div class="brillo"></div>${ch}
 </div>
 ${llama(c.costo)}
 <div class="insignia elem"><svg viewBox="0 0 66 66">${insignia(r)}<g fill="none" stroke="var(--c)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ICONO[c.elemento||t]}</g></svg></div>
 </div></div>`;
 el.querySelector('.ver-ef').addEventListener('click',e=>{e.stopPropagation();abrir(el)});
 el.addEventListener('pointermove',e=>{const b=el.getBoundingClientRect();
  el.style.setProperty('--ix',((e.clientX-b.left)/b.width-.5)*18);el.style.setProperty('--iy',-((e.clientY-b.top)/b.height-.5)*14)});
 el.addEventListener('pointerleave',()=>{el.style.setProperty('--ix',0);el.style.setProperty('--iy',0)});
 return el}

/* Sube o baja la hoja con el nombre para mostrar u ocultar los efectos */
function abrir(el,si=!el.classList.contains('abierta')){el.classList.toggle('abierta',si);el.dispatchEvent(new CustomEvent('hoja',{bubbles:true,detail:si}));const b=el.querySelector('.ver-ef');b.setAttribute('aria-expanded',si);b.querySelector('span').textContent=si?'Ocultar efectos':'Ver efectos'}

/* Carta sin hoja de efectos, para revelar o elegir */
function fija(c,r){const k=crear(c,r);k.classList.add('fija');k.querySelector('.efectos').remove();k.querySelector('.ver-ef').remove();return k}

/* Ajusta la letra para que nombre y efectos siempre quepan */
function ajustar(el){
 const u=el.querySelector('.efectos');let f=20;
 if(u){do{u.style.setProperty('--t',f+'px');f-=.25}while(f>10&&[...u.children].reduce((s,l)=>s+l.offsetHeight,0)+(u.children.length-1)*f*.55>u.clientHeight);
 /* La hoja sube solo lo que ocupan los efectos */
 el.style.setProperty('--sube',Math.max(-284,496-438-[...u.children].reduce((s,l)=>s+l.offsetHeight,0)-(u.children.length-1)*(f+.25)*.55)+'px')}
 const n=el.querySelector('.nombre'),s=n.firstChild;let z=33;while(s.offsetWidth>n.clientWidth&&z>16)n.style.fontSize=--z+'px'}

/* Destellos del formato reducido: lugares fijos, cada uno a su tiempo */
const destellos=n=>[[16,14,15],[74,30,12],[34,58,11],[84,66,15],[10,74,10],[56,9,10]].slice(0,n).map(([x,y,d],k)=>`<i class="chispa" style="left:${x}%;top:${y}%;--d:${d}px;--v:${(2.6+k*.45).toFixed(2)}s;--r:${-(Math.random()*4).toFixed(2)}s"></i>`).join('');
/* Formato reducido: dibujo, costo, elemento y valores */
function mini(c,r){const d=document.createElement('div');d.className='mini r'+(r+1);d.style.setProperty('--c',c.color);
 d.innerHTML=`<div class="halo"></div><div class="borde"></div><div class="dentro"><img src="${c.img}" style="${foco(c,true)}" alt="${c.nombre}, ${RAREZAS[r]}"><div class="foil"></div>${c.atk?`<div class="pie"><span>${ESPADA}<b class="v-atk">${c.atk}</b></span><span>${CORAZON}<b class="v-hp">${c.hp}</b></span></div>`:`<div class="pie solo"${c.nombre.length>13?` style="font-size:${Math.max(.55,13.5/c.nombre.length).toFixed(2)}em"`:''}><b class="nom">${c.nombre}</b></div>`}<div class="brillo"></div>${destellos([0,4,5,6][r])}</div>${llama(c.costo)}<div class="insignia elem"><svg viewBox="0 0 66 66">${insignia(r)}<g fill="none" stroke="var(--c)" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">${ICONO[c.elemento||c.tipo]}</g></svg></div>`;return d}

/* Reverso: círculo de invocación con la llama de mana al centro */
function reverso(){const e=document.createElement('div');e.className='carta dorso';e.style.setProperty('--c','#4db4ff');
 e.style.setProperty('--fuera',`path("${contorno('monstruo',0)}")`);e.style.setProperty('--filo',`path(evenodd,"${aro('monstruo',0,6)}${aro('monstruo',18,22)}")`);
 const runas=Array.from({length:24},(_,k)=>`<path transform="rotate(${k*15} 200 345) translate(200 209) scale(1.500)" d="${RUNAS[(k*5)%RUNAS.length]}"/>`).join('');
 e.innerHTML=`<div class="lienzo"><div class="cara"><svg viewBox="0 65 400 560" width="400" height="560"><defs><radialGradient id="dor"><stop stop-color="#17467c"/><stop offset=".55" stop-color="#0c1c38"/><stop offset="1" stop-color="#070b16"/></radialGradient></defs><rect width="400" height="690" fill="url(#dor)"/><g fill="none" stroke="#5fc3ff" stroke-width="4"><circle cx="200" cy="345" r="156"/><circle cx="200" cy="345" r="116"/><path d="M200 229L300 403H100ZM200 461L100 287H300Z" stroke-opacity=".55" stroke-width="3"/><g stroke-width="2.500">${runas}</g><path d="M200 60V150M200 540V630M60 120L110 200M340 120L290 200M60 570L110 490M340 570L290 490" stroke-opacity=".4" stroke-width="3"/></g></svg><div class="marco"></div></div><div class="mana">${llama('').replace(/^<div class="mana">|<strong>.*$/g,'')}</div></div>`;return e}

/* Reverso con las medidas del formato reducido */
function miniReverso(){const e=document.createElement('div');e.className='mini dorsito';
 const runas=Array.from({length:18},(_,k)=>`<path transform="rotate(${k*20} 69 92) translate(69 42) scale(.62)" d="${RUNAS[(k*5)%RUNAS.length]}"/>`).join('');
 e.innerHTML=`<div class="borde"></div><div class="dentro"><svg viewBox="3 3 132 178" width="132" height="178"><rect width="138" height="184" fill="#0a1830"/><circle cx="69" cy="92" r="66" fill="#17467c" opacity=".55"/><g fill="none" stroke="#5fc3ff" stroke-width="1.8"><circle cx="69" cy="92" r="57"/><circle cx="69" cy="92" r="42"/><path d="M69 50L105 113H33ZM69 134L33 71H105Z" stroke-opacity=".5" stroke-width="1.3"/><g stroke-width="1.1">${runas}</g><path d="M69 10V32M69 152V174M18 22L36 46M120 22L102 46M18 162L36 138M120 162L102 138" stroke-opacity=".45" stroke-width="1.4"/></g></svg></div><div class="mana">${llama('').replace(/^<div class="mana">|<strong>.*$/g,'')}</div>`;return e}
