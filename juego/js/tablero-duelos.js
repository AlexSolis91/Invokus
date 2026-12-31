/* Duelos reales del tablero: arma el mazo de cada rival y abre el juego (../juego) encima del mapa. */
const DUELOS=(()=>{
const C=n=>CARTAS.find(c=>c.nombre===n),costo=c=>+c.costo||3;
/* Dificultad de cada duelista (campo dif): 0 fácil, 1 moderado, 2 difícil, 3 muy difícil. Los jefes usan 4.
   Los mazos salen de toda la colección, así que las cartas nuevas entran solas.
   Deidades y exclusivas de jefe o del Mercader: las de 1 % solo las usa su jefe (las del Mercader, nadie); las de 4 y 5 % salen desde Moderado y las de 3 % desde Difícil, si comparten elemento o raza con la carta principal (los monstruos) o alguno de sus temas (Reliquias y Hechizos), una copia y 2 por mazo como máximo. */
const DIFICULTAD=['Fácil','Moderado','Difícil','Muy difícil'],JEFE=4;
const TEMAS=[/congela/i,/Quemadura/,/Veneno|Putrefacci|Tóxica/,/Sangrado|Vampirismo/,/Encadenado|Agotamiento|Confusión/,/Provocación|Armadura|Escudo Sagrado/,/Evasión|esquiva/,/crítico/,/Hechizo/,/Reliquia/,/Esqueleto|No Muerto/,/cementerio/,/recuperan? .*HP|Regeneración/,/descart/];
const texto=c=>c.efectos.join(' '),temas=c=>TEMAS.map(r=>r.test(texto(c)));
const GRUPOS=[...new Set(CARTAS.filter(c=>c.tipo==='monstruo').flatMap(c=>[c.elemento,c.raza]))],pide=c=>GRUPOS.filter(g=>new RegExp('(^|[^\\p{L}])'+g+'(?!\\p{L})','u').test(texto(c)));
/* Fuerza medida de cada carta (2026-12-25), de 2 = más fuerte a 6 = más débil. No depende de los porcentajes de los sobres. Una carta sin medir vale 0 */
const MEDIDA={2:['Calabrixa','Pacto de Sangre y Muerte','Erenmus','Roruk','Magmarius','Vaelorn','Vanargand','Kogarashi','Musgarok','Llamado del Averno','Mega Descarga','Mortagar','Hrimgar','Xenodactyl','Yagumaki el Castigo','Anubis'],3:['Ventharis','Hirkanor','Espíritu Yamikai','Cáliz de la Vida','Egidion','Arkael','Apocalipsis Solar','Grifaldor','Vórtice Profundo','Oráculo del Destino','Heliondra','Celotus','Mekatronidas','Dracodarkness','Solferis','Akravex','Megatormenta','Necromantis','Nagunko','Castor el Nórdico','Rapaxia','Bola de Fuego','Aldebrand'],4:['Dravoltar','Verdanix','Orbe de Viridia','Karonte','Magmaryx','Valkirius','Akagetsu','Arcana','Esmeryn','Ignisar','Chronaris','Lamento Encadenado','Drakzar','Selendur','Ossarkan','Aetherion','Hidrolanza','Astramor','Zodiarys','Vulkathar','Grand Pretorius','Voltaryon','Barakus','Fuerza Nebular','Ritual de las Mil Almas','Oceanus','Volcanus','Magnastorm','Lumenario','Frostward','Aliento de la Destrucción','Grimnox','Umbrakar'],5:['Petrauro','Falcedrax','Kobaltion','Nocthyra','Ignadón','Azurfang','Azekiel','Tectodón','Zafragor','Noctharion','Ferrumgar','Cinerath','Zahrakan','Hemorrath','Ascuara','Nautilus','Drakocias','Fulgoroth','Squegox','Cernaris','Monolithor','Malakrath','Tsunagor'],6:['Ursakar','Gamasil','Sylvaron','Morvenox','Zarzavor','Astraeon','Obsidrax','Sanguira','Radagorn']},fuerza=n=>{const p=Object.keys(MEDIDA).find(p=>MEDIDA[p].includes(n));return p?4-p:0};
/* Rareza de la copia i del mazo (0 es la carta principal) */
const RAREZA=[()=>0,i=>i<3||i%2?1:0,i=>i<3||i%2?2:1,i=>i<3||i%2?3:2];
/* Cómo se arma el mazo según la dificultad: peso de la fuerza de la carta, cuánto importa que combine, copias por carta, monstruos baratos y castigo a lo caro */
const ARMA={peso:[0,2,2,4,4],une:[.4,.6,.6,.6,.9],copias:[2,3,3,3,3],bajos:[8,10,10,10,8],caro:[0,.5,.5,.5,0]};
const hechos={};
/* Fuerza de una exclusiva según su %, en la misma escala que fuerza() */
const FUERZA_JEFE={1:2,3:1,4:0,5:-1};
/* Exclusivas que un duelista de ese nivel puede usar junto a s */
const suerte=c=>typeof COFRES==='undefined'?0:suerteDe(c.nombre),permitida=(c,s,nivel)=>{const x=suerte(c);return c.raza!=='Deidad'&&!(x&&guardada(c.nombre))&&(!x||x>1&&nivel>=(x===3?2:1)&&nivel<JEFE&&(c.tipo==='monstruo'?c.elemento===s.elemento||c.raza===s.raza:temas(c).some((x,i)=>x&&temas(s)[i])))};
/* Cartas principales de un jefe: sus monstruos muy buenos (1 %); si solo tiene una, la alterna con la de JEFE_PROPIO */
const principales=j=>{const D=COFRES[j]||{cartas:[]},m=[...(D.deidades||[]),...D.cartas.filter(x=>x[1]===1&&C(x[0]).tipo==='monstruo').map(x=>x[0])];return m.length>1?m:[...m,JEFE_PROPIO[j].mazo]};
const principal=j=>{const l=principales(j);return l[Math.floor(Math.random()*l.length)]},jefeDe=n=>exclusivaDe(n)||Object.keys(JEFE_PROPIO).find(j=>JEFE_PROPIO[j].mazo===n);
function mazo(n,nivel){const id=n+nivel;if(hechos[id])return hechos[id];
 const s=C(n),jefe=nivel===JEFE,total=jefe?26:20,mon=jefe?17:13,caras=jefe?7:4,[peso,une,copias,bajos,caro]=['peso','une','copias','bajos','caro'].map(k=>ARMA[k][nivel]),ts=temas(s);
 const junto=c=>{const t=temas(c);return ts.filter((x,i)=>x&&t[i]).length*une},azarFijo=c=>{let h=0;for(const x of n+c.nombre)h=(h*31+x.charCodeAt(0))>>>0;return h%100/40};
 const base=c=>(FERIA[c.nombre]?2.5:0)+junto(c)+azarFijo(c)+peso*(fuerza(c.nombre)||suerte(c)&&FUERZA_JEFE[suerte(c)]),libres=CARTAS.filter(c=>c!==s&&permitida(c,s,nivel)),una=c=>suerte(c)?L.filter(([x])=>x!==n&&suerte(C(x))).length<2?1:0:9;
 const orden=(l,v)=>l.map(c=>[v(c),c]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
 const L=[[n,costo(s)>=9?2:3]],suma=f=>L.reduce((a,[x,k])=>a+(f(C(x))?k:0),0),pon=(c,k)=>{if(!jefe)k=Math.min(k,una(c));if(k>0)L.push([c.nombre,k])};
 if(jefe)for(const [x] of COFRES[jefeDe(n)]?.cartas||[])if(x!==n)pon(C(x),1); // el jefe lleva una copia de sus demás exclusivas
 const ms=orden(libres.filter(c=>c.tipo==='monstruo'),c=>base(c)+(c.elemento===s.elemento?3:0)+(c.raza===s.raza?3:0)+(c.clase===s.clase?1:0)-caro*Math.max(0,costo(c)-3));
 for(const c of ms.filter(c=>costo(c)<=3)){if(suma(x=>costo(x)<=3)>=bajos-1)break;pon(c,Math.min(3,bajos-suma(x=>costo(x)<=3)))} // primeros turnos
 for(const c of ms){const falta=mon-suma(x=>x.tipo==='monstruo');if(falta<=0)break;if(L.some(x=>x[0]===c.nombre))continue;const k=Math.min(costo(c)>=7?1:copias,falta,jefe?9:una(c));if(costo(c)>=7&&suma(x=>costo(x)>=7)+k>caras)continue;pon(c,k)}
 // Reliquias y Hechizos: los que combinan con la carta principal y sirven a los monstruos que ya entraron
 const hay=g=>L.reduce((a,[x,k])=>a+(C(x).elemento===g||C(x).raza===g?k:0),0);
 for(const c of orden(libres.filter(c=>c.tipo!=='monstruo'),c=>{const p=pide(c);return base(c)+(p.length?Math.max(...p.map(hay))>=4?2:-4:0)})){const falta=total-suma(()=>1);if(falta<=0)break;if(costo(c)>=5&&suma(x=>x.tipo!=='monstruo'&&costo(x)>=5))continue;pon(c,Math.min(costo(c)>=5?1:2,falta))}
 if(jefe)return hechos[id]={nombre:n,rareza:null,cartas:L.map(([x,k],i)=>[x,k,i?2:3])};
 let i=0;return hechos[id]={nombre:n,rareza:null,cartas:L.flatMap(([x,k])=>Array.from({length:k},()=>[x,1,RAREZA[nivel](i++)]))}}
const nivelDe=(k,D)=>k==='jefe'?JEFE:D?.dif||0;
let marco=null,avisa=null,cada=null,actual=null,prueba=null;
/* Con cuenta: lo que el servidor necesita para repetir el duelo ganado y pagarlo. actual: {boleto, m: mazo, e: personaje, f: carta principal del rival}. Si no se ganó, el boleto se tira */
function cierraPrueba(d){const a=actual;prueba=null;if(!a?.boleto)return null;const b=a.boleto[0];a.boleto=null;if(d.gana!==0||!d.r){BOVEDA.usado(b);return null}return prueba={b,z:{m:a.m,e:a.e,f:a.f,v:REGLAS,r:d.r}}}
/* Duelo rápido: el menú de mazos en el mismo marco, para no cambiar de página y que el audio siga encendido */
let cierra=null;const abreMarco=(titulo,src)=>{marco=document.createElement('iframe');marco.id='duelo';marco.title=titulo;marco.allow='autoplay *; fullscreen *';marco.src=src;document.body.append(marco);marco.onload=()=>marco?.focus()};
function rapido(){BANDA.pausa();return new Promise(r=>{cierra=r;abreMarco('Duelo rápido','duelo.html#rapido')})}
addEventListener('message',e=>{if(marco&&e.source===marco.contentWindow){if(e.data?.konvokus==='completa')return COMPLETA.alterna();if(e.data?.konvokus==='portada'&&cierra){const r=cierra;marco.remove();marco=cierra=null;volumen();BANDA.sigue();return r()}}if(marco&&e.source===marco.contentWindow&&e.data?.konvokus==='boleto'){const a=actual,m=marco;BOVEDA.boleto().then(b=>{if(a!==actual||m!==marco){if(b)BOVEDA.usado(b[0]);return}a.boleto=b;m.contentWindow.postMessage({boleto:b||null},'*')});return}
 if(!marco||e.source!==marco.contentWindow||e.data?.konvokus!=='duelo')return;const pr=cierraPrueba(e.data);if(e.data.sigue)return cada?.(e.data.gana,pr);actual=null;const r=avisa,m=marco;marco=avisa=null;volumen();BANDA.sigue();m.classList.add('sale');setTimeout(()=>m.remove(),window.RAPIDO?0:350);r(e.data.gana)});
/* serie(g): si se da, hay revancha automática y se llama al terminar cada duelo; al volver al mapa la promesa da null.
   Devuelve 0 si ganas, 1 si pierdes o te rindes, -1 si empatan */
/* D: el duelista del mapa, si tiene nombre y cara propios; n es la carta principal de su mazo */
/* suelto: mazo elegido en el Duelo rápido de la portada; no da premios ni cambia la partida */
/* guia: duelo de práctica del tutorial, con los HP del rival */
async function duelo(n,k,serie,D,guia,suelto){await ONLINE.libera();const comprueba=!guia&&!suelto&&BOVEDA.activa(),bo=comprueba?await BOVEDA.boleto():null,mz=guia?null:MAZO.paraDuelo(suelto);prueba=null;actual=comprueba?{boleto:bo,m:mz.cartas.map(([n,,r])=>[n,r]),e:heroe(),f:n}:null;cada=serie;BANDA.pausa();if(window.RAPIDO&&!window.DUELO_AUTO){const g=guia||Math.random()<.6?0:1;serie?.(g);BANDA.sigue();return Promise.resolve(serie?null:g)}const v=nivelDe(k,D);
 return new Promise(r=>{avisa=r;abreMarco('Duelo contra '+(D?.n||n),'duelo.html#reto='+encodeURIComponent(JSON.stringify({guia,suelto:!!suelto,mio:guia?Mazos.primero(G.inicial):mz,comprueba,boleto:bo,yo:apodo(),cara:caraPerfil(),vmax:NUBE.vmax,heroe:heroe(),rival:D?.n||n,caraRival:D?.img?'../imagenes/npc/'+D.img:'',cartas:mazo(n,v),auto:window.DUELO_AUTO||false,sigue:serie?premioFijo(D).oro:0,exp:guia||suelto?null:{g:EXP[k]||EXP.duelo,t:G.exp,s:Array.from({length:nivel()+40},(_,i)=>sumaNivel(i+1))}})))})}
return {get prueba(){return prueba},principal,principales,ARMA,hechos,duelo,rapido,mazo,nivelDe,DIFICULTAD,abierto:()=>!!marco||ONLINE.jugando}})();
