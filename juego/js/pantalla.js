/* Pantalla del duelo: dibuja el estado del motor, anima lo que pasa y pide las decisiones */
const campo=$('campo'),mesa=$('mesa'),{def:defi,esMon,esRel,buscar}=Motor;
let ajustes={musica:.5,efectos:.7,batalla:'completa'};try{Object.assign(ajustes,JSON.parse(localStorage.getItem('konvokus.ajustes')||'{}'))}catch{}
Sonido.volumen(ajustes);const suena=(...a)=>Sonido.suena(...a);
/* Sonido de todos los botones del menú y la interfaz. Las cartas no lo usan. El primer toque espera a que el audio despierte */
Sonido.enciende();document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.disabled||b.matches('.pieza,.opcion-c,.naipe'))return;const k=b.closest('#ventana,#peticion')?'boton':'clic';if(Sonido.listo())suena(k);else setTimeout(suena,220,k)},{capture:true});
let vel=1,auto=false,sinAvisos=false,E=null,partida=0,piezas=new Map(),espero=null,sel=null,diario=[],eleccion={mazo:'dragones',rival:'azar',rareza:'mezcla'}; // rareza: siempre mezclada para los jugadores; solo las pruebas la cambian
const espera=ms=>new Promise(r=>Reloj.tras(r,ms/vel));
/* Con la pestaña oculta el navegador detiene las animaciones: el reloj evita que el duelo se quede esperando */
const anima=(el,k,ms,easing='ease-out')=>Promise.race([el.animate(k,{duration:ms/vel,easing}).finished.catch(()=>{}),espera(ms+60*vel)]);
const ficha=(c,k)=>{const d=document.createElement('div');d.className='ficha';d.style.setProperty('--k',k);d.append(c?mini(defi(c),c.r):miniReverso());return d};
const K=[71/138*1.04,66/138*1.04]; // tamaño de las cartas del campo: propio y rival
const carta=(c,e,sola)=>{const k=(sola?fija:crear)(defi(c),c.r);k.style.setProperty('--e',e);return k};
const nombre=id=>{const c=buscar(E,id);return c?c.n:piezas.get(id)?.c.n||'Carta'};
const quien=p=>p===0?'Tú':'Rival';

/* Casillas pintadas en la ilustración: 0 es el jugador, 1 el rival */
const CAS=[
 {m:{y:485,w:71,h:88,x:[455,564,671,778,886]},a:{y:588,w:71,h:90,x:[452,561,671,780,891]}},
 {m:{y:282,w:66,h:79,x:[469,571,672,773,875]},a:{y:194,w:63,h:74,x:[475,574,672,770,868]}}];
const PILAS=[{mazo:{x:1003,y:483,w:76,h:90},tumba:{x:341,y:483,w:76,h:90}},{mazo:{x:985,y:282,w:69,h:80},tumba:{x:360,y:282,w:70,h:80}}];
/* Lo que sobra de pantalla alrededor del campo de 1344x756, en unidades del campo: ahí se corren los paneles, los botones y las manos.
   z agranda la interfaz cuando sobra a los lados, como en el teléfono */
const BORDE={x:0,y:0,l:0,r:0,t:0,b:0,z:1};
const PANEL=[{get x(){return 2-BORDE.l+228*BORDE.z},get y(){return 756+BORDE.b-68*BORDE.z}},{get x(){return 1342+BORDE.r-228*BORDE.z},get y(){return 2-BORDE.t+58*BORDE.z}}];

/* ---------- Estados ---------- */
const ESTADO={
 Furia:['M12 3C14 8 19 10 17 16A5 5 0 0 1 7 16C6 12 10 10 12 3Z','+50 % de ATK.'],Frenesí:['M4 20L20 4M20 11V4H13M6 6L18 18','+50 % de probabilidad de crítico.'],
 Contraataque:['M4 12A8 8 0 1 0 8 5M8 1V6H13','Si sobrevive a un ataque, devuelve daño igual a su ATK.'],Regeneración:['M12 5V19M5 12H19','Cura 10 % de su HP máximo al final de cada turno.'],
 Luz:['M12 2V6M12 18V22M2 12H6M18 12H22M12 9A3 3 0 1 0 12 15A3 3 0 1 0 12 9','No sufre desventaja de elemento y causa 10 % más de daño.'],Protección:['M12 2V22M6 8H18','Protección Sagrada: no puede recibir Maldiciones nuevas.'],
 Escudo:['M12 3L20 6V12C20 17 16 20 12 22C8 20 4 17 4 12V6Z','Escudo Sagrado: absorbe ataques sin recibir daño.'],Sigilo:['M3 12C7 6 17 6 21 12C17 18 7 18 3 12M5 20L19 4','No puede recibir ataques.'],
 Provocación:['M12 3V14M12 19V20','Los enemigos solo pueden atacarlo a él.'],Gélida:['M12 2V22M3 7L21 17M21 7L3 17','Al ser atacado, 50 % de probabilidad de congelar al atacante.'],
 Encadenado:['M9 8H6A4 4 0 0 0 6 16H9M15 8H18A4 4 0 0 1 18 16H15M10 12H14','No puede atacar.'],Quemadura:['M12 3C14 8 19 10 17 16A5 5 0 0 1 7 16C6 12 10 10 12 3Z','Pierde 10 % de su HP máximo al inicio del turno de su dueño.'],
 Veneno:['M12 3C16 9 19 12 19 16A7 7 0 0 1 5 16C5 12 8 9 12 3Z','Pierde 5 % de su HP máximo por acumulado al inicio del turno de su dueño.'],Debilidad:['M12 4V20M6 14L12 20L18 14','Recibe 50 % más de daño.'],
 Congelación:['M12 2V22M3 7L21 17M21 7L3 17','No puede atacar y recibe 20 % más de daño. Un ataque rompe el hielo.'],Incitar:['M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M12 8V16M8 12H16','Solo puede atacar a quien lo incitó.'],
 Fuego:['M12 3C14 8 19 10 17 16A5 5 0 0 1 7 16C6 12 10 10 12 3ZM3 21H21','Al recibir un golpe, 50 % de probabilidad de aplicar Quemadura al atacante por 2 turnos.'],
 Espinas:['M12 2L14.500 9.500L22 12L14.500 14.500L12 22L9.500 14.500L2 12L9.500 9.500Z','Al recibir un golpe, 50 % de probabilidad de aplicar Sangrado al atacante.'],
 Tóxica:['M12 3C16 9 19 12 19 16A7 7 0 0 1 5 16C5 12 8 9 12 3ZM9 15H9.100M15 15H15.100','Al recibir un golpe, 50 % de probabilidad de aplicar 1 Veneno al atacante.'],
 Asistencia:['M4 4L14 14M20 4L10 14M7 17L4 20M17 17L20 20','Cuando otro aliado ataca, 30 % de probabilidad de atacar al mismo objetivo.'],
 Armadura:['M5 4L12 6L19 4V13C19 18 15 20 12 22C9 20 5 18 5 13ZM12 6V22','Absorbe esa cantidad de daño de ataques. Al llegar a 0, se rompe.'],
 Vitalidad:['M12 21C4 15 3 11 3 8A4.500 4.500 0 0 1 12 6A4.500 4.500 0 0 1 21 8C21 11 20 15 12 21ZM12 10V16M9 13H15','Tiene más HP y HP máximo por un tiempo.'],
 Vampirismo:['M4 5C8 7 16 7 20 5M8 7L9.500 14L11 7M13 7L14.500 14L16 7M12 18V21','Se cura 30 % del daño que causa con sus ataques.'],
 Evasión:['M3 8H14A3 3 0 1 0 11 5M3 12H19M3 16H12A3 3 0 1 1 9 19','30 % de probabilidad de esquivar cada golpe.'],
 Sangrado:['M8 3C11 8 12 9 12 12A4 4 0 0 1 4 12C4 9 5 8 8 3ZM17 11C19 14 20 15 20 17A3 3 0 0 1 14 17C14 15 15 14 17 11Z','Cada golpe que le causa daño le quita además 5 % de su HP máximo.'],
 Confusión:['M12 12A2 2 0 0 1 14 14A5 5 0 0 1 7 11A7 7 0 0 1 20 10A9 9 0 0 1 12 21','Sus ataques van a un enemigo o aliado aleatorio.'],
 Posesión:['M3 12C7 6 17 6 21 12C17 18 7 18 3 12M12 8V16M5 4L8 7M19 4L16 7','En su próximo turno atacará a un aliado aleatorio.'],
 Quebranto:['M7 3L17 13M14 16L20 10M17 13L21 17M3 21L9 15M4 12L8 8','Pierde 50 % de su ATK.'],
 Agotamiento:['M4 6H20L12 12L20 18H4L12 12Z','Pierde 30 % de su ATK.'],
 Putrefacción:['M5 12H19M6 6L18 18','No puede recuperar HP.'],
 Silencio:['M4 9H8L13 5V19L8 15H4ZM17 9L22 15M22 9L17 15','Sus efectos están desactivados.'],
 Deseos:['M4 15C6 19 16 19 18 14L22 11C18 11 17 10 15 10H8C5 10 4 12 4 15ZM11 10V7M8 21H14','Los que aún puede conceder.'],
 Huesos:['M7 7L17 17M5 9A2 2 0 1 1 9 5M19 15A2 2 0 1 1 15 19','Cada contador cura 5 % de su HP máximo al final de cada turno.'],
 Semillas:['M12 21V11M12 11C12 6 8 4 4 4C4 9 7 11 12 11M12 14C12 10 15 8 20 8C20 12 17 14 12 14','Al inicio de tu batalla se consumen todas: 1 ataque adicional por cada una.'],
 Cadenas:['M9 8H6A4 4 0 0 0 6 16H9M15 8H18A4 4 0 0 1 18 16H15M10 12H14','Cadenas rotas: cada una da 10 de ATK y 20 de HP máximo. Máximo 5.'],
 Estrellas:['M12 3L14.300 9H20.500L15.500 13L17.300 19.500L12 15.700L6.700 19.500L8.500 13L3.500 9H9.700Z','Cada una da 8 % de ATK. Gana 1 al final de cada turno. Máximo 6.'],
 Coraza:['M4 17L8 8L12 13L15 5L20 17ZM3 20H21','Cada una da 10 de ATK. Gana 1 al recibir daño de un ataque. Máximo 5.'],
 Almas:['M12 3C17 3 19 7 19 11V21L16 18.500L14 21L12 18.500L10 21L8 18.500L5 21V11C5 7 7 3 12 3ZM9.500 10V11M14.500 10V11','Cada una da 20 de ATK y 30 de HP máximo. Máximo 4.'],
 Marea:['M2 9C5 5 8 5 12 9S19 13 22 9M2 16C5 12 8 12 12 16S19 20 22 16','ATK que Hidrolanza le da al portador. Crece con cada monstruo de Agua de su campo. Máximo 100 %.'],
 Cristales:['M12 2L18 9L12 22L6 9ZM6 9H18M12 2V22','Cada uno da 10 de ATK al portador. Gana 1 cuando el portador causa daño con un ataque. Máximo 5.'],
 Tinieblas:['M20 14A8 8 0 1 1 10 4A7 7 0 0 0 20 14ZM17 4V8M15 6H19','Gana esa cantidad de ATK y HP hasta el final del turno del rival.'],
 Viento:['M3 8H14A3 3 0 1 0 11 5M3 12H19M3 16H12A3 3 0 1 1 9 19','Cada una da 20 de ATK. Gana 1 cuando un monstruo de su campo esquiva un golpe. Máximo 4.'],
 Cargas:['M13 2L5 13.500H11L9.500 22L19 9.500H12.500Z','Cada una da 10 de ATK. Gana 1 al recibir un ataque. Máximo 5.'],
 Hoces:['M5 21L14 8M14 8C10 3 5 4 3 7C8 6 12 8 14 8C18 8 21 11 21 16C19 12 17 10 14 8','Cada una da 20 de ATK. Gana 1 cuando otro monstruo es destruido. Máximo 6.'],
 Marca:['M12 3A9 9 0 1 0 12 21A9 9 0 1 0 12 3M12 1V7M12 17V23M1 12H7M17 12H23','Vaelorn lo marcó: recibe 20 % más de daño de los monstruos de su enemigo.'],
 Ritual:['M12 3C7 3 5 6 5 10V14L8 16V20H16V16L19 14V10C19 6 17 3 12 3M9 11H10M14 11H15','Este turno puede atacar 1 vez más y tiene más ATK.'],
 Gotas:['M12 2C8 8 6 11 6 15A6 6 0 0 0 18 15C18 11 16 8 12 2','Cada una da 10 de ATK al portador. Gana 1 cuando lanzas un Hechizo o equipas otra Reliquia. Máximo 5.'],
 Brote:['M12 22V10M12 14C6 14 4 10 4 6C9 6 12 9 12 14M12 11C12 6 15 3 20 3C20 8 17 11 12 11','ATK que Esmeryn le da al portador. Gana 10 cuando el portador recupera HP, hasta 40.'],
 'Dios del sol':['M12 7A5 5 0 1 0 12 17A5 5 0 0 0 12 7M12 1V4M12 20V23M1 12H4M20 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4','No le afectan los efectos de las cartas rivales. El turno en que llegó causa el doble de daño.'],
 Enlazado:['M9 8H6A4 4 0 0 0 6 16H9M15 8H18A4 4 0 0 1 18 16H15M10 12H14','Este turno, cuando recibe daño de un ataque, el otro enlazado recibe el mismo daño.'],
 Controlado:['M4 5C8 7 16 7 20 5M8 7L9.500 14L11 7M13 7L14.500 14L16 7M12 18V21','Sanguira lo controla. Al final del turno regresa con su dueño.'],
 'Luna roja':['M20 14A8 8 0 1 1 10 4A7 7 0 0 0 20 14Z','Este turno todos sus ataques son críticos e ignoran Escudo Sagrado y Armadura.'],
 Intocable:['M3 12C7 6 17 6 21 12C17 18 7 18 3 12M5 20L19 4','No puede ser atacado mientras controle otro No Muerto que no sea Ossarkan.'],
 'No Muerto':['M12 3A7 7 0 0 0 8 16V20H16V16A7 7 0 0 0 12 3M9.500 11V11.500M14.500 11V11.500M12 17V20','Fue alzado por Ossarkan: cuenta como No Muerto.']};
/* Explicación con los números que valen ahora mismo en el campo */
function explica(k,c){const t=ESTADO[k][1],de=c.f&&c.f.de;if(k==='Quemadura'&&Motor.tiene(E,1-de,'Ascuara',2).length)return t.replace('10 %','15 %');
 if(Motor.tiene(E,de,'Cernaris',2).length){if(k==='Asistencia')return t.replace('30 %','60 %');if(k==='Espinas')return 'Al recibir un golpe, aplica Sangrado al atacante.'}return t}
const chapa=(k,mal,n)=>`<span class="estado${mal?' mal':''}"><svg viewBox="0 0 24 24"><path d="${ESTADO[k][0]}"/></svg>${n?`<b${n>99?' class="largo"':''}>${n}</b>`:''}</span>`;
const CONTADOR=['Huesos','Semillas','Deseos','Cadenas','Estrellas','Coraza','Almas','Cristales','Viento','Cargas','Hoces'];
function estados(c){const f=c.f,l=[];if(f&&f.cristales)l.push(['Cristales',false,f.cristales]);if(f&&f.gotas)l.push(['Gotas',false,f.gotas]);if(f&&f.brote>0)l.push(['Brote',false,f.brote]);if(f&&f.marea)l.push(['Marea',false,10*f.marea]);if(!f||!f.auras)return l;for(const k in f.mald)l.push([k,true,f.mald[k].n]);for(const k in f.auras)l.push([k,false,f.auras[k].n]);if(!f.auras.Provocación&&esMon(c)&&f.atkB&&Motor.provoca(E,c))l.push(['Provocación',false]);if(f.huesos)l.unshift(['Huesos',false,f.huesos]);if(f.semillas)l.unshift(['Semillas',false,f.semillas]);if(f.cadenas)l.unshift(['Cadenas',false,f.cadenas]);if(esMon(c)&&f.atkB){if(Motor.marcadores(E,c).length)l.push(['Marca',true]);if(f.vuelve!=null)l.push(['Controlado',true]);if(f.lazoN===E.num)l.push(['Enlazado',true]);if(f.rito&&f.rito.num===E.num)l.push(['Ritual',false]);if(f.sol>=E.num)l.push(['Dios del sol',false]);if(f.luna===E.num)l.push(['Luna roja',false])}for(const k of ['Estrellas','Coraza','Almas','Viento','Cargas','Hoces'])if(f[k.toLowerCase()])l.unshift([k,false,f[k.toLowerCase()]]);if(f.tinieblas)l.push(['Tinieblas',false,f.tinieblas.n]);if(f.nomuerto)l.push(['No Muerto',false]);if(esMon(c)&&f.atkB&&Motor.intocable(E,c))l.push(['Intocable',false]);if(c.n==='Zahrakan'&&c.r>=3&&(f.deseos||'').length<3)l.unshift(['Deseos',false,3-(f.deseos||'').length]);return l}

/* ---------- Animaciones de Maldiciones y Auras sobre la carta (estados-fx.js) ---------- */
const escribe=(d,s,n)=>d.querySelectorAll(s).forEach(x=>x.textContent=n),hpCero=p=>escribe(p.el,'.v-hp',0);
/* Pone un lienzo detrás de la carta, otro encima y, arriba de todo, el costo, el elemento, el ATK y el HP. e: escala de la carta */
function vestir(cont,k,c,e,centrada){if(!esMon(c)){cont.append(k);return null}const L=()=>{const v=document.createElement('canvas'),q=Math.min(1.6,Math.max(.8,e*1.7));v.width=FX.ANCHO*q;v.height=FX.ALTO*q;v.className='capa-fx';v.style.cssText=`left:${(centrada?-FX.ANCHO/2:69-FX.ANCHO/2)*e}px;top:${(centrada?-FX.ALTO/2:92-FX.ALTO/2)*e}px;width:${FX.ANCHO*e}px;height:${FX.ALTO*e}px`;return v};
 const a=L(),f=L(),d=k.cloneNode(true);d.classList.add('datos');d.setAttribute('aria-hidden','true');d.querySelector('img')?.remove();cont.append(a,k,f,d);return {cont,k,a:a.getContext('2d'),f:f.getContext('2d'),vacia:true}}
/* Un efecto que acaba de usarse se sigue viendo un momento aunque ya no lo tenga */
function pintaCapa(o,p,t,mueve){const l=[],du=1.1/Math.min(vel,2);for(const [k,n] of p.fx){const g=p.golpes[k];l.push([k,n,g!=null&&t>=g?Math.max(0,1-(t-g)/du):0])}
 for(const k in p.golpes){const g=p.golpes[k];if(t-g>du)delete p.golpes[k];else if(t>=g&&t-g<du*.6&&!l.some(x=>x[0]===k))l.push([k,0,1-(t-g)/du])}
 if(!l.length){if(!o.vacia){o.vacia=true;for(const g of [o.a,o.f]){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height)}o.cont.classList.remove('con-fx');o.k.style.filter='';if(mueve)o.cont.style.transform=''}return}
 if(o.vacia){o.vacia=false;o.cont.classList.add('con-fx')}const q=o.a.canvas.width/FX.ANCHO;for(const g of [o.a,o.f]){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);g.setTransform(q,0,0,q,g.canvas.width/2,g.canvas.height/2)}
 const m=FX.pinta(o.a,o.f,l,(quieto&&!l.some(x=>x[2])?0:t)+p.fase);o.k.style.filter=m.f==='none'?'':m.f;if(mueve)o.cont.style.transform=`translate(${m.x*mueve}px,${m.y*mueve}px) rotate(${m.r}deg)`}
/* En un equipo lento las cartas se turnan para animarse y el duelo no se frena */
let fxUlt=0,fxPaso=33,fxAntes=0,fxTurno=0;
function fxCuadro(ms){requestAnimationFrame(fxCuadro);fxPaso+=(Math.min(200,ms-fxAntes)-fxPaso)*.1;fxAntes=ms;if(ms-fxUlt<30)return;fxUlt=ms;const t=performance.now()/1000,lento=fxPaso>45;let l=[...piezas.values()].filter(p=>p.capa);if(lento){const con=l.filter(p=>p.fx.length||!p.capa.vacia||Object.keys(p.golpes).length);l=con.length>3?[0,1,2].map(i=>con[(fxTurno+i)%con.length]):con;fxTurno+=3}
 for(const p of l)try{pintaCapa(p.capa,p,t,.5)}catch(e){console.error('Animación de '+p.c.n+': '+e.message);p.fx=[];p.golpes={}}
 if(escena)for(const o of escena.capas)if(o.p)try{pintaCapa(o,o.p,t,0)}catch(e){console.error('Animación en la escena: '+e.message)}}
requestAnimationFrame(fxCuadro);
/* Hilo rojo entre el monstruo incitado y quien lo incitó */
function hilos(g,t){for(const p of piezas.values()){const m=p.c.f?.mald?.Incitar,o=m&&piezas.get(m.por);if(!o)continue;const mx=(p.x+o.x)/2+26*Math.sin(t*1.3),my=(p.y+o.y)/2;g.save();g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.quadraticCurveTo(mx,my,o.x,o.y);g.strokeStyle='#ff2a1a';g.globalAlpha=.28;g.lineWidth=7;g.stroke();g.globalAlpha=.9;g.lineWidth=2.2;g.setLineDash([12,7]);g.lineDashOffset=-t*42;g.strokeStyle='#ff8a70';g.stroke();g.restore()}}
/* Qué animación se activa con cada suceso del duelo */
function fxSuceso(v){const ya=performance.now()/1000,g=(id,l,siempre)=>{const p=piezas.get(id);if(!p?.capa)return;const d=escena&&id===escena.idT?.26*escena.ri/vel:0;for(const k of l)if(siempre||p.fx.some(x=>x[0]===k))p.golpes[k]=ya+d};
 switch(v.ev){
 case 'dano':g(v.c,v.tipo==='quemadura'?['Quemadura']:v.tipo==='veneno'?['Veneno']:v.tipo==='sangrado'?['Sangrado']:['Debilidad'].concat(v.tipo==='ataque'?['Provocación','Fuego','Espinas','Tóxica','Gélida']:[]));break;
 case 'escudo':g(v.c,['Escudo'],true);break;case 'armadura':g(v.c,['Armadura'],true);break;case 'romper':g(v.c,['Congelación'],true);break;
 case 'esquiva':g(v.c,['Evasión']);break;case 'contra':g(v.c,['Contraataque']);break;case 'asiste':g(v.c,['Asistencia']);break;case 'confuso':g(v.c,['Confusión']);break;case 'poseido':g(v.c,['Posesión']);break;
 case 'inmune':g(v.c,['Protección']);break;case 'cura':g(v.c,['Regeneración','Vampirismo','Vitalidad']);break;
 case 'ataque':g(v.a,['Furia','Frenesí','Luz','Incitar','Quebranto','Agotamiento']);break;
 case 'aura':case 'maldicion':if(v.nueva&&FX.F[v.k])g(v.c,[v.k],true);break;
 case 'fase':if(v.f==='batalla')for(const m of Motor.mons(E,E.turno))g(m.id,['Encadenado']);break}}

/* ---------- Piezas del campo ---------- */
const sitio=c=>{const G=CAS[c.f.de][esMon(c)?'m':'a'];return {x:G.x[c.f.pos],y:G.y,w:G.w}};
function pieza(c){const s=sitio(c),caja=document.createElement('div'),b=document.createElement('button'),e=s.w/138*1.04,k=mini(defi(c),c.r);
 caja.style.cssText=`position:absolute;left:${s.x}px;top:${s.y}px;z-index:${c.f.de?2:3}`;b.className='pieza';b.setAttribute('aria-label',c.n);
 const z=document.createElement('i');z.className='zona';z.style.cssText=`width:${138*e}px;height:${184*e}px`;k.style.setProperty('--k',e);
 const es=document.createElement('div');es.className='estados';es.style.cssText=`left:${-69*e}px;top:${-92*e}px;width:${138*e}px;height:${184*e}px`;
 const cu=document.createElement('div');cu.className='cuerpo';const capa=vestir(cu,k,c,e,true);
 b.append(z,cu,es);caja.append(b);const p={c,el:b,caja,es,cu,capa,fase:Math.random()*50,fx:[],golpes:{},x:s.x,y:s.y,de:c.f.de,color:defi(c).color,atk:0,hp:0};
 b.onclick=ev=>tocarCampo(p,ev);b.onmouseenter=()=>{ver(p.c);ligar(p,true)};b.onmouseleave=()=>ligar(p,false);
 b.onfocus=()=>b.matches(':focus-visible')&&ver(p.c);
 piezas.set(c.id,p);mesa.append(caja);valores(p);return p}
function ligar(p,si){document.querySelectorAll('.ligada').forEach(x=>x.classList.remove('ligada'));if(!si||!p.c.f)return;
 if(p.c.f.port)piezas.get(p.c.f.port)?.el.classList.add('ligada');else if(esMon(p.c))Motor.equipadas(E,p.c).forEach(a=>piezas.get(a.id)?.el.classList.add('ligada'))}
function valores(p){const c=p.c;if(!c.f)return;if(!esMon(c)){p.es.innerHTML=`<div class="col izq">${estados(c).map(([k,m,n])=>chapa(k,m,n)).join('')}</div>`;return}const f=c.f,a=Motor.atk(E,c),h=Motor.hp(E,c),mx=Motor.hpMax(E,c),T=x=>p.el.querySelectorAll(x);
 for(const A of T('.v-atk')){A.textContent=a;A.classList.toggle('sube',a>f.atkB)}for(const V of T('.v-hp')){V.textContent=h;V.classList.toggle('baja',h<mx);V.classList.toggle('sube',h>=mx&&mx>f.hpB)}
 const l=estados(c),col=(x,lado)=>{const v=x.length>5?x.slice(0,4):x;return `<div class="col ${lado}">${v.map(([k,m,n])=>chapa(k,m,n)).join('')}${x.length>5?`<span class="estado mas">+${x.length-4}</span>`:''}</div>`};
 p.es.innerHTML=col(l.filter(x=>CONTADOR.includes(x[0])),'izq')+col(l.filter(x=>!CONTADOR.includes(x[0])&&!FX.F[x[0]]),'der');p.fx=l.filter(x=>FX.F[x[0]]).map(([k,,n])=>[k,n])}
function sincronizar(){const vivos=new Set();for(const j of E.j)for(const c of [...j.m,...j.a])if(c){vivos.add(c.id);const p=piezas.get(c.id);if(!p)pieza(c);else{const s=sitio(c);if(s.x!==p.x||s.y!==p.y){p.caja.remove();piezas.delete(c.id);pieza(c)}else valores(p)}}
 for(const [id,p] of piezas)if(!vivos.has(id)){piezas.delete(id);p.caja.style.pointerEvents='none';anima(p.el,[{opacity:1},{opacity:0,transform:'scale(.8)'}],240).then(()=>p.caja.remove())}}

/* ---------- Elementos: a quién vence cada uno y quién lo vence ---------- */
const fuerte=e=>Motor.VENTAJA[e],debil=e=>Object.keys(Motor.VENTAJA).filter(x=>Motor.VENTAJA[x].includes(e));
const simbolo=e=>`<span class="elemento" title="${e}" style="--c:${COLOR[e]}"><svg viewBox="13 13 40 40" role="img" aria-label="${e}"><g fill="none" stroke="var(--c)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">${ICONO[e]}</g></svg><span>${e}</span></span>`;
$('bElementos').onclick=()=>{if(!$('ventana').hidden)return;const d=document.createElement('div');d.className='elementos-v';
 d.innerHTML=`<table><thead><tr><th>Elemento</th><th class="bien">Causa 50 % más a</th><th class="mal">Recibe 50 % más de</th></tr></thead><tbody>${Object.keys(Motor.VENTAJA).map(e=>`<tr><th>${simbolo(e)}</th><td>${fuerte(e).map(simbolo).join('')}</td><td>${debil(e).map(simbolo).join('')}</td></tr>`).join('')}</tbody></table><p>Si atacas a un elemento de la última columna, tu ataque causa 50 % menos. Luz y Oscuridad son la excepción: ambas se causan 50 % más.</p>`;
 ventana('Elementos',d,[['Cerrar',cerrar,true]])};

/* ---------- Panel fijo de la izquierda: conserva la última carta señalada ---------- */
let vista={c:null,firma:''},hojaAbierta=false; // si se abren los efectos, siguen abiertos en las demás cartas
$('vista').addEventListener('hoja',e=>hojaAbierta=e.detail);
function ver(c){vista.c=c;refrescarVista()}
function refrescarVista(){const v=$('vista'),c=vista.c;if(!c){if(vista.firma!=='-'){vista.firma='-';const d=document.createElement('div');d.className='vacia';d.append(ficha(null,1.05));d.insertAdjacentHTML('beforeend',`<p>${matchMedia('(hover:none)').matches?'Toca':'Pasa el cursor sobre'} una carta para leerla aquí.</p>`);v.replaceChildren(d)}return}
 const l=estados(c),f=c.f&&esMon(c)?c.f:null,a=f&&Motor.atk(E,c),h=f&&Motor.hp(E,c),mx=f&&Motor.hpMax(E,c),rs=f?Motor.equipadas(E,c).map(x=>x.n):[],port=c.f?.port&&nombre(c.f.port),firma=[c.id,c.r,a,h,mx,rs,port,l].join('|');
 if(firma===vista.firma)return;const misma=vista.firma.startsWith(c.id+'|');vista.firma=firma;if(!misma){const k=carta(c,.7);v.replaceChildren(k);ajustar(k);if(hojaAbierta){k.classList.add('quieta-h');abrir(k,true);void k.offsetWidth;k.classList.remove('quieta-h')}}else v.querySelector('ul.ahora')?.remove();
 let t='';if(f)t+=`<li class="valores"><span>${ESPADA}<b>${a}</b></span><span>${CORAZON}<b>${h}</b> de ${mx}</span></li>`;const el=esMon(c)&&Motor.elem(c);if(el)t+=`<li class="rel-el${l.length?' corto':''}"><div><b class="bien">Fuerte contra</b>${fuerte(el).map(simbolo).join('')}</div><div><b class="mal">Débil contra</b>${debil(el).map(simbolo).join('')}</div></li>`;if(rs.length)t+=`<li class="simple">Reliquias: ${rs.join(', ')}</li>`;if(port)t+=`<li class="simple">Equipada a ${port}</li>`;
 t+=l.map(([k,m,n])=>`<li>${chapa(k,m)}<span><b>${k}${n?(['Armadura','Tinieblas','Marea','Brote'].includes(k)?': ':' ×')+n+(k==='Marea'?' %':''):''}.</b> ${explica(k,c)}</span></li>`).join('');if(t){const u=document.createElement('ul');u.className='ahora'+(l.length>1?' denso':'');u.innerHTML=t;v.append(u)}}

/* ---------- Pilas, manos y paneles ---------- */
const LAPIDA='<svg viewBox="0 0 48 60" fill="none" stroke="#a9b6c2" stroke-width="2.5" stroke-linejoin="round"><path d="M9 52V24A15 15 0 0 1 39 24V52ZM4 52H44M24 18V38M17 25H31"/></svg>';
let firmaP='',reparto=null; // reparto: cartas de la mano inicial que siguen en cada mazo mientras se reparten
function pilas(){const usables=espero?.q==='accion'?new Set(espero.ops.map(o=>o.id)):new Set();
 const firma=(reparto||'')+E.j.map(j=>j.mazo.length+'/'+j.tumba.map(c=>c.id)).join('|')+[...usables].join();if(firma===firmaP&&mesa.querySelector('.pila'))return;firmaP=firma;
 mesa.querySelectorAll('.pila').forEach(x=>x.remove());
 E.j.forEach((j,p)=>{for(const t of ['mazo','tumba']){const q=PILAS[p][t],d=document.createElement(t==='tumba'?'button':'div'),l=j[t],total=l.length+(t==='mazo'&&reparto?reparto[p]:0);d.className='pila '+t;d.style.cssText=`left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px`;
  const k0=K[p],puesta=(c,dy)=>{const k=ficha(c,k0);k.style.left=(q.w-138*k0)/2+'px';k.style.top=(q.h-184*k0)/2-dy+'px';d.append(k)};
  if(t==='mazo')for(let i=0;i<Math.min(4,Math.ceil(total/5));i++)puesta(null,i*2.5);
  else{d.innerHTML=LAPIDA;d.setAttribute('aria-label',`Cementerio ${p?'rival':'propio'}: ${l.length} cartas`);d.onclick=()=>verTumba(p);
   if(p===0&&l.some(c=>usables.has(c.id))){d.classList.add('efecto');d.insertAdjacentHTML('beforeend',INSIGNIA)}}
  d.insertAdjacentHTML('beforeend',`<span>${total}</span>`);mesa.append(d)}})}
let firmaM='';
const INSIGNIA='<i class="insignia-ef" title="Puedes activar un efecto"><svg viewBox="0 0 24 24"><path d="M13 2L5 13.500H11L9.500 22L19 9.500H12.500Z"/></svg></i>';
/* Obsidrax rival: la primera carta del turno cuesta más y se avisa junto a la llama */
const recargo=()=>E.turno===0&&Motor.cobro(E,0,1)>1;
function manos(){const j=E.j[0],ops=espero?.q==='accion'?espero.ops:[];const firma=j.mano.map(c=>c.id+ops.some(o=>o.id===c.id)).join()+'|'+E.j[1].mano.length+recargo()+j.mano.filter(c=>c.rebaja===E.num).length;if(firma===firmaM)return;firmaM=firma;
 const abanico=(cont,n,k,hacer,paso,giro)=>{cont.replaceChildren();for(let i=0;i<n;i++){const t=i-(n-1)/2,b=hacer(i);b.classList.add('naipe');b.style.left=-69*k+'px';b.style.top=-92*k+'px';b.style.zIndex=i;b.style.setProperty('--mx',t*paso+'px');b.style.transform=giro(t);cont.append(b)}};
 const n=j.mano.length,paso=Math.min(84,560/Math.max(1,n));
 abanico($('mano'),n,K[0],i=>{const c=j.mano[i],b=document.createElement('button');b.append(ficha(c,K[0]));b.dataset.id=c.id;if(recargo()&&defi(c).costo<10)b.insertAdjacentHTML('beforeend',`<i class="recargo" title="Obsidrax: la primera carta cuesta más">+${Motor.cobro(E,0,defi(c).costo)-defi(c).costo}</i>`);if(c.rebaja===E.num&&E.turno===0&&defi(c).costo)b.insertAdjacentHTML('beforeend',`<i class="recargo rebaja" title="Oráculo del Destino: cuesta menos este turno">−${defi(c).costo-Motor.precio(E,c)}</i>`);b.setAttribute('aria-label',c.n);if(ops.some(o=>o.id===c.id))b.classList.add('jugable');if(ops.some(o=>o.id===c.id&&o.t==='hab')){b.classList.add('efecto');b.insertAdjacentHTML('beforeend',INSIGNIA)}
  b.onclick=ev=>tocarMano(c,b,ev);b.onmouseenter=()=>ver(c);b.onfocus=()=>b.matches(':focus-visible')&&ver(c);return b},paso,t=>`translate(${t*paso}px,${t*t*1.2}px) rotate(${t*1.6}deg)`);
 const m=E.j[1].mano.length,pr=Math.min(74,430/Math.max(1,m));abanico($('manoRival'),m,K[1],()=>{const b=document.createElement('div');b.append(ficha(null,K[1]));return b},pr,t=>`translate(${t*pr}px,${-t*t*1.2}px) rotate(${-t*1.6}deg)`)}
const GOTA=llama('').match(/<svg[\s\S]*<\/svg>/)[0];
let firmaJ=['',''];
/* Paneles con marco de dragón. El nombre y el retrato saldrán de la cuenta cuando exista; por ahora, el monstruo principal del mazo */
let perfiles=[{nick:'Jugador',foto:''},{nick:'Rival',foto:''}];
function armarPaneles(){[['pMio',0],['pRival',1]].forEach(([id,p])=>{const f=perfiles[p],d=$(id);d.innerHTML=`<div class="lamina"><div class="retrato"><img alt=""></div><img class="marco-d" src="../imagenes/interfaz/panel-${p?'rival':'jugador'}.webp" alt=""><h2><span></span></h2><div class="corazon">${CORAZON}</div><b class="n-hp"></b><div class="vida"><u></u><i></i><s></s></div><div class="manas">${Array.from({length:10},()=>GOTA).join('')}</div><b class="n-mana"></b><div class="veneno" hidden></div></div>`;
 const q=d.querySelector('.retrato img');q.src=f.foto;q.style.objectPosition=f.foco;const n=d.querySelector('h2 span');n.textContent=f.nick;let z=58;while(n.offsetWidth>n.parentNode.clientWidth&&z>26)n.style.fontSize=--z+'px'})}
/* Baja el número de HP al ritmo del sonido; al subir cambia de golpe */
function contarHP(b,fin){clearInterval(b.reloj);const ini=+b.textContent||0;if(fin>=ini||vel>10){b.textContent=fin;return}const {k,paso}=Sonido.conteo(ini-fin,vel);let i=0;b.classList.add('bajando');b.reloj=setInterval(()=>{i++;b.textContent=i>=k?fin:Math.round(ini+(fin-ini)*i/k);if(i>=k){clearInterval(b.reloj);b.classList.remove('bajando')}},paso*1000)}
function paneles(){[['pMio',0],['pRival',1]].forEach(([id,p])=>{const d=$(id),j=E.j[p],f=[j.hp,j.mana,j.veneno].join();if(!d.firstChild)armarPaneles();d.classList.toggle('turno',E.turno===p&&E.fase!=='inicio');if(firmaJ[p]===f)return;firmaJ[p]=f;const q=x=>d.querySelector(x),v=j.veneno?j.veneno*20:0;
 contarHP(q('.n-hp'),j.hp);q('.n-mana').textContent=j.mana+'/10';for(const e of ['i','u'])q('.vida '+e).style.width=j.hp/10+'%';q('.vida s').style.cssText=`left:${Math.max(0,j.hp-v)/10}%;width:${Math.min(v,j.hp)/10}%`;d.querySelectorAll('.manas svg').forEach((g,i)=>g.classList.toggle('no',i>=j.mana));
 const w=q('.veneno');w.hidden=!v;w.textContent='Veneno ×'+j.veneno;w.title=`${v} de daño por turno`});
 $('peligro').classList.toggle('on',E.j[0].hp<=250&&E.j[0].hp>0)}
/* Personaje del jugador: su habilidad de una vez por duelo está en su retrato */
function pintaPoder(){const b=$('bPoder'),h=E&&Motor.pj(E,0);b.hidden=!h;if(!h)return;const op=espero?.q==='accion'&&espero.ops.some(o=>o.t==='personaje'),ya=!!E.partida['0:pj'],e=ya?'usado':op?'listo':'espera';b.className='poder '+e;const t=ya?'Ya usada':h.n;if(b.firstChild.textContent!==t)b.firstChild.textContent=t;b.setAttribute('aria-label',`${h.n}: ${ya?'ya la usaste':op?'lista para usar':'todavía no se puede usar'}`)}
const FALTA={juramento:'Necesitas un Humano o Paladín en tu campo que no tenga Escudo Sagrado.',memoria:'Todavía no hay Hechizos en tu cementerio.',fragua:'Necesitas una Reliquia en tu mano y menos de 10 de mana.',filo:'Necesitas un enemigo en el campo que pueda recibir Veneno.',cosecha:'Todavía no hay monstruos de costo 4 o menos en tu cementerio.',ciclo:'Se ofrece al repartir la mano.'};
$('bPoder').onclick=()=>{const h=E&&Motor.pj(E,0);if(!h||!$('ventana').hidden||espero&&espero.q!=='accion')return;soltar();const op=espero?.ops.find(o=>o.t==='personaje'),ya=E.partida['0:pj'],d=document.createElement('div');d.className='poder-v';
 d.innerHTML='<p><b>Bono fijo</b><span></span></p><p><b></b><span></span></p><em></em>';const s=d.querySelectorAll('span');s[0].textContent=h.fijo;d.querySelectorAll('b')[1].textContent=h.n+' (1 vez por duelo)';s[1].textContent=h.t;
 d.lastChild.textContent=ya?'Ya usaste esta habilidad en este duelo.':op?'':E.turno!==0||!['principal1','principal2'].includes(E.fase)?'Podrás usarla en tus fases principales.':FALTA[h.hab];if(!d.lastChild.textContent)d.lastChild.remove();
 ventana('Tu personaje',d,op?[['Cancelar',cerrar],['Usar '+h.n,()=>responde(op),true]]:[['Cerrar',cerrar]])};
const FASES={inicio:'Inicio',principal1:'Principal 1',batalla:'Batalla',principal2:'Principal 2',final:'Final'};
function fases(){pintaPoder();$('barra').innerHTML=`<strong>Turno ${E.num}: ${E.turno?'rival':'tuyo'}</strong>`+Object.entries(FASES).map(([k,t])=>`<span class="${k===E.fase?'si':''}">${t}</span>`).join('');$('barra').classList.toggle('rival',E.turno===1);
 const d=$('fases');d.replaceChildren();if(espero?.q!=='accion')return;const pon=(txt,f,cl='')=>{const b=document.createElement('button');b.className='boton '+cl;b.textContent=txt;b.onclick=()=>{f()};d.append(b)};
 const h=t=>espero.ops.find(o=>o.t===t),ef=conEfecto();if(ef.length)pon(`Efectos disponibles (${ef.length})`,verEfectos,'dorado');
 if(h('batalla'))pon('Ir a batalla',()=>responde(h('batalla')),'fuerte');if(h('principal2'))pon('Terminar batalla',()=>pasar(h('principal2')),espero.ops.some(o=>o.t==='atacar')?'':'fuerte');if(h('fin'))pon('Terminar turno',()=>pasar(h('fin')),h('batalla')?'':'fuerte')}
const conEfecto=()=>espero?.q==='accion'?[...new Set(espero.ops.filter(o=>o.t==='hab').map(o=>o.id))].map(id=>buscar(E,id)):[];
function verEfectos(){soltar();const l=document.createElement('div');l.className='lista';for(const c of conEfecto()){const n=naipe(c,0,donde(c)||'Tu mano');n.onclick=()=>menu(c,espero.ops.filter(o=>o.id===c.id));l.append(n)}ventana('Efectos que puedes activar',l,[['Cerrar',cerrar]])}
/* Avisa antes de pasar si quedan ataques o efectos fuertes sin usar */
function pasar(x){const lista=Motor.mons(E,0).filter(m=>Motor.puedeAtacar(E,m)&&(Motor.objetivos(E,m).length||!Motor.mons(E,1).length)),n=E.num>=3&&(E.fase==='principal1'||E.fase==='batalla')?lista.length:0;
 const ef=x.t==='fin'?new Set(espero.ops.filter(o=>['huesos','marea','corriente','ascender','despertar','abismo','sembrar','reensamblar','deseo','estallar','colapso','forja','estela','alzar','tinieblas','agarre','tirania','erupcion','solar','resaca','rebobinar','bendecir','plegaria','pagina','equilibrio','tridente','vendaval','glacial','nucleo','beso','ofrenda','juicio','trono','amanecer','desatar','canonazo','soberania','sorbo','destilar','botella','noche','juramento'].includes(o.h)).map(o=>o.id)).size:0;if(sinAvisos||!n&&!ef)return responde(x);
 const d=document.createElement('p');d.textContent=[n?(n>1?`${n} monstruos todavía pueden atacar.`:`${lista[0].n} todavía puede atacar.`):'',ef?(ef>1?`Tienes ${ef} efectos sin usar.`:'Tienes un efecto sin usar.'):''].filter(Boolean).join(' ');
 ventana(x.t==='fin'?'¿Terminar tu turno?':'¿Terminar la batalla?',d,[['No volver a avisar',()=>{sinAvisos=true;responde(x)}],['Seguir jugando',cerrar],['Terminar',()=>responde(x),true]])}
function todo(){refrescarVista();sincronizar();pilas();manos();paneles();fases();marcar()}

/* ---------- Efectos visuales ---------- */
function numero(x,y,t,clase=''){const e=document.createElement('div');e.className='num '+clase;e.textContent=t;e.style.cssText=`left:${x}px;top:${y}px`;campo.append(e);
 anima(e,[{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-70%) scale(1.15)',opacity:1,offset:.2},{transform:'translate(-50%,-190%)',opacity:0}],1250).then(()=>e.remove())}
let pisos={};
function texto(id,t,color){const p=piezas.get(id);if(!p)return;const n=pisos[id]=(pisos[id]||0)+1;setTimeout(()=>pisos[id]--,650/vel);const e=document.createElement('div');e.className='txt';e.textContent=t;e.style.cssText=`left:${p.x}px;top:${p.y-14-n*18}px;color:${color}`;campo.append(e);
 anima(e,[{opacity:0,transform:'translate(-50%,0)'},{opacity:1,transform:'translate(-50%,-50%)',offset:.2},{opacity:1,transform:'translate(-50%,-80%)',offset:.7},{opacity:0,transform:'translate(-50%,-160%)'}],1300).then(()=>e.remove())}
function sacudir(){campo.classList.remove('golpe');void campo.offsetWidth;campo.classList.add('golpe')}
function banda(t,ms=900){const b=$('banda');b.textContent=t;return anima(b,[{opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.8},{opacity:0}],ms)}
async function mostrar(c,txt,ms=1150){const d=document.createElement('div');d.className='muestra';if(E.turno===1)ver(c);const k=carta(c,.7,true);d.append(k);if(txt)d.insertAdjacentHTML('beforeend',`<p>${txt}</p>`);campo.append(d);ajustar(k);
 const t='translate(-50%,-50%)';await anima(d,[{opacity:0,transform:t+' scale(.7)'},{opacity:1,transform:t,offset:.16},{opacity:1,transform:t,offset:.86},{opacity:0,transform:t+' scale(.9)'}],ms);d.remove()}
async function volar(c,a,b,ms=300){const d=document.createElement('div');d.className='vuela';d.append(ficha(c,K[0]));campo.append(d);const o=q=>`translate(${q.x-69*K[0]}px,${q.y-92*K[0]}px)`;await anima(d,[{transform:o(a)},{transform:o(b)}],ms,'cubic-bezier(.3,.1,.3,1)');d.remove()}
/* De dónde sale cada carta: la última pila en que estuvo antes de llegar al campo */
const origen=new Map();
function rastrear(){E.j.forEach((j,p)=>{for(const z of ['tumba','mazo','mano'])for(const c of j[z])origen.set(c.id,{z,j:p})});for(const j of E.j)for(const l of [j.m,j.a])for(const c of l)if(c)origen.delete(c.id)}
/* Una carta se alza del cementerio y vuela hasta su casilla */
async function surgir(c,p,de){const o=PILAS[de.j].tumba,k=K[0],en=(x,y,s)=>`translate(${x-69*k}px,${y-92*k}px) scale(${s})`,arriba=o.y-(de.j?-26:58),d=document.createElement('div');
 p.el.style.opacity=0;suena('maldicion');onda(o.x,o.y,'#5dffc0',true);chispas(o.x,o.y,'#8dffd8',36,4);
 const halo=document.createElement('div');halo.className='portal';halo.style.cssText=`left:${o.x}px;top:${o.y}px`;campo.append(halo);anima(halo,[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1)',offset:.3},{opacity:.9,transform:'scale(1.1)',offset:.7},{opacity:0,transform:'scale(1.35)'}],1000).then(()=>halo.remove());
 d.className='vuela alma';d.append(ficha(c,k));campo.append(d);
 await anima(d,[{transform:en(o.x,o.y,.45),opacity:0,filter:'brightness(3) saturate(.3)'},{transform:en(o.x,arriba,1.25),opacity:1,filter:'brightness(1.5) saturate(.7)'}],430,'ease-out');
 texto(c.id,'Desde el cementerio','#8dffd8');await espera(140);
 await anima(d,[{transform:en(o.x,arriba,1.25),filter:'brightness(1.5) saturate(.7)'},{transform:en((o.x+p.x)/2,Math.min(arriba,p.y)-46,1.35),filter:'brightness(1.3)',offset:.5},{transform:en(p.x,p.y,p.y<384?K[1]/K[0]:1),filter:'none'}],520,'cubic-bezier(.45,0,.6,1)');
 d.remove();p.el.style.opacity='';onda(p.x,p.y,'#5dffc0')}
/* Mano inicial: las cartas salen del mazo una por una, primero quien empieza. Las tuyas se voltean en el camino */
async function repartir(){const id=partida,L=[$('mano'),$('manoRival')];reparto=E.j.map(j=>j.mano.length);firmaM='';todo();const B=L.map(x=>[...x.children]),orden=[];B.flat().forEach(b=>b.style.visibility='hidden');campo.classList.add('repartiendo');
 for(let i=0;i<5;i++)for(const p of [E.empezo,1-E.empezo])if(B[p][i])orden.push([p,B[p][i]]);
 await Promise.all(orden.map(async([p,b],i)=>{await espera(i*165);if(id!==partida)return;reparto[p]--;pilas();suena('carta');const o=PILAS[p].mazo,dx=o.x-L[p].offsetLeft,dy=o.y-L[p].offsetTop,fin=b.style.transform;
  if(p){b.style.visibility='';await anima(b,[{transform:`translate(${dx}px,${dy}px) rotate(0deg)`},{transform:fin}],380,'cubic-bezier(.3,.1,.3,1)');return}
  const [x,y]=fin.match(/-?[\d.]+(?:e-?\d+)?/g).map(Number),medio=`translate(${dx+(x-dx)*.5}px,${dy+(y-dy)*.5-26}px)`,d=document.createElement('div');d.className='naipe';d.style.cssText=b.style.cssText+';visibility:visible;z-index:9';d.append(ficha(null,K[0]));L[0].append(d);
  await anima(d,[{transform:`translate(${dx}px,${dy}px) scaleX(1)`},{transform:medio+' scale(0,1.12)'}],190,'ease-in');d.remove();if(id!==partida)return;b.style.visibility='';
  await anima(b,[{transform:medio+' rotate(0deg) scale(0,1.12)'},{transform:fin+' scale(1,1)'}],250,'ease-out')}));
 if(id!==partida)return;reparto=null;campo.classList.remove('repartiendo');firmaM='';todo();await espera(160)}
const manoXY=p=>p?{x:672,y:90-BORDE.t}:{x:672,y:696+BORDE.b};

/* ---------- Batalla: las dos cartas en grande; la tuya siempre a la izquierda ---------- */
let escena=null,ultimoAtaque={id:null,n:0};
const GRIETAS='<svg class="grietas" preserveAspectRatio="none" viewBox="0 0 200 345"><path d="M96 0L108 46L82 92L118 140L74 190L112 236L88 290L104 345M108 46L160 70L200 58M82 92L30 104L0 96M118 140L172 158L200 190M74 190L28 214L0 262M112 236L158 262L186 312" fill="none"/></svg>';
const MITAD=['polygon(0 0,100% 0,100% 40%,78% 46%,62% 41%,46% 53%,30% 50%,0 62%)','polygon(100% 40%,78% 46%,62% 41%,46% 53%,30% 50%,0 62%,0 100%,100% 100%)'];
async function abrirEscena(v){const a=buscar(E,v.a),t=buscar(E,v.t);if(!a?.f||!t?.f)return;const rep=ultimoAtaque.id===v.a?++ultimoAtaque.n:(ultimoAtaque={id:v.a,n:0}).n;const ri=ajustes.batalla==='rapida'||rep?.5:1;
 const d=document.createElement('div');d.className='escena';const lado={},capas=[];for(const c of [a,t]){const q=document.createElement('div'),k=ficha(c,200/138),at=c===a;q.className='luchador '+((at?c.f.de:!a.f.de)?'der':'izq');q.append(k);const m=Motor.hpMax(E,c),h=Motor.hp(E,c);
  q.insertAdjacentHTML('beforeend',`<div class="barra-l"><u style="width:${h/m*100}%"></u><i style="width:${h/m*100}%"></i></div>`);const capa=vestir(k,k.querySelector('.mini'),c,200/138);escribe(k,'.v-atk',Motor.atk(E,c));escribe(k,'.v-hp',h);capa.p=piezas.get(c.id);capas.push(capa);d.append(q);lado[at?'a':'t']=q}
 d.insertAdjacentHTML('beforeend','<div class="vs">VS</div><div class="rotulo"></div>');campo.append(d);const s=a.f.de?-1:1;escena={d,capas,a:lado.a,t:lado.t,idA:v.a,idT:v.t,s,ri,hpMax:Motor.hpMax(E,t),vence:setTimeout(cerrarEscena,9000)};
 suena('duelo');const w=ri;anima(d.querySelector('.vs'),[{transform:'translate(-50%,-50%) scale(2.6)',opacity:0},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],300*w);
 anima(d,[{opacity:0},{opacity:1}],160*w);anima(lado.a,[{transform:`translateX(${-s*260}px)`},{transform:'none'}],300*w);await anima(lado.t,[{transform:`translateX(${s*260}px)`},{transform:'none'}],300*w);await espera(260*w)}
async function embestida(){const {a,d,s,ri}=escena;await anima(a,[{transform:'none'},{transform:`translateX(${-s*34}px) rotate(${-s*3}deg)`,offset:.45},{transform:`translateX(${s*165}px) rotate(${s*4}deg) scale(1.05)`}],260*ri,'ease-in');
 const j=document.createElement('div');j.className='corte';d.append(j);anima(j,[{transform:`translate(-50%,-50%) rotate(${s*-38}deg) scaleX(0)`,opacity:1},{transform:`translate(-50%,-50%) rotate(${s*-38}deg) scaleX(1)`,opacity:1,offset:.4},{transform:`translate(-50%,-50%) rotate(${s*-38}deg) scaleX(1.1) scaleY(.1)`,opacity:0}],320*Math.max(ri,.7)).then(()=>j.remove());j.style.left=escena.t.classList.contains('der')?'874px':'544px';
 anima(a,[{transform:`translateX(${s*165}px) rotate(${s*4}deg) scale(1.05)`},{transform:'none'}],280*ri)}
async function golpeEscena(v,c){const e=escena;await embestida();if(escena!==e)return;const {d,t,ri,hpMax}=e,muere=!!c?.f?.letal,h=muere?0:c?.f?Motor.hp(E,c):0,salva=muere&&Motor.salvaciones(E,c).length,R=d.querySelector('.rotulo'),x=t.classList.contains('der')?874:544;
 suena(v.crit?'critico':'golpe');escribe(t,'.v-hp',h);t.querySelector('.barra-l i').style.width=h/hpMax*100+'%';setTimeout(()=>{t.querySelector('.barra-l u').style.width=h/hpMax*100+'%'},180/vel);
 chispas(x,300,v.crit?'#ffd35a':'#ff8f6b',v.crit?90:44,v.crit?9:6);if(v.crit){sacudir();destello=1}numero(x,235,'-'+v.n,'grande '+(v.crit?'crit':''));
 R.textContent=[v.crit?'¡Golpe crítico!':'',v.rel>0?'Ventaja':v.rel<0?'Resistencia':''].filter(Boolean).join(' · ');R.className='rotulo '+(v.rel<0&&!v.crit?'mal':'');if(R.textContent)anima(R,[{transform:'translateX(-50%) scale(1.7)',opacity:0},{transform:'translateX(-50%)',opacity:1}],180);
 const k=t.querySelector('.ficha');k.insertAdjacentHTML('beforeend',GRIETAS);t.classList.add(h/hpMax<.5?'mucho':'poco');await anima(t,[{transform:`translateX(${e.s*26}px) rotate(${e.s*4}deg)`,filter:'brightness(2.6)'},{transform:'none',filter:'none'}],240*ri);
 if(muere&&!salva){suena('romper');R.textContent='Destruido';R.className='rotulo mal';const m=MITAD.map((p,i)=>{const q=document.createElement('div');q.className='mitad';const f=k.cloneNode(true);f.style.clipPath=p;q.append(f);t.append(q);return anima(q,[{transform:'none',opacity:1},{transform:`translate(${(i?18:-14)*e.s}px,${i?150:-46}px) rotate(${(i?16:-13)*e.s}deg)`,opacity:0}],620*Math.max(ri,.7),'cubic-bezier(.3,0,.8,.6)')});k.style.visibility='hidden';t.querySelector('.barra-l').style.opacity=0;await Promise.all(m);t.style.visibility='hidden'}
 else await espera(430*ri);await cerrarEscena()}
async function cerrarEscena(){const e=escena;if(!e)return;escena=null;clearTimeout(e.vence);await anima(e.d,[{opacity:1},{opacity:0}],180*e.ri);e.d.remove()}
function placaDano(j,n){const d=document.createElement('div');d.className='placa-hp '+(j?'rival':'');d.textContent=`-${n} HP`;campo.append(d);anima(d,[{transform:'translateX('+(j?60:-60)+'px)',opacity:0},{transform:'none',opacity:1,offset:.12},{transform:'none',opacity:1,offset:.82},{opacity:0}],1700).then(()=>d.remove())}

/* ---------- Lo que pasa en el duelo ---------- */
const apunta=t=>{diario.push(t);if(diario.length>400)diario.shift()};
const ROJO='#ff9b9b',ORO='#ffe59a',LILA='#eeb4ff',VERDE='#8ff0b0';
async function pasa(v){if(escena&&!(v.c===escena.idT&&['dano','escudo','egida','esquiva','armadura'].includes(v.ev))&&!['mana','aura'].includes(v.ev))await cerrarEscena();fxSuceso(v);const P=v.c&&piezas.get(v.c),c=v.c&&buscar(E,v.c);
 const SON={moneda:'moneda',robar:'carta',curaJ:'cura',cura:'cura',crece:'cura',equipar:'equipar',hechizo:'hechizo',habilidad:'efecto',efecto:'efecto',hueso:'toque',trueque:'efecto',semilla:'toque',cadena:'toque',inmune:'escudo',esquiva:'carta',confuso:'maldicion',poseido:'maldicion',asiste:'efecto',romper:'hielo',salvado:'escudo',destruirR:'romper',sacrificar:'maldicion',aMano:'carta',aMazo:'carta',descartar:'carta',moler:'carta',revelar:'hechizo',recuperar:'carta',alMazo:'carta',limpiar:'mejora',disipar:'maldicion',venenoJ:'veneno'};
 if(SON[v.ev])suena(SON[v.ev]);if(v.ev==='turno')suena(v.j?'turnoRival':'turno');if(v.ev==='aura'&&v.nueva)suena('aura');if(v.ev==='maldicion'&&v.nueva)suena(v.k==='Congelación'?'hielo':v.k==='Veneno'?'veneno':v.k==='Quemadura'?'fuego':'maldicion');if(v.ev==='mana'&&v.n>0)suena('mana');if(v.ev==='danoJ'){suena(v.tipo==='veneno'?'veneno':v.crit?'critico':'herida');suena('hp',{n:v.n,v:vel},.05)}if(v.ev==='pagoHP')suena('hp',{n:v.n,v:vel});if(v.ev==='invocar'||v.ev==='revivir')suena(v.ev==='revivir'?'revivir':defi(c).costo>6?'granInvocar':'invocar');
 if(v.ev==='fase'){Sonido.guerra(v.f==='batalla');if(v.f==='batalla')suena('batalla')}
 switch(v.ev){
 case 'moneda':{const m=document.createElement('div');m.className='moneda';m.innerHTML=GOTA;campo.append(m);await anima(m,[{transform:'translateY(60px) rotateX(0) scale(.6)',opacity:0},{transform:'translateY(-150px) rotateX(1080deg) scale(1.15)',opacity:1,offset:.5},{transform:'rotateX(2160deg)',opacity:1}],1300,'ease-in-out');await espera(150);m.remove();await banda(v.j?'Empieza el rival con 8 de mana':'Empiezas tú con 8 de mana',1200);break}
 case 'manos':await repartir();break;
 case 'turno':diario.push('#'+`Turno ${v.n}: ${v.j?'rival':'tuyo'}`);todo();await banda(v.j?'Turno del rival':'Tu turno',850);break;
 case 'fase':todo();if(v.f==='batalla')await banda('Fase de batalla',650);break;
 case 'mana':{paneles();const q=PANEL[v.j];numero(q.x+(v.j?60:75),q.y+20,(v.n>0?'+':'')+v.n,v.n>0?'cura':'');break}
 case 'robar':pilas();await volar(v.j?null:c,PILAS[v.j].mazo,manoXY(v.j),320);todo();break;
 case 'sinMazo':await banda(v.j?'El rival se quedó sin cartas':'Te quedaste sin cartas',1300);break;
 case 'danoJ':{paneles();placaDano(v.j,v.n);const q=PANEL[v.j];numero(q.x,q.y,v.n,(v.crit?'crit ':'')+(v.tipo==='veneno'?'veneno':''));apunta(`${v.j?'El rival recibe':'Recibes'} ${v.n} de daño${v.crit?' crítico':''}${v.tipo==='veneno'?' de Veneno':''}.`);chispas(q.x,q.y,'#ff5a6a',v.crit?70:30,v.crit?7:4);if(v.crit||v.n>=100){sacudir()}await anima($(v.j?'pRival':'pMio'),[{transform:'translateX(-8px)'},{transform:'translateX(7px)'},{transform:'none'}],260);await espera(120);break}
 case 'pagoHP':paneles();numero(PANEL[v.j].x,PANEL[v.j].y,'-'+v.n);break;
 case 'curaJ':paneles();numero(PANEL[v.j].x,PANEL[v.j].y,'+'+v.n,'cura');apunta(`${v.j?'El rival recupera':'Recuperas'} ${v.n} HP.`);break;
 case 'venenoJ':paneles();apunta(`${v.j?'El rival recibe':'Recibes'} 1 Veneno.`);break;
 case 'limpiarJ':paneles();break;
 case 'invocar':case 'revivir':{const de=origen.get(v.c),tumba=de&&de.z==='tumba',grande=v.ev==='invocar'&&defi(c).costo>6;apunta(`${quien(v.j)}: ${v.ev==='invocar'?'invoca a':'revive a'} ${c.n}${tumba?' desde el cementerio'+(de.j===v.j?'':de.j?' rival':' del jugador'):de&&de.z==='mazo'?' desde el mazo':''}.`);if(grande){$('velo').classList.add('on');await espera(420)}todo();const p=piezas.get(v.c);onda(p.x,p.y,p.color,grande);
  if(tumba)await surgir(c,p,de);
  else if(v.ev==='revivir')await anima(p.el,[{transform:'translateY(40px) scale(.6)',opacity:0,filter:'brightness(3)'},{transform:'none',opacity:1,filter:'none'}],560);
  else await anima(p.el,[{transform:`translateY(${v.j?-90:150}px) scale(2.1)`,opacity:0},{transform:`translateY(${v.j?-30:40}px) scale(1.5)`,opacity:1,offset:.55},{transform:'none',opacity:1}],grande?760:470,'cubic-bezier(.5,0,.7,1)');
  chispas(p.x,p.y+20,p.color,grande?70:30,grande?6:4);if(grande){sacudir();destello=1;setTimeout(()=>$('velo').classList.remove('on'),420)}await espera(110);break}
 case 'equipar':{apunta(`${quien(v.j)}: equipa ${c.n} a ${nombre(v.a)}.`);if(v.j)await mostrar(c,'Equipada a '+nombre(v.a),950);todo();const p=piezas.get(v.c),m=piezas.get(v.a);onda(p.x,p.y,p.color);if(m){chispas(m.x,m.y,p.color,26,3);onda(m.x,m.y,p.color)}await anima(p.el,[{transform:'scale(1.7)',opacity:0},{transform:'none',opacity:1}],330);break}
 case 'hechizo':{apunta(`${quien(v.j)}: activa ${c.n} (${RAREZAS[v.modo]}).`);todo();const p=piezas.get(v.c);onda(p.x,p.y,p.color,true);destello=.6;await mostrar(c,'',v.j?1300:650);break}
 case 'hechizoFin':todo();await espera(150);break;
 case 'habilidad':case 'efecto':{if(v.ev==='habilidad')apunta(`${quien(v.j)}: usa el efecto de ${nombre(v.c)}.`);if(P){onda(P.x,P.y,P.color);texto(v.c,'Efecto',ORO);await espera(v.ev==='habilidad'?420:260)}else if(c&&v.ev==='habilidad')await mostrar(c,v.j?'Efecto del rival':'',v.j?1100:600);break}
 case 'ataque':{const a=piezas.get(v.a);if(!a)break;const t=v.t?piezas.get(v.t):PANEL[v.j];if(!t)break;a.caja.style.zIndex=9;if(v.t&&!ultimoAtaque.id)ultimoAtaque.n=0;const dx=(t.x-a.x)*.8,dy=(t.y-a.y)*.8;apunta(`${nombre(v.a)} ataca ${v.t?'a '+nombre(v.t):v.j?'al rival':'a tus HP'}.`);
  if(v.t&&ajustes.batalla!=='nada'){const l=document.createElement('div');l.className='rayo-l';const L=Math.hypot(t.x-a.x,t.y-a.y);l.style.cssText=`left:${a.x}px;top:${a.y}px;width:${L}px;transform:rotate(${Math.atan2(t.y-a.y,t.x-a.x)}rad)`;campo.append(l);await anima(l,[{clipPath:'inset(-9px 100% -9px 0)'},{clipPath:'inset(-9px 0 -9px 0)'}],190);await abrirEscena(v);l.remove();a.caja.style.zIndex=a.de?2:3;break}
  suena('duelo');
  await anima(a.el,[{transform:'none'},{transform:`translate(${-dx*.1}px,${-dy*.14}px) scale(1.12)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(1.08)`}],400,'ease-in');anima(a.el,[{transform:`translate(${dx}px,${dy}px) scale(1.08)`},{transform:'none'}],300).then(()=>a.caja.style.zIndex=a.de?2:3);break}
 case 'dano':{if(!P)break;const enEscena=escena&&v.c===escena.idT&&v.tipo==='ataque';if(enEscena){apunta(`${nombre(v.c)} recibe ${v.n} de daño${v.crit?' crítico':''}.`);await golpeEscena(v,c);valores(P);if(c?.f?.letal)hpCero(P);break}suena(v.tipo==='veneno'?'veneno':v.tipo==='quemadura'?'fuego':v.crit?'critico':'golpe');valores(P);if(c?.f?.letal){hpCero(P)}const cl=['veneno','quemadura','sangrado'].includes(v.tipo)?v.tipo:'';numero(P.x,P.y-14,v.n,(v.crit?'crit ':'')+cl);if(v.rel)texto(v.c,v.rel>0?'Ventaja':'Resistencia',v.rel>0?VERDE:ROJO);
  apunta(`${nombre(v.c)} recibe ${v.n} de daño${v.crit?' crítico':''}${cl?' de '+cl[0].toUpperCase()+cl.slice(1):''}.`);chispas(P.x,P.y,cl==='veneno'?'#c6e82f':cl==='sangrado'?'#ff2d4a':cl?'#ff7a3d':v.crit?'#ffd35a':'#ff8f6b',v.crit?80:28,v.crit?8:4);if(v.crit){sacudir();destello=1}await anima(P.el,[{filter:'brightness(3)'},{filter:'none'}],250);await espera(130);break}
 case 'cura':if(P){valores(P);numero(P.x,P.y-14,'+'+v.n,'cura');await espera(170)}break;
 case 'crece':if(P){valores(P);texto(v.c,`+${v.n} HP máximo`,VERDE);await espera(170)}break;
 case 'semilla':if(P){valores(P);texto(v.c,'+1 Semilla',VERDE);await espera(170)}break;
 case 'contador':if(P){valores(P);texto(v.c,{Gotas:'+1 Gota',Brote:'+10 ATK',Estrellas:'+1 Estrella',Coraza:'+10 ATK',Almas:'+1 Alma',Cristales:'+1 Cristal',Viento:'+20 ATK',Cargas:'+1 Carga',Hoces:'+20 ATK',Marea:`+${v.n} % ATK`}[v.k],ORO);const po=c&&c.f&&piezas.get(c.f.port);if(po)valores(po);await espera(170)}break;
 case 'tinieblas':if(P){valores(P);apunta(`${nombre(v.c)} gana ${v.n} de ATK y HP.`);suena('mejora');onda(P.x,P.y,'#8d5bff',true);chispas(P.x,P.y,'#ff7a3d',50,5);texto(v.c,`+${v.n} ATK y HP`,ORO);await espera(420)}break;
 case 'brisa':if(P){onda(P.x,P.y,'#5fe08a');chispas(P.x,P.y,'#8dffb0',26,4)}break;
 case 'festin':if(P){suena('maldicion');onda(P.x,P.y,'#a24bff',true);chispas(P.x,P.y,'#4dff7a',50,6);texto(v.c,'Festín',ORO);await espera(300)}break;
 case 'aliento':{suena('trueno');destello=1;sacudir();const l=P?[P]:E.j[v.j].m.filter(Boolean).map(m=>piezas.get(m.id)).filter(Boolean);for(const p of l){onda(p.x,p.y,'#6a5bff',true);chispas(p.x,p.y,'#9fb4ff',40,7);chispas(p.x,p.y,'#ff3d55',40,6)}await espera(420)}break;
 case 'juicio':{suena('trueno');destello=.6;sacudir();apunta(`${nombre(v.c)} juzga a ${nombre(v.a[0])}.`);const o=piezas.get(v.a[0]);if(P){onda(P.x,P.y,'#ffc648',true);chispas(P.x,P.y,'#ffe08a',30,5)}if(o){onda(o.x,o.y,'#ffb52e',true);chispas(o.x,o.y,'#fff0b8',60,7);texto(v.a[0],'Juicio','#ffd873')}await espera(560);break}
 case 'amanecer':{suena(v.a.length?'trueno':'mejora');destello=v.a.length?1:.6;if(v.a.length)sacudir();apunta(v.a.length?`${nombre(v.c)} regresa y destruye a todos los enemigos.`:`${nombre(v.c)} no puede ser destruido.`);if(P){onda(P.x,P.y,'#fff1a8',true);chispas(P.x,P.y,'#ffe27a',70,7);texto(v.c,v.a.length?'Juicio eterno':'Inmortal','#ffe9a0')}for(const id of v.a){const o=piezas.get(id);if(o){onda(o.x,o.y,'#ffd257',true);chispas(o.x,o.y,'#fff6cf',40,7)}}await espera(v.a.length?700:480);break}
 case 'precioFinal':{suena('granInvocar');destello=1;paneles();const q=PANEL[v.j];if(P)onda(P.x,P.y,'#ff7a1e',true);onda(q.x,q.y,'#ff9a3c',true);chispas(q.x,q.y,'#ffc04a',60,6);numero(q.x,q.y,'100 HP');apunta(`Ignisar salva ${v.j?'al rival':'tu vida'}: queda${v.j?'':'s'} con 100 HP.`);await espera(700);break}
 case 'caos':{suena('maldicion');destello=v.trono?.7:.4;if(v.trono)sacudir();apunta(v.trono?`${nombre(v.c)} reclama el trono del caos.`:`${nombre(v.c)} siembra el caos.`);if(P){onda(P.x,P.y,'#8a4bff',true);chispas(P.x,P.y,'#ff4a3c',50,6);texto(v.c,v.trono?'Trono del caos':'Caos','#c79bff')}for(const id of v.a){const o=piezas.get(id);if(o){onda(o.x,o.y,'#7a35d8',true);chispas(o.x,o.y,'#b98cff',26,5)}}await espera(560);break}
 case 'eclipse':{const gran=v.a.length>0;suena(gran?'trueno':'granInvocar');destello=gran?1:.7;if(gran)sacudir();apunta(gran?`${nombre(v.c)} provoca un Eclipse.`:`${nombre(v.c)} brilla como el dios del sol.`);if(P){onda(P.x,P.y,'#ffb52e',true);chispas(P.x,P.y,'#ffd75a',70,7);texto(v.c,gran?'Eclipse':'Dios del sol','#ffdc7a')}for(const id of v.a){const o=piezas.get(id);if(o){onda(o.x,o.y,'#ff8a1e',true);chispas(o.x,o.y,'#ffc04a',34,7)}}await espera(gran?700:450);break}
 case 'ritual':{suena(v.dano?'maldicion':'mejora');destello=.5;const l=v.a.map(id=>piezas.get(id)).filter(Boolean);apunta(v.dano?'Las almas del cementerio atacan a los enemigos.':`Ritual de las Mil Almas: ${v.a.map(nombre).join(', ')} ${v.a.length>1?'pueden':'puede'} atacar ${v.n} ${v.n>1?'veces':'vez'} más${v.atk?' y '+(v.a.length>1?'ganan ':'gana ')+v.atk+' de ATK':''}.`);l.forEach((p,i)=>{valores(p);onda(p.x,p.y,'#2dff9a',true);chispas(p.x,p.y,'#9dffcf',34,5);if(!v.dano)texto(v.a[i],'+'+v.n+(v.n>1?' ataques':' ataque'),'#9dffcf')});await espera(520);break}
 case 'cadenas':{suena(v.golpe?'golpe':'maldicion');const l=v.a.map(id=>piezas.get(id)).filter(Boolean);apunta(v.golpe?`Las cadenas llevan el golpe a ${nombre(v.a[1])}.`:`Las cadenas atrapan a ${v.a.map(nombre).join(', ')}.`);for(const p of l){valores(p);onda(p.x,p.y,'#3fe0d0',!v.golpe);chispas(p.x,p.y,'#a6fff2',v.golpe?14:26,4)}if(v.a.length===2&&l.length===2){const [a,b]=l,r=document.createElement('div');r.className='rayo-l';r.style.cssText=`left:${a.x}px;top:${a.y}px;width:${Math.hypot(b.x-a.x,b.y-a.y)}px;transform:rotate(${Math.atan2(b.y-a.y,b.x-a.x)}rad);filter:hue-rotate(120deg)`;campo.append(r);await anima(r,[{clipPath:'inset(-9px 100% -9px 0)'},{clipPath:'inset(-9px 0 -9px 0)',offset:.5},{clipPath:'inset(-9px 0 -9px 0)',opacity:0}],v.golpe?360:620);r.remove()}else await espera(420);break}
 case 'apocalipsis':{suena('trueno');destello=1;sacudir();const l=(v.j==null?[0,1]:[v.j]).flatMap(j=>[...E.j[j].m,...(v.j==null?E.j[j].a:[])]).filter(Boolean).map(m=>piezas.get(m.id)).filter(Boolean);for(const p of l){onda(p.x,p.y,'#ffb02e',true);chispas(p.x,p.y,'#ffe36b',30,7);chispas(p.x,p.y,'#ff6a2e',24,6)}await espera(560);break}
 case 'vortice':{suena('granInvocar');if(v.todo){destello=.8;sacudir()}apunta(v.todo?'El vórtice se traga todo el campo '+(v.j?'rival':'del jugador')+'.':`El vórtice atrapa a ${v.a.map(nombre).join(' y ')}.`);const l=v.a.map(id=>piezas.get(id)).filter(Boolean);for(const p of l){onda(p.x,p.y,'#2fd6e6',true);chispas(p.x,p.y,'#a8f6ff',v.todo?22:44,5)}await Promise.all(l.map(p=>anima(p.el,[{transform:'none',filter:'none'},{transform:'rotate(200deg) scale(.72)',filter:'hue-rotate(20deg) brightness(1.5)',offset:.6},{transform:'rotate(360deg)',filter:'none'}],620,'ease-in-out')));break}
 case 'descarga':{suena('trueno');destello=1;sacudir();const l=P?[P]:E.j[v.j].m.filter(Boolean).map(m=>piezas.get(m.id)).filter(Boolean);for(const p of l){onda(p.x,p.y,'#4fc3ff',true);chispas(p.x,p.y,'#e8fbff',46,7);chispas(p.x,p.y,'#2f9bff',40,6)}await espera(420)}break;
 case 'cosecha':{apunta(`Zarzavor cosecha los Venenos: +${v.n} de ATK este turno.`);suena('veneno');for(const p of v.a.map(id=>piezas.get(id)).filter(Boolean)){onda(p.x,p.y,'#7dff5a');chispas(p.x,p.y,'#b6ff8a',26,4)}todo();if(P){onda(P.x,P.y,'#b06bff',true);texto(v.c,'+'+v.n+' ATK','#b6ff8a')}await espera(560);break}
 case 'marca':todo();apunta(`${nombre(v.a)} marca a ${nombre(v.c)}.`);suena('maldicion');texto(v.c,'Marcado',LILA);if(P){onda(P.x,P.y,'#c08bff',true);chispas(P.x,P.y,'#d9b8ff',24,3)}await espera(420);break;
 case 'control':{apunta(v.fin?`${nombre(v.c)} regresa con ${v.j?'el rival':'su dueño'}.`:`${quien(v.j)}: toma el control de ${nombre(v.c)}.`);suena(v.fin?'carta':'maldicion');const de=P&&{x:P.x,y:P.y};todo();const p=piezas.get(v.c);if(p){p.caja.style.zIndex=9;onda(p.x,p.y,v.fin?'#dfe6ea':'#ff2d4a',!v.fin);texto(v.c,v.fin?'Regresa':'Controlado',v.fin?'#dfe6ea':'#ff8fa0');if(de)await anima(p.el,[{transform:`translate(${de.x-p.x}px,${de.y-p.y}px)`},{transform:`translate(${(de.x-p.x)/2}px,${(de.y-p.y)/2}px) scale(1.25)`,offset:.5},{transform:'none'}],560,'ease-in-out');p.caja.style.zIndex=p.de?2:3}await espera(160);break}
 case 'seFue':apunta(`${P?.c.n||nombre(v.c)} no tiene casilla libre y va al cementerio de su dueño.`);if(P){piezas.delete(v.c);await anima(P.el,[{opacity:1},{opacity:0,transform:'scale(.8)'}],300);P.caja.remove()}todo();break;
 case 'luna':if(P){apunta(`${nombre(v.c)} invoca la Luna roja.`);suena('mejora');destello=.7;valores(P);onda(P.x,P.y,'#ff2d5a',true);chispas(P.x,P.y,'#ff5a7a',60,6);texto(v.c,'Luna roja','#ff9bb0');await espera(420)}break;
 case 'tempestad':if(P){apunta(`${nombre(v.c)} desata la Tempestad de guadañas.`);suena('trueno');sacudir();onda(P.x,P.y,'#d8e2ea',true);chispas(P.x,P.y,'#ffe59a',70,7);texto(v.c,'Tempestad',ORO);await espera(420)}break;
 case 'escarcha':{suena('hielo');for(const p of v.a.map(id=>piezas.get(id)).filter(Boolean)){onda(p.x,p.y,'#8fdcff');chispas(p.x,p.y,'#dff6ff',30,4)}await espera(260)}break;
 case 'temblor':if(P){suena('golpe');sacudir();onda(P.x,P.y,'#d8a35c',true);chispas(P.x,P.y+20,'#c9a06a',50,5);await espera(260)}break;
 case 'supernova':if(P){apunta(`${nombre(v.c)} desata una Supernova.`);suena('trueno');destello=1;sacudir();valores(P);onda(P.x,P.y,'#a77bff',true);chispas(P.x,P.y,'#c9b0ff',90,7);texto(v.c,'Supernova',ORO);await espera(480)}break;
 case 'cadena':if(P){valores(P);texto(v.c,v.libre?'¡Libre!':'Cadena rota',v.libre?ORO:VERDE);await espera(v.libre?420:200)}break;
 case 'hueso':if(P){valores(P);texto(v.c,'+1 Hueso',ORO)}break;
 case 'aura':if(P){valores(P);if(v.nueva){texto(v.c,v.k,ORO);chispas(P.x,P.y,'#ffd35a',12,2);await espera(170)}}break;
 case 'maldicion':if(P){valores(P);if(v.nueva){texto(v.c,v.k,LILA);chispas(P.x,P.y,'#c65bff',14,2);apunta(`${nombre(v.c)} recibe ${v.k}.`);await espera(220)}}break;
 case 'inmune':texto(v.c,'Inmune','#dfe6ea');await espera(150);break;
 case 'limpiar':case 'disipar':if(P){valores(P);texto(v.c,`Pierde ${v.k}`,'#dfe6ea');await espera(190)}break;
 case 'romper':if(P){valores(P);chispas(P.x,P.y,'#bfefff',44,5)}break;
 case 'escudo':case 'egida':if(P){const rot=v.ev==='egida'?'Egidion':'Escudo Sagrado';if(v.ev==='egida')apunta(`Egidion evita el daño del ataque a ${nombre(v.c)}.`);suena('escudo');if(escena){await embestida();const R=escena?.d.querySelector('.rotulo');if(R){R.textContent=rot;suena('escudo');const t=escena.t;t.classList.add('protegido');await espera(520*escena.ri);await cerrarEscena()}}valores(P);texto(v.c,'Absorbido',ORO);onda(P.x,P.y,'#ffd35a');await espera(260)}break;
 case 'esquiva':if(P){if(escena){const e=escena;embestida();await anima(e.t,[{transform:'none'},{transform:`translateX(${e.s*70}px) rotate(${e.s*6}deg)`,opacity:.45,offset:.45},{transform:'none',opacity:1}],480*Math.max(e.ri,.7));await cerrarEscena()}apunta(`${nombre(v.c)} esquiva el golpe.`);texto(v.c,'Esquiva','#bfefff');await espera(260)}break;
 case 'armadura':if(P){apunta(`La Armadura de ${nombre(v.c)} absorbe ${v.n} de daño${v.roto?' y se rompe':''}.`);suena(v.roto?'romper':'escudo');if(escena&&!v.resto){await embestida();const e=escena;if(e){const R=e.d.querySelector('.rotulo');R.textContent=v.roto?'Armadura rota':'Armadura';numero(e.t.classList.contains('der')?874:544,235,'-'+v.n,'absorbe');e.t.classList.add('protegido');await espera(520*e.ri);await cerrarEscena()}}valores(P);texto(v.c,`Armadura -${v.n}`,'#cfe0ee');await espera(150)}break;
 case 'salto':if(P){const n0=nombre(v.c);if(v.agua){suena('granInvocar');for(const id of v.a){const o=piezas.get(id);if(o){onda(o.x,o.y,'#39c8ff',true);chispas(o.x,o.y,'#b8f0ff',34,5)}}}apunta(v.canon?`Dravoltar dispara a ${nombre(v.a[0])}.`:v.botella?'Aetherion libera su tormenta.':v.agua?`El torbellino de Hidrolanza alcanza a ${v.a.map(nombre).join(', ')}.`:v.calabaza?`Las calabazas de ${n0} estallan.`:v.fuego?`${n0} lanza una bola de fuego.`:v.flecha?`${n0} dispara a ${nombre(v.a[0])}.`:v.estrella?`${n0} lanza una estrella a ${nombre(v.a[0])}.`:v.pagina?`Grimnox castiga a ${nombre(v.a[0])}.`:v.alma?`${n0} lanza las almas de los caídos contra ${nombre(v.a[0])}.`:v.lava?`${n0} hace arder a ${v.a.map(nombre).join(' y ')}.`:v.hoja?`${n0} lanza una hoja a ${nombre(v.a[0])}.`:v.murcielago?`Los murciélagos de ${n0} muerden a ${nombre(v.a[0])}.`:v.metralla?`Los cristales de ${n0} golpean a ${v.a.map(nombre).join(', ')}.`:`El rayo salta desde ${n0}.`);suena(v.metralla?'hielo':v.murcielago?'maldicion':v.fuego||v.lava?'fuego':v.flecha||v.hoja?'carta':v.estrella||v.alma?'hechizo':'trueno');await Promise.all(v.a.map(i=>{const t=piezas.get(i);if(!t)return;const l=document.createElement('div');l.className='rayo-l';l.style.cssText=`left:${P.x}px;top:${P.y}px;width:${Math.hypot(t.x-P.x,t.y-P.y)}px;transform:rotate(${Math.atan2(t.y-P.y,t.x-P.x)}rad);filter:${v.murcielago?'hue-rotate(-60deg) saturate(1.8)':v.fuego||v.lava?'hue-rotate(-20deg) saturate(1.6)':v.flecha?'hue-rotate(120deg)':v.hoja?'hue-rotate(85deg)':v.estrella||v.alma?'hue-rotate(230deg)':'hue-rotate(180deg)'}`;campo.append(l);return anima(l,[{clipPath:'inset(-9px 100% -9px 0)'},{clipPath:'inset(-9px 0 -9px 0)',offset:.5},{clipPath:'inset(-9px 0 -9px 0)',opacity:0}],420).then(()=>l.remove())}))}break;
 case 'asiste':apunta(`${nombre(v.c)} asiste en el ataque.`);if(P){onda(P.x,P.y,P.color);texto(v.c,'Asistencia',ORO);await espera(280)}break;
 case 'confuso':case 'poseido':apunta(`${nombre(v.c)} ${v.ev==='confuso'?'ataca confundido':'está poseído y ataca a un aliado'}.`);if(P){onda(P.x,P.y,'#c65bff');texto(v.c,v.ev==='confuso'?'Confusión':'Posesión',LILA);await espera(420)}break;
 case 'contra':texto(v.c,'Contraataque',ORO);await espera(230);break;
 case 'meteoro':if(P){apunta(`El Meteoro cae sobre ${nombre(v.c)}.`);suena('fuego');destello=1;onda(P.x,P.y,'#ff7a2e',true);texto(v.c,'Meteoro',ORO);await espera(420)}break;
 case 'trueque':{const o=buscar(E,v.a);todo();apunta(`${nombre(v.c)} y ${nombre(v.a)} intercambian su porcentaje de HP.`);for(const x of [c,o]){const z=piezas.get(x.id);texto(x.id,'Intercambio',VERDE);if(z)onda(z.x,z.y,'#58e07a')}await espera(500);break}
 case 'salvado':todo();texto(v.c,'Evita la destrucción',ORO);if(P)onda(P.x,P.y,'#ffd35a');await espera(400);break;
 case 'destruir':case 'destruirR':case 'sacrificar':{apunta(`${P?.c.n||nombre(v.c)} ${v.ev==='sacrificar'?'es sacrificado':'es destruido'}.`);if(P){piezas.delete(v.c);if(v.ev==='destruir'&&ajustes.batalla==='nada')suena('romper');chispas(P.x,P.y,P.color,46,4);await anima(P.el,[{opacity:1,filter:'brightness(1)'},{opacity:0,filter:'brightness(4)',transform:v.ev==='sacrificar'?'translateY(-40px) scale(.8)':'scale(1.15)'}],340);P.caja.remove()}todo();break}
 case 'reliquiaFuera':todo();break;
 case 'aMano':case 'aMazo':apunta(`${P?.c.n} vuelve ${v.ev==='aMano'?'a la mano':'al mazo'} de su dueño.`);if(P){piezas.delete(v.c);P.caja.remove();await volar(c&&!c.dueno?c:null,P,v.ev==='aMano'?manoXY(v.j):PILAS[v.j].mazo,420)}todo();break;
 case 'descartar':case 'moler':apunta(`${quien(v.j)}: ${v.ev==='moler'?'envía al cementerio':'descarta'} ${c.n}.`);await volar(c,v.ev==='moler'?PILAS[v.j].mazo:manoXY(v.j),PILAS[v.j].tumba,360);todo();break;
 case 'revelar':apunta(`${quien(v.j)}: revela ${c.n}.`);await mostrar(c,v.mano?'Revelada de la mano':v.mazo?'Revelada del mazo':'Revelada al robar',1200);todo();break;
 case 'recuperar':apunta(`${quien(v.j)}: agrega ${c.n} a la mano.`);if(v.j)await mostrar(c,'El rival la agrega a su mano',950);todo();break;
 case 'alMazo':apunta(`${c.n} vuelve al mazo.`);todo();break;
 case 'cambiar':todo();break;
 case 'reciclar':apunta(`${quien(v.j)}: devuelve ${v.n} ${v.n>1?'Hechizos':'Hechizo'} a su mazo.`);texto(v.c,'Lluvia de cenizas',ORO);todo();await espera(450);break;
 case 'personaje':{const h=Motor.pj(E,v.j),q=PANEL[v.j];apunta(`${quien(v.j)}: usa ${h.n}.`);suena('mejora');destello=.4;onda(q.x-(v.j?-157:157),q.y+8,'#ffcf5a',true);chispas(q.x-(v.j?-157:157),q.y+8,'#ffe08a',34,4);if(P){onda(P.x,P.y,v.k==='filo'?'#7dff5a':'#ffd35a',true);chispas(P.x,P.y,v.k==='filo'?'#b6ff8a':'#ffe08a',34,4)}pintaPoder();await banda(h.n,750);break}
 case 'finTurno':todo();break;
 case 'fin':todo();await espera(500);final(v.gana);break;
 }
 }

/* ---------- Decisiones ---------- */
let resolver=null;
function preguntar(q){espero=q;const pr=new Promise(r=>resolver=r);
 if(RETO?.guia)guiar(q);
 if(q.q==='accion')todo();
 else if(q.q==='elegir'){const cs=q.ops.map(id=>buscar(E,id));if(q.max===1&&cs.every(c=>c.f&&piezas.has(c.id)))peticion(q.motivo+(q.min?'':' (opcional)'),q.min?null:'No usar',()=>responde([]));else ventanaCartas(q,cs)}
 else ventanaOpcion(q);
 marcar();return pr}
/* Práctica del tutorial: cada jugada nueva se explica la primera vez que se puede hacer. No detiene el juego */
const visto=new Set(),CONSEJOS=[
 ['invocar',o=>o.invocar&&!Motor.mons(E,0).length,'Estas son tus cartas. La llama azul es su costo de mana. Toca un monstruo iluminado e invócalo.','#mano'],
 ['equipar',o=>o.equipar&&E.fase!=='batalla','Las Reliquias fortalecen a un monstruo: toca la carta y luego a quién dársela.','#mano'],
 ['hechizo',o=>o.hechizo&&E.fase!=='batalla','Los Hechizos hacen su efecto al momento y después van al cementerio.','#mano'],
 ['batalla',o=>o.batalla&&Motor.mons(E,0).length,'Cuando termines de preparar tu campo, toca «Ir a batalla».','#fases'],
 ['atacar',o=>o.atacar,'Toca a tu monstruo y luego a su objetivo. Si el rival no tiene monstruos, le pegas directo a su HP.','#mesa'],
 ['ganar',o=>o.principal2,'Ganas cuando el HP del rival llega a 0. Al terminar de atacar, sigue con el botón de la derecha.','#pRival'],
 ['fin',o=>o.fin,'Si ya no quieres jugar cartas, termina tu turno. En cada turno robas 1 carta y generas 2 de mana.','#fases']];
function guiar(q){const viejo=$('guiaD');if(q.q!=='accion')return;const o=Object.fromEntries(q.ops.map(x=>[x.t,1])),c=CONSEJOS.find(([k,f])=>!visto.has(k)&&f(o));document.querySelectorAll('.senalado').forEach(x=>x.classList.remove('senalado'));viejo?.remove();if(!c)return;visto.add(c[0]);
 const d=document.createElement('div');d.id='guiaD';d.setAttribute('role','status');d.innerHTML=`<img src="${RETO.caraRival}" alt=""><p></p>`;d.lastChild.textContent=c[2]+(c[3]==='#mano'&&matchMedia('(hover:none)').matches?' El primer toque la muestra; el segundo la juega.':'');campo.append(d);document.querySelector(c[3])?.classList.add('senalado')}
function responde(x){const r=resolver;if(!r)return;ultimoAtaque={id:null,n:0};resolver=null;espero=null;sel=null;$('peticion').hidden=true;$('ventana').hidden=true;marcar();r(x)}
function peticion(t,boton,f){const d=$('peticion');d.hidden=false;d.innerHTML='<span></span>';d.firstChild.textContent=t;if(boton){const b=document.createElement('button');b.className='boton';b.textContent=boton;b.onclick=f;d.append(b)}}
function soltar(){sel=null;$('peticion').hidden=true;document.querySelectorAll('.tomada').forEach(x=>x.classList.remove('tomada'));marcar()}
/* En tu batalla, cada monstruo dice si falta por atacar, si ya atacó o si no puede. No depende de espero, así no parpadea durante las animaciones */
function estadoAtaque(c){if(!E||E.fin||E.turno!==0||E.fase!=='batalla'||!c.f||c.f.de!==0||!esMon(c))return null;const f=c.f;
 if(Motor.puedeAtacar(E,c)&&(Motor.objetivos(E,c).length||!Motor.mons(E,1).length))return ['listo',Motor.ataquesDe(E,c)-f.ataques];return f.ataques?['ataco']:['nopuede']}
function marcarAtaques(){let faltan=0,hay=false;for(const p of piezas.values()){const e=estadoAtaque(p.c),cl=p.el.classList,k=e?e.join():'';if(e){hay=true;if(e[0]==='listo')faltan++}
  if(p.ataque===k)continue;p.ataque=k;p.el.querySelector('.turno-at')?.remove();for(const x of ['listo','ataco','nopuede'])cl.toggle(x,e?.[0]===x);if(!e)continue;
  p.el.insertAdjacentHTML('beforeend',`<span class="turno-at">${e[0]==='listo'?ESPADA+(e[1]>1?`<b>×${e[1]}</b>`:''):e[0]==='ataco'?'Ya atacó':'No puede'}</span>`)}
 const n=$('faltan');n.hidden=!hay;n.innerHTML=faltan?`${ESPADA}<b>${faltan}</b> por atacar`:'Nadie más puede atacar';n.classList.toggle('cero',!faltan)}
/* Resalta lo que se puede tocar en este momento */
function marcar(){pintaPoder();marcarAtaques();campo.querySelectorAll('.pronostico').forEach(x=>x.remove());
 const ops=espero?.q==='accion'?espero.ops:[],en=espero?.q==='elegir'&&!$('peticion').hidden?new Set(espero.ops):null;
 for(const [id,p] of piezas){const cl=p.el.classList;cl.remove('activa','elegida','objetivo','aliado','efecto');p.el.querySelector('.insignia-ef')?.remove();
  if(en){if(en.has(id))cl.add(p.de?'objetivo':'aliado')}
  else if(sel){if(sel.id===id)cl.add('elegida');const o=sel.ops.find(o=>o.a===id);if(o){cl.add(sel.t==='atacar'?'objetivo':'aliado');if(sel.t==='atacar')pronostico(sel.c,p)}}
  else if(ops.some(o=>o.id===id)){if(ops.some(o=>o.id===id&&o.t==='hab')){cl.add('efecto');p.el.insertAdjacentHTML('beforeend',INSIGNIA)}else cl.add('activa')}}}
function pronostico(a,p){const d=document.createElement('div'),r0=Motor.relacion(Motor.elem(a),Motor.elem(p.c)),r=r0>0&&p.c.f.auras.Luz||r0<0&&a.f.auras.Luz?0:r0,n=Math.round(Motor.atk(E,a)*Motor.factor(E,a,p.c,false)+1e-9)+Motor.herida(E,a,p.c);d.className='pronostico'+(r>0?' bien':r<0?' mal':'');
 const esc=p.c.f.auras.Escudo;if(esc)d.className='pronostico';d.innerHTML=`<b>${esc?'Escudo':n}</b>${!esc&&n>=Motor.hp(E,p.c)+(p.c.f.auras.Armadura?.n||0)?'<em>Destruye</em>':''}${r&&!esc?`<span>${r>0?'Ventaja +50 %':'Resiste −50 %'}</span>`:''}`;p.el.append(d)}
const dedo=(ev,id)=>{if(ev.pointerType!=='touch'||dedo.id===id){dedo.id=null;return false}dedo.id=id;return true}; // en táctil, el primer toque solo muestra la carta
function tocarMano(c,b,ev){suena('toque');if(dedo(ev,c.id)){ver(c);return}if(espero?.q!=='accion')return;const ops=espero.ops.filter(o=>o.id===c.id);if(sel?.id===c.id)return soltar();soltar();
 if(!ops.length){b.animate([{marginLeft:0},{marginLeft:'-7px'},{marginLeft:'7px'},{marginLeft:0}],260);return porQueNo(c)}
 if(esRel(c)){b.classList.add('tomada');if(ops.length===1&&Motor.mons(E,0).length===1)return responde(ops[0]);sel={id:c.id,c,t:'equipar',ops};peticion(`¿A quién equipas ${c.n}?`,'Cancelar',soltar);return marcar()}
 if(ops.length===1&&ops[0].t==='invocar')return responde(ops[0]);menu(c,ops)}
function porQueNo(c){const j=E.j[0],d={...defi(c)};if(Motor.esHec(c))d.costo=Motor.costoHechizo(E,c,0);else d.costo=Motor.cobro(E,0,Motor.precio(E,c));let t='No puedes jugarla ahora.';if(E.fase==='batalla')t='Las cartas se juegan en las fases principales.';else if(j.mana<d.costo)t=`Necesitas ${d.costo} de mana y tienes ${j.mana}.${recargo()?' Obsidrax encarece tu primera carta.':''}`;
 else if(esMon(c)&&!j.m.includes(null))t='No tienes casillas de monstruo libres.';else if(!esMon(c)&&!j.a.includes(null))t='No tienes casillas libres en la segunda fila.';else if(esRel(c))t='Necesitas un monstruo para equiparla.';else if(!esMon(c))t='Ninguno de sus efectos se puede usar ahora.';
 peticion(t,null);clearTimeout(porQueNo.t);porQueNo.t=setTimeout(()=>{if(!sel&&espero?.q==='accion')$('peticion').hidden=true},1900)}
function tocarCampo(p,ev){const id=p.c.id;if(!espero){if(ev.pointerType==='touch')ver(p.c);return}
 if(espero.q==='elegir'){if(!$('peticion').hidden&&espero.ops.includes(id))responde([id]);return}
 if(espero.q!=='accion')return;
 if(sel){const o=sel.ops.find(o=>o.a===id);if(o)return responde(o);const era=sel.id===id;soltar();if(era)return}
 const ops=espero.ops.filter(o=>o.id===id);if(!ops.length){if(ev.pointerType==='touch')ver(p.c);return}
 const at=ops.filter(o=>o.t==='atacar');if(!at.length)return menu(p.c,ops);
 if(at[0].a==='azar'||at[0].a==='J')return responde(at[0]); // sin monstruos rivales, el ataque directo sale solo
 sel={id,c:p.c,t:'atacar',ops:at};const todos=at.find(o=>o.a==='todos'||o.a==='tempestad');peticion('Elige a quién atacar.',todos?todos.a==='todos'?'Atacar a todos':'Atacar a todos (3 de mana)':'Cancelar',todos?()=>responde(todos):soltar);marcar()}
addEventListener('keydown',e=>{if(e.key==='Escape'&&espero?.q==='accion'){$('ventana').hidden=true;soltar()}});

/* ---------- Ventanas ---------- */
/* Medallón de la carta que pregunta: su imagen dentro de un anillo de runas que gira */
const medallon=d=>`<div class="medalla"><svg viewBox="0 0 200 200" fill="none"><g class="gira"><circle cx="100" cy="100" r="96"/><circle cx="100" cy="100" r="76"/><g>${Array.from({length:18},(_,k)=>`<path transform="rotate(${k*20} 100 100) translate(100 14) scale(.95)" d="${RUNAS[(k*5)%RUNAS.length]}"/>`).join('')}</g></g><path class="punta" d="M100 -6l9 14-9 14-9-14ZM100 178l9 14-9 14-9-14ZM-6 100l14-9 14 9-14 9ZM178 100l14-9 14 9-14 9Z"/></svg><img alt="" src="${d.img}" style="${foco(d)}"></div>`;
/* La carta que pregunta: la indicada o la que nombra el texto antes de los dos puntos */
const autora=(t,c)=>c?defi(c):[...CARTAS,...GENERADOS].find(x=>t.startsWith(x.nombre+':'));
/* d0: definición de la carta que pregunta; con ella la ventana lleva medallón, nombre y brillo de su color */
function ventana(titulo,cuerpo,botones,d0){const v=$('ventana'),d=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('div');h.textContent=titulo;p.className='pie-v';
 if(d0){let t=titulo.startsWith(d0.nombre)?titulo.slice(d0.nombre.length).replace(/^[:\s]+/,''):titulo;t=t.replace(/^([¿¡]?)(\p{L})/u,(m,a,b)=>a+b.toUpperCase());
  d.style.setProperty('--o',d0.color);h.innerHTML=`${medallon(d0)}<b></b><span></span>`;h.children[1].textContent=d0.nombre;h.children[2].textContent=t;if(!t)h.children[2].remove()}
 for(const [t,f,fuerte] of botones){const b=document.createElement('button');b.className='boton'+(fuerte?' fuerte':'');b.textContent=t;b.onclick=()=>{f()};p.append(b)}
 d.append(h,cuerpo,p);if(!botones.length)p.remove();v.className='ventana'+(d0?' epica':'')+(cuerpo.matches('.lista')?' cartas':'');v.replaceChildren(d);v.hidden=false;cuerpo.querySelectorAll('.carta').forEach(ajustar);return {pie:p,d}}
const cerrar=()=>{$('ventana').hidden=true};
/* Con tamaño usa la carta reducida (cementerio); sin él, la carta grande sin botón */
function naipe(c,e,pie){const b=document.createElement('button');b.className='opcion-c'+(e?'':' grande');b.append(e?ficha(c,e):carta(c,.38,true));b.onmouseenter=()=>ver(c);b.onfocus=()=>ver(c);if(e)b.insertAdjacentHTML('beforeend',`<strong>${c.n==='Yagumaki el Castigo'?'Yagumaki':c.n}</strong>`);if(pie)b.insertAdjacentHTML('beforeend',`<small>${pie}</small>`);return b}
const donde=c=>c.f?(c.f.de?'Campo rival':'Tu campo'):E.j[0].mano.includes(c)?'':E.j[0].mazo.includes(c)?'Tu mazo':E.j[0].tumba.includes(c)?'Tu cementerio':'Cementerio rival';
function ventanaCartas(q,cs){const l=document.createElement('div');l.className='lista';const el=new Set();let ok;
 const pinta=()=>{if(q.suma){const n=cs.reduce((s,c)=>s+(el.has(c.id)?Motor.def(c).costo:0),0);ok.disabled=el.size<2||n<q.suma;ok.textContent=`Confirmar (costo ${n} de ${q.suma})`;return}ok.disabled=el.size<Math.max(1,q.min);ok.textContent=q.max>1?`Confirmar (${el.size}/${q.max})`:'Confirmar'};
 for(const c of cs){const b=naipe(c,0,donde(c));b.onclick=()=>{if(el.has(c.id))el.delete(c.id);else{if(q.max===1){el.clear();l.querySelectorAll('.si').forEach(x=>x.classList.remove('si'))}if(el.size<q.max)el.add(c.id)}b.classList.toggle('si',el.has(c.id));pinta()};l.append(b)}
 const bs=[];if(q.min===0)bs.push(['No usar',()=>responde([])]);bs.push(['Confirmar',()=>responde([...el]),true]);const v=ventana(q.motivo,l,bs,autora(q.motivo));ok=v.pie.lastChild;pinta()}
function ventanaOpcion(q){const c=q.c&&buscar(E,q.c);const d=document.createElement('div');if(c)ver(c);
 const m=document.createElement('div');m.className='menu';for(const o of q.q==='si'?[{v:true,t:'Sí'},{v:false,t:'No'}]:q.ops){const b=document.createElement('button');b.className='boton'+(o.v===true?' fuerte':'');b.innerHTML='<b></b>';b.firstChild.textContent=o.t;b.onclick=()=>responde(o.v);m.append(b)}
 if(q.q==='si')m.classList.add('duda');
 if(m.children.length>6)m.style.gridTemplateColumns='1fr 1fr';d.append(m);ventana(q.texto,d,[],autora(q.texto,c))}
const HAB={trono:['Pagar 4 de mana: destruir un enemigo y aplicar Posesión a los demás',3],desatar:['El portador pierde 30 % de su HP máximo: 75 % de su ATK como daño a todos los enemigos',3],canonazo:['Pagar 3 de mana: 200 de daño a un enemigo',3],soberania:['Pagar 3 de mana: tomar el control de un enemigo de costo 4 o menos hasta el final del turno',3],pacto:['Perder 50 HP para generar 2 de mana',2],sorbo:['Consumir 2 Gotas para generar 2 de mana',1],destilar:['Consumir 3 Gotas para robar 2 cartas',2],botella:['Consumir 5 Gotas: 150 de daño a todos los enemigos',3],amanecer:['Regresar 10 cartas de tu cementerio al mazo e invocarlo sin pagar mana',0],ofrenda:['Descartar 1 carta para robar 1, o 2 si es de costo 5 o más',1],juicio:['Pagar 4 de mana: destruir un enemigo y revivir un monstruo de costo 5 o menos',3],tridente:['Pagar 3 de mana: devolver a la mano a un enemigo con Encadenado',2],vendaval:['Pagar 2 de mana: devolver un enemigo de costo 4 o menos y Evasión a tus monstruos',3],glacial:['Pagar 2 de mana: 100 de daño y congelar a un enemigo (200 si ya está congelado)',3],nucleo:['Consumir 3 Cargas: 80 de daño a todos los enemigos',2],beso:['Pagar 3 de mana: controlar este turno a un enemigo con Sangrado y sin Reliquias',3],noche:['Destruir tus Calabazas: 40 de daño a todos los enemigos por cada una',3],juramento:['Destruir 2 No Muertos de tu campo e invocarlo',3],equilibrio:['Pagar 2 de mana: Confusión a un enemigo y Escudo Sagrado a un aliado',3],erupcion:['Pagar 2 de mana: 25 % de su HP a cada enemigo con Quemadura y 40 al jugador rival por cada uno',3],solar:['Pagar 1 de mana: 90 de daño a un enemigo (180 a Oscuridad o No Muerto)',2],resaca:['Pagar 2 de mana: devolver a la mano a un enemigo de costo 5 o menos',3],rebobinar:['Pagar 2 de mana: recuperar 1 Hechizo de tu cementerio',3],bendecir:['Pagar 1 de mana: Escudo Sagrado a un monstruo tuyo',2],plegaria:['Pagar 3 de mana: revivir un monstruo de costo 5 o menos',3],pagina:['Pagar 2 de mana: Silencio, Quebranto y Putrefacción a un enemigo',3],tirania:['Pagar 2 de mana: aplicar Posesión a un enemigo',3],agarre:['Consumir 3 Cristales: 100 de daño y congelar a un enemigo',2],tinieblas:['Ganar 10 de ATK y HP por cada carta en los cementerios (máximo 150)',1],colapso:['Pagar 3 de mana: un enemigo pierde 50 % de su HP máximo',3],forja:['Equipar una Reliquia de tu mazo o cementerio',3],estela:['Consumir 2 Estrellas: robar 1 carta y 2 de mana',2],alzar:['Pagar 2 de mana y alzar un monstruo rival',3],ofrecer:['Descartar para generar 3 de mana',0],ascender:['Descartar monstruos que sumen 8 de costo e invocarlo',2],estallar:['Hacer estallar los Venenos de un enemigo',3],deseo:['Conceder 1 Deseo',3],reensamblar:['Devolver 2 Reliquias a tu mazo y recuperarlo',3],sembrar:['Enviar la carta superior de tu mazo al cementerio: +1 Semilla',3],abismo:['Devolver 2 monstruos a tu mazo e invocarlo',3],buscar:['Descartar para buscar',1],cambio:['Descartar para robar 1 carta',0],resurgir:['Descartarlo con otro de Agua e invocar del cementerio',3],doble:['Descartar un Hechizo y atacar 2 veces',0],huesos:['Consumir 5 Huesos y revivir',2],marea:['Pagar 5 de mana y revivir',3],corriente:['Devolver una carta rival al mazo',3],despertar:['Sacrificar 2 e invocarla',3],retorno:['Volver al mazo y robar 2',2],reciclar:['Sacrificar un monstruo y volver al mazo',1]};
const MODO={normal:'Invocar',mitad:'Invocar con la mitad de ATK y HP',gratis:'Invocar sin pagar mana',sacrificio:'Sacrificar un monstruo de Agua e invocar',ofrenda:'Destruir un monstruo de Oscuridad o Dragón e invocar'};
const limpio=t=>(t||'').replace(/\*\*/g,'');
function menu(c,ops){const ef=defi(c).efectos,d=document.createElement('div');ver(c);const m=document.createElement('div');m.className='menu';
 for(const o of ops){const b=document.createElement('button');b.className='boton';const rz=o.t==='hechizo'?o.modo:o.t==='hab'?HAB[o.h][1]:-1,[t,x]=o.t==='invocar'?[`${MODO[o.modo]} (${o.costo} de mana)`,'']:o.t==='hechizo'?[`${RAREZAS[o.modo]} (${o.costo} de mana)`,ef[o.modo]]:[HAB[o.h][0],ef[HAB[o.h][1]]];
  b.innerHTML='<b></b><span></span>';b.firstChild.textContent=t;b.lastChild.textContent=limpio(x);if(!x)b.lastChild.remove();if(rz>=0){b.classList.add('con-sello');b.insertAdjacentHTML('afterbegin',`<svg class="sello-r r${rz}" viewBox="0 0 24 24" fill="none">${sello(rz)}</svg>`)}b.onclick=()=>responde(o);m.append(b)}
 d.append(m);ventana(ops.length>1?`${defi(c).nombre}: elige una opción`:`${defi(c).nombre}: ¿usar su efecto?`,d,[['Cancelar',()=>{cerrar();soltar()}]],defi(c))}
function verTumba(p){if($('ventana').hidden===false||espero&&espero.q!=='accion')return;const l=document.createElement('div');l.className='lista';const cs=E.j[p].tumba.slice().reverse();
 if(!cs.length)l.textContent='Todavía no hay cartas aquí.';for(const c of cs){const o=p===0&&espero?.ops.filter(o=>o.id===c.id)||[];const n=naipe(c,.8,o.length?'Usar su efecto':'');if(o.length){n.classList.add('si');n.onclick=()=>menu(c,o)}else{n.classList.add('quieta')}l.append(n)}
 ventana(p?'Cementerio rival':'Tu cementerio',l,[['Cerrar',cerrar]])}
$('bHistorial').onclick=()=>{if(!$('ventana').hidden||!E)return;const d=document.createElement('div');d.className='historial';for(const t of diario){const p=document.createElement('p');if(t[0]==='#'){p.className='t';p.textContent=t.slice(1)}else p.textContent=t;d.append(p)}ventana('Historial del duelo',d,[['Cerrar',cerrar]]);d.scrollTop=d.scrollHeight};
$('bVel').onclick=e=>{vel=vel===1?2:vel===2?4:1;e.target.textContent='Velocidad ×'+vel};
$('bAuto').onclick=()=>{auto=!auto;pintaAuto();if(auto&&espero&&resolver){const q=espero;setTimeout(()=>{if(auto&&espero===q)responde(Rival.contestar(E,q,{muestras:3}))},250)}};
function pintaAuto(){$('bAuto').setAttribute('aria-pressed',auto);$('bAuto').textContent=auto?'Auto: activado':'Auto'}
const guardar=()=>{try{localStorage.setItem('konvokus.ajustes',JSON.stringify(ajustes))}catch{}Sonido.volumen(ajustes)};
$('bAjustes').onclick=()=>{if(!$('ventana').hidden)return;const d=document.createElement('div');d.className='ajustes-v';
 for(const [k,t] of [['musica','Música'],['efectos','Efectos de sonido']]){const l=document.createElement('label');l.innerHTML=`<span>${t}</span><input type="range" min="0" max="1" step=".05" value="${ajustes[k]}"><b>${Math.round(ajustes[k]*100)} %</b>`;l.children[1].oninput=e=>{ajustes[k]=+e.target.value;l.children[2].textContent=Math.round(ajustes[k]*100)+' %';guardar()};l.children[1].onchange=()=>k==='efectos'&&suena('golpe');d.append(l)}
 const f=document.createElement('div');f.className='fila';f.innerHTML='<span>Animación de batalla</span><div class="seg">'+[['completa','Completa'],['rapida','Rápida'],['nada','Sin animación']].map(([v,t])=>`<button data-v="${v}">${t}</button>`).join('')+'</div>';const p=()=>f.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===ajustes.batalla));f.querySelectorAll('button').forEach(b=>b.onclick=()=>{ajustes.batalla=b.dataset.v;guardar();p()});p();d.append(f);ventana('Ajustes',d,[['Listo',cerrar,true]])};
$('bSalir').onclick=()=>{if(espero&&espero.q!=='accion'||!$('ventana').hidden)return;const d=document.createElement('p');d.textContent=RETO?(RETO.guia||RETO.suelto?'Es solo una práctica: no pierdes nada.':RETO.sigue?'Este duelo no dará premio. Volverás al mapa.':'Cuenta como derrota: volverás a tu último refugio.'):'Perderás el avance de este duelo.';ventana(RETO?'¿Rendirte?':'¿Salir al menú?',d,[['Seguir jugando',cerrar],RETO?['Rendirme',()=>alMapa(1),true]:['Salir',portada,true]])};
/* Duelo pedido por el tablero: la página se abre dentro de él con #reto={mazo,yo,rival,cartas} y al terminar avisa quién ganó */
const RETO=(()=>{if(parent===window||!location.hash.startsWith('#reto='))return null;try{return JSON.parse(decodeURIComponent(location.hash.slice(6)))}catch{return null}})();
const VOLVER=RETO?.suelto?'Continuar':'Volver al mapa',alMapa=g=>{Sonido.escena('menu');partida++;parent.postMessage({konvokus:'duelo',gana:g},'*')};
/* Revancha automática (duelistas fijos del mapa): avisa el resultado y empieza otro duelo sin cerrar; con Auto sigue aunque la ventana esté minimizada */
let serie=0;
function revancha(g){const yo=partida,d=$('ventana').querySelector('.pie-v'),p=document.createElement('p');p.className='sigue';d.before(p);parent.postMessage({konvokus:'duelo',gana:g,sigue:true},'*');
 const ir=()=>{if(yo===partida&&!$('ventana').hidden)comenzar()};(function baja(n){if(yo!==partida)return;if(!n)return ir();p.textContent=(g===0?`+${RETO.sigue} fichas de oro · `:'')+`Siguiente duelo en ${n}`;Reloj.tras(()=>baja(n-1),RETO.auto?60:1000)})(6);return ir}
/* Pantalla final: ocupa todo el campo y queda centrada. g: 0 victoria, 1 derrota, -1 empate */
function final(g){Sonido.guerra(false);Sonido.escena('final');suena(g===0?'victoria':'derrota');const [yo,el]=E.j,f=perfiles[0],v=$('ventana'),d=document.createElement('div');
 const porque=g<0?'Ambos cayeron al mismo tiempo':g===0?(el.hp>0?'El rival se quedó sin cartas':'Derrotaste al rival'):(yo.hp>0?'Te quedaste sin cartas':'El rival te derrotó');
 const runas=Array.from({length:24},(_,k)=>`<path transform="rotate(${k*15} 200 200) translate(200 22) scale(1.05)" d="${RUNAS[(k*5)%RUNAS.length]}"/>`).join('');
 const brasas=Array.from({length:g===0?34:16},()=>`<i style="left:${Math.random()*100}%;--t:${(3+Math.random()*4).toFixed(1)}s;--r:-${(Math.random()*7).toFixed(1)}s;--l:${(3+Math.random()*6).toFixed(0)}px;--x:${(Math.random()*120-60).toFixed(0)}px"></i>`).join('');
 d.className='resultado';d.innerHTML=`<div class="rayos"></div><div class="brasas">${brasas}</div>
 <div class="emblema"><svg viewBox="0 0 400 400" fill="none"><g class="gira"><circle cx="200" cy="200" r="190" stroke-width="2"/><circle cx="200" cy="200" r="156" stroke-width="2"/><g stroke-width="2.2">${runas}</g></g><circle cx="200" cy="200" r="143" stroke-width="9"/><path d="M200 34l13 20-13 20-13-20ZM200 326l13 20-13 20-13-20ZM34 200l20-13 20 13-20 13ZM326 200l20-13 20 13-20 13Z" fill="currentColor"/></svg><img alt="" src="${f.foto}" style="object-position:${f.foco}"></div>
 <h3><span>${g<0?'Empate':g===0?'¡Victoria!':'Derrota'}</span></h3><p class="adorno">${porque}</p>
 <dl><div><dt>Tu HP</dt><dd>${CORAZON}${yo.hp}</dd></div><div><dt>Turnos</dt><dd>${E.num}</dd></div><div><dt>HP del rival</dt><dd>${CORAZON}${el.hp}</dd></div></dl><div class="pie-v"></div>`;
 for(const [t,h,fuerte] of RETO?.sigue?[['Volver al mapa',()=>alMapa(null)],['Jugar ya',()=>comenzar(),true]]:RETO?[['Ver el campo',()=>{cerrar();peticion('El duelo terminó.',VOLVER,()=>alMapa(g))}],[VOLVER,()=>alMapa(g),true]]:[['Ver el campo',()=>{cerrar();peticion('El duelo terminó.','Volver al menú',portada)}],['Otro duelo',()=>comenzar(),true],['Cambiar de mazo',portada]]){const b=document.createElement('button');b.className='boton'+(fuerte?' fuerte':'');b.textContent=t;b.onclick=()=>{h()};d.lastChild.append(b)}
 v.className='ventana final '+(g<0?'empate':g===0?'gana':'pierde');v.replaceChildren(d);v.hidden=false;if(RETO?.sigue)revancha(g)}

/* ---------- Portada e inicio ---------- */
function portada(){Sonido.escena('menu');partida++;E=null;espero=resolver=sel=null;document.body.classList.remove('duelo');$('peticion').hidden=$('ventana').hidden=true;const P=$('portada');P.hidden=false;
 const foto=n=>CARTAS.find(c=>c.nombre===n).img,mz=Mazos.MAZOS;
 const chispas=Array.from({length:26},(_,i)=>`<i style="left:${(i*37+11)%100}%;--t:${7+i*13%8}s;--r:${-(i*1.7%15)}s;--d:${(i*29%90)-45}px;--s:${2+i%4}px"></i>`).join('');
 P.innerHTML=`<button class="boton volver">Volver a la portada</button><div class="telon"></div><div class="chispas">${chispas}</div><div class="inicio"><h1>${LOGO}</h1><section><h2>Elige tu mazo</h2><div class="mazos">${mz.map(m=>`<button class="mazo-o" data-k="mazo" data-v="${m.id}"><div class="trio">${[2,0,1].map((i,k)=>`<img alt="" src="${foto(m.cartas[i][0])}" style="--d:${[-1,1,0][k]}">`).join('')}</div><strong>${m.nombre}</strong><span>${m.lema}</span></button>`).join('')}</div><p class="lema" aria-live="polite"></p></section>
 <section class="ajustes"><h2 id="tRival">Mazo del rival</h2><div class="seg" role="group" aria-labelledby="tRival">${[{id:'azar',nombre:'Al azar'},...mz].map(m=>`<button data-k="rival" data-v="${m.id}">${m.nombre}</button>`).join('')}</div></section><button class="jugar" id="bJugar">Comenzar duelo</button></div>`;
 const pinta=()=>{P.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',eleccion[b.dataset.k]===b.dataset.v));P.querySelector('.lema').textContent=mz.find(m=>m.id===eleccion.mazo)?.lema||''};P.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{eleccion[b.dataset.k]=b.dataset.v;pinta()});pinta();$('bJugar').onclick=()=>comenzar();P.querySelector('.volver').onclick=()=>parent!==window?parent.postMessage({konvokus:'portada'},'*'):location.href='index.html'}
function comenzar(sem){Sonido.escena('duelo');const yo=++partida;sem=typeof sem==='number'?sem:Math.floor(Math.random()*2**31);const mz=Mazos.MAZOS,a=RETO?.mio||mz.find(m=>m.id===(RETO?RETO.mazo:eleccion.mazo))||mz[0],b=RETO?RETO.cartas:mz.find(m=>m.id===eleccion.rival)||mz[Math.floor(Math.random()*mz.length)];
 E=Motor.crear([Mazos.lista(a,eleccion.rareza),Mazos.lista(b,eleccion.rareza)],sem,RETO?.guia?0:undefined,[RETO?RETO.heroe:eleccion.heroe]);
 if(RETO?.guia){for(let i=1;i<300&&E.j[0].mazo.slice(-4).filter(c=>defi(c).tipo==='monstruo'&&defi(c).costo<=4).length<2;i++)E=Motor.crear([Mazos.lista(a,eleccion.rareza),Mazos.lista(b,eleccion.rareza)],sem+i,0,[RETO.heroe]);E.j[1].hp=RETO.guia.hp;$('guiaD')?.remove();visto.clear()}piezas.clear();mesa.replaceChildren();diario=[];sinAvisos=false;escena?.d.remove();escena=null;campo.querySelectorAll('.escena,.vuela,.muestra').forEach(x=>x.remove());reparto=null;campo.classList.remove('repartiendo');vista={c:null,firma:''};pintaAuto();firmaP=firmaM='';firmaJ=['',''];const cara=m=>{const c=CARTAS.find(c=>c.nombre===m.cartas[0][0]);return {foto:c.img,foco:foco(c).slice(16)}};const propia=x=>/^\.\.\/imagenes\/(heroes|tablero|npc)\/[a-z-]+\.jpg$/.test(x||'')?{foto:x,foco:'50% 50%'}:{};perfiles=[{nick:RETO?.yo||'Jugador',...cara(a),...propia(RETO?.cara)},{nick:RETO?.rival||'Rival',...cara(b),...propia(RETO?.caraRival)}];armarPaneles();espero=resolver=sel=null;$('portada').hidden=$('ventana').hidden=$('peticion').hidden=true;document.body.classList.add('duelo');todo();
 return correrDuelo(yo)}
async function correrDuelo(yo){const gen=Motor.partida(E);origen.clear();rastrear();let r=gen.next();
 while(!r.done){if(yo!==partida)return;const v=r.value;let x;if(v.q&&escena&&v.j===0&&!auto)await cerrarEscena();
  if(!v.q)await pasa(v);
  else if(v.j===1){if(v.q==='accion')await espera(420);if(yo!==partida)return;x=Rival.contestar(E,v,{muestras:3})}
  else if(auto){todo();if(v.q==='accion')await espera(420);if(yo!==partida)return;x=auto?Rival.contestar(E,v,{muestras:3}):await preguntar(v)}
  else x=await preguntar(v);
  if(yo!==partida)return;rastrear();r=gen.next(x)}}
function escalar(){const e=Math.min(innerWidth/1344,innerHeight/756),x=(innerWidth/e-1344)/2,y=(innerHeight/e-756)/2,c=getComputedStyle($('muesca')),m=k=>(parseFloat(c[k])||0)/e;
 Object.assign(BORDE,{x,y,l:x-m('paddingLeft'),r:x-m('paddingRight'),t:y,b:y-m('paddingBottom')*.5,z:Math.max(1,Math.min(1.3,1+x/480))});for(const k in BORDE)campo.style.setProperty('--b'+k,BORDE[k]+(k==='z'?'':'px'));campo.style.setProperty('--bv',Math.min(BORDE.z,1.15));campo.style.transform=`scale(${e}) translate(-50%,-50%)`}
addEventListener('resize',escalar);escalar();if(RETO){$('bSalir').textContent='Rendirse';if(RETO.auto){auto=true;vel=60;const f=final;final=g=>{f(g);if(RETO.sigue&&++serie<3)return;Reloj.tras(()=>[...$('ventana').querySelectorAll('button')].find(b=>b.textContent==='Volver al mapa'||b.textContent===VOLVER).click(),200)}}comenzar();if(RETO.auto==='rendirse'){auto=false;const r=setInterval(()=>{if(espero?.q==='accion'&&$('ventana').hidden)$('bSalir').click();const b=[...$('ventana').querySelectorAll('button')].find(b=>b.textContent==='Rendirme');if(b){clearInterval(r);b.click()}},150)}}else portada();requestAnimationFrame(cuadro);
document.fonts.ready.then(()=>document.querySelectorAll('.carta:not(.dorso)').forEach(ajustar));
