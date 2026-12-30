/* Motor de Invoria: reglas del duelo y efectos de las cartas, sin nada de pantalla.
   Todo es un generador que entrega dos cosas:
     {ev:...}  algo que acaba de pasar (para animarlo)
     {q:...}   una decisión que debe responder un jugador
   Las cartas se buscan por id para poder copiar el estado y simular jugadas. */
(function(raiz){
'use strict';
const datos=typeof module!=='undefined'?require('./cartas.js'):{CARTAS,GENERADOS};
const PJ=typeof module!=='undefined'?require('./personajes.js'):raiz.PERSONAJES;
const DEF={};for(const c of [...datos.CARTAS,...datos.GENERADOS])DEF[c.nombre]=c;
const VENTAJA={Fuego:['Aire','Hielo'],Agua:['Fuego','Acero'],Tierra:['Fuego','Rayo'],Aire:['Rayo','Veneno'],Hielo:['Natura','Agua'],Natura:['Tierra','Aire'],Veneno:['Tierra','Natura'],Acero:['Hielo','Veneno'],Rayo:['Agua','Acero'],Luz:['Oscuridad'],Oscuridad:['Luz']};
/* Números cerrados: todo daño, curación, ATK y HP va de 10 en 10 (mínimo 10). V(a,b): a es el valor de la
   prueba de lógica (INVOKUS_BASE=1, con valores-base.json) y b el del juego. */
const BASE=typeof process!=='undefined'&&process.env&&process.env.INVOKUS_BASE==='1',V=(a,b)=>BASE?a:b;
if(BASE){const v=require('../../pruebas/valores-base.json');for(const n in v)if(DEF[n])DEF[n]={...DEF[n],atk:v[n][0],hp:v[n][1]}}
const HP=1000,MANA=10,MANA_PRIMERO=8/* mana de quien empieza en su primer turno */,MANA_TURNO=4,CARTAS_TURNO=2/* cartas que se pueden jugar de la mano en cada turno propio */,CONTROL=['Encadenado','Incitar','Congelación','Confusión','Posesión'];
const LIMITE=['Necromantis','Cáliz de la Vida','Espíritu Yamikai','Orbe de Viridia','Pacto de Sangre y Muerte','Bola de Fuego','Aliento de la Destrucción','Oráculo del Destino','Irrupción Cristalina','Cartomancia Astral','Brindis Ponzoñoso','Zarpazo Salvaje','Esfera del Vacío','Danza del Dragón','Contragolpe Ígneo','Brazo de Hierro','Lanza del Ocaso','Plaga Subterránea','Decreto de Guerra','Calavera Maldita','Loto Fulminante','Espiral Esmeralda','Red de Plasma','Filo Quebrantacielos','Dados de Jade','Cepo Infernal','Lluvia de Gracia','Orbe del Vendaval'];
const ORDEN=[2,1,3,0,4];
const red=x=>BASE?Math.floor(x+.5+1e-9):x>0?Math.max(10,Math.floor(x/10+.5+1e-9)*10):0;

/* ---------- Consultas ---------- */
function azar(E){E.sem=(E.sem+0x6D2B79F5)|0;let t=Math.imul(E.sem^E.sem>>>15,1|E.sem);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const uno=(E,l)=>l[Math.floor(azar(E)*l.length)];
function mezclar(E,l){for(let i=l.length-1;i>0;i--){const j=Math.floor(azar(E)*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}
const def=c=>DEF[c.n],esMon=c=>def(c).tipo==='monstruo',esRel=c=>def(c).tipo==='reliquia',esHec=c=>def(c).tipo==='hechizo';
const elem=c=>def(c).elemento;
const mons=(E,p)=>E.j[p].m.filter(Boolean);
const relis=(E,p)=>E.j[p].a.filter(a=>a&&a.f.port);
const equipadas=(E,M)=>!M.f?[]:E.j[M.f.de].a.filter(a=>a&&a.f.port===M.id);
const lleva=(E,M,n,r=0)=>equipadas(E,M).filter(a=>a.n===n&&a.r>=r);
/* Con Silencio, los efectos de un monstruo en el campo no existen; conserva lo que ya ganó */
const callado=M=>!!(M.f&&M.f.mald&&M.f.mald.Silencio),es=(M,n)=>M.n===n&&!callado(M);
const tiene=(E,p,n,r=0)=>mons(E,p).filter(m=>es(m,n)&&m.r>=r);
const hueco=l=>{const i=ORDEN.find(k=>!l[k]);return i==null?-1:i};
const libres=l=>l.filter(x=>!x).length;
function buscar(E,id){for(const j of E.j)for(const z of [j.m,j.a,j.mano,j.tumba,j.mazo])for(const c of z)if(c&&c.id===id)return c;return null}
const aguaMuerta=E=>Math.min(8,E.j.reduce((s,j)=>s+j.tumba.filter(c=>elem(c)==='Agua').length,0));
/* No Muerto por raza o por haberlo alzado Ossarkan */
const noMuerto=M=>def(M).raza==='No Muerto'||!!(M.f&&M.f.nomuerto);
/* Ossarkan Dorada: no puede ser atacado con otro No Muerto a su lado. Los ataques eligen siempre entre los atacables */
const intocable=(E,M)=>es(M,'Ossarkan')&&M.r>=2&&mons(E,M.f.de).some(m=>m.n!=='Ossarkan'&&noMuerto(m));
const atacable=(E,M)=>!M.f.auras.Sigilo&&!intocable(E,M);
/* Dracodarkness: Dragones y monstruos de Oscuridad */
const estirpe=c=>esMon(c)&&(elem(c)==='Oscuridad'||def(c).raza==='Dragón');
const deLuz=c=>esMon(c)&&(elem(c)==='Luz'||def(c).clase==='Paladín');
/* Cartas de jefe, lote 1 */
const venenosDe=m=>m.f.mald.Veneno?m.f.mald.Veneno.n:0;
const infecto=(E,M)=>venenosDe(M)>=3&&tiene(E,1-M.f.de,'Pestalgor',2).length>0; /* Pestalgor Dorada */
const cortaH=(E,q)=>tiene(E,q,'Runakhar',1).length?.5:1; /* Runakhar Rara: parte del daño de Hechizos que reciben los monstruos de q */
const malherido=(E,M)=>hp(E,M)<=hpMax(E,M)*.5;
/* Cartas de jefe, lote 2 */
/* Daño extra de Jotunvar, Serkator y Terragor contra ciertos enemigos; vale para sus ataques y sus Secretas */
const sana=(E,A,T)=>A.f.de===T.f.de?0:es(A,'Jotunvar')&&A.r>=1&&T.f.mald.Congelación||es(A,'Serkator')&&A.r>=2&&(T.f.mald.Agotamiento||T.f.mald.Encadenado)?.3:0;
const merma=M=>es(M,'Skolgarth')&&M.r>=1?20:0; /* Skolgarth Rara: menos daño por golpe */
const tiposMald=M=>Object.keys(M.f.mald).length;
/* Cartas del Mercader */
const tirador=M=>def(M).raza==='Dragón'||def(M).clase==='Cazador'; /* Skaldryx */
const enredado=(E,M)=>venenosDe(M)>0&&tiene(E,1-M.f.de,'Araknyss',1).length>0; /* Araknyss Rara */
const minoria=(E,M)=>mons(E,1-M.f.de).length>mons(E,M.f.de).length&&lleva(E,M,'Belikorn',3).length>0; /* Belikorn Secreta */
/* Zephyrak Dorada: 20 de ATK por esquiva o por enemigo que vuelve a la mano */
function* rafagas(E,q){for(const z of tiene(E,q,'Zephyrak',2))if(!z.f.letal&&(z.f.rafagas||0)<4){z.f.rafagas=(z.f.rafagas||0)+1;yield {ev:'contador',c:z.id,k:'Ráfagas'}}}
const poblado=E=>mons(E,0).length+mons(E,1).length;
/* Personaje del jugador (personajes.js). E.heroe[p] puede faltar: los rivales no tienen bono */
const pj=(E,p)=>E.heroe&&E.heroe[p]||null;
function afin(E,M){const h=pj(E,M.f.de),x=h&&h.de;if(!x)return false;const d=def(M);return !!(x.raza&&(x.raza.includes(d.raza)||x.raza.includes('No Muerto')&&noMuerto(M))||x.clase&&x.clase.includes(d.clase)||x.elemento&&x.elemento.includes(d.elemento)||x.reliquia&&equipadas(E,M).length)}
/* Daño extra de los ataques contra enemigos con Veneno o Sangrado */
const herida=(E,A,T)=>{const h=pj(E,A.f.de);return h&&h.herida&&A.f.de!==T.f.de&&(T.f.mald.Veneno||T.f.mald.Sangrado)?h.herida:0};
/* A qué cartas puede afectar ahora la habilidad del personaje */
function blancosPJ(E,p){const h=pj(E,p),j=E.j[p];if(!h)return [];switch(h.hab){
 case 'juramento':return mons(E,p).filter(m=>afin(E,m)&&!m.f.auras.Escudo);
 case 'memoria':return j.tumba.filter(esHec);
 case 'fragua':return j.mana<MANA?j.mano.filter(esRel):[];
 case 'filo':return mons(E,1-p).filter(m=>!m.f.auras.Protección&&(m.f.mald.Veneno?m.f.mald.Veneno.n:0)<5);
 case 'cosecha':return j.tumba.filter(c=>esMon(c)&&def(c).costo<=h.costo)}return []}
const pjListo=(E,p)=>!!pj(E,p)&&!pj(E,p).inicio&&!E.partida[p+':pj']&&blancosPJ(E,p).length>0;
function* habilidadPJ(E,p){const h=pj(E,p),j=E.j[p],l=blancosPJ(E,p),pide=(t,ia)=>elegir(E,p,h.n+': '+t,l,{ia});if(!l.length)return;E.partida[p+':pj']=1;let c;
 switch(h.hab){
 case 'juramento':[c]=yield* pide('elige quién gana Escudo Sagrado','cubrir');yield {ev:'personaje',j:p,k:h.hab,c:c.id};yield* aura(E,c,'Escudo',{n:h.escudos||1});break;
 case 'filo':[c]=yield* pide('elige qué enemigo recibe 2 Venenos','maldito');yield {ev:'personaje',j:p,k:h.hab,c:c.id};for(let i=0;i<2;i++)yield* maldecir(E,c,'Veneno');break;
 case 'fragua':[c]=yield* pide('elige qué Reliquia descartas','tirar');yield {ev:'personaje',j:p,k:h.hab};if(yield* descartar(E,p,c))yield* mana(E,p,2);break;
 default:[c]=yield* pide(h.hab==='memoria'?'elige qué Hechizo recuperas':'elige qué monstruo recuperas','tomar');yield {ev:'personaje',j:p,k:h.hab};sacar(j.tumba,c);j.mano.push(c);yield {ev:'recuperar',j:p,c:c.id}}}
/* Ciclo natural: al repartir la mano, regresa una carta, baraja y roba otra */
function* cicloPJ(E,p){const h=pj(E,p),j=E.j[p];if(!h||h.hab!=='ciclo')return;E.partida[p+':pj']=1;const [c]=yield* elegir(E,p,h.n+': puedes regresar una carta al mazo y robar otra',j.mano,{min:0,ia:'ciclo'});if(!c)return;
 yield {ev:'personaje',j:p,k:h.hab};sacar(j.mano,c);j.mazo.push(c);yield {ev:'alMazo',j:p,c:c.id};mezclar(E,j.mazo);const n=j.mazo.pop();j.mano.push(n);yield {ev:'robar',j:p,c:n.id}}
/* ATK fijo que dan algunas Reliquias; se suma por cada copia */
const FILO={Magmaryx:V(15,20),Voltaryon:10,Umbrakar:20,Hemorrath:V(15,20),Solferis:20,Drakzar:V(15,20),Heliondra:V(15,20),Azurfang:10,Glacivorn:20,Garrakesh:20,Requiax:20,Corsarion:20,Regalux:20,Quebramar:20,Sangralyr:10,Kristalyon:10,Desideris:10,Basilyth:10,Atenkar:10,Nemoralis:10,Skaldryx:20,Vendavia:10,Belikorn:20,Behemor:20,Zarcelion:10,Nevaskar:10};
/* Rey Galandur lleva la Furia como Pasiva desde que se activa su Común: no se disipa, pero Silencio la apaga */
const furioso=M=>!!M.f.auras.Furia||!!M.f.rey&&es(M,'Rey Galandur');
/* Dark Castus Común: ATK que reparte a los demás monstruos de Oscuridad y Magos; de varias copias cuenta la más fuerte */
function poderCastus(E,M){if(M.n==='Dark Castus'||elem(M)!=='Oscuridad'&&def(M).clase!=='Mago')return 0;const l=tiene(E,M.f.de,'Dark Castus');return l.length?red(Math.max(...l.map(c=>atk(E,c)))*.5):0}
function atk(E,M){const f=M.f,ene=mons(E,1-f.de).length;let pct=0,fijo=afin(E,M)?pj(E,f.de).atk||0:0;
 if(furioso(M))pct+=.5;
 if(f.mald.Quebranto)pct-=.5;else if(f.mald.Agotamiento)pct-=.3;
 if(es(M,'Kogarashi')&&M.r>=1)pct+=.1*ene;
 if(es(M,'Ignadón')&&M.r>=1)pct+=.1*mons(E,1-f.de).filter(m=>m.f.mald.Quemadura).length;
 if(es(M,'Barakus')&&M.r>=1)pct+=.05*(mons(E,0).concat(mons(E,1)).filter(m=>elem(m)==='Tierra').length);
 if(M.n==='Karonte')pct+=.05*f.esq;
 if(es(M,'Aldebrand')&&M.r>=2)pct+=.15*Math.min(5,[...mons(E,f.de),...E.j[f.de].tumba].filter(c=>c!==M&&deLuz(c)).length);
 if(noMuerto(M)&&tiene(E,f.de,'Ossarkan',2).some(o=>o!==M))pct+=.5;
 pct+=.08*(f.estrellas||0);
 if(f.savia&&f.savia.exp>=E.num)pct+=f.savia.n;
 if(f.brote&&f.brote.num===E.num)fijo+=f.brote.n;
 if(f.rito&&f.rito.num===E.num)fijo+=f.rito.n;
 if(f.tinieblas)fijo+=f.tinieblas.n;
 fijo+=10*(f.paginas||0)+poderCastus(E,M)+(tiene(E,f.de,'Aquilor',1).some(a=>a!==M)?20:0)+(es(M,'Aurokron')&&M.r>=2?20*Math.min(3,relis(E,f.de).length):0)+(es(M,'Robotus')&&M.r>=1?30*equipadas(E,M).length:0);
 fijo+=20*(f.rabia||0)+20*(f.soles||0)+10*(f.craneos||0);
 if(es(M,'Magnethar')&&M.r>=1)fijo+=20*Math.min(3,relis(E,1-f.de).length);
 if(def(M).raza==='Humano'&&tiene(E,f.de,'Vorhalt',1).some(o=>o!==M))fijo+=10;
 if(es(M,'Fenrath'))fijo+=10*Math.min(6,monstruosMuertos(E).length);
 if(es(M,'Osgorath')&&M.r>=1)fijo+=20*mons(E,1-f.de).filter(m=>m.f.mald.Quemadura).length;
 if(es(M,'Bjornak')&&M.r>=1&&malherido(E,M))fijo+=30;
 fijo+=10*(f.motor||0)+20*(f.rafagas||0);
 if(es(M,'Zarkhul')&&M.r>=1)fijo+=10*Math.min(5,E.j[f.de].mana);
 if(es(M,'Grizzak')&&M.r>=2)fijo+=10*Math.min(4,mons(E,f.de).filter(m=>m!==M).length);
 if((def(M).raza==='Humano'||elem(M)==='Luz')&&tiene(E,f.de,'Leondar',1).some(o=>o!==M))fijo+=20;
 if(f.cosecha&&f.cosecha.num===E.num)fijo+=f.cosecha.n;
 fijo+=V(6,10)*(f.cadenas||0)+10*(f.coraza||0)+V(15,20)*(f.almas||0)+V(15,20)*(f.viento||0)+V(12,10)*(f.cargas||0)+V(15,20)*(f.hoces||0);
 if(es(M,'Mortagar')&&M.r>=1)pct+=.15*Math.min(4,mons(E,f.de).filter(m=>m!==M&&noMuerto(m)).length);
 if(es(M,'Hirkanor')&&M.r>=1)fijo+=10*relis(E,f.de).length;
 if(es(M,'Meltus')&&M.r>=2)fijo+=10*Math.min(8,E.j[f.de].tumba.filter(esMon).length);
 if(es(M,'Oceanus')&&M.r>=1)fijo+=10*aguaMuerta(E);
 fijo+=((10+V(5,10)*ene)*lleva(E,M,'Magnastorm').length+10*lleva(E,M,'Squegox').length+30*lleva(E,M,'Malakrath').length+10*lleva(E,M,'Verdanix').length);
 if(es(M,'Castor el Nórdico'))fijo+=10*poblado(E);
 pct+=.2*ene*lleva(E,M,'Valkirius').length;
 for(const a of equipadas(E,M))fijo+=20*(a.f.ventisca||0)+10*(a.f.fragmentos||0)+10*(a.f.brasas||0)+(a.n==='Corsarion'&&elem(M)==='Agua'||a.n==='Skaldryx'&&tirador(M)||a.n==='Behemor'&&(def(M).raza==='Demonio'||elem(M)==='Fuego')?10:0)+(a.n==='Zarcelion'&&(def(M).clase==='Mago'||elem(M)==='Natura')?20:0)+(a.f.ofrenda||0);
 fijo+=20*(f.orgullo||0)+10*(f.presion||0);if(es(M,'Lithorok')&&M.r>=1)fijo+=10*Math.min(5,reliquiasMuertas(E).length);
 if(f.orden&&f.orden.num===E.num)fijo+=f.orden.n; /* Regalux Dorada, Danza del Dragón y Brazo de Hierro: solo este turno */
 fijo+=f.hierro||0; /* Brazo de Hierro: mientras siga en el campo */
 if(es(M,'Tauroskar')&&M.r>=1)fijo+=20*Math.min(3,mons(E,1-f.de).filter(m=>m.f.mald.Congelación).length);
 if(f.juicio&&f.juicio.num===E.num)fijo+=f.juicio.n; /* Corvenath Secreta: solo su próximo ataque */
 for(const a of equipadas(E,M))fijo+=a.n==='Drakzar'&&def(M).raza==='Dragón'?V(35,40):FILO[a.n]||0;
 if(lleva(E,M,'Hemorrath',2).length)fijo+=Math.min(50,V(5,10)*monstruosMuertos(E).length);
 for(const h of lleva(E,M,'Hidrolanza'))pct+=.1*(h.f.marea||0);
 fijo+=V(15,20)*lleva(E,M,'Dravoltar').length+30*lleva(E,M,'Ignisar').length+10*(mons(E,f.de).length-1)*lleva(E,M,'Nocthyra').length;
 for(const z of lleva(E,M,'Aetherion'))fijo+=V(8,10)*(z.f.gotas||0);
 for(const z of lleva(E,M,'Esmeryn',1))fijo+=z.f.brote||0;
 {const v=lleva(E,M,'Vulkathar').length;if(v){const m=hpMax(E,M);fijo+=v*(20+Math.min(40,10*Math.floor((m-hp(E,M))/m*5+1e-9)))}}
 for(const z of lleva(E,M,'Zafragor'))fijo+=(10+V(5,10)*z.f.cristales);
 if(f.mald.Veneno&&tiene(E,1-f.de,'Ofidrax',2).length)return Math.max(0,red(f.atkB*(1+pct)+fijo)-10*f.mald.Veneno.n);
 return red(f.atkB*(1+pct)+fijo)}
function hpMax(E,M){const f=M.f;let h=(afin(E,M)?pj(E,f.de).hp||0:0)+f.hpB+f.hpX+V(15,20)*(f.cadenas||0)+30*(f.almas||0);if(es(M,'Hirkanor')&&M.r>=1)h+=20*relis(E,f.de).length;if(es(M,'Robotus')&&M.r>=1)h+=40*equipadas(E,M).length;if(M.n==='Karonte')h+=f.hpB*.05*f.esq;if(M.n==='Oceanus'&&M.r>=1)h+=V(25,30)*aguaMuerta(E);if(f.auras.Vitalidad)h+=f.auras.Vitalidad.hp;if(f.tinieblas)h+=f.tinieblas.n;h+=40*(lleva(E,M,'Esmeryn').length+lleva(E,M,'Garrakesh').length)+20*lleva(E,M,'Belikorn').length+50*lleva(E,M,'Pavorak').length+60*lleva(E,M,'Jaderon').length+40*lleva(E,M,'Nevaskar').length;return red(h)}
const hp=(E,M)=>{const m=hpMax(E,M);if(!M.f.letal&&M.f.dano>=m)return V(1,10);return Math.max(0,m-M.f.dano)};
/* T: a quién ataca, si se sabe */
function critico(E,M,T){let c=5+20*lleva(E,M,'Fuerza Nebular').length;if(es(M,'Arcana')&&M.r>=1)c+=15*equipadas(E,M).length;if(es(M,'Ventharis')&&M.r>=1)c+=30;if(M.f.auras.Frenesí)c+=50;if(es(M,'Skarvyn')&&M.r>=2&&mons(E,1-M.f.de).some(m=>m.f.mald.Encadenado))c+=50;if(lleva(E,M,'Voltaryon').length)c+=15;if(es(M,'Halkyron')&&M.r>=1)c+=T&&T.f&&T.f.mald.Quemadura?50:20;for(const z of lleva(E,M,'Kristalyon'))c+=10+10*(z.f.fragmentos||0);return Math.min(100,c)}
const seguro=(E,M)=>M.f.critTurno===E.num;
/* Suma de aumentos y reducciones: nunca se multiplican entre sí */
function recibe(E,T){let s=0;if(T.f.mald.Debilidad)s+=.5;if(T.f.mald.Congelación)s+=.2;if(lleva(E,T,'Frostward').length)s-=.25;if(es(T,'Tectodón')&&T.r>=1)s-=.2;if(lleva(E,T,'Astramor',1).length)s-=.2;if(portadores(E,T.f.de,'Astramor',3).some(m=>m!==T))s-=.15;if(T.f.temple===E.num)s-=.25;if(es(T,'Musgarok')&&T.r>=2&&T.f.auras.Provocación)s-=.25;if(yunque(E,T))s-=.25;if(es(T,'Pladyades')&&T.r>=1&&T.f.dano<=0)s-=.3;if(es(T,'Rey Galandur')&&T.r>=2)s-=.1*Math.min(3,equipadas(E,T).length);if(es(T,'Kolossar')&&T.r>=1)s-=.1*Math.min(3,mons(E,T.f.de).filter(m=>elem(m)==='Acero').length);if(es(T,'Thanakar')&&T.r>=2)s-=.1*Math.min(4,mons(E,T.f.de).filter(m=>m!==T&&noMuerto(m)).length);if(noMuerto(T)&&tiene(E,T.f.de,'Gravemor',2).some(m=>m!==T))s-=.2;if(es(T,'Kaldrion')&&T.r>=1&&(T.f.presion||0)>=3)s-=.2;if(T.f.piedra>=E.num)s-=.3;if(es(T,'Rakauro')&&T.r>=1&&hp(E,T)>=hpMax(E,T)*.5)s-=.2;if(es(T,'Quelodron')&&T.r>=1)s-=.1*Math.min(4,mons(E,1-T.f.de).length);if(lleva(E,T,'Nevaskar',1).length)s-=.1;return s}
/* Ferrumgar Secreta: los monstruos con Reliquias de su dueño pegan más y resisten más */
const yunque=(E,M)=>equipadas(E,M).length>0&&tiene(E,M.f.de,'Ferrumgar',3).length>0;
/* Vaelorn: la marca vive en los dos, así se pierde si cualquiera deja el campo */
const marcaDe=(V,T)=>V.f.presa===T.id&&(T.f.marcas||'').includes('|'+V.id+'|'),marcadores=(E,T,r=0)=>tiene(E,1-T.f.de,'Vaelorn',r).filter(v=>marcaDe(v,T));
/* Ra Dorada: mientras dure, no le afectan los efectos de las cartas rivales */
const aSalvo=(E,M)=>!!M.f&&M.f.sol>=E.num,ajeno=(E,M)=>aSalvo(E,M)&&E.turno!==M.f.de;
function factor(E,A,T,crit,contra){return bruto(E,A,T,crit,contra)*(A.f.cenit===E.num?2:1)}
function bruto(E,A,T,crit,contra){let s=1;if(crit)s+=es(A,'Akagetsu')&&A.r>=1?1.5:1;if(A.f.auras.Luz)s+=.1;if(yunque(E,A))s+=.25;if(!contra&&es(A,'Grifaldor')&&A.r>=2&&!usado(E,A.id+':picada'))s+=.4;if(!contra&&A.f.embiste===E.num)s+=.5;if(infecto(E,A))s-=.3;if(!contra&&enredado(E,A))s-=.2;if(!contra&&lleva(E,A,'Belikorn',1).length&&!usado(E,A.id+':cornada'))s+=.3;if(es(A,'Rakauro')&&A.r>=1&&hp(E,A)<hpMax(E,A)*.5)s+=.3;if(!T)return Math.max(0,s);
 const a=elem(A),b=elem(T);
 if(VENTAJA[a].includes(b)){if(!T.f.auras.Luz)s+=.5}
 else if(VENTAJA[b].includes(a)&&!A.f.auras.Luz)s-=.5;
 if(A.f.de!==T.f.de&&es(A,'Kogarashi')&&A.r>=2&&CONTROL.some(k=>T.f.mald[k]))s+=.5;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Doryan')&&A.r>=1&&T.f.mald.Posesión)s+=.2;
 if(!contra&&A.f.de===T.f.de&&poseido(E,A)&&tiene(E,1-A.f.de,'Doryan',2).length)s+=.5; /* Teatro de sombras */
 if(es(A,'Erenmus')&&A.r>=3&&(def(T).raza==='Enano'||['Nigromante','Mago'].includes(def(T).clase)))s+=1;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Morvenox')&&A.r>=2&&T.f.mald.Veneno)s+=.15*T.f.mald.Veneno.n;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Akravex')&&A.r>=1&&(T.f.mald.Veneno?T.f.mald.Veneno.n:0)+(T.f.auras.Protección?0:1)>=2)s+=.25; /* cuenta el Veneno que pone su propio ataque */
 if(!contra&&A.f.de!==T.f.de&&es(A,'Vanargand')&&A.r>=2&&T.f.mald.Congelación)s+=.5;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Grand Pretorius')&&A.r>=2&&T.f.mald.Quebranto)s+=.5;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Vesperak')&&A.r>=2&&T.f.mald.Sangrado)s+=.5;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Carnathor')&&T.f.mald.Sangrado)s+=.2;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Noctharion')&&A.r>=1&&T.f.mald.Sangrado)s+=.2;
 if(!contra&&A.f.de!==T.f.de&&T.f.mald.Putrefacción&&lleva(E,A,'Malakrath',1).length)s+=.2;
 if(!contra&&A.f.de!==T.f.de&&T.f.mald.Quemadura&&lleva(E,A,'Magmaryx',1).length)s+=.25;
 if(!contra&&A.f.de!==T.f.de&&T.f.dano<=0&&lleva(E,A,'Heliondra',3).length)s+=.5;
 if(!contra&&A.f.de!==T.f.de&&A.f.runas===E.num)s+=.25; /* Valkirius Secreta */
 if(!contra&&A.f.de!==T.f.de&&lleva(E,A,'Vulkathar',1).length&&hp(E,T)>hp(E,A))s+=.4;
 if(!contra&&A.f.de!==T.f.de&&A.f.igneo===E.num&&T.f.mald.Quemadura)s+=.5; /* Contragolpe Ígneo Dorada */
 if(contra&&A.f.espejo===E.num)s+=.5; /* Zodiarys Secreta */
 if(A.f.de!==T.f.de&&marcadores(E,T).length)s+=.2;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Mortagar')&&A.r>=2&&T.f.mald.Quemadura)s+=.3;
 if(!contra&&A.f.de!==T.f.de&&es(A,'Rapaxia')&&hp(E,T)<hpMax(E,T)*.5)s+=.3;
 if(es(T,'Terragor')&&T.r>=2&&!usado(E,T.id+':mole'))s-=.5;
 if(!contra&&A.f.de!==T.f.de)s+=reliquiaria(E,A,T);
 if(!contra)s+=sana(E,A,T);if(!contra&&A.f.de!==T.f.de&&es(A,'Terragor')&&A.r>=1&&equipadas(E,T).length)s+=.3;
 if(!contra&&es(T,'Coralion')&&T.r>=1)s-=.2;
 if(!contra&&A.f.de!==T.f.de){if(es(A,'Gorvath')&&A.r>=1&&hp(E,T)>hp(E,A))s+=.3;if(A.f.caza===E.num&&T.f.mald.Sangrado)s+=.5;if(es(A,'Azgareth')&&A.r>=2&&Object.keys(T.f.mald).length)s+=.3;if(es(A,'Leviatrón')&&A.r>=1&&malherido(E,T))s+=.4;if(es(A,'Corvenath')&&A.r>=1&&hp(E,T)/hpMax(E,T)<hp(E,A)/hpMax(E,A))s+=.3}
 return Math.max(0,s+recibe(E,T))}
/* Reliquias de jefe: daño extra de los ataques del portador */
const profano=T=>elem(T)==='Oscuridad'||def(T).raza==='Demonio'||noMuerto(T);
function reliquiaria(E,A,T){const m=T.f.mald,con=(n,r=0)=>lleva(E,A,n,r).length>0;return (m.Congelación&&con('Glacivorn')?.3:0)+(m.Sangrado&&con('Garrakesh',2)?.2:0)+(m.Veneno&&con('Basilyth',1)?.1*m.Veneno.n:0)+(profano(T)&&con('Regalux')?.3:0)+(equipadas(E,T).length&&con('Quebramar',1)?.2:0)}
const relacion=(a,b)=>VENTAJA[a].includes(b)?1:VENTAJA[b].includes(a)?-1:0;
/* Último turno global que cubren n turnos del dueño, contando el actual si es suyo */
const finTurnos=(E,de,n)=>(E.turno===de?E.num:E.num+1)+2*(n-1);
/* Lo mismo en turnos del rival del dueño: para lo que solo importa al recibir ataques */
const finRival=(E,de,n)=>finTurnos(E,1-de,n);
function usar(E,k,max=1){const n=E.usos[k]||0;if(n>=max)return false;E.usos[k]=n+1;return true}
const usado=(E,k,max=1)=>(E.usos[k]||0)>=max;

/* ---------- Decisiones ---------- */
/* suma: costo total que deben alcanzar las cartas elegidas; si falta, se completa con las más caras.
   orden: importa el orden, así que pregunta aunque haya que elegirlas todas */
function* elegir(E,p,motivo,cartas,{min=1,max=1,ia='tomar',suma=0,orden=false}={}){
 max=Math.min(max,cartas.length);min=Math.min(min,max);if(!max)return [];
 if(min===cartas.length&&!(orden&&min>1))return cartas.slice();
 const r=yield {q:'elegir',j:p,motivo,ops:cartas.map(c=>c.id),min,max,ia,suma};
 const ok=[...new Set(r||[])].map(id=>cartas.find(c=>c.id===id)).filter(Boolean).slice(0,max);
 for(const c of cartas)if(ok.length<min&&!ok.includes(c))ok.push(c);
 return ok}
function* siNo(E,p,texto,c,ia=true){return !!(yield {q:'si',j:p,texto,c:c&&c.id,ia})}

/* ---------- Jugador: mana, HP, cartas ---------- */
function* mana(E,p,n){const j=E.j[p],a=j.mana;j.mana=Math.max(0,Math.min(MANA,j.mana+n));if(j.mana!==a)yield {ev:'mana',j:p,n:j.mana-a}}
/* Con 0 HP el jugador cae, salvo que Ignisar Secreta lo salve. Devuelve la Reliquia que lo salvó */
function caer(E,p){const j=E.j[p];if(j.hp>0||j.caido)return null;const k=p+':ignisar',z=!E.partida[k]&&relis(E,p).find(a=>a.n==='Ignisar'&&a.r>=3);if(!z){j.hp=0;j.caido=true;return null}E.partida[k]=1;j.hp=100;return z}
function* salvado(E,p,z){if(!z)return;yield {ev:'precioFinal',c:z.id,j:p};if(z.f)yield* destruirR(E,z)}
/* HP que su dueño pierde por Ignisar; desde Rara también quema a los enemigos */
function* arderAnillo(E,p,z,n){const r=z.r,m=z.f.port,j=E.j[p];j.hp-=Math.min(j.hp,n);const s=caer(E,p);yield {ev:'pagoHP',j:p,n};yield* salvado(E,p,s);const l=mons(E,1-p);if(r>=1&&l.length){yield {ev:'salto',c:m,a:l.map(t=>t.id),lava:true};yield* rafaga(E,l,V(25,30))}}
function* gota(E,p,menos){for(const m of mons(E,p))for(const z of lleva(E,m,'Aetherion'))if(z!==menos&&(z.f.gotas||0)<5){z.f.gotas=(z.f.gotas||0)+1;yield {ev:'contador',c:z.id,k:'Gotas'}}}
function* danarJ(E,p,n,o={}){const j=E.j[p];n=red(n);if(n<=0)return 0;const real=Math.min(j.hp,n);j.hp-=real;const z=caer(E,p);yield {ev:'danoJ',j:p,n,crit:!!o.crit,tipo:o.tipo||'ataque'};yield* salvado(E,p,z);return real}
function* curarJ(E,p,n){const j=E.j[p];if(j.caido)return;const a=j.hp;j.hp=Math.min(HP,j.hp+red(n));if(j.hp>a){yield {ev:'curaJ',j:p,n:j.hp-a};yield* savia(E,p)}}
function* savia(E,p){for(const r of tiene(E,p,'Radagorn',1))yield* mana(E,p,1)}
const sacar=(l,c)=>{const i=l.indexOf(c);if(i>=0)l.splice(i,1);return i>=0};
function* robar(E,p,n,auto){const j=E.j[p],l=[];
 for(let i=0;i<n;i++){
  if(!j.mazo.length){j.caido=true;yield {ev:'sinMazo',j:p};break}
  const c=j.mazo.pop();j.mano.push(c);l.push(c);yield {ev:'robar',j:p,c:c.id};
  if(auto){if(auto(c)&&libres(j.m)&&j.mano.includes(c)){sacar(j.mano,c);yield* invocar(E,c,p)}else if(auto.propio)continue}
  if(c.n==='Dracodarkness'&&c.r>=3&&j.mano.includes(c)&&!(auto&&auto(c))&&j.mazo.some(estirpe)){yield* herencia(E,p,c);continue}
  if(E.turno!==p||!j.mano.includes(c)||(auto&&auto(c)))continue;
  if(c.n==='Yagumaki el Castigo'&&c.r>=2&&libres(j.m)){
   if(yield* siNo(E,p,'¿Revelar a Yagumaki e invocarlo sin pagar mana?',c)){sacar(j.mano,c);yield* invocar(E,c,p)}}
  else if(c.n==='Megatormenta'&&c.r>=3&&j.mana>=2&&mons(E,1-p).length){
   if(yield* siNo(E,p,'¿Revelar Megatormenta, pagar 2 de mana y destruir un monstruo rival?',c)){
    yield* mana(E,p,-2);sacar(j.mano,c);j.tumba.push(c);yield {ev:'revelar',j:p,c:c.id};
    const [t]=yield* elegir(E,p,'Megatormenta: elige el monstruo que será destruido',mons(E,1-p),{ia:'danar'});if(t)yield* destruir(E,t,{})}}
 }
 return l}
/* Dracodarkness Secreta: se descarta al robarlo y trae un Dragón u Oscuridad */
function* herencia(E,p,c){const j=E.j[p];if(!(yield* siNo(E,p,'Dracodarkness: ¿descartarlo para agregar a tu mano un Dragón o un monstruo de Oscuridad de tu mazo?',c,j.mazo.some(x=>estirpe(x)&&def(x).costo<=6)&&libres(j.m)>0)))return;
 yield* descartar(E,p,c);const [t]=yield* elegir(E,p,'Dracodarkness: elige qué monstruo agregar a tu mano. Si cuesta 6 o menos, puedes invocarlo sin pagar mana.',ordenado(j.mazo.filter(estirpe)),{ia:'estirpe'});if(!t)return;
 sacar(j.mazo,t);j.mano.push(t);mezclar(E,j.mazo);yield {ev:'recuperar',j:p,c:t.id};
 if(def(t).costo<=6&&libres(j.m)&&(yield* siNo(E,p,'Dracodarkness: ¿invocar a '+t.n+' sin pagar mana?',t))&&libres(j.m)&&sacar(j.mano,t))yield* invocar(E,t,p)}
function* descartar(E,p,c){const j=E.j[p];if(!sacar(j.mano,c))return false;j.tumba.push(c);yield {ev:'descartar',j:p,c:c.id};
 if(esMon(c))yield* enviado(E,p);
 if(c.n==='Fuerza Nebular'&&c.r>=1&&j.tumba.includes(c)&&mons(E,p).length&&libres(j.a)){
  const t=yield* elegir(E,p,'Fuerza Nebular: puedes equiparla sin pagar mana',mons(E,p),{min:0,ia:'aliado'});
  if(t[0]){sacar(j.tumba,c);yield* equipar(E,c,p,t[0]);yield* robar(E,p,1)}}
 return true}
function* descartarN(E,p,n,motivo){const l=yield* elegir(E,p,motivo,E.j[p].mano,{min:n,max:n,ia:'tirar'});for(const c of l)yield* descartar(E,p,c);return l.length}
function aTumba(E,c){c.f=null;if(!c.gen)E.j[c.dueno].tumba.push(c)}
const sacarTumba=(E,c)=>E.j.some(j=>sacar(j.tumba,c));
/* Gamasil Común: un monstruo va del campo o la mano al cementerio */
function* enviado(E,p){for(const g of tiene(E,p,'Gamasil')){if(!g.f)continue;const t=uno(E,mons(E,p));if(!t)return;yield {ev:'efecto',c:g.id};
 yield* aura(E,t,'Furia',{exp:E.num+1});yield* aura(E,t,'Contraataque',{exp:E.num+1})}}

/* Vanargand: rompe una Cadena, y Secreta con las 5 rotas */
const libre=M=>es(M,'Vanargand')&&M.r>=3&&(M.f.cadenas||0)>=5;
function* cadena(E,M){const f=M.f;if((f.cadenas||0)>=5)return;f.cadenas=(f.cadenas||0)+1;if(f.mald.Putrefacción)f.dano+=V(15,20);yield {ev:'cadena',c:M.id,libre:libre(M)}}
/* ---------- Auras y Maldiciones ---------- */
const DEFENSIVAS=['Fuego','Espinas','Tóxica','Armadura','Vitalidad','Evasión'],DE_ATAQUE=['Asistencia','Vampirismo'];
/* Armadura y Vitalidad usan pct; Armadura se calcula con el HP máximo de quien la aplica (por) */
function* aura(E,M,k,{exp=null,n=null,pct=0,por=null}={}){if(!M||!M.f)return false;const f=M.f;
 if(exp==null&&DEFENSIVAS.includes(k))exp=finRival(E,f.de,2);if(exp==null&&DE_ATAQUE.includes(k))exp=finTurnos(E,f.de,2);
 if(k==='Armadura')n=red(hpMax(E,por&&por.f?por:M)*pct);
 if(k==='Sigilo'&&f.sinSigilo>=E.num)return false;
 const nueva=!f.auras[k],v=f.auras[k]||{};if(exp!=null)v.exp=Math.max(v.exp||0,exp);if(n!=null)v.n=Math.max(v.n||0,n);if(k==='Vitalidad')v.hp=Math.max(v.hp||0,red(f.hpB*pct));f.auras[k]=v;
 yield {ev:'aura',c:M.id,k,nueva};
 if(nueva&&es(M,'Kobaltion')&&M.r>=1&&E.j[f.de].mazo.length&&usar(E,M.id+':aura',2)){
  const p=f.de,[c]=yield* elegir(E,p,'Kobaltion: envía una carta de tu mazo al cementerio',ordenado(E.j[p].mazo),{ia:'moler'});
  if(c){sacar(E.j[p].mazo,c);E.j[p].tumba.push(c);yield {ev:'moler',j:p,c:c.id}}}
 return true}
/* Al terminar Vitalidad solo se pierde el HP que pase del máximo normal */
function quitarAura(M,k){const f=M.f,v=f.auras[k];if(k==='Vitalidad')f.dano=Math.max(0,f.dano-v.hp);delete f.auras[k]}
const ordenado=l=>l.slice().sort((a,b)=>a.n<b.n?-1:a.n>b.n?1:b.r-a.r);
function* maldecir(E,M,k,o={}){if(!M||!M.f)return false;const f=M.f;
 if(aSalvo(E,M)||f.auras.Protección||f.inm[k]>=E.num||(es(M,'Tsunagor')||libre(M)||es(M,'Terragor')&&M.r>=2||minoria(E,M))&&CONTROL.includes(k)||es(M,'Azgareth')&&M.r>=2||(k==='Congelación'||k==='Debilidad')&&lleva(E,M,'Nevaskar',1).length){yield {ev:'inmune',c:M.id,k};return false}
 /* Jaderon Dorada: la primera de cada turno se queda en el jade */
 if(!f.letal&&lleva(E,M,'Jaderon',2).length&&usar(E,M.id+':sello')){yield {ev:'inmune',c:M.id,k};yield* aura(E,M,'Armadura',{pct:.3,exp:finRival(E,f.de,1)});return false}
 /* Nacarion Rara: la primera de cada turno la recibe un enemigo suyo */
 if(es(M,'Nacarion')&&M.r>=1&&!f.letal&&mons(E,1-f.de).length&&usar(E,M.id+':nacar')){const t=uno(E,mons(E,1-f.de));yield {ev:'salto',c:M.id,a:[t.id],agua:true,nacar:true};yield* maldecir(E,t,k,k==='Incitar'?{...o,por:M.id}:o);return false}
 let nueva=!f.mald[k];const v=f.mald[k]||{};
 if(k==='Encadenado')v.exp=Math.max(v.exp||0,finTurnos(E,f.de,o.turnos||1));
 else if(k==='Congelación'||k==='Debilidad')v.exp=Math.max(v.exp||0,finTurnos(E,f.de,o.turnos));
 else if(k==='Quemadura')v.n=Math.max(v.n||0,o.turnos);
 else if(k==='Veneno'){nueva=(v.n||0)<5;v.n=Math.min(5,(v.n||0)+1)}
 else if(k==='Confusión'||k==='Agotamiento'||k==='Quebranto'||k==='Putrefacción')v.exp=Math.max(v.exp||0,finTurnos(E,f.de,o.turnos||2));
 else if(k==='Silencio')v.exp=Math.max(v.exp||0,finTurnos(E,f.de,o.turnos||1));
 else if(k==='Sangrado')v.exp=Math.max(v.exp||0,finRival(E,f.de,o.turnos||2));
 else if(k==='Posesión')v.exp=v.exp||proximoTurno(E,f.de);
 else if(k==='Incitar'){v.en={...v.en};v.exp=E.turno===f.de?E.num+2:E.num+1;v.en[v.exp]=o.por}
 f.mald[k]=v;yield {ev:'maldicion',c:M.id,k,nueva};
 if(!nueva)return true;
 if(es(M,'Kobaltion')&&M.r>=1&&usar(E,M.id+':mald',2))yield* mana(E,f.de,1);
 if(k==='Sangrado'&&portadores(E,1-f.de,'Nemoralis',2).length&&!usado(E,(1-f.de)+':savial',2)){const [h]=heridos(E,1-f.de);if(h){usar(E,(1-f.de)+':savial',2);yield* curarM(E,h,40)}}
 if(k==='Congelación')for(const b of mons(E,1-f.de))if(b.f&&lleva(E,b,'Frostward',2).length&&b.f.dano>0&&usar(E,b.id+':frio',2))yield* curarM(E,b,hpMax(E,b)*.15);
 return true}
function* limpiar(E,M,k){delete M.f.mald[k];yield {ev:'limpiar',c:M.id,k}}
function quitarControl(E,M,k,hasta){delete M.f.mald[k];M.f.inm[k]=hasta}
const proximoTurno=(E,de)=>E.turno===de?E.num+2:E.num+1;
function* venenoJ(E,p){const j=E.j[p];if(j.veneno<5){j.veneno++;yield {ev:'venenoJ',j:p}}}

/* ---------- Monstruos en el campo ---------- */
const portadores=(E,p,n,r=0)=>mons(E,p).filter(m=>lleva(E,m,n,r).length);
/* Monstruos de p que pueden recuperar HP, primero el de menor porcentaje */
const heridos=(E,p)=>mons(E,p).filter(m=>m.f.dano>0&&!m.f.letal&&!seco(E,m)).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)||hp(E,a)-hp(E,b));
/* Magmarius Rara: con él en el campo, sus enemigos con Quemadura no recuperan HP */
const seco=(E,M)=>!!M.f.mald.Putrefacción||infecto(E,M)||!!M.f.mald.Quemadura&&tiene(E,1-M.f.de,'Magmarius',1).length>0||!!M.f.mald.Sangrado&&portadores(E,1-M.f.de,'Garrakesh',2).length>0;
/* ya: la curación ya lleva el aumento de Kaprion Dorada */
function* curarM(E,M,n,ya){if(!M.f||seco(E,M))return;const f=M.f,brota=!f.letal&&tiene(E,f.de,'Sylvaron',2).length>0,desborda=!f.letal&&es(M,'Pladyades')&&M.r>=2;if(f.dano<=0&&!brota&&!desborda)return;n=red(ya?n:n*(1+(tiene(E,f.de,'Kaprion',2).length?.5:0)+(tiene(E,f.de,'Nahirion',2).length?.5:0)));let algo=false;
 if(f.dano>0){f.dano=Math.min(f.dano,hpMax(E,M));const a=f.dano;f.dano=Math.max(0,a-n);n-=a-f.dano;algo=true;yield {ev:'cura',c:M.id,n:a-f.dano};
  if(a>f.dano)for(const z of lleva(E,M,'Esmeryn',1))if((z.f.brote||0)<40){z.f.brote=(z.f.brote||0)+V(5,10);yield {ev:'contador',c:z.id,k:'Brote'}}
  if(a>f.dano&&tiene(E,f.de,'Kaprion').length)E['jauria'+f.de]=[...E['jauria'+f.de]||[],{c:M.id,n:a-f.dano}]; /* Kaprion Común */
  if(a>f.dano&&tiene(E,f.de,'Sanguira',2).length)E['nube'+f.de]=(E['nube'+f.de]||0)+1; /* salen al terminar la acción */
  if(a>f.dano&&E.turno===f.de&&portadores(E,f.de,'Verdanix',2).length&&usar(E,f.de+':verdor',2))yield* mana(E,f.de,1)}
 /* Sylvaron Dorada: lo que sobra de la curación sube el HP máximo, hasta 50 % del HP base */
 const g=brota&&M.f===f?Math.min(n,red(f.hpB*.5)-(f.bosque||0)):0;if(g>0){f.bosque=(f.bosque||0)+g;f.hpX+=g;algo=true;yield {ev:'crece',c:M.id,n:g}}
 /* Pladyades Dorada: lo que sobra pasa al aliado herido con menos HP, o al jugador */
 if(desborda&&M.f===f&&n-Math.max(0,g)>0){const s=n-Math.max(0,g),[o]=mons(E,f.de).filter(m=>m!==M&&m.f.dano>0&&!m.f.letal&&!seco(E,m)).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)||hp(E,a)-hp(E,b));if(o||E.j[f.de].hp<HP){yield {ev:'desborda',c:M.id,a:o?o.id:null,j:f.de};if(o)yield* curarM(E,o,s,true);else yield* curarJ(E,f.de,s)}}
 if(algo&&M.f)yield* savia(E,M.f.de)}
function colocar(E,c,p,o={}){const j=E.j[p],i=o.pos!=null&&!j.m[o.pos]?o.pos:hueco(j.m);if(i<0)return false;const d=def(c),h=o.mitad?.5:1;
 c.f={de:p,pos:i,atkB:red(d.atk*h*(o.medio?.5:1))+(o.mas?o.mas[0]:0),hpB:red(d.hp*h)+(o.mas?o.mas[1]:0),hpX:0,dano:0,letal:false,auras:{},mald:{},inm:{},ataques:0,extra:0,esq:0,huesos:0,mitad:!!o.mitad,pagado:!!o.pagado,sinSigilo:0};
 j.m[i]=c;return true}
/* Anubis Común: cada monstruo que llega a cualquier campo le da mana a su dueño */
function* almas(E,c){const n=def(c).costo>=5?2:1;for(const q of [0,1]){const [a]=tiene(E,q,'Anubis').filter(m=>m!==c);if(a&&E.j[q].mana<MANA){yield {ev:'efecto',c:a.id};yield* mana(E,q,n)}}}
function* invocar(E,c,p,o={}){if(!colocar(E,c,p,o))return false;if(o.pct){const m=hpMax(E,c);c.f.dano=m-red(m*o.pct)}E.invocados[p]++;const primera=E.invocados[p]===1;
 yield {ev:'invocar',c:c.id,j:p};yield* almas(E,c);
 if(c.n==='Esqueleto')for(const k of tiene(E,p,'Karonte',1))if(k.f.esq<20)k.f.esq++;
 if(def(c).costo<=4)for(const r of tiene(E,1-p,'Radagorn',2))if((r.f.semillas||0)<5){r.f.semillas=(r.f.semillas||0)+1;yield {ev:'semilla',c:r.id}}
 if(elem(c)==='Aire'&&E.turno===p)for(const r of tiene(E,p,'Rapaxia',2))if(r!==c&&usar(E,r.id+':bandada')){r.f.extra++;yield {ev:'efecto',c:r.id}}
 yield* alInvocar(E,c,p);
 if(def(c).raza==='Dragón')for(const v of tiene(E,p,'Volcanus',3))if(v!==c&&c.f){yield {ev:'efecto',c:v.id};yield* aura(E,c,'Furia',{exp:finTurnos(E,p,1)});yield* aura(E,c,'Sigilo');break}
 const v=tiene(E,1-p,'Ventharis',2)[0];
 if(primera&&v&&c.f){yield {ev:'salto',c:v.id,a:[c.id],flecha:true};yield* rafaga(E,[c],atk(E,v))}
 {const z=tiene(E,1-p,'Velisath',1)[0];if(z&&c.f&&!c.f.letal){yield {ev:'efecto',c:z.id};yield* maldecir(E,c,'Veneno')}}
 const k=tiene(E,1-p,'Kogarashi',3)[0];
 if(primera&&k&&azar(E)<.5&&mons(E,p).length){yield {ev:'efecto',c:k.id};yield* maldecir(E,uno(E,mons(E,p)),'Encadenado')}
 return true}
/* Daño de efecto a varios monstruos a la vez; n puede ser una función. Las destrucciones se resuelven al final */
function* rafaga(E,l,n){for(const m of l)if(m.f)yield* danarM(E,m,(typeof n==='function'?n(m):n)*Math.max(0,1+recibe(E,m)),{tipo:'efecto'});for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
/* Daño de efecto a un solo monstruo; devuelve true si lo destruye */
function* fulmina(E,t,n){if(!t.f)return false;yield* danarM(E,t,n*Math.max(0,1+recibe(E,t)),{tipo:'efecto'});return moribundo(E,t)?yield* destruir(E,t,{}):false}
/* Igual, sumando el daño extra propio del que golpea */
function* tunde(E,A,t,n){if(!t.f)return false;yield* danarM(E,t,n*Math.max(0,1+recibe(E,t)+sana(E,A,t)),{tipo:'efecto'});return moribundo(E,t)?yield* destruir(E,t,{}):false}
/* Daño de efecto a varios y una Maldición a los que siguen en pie */
function* azota(E,l,n,k,o={}){const f=l.map(m=>m.f);yield* rafaga(E,l,n);for(const [i,m] of l.entries())if(m.f&&m.f===f[i])for(let v=o.veces||1;v>0;v--)yield* maldecir(E,m,k,o)}
/* HP que un monstruo paga por su propio efecto */
function* costar(E,M,n){M.f.dano+=n;yield {ev:'dano',c:M.id,n,tipo:'costo',rel:0}}
/* Aquilor: agrega a la mano 1 carta del mazo sin que el rival la vea */
function* aquilor(E,p,l,q,rebaja){const j=E.j[p],[t]=yield* elegir(E,p,'Aquilor: elige qué '+(rebaja?'monstruo ':'carta ')+q,l,{ia:'jugar'});if(t&&sacar(j.mazo,t)){j.mano.push(t);if(rebaja)t.rebaja=E.num;yield {ev:'recuperar',j:p,c:t.id,oculta:true}}mezclar(E,j.mazo)}
/* Faelkor: flechas que dañan y debilitan a los que siguen en pie */
function* roble(E,c,l){const f=l.map(m=>m.f),n=atk(E,c);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),flecha:true};yield* rafaga(E,l,n);for(const [i,m] of l.entries())if(m.f&&m.f===f[i])yield* maldecir(E,m,'Debilidad',{turnos:2})}
function* incitar(E,v,p){for(const t of mezclar(E,mons(E,1-p)).slice(0,2))yield* maldecir(E,t,'Incitar',{por:v.id})}
function* alInvocar(E,c,p){const j=E.j[p],q=1-p;
 switch(c.n){
 case 'Seth':{const l=mons(E,q);if(!l.length)break;yield {ev:'caos',c:c.id,a:l.map(t=>t.id)};for(const t of l)yield* maldecir(E,t,'Confusión',{turnos:2});break}
 case 'Ra':{if(c.r>=2){c.f.cenit=E.num;c.f.sol=finTurnos(E,p,E.turno===p?2:1);yield {ev:'eclipse',c:c.id,a:[]}}
  if(c.r<3||E.partida[p+':eclipse'])break;const l=[...relis(E,q),...mons(E,q)];if(!l.length)break;E.partida[p+':eclipse']=1;let n=0;yield {ev:'eclipse',c:c.id,a:l.map(x=>x.id)};
  for(const x of l)if(x.f&&(yield* (esRel(x)?destruirR(E,x):destruir(E,x,{}))))n++;if(n)yield* danarJ(E,q,Math.min(300,50*n),{tipo:'efecto'});break}
 case OSIRIS:{const l=yield* elegir(E,p,'Inmortal Osiris: devuelve hasta 2 monstruos rivales a la mano. Si devuelves solo 1, regresas 2 cartas de tu cementerio a tu mazo y robas 1.',mons(E,q),{min:0,max:2,ia:'danar'});
  for(const t of l)if(t.f)yield* aMano(E,t);if(l.length!==1)break;
  const n=Math.min(2,j.tumba.length),v=n?yield* elegir(E,p,'Inmortal Osiris: elige '+(n>1?'2 cartas':'1 carta')+' de tu cementerio para regresar a tu mazo',j.tumba,{min:n,max:n,ia:'tomar'}):[];
  for(const x of v){sacar(j.tumba,x);j.mazo.push(x);yield {ev:'alMazo',j:p,c:x.id}}mezclar(E,j.mazo);if(!j.mazo.length)break;
  const [r]=yield* robar(E,p,1);if(r&&esMon(r)&&j.mano.includes(r)&&libres(j.m)&&(yield* siNo(E,p,'Inmortal Osiris: ¿invocar a '+r.n+' sin pagar mana?',r))&&libres(j.m)&&sacar(j.mano,r))yield* invocar(E,r,p);break}
 case 'Kogarashi':{let n=0;for(const t of mons(E,q))if(azar(E)<.25&&(yield* maldecir(E,t,'Encadenado')))n++;if(n)yield* mana(E,p,n);break}
 case 'Volcanus':yield* incitar(E,c,p);break;
 case 'Coralion':for(const k of ['Provocación','Contraataque'])yield* aura(E,c,k,{exp:finRival(E,p,1)});break;
 case 'Gorvath':{const [t]=yield* elegir(E,p,'Gorvath: elige a quién aplicar Debilidad',mons(E,q),{ia:'maldito'});if(t)yield* maldecir(E,t,'Debilidad',{turnos:1});break}
 case 'Espinarok':{const [t]=mons(E,q).sort((a,b)=>hp(E,a)-hp(E,b));if(!t)break;yield {ev:'salto',c:c.id,a:[t.id],agua:true};if((yield* fulmina(E,t,atk(E,c)))&&j.mazo.length)yield* robar(E,p,1);break}
 case 'Krionthar':{const l=mons(E,q);if(!l.length)break;yield {ev:'escarcha',j:q,a:l.map(m=>m.id)};for(const t of l)yield* maldecir(E,t,'Congelación',{turnos:1});break}
 case 'Runakhar':yield* aura(E,c,'Provocación',{exp:finRival(E,p,1)});yield* aura(E,c,'Escudo',{n:2,exp:finRival(E,p,1)});break;
 case 'Magnethar':{const l=relis(E,q);if(l.length){const [t]=yield* elegir(E,p,'Magnethar: elige qué Reliquia rival destruir',l,{ia:'danar'});if(t){yield {ev:'efecto',c:c.id};yield* destruirR(E,t)}}else if(mons(E,q).length)yield* maldecir(E,uno(E,mons(E,q)),'Encadenado',{turnos:1});break}
 case 'Kolossar':{const l=mons(E,q).sort((a,b)=>hp(E,b)-hp(E,a)).slice(0,2);if(l.length){yield {ev:'temblor',c:c.id};yield* rafaga(E,l,80)}break}
 case 'Pestalgor':for(const t of mezclar(E,mons(E,q)).slice(0,2))for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');break;
 case 'Skarvyn':c.f.asalto=E.num;break;
 case 'Vorhalt':{const l=mons(E,p).filter(m=>m!==c&&(def(m).raza==='Humano'||elem(m)==='Acero')),[t]=l.length?yield* elegir(E,p,'Vorhalt: elige quién gana Aura de Furia este turno',l,{ia:'aliado'}):[c];if(t)yield* aura(E,t,'Furia',{exp:E.num});break}
 case 'Osgorath':for(const t of mons(E,q))yield* maldecir(E,t,'Quemadura',{turnos:2});yield* danarJ(E,q,50,{tipo:'efecto'});break;
 case 'Pyraxes':{const [t]=yield* elegir(E,p,'Pyraxes: elige a quién causar 80 de daño, o 160 si tiene Quemadura',mons(E,q),{ia:'aliento'});if(t){yield {ev:'salto',c:c.id,a:[t.id],lava:true};yield* rafaga(E,[t],t.f.mald.Quemadura?160:80)}break}
 case 'Brasgorn':yield* aura(E,c,'Furia',{exp:E.num});break;
 case 'Azgareth':for(const m of mons(E,p))if(m===c||def(m).raza==='Demonio')yield* aura(E,m,'Vampirismo');break;
 case 'Thanakar':yield* esqueleto(E,p);break;
 case 'Mogrulth':for(const t of mons(E,q))for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');yield* venenoJ(E,q);break;
 case 'Yvandor':for(const m of mons(E,p))yield* aura(E,m,'Regeneración',{n:2});if(c.r>=1){const [t]=yield* elegir(E,p,'Yvandor: elige qué monstruo de Natura de costo 4 o menos agregar a tu mano',ordenado(j.mazo.filter(x=>esMon(x)&&elem(x)==='Natura'&&def(x).costo<=4)),{ia:'jugar'});if(t&&sacar(j.mazo,t)){j.mano.push(t);mezclar(E,j.mazo);yield {ev:'recuperar',j:p,c:t.id}}}break;
 case 'Bjornak':yield* aura(E,c,'Furia',{exp:finTurnos(E,p,2)});yield* costar(E,c,red(hpMax(E,c)*.2));break;
 case 'Kazrel':yield* aura(E,c,'Evasión');break;
 case 'Cindralok':for(const t of yield* elegir(E,p,'Cindralok: elige hasta 2 enemigos que recibirán Quemadura',mons(E,q),{min:0,max:2,ia:'danar'}))yield* maldecir(E,t,'Quemadura',{turnos:2});break;
 case 'Krokthul':yield* aura(E,c,'Espinas');break;
 case 'Ferrokhar':yield* aura(E,c,'Armadura',{pct:.3,exp:finRival(E,p,1)});break;
 case 'Cervandor':for(const t of yield* elegir(E,p,'Cervandor: elige hasta 2 enemigos que recibirán Confusión',mons(E,q),{min:0,max:2,ia:'danar'}))yield* maldecir(E,t,'Confusión',{turnos:1});break;
 case 'Zarkhul':{const n=Math.min(3,mons(E,q).length);if(n)yield* mana(E,p,n);break}
 case 'Gravemor':yield* aura(E,c,'Provocación',{exp:finRival(E,p,1)});break;
 case 'Jotunvar':{const [t]=yield* elegir(E,p,'Jotunvar: elige a quién aplicar Congelación',mons(E,q),{ia:'maldito'});if(t)yield* maldecir(E,t,'Congelación',{turnos:1});break}
 case 'Karvoth':{const [t]=yield* elegir(E,p,'Karvoth: elige a quién aplicar Quebranto',mons(E,q),{ia:'maldito'});if(t)yield* maldecir(E,t,'Quebranto',{turnos:2});break}
 case 'Grizzak':if(mons(E,q).length>mons(E,p).length&&j.mazo.length)yield* robar(E,p,1);break;
 case 'Terragor':{const l=mons(E,q);if(l.length){yield {ev:'temblor',c:c.id};yield* azota(E,l,60,'Quebranto',{turnos:1})}break}
 case 'Leondar':for(const m of mons(E,p))yield* aura(E,m,'Escudo',{n:2,exp:finRival(E,p,1)});break;
 case 'Nemeroth':for(const t of yield* elegir(E,p,'Nemeroth: elige hasta 2 enemigos que recibirán Debilidad',mons(E,q),{min:0,max:2,ia:'danar'}))yield* maldecir(E,t,'Debilidad',{turnos:1});break;
 case 'Thalgorak':{const [t]=yield* elegir(E,p,'Thalgorak: elige a quién causar 70 de daño. Los demás recibirán 30.',mons(E,q),{ia:'dano70'});if(!t)break;const l=mons(E,q);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),agua:true,marea:true};yield* rafaga(E,l,m=>m===t?70:30);break}
 case 'Kaldrion':yield* presion(E,c);break;
 case 'Lithorok':{const [t]=yield* elegir(E,p,'Lithorok: puedes enviar 1 Reliquia de tu mano al cementerio para que gane 20 de ATK y 60 de HP máximo',j.mano.filter(esRel),{min:0,ia:'tirar'});if(!t||!(yield* descartar(E,p,t))||!c.f)break;c.f.hierro=(c.f.hierro||0)+20;c.f.hpX+=60;yield {ev:'crece',c:c.id,n:60};break}
 case 'Krisorax':yield* proyectiles(E,p,c.id,4,50,{pua:true});break;
 case 'Nacarion':{const n=Math.min(j.mazo.length,mons(E,p).some(m=>m!==c&&elem(m)==='Agua')?2:1);if(n)yield* robar(E,p,n);break}
 case 'Araknyss':{const [t]=yield* elegir(E,p,'Araknyss: elige quién recibe 2 Venenos',mons(E,q),{ia:'maldito'});if(t)for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');break}
 case 'Thordrim':{const [t]=yield* elegir(E,p,'Thordrim: elige a quién causar 100 de daño y aplicar Encadenado',mons(E,q),{ia:'dano100'});if(t){yield {ev:'salto',c:c.id,a:[t.id],martillo:true};yield* azota(E,[t],100,'Encadenado',{turnos:1})}break}
 case 'Eldoran':{const [t]=yield* elegir(E,p,'Eldoran: elige a quién causar 80 de daño',mons(E,q),{ia:'dano80'});if(t){yield {ev:'salto',c:c.id,a:[t.id]};yield* rafaga(E,[t],80)}break}
 case 'Kaelion':{const [t]=yield* elegir(E,p,'Kaelion: elige qué enemigo de costo 3 o menos vuelve a la mano',mons(E,q).filter(m=>def(m).costo<=3),{ia:'danar'});if(t){yield {ev:'vortice',j:q,a:[t.id]};yield* aMano(E,t)}break}
 case 'Nahirion':for(const m of mons(E,p))yield* curarM(E,m,40);break;
 case 'Raigorn':yield* aura(E,c,'Frenesí',{exp:E.num});break;
 case 'Altharion':yield* aura(E,c,'Luz');break;
 case 'Zephyrak':{const [t]=yield* elegir(E,p,'Zephyrak: elige qué enemigo de costo 6 o menos vuelve a la mano',barribles(E,q),{ia:'danar'});if(t){yield {ev:'vortice',j:q,a:[t.id]};yield* aMano(E,t)}break}
 case 'Velisath':{const [t]=yield* elegir(E,p,'Velisath: elige a quién aplicar 1 Veneno y Encadenado',mons(E,q),{ia:'maldito'});if(t){yield* maldecir(E,t,'Veneno');yield* maldecir(E,t,'Encadenado',{turnos:1})}break}
 case 'Skolgarth':{const [t]=yield* elegir(E,p,'Skolgarth: elige quién recibe 2 Venenos',mons(E,q),{ia:'maldito'});if(t)for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');break}
 case 'Serkator':{const [t]=yield* elegir(E,p,'Serkator: elige a quién aplicar Agotamiento',mons(E,q),{ia:'agotar'});if(t)yield* maldecir(E,t,'Agotamiento',{turnos:2});break}
 case 'Kaprion':for(const m of mons(E,p))yield* aura(E,m,'Regeneración',{n:2});break;
 case 'Dark Castus':yield* aura(E,c,'Furia',{exp:finTurnos(E,p,2)});yield* aura(E,c,'Evasión');if(c.r>=1){const [t]=yield* elegir(E,p,'Dark Castus: elige qué Hechizo de costo 3 o menos agregar a tu mano',ordenado(j.mazo.filter(x=>esHec(x)&&def(x).costo<=3)),{ia:'tomar'});if(t){sacar(j.mazo,t);j.mano.push(t);mezclar(E,j.mazo);yield {ev:'recuperar',j:p,c:t.id}}}break;
 case 'Faelkor':if(c.r>=1){const [t]=yield* elegir(E,p,'Faelkor: elige a quién disparar '+atk(E,c)+' de daño',mons(E,q),{ia:'agotar'});if(t)yield* roble(E,c,[t])}break;
 case 'Meltus':if(c.r>=1){const [t]=yield* elegir(E,p,'Meltus: elige qué monstruo de tu mazo envías a tu cementerio',ordenado(j.mazo.filter(esMon)),{ia:'sepultar'});if(t){sacar(j.mazo,t);j.tumba.push(t);mezclar(E,j.mazo);yield {ev:'moler',j:p,c:t.id}}}break;
 case 'Rey Galandur':yield* coleras(E);if(c.r>=1&&c.f)yield* aura(E,c,'Provocación',{exp:finRival(E,p,1)});break;
 case 'Castor el Nórdico':if(c.r>=2)for(const m of mons(E,p))if(m!==c)yield* aura(E,m,'Furia',{exp:E.num});break;
 case 'Musgarok':{const l=mons(E,p),o=l.filter(m=>m!==c);yield* aura(E,(o.length?o:l).sort((a,b)=>hp(E,a)-hp(E,b))[0],'Armadura',{pct:.3,por:c});break}
 case 'Yagumaki el Castigo':{const l=mons(E,p).filter(m=>Object.keys(m.f.mald).length);
  if(l.length||j.veneno){let t=null;
   if(j.veneno&&(!l.length||(yield* siNo(E,p,'Yagumaki: ¿limpiar tu propio Veneno en lugar de la Maldición de un monstruo?',c,j.veneno>=3)))){j.veneno=0;yield {ev:'limpiarJ',j:p};break}
   [t]=yield* elegir(E,p,'Yagumaki: elige a quién limpiar una Maldición',l,{ia:'aliado'});yield* limpiarUna(E,t,p)}
  else{const [t]=yield* elegir(E,p,'Yagumaki: elige a quién curar 10 % de su HP',mons(E,p),{ia:'herido'});if(t)yield* curarM(E,t,hpMax(E,t)*.1)}break}
 case 'Azekiel':{const l=j.tumba.filter(x=>esMon(x)&&x.n!=='Azekiel'&&(!c.f.mitad||def(x).costo<=4));if(l.length&&libres(j.m)){const [t]=yield* elegir(E,p,'Azekiel: elige qué monstruo revivir',l,{ia:'revivir'});if(t)yield* reviveAzekiel(E,c,t,p)}break}
 case 'Karonte':for(let i=0;i<2;i++)yield* esqueleto(E,p);break;
 case 'Erenmus':if(c.r>=1&&j.mano.length>=2&&j.mazo.length>=2&&(yield* siNo(E,p,'Erenmus: ¿descartar 2 cartas para robar 2? Al ser destruido descartarás 1 más.',c,false))){yield* descartarN(E,p,2,'Erenmus: descarta 2 cartas');if(c.f)c.f.deuda=true;yield* robar(E,p,2)}break;
 case 'Celotus':if(c.r>=1)yield* mana(E,p,mons(E,p).filter(m=>elem(m)==='Agua').length);break;
 case 'Tsunagor':if(c.r>=3&&c.f.pagado){const l=mons(E,q);if(!l.length)break;yield {ev:'efecto',c:c.id};for(const m of l)if(m.f&&(def(m).costo||0)<=4)yield* aMano(E,m);
  const r=l.filter(m=>m.f);for(const m of r)yield* danarM(E,m,100*Math.max(0,1+recibe(E,m)),{tipo:'efecto'});for(const m of r)if(moribundo(E,m))yield* destruir(E,m,{})}break;
 case 'Arkael':if(c.r>=1){const l=mons(E,q);for(const m of l)yield* danarM(E,m,50*(1+recibe(E,m)),{tipo:'efecto'});for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{});for(const m of mons(E,p))yield* limpiarUna(E,m,p)}break;
 case 'Xenodactyl':yield* mana(E,p,2);break;
 case 'Cinerath':{const l=j.mazo.slice(-3).reverse();for(const x of l)yield {ev:'revelar',j:p,c:x.id,mazo:true};
  const [t]=yield* elegir(E,p,'Cinerath: elige qué Hechizo agregar a tu mano',l.filter(esHec),{ia:'tomar'});if(t&&sacar(j.mazo,t)){j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}mezclar(E,j.mazo);break}
 case 'Grand Pretorius':yield* aura(E,c,'Armadura',{pct:.4});break;
 case 'Cernaris':for(const m of mons(E,p))yield* aura(E,m,'Espinas');break;
 case 'Aeronyx':case 'Corvenath':{const n=c.n==='Aeronyx'||monstruosMuertos({j:[j]}).length>=3?100:50,[t]=yield* elegir(E,p,c.n+': elige a quién causar '+n+' de daño',mons(E,q),{ia:'dano'+n});if(t){yield {ev:'salto',c:c.id,a:[t.id],garra:true,zarpazo:true};yield* rafaga(E,[t],n)}break}
 case 'Drosarion':{const [t]=yield* elegir(E,p,'Drosarion: elige a qué enemigo de costo 5 o menos aplicar Encadenado',baratos(E,q),{ia:'danar'});if(t)yield* maldecir(E,t,'Encadenado',{turnos:1});break}
 case 'Gorumbak':for(const k of ['Provocación','Tóxica'])yield* aura(E,c,k,{exp:finRival(E,p,1)});break;
 case 'Rakauro':{const n=Math.min(60,20*mons(E,p).filter(m=>m!==c&&elem(m)==='Natura').length);if(n){animo(E,c,n);yield {ev:'efecto',c:c.id}}break}
 case 'Carmesius':{const l=j.tumba.filter(x=>esMon(x)&&def(x).costo<=3);if(!l.length||!libres(j.m))break;const [t]=yield* elegir(E,p,'Carmesius: elige qué monstruo de costo 3 o menos revive con 50 % de su HP',l,{ia:'revivir'});if(t)yield* revivir(E,t,p,.5);break}
 case 'Calderyx':{const [t]=mons(E,q).sort((a,b)=>atk(E,b)-atk(E,a));if(t)yield* maldecir(E,t,'Quemadura',{turnos:2});if(c.f)yield* aura(E,c,'Fuego');break}
 case 'Halkyron':yield* proyectiles(E,p,c.id,3,40,{misil:true});break;
 case 'Quelodron':for(const k of ['Provocación','Espinas'])yield* aura(E,c,k,{exp:finRival(E,p,1)});break;
 case 'Tauroskar':{const [t]=mons(E,q).sort((a,b)=>atk(E,b)-atk(E,a));if(t)yield* maldecir(E,t,'Congelación',{turnos:1});break}
 case 'Leviatrón':{const l=mons(E,q);if(l.length){yield {ev:'salto',c:c.id,a:l.map(m=>m.id),abismo:true};yield* rafaga(E,l,60)}break}
 case 'Petrauro':yield* aura(E,c,'Provocación',{exp:finRival(E,p,2)});break;
 case 'Ascuara':{const [t]=yield* elegir(E,p,'Ascuara: elige a quién aplicar Quemadura',mons(E,q),{ia:'quemar'});if(t)yield* maldecir(E,t,'Quemadura',{turnos:2});break}
 case 'Ignadón':for(const t of mons(E,q))yield* maldecir(E,t,'Quemadura',{turnos:2});break;
 case 'Ofidrax':for(const t of mons(E,q))yield* maldecir(E,t,'Veneno');break;
 case 'Morvenox':for(const t of mons(E,q))for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');break;
 case 'Zahrakan':yield* aura(E,c,'Evasión');break;
 case 'Grifaldor':for(const m of mons(E,p).filter(m=>elem(m)==='Aire'))yield* aura(E,m,'Evasión');break;
 case 'Aquilor':yield* aquilor(E,p,j.mazo.slice(-3).reverse(),'agregar a tu mano');break;
 case 'Bastior':{const o=mons(E,p).filter(m=>m!==c),[t]=o.length?yield* elegir(E,p,'Bastior: elige quién gana Aura de Escudo Sagrado',o,{ia:'cubrir'}):[c];if(t)yield* aura(E,t,'Escudo',{n:2});break}
 case 'Vesperak':if(c.r>=1&&mons(E,q).length)yield* maldecir(E,uno(E,mons(E,q)),'Confusión',{turnos:1});break;
 case 'Voltusk':if(c.r>=1)yield* aura(E,c,'Provocación',{exp:finRival(E,p,1)});break;
 case 'Ursakar':for(const k of ['Provocación','Gélida'])yield* aura(E,c,k,{exp:finRival(E,p,1)});break;
 case 'Vaelorn':yield* marcar(E,c,p);break;
 case 'Sanguira':for(const t of mons(E,q))yield* maldecir(E,t,'Sangrado',{turnos:2});break;
 case 'Calabrixa':yield* calabaza(E,p);break;
 case 'Falcedrax':yield* lluvia(E,q,8,V(25,30));break;
 case 'Nautilus':{const l=mons(E,q),x=Math.max(...l.map(m=>atk(E,m)));if(l.length){yield {ev:'efecto',c:c.id};yield* maldecir(E,uno(E,l.filter(m=>atk(E,m)===x)),'Encadenado',{turnos:1})}break}
 case 'Fulgoroth':{const l=mons(E,q),x=Math.max(...l.map(m=>atk(E,m)));if(l.length)yield* maldecir(E,uno(E,l.filter(m=>atk(E,m)===x)),'Confusión',{turnos:1});break}
 case 'Robotus':{const [t]=yield* elegir(E,p,'Robotus: elige qué Reliquia agregar a tu mano',ordenado(j.mazo.filter(esRel)),{ia:'tomar'});if(t){sacar(j.mazo,t);j.mano.push(t);mezclar(E,j.mazo);yield {ev:'recuperar',j:p,c:t.id}}break}
 case 'Mekatronidas':yield* lluvia(E,q,5,20);break;
 case 'Drakocias':for(const t of mons(E,q))yield* maldecir(E,t,'Congelación',{turnos:2});break;
 case 'Tectodón':if(mons(E,q).length){yield {ev:'temblor',c:c.id};yield* rafaga(E,mons(E,q),40)}break;
 case 'Obsidrax':for(const t of mons(E,q))yield* maldecir(E,t,'Agotamiento',{turnos:2});break;
 case 'Aldebrand':yield* aura(E,c,'Escudo',{n:2});break;
 case 'Hirkanor':{if(!libres(j.a))break;const [t]=yield* elegir(E,p,'Hirkanor: puedes equiparle 1 Reliquia de tu mano sin pagar mana',j.mano.filter(esRel),{min:0,ia:'tomar'});if(t&&sacar(j.mano,t))yield* equipar(E,t,p,c);break}
 case 'Sylvaron':for(const m of mons(E,p))yield* curarM(E,m,hpMax(E,m)*.3);yield* curarJ(E,p,100);break;
 case 'Astraeon':{const [t]=yield* elegir(E,p,'Astraeon: elige a quién causar '+120+' de daño',mons(E,q),{ia:'dano120'});if(t){yield {ev:'salto',c:c.id,a:[t.id],estrella:true};yield* rafaga(E,[t],120)}break}
 case 'Noctharion':yield* aura(E,c,'Vampirismo');break;
 case 'Ossarkan':{if(j.mazo.length<2||!(yield* siNo(E,p,'Ossarkan: ¿enviar las 2 primeras cartas de tu mazo al cementerio? Si alguna es un monstruo, invocas 1 Esqueleto.',c,j.mazo.length>8&&libres(j.m)>0)))break;
  let hay=false;for(let i=0;i<2;i++){const x=j.mazo.pop();j.tumba.push(x);hay=hay||esMon(x);yield {ev:'moler',j:p,c:x.id}}if(hay)yield* esqueleto(E,p);break}
 }}
function* limpiarUna(E,t,p){if(!t||!t.f)return;const l=Object.keys(t.f.mald);if(!l.length)return;let k=l[0];
 if(l.length>1){const orden=['Congelación','Encadenado','Posesión','Silencio','Confusión','Veneno','Quebranto','Debilidad','Agotamiento','Sangrado','Putrefacción','Quemadura','Incitar'];const ia=orden.find(x=>l.includes(x));k=(yield {q:'opcion',j:p,texto:'¿Qué Maldición limpias?',ops:l.map(x=>({v:x,t:x})),ia})||ia;if(!l.includes(k))k=ia}
 yield* limpiar(E,t,k)}
function* reviveAzekiel(E,a,t,p){const ok=yield* revivir(E,t,p,.5);if(ok&&a.r>=2){yield* aura(E,t,'Protección',{exp:finTurnos(E,p,2)});yield* aura(E,t,'Escudo',{n:2})}}
/* Impactos de n de daño a monstruos de q al azar; las destrucciones se resuelven al final */
function* lluvia(E,q,veces,n){const l=new Set();for(let i=0;i<veces;i++){const v=mons(E,q).filter(m=>!m.f.letal);if(!v.length)break;const t=uno(E,v);l.add(t);yield* danarM(E,t,n*Math.max(0,1+recibe(E,t)),{tipo:'efecto'})}for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
function* marcar(E,v,p){const [t]=yield* elegir(E,p,'Vaelorn: elige a qué enemigo marcar',mons(E,1-p).filter(m=>!marcaDe(v,m)),{ia:'marcar'});if(!t||!v.f)return;if(aSalvo(E,t)){yield {ev:'inmune',c:t.id};return}v.f.presa=t.id;t.f.marcas=(t.f.marcas||'')+'|'+v.id+'|';yield {ev:'marca',c:t.id,a:v.id}}
function* averno(E,p,mas){if(!libres(E.j[p].m))return false;return yield* invocar(E,nueva(E,'Demonio del Averno',0,p,true),p,{mas})}
function* calabaza(E,p){if(!libres(E.j[p].m))return false;return yield* invocar(E,nueva(E,'Calabaza Voraz',0,p,true),p)}
/* Sanguira Secreta: control prestado. f.vuelve recuerda a qué lado regresa */
function* tomarControl(E,M,p){if(aSalvo(E,M)){yield {ev:'inmune',c:M.id};return false}const i=hueco(E.j[p].m);if(i<0)return false;const f=M.f;f.vuelve=f.de;E.j[f.de].m[f.pos]=null;f.de=p;f.pos=i;f.ataques=f.extra=0;E.j[p].m[i]=M;yield {ev:'control',c:M.id,j:p};return true}
function* devolver(E,p){for(const M of mons(E,p)){if(!M.f||M.f.vuelve==null)continue;yield* soltar(E,M);const f=M.f,q=f.vuelve,i=hueco(E.j[q].m);
 if(i<0){E.j[p].m[f.pos]=null;aTumba(E,M);yield {ev:'seFue',c:M.id,j:p};if(!M.gen)yield* enviado(E,p);continue}
 E.j[p].m[f.pos]=null;delete f.vuelve;f.de=q;f.pos=i;E.j[q].m[i]=M;yield {ev:'control',c:M.id,j:q,fin:true}}}
/* Lo que espera a que termine la acción: murciélagos de Sanguira y Refundir de Ferrumgar */
/* Dark Castus Secreta: el Hechizo ocurre otra vez. SIN_DOBLE: una vez por duelo; EN_VANO: la IA no lo repite porque no gana nada */
const SIN_DOBLE=['Pacto de Sangre y Muerte3','Ritual de las Mil Almas3','Lamento Encadenado3','Llamado del Averno3','Vórtice Profundo3','Cartomancia Astral3','Brindis Ponzoñoso3','Esfera del Vacío3','Contragolpe Ígneo3','Brazo de Hierro3','Decreto de Guerra3','Calavera Maldita3','Loto Fulminante3','Espiral Esmeralda3','Red de Plasma3','Dados de Jade3','Cepo Infernal3','Lluvia de Gracia3','Orbe del Vendaval3'],EN_VANO=['Contragolpe Ígneo1','Decreto de Guerra1','Decreto de Guerra2','Cáliz de la Vida1','Orbe de Viridia2','Orbe de Viridia3','Lamento Encadenado0','Lamento Encadenado1','Lamento Encadenado2','Llamado del Averno2','Necromantis1','Pacto de Sangre y Muerte2','Cepo Infernal2'];
function* dobleConjuro(E,c,p,modo){const s=tiene(E,p,'Dark Castus',3).find(m=>!m.f.letal),k=c.n+modo;if(!s||def(c).costo>3||SIN_DOBLE.includes(k)||E.j[0].caido||E.j[1].caido||E.j[p].mana<2||usado(E,p+':castus')||!modosHechizo(E,c,p,true).includes(modo))return;
 if(!(yield* siNo(E,p,'Dark Castus: ¿pagar 2 de mana para que '+c.n+' ocurra otra vez?',s,!EN_VANO.includes(k))))return;
 usar(E,p+':castus');yield* mana(E,p,-2);yield {ev:'doble',c:s.id,h:c.id,j:p};yield* hechizo(E,c,p,modo)}
function* pendientes(E){for(const p of [E.turno,1-E.turno]){
 while((E['jauria'+p]||[]).length){const [x,...mas]=E['jauria'+p],[s]=tiene(E,p,'Kaprion'),l=mons(E,1-p);E['jauria'+p]=s&&l.length?mas:[];if(!s||!l.length)break;const t=uno(E,l);yield {ev:'espiritu',c:s.id,de:x.c,a:t.id,mas:mas.length};yield* rafaga(E,[t],x.n)}
 while(E['nube'+p]>0){E['nube'+p]--;const [s]=tiene(E,p,'Sanguira',2),l=mons(E,1-p);if(!s||!l.length||!usar(E,p+':nube',5)){E['nube'+p]=0;break}const t=uno(E,l);yield {ev:'salto',c:s.id,a:[t.id],murcielago:true};yield* rafaga(E,[t],V(25,30))}
 const j=E.j[p],l=(E['fundir'+p]||[]).map(id=>j.tumba.find(c=>c.id===id)).filter(Boolean);E['fundir'+p]=[];const [g]=tiene(E,p,'Ferrumgar',2);if(!g||!l.length||j.mana<1||usado(E,p+':refundir'))continue;
 const [c]=yield* elegir(E,p,'Ferrumgar: puedes pagar 1 de mana para recuperar una Reliquia',l,{min:0,ia:'tomar'});if(!c)continue;usar(E,p+':refundir');yield {ev:'efecto',c:g.id};yield* mana(E,p,-1);sacar(j.tumba,c);j.mano.push(c);yield {ev:'recuperar',j:p,c:c.id}}}
const cayoR=(E,a,de)=>{if(a.dueno===de)E['fundir'+de]=[...E['fundir'+de]||[],a.id]};
function* esqueleto(E,p){if(!libres(E.j[p].m))return false;return yield* invocar(E,nueva(E,'Esqueleto',0,p,true),p)}
function nueva(E,n,r,p,gen){return {id:'c'+(++E.uid),n,r,dueno:p,gen:!!gen,f:null}}
function* revivir(E,c,p,pct){if(!libres(E.j[p].m)||!sacarTumba(E,c))return false;colocar(E,c,p);const m=hpMax(E,c);c.f.dano=m-red(m*pct);yield {ev:'revivir',c:c.id,j:p};yield* almas(E,c);return true}
/* n: Cristales que Zafragor trae de su portador anterior */
function* equipar(E,c,p,M,n=c.f&&c.f.cristales||0){const j=E.j[p],i=hueco(j.a);if(i<0||!M.f)return false;c.f={de:p,pos:i,port:M.id};if(c.n==='Zafragor')c.f.cristales=Math.min(5,n+1);j.a[i]=c;if(c.n==='Aetherion')c.f.gotas=1;yield {ev:'equipar',c:c.id,a:M.id,j:p};yield* gota(E,p,c);
 for(const g of tiene(E,p,'Ferrumgar'))if(M.f&&M.f.dano>0){yield {ev:'efecto',c:g.id};yield* curarM(E,M,hpMax(E,M)*.15)}
 if(c.n==='Lumenario'&&c.r>=1)yield* aura(E,M,'Protección',{exp:finTurnos(E,p,2)});
 if(c.n==='Astramor')yield* aura(E,M,'Armadura',{pct:.2,exp:finRival(E,p,1)});
 if(c.n==='Vendavia')yield* aura(E,M,'Evasión');
 if(c.n==='Requiax'){c.f.balas=2;yield {ev:'contador',c:c.id,k:'Balas',n:2}}
 if(c.n==='Desideris')yield* mana(E,p,1);
 if(c.n==='Azurfang'&&E.turno===p&&j.mazo.length&&usar(E,p+':azurfang'))yield* robar(E,p,1);
 return true}
function* soltar(E,M){for(const a of equipadas(E,M)){E.j[M.f.de].a[a.f.pos]=null;aTumba(E,a);cayoR(E,a,M.f.de);yield {ev:'reliquiaFuera',c:a.id}}}
function* quitar(E,M){yield* soltar(E,M);E.j[M.f.de].m[M.f.pos]=null}
function* destruirR(E,a){if(!a.f)return false;E.j[a.f.de].a[a.f.pos]=null;const de=a.f.de;aTumba(E,a);cayoR(E,a,de);yield {ev:'destruirR',c:a.id,j:de};return true}
function* sacrificar(E,M){const p=M.f.de;yield* quitar(E,M);aTumba(E,M);yield {ev:'sacrificar',c:M.id,j:p};if(!M.gen)yield* enviado(E,p)}
function* aMano(E,c){if(esMon(c)&&ajeno(E,c)){yield {ev:'inmune',c:c.id};return}const rel=esRel(c),p=c.f.de;if(rel)E.j[p].a[c.f.pos]=null;else yield* quitar(E,c);c.f=null;if(!c.gen)E.j[c.dueno].mano.push(c);yield {ev:'aMano',c:c.id,j:p};if(!rel){yield* rafagas(E,1-p);if(portadores(E,1-p,'Desideris',2).length)yield* anhelo(E,1-p)}}
/* Desideris Dorada: 1 carta por turno */
function* anhelo(E,p){if(E.j[p].mazo.length&&!E.j[p].caido&&usar(E,p+':anhelo'))yield* robar(E,p,1)}
/* Requiax: una Bala más, hasta 6 */
function* bala(E,z){if(z.f&&(z.f.balas||0)<6){z.f.balas=(z.f.balas||0)+1;yield {ev:'contador',c:z.id,k:'Balas',n:1}}}
function* aMazo(E,c){if(esMon(c)&&ajeno(E,c)){yield {ev:'inmune',c:c.id};return}const rel=esRel(c),p=c.f.de;if(rel)E.j[p].a[c.f.pos]=null;else yield* quitar(E,c);c.f=null;if(!c.gen){E.j[c.dueno].mazo.push(c);mezclar(E,E.j[c.dueno].mazo)}yield {ev:'aMazo',c:c.id,j:p}}
function* danarM(E,M,n,o={}){if(o.tipo==='hechizo'&&M.f)n*=cortaH(E,M.f.de);n=red(n);if(!M.f||n<=0)return 0;if(o.tipo&&aSalvo(E,M)){yield {ev:'inmune',c:M.id};return 0}if(es(M,'Krisorax')&&M.r>=2&&o.tipo!=='costo')n=Math.min(n,90);const antes=hp(E,M);if(antes===V(1,10)&&M.f.dano>=hpMax(E,M))M.f.dano=hpMax(E,M)-V(1,10);
 M.f.dano+=n;if(M.f.dano>=hpMax(E,M))M.f.letal=true;yield {ev:'dano',c:M.id,n,crit:!!o.crit,tipo:o.tipo||'ataque',rel:o.rel||0};
 const real=Math.min(antes,n);if(o.tipo==='veneno')yield* savar(E,1-M.f.de,real);return real}
/* Zarzavor Dorada: el daño de Veneno a los monstruos rivales cura a Zarzavor y a su dueño, hasta 120 por turno */
function* savar(E,p,n){const [z]=tiene(E,p,'Zarzavor',2).filter(m=>!m.f.letal).sort((a,b)=>b.f.dano-a.f.dano),k=p+':savia';n=Math.min(red(n),120-(E.usos[k]||0));if(!z||n<=0)return;E.usos[k]=(E.usos[k]||0)+n;yield* curarM(E,z,n);yield* curarJ(E,p,n)}
const moribundo=(E,M)=>M.f&&M.f.letal;

const esqueletoDe=(E,M)=>mons(E,M.f.de).find(m=>m.n==='Esqueleto'),kobaltionDe=(E,M)=>E.j[M.f.de].mano.find(c=>c.n==='Kobaltion'&&c.r>=3);
/* Petrauro Secreta: quién puede proteger a M sin caer por el costo */
const escudero=(E,M)=>usado(E,M.f.de+':petrauro')?null:tiene(E,M.f.de,'Petrauro',3).filter(x=>x!==M&&!x.f.letal&&hp(E,x)>red(hpMax(E,x)*.2)).sort((a,b)=>hp(E,b)-hp(E,a))[0];
/* Efectos que pueden evitar la destrucción de M en este momento */
const OSIRIS='Inmortal Osiris';
function salvaciones(E,M){const p=M.f.de,o=[];if(lleva(E,M,'Squegox',2).length)o.push({v:'squegox',t:'Destruir Squegox en su lugar'});
 if(lleva(E,M,'Solferis',2).length)o.push({v:'solferis',t:'Renacer con Solferis: 50 % de su HP máximo'});
 if(es(M,'Karonte')&&M.r>=3&&esqueletoDe(E,M)&&!usado(E,M.id+':salvar'))o.push({v:'karonte',t:'Destruir un Esqueleto en su lugar'});
 if(es(M,'Robotus')&&M.r>=2&&relis(E,p).length&&!usado(E,M.id+':repuesto'))o.push({v:'repuesto',t:'Destruir una de tus Reliquias en su lugar'});
 if(kobaltionDe(E,M)&&M.n!=='Kobaltion'&&(def(M).raza==='Dragón'||elem(M)==='Rayo')&&!usado(E,p+':kobaltion'))o.push({v:'kobaltion',t:'Devolverlo a tu mano e invocar a Kobaltion'});
 if(escudero(E,M))o.push({v:'petrauro',t:'Petrauro lo protege y pierde 20 % de su HP máximo'});
 if(es(M,'Ignadón')&&M.r>=3&&!E.partida[M.id+':extincion'])o.push({v:'ignadon',t:'Negarse a la extinción (una vez por duelo)'});
 if(es(M,'Monolithor')&&M.r>=3&&!E.partida[M.id+':nucleo'])o.push({v:'monolithor',t:'Sobrecarga (una vez por duelo)'});
 if(es(M,OSIRIS)&&M.r>=1&&!usado(E,M.id+':inmortal'))o.push({v:'inmortal',t:'Inmortal (una vez por turno)'});
 if(lleva(E,M,'Vulkathar',2).length&&!E.partida[p+':vulkathar'])o.push({v:'vulkathar',t:'Última furia: queda con 1 HP (una vez por duelo)'});return o}
/* Estas son automáticas: no pueden dejarse destruir */
const TERCOS=['inmortal','ignadon','monolithor','vulkathar'];
/* Ignadón Secreta: sobrevive y hace arder dos veces a los enemigos con Quemadura */
function* extincion(E,M,p){E.partida[M.id+':extincion']=1;const m=hpMax(E,M);M.f.dano=m-red(m*.3);M.f.letal=false;yield {ev:'salvado',c:M.id};
 yield* aura(E,M,'Furia',{exp:proximoTurno(E,p)});const l=mons(E,1-p).filter(t=>t.f.mald.Quemadura);
 yield* avivar(E,l,1-p,2)}
/* Destrucción: primero lo que puede evitarla, luego los efectos de muerte. Devuelve true si se destruyó */
function* destruir(E,M,o){if(!M||!M.f)return false;const p=M.f.de,j=E.j[p],letal=M.f.letal;if(!letal&&ajeno(E,M)){yield {ev:'inmune',c:M.id};return false}
 if(!o.inevitable){
  const sq=lleva(E,M,'Squegox',2)[0],esq=esqueletoDe(E,M),ko=kobaltionDe(E,M),ops=salvaciones(E,M);
  if(ops.length){
   const terco=ops.some(o=>TERCOS.includes(o.v));
   const r=terco&&ops.length===1?ops[0].v:yield {q:'opcion',j:p,c:M.id,texto:def(M).nombre+' va a ser destruido. ¿'+(terco?'Cómo lo evitas':'Quieres evitarlo')+'?',ops:terco?ops:[...ops,{v:'',t:'Dejar que sea destruido'}],ia:M.gen&&ops[0].v==='petrauro'?'':ops[0].v};
   const pe=r==='petrauro'&&escudero(E,M);
   if(pe){usar(E,p+':petrauro');const m=hpMax(E,M),n=red(hpMax(E,pe)*.2);yield {ev:'efecto',c:pe.id};pe.f.dano+=n;yield {ev:'dano',c:pe.id,n,tipo:'costo',rel:0};M.f.dano=m-red(m*.2);M.f.letal=false;yield {ev:'salvado',c:M.id};return false}
   if(r==='vulkathar'){E.partida[p+':vulkathar']=1;M.f.dano=hpMax(E,M)-V(1,10);M.f.letal=false;yield {ev:'salvado',c:M.id};yield* aura(E,M,'Furia',{exp:proximoTurno(E,p)});return false}
   if(r==='ignadon'){yield* extincion(E,M,p);return !M.f}
   if(r==='inmortal'){usar(E,M.id+':inmortal');const m=hpMax(E,M);M.f.dano=letal?m-red(m*.5):Math.max(0,M.f.dano-red(m*.5));M.f.letal=false;yield {ev:'amanecer',c:M.id,a:[]};yield {ev:'salvado',c:M.id};return false}
   if(r==='monolithor'){E.partida[M.id+':nucleo']=1;const m=hpMax(E,M);M.f.dano=m-red(m*.25);M.f.letal=false;M.f.cargas=5;yield {ev:'salvado',c:M.id};yield {ev:'descarga',j:1-p};for(const t of mons(E,1-p))yield* maldecir(E,t,'Encadenado',{turnos:1});return false}
   if(r==='squegox'&&sq){yield* destruirR(E,sq);const m=hpMax(E,M);M.f.dano=letal?m-red(m*.3):Math.max(0,M.f.dano-red(m*.3));M.f.letal=false;yield {ev:'salvado',c:M.id};return false}
   const sol=lleva(E,M,'Solferis',2).sort((a,b)=>b.r-a.r)[0];
   if(r==='solferis'&&sol){const fenix=sol.r>=3,sigue=fenix&&!E.partida[p+':solferis'];if(sigue)E.partida[p+':solferis']=1;else yield* destruirR(E,sol);
    const m=hpMax(E,M);M.f.dano=m-red(m*.5);M.f.letal=false;yield {ev:'salvado',c:M.id};
    if(fenix){const l=mons(E,1-p),f=l.map(x=>x.f);yield* rafaga(E,l,100);for(const [i,x] of l.entries())if(x.f&&x.f===f[i])yield* maldecir(E,x,'Quemadura',{turnos:2})}return !M.f}
   if(r==='repuesto'&&relis(E,p).length){const [a]=yield* elegir(E,p,'Robotus: elige qué Reliquia destruir en su lugar',relis(E,p),{ia:'repuesto'});
    if(a){usar(E,M.id+':repuesto');yield* destruirR(E,a);const m=hpMax(E,M);M.f.dano=m-red(m*.5);M.f.letal=false;yield {ev:'salvado',c:M.id};return false}}
   if(r==='karonte'&&esq){usar(E,M.id+':salvar');const m=hpMax(E,M);M.f.dano=m-red(m*.5);M.f.letal=false;yield* destruir(E,esq,{inevitable:true});yield {ev:'salvado',c:M.id};
    const [t]=yield* elegir(E,p,'Karonte: recupera una carta de tu cementerio',j.tumba,{ia:'tomar'});if(t){sacar(j.tumba,t);j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}return false}
   if(r==='kobaltion'&&ko&&j.mano.includes(ko)){usar(E,p+':kobaltion');yield* aMano(E,M);sacar(j.mano,ko);yield* invocar(E,ko,p);
    if(ko.f){yield* aura(E,ko,'Furia',{exp:finTurnos(E,p,2)});yield* maldecir(E,ko,'Debilidad',{turnos:2})}return false}
  }}
 const mag=j.tumba.find(c=>c.n==='Magnastorm'&&c.r>=3),cel=j.tumba.filter(c=>c.n==='Celotus').sort((a,b)=>b.r-a.r).find(c=>c.r>=2),deuda=M.f.deuda,mudo=callado(M),zaf=lleva(E,M,'Zafragor',3).map(z=>[z,z.f.cristales]),egi=lleva(E,M,'Egidion'),semilla=lleva(E,M,'Esmeryn',3).length>0,bestia=lleva(E,M,'Garrakesh',3).length?atk(E,M):0,vael=marcadores(E,M,2),debil=!!M.f.mald.Debilidad,toxico=!!M.f.mald.Veneno;
 if(E.fase==='batalla'&&E.turno!==p)E.usos[p+':caidos']=(E.usos[p+':caidos']||0)+1; /* Dracodarkness Dorada */
 /* Cervandor Dorada: vuelve a la mano en lugar de ir al cementerio */
 const ciclo=!M.gen&&M.dueno===p&&elem(M)==='Natura'&&tiene(E,p,'Cervandor',2).find(k=>k!==M&&!k.f.letal),aSalvoM=!!ciclo&&usar(E,p+':ciclo');
 yield* quitar(E,M);if(aSalvoM){M.f=null;j.mano.push(M)}else aTumba(E,M);yield {ev:'destruir',c:M.id,j:p,n:M.n};if(aSalvoM){yield {ev:'efecto',c:ciclo.id};yield {ev:'recuperar',j:p,c:M.id}}
 for(const q of [E.turno,1-E.turno])for(const z of relis(E,q))if(z.n==='Requiax'&&z.r>=2)yield* bala(E,z);
 for(const z of egi){const d=E.j[z.dueno];if(sacar(d.tumba,z)){d.mazo.push(z);mezclar(E,d.mazo);yield {ev:'alMazo',j:z.dueno,c:z.id}}}
 const cola=zaf.map(([z,n])=>({p,*fn(){const l=mons(E,p).filter(m=>!m.f.letal);if(!E.j[z.dueno].tumba.includes(z)||!l.length||!libres(j.a))return;
  const [t]=yield* elegir(E,p,'Zafragor: puedes equiparlo a otro monstruo con sus Cristales',l,{min:0,ia:'aliado'});if(t){sacarTumba(E,z);yield* equipar(E,z,p,t,n)}}}));
 cola.push({p,*fn(){if(!mudo||deuda)yield* alMorir(E,M,p,deuda)}});
 if(cel&&!M.gen&&M.n!=='Celotus'&&elem(M)==='Agua')cola.push({p,*fn(){yield* celotusVuelve(E,p,cel)}});
 for(const k of tiene(E,1-p,'Mogrulth',1))cola.push({p:1-p,*fn(){if(toxico&&k.f&&!k.f.letal&&!j.caido){yield {ev:'efecto',c:k.id};yield* venenoJ(E,p)}
  if(k.r<2||!k.f||k.f.letal)return;if((k.f.craneos||0)<5){k.f.craneos=(k.f.craneos||0)+1;yield {ev:'contador',c:k.id,k:'Cráneos'}}yield* curarM(E,k,hpMax(E,k)*.1)}});
 if(debil&&E.turno===1-p)for(const k of tiene(E,1-p,'Faelkor',2))cola.push({p:1-p,*fn(){if(!k.f||k.f.letal||!usar(E,k.id+':presa'))return;yield {ev:'efecto',c:k.id};k.f.extra++;yield* mana(E,1-p,2)}});
 for(const v of vael)cola.push({p:1-p,*fn(){if(!v.f||!usar(E,v.id+':presa'))return;yield {ev:'efecto',c:v.id};if(E.j[1-p].mazo.length)yield* robar(E,1-p,1);if(v.f)yield* marcar(E,v,1-p)}});
 for(const k of tiene(E,p,'Leondar',2))cola.push({p,*fn(){if(!k.f||k.f.letal||!usar(E,k.id+':corazon'))return;yield {ev:'efecto',c:k.id};yield* curarM(E,k,hpMax(E,k)*.3);yield* aura(E,k,'Furia',{exp:proximoTurno(E,p)})}});
 for(const q of [0,1])for(const k of tiene(E,q,'Falcedrax',2))cola.push({p:q,*fn(){if(!k.f||k.f.letal)return;if((k.f.hoces||0)<6){k.f.hoces=(k.f.hoces||0)+1;yield {ev:'contador',c:k.id,k:'Hoces'}}yield* curarM(E,k,hpMax(E,k)*.1)}});
 /* Carmesius Rara: cada caída de cualquier campo los cura a los dos */
 for(const q of [0,1])for(const k of tiene(E,q,'Carmesius',1))cola.push({p:q,*fn(){if(!k.f||k.f.letal||!usar(E,k.id+':libro',3))return;yield {ev:'efecto',c:k.id};yield* curarJ(E,q,30);yield* curarM(E,k,30)}});
 cola.push({p,*fn(){const [k]=portadores(E,p,'Nocthyra',2);if(!k||j.caido||!j.mazo.length||!usar(E,p+':tributo'))return;yield {ev:'efecto',c:k.id};yield* robar(E,p,1)}});
 if(bestia)cola.push({p,*fn(){const l=mons(E,1-p).filter(m=>!m.f.letal);if(l.length){yield {ev:'salto',c:M.id,a:l.map(m=>m.id),espiritu:true};yield* rafaga(E,l,bestia)}}});
 if(semilla)cola.push({p,*fn(){const l=ordenado(j.mazo.filter(c=>esMon(c)&&def(c).costo<=4));if(!l.length||j.caido||!libres(j.m)||!usar(E,p+':semilla'))return;const [t]=yield* elegir(E,p,'Esmeryn: elige qué monstruo de tu mazo invocar sin pagar mana',l,{ia:'revivir'});if(t&&sacar(j.mazo,t)){mezclar(E,j.mazo);yield* invocar(E,t,p)}}});
 if(M.n==='Calabaza Voraz')cola.push({p,*fn(){for(const k of tiene(E,p,'Calabrixa',1)){yield {ev:'efecto',c:k.id};for(const t of mons(E,1-p))yield* maldecir(E,t,'Veneno')}}});
 if(M.n==='Esqueleto')cola.push({p,*fn(){for(const k of tiene(E,p,'Karonte'))if(k.f.huesos<5){k.f.huesos++;yield {ev:'hueso',c:k.id}}}});
 if(!M.gen){cola.push({p,*fn(){yield* venganza(E,p)}});if(!aSalvoM)cola.push({p,*fn(){yield* enviado(E,p)}});
  for(const q of [0,1])cola.push({p:q,*fn(){const k=tiene(E,q,'Karonte',1)[0];if(k&&libres(E.j[q].m)){yield {ev:'efecto',c:k.id};yield* esqueleto(E,q)}}})}
 for(const q of [0,1])if(tiene(E,q,'Mekatronidas',1).length)cola.push({p:q,*fn(){yield* mekaVuelve(E,q)}});
 if(mag&&!E.partida[p+':magnastorm'])cola.push({p,*fn(){if(!j.tumba.includes(mag)||!mons(E,p).length||!libres(j.a))return;
  const [t]=yield* elegir(E,p,'Magnastorm: puedes equiparla desde el cementerio y generar 5 de mana (una vez por partida)',mons(E,p),{min:0,ia:'aliado'});
  if(t){E.partida[p+':magnastorm']=1;sacar(j.tumba,mag);yield* equipar(E,mag,p,t);yield* mana(E,p,5)}}});
 cola.sort((a,b)=>(a.p===E.turno?0:1)-(b.p===E.turno?0:1));
 for(const x of cola)yield* x.fn();
 return true}
const RITO=':cruzada'; /* Aldebrand Secreta en E.partida: 1 espera su turno, 2 ya volvió */
/* Mekatronidas Rara: vuelve a la mano cuando otro monstruo es destruido y trae una Reliquia */
function* mekaVuelve(E,p){const j=E.j[p],c=tiene(E,p,'Mekatronidas',1).filter(m=>!m.f.letal).sort((a,b)=>hp(E,a)-hp(E,b))[0];if(!c||usado(E,p+':meka'))return;
 const ia=E.turno===p?j.mana>=4&&(E.fase!=='batalla'||c.f.ataques>=ataquesDe(E,c)):hp(E,c)<hpMax(E,c)*.5;
 if(!(yield* siNo(E,p,'Mekatronidas: ¿devolverlo a tu mano para agregar una Reliquia de tu mazo a tu mano?',c,ia)))return;
 usar(E,p+':meka');yield* aMano(E,c);
 const [t]=yield* elegir(E,p,'Mekatronidas: elige qué Reliquia agregar a tu mano',ordenado(j.mazo.filter(esRel)),{ia:'tomar'});
 if(t){sacar(j.mazo,t);j.mano.push(t);mezclar(E,j.mazo);yield {ev:'recuperar',j:p,c:t.id}}}
const aguaSin=c=>elem(c)==='Agua'&&c.n!=='Celotus';
/* Celotus Dorada: vuelve del cementerio cuando cae otro aliado de Agua */
function* celotusVuelve(E,p,c){const j=E.j[p],l=j.mano.filter(x=>elem(x)==='Agua');if(!l.length||!j.tumba.includes(c)||!libres(j.m)||usado(E,p+':celotusV'))return;
 const [t]=yield* elegir(E,p,'Celotus: puedes descartar un monstruo de Agua para invocarlo desde tu cementerio sin pagar mana',l,{min:0,ia:'tirar'});
 if(!t)return;usar(E,p+':celotusV');yield {ev:'efecto',c:c.id};yield* descartar(E,p,t);if(libres(j.m)&&sacar(j.tumba,c))yield* invocar(E,c,p)}
/* Celotus Secreta: qué puede acompañarlo en el descarte */
const parejas=(j,c)=>{const l=j.mano.filter(x=>x!==c&&elem(x)==='Agua');return j.tumba.some(aguaSin)?l:l.filter(aguaSin)};
/* Magmarius Común: entra desde la mano cuando cae un aliado */
function* venganza(E,p){const j=E.j[p],c=j.mano.filter(c=>c.n==='Magmarius').sort((a,b)=>b.r-a.r)[0];if(!c||j.caido||!libres(j.m)||!(yield* siNo(E,p,'Magmarius: ¿revelarlo de tu mano e invocarlo sin pagar mana? Aplica Quemadura a todos los enemigos por 3 turnos.',c)))return;
 yield {ev:'revelar',j:p,c:c.id,mano:true};if(!libres(j.m)||!sacar(j.mano,c))return;yield* invocar(E,c,p);for(const t of mons(E,1-p))yield* maldecir(E,t,'Quemadura',{turnos:3})}
function* alMorir(E,M,p,deuda){const j=E.j[p],q=1-p;
 if(es(M,'Hrimgar')&&mons(E,q).length){const l=mezclar(E,mons(E,q)).slice(0,2),hielo=[];yield {ev:'escarcha',j:q,a:l.map(m=>m.id)};for(const t of l)if(yield* maldecir(E,t,'Congelación',{turnos:2}))hielo.push(t);if(M.r>=1&&hielo.length)yield* rafaga(E,hielo,40)}
 if(es(M,'Calderyx')&&M.r>=2&&mons(E,q).length){const l=mons(E,q);yield {ev:'erupcion',c:M.id,a:l.map(m=>m.id)};yield* azota(E,l,100,'Quemadura',{turnos:2})}
 if(es(M,'Meltus')&&!j.caido&&E.j.some(x=>x.tumba.includes(M))&&libres(j.m)){const l=yield* elegir(E,p,'Meltus: elige hasta '+Math.min(2,libres(j.m))+' monstruos de tu cementerio para invocarlos con la mitad de su ATK',j.tumba.filter(c=>esMon(c)&&c.n!=='Meltus'),{min:0,max:Math.min(2,libres(j.m)),ia:'revivir'});
  if(l.length){yield {ev:'hueste',c:M.id,j:p,a:l.map(c=>c.id)};for(const t of l)if(libres(j.m)&&sacar(j.tumba,t)){yield* invocar(E,t,p,{medio:true});if(t.f)yield* aura(E,t,'Vitalidad',{pct:.3})}}}
 if(es(M,'Aldebrand')&&M.r>=3&&!E.partida[M.id+RITO])E.partida[M.id+RITO]=1;
 if(es(M,'Ferrokhar')&&M.r>=3&&!E.partida[p+':nucleoMaldito']&&j.tumba.includes(M))E.partida[p+':nucleoMaldito']=M.id;
 if(es(M,'Celotus')&&!usado(E,p+':celotus')){const [t]=yield* elegir(E,p,'Celotus: puedes recuperar un monstruo de Agua de tu cementerio',j.tumba.filter(aguaSin),{min:0,ia:'revivir'});
  if(t){usar(E,p+':celotus');sacar(j.tumba,t);j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}}
 if(es(M,'Barakus')&&M.r>=2){const l=j.tumba.filter(c=>c!==M&&elem(c)==='Tierra');if(l.length){const c=uno(E,l);sacar(j.tumba,c);j.mazo.push(c);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:c.id};yield* robar(E,p,1)}}
 if(es(M,'Yagumaki el Castigo')&&M.r>=1)yield* mana(E,p,2);
 if(es(M,'Marekai')&&!j.caido&&j.mazo.length)yield* robar(E,p,1);
 if(es(M,'Anubis')&&M.r>=2&&!j.caido&&j.tumba.includes(M)){const [t]=yield* elegir(E,p,'Anubis: puedes descartar 1 carta de costo 5 o más para devolverlo a tu mazo y generar 5 de mana',j.mano.filter(c=>def(c).costo>=5),{min:0,ia:'tirar'});
  if(t){yield {ev:'efecto',c:M.id};yield* descartar(E,p,t);if(sacar(j.tumba,M)){j.mazo.push(M);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:M.id}}yield* mana(E,p,5)}}
 if(es(M,'Nagunko')&&M.r>=2)yield* venenos(E,q);
 if(es(M,'Erenmus')&&deuda){if(j.mano.length)yield* descartarN(E,p,1,'Erenmus fue destruido: descarta 1 carta');else yield* danarJ(E,p,100,{tipo:'efecto'})}
 if(es(M,'Roruk')&&M.r>=3){for(const m of mons(E,p))yield* limpiarUna(E,m,p);
  const l=[...mons(E,q),...relis(E,q)];if(l.length){const t=uno(E,l);if(esRel(t))yield* destruirR(E,t);else yield* destruir(E,t,{})}}}

/* ---------- Veneno y Quemadura ---------- */
function* trasVeneno(E,victima){const p=1-victima,j=E.j[p];
 if(tiene(E,p,'Nagunko',1).length&&usar(E,p+':nagunkoMana',2))yield* mana(E,p,1);
 const t=j.tumba.find(c=>c.n==='Nagunko'&&c.r>=3);
 if(t&&libres(j.m)&&!usado(E,p+':nagunkoT')&&azar(E)<.1){usar(E,p+':nagunkoT');yield* revivir(E,t,p,1)}
 const m=j.mano.find(c=>c.n==='Nagunko'&&c.r>=3),l=j.mazo.filter(c=>elem(c)==='Veneno');
 if(m&&l.length&&libres(j.m)&&!usado(E,p+':nagunkoM')&&azar(E)<.1){usar(E,p+':nagunkoM');yield* descartar(E,p,m);const c=uno(E,l);if(libres(j.m)&&sacar(j.mazo,c)){mezclar(E,j.mazo);yield* invocar(E,c,p)}}}
function* venenos(E,p,solo){for(const m of mons(E,p)){if(!m.f||!m.f.mald.Veneno)continue;yield* danarM(E,m,hpMax(E,m)*.05*m.f.mald.Veneno.n,{tipo:'veneno'});yield* trasVeneno(E,p);if(moribundo(E,m))yield* destruir(E,m,{})}
 const j=E.j[p];if(j.veneno&&!solo){yield* danarJ(E,p,HP*.02*j.veneno,{tipo:'veneno'});yield* trasVeneno(E,p)}}
/* La Quemadura de los monstruos l, del jugador p, causa su daño de inmediato y sin gastar turnos */
function* avivar(E,l,p,veces){for(const t of l)for(let i=0;i<veces;i++)if(t.f)yield* arder(E,t,p);for(const t of l)if(moribundo(E,t))yield* destruir(E,t,{})}
/* Un daño de Quemadura a m, del jugador p, y lo que provocan con él Ascuara y Volcanus rivales */
function* arder(E,m,p){const perdio=yield* danarM(E,m,hpMax(E,m)*(tiene(E,1-p,'Ascuara',2).length?.15:.1),{tipo:'quemadura'});
 if(perdio>0)for(const x of tiene(E,1-p,'Calderyx',1))yield* curarM(E,x,30);
 if(tiene(E,1-p,'Ascuara',1).length&&usar(E,(1-p)+':ascuas',5))yield* danarJ(E,p,10,{tipo:'efecto'});
 for(const x of tiene(E,1-p,'Volcanus',2))if(usar(E,x.id+':lava',3)){const b=red(x.f.hpB*.1);if(x.f.hpX+b<=x.f.hpB){x.f.hpX+=b;if(x.f.mald.Putrefacción)x.f.dano+=b;yield {ev:'crece',c:x.id,n:b};yield* savia(E,1-p)}else yield* curarM(E,x,b)}}
function* quemaduras(E,p){for(const m of mons(E,p)){const v=m.f&&m.f.mald.Quemadura;if(!v)continue;if(--v.n<=0)delete m.f.mald.Quemadura;yield* arder(E,m,p);
 if(moribundo(E,m))yield* destruir(E,m,{})}}

/* ---------- Combate ---------- */
const provoca=(E,m)=>!!m.f.auras.Provocación;
const listo=M=>!M.f.mald.Encadenado&&!M.f.mald.Congelación&&!M.f.quieto,poseido=(E,M)=>!!M.f.mald.Posesión&&M.f.mald.Posesión.exp===E.num;
function objetivos(E,A){if(A.f.mald.Confusión)return [...mons(E,0),...mons(E,1)].filter(m=>m!==A&&atacable(E,m));
 const l=mons(E,1-A.f.de).filter(m=>atacable(E,m)),i=A.f.mald.Incitar;
 if(es(A,'Rapaxia')&&A.r>=2)return l;
 if(i&&i.en[E.num]){const x=l.find(m=>m.id===i.en[E.num]);if(x)return [x]}
 if(lleva(E,A,'Vendavia',1).length||es(A,'Vesperak')&&A.r>=2||es(A,'Skarvyn')&&A.f.asalto===E.num||A.f.embiste===E.num||A.f.brinco===E.num||es(A,'Aeronyx')&&A.r>=1||A.f.juicio&&A.f.juicio.num===E.num)return l;
 const pr=l.filter(m=>provoca(E,m)),mia=es(A,'Vaelorn')&&A.r>=1&&l.find(m=>marcaDe(A,m)&&!pr.includes(m));return pr.length?mia?[...pr,mia]:pr:l}
/* Ataques por turno: 1, los ganados por efectos y los de Mekatronidas por Reliquia */
const ataquesDe=(E,M)=>1+M.f.extra+(minoria(E,M)?1:0)+(libre(M)?1:0)+(es(M,'Hirkanor')&&M.r>=3&&equipadas(E,M).length>=3?1:0)+(es(M,'Mekatronidas')&&M.r>=2?equipadas(E,M).length:0)+(lleva(E,M,'Zafragor',3).some(z=>z.f.cristales>=5)?1:0)+(lleva(E,M,'Heliondra',3).length?1:0)+(es(M,'Castor el Nórdico')&&M.r>=3&&poblado(E)>=5?1:0);
const puedeAtacar=(E,M)=>M.f&&M.f.de===E.turno&&M.f.ataques<ataquesDe(E,M)&&listo(M)&&!poseido(E,M);
/* Auras que castigan al atacante, 50 % por golpe recibido */
const CASTIGO=[['Fuego','Quemadura',{turnos:2}],['Espinas','Sangrado',{}],['Tóxica','Veneno',{}]];
/* Zafragor Rara: quita un Aura al enemigo antes del golpe */
const AURA={Escudo:'Escudo Sagrado',Protección:'Protección Sagrada'},TEMIBLES=['Escudo','Armadura','Contraataque','Evasión','Furia','Fuego','Espinas','Gélida','Tóxica','Provocación','Vitalidad','Regeneración'];
function* rompeauras(E,A,T,p){const l=Object.keys(T.f.auras);if(!l.length||aSalvo(E,T)||!lleva(E,A,'Zafragor',1).length||!usar(E,A.id+':garra'))return;let k=l[0];
 if(l.length>1){const ia=TEMIBLES.find(x=>l.includes(x))||k;k=(yield {q:'opcion',j:p,c:T.id,texto:'Zafragor: ¿qué Aura le quitas a '+T.n+'?',ops:l.map(v=>({v,t:AURA[v]||v})),ia})||ia;if(!l.includes(k))k=ia}
 quitarAura(T,k);yield {ev:'disipar',c:T.id,k}}
/* q es el dueño del monstruo golpeado: con Confusión o Posesión puede ser un aliado, y entonces no valen los efectos contra enemigos */
/* Doryan: desaparece después de atacar a un monstruo */
function* sigiloso(E,A,ene){if(ene&&A.f&&!A.f.letal&&es(A,'Doryan')&&!A.f.auras.Sigilo)yield* aura(E,A,'Sigilo')}
/* Kaldrion: 1 Presión más, hasta 5 */
function* presion(E,m){if((m.f.presion||0)<5){m.f.presion=(m.f.presion||0)+1;yield {ev:'contador',c:m.id,k:'Presión'}}}
/* k proyectiles de n de daño a enemigos al azar; cada uno elige al salir. fin: sin enemigos van al jugador rival. Devuelve cuántos recibió cada uno */
function* proyectiles(E,p,id,k,n,o,fin){const q=1-p,dio=new Map();for(;k>0&&!E.j[q].caido;k--){const l=mons(E,q);if(!l.length){if(!fin)break;yield* danarJ(E,q,typeof n==='function'?n():n,{tipo:'efecto'});continue}const t=uno(E,l),x=dio.get(t)||{f:t.f,n:0};x.n++;dio.set(t,x);yield {ev:'salto',c:id,a:[t.id],...o};yield* (o.magia?danoHechizo:rafaga)(E,[t],n)}return dio}
/* ¿Un golpe de n destruiría a T? pasa: ignora Escudo Sagrado; ignora: ignora Armadura */
function caeria(E,T,n,{pasa,ignora}){if(lleva(E,T,'Egidion').length&&!usado(E,T.id+':egidion')||T.f.auras.Escudo&&!pasa)return false;
 let m=Math.max(0,n-merma(T))-(T.f.auras.Armadura&&!ignora?T.f.auras.Armadura.n:0);if(es(T,'Krisorax')&&T.r>=2)m=Math.min(m,90);
 return m>=hp(E,T)&&!salvaciones(E,T).some(o=>TERCOS.includes(o.v))}
function* golpe(E,A,T,o={}){if(!A.f)return;const p=A.f.de,q=T?T.f.de:1-p,ene=q!==p;
 yield {ev:'ataque',a:A.id,t:T?T.id:null,j:q};
 if(T&&ene)yield* rompeauras(E,A,T,p);
 if(T&&ene&&es(A,'Ferrokhar')&&A.r>=2&&!aSalvo(E,T))for(const k of ['Armadura','Escudo'])if(T.f.auras[k]){quitarAura(T,k);yield {ev:'disipar',c:T.id,k}}
 if(T){const y=E.j[q].tumba.find(c=>c.n==='Yagumaki el Castigo'&&c.r>=3);
  if(y&&ene&&E.j[q].mana>=1&&E.turno===p&&!usado(E,q+':yagumaki')&&(yield* siNo(E,q,'Yagumaki: ¿pagar 1 de mana para que '+T.n+' gane Furia y Contraataque este turno?',y,hp(E,T)>atk(E,A)*factor(E,A,T,false)))){usar(E,q+':yagumaki');yield* mana(E,q,-1);yield* aura(E,T,'Furia',{exp:E.num});yield* aura(E,T,'Contraataque',{exp:E.num})}}
 const directo=es(A,'Zahrakan')&&A.r>=2&&usar(E,A.id+':puño')||!!T&&ene&&lleva(E,A,'Umbrakar',3).length>0&&usar(E,A.id+':tajo');
 const picada=es(A,'Grifaldor')&&A.r>=2&&usar(E,A.id+':picada'),luna=A.f.luna===E.num||!!T&&ene&&(lleva(E,A,'Hidrolanza',1).length>0||es(A,'Aurokron')&&A.r>=2),acecho=!!T&&ene&&es(A,'Vaelorn')&&A.r>=1&&marcaDe(A,T);
 const espectral=!!T&&ene&&es(A,'Fenrath')&&A.r>=1,embiste=A.f.embiste===E.num,brinco=A.f.brinco===E.num,zafiro=!!T&&ene&&es(A,'Aeronyx')&&A.r>=1,juicio=!!A.f.juicio&&A.f.juicio.num===E.num;A.f.brinco=0;
 const cae=!!T&&ene&&es(A,'Altharion')&&A.r>=1&&!usado(E,A.id+':descenso');let puasF=T&&ene?es(T,'Gravemor')&&T.r>=1?30:es(T,'Raigorn')&&T.r>=1?20:0:0,escudoP=T&&ene?30*lleva(E,T,'Pavorak',1).length:0,hombreras=!!T&&ene&&lleva(E,T,'Nevaskar',2).length>0;
 if(T&&!directo&&!espectral&&!zafiro&&T.f.auras.Evasión&&azar(E)<.3){A.f.embiste=0;A.f.juicio=null;yield {ev:'esquiva',c:T.id};
  if(es(T,'Kaelion')&&T.r>=2&&usar(E,T.id+':vendaval',2))yield* mana(E,q,1);yield* rafagas(E,q);if(T.f&&lleva(E,T,'Desideris',2).length)yield* anhelo(E,q);
  for(const g of tiene(E,q,'Grifaldor',1))if((g.f.viento||0)<4){g.f.viento=(g.f.viento||0)+1;yield {ev:'contador',c:g.id,k:'Viento'}}
  for(const z of tiene(E,q,'Zahrakan',1))if(A.f&&!A.f.letal&&usar(E,z.id+':respuesta',2)){yield {ev:'efecto',c:z.id};yield* danarM(E,A,atk(E,z)*.5*(1+recibe(E,A)),{tipo:'efecto'})}
  if(T.f&&es(T,'Kazrel')&&T.r>=2&&usar(E,T.id+':viento')){yield {ev:'efecto',c:T.id};const d=atk(E,T);yield* aura(E,T,'Furia',{exp:proximoTurno(E,q)});if(A.f&&!A.f.letal)yield* danarM(E,A,d*Math.max(0,1+recibe(E,A)),{tipo:'efecto'})}
  if(A.f&&moribundo(E,A))yield* destruir(E,A,{});yield* sigiloso(E,A,ene);return}
 const presa=T&&ene&&es(A,'Xenodactyl')&&A.r>=3&&!!T.f.mald.Debilidad&&usar(E,A.id+':presa');
 const volt=o.critico!==false&&E.turno===p&&lleva(E,A,'Voltaryon',3).length>0&&usar(E,A.id+':voltio');
 const asalto=o.critico!==false&&es(A,'Skarvyn')&&A.f.asalto===E.num&&usar(E,A.id+':asalto');
 const crit=presa||volt||asalto||brinco&&o.critico!==false||o.critico!==false&&(seguro(E,A)||azar(E)*100<critico(E,A,T&&ene?T:null));
 let n=red(atk(E,A)*(o.mult||1)*(factor(E,A,T,crit)+(picada?.4:0)))+(T&&ene?herida(E,A,T):0);A.f.embiste=0;A.f.juicio=null;if(lleva(E,A,'Belikorn',1).length)usar(E,A.id+':cornada');if(T&&es(T,'Terragor')&&T.r>=2)usar(E,T.id+':mole');
/* Gorumbak Dorada: el golpe que iba a destruir a otro lo recibe él, con 30 % menos de daño */
 if(T&&ene){const g=tiene(E,q,'Gorumbak',2).find(g=>g!==T&&!g.f.letal&&!usado(E,q+':claro'));
  if(g&&caeria(E,T,n,{pasa:directo||luna||espectral,ignora:directo||luna||espectral||zafiro||es(A,'Terragor')&&A.r>=1||es(A,'Falcedrax')&&A.r>=1||lleva(E,A,'Quebramar',1).length>0})){usar(E,q+':claro');yield {ev:'cubre',c:g.id,a:T.id};T=g;n=red(n*.7);puasF=escudoP=0;hombreras=lleva(E,g,'Nevaskar',2).length>0}}
 if(T&&ene&&es(A,'Akravex'))yield* maldecir(E,T,'Veneno');
 if(!T){const real=yield* danarJ(E,q,n,{crit});if(A.f.auras.Vampirismo)yield* curarM(E,A,real*.3);if(es(A,'Pladyades'))yield* curarM(E,A,real*.5);if(es(A,'Vesperak'))yield* curarJ(E,p,real*.5);if(real>0)yield* saqueo(E,A,p,true);if(n>0)yield* trasDirecto(E,A,p,q);yield* guardia(E,q)}
 else{let real=0,sobra=0,rebalsa=0,evitado=-1,roto=false,entro=0;const lejos=es(A,'Ventharis')||lleva(E,A,'Heliondra').length>0,congelado=!!T.f.mald.Congelación,sangra=!!T.f.mald.Sangrado,ardeT=!!T.f.mald.Quemadura,muestra={prov:provoca(E,T),elem:elem(T)};
  const egida=lleva(E,T,'Egidion').sort((a,b)=>b.r-a.r)[0];if(egida&&usar(E,T.id+':egidion')){evitado=egida.r;yield {ev:'egida',c:T.id}}
  else if(T.f.auras.Escudo&&!directo&&!luna&&!espectral){if(--T.f.auras.Escudo.n<=0)delete T.f.auras.Escudo;yield {ev:'escudo',c:T.id}}
  else{let m=Math.max(0,n-merma(T));const ar=!directo&&!luna&&!espectral&&!zafiro&&!(ene&&es(A,'Terragor')&&A.r>=1)&&!(ene&&es(A,'Falcedrax')&&A.r>=1)&&!(ene&&lleva(E,A,'Quebramar',1).length)&&T.f.auras.Armadura;
   if(ar&&m>0){const ab=Math.min(ar.n,m);ar.n-=ab;m-=ab;if(ar.n<=0)delete T.f.auras.Armadura;yield {ev:'armadura',c:T.id,n:ab,roto:ar.n<=0,resto:m}}
   entro=m;real=yield* danarM(E,T,m,{crit,rel:relacion(elem(A),elem(T))});if((directo||presa||embiste||cae)&&ene)sobra=Math.max(0,m-real);if(ene&&es(A,'Thalgorak')&&A.r>=2)rebalsa=Math.max(0,m-real)}
  if(congelado&&T.f.mald.Congelación&&!(ene&&es(A,'Vanargand')&&A.r>=2)){quitarControl(E,T,'Congelación',proximoTurno(E,q));yield {ev:'romper',c:T.id};roto=ene}
  const vivo=()=>T.f&&!T.f.letal;
  const puas=ene&&es(T,'Voltusk')&&T.r>=2&&usar(E,T.id+':puas',2);if(es(T,'Voltusk')){yield {ev:'efecto',c:T.id};yield* mana(E,T.f.de,1)}
  if(vivo()&&es(T,'Monolithor')&&(T.f.cargas||0)<5){T.f.cargas=(T.f.cargas||0)+1;yield {ev:'contador',c:T.id,k:'Cargas'}}
  if(real>0){
   if(ene)for(const z of lleva(E,A,'Zafragor'))if(z.f.cristales<5){z.f.cristales++;yield {ev:'contador',c:z.id,k:'Cristales'}}
   if(ene&&lleva(E,A,'Verdanix').length&&usar(E,p+':brisa',2)){yield {ev:'brisa',c:A.id};yield* curarJ(E,p,30);const [h]=mons(E,p).filter(m=>!m.f.letal).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)||hp(E,a)-hp(E,b));if(h)yield* curarM(E,h,hpMax(E,h)*.1)}
   if(sangra&&vivo())yield* danarM(E,T,hpMax(E,T)*.05,{tipo:'sangrado'});
   if(vivo()&&es(T,'Tectodón')&&T.r>=1&&(T.f.coraza||0)<5){T.f.coraza=(T.f.coraza||0)+1;yield {ev:'contador',c:T.id,k:'Coraza'}}
   if(A.f.auras.Vampirismo)yield* curarM(E,A,real*.3);
   if(ene&&es(A,'Radagorn')&&A.f.gastadas&&A.f.gastadas.num===E.num&&A.f.gastadas.n>=2)yield* danarJ(E,q,real,{tipo:'efecto'});
   if(ene&&A.f.elemento===muestra.elem)yield* danarJ(E,q,real,{tipo:'efecto'});
   if(es(A,'Nagunko')&&vivo())yield* maldecir(E,T,'Veneno');
   if(ene&&es(A,'Zarzavor')){if(vivo())yield* maldecir(E,T,'Veneno');if(A.f&&!A.f.letal)yield* curarM(E,A,real*.2)}
   if(ene&&A.f&&!A.f.letal&&es(A,'Pladyades'))yield* curarM(E,A,real*.5);
   if(ene&&es(A,'Skarvyn')&&A.r>=1&&!usado(E,A.id+':cola')){const o=mons(E,q).filter(m=>m!==T&&!m.f.letal),t=o.length?uno(E,o):vivo()?T:null;if(t&&(yield* maldecir(E,t,'Encadenado',{turnos:1})))usar(E,A.id+':cola')}
   if(ene&&vivo())yield* marcas(E,A,T,q,crit);
   if(ene&&A.f&&!A.f.letal){yield* saqueo(E,A,p);if(es(A,'Ferrokhar')&&A.r>=1&&(A.f.motor||0)<4){A.f.motor=(A.f.motor||0)+1;yield {ev:'contador',c:A.id,k:'Motor'}}
    if(es(A,'Zarkhul')&&A.r>=2&&usar(E,A.id+':ladron')){yield {ev:'efecto',c:A.id};yield* mana(E,q,-2);yield* mana(E,p,1)}}
   if(vivo()&&es(T,'Kaldrion')&&T.r>=1)yield* presion(E,T);
   if(ene&&A.f&&!A.f.letal&&es(A,'Lithorok')&&A.r>=2&&usar(E,A.id+':devora')){const [z]=vivo()?yield* elegir(E,p,'Lithorok: elige qué Reliquia de '+T.n+' destruir',equipadas(E,T),{ia:'danar'}):[];yield {ev:'efecto',c:A.id};if(z)yield* destruirR(E,z);yield* curarM(E,A,hpMax(E,A)*.2)}
   if(vivo()&&es(T,'Gorvath')&&T.r>=2&&(T.f.rabia||0)<3){T.f.rabia=(T.f.rabia||0)+1;yield {ev:'contador',c:T.id,k:'Rabia'}}
   if(ene&&es(T,'Pestalgor')&&T.r>=1&&usar(E,T.id+':pustulas',2)){yield {ev:'efecto',c:T.id};if(A.f&&!A.f.letal)yield* maldecir(E,A,'Veneno');const o=mons(E,p).filter(m=>m!==A&&!m.f.letal);if(o.length)yield* maldecir(E,uno(E,o),'Veneno')}
   if(ene&&es(T,'Gorumbak')&&T.r>=1&&mons(E,p).some(m=>!m.f.letal)&&usar(E,T.id+':hongos',3)){yield {ev:'efecto',c:T.id};yield* maldecir(E,uno(E,mons(E,p).filter(m=>!m.f.letal)),'Veneno')}
   if(vivo()&&es(T,'Drosarion')&&T.r>=1&&T.f.bulbos>0){T.f.bulbos--;yield {ev:'efecto',c:T.id};yield* curarM(E,T,50)}
   if(ene&&vivo()&&o.debilita)yield* maldecir(E,T,'Debilidad',{turnos:1});
   if(ene&&vivo()&&es(A,'Mortagar')&&A.r>=2)yield* maldecir(E,T,'Quemadura',{turnos:2});
   if(ene&&vivo()&&es(A,'Falcedrax')&&A.r>=1)yield* maldecir(E,T,'Sangrado',{turnos:2});
   if(ene&&vivo()&&lleva(E,A,'Squegox',1).length&&azar(E)<.6)yield* maldecir(E,T,'Encadenado');
   if(ene&&vivo()&&lleva(E,A,'Malakrath',1).length&&!usado(E,A.id+':pudre')&&(yield* maldecir(E,T,'Putrefacción')))usar(E,A.id+':pudre');
   if(vivo()&&lleva(E,A,'Frostward',1).length&&hp(E,A)<hpMax(E,A)*.5)yield* maldecir(E,T,'Congelación',{turnos:1});
   if(es(T,'Volcanus')&&T.r>=1)yield* maldecir(E,A,'Quemadura',{turnos:2});
   if(es(T,'Ofidrax')&&T.r>=1&&vivo()&&usar(E,T.id+':muda')){yield {ev:'efecto',c:T.id};yield* curarM(E,T,30);if(A.f&&!A.f.letal)yield* maldecir(E,A,'Veneno')}
   if(ene&&vivo()&&es(A,'Vanargand')&&A.r>=1&&usar(E,A.id+':escarcha')&&azar(E)<.4)yield* maldecir(E,T,'Congelación',{turnos:1});
   if(ene&&vivo()&&es(A,'Hrimgar')&&A.r>=2&&azar(E)<.5)yield* maldecir(E,T,'Congelación',{turnos:1});
   if(ene&&vivo()&&es(A,'Selendur')&&A.r>=1&&!usado(E,A.id+':agota')&&(yield* maldecir(E,T,'Agotamiento',{turnos:2})))usar(E,A.id+':agota');
   if(ene&&vivo()&&es(A,'Marekai')&&A.r>=1&&!usado(E,A.id+':agota')&&(yield* maldecir(E,T,'Agotamiento',{turnos:2})))usar(E,A.id+':agota');
   if(ene&&vivo()&&es(A,'Castor el Nórdico')&&A.r>=3&&poblado(E)>=5)yield* maldecir(E,T,'Encadenado');
   if(es(A,'Vesperak'))yield* curarJ(E,p,real*.5);
   if(ene&&es(A,'Carnathor')){if(vivo())yield* maldecir(E,T,'Sangrado',{turnos:2});if(A.r>=1&&sangra&&A.f&&!A.f.letal)yield* curarM(E,A,real*.5)}
   if(ene&&vivo()&&es(A,'Faelkor'))yield* maldecir(E,T,'Debilidad',{turnos:2});
   if(ene&&vivo()&&es(A,'Xenodactyl')&&A.r>=1&&!usado(E,A.id+':debilita')&&(yield* maldecir(E,T,'Debilidad',{turnos:1})))usar(E,A.id+':debilita');
   if(ene&&es(A,'Grand Pretorius')){if(A.r>=1&&vivo()&&!usado(E,A.id+':quebranta')&&(yield* maldecir(E,T,'Quebranto')))usar(E,A.id+':quebranta');if(A.r>=2)yield* danarJ(E,q,real*.5,{tipo:'efecto'})}
   if(ene&&crit&&vivo()&&es(A,'Ventharis')&&A.r>=1)yield* maldecir(E,T,'Sangrado',{turnos:2});
   if(ene&&vivo()&&es(A,'Doryan')&&A.r>=1&&!usado(E,A.id+':hilos')&&(yield* maldecir(E,T,'Sangrado',{turnos:2})))usar(E,A.id+':hilos');
   if(ene&&vivo()&&es(A,'Noctharion')&&A.r>=1&&!usado(E,A.id+':corte')&&(yield* maldecir(E,T,'Sangrado',{turnos:2})))usar(E,A.id+':corte');
   if(ene&&es(A,'Hirkanor')&&A.r>=2&&T.f&&usar(E,A.id+':martillo')){const l=equipadas(E,T);yield {ev:'efecto',c:A.id};for(const a of l)if(yield* destruirR(E,a))yield* mana(E,p,1);if(!l.length&&vivo())yield* maldecir(E,T,'Encadenado')}
   if(ene&&es(A,'Tectodón')&&A.r>=2&&usar(E,A.id+':coletazo')){yield {ev:'temblor',c:A.id};if(vivo())yield* maldecir(E,T,'Encadenado');const l=mons(E,q).filter(m=>m!==T&&!m.f.letal);
    if(l.length){const t=uno(E,l);yield* danarM(E,t,real*.5*Math.max(0,1+recibe(E,t)),{tipo:'efecto'});if(!t.f.letal)yield* maldecir(E,t,'Encadenado');if(moribundo(E,t))yield* destruir(E,t,{})}}
   if(ene&&A.f&&vivo()&&es(A,'Akravex'))yield* aguijon(E,A,T,p,q);
   if(ene&&A.f&&es(A,'Rapaxia')&&A.r>=3)yield* rapina(E,A,T,p);
   if(!ene){const [s]=tiene(E,1-p,'Seth',1);if(s){yield {ev:'efecto',c:s.id};yield* danarJ(E,p,real,{tipo:'efecto'});if(E.j[1-p].mazo.length&&usar(E,(1-p)+':discordia'))yield* robar(E,1-p,1)}}
   if(ene)yield* gamasil(E,A,p);
   if(ene)yield* filos(E,A,T,p,q,real,crit,volt,congelado,ardeT)}
  if(es(T,'Volcanus')&&vivo()&&usar(E,T.id+':incitar'))yield* incitar(E,T,q);
  if(T.f&&lleva(E,T,'Frostward').length&&usar(E,T.id+':hielo'))yield* maldecir(E,A,'Congelación',{turnos:2});
  else if(T.f&&T.f.auras.Gélida&&!lejos&&azar(E)<.5)yield* maldecir(E,A,'Congelación',{turnos:2});
  for(const [k,mal,x] of CASTIGO)if(!lejos&&T.f&&T.f.auras[k]&&A.f&&azar(E)<(k==='Espinas'&&tiene(E,q,'Cernaris',2).length?1:.5))yield* maldecir(E,A,mal,x);
  if(ene&&es(A,'Barakus')&&real>0&&(muestra.prov||def(T).clase==='Guardián')){const l=mons(E,q).filter(m=>m!==T);for(const m of l)yield* danarM(E,m,real*.25*(1+recibe(E,m)),{tipo:'efecto'});for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
  if(ene&&es(A,'Rey Galandur')&&A.r>=2&&real>0&&usar(E,A.id+':punos')){if(vivo())yield* maldecir(E,T,'Quemadura',{turnos:2});const l=mons(E,q).filter(m=>m!==T);if(l.length)yield {ev:'salto',c:T.id,a:l.map(m=>m.id),lava:true};for(const m of l)yield* danarM(E,m,real*.5*Math.max(0,1+recibe(E,m)),{tipo:'efecto'});for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
  if(ene&&es(A,'Aurokron')&&real>0){const l=mons(E,q).filter(m=>m!==T&&!m.f.letal);if(l.length&&usar(E,A.id+':aliento')){yield {ev:'salto',c:A.id,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,30)}}
  if(ene&&es(A,'Bastior')&&A.r>=1&&real>0){const l=mons(E,q).filter(m=>m!==T&&!m.f.letal);if(l.length){const t=uno(E,l);yield {ev:'salto',c:A.id,a:[t.id],mangual:true};yield* rafaga(E,[t],real*.5)}}
  if(ene&&es(A,'Krionthar')&&A.r>=2&&congelado&&real>0){const l=mons(E,q).filter(m=>m!==T&&!m.f.letal);if(l.length&&usar(E,A.id+':pisada')){yield {ev:'temblor',c:A.id};yield* rafaga(E,l,real)}}
  if(ene&&es(A,'Karvoth')&&A.r>=1&&real>0){const l=mons(E,q).filter(m=>m!==T&&!m.f.letal&&tiposMald(m));if(l.length&&usar(E,A.id+':fulminante')){yield {ev:'salto',c:A.id,a:l.map(m=>m.id)};yield* rafaga(E,l,40)}}
  if(ene&&es(A,'Bjornak')&&A.r>=2&&real>0){const l=mons(E,q).filter(m=>m!==T&&!m.f.letal);if(l.length){const t=uno(E,l);yield {ev:'salto',c:A.id,a:[t.id]};yield* rafaga(E,[t],malherido(E,A)?60:30)}}
  if(ene&&es(A,'Fulgoroth')&&A.r>=2&&real>0){const l=mezclar(E,mons(E,q).filter(m=>m!==T)).slice(0,2);if(l.length)yield {ev:'salto',c:T.id,a:l.map(m=>m.id)};for(const m of l)yield* danarM(E,m,real*.5*(1+recibe(E,m)),{tipo:'efecto'});for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
  if(ene&&real>0&&T.f&&es(T,'Petrauro')&&T.r>=2&&mons(E,p).length&&usar(E,T.id+':temblor')){yield {ev:'efecto',c:T.id};const l=mons(E,p),d=hpMax(E,T)*.1;for(const m of l)yield* danarM(E,m,d*(1+recibe(E,m)),{tipo:'efecto'});for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
  /* Lamento Encadenado Dorada: el otro enlazado recibe el mismo golpe */
  if(real>0&&T.f&&T.f.lazoN===E.num){const o=mons(E,q).find(m=>m.id===T.f.lazo&&m.f.lazoN===E.num&&m.f.lazo===T.id);if(o){yield {ev:'cadenas',a:[T.id,o.id],golpe:true};yield* danarM(E,o,entro,{tipo:'efecto'});if(moribundo(E,o))yield* destruir(E,o,{})}}
  if(roto){const l=mons(E,q).filter(m=>m!==T);if(l.length&&tiene(E,p,'Ursakar',2).length&&usar(E,p+':metralla',2)){yield {ev:'salto',c:T.id,a:l.map(m=>m.id),metralla:true};yield* rafaga(E,l,50)}}
  if(ene&&vivo()&&A.f&&es(A,'Doryan'))yield* maldecir(E,T,'Posesión');
  const corona=ene&&es(T,'Krisorax')&&T.r>=1&&usar(E,T.id+':corona',2);
  if(moribundo(E,T)){const ven=T.f.mald.Veneno?T.f.mald.Veneno.n:0,entero=hpMax(E,T),ardia=!!T.f.mald.Quemadura;if((yield* destruir(E,T,{}))){
   if(ven&&ene&&es(A,'Morvenox')&&A.r>=2&&mons(E,q).length){const t=uno(E,mons(E,q));if(A.f)yield {ev:'efecto',c:A.id};for(let i=0;i<ven&&t.f&&!(t.f.mald.Veneno&&t.f.mald.Veneno.n>=5);i++)yield* maldecir(E,t,'Veneno')}
   if(rebalsa&&!sobra){const l=mons(E,q).filter(m=>!m.f.letal);if(l.length){const t=uno(E,l);yield {ev:'salto',c:A.f?A.id:T.id,a:[t.id],agua:true,marea:true};yield* rafaga(E,[t],rebalsa)}else yield* danarJ(E,q,rebalsa,{tipo:'efecto'})}
   if(sobra){if(cae)usar(E,A.id+':descenso');yield* danarJ(E,q,sobra,{tipo:'efecto'})}if(A.f&&ene){if(juicio)yield* curarM(E,A,hpMax(E,A));if(brinco&&E.turno===p){A.f.extra++;yield {ev:'efecto',c:A.id}}if(picada&&E.turno===p){A.f.extra++;yield {ev:'efecto',c:A.id}}yield* alMatar(E,A,p,q,entero,ardia,congelado);yield* usurpar(E,A,T,p)}}}
  if(T.f&&T.f.auras.Contraataque&&A.f&&!lejos&&!acecho){yield {ev:'contra',c:T.id};{const d=yield* danarM(E,A,Math.max(0,red(atk(E,T)*factor(E,T,A,false,true))-merma(A)),{tipo:'contra',rel:relacion(elem(T),elem(A))});if(A.f&&es(A,'Terragor')&&A.r>=2)usar(E,A.id+':mole');if(ene&&T.f&&!T.f.letal&&es(T,'Pladyades'))yield* curarM(E,T,d*.5)}
   if(moribundo(E,A)&&(yield* destruir(E,A,{}))&&ene&&T.f&&es(T,'Kobaltion')&&T.r>=2)yield* mana(E,q,3)}
  if(evitado>=1&&A.f){if(evitado>=2&&ene)yield* maldecir(E,A,'Encadenado',{turnos:2});yield* rafaga(E,[A],40)}
  if(puas&&A.f){yield {ev:'salto',c:T.id,a:[A.id]};yield* rafaga(E,[A],50)}
  /* Contragolpe Ígneo Secreta: el atacante recibe el mismo daño que causó */
  if(ene&&real>0&&A.f&&E.partida[q+':contragolpe']>=E.num){yield {ev:'salto',c:T.id,a:[A.id],lava:true,reflejo:true};yield* danarM(E,A,real,{tipo:'efecto'});if(moribundo(E,A))yield* destruir(E,A,{})}
  if(corona&&A.f){yield {ev:'salto',c:T.id,a:[A.id],pua:true};yield* azota(E,[A],40,'Sangrado',{turnos:2})}
  if(escudoP&&real>0&&A.f){yield {ev:'salto',c:T.id,a:[A.id],pua:true};yield* rafaga(E,[A],escudoP)}
  /* Quelodron Dorada y Nevaskar Dorada */
  if(ene&&real>0&&T.f&&!T.f.letal&&es(T,'Quelodron')&&T.r>=2&&usar(E,T.id+':marejada')){const l=mons(E,p).filter(m=>!m.f.letal);if(l.length){yield {ev:'salto',c:T.id,a:l.map(m=>m.id),pua:true};yield* rafaga(E,l,40)}}
  if(hombreras&&real>0&&A.f&&!A.f.letal&&usar(E,T.id+':hombreras')){yield {ev:'salto',c:T.id,a:[A.id],pua:true};yield* azota(E,[A],40,'Agotamiento',{turnos:1})}
  if(puasF&&real>0&&A.f){yield {ev:'salto',c:T.id,a:[A.id]};yield* rafaga(E,[A],puasF)}
  yield* sigiloso(E,A,ene)}
 /* Rakauro Dorada: cada ataque que sobrevive enciende otro tatuaje */
 if(T&&ene&&T.f&&!T.f.letal&&es(T,'Rakauro')&&T.r>=2&&(T.f.tatuajes||0)<3){T.f.tatuajes=(T.f.tatuajes||0)+1;T.f.hierro=(T.f.hierro||0)+20;yield {ev:'efecto',c:T.id}}
 /* Halkyron Dorada: un misil al enemigo que otro de los suyos acaba de atacar */
 if(T&&ene&&T.f&&!T.f.letal){const h=tiene(E,p,'Halkyron',2).find(h=>h!==A&&!h.f.letal);if(h&&usar(E,p+':apoyo',3)){yield {ev:'salto',c:h.id,a:[T.id],misil:true};yield* rafaga(E,[T],40)}}
 if(T&&ene&&T.f&&!T.f.letal)for(const v of marcadores(E,T,3))if(v!==A&&v.f&&T.f&&usar(E,p+':astral',2)){yield {ev:'salto',c:v.id,a:[T.id],flecha:true};yield* rafaga(E,[T],atk(E,v))}
 if(crit&&A.f){for(const z of lleva(E,A,'Kristalyon',1))if((z.f.fragmentos||0)<3){z.f.fragmentos=(z.f.fragmentos||0)+1;yield {ev:'contador',c:z.id,k:'Fragmentos'}}
  if(T&&ene&&lleva(E,A,'Kristalyon',2).length){const l=mons(E,q).filter(m=>m!==T&&!m.f.letal);if(l.length&&usar(E,A.id+':descarga')){yield {ev:'salto',c:A.id,a:l.map(m=>m.id)};yield* rafaga(E,l,40)}}}
 if(crit&&A.f&&es(A,'Akagetsu')&&A.r>=2&&E.turno===p&&usar(E,A.id+':filo')){A.f.extra++;yield {ev:'efecto',c:A.id}}
 if(crit&&A.f&&es(A,'Skarvyn')&&E.turno===p){if(A.r>=2&&usar(E,A.id+':chispa',2))yield* mana(E,p,1);
  if(A.f&&A.f.relampago===E.num){const l=mons(E,1-p).filter(m=>m!==T&&!m.f.letal);if(l.length){const t=uno(E,l);yield {ev:'salto',c:A.id,a:[t.id]};yield* rafaga(E,[t],60)}}}
 if(crit&&A.f){
  if(lleva(E,A,'Fuerza Nebular',2).length&&usar(E,A.id+':nebula',2))yield* mana(E,p,2);
  if(lleva(E,A,'Fuerza Nebular',3).length&&usar(E,p+':nebulaD')){yield {ev:'efecto',c:A.id};for(let i=0;i<2;i++)yield* golpe(E,A,null,{mult:.5,critico:false})}
  if(A.f&&es(A,'Arcana')&&A.r>=3&&mons(E,1-p).some(m=>atacable(E,m))&&usar(E,A.id+':todos')){yield {ev:'efecto',c:A.id};for(const m of mons(E,1-p))if(m.f&&atacable(E,m))yield* golpe(E,A,m,{critico:false})}
  if(A.f&&E.turno===p&&E.j[p].mazo.length&&lleva(E,A,'Voltaryon',2).length&&usar(E,p+':disco'))yield* robar(E,p,1)}}
/* Reliquias que actúan cuando su portador daña a un enemigo con un ataque */
function* filos(E,A,T,p,q,real,crit,volt,congelado,ardeT){const vivo=()=>T.f&&!T.f.letal,con=(n,r=0)=>A.f&&lleva(E,A,n,r).length>0,una=(k,m=1)=>usar(E,A.id+k,m),otros=()=>mezclar(E,mons(E,q).filter(m=>m!==T&&!m.f.letal));
 if(con('Hemorrath',1)){yield* curarM(E,A,real*.2);yield* curarJ(E,p,real*.2)}
 if(con('Umbrakar')&&E.j[q].mana>0&&una(':umbra')){yield* mana(E,q,-1);yield* mana(E,p,1)}
 if(con('Azurfang',1)&&una(':marejada'))yield* mana(E,p,1);
 if(con('Azurfang',2)&&vivo()&&!aSalvo(E,T)&&Object.keys(T.f.auras).length&&una(':disipa'))for(const k of Object.keys(T.f.auras)){quitarAura(T,k);yield {ev:'disipar',c:T.id,k}}
 if(con('Magmaryx')&&vivo())yield* maldecir(E,T,'Quemadura',{turnos:2});
 if(con('Hemorrath')&&vivo())yield* maldecir(E,T,'Sangrado',{turnos:2});
 if(volt&&vivo())yield* maldecir(E,T,'Encadenado');
 if(con('Umbrakar',1)&&vivo()&&!usado(E,A.id+':mudez')&&(yield* maldecir(E,T,'Silencio',{turnos:1})))una(':mudez');
 if(con('Heliondra',1)&&una(':flechaSolar'))yield* danarJ(E,q,real*.4,{tipo:'efecto'});
 if(con('Hemorrath',3)&&vivo()&&!aSalvo(E,T)&&hp(E,T)<=hpMax(E,T)*.3&&una(':ejecuta')){yield {ev:'efecto',c:A.id};T.f.dano=hpMax(E,T);T.f.letal=true}
 if(con('Voltaryon',1)&&crit&&una(':rebote',2)){const [t]=otros();if(t){yield {ev:'salto',c:T.id,a:[t.id]};yield* rafaga(E,[t],real*.6)}else yield* danarJ(E,q,real*.6,{tipo:'efecto'})}
 if(con('Hidrolanza')&&elem(A)==='Agua')yield* danarJ(E,q,real,{tipo:'efecto'});
 if(con('Hidrolanza',3)&&otros().length&&una(':torbellino')){const l=otros();yield {ev:'salto',c:A.id,a:l.map(m=>m.id),agua:true};yield* rafaga(E,l,real*(elem(A)==='Agua'?1:.5))}
 if(con('Magmaryx',2)&&otros().length&&una(':latigo')){const l=otros().slice(0,2),f=l.map(m=>m.f);yield {ev:'salto',c:A.id,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,real*.5);for(const [i,m] of l.entries())if(m.f&&m.f===f[i])yield* maldecir(E,m,'Quemadura',{turnos:2})}
 /* Reliquias de jefe */
 if(con('Zarcelion',2)&&vivo()&&!usado(E,A.id+':raicesS')&&(yield* maldecir(E,T,'Encadenado',{turnos:1})))usar(E,A.id+':raicesS');
 if(con('Behemor',1)&&vivo()&&una(':brasero'))yield* (ardeT?danarM(E,T,50*Math.max(0,1+recibe(E,T)),{tipo:'efecto'}):maldecir(E,T,'Quemadura',{turnos:2}));
 if(con('Skaldryx',1)&&vivo()&&una(':flechaDoble'))yield* (T.f.mald.Quemadura?maldecir(E,T,'Congelación',{turnos:1}):maldecir(E,T,'Quemadura',{turnos:2}));
 if(con('Skaldryx',2)&&otros().length&&una(':cuerda')){const l=otros().slice(0,2);yield {ev:'salto',c:T.id,a:l.map(m=>m.id)};yield* rafaga(E,l,real*.6)}
 if(con('Basilyth')&&vivo())yield* maldecir(E,T,'Veneno');
 if(con('Glacivorn',1)&&vivo()&&!usado(E,A.id+':helada')&&(yield* maldecir(E,T,'Congelación',{turnos:1})))una(':helada');
 if(con('Quebramar',2)&&vivo()&&!usado(E,A.id+':quebranto')&&(yield* maldecir(E,T,'Agotamiento',{turnos:2})))una(':quebranto');
 if(con('Corsarion',1)&&vivo()&&!aSalvo(E,T)&&Object.keys(T.f.auras).length&&una(':abordaje'))yield* robarAura(E,A,T);
 if(con('Regalux',1)&&!usado(E,A.id+':gracia',2)){const l=heridos(E,p).filter(m=>m!==A);if(l.length){una(':gracia',2);yield* curarM(E,uno(E,l),40)}}
 if(congelado&&con('Glacivorn',2)&&otros().length&&una(':astillas',2)){const l=otros();yield {ev:'salto',c:T.id,a:l.map(m=>m.id),metralla:true};yield* rafaga(E,l,real*.5)}
 if(con('Regalux',3)&&otros().length&&una(':estallidoReal')){const l=otros();yield {ev:'salto',c:A.id,a:l.map(m=>m.id),estrella:true};for(const m of l)if(!aSalvo(E,m))for(const k of Object.keys(m.f.auras)){quitarAura(m,k);yield {ev:'disipar',c:m.id,k}}yield* rafaga(E,l,50)}}
/* Corsarion Rara: el Aura pasa al portador con lo que le quede; si estaba por terminar, dura hasta el final del turno rival */
function* robarAura(E,A,T){const k=uno(E,Object.keys(T.f.auras)),v={...T.f.auras[k]};quitarAura(T,k);yield {ev:'disipar',c:T.id,k};
 if(!(yield* aura(E,A,k,v.exp!=null?{exp:Math.max(v.exp,E.num+1)}:{})))return;const w=A.f&&A.f.auras[k];if(!w)return;if(v.exp==null)delete w.exp;for(const x of ['n','hp'])if(v[x]!=null)w[x]=Math.max(w[x]||0,v[x])}
/* Maldiciones que ponen al golpear los monstruos del lote 1 de jefes */
/* Grizzak: mana al dañar al jugador y carta robada con el Saqueo */
function* saqueo(E,A,p,dir){if(!A.f||!es(A,'Grizzak'))return;if(dir&&A.r>=1&&usar(E,A.id+':botin'))yield* mana(E,p,1);if(A.f.saqueo===E.num){A.f.saqueo=0;if(E.j[p].mazo.length)yield* robar(E,p,1)}}
function* marcas(E,A,T,q,crit){const una=function*(k,mal,o){if(!usado(E,A.id+k)&&(yield* maldecir(E,T,mal,o)))usar(E,A.id+k)};
 if(es(A,'Espinarok')&&A.r>=1)yield* maldecir(E,T,'Sangrado',{turnos:2});
 if(es(A,'Krokthul')&&A.r>=2&&!usado(E,A.id+':presa')){const ya=!!T.f.mald.Sangrado,a=yield* maldecir(E,T,'Sangrado',{turnos:2}),b=ya&&(yield* maldecir(E,T,'Encadenado',{turnos:1}));if(a||b)usar(E,A.id+':presa')}
 if(crit&&es(A,'Raigorn')&&A.r>=2)yield* una(':zarpa','Encadenado',{turnos:1});
 if(es(A,'Serkator')&&A.r>=1&&!usado(E,A.id+':aguijon')&&(yield* maldecir(E,T,'Veneno'))){usar(E,A.id+':aguijon');yield* maldecir(E,T,'Veneno')}
 if(es(A,'Azgareth')&&A.r>=1)yield* maldecir(E,T,'Putrefacción',{turnos:2});
 if(es(A,'Vorhalt')&&A.r>=2)yield* una(':mando','Quebranto',{turnos:2});
 if(es(A,'Brasgorn')&&A.r>=1)yield* una(':lava','Quemadura',{turnos:2})}
/* Grand Pretorius Secreta: entra desde la mano después de un ataque directo, si q no controla monstruos */
function* guardia(E,q){const j=E.j[q],c=j.mano.find(c=>c.n==='Grand Pretorius'&&c.r>=3);
 if(!c||j.caido||mons(E,q).length||!(yield* siNo(E,q,'Grand Pretorius: ¿invocarlo sin pagar mana y aplicar Quebranto a todos los enemigos?',c))||!sacar(j.mano,c))return;
 yield* invocar(E,c,q);for(const m of mons(E,1-q))yield* maldecir(E,m,'Quebranto')}
/* Akravex: Sangrado, parálisis y duplicación de Venenos, en ese orden */
function* aguijon(E,A,T,p,q){const n=()=>T.f&&T.f.mald.Veneno?T.f.mald.Veneno.n:0;
 if(A.r>=1&&n()>=2)yield* maldecir(E,T,'Sangrado',{turnos:2});
 if(A.r>=2&&n()>=3&&!usado(E,A.id+':paraliza')&&(yield* maldecir(E,T,'Encadenado')))usar(E,A.id+':paraliza');
 const v=n();if(A.r<3||!v||v<5&&T.f.auras.Protección||!usar(E,p+':akravex'))return;
 yield {ev:'efecto',c:A.id};for(let i=Math.min(5,2*v)-v;i>0;i--)yield* maldecir(E,T,'Veneno');
 if(n()>=5){yield* danarM(E,T,hpMax(E,T)*.05*n(),{tipo:'veneno'});yield* trasVeneno(E,q)}}
/* Rapaxia Secreta: arrebata una Reliquia al enemigo dañado o roba 1 carta */
function* rapina(E,A,T,p){const j=E.j[p],l=T.f?equipadas(E,T):[];if(usado(E,A.id+':rapina'))return;
 if(!l.length){if(j.mazo.length){usar(E,A.id+':rapina');yield {ev:'efecto',c:A.id};yield* robar(E,p,1)}return}
 if(!libres(j.a))return;
 const [c]=yield* elegir(E,p,'Rapaxia: puedes arrebatarle una Reliquia y equiparla',l,{min:0,ia:'tomar'});
 if(c){usar(E,A.id+':rapina');yield {ev:'efecto',c:A.id};E.j[T.f.de].a[c.f.pos]=null;yield* equipar(E,c,p,A)}}
function* gamasil(E,A,p){if(A.f&&es(A,'Gamasil')&&A.r>=2&&E.j[p].mazo.length&&!usado(E,A.id+':robo')&&(yield* siNo(E,p,'Gamasil: ¿robar 1 carta? Si es de Agua se invoca gratis.',A,E.j[p].mazo.length>4))){usar(E,A.id+':robo');yield* robar(E,p,1,c=>elem(c)==='Agua'&&c.n!=='Gamasil')}}
function* trasDirecto(E,A,p,q){if(es(A,'Nagunko'))yield* venenoJ(E,q);yield* gamasil(E,A,p);
 if(elem(A)==='Natura'&&tiene(E,p,'Roruk',2).length&&!usado(E,p+':roruk')){const j=E.j[p],l=j.tumba.filter(c=>!esMon(c));
  const [c]=yield* elegir(E,p,'Roruk: devuelve un Hechizo o Reliquia a tu mazo para robar 1 carta',l,{min:0,ia:'tomar'});
  if(c){usar(E,p+':roruk');sacar(j.tumba,c);j.mazo.push(c);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:c.id};yield* robar(E,p,1)}}}
/* Seth Dorada: se queda con el enemigo que destruyó */
function* usurpar(E,A,T,p){if(!A.f||!es(A,'Seth')||A.r<2||T.f||T.gen||usado(E,A.id+':usurpa')||!libres(E.j[p].m)||!E.j.some(j=>j.tumba.includes(T)))return;usar(E,A.id+':usurpa');yield {ev:'efecto',c:A.id};yield* revivir(E,T,p,.5)}
/* entero: HP máximo que tenía el destruido */
function* alMatar(E,A,p,q,entero,ardia,helado){const j=E.j[p];
 if(A.f&&lleva(E,A,'Vendavia',2).length)A.f.vendaval=E.num;
 if(A.f&&lleva(E,A,'Belikorn',2).length&&mons(E,p).length>1&&usar(E,A.id+':grito')){yield {ev:'efecto',c:A.id};for(const m of mons(E,p))if(m!==A)animo(E,m,20)}
 if(A.f&&es(A,'Nemeroth')&&A.r>=2){if((A.f.orgullo||0)<3){A.f.orgullo=(A.f.orgullo||0)+1;yield {ev:'contador',c:A.id,k:'Orgullo'}}for(const m of mons(E,q))yield* maldecir(E,m,'Agotamiento',{turnos:1})}
 if(lleva(E,A,'Umbrakar',2).length&&E.j[q].mano.length&&usar(E,A.id+':olvido'))yield* descartar(E,q,uno(E,E.j[q].mano));
 if(A.f&&lleva(E,A,'Drakzar',2).length)yield* aura(E,A,'Furia',{exp:E.num});
 if(!A.f)return;
 if(lleva(E,A,'Corsarion',2).length&&usar(E,A.id+':presaRica')){if(j.mazo.length)yield* robar(E,p,1);yield* mana(E,p,1)}
 if(lleva(E,A,'Quebramar',3).length&&usar(E,A.id+':tesoro')){const [t]=yield* elegir(E,p,'Quebramar: elige qué Reliquia recuperas de tu cementerio',j.tumba.filter(esRel),{ia:'tomar'});if(t&&sacar(j.tumba,t)){j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}yield* mana(E,p,1)}
 if(helado){const z=lleva(E,A,'Glacivorn',3).sort((a,b)=>(a.f.ventisca||0)-(b.f.ventisca||0))[0];if(z&&usar(E,A.id+':ventisca')){if((z.f.ventisca||0)<4){z.f.ventisca=(z.f.ventisca||0)+1;yield {ev:'contador',c:z.id,k:'Ventisca'}}if(E.turno===p)A.f.extra++}}
 if(!A.f)return;
 if(es(A,'Aeronyx')&&A.r>=2&&usar(E,A.id+':vientoCaza')){yield {ev:'efecto',c:A.id};if(E.turno===p)A.f.extra++;for(const m of mons(E,p))if(m!==A)yield* aura(E,m,'Evasión',{exp:finRival(E,p,1)})}
 if(es(A,'Drosarion')&&A.r>=2&&usar(E,A.id+':digestion')){yield* bulbos(E,A,1);if((A.f.fibra||0)<3){A.f.fibra=(A.f.fibra||0)+1;A.f.hpX+=40;yield {ev:'crece',c:A.id,n:40}}}
 if(lleva(E,A,'Behemor',2).length&&usar(E,A.id+':voraz')){const l=mons(E,q).filter(m=>!m.f.letal);if(l.length){yield {ev:'salto',c:A.id,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,60)}if(!A.f)return;yield* curarM(E,A,hpMax(E,A)*.2)}
 if(es(A,'Espinarok')){A.f.mato=E.num;if(A.f.caza===E.num&&E.turno===p){A.f.extra++;yield {ev:'efecto',c:A.id}}}
 const otro=()=>{const l=mons(E,q).filter(m=>!m.f.letal);return l.length?uno(E,l):null};
 if(es(A,'Cindralok')&&A.r>=1){const t=otro();if(t){yield {ev:'salto',c:A.id,a:[t.id],alma:true};yield* azota(E,[t],50,'Quemadura',{turnos:2})}if(!A.f)return}
 if(es(A,'Tauroskar')&&A.r>=2&&usar(E,A.id+':rotas')){yield {ev:'efecto',c:A.id};if(E.turno===p)A.f.extra++;const t=otro();if(t)yield* maldecir(E,t,'Congelación',{turnos:1})}
 if(es(A,'Leviatrón')&&A.r>=2&&usar(E,A.id+':reactor')){yield {ev:'efecto',c:A.id};yield* mana(E,p,2);yield* curarM(E,A,hpMax(E,A)*.2)}
 if(es(A,'Jotunvar')&&A.r>=2&&!usado(E,A.id+':frio')){const t=otro();if(t&&(yield* maldecir(E,t,'Congelación',{turnos:1})))usar(E,A.id+':frio')}
 if(es(A,'Karvoth')&&A.r>=2&&usar(E,A.id+':robada')){yield* curarM(E,A,hpMax(E,A)*.3);yield* aura(E,A,'Vampirismo')}
 if(es(A,'Grizzak')&&A.r>=1&&usar(E,A.id+':botin'))yield* mana(E,p,1);
 if(es(A,'Brasgorn')&&A.r>=2&&usar(E,A.id+':cuernos'))yield* mana(E,p,2);
 if(es(A,'Osgorath')&&A.r>=2&&ardia)yield* danarJ(E,q,atk(E,A)*.5,{tipo:'efecto'});
 if(es(A,'Thanakar')&&A.r>=1&&libres(j.m)&&usar(E,A.id+':devora'))yield* esqueleto(E,p);
 if(es(A,'Fenrath')&&A.r>=2&&!usado(E,A.id+':rastro')){const [t]=yield* elegir(E,p,'Fenrath: elige qué monstruo de costo 4 o menos recuperas a tu mano',j.tumba.filter(c=>esMon(c)&&def(c).costo<=4),{ia:'tomar'});if(t){usar(E,A.id+':rastro');sacar(j.tumba,t);j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}}
 if(es(A,'Meltus')&&A.r>=2)yield* curarJ(E,p,50);
 if(es(A,'Aquilor')&&A.r>=2&&E.turno===p&&usar(E,A.id+':garras')){A.f.extra++;yield {ev:'efecto',c:A.id};if(j.mazo.length)yield* robar(E,p,1)}
 if(lleva(E,A,'Malakrath',2).length){yield {ev:'festin',c:A.id};yield* curarM(E,A,hpMax(E,A)*.3);yield* danarJ(E,q,entero*.3,{tipo:'efecto'})}
 if(lleva(E,A,'Squegox').length&&usar(E,A.id+':squegox',2))yield* mana(E,p,2);
 if(es(A,'Kobaltion')&&A.r>=2)yield* mana(E,p,3);
 if(lleva(E,A,'Valkirius',1).length)yield* curarM(E,A,40);
 if(es(A,'Castor el Nórdico')&&A.r>=1)yield* curarM(E,A,hpMax(E,A)*.2);
 if(es(A,'Magmarius')&&A.r>=2){const l=mons(E,q).filter(m=>m.f.mald.Quemadura);if(l.length){yield {ev:'salto',c:A.id,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,60);if(!A.f)return}}
 if(!A.f)return;if(A.f.siega)yield* danarJ(E,q,50,{tipo:'efecto'});
 if(es(A,'Akagetsu'))yield* aura(E,A,'Frenesí',{exp:finTurnos(E,p,2)});
 if(es(A,'Mortagar'))yield* esqueleto(E,p);
 if(es(A,'Tsunagor')&&A.r>=2&&usar(E,A.id+':furor',2)){A.f.extra++;yield {ev:'efecto',c:A.id}}
 if(es(A,'Rapaxia')&&A.r>=1&&usar(E,A.id+':caza')){yield* aura(E,A,'Sigilo');yield* mana(E,p,1)}
 if(es(A,'Barakus')&&A.r>=3&&libres(j.a)&&!usado(E,A.id+':equipo')){const l=[...j.tumba.filter(esRel),...ordenado(j.mazo.filter(esRel))];
  const [c]=yield* elegir(E,p,'Barakus: equípale una Reliquia de tu cementerio o mazo',l,{min:0,ia:'tomar'});
  if(c){usar(E,A.id+':equipo');if(sacar(j.mazo,c))mezclar(E,j.mazo);else sacar(j.tumba,c);yield* equipar(E,c,p,A)}}
 if(es(A,'Vanargand')&&A.r>=3)yield* cadena(E,A);
 if(es(A,'Noctharion')&&A.r>=2&&(A.f.almas||0)<4){A.f.almas=(A.f.almas||0)+1;if(A.f.mald.Putrefacción)A.f.dano+=30;yield {ev:'contador',c:A.id,k:'Almas'}}
 if(es(A,'Aldebrand')&&A.r>=1){yield {ev:'efecto',c:A.id};yield* curarJ(E,p,60);for(const m of mons(E,p))yield* limpiarUna(E,m,p)}
 if(es(A,'Arkael')&&A.r>=3&&libres(j.m)&&!usado(E,A.id+':alba')){const [t]=yield* elegir(E,p,'Arkael: elige qué monstruo revivir',j.tumba.filter(c=>esMon(c)&&c.n!=='Arkael'),{ia:'revivir'});
  if(t){usar(E,A.id+':alba');yield {ev:'efecto',c:A.id};if(yield* revivir(E,t,p,.5))yield* aura(E,t,'Escudo',{n:2})}}
 if(es(A,'Ignadón')&&A.r>=2&&mons(E,q).length&&usar(E,A.id+':explosion')){const l=mons(E,q),n=atk(E,A)*.5;yield {ev:'efecto',c:A.id};
  for(const t of l)yield* danarM(E,t,n*(1+recibe(E,t)),{tipo:'efecto'});for(const t of l)yield* maldecir(E,t,'Quemadura',{turnos:2});for(const t of l)if(moribundo(E,t))yield* destruir(E,t,{})}
 if(es(A,'Drakocias')&&A.r>=2&&mons(E,q).length){const t=uno(E,mons(E,q));if(t.f.mald.Congelación)yield* destruir(E,t,{});else yield* maldecir(E,t,'Congelación',{turnos:2})}}
/* Drosarion: hasta 3 Bulbos */
function* bulbos(E,m,n){const v=Math.min(3,(m.f.bulbos||0)+n);if(v===(m.f.bulbos||0))return;const k=v-(m.f.bulbos||0);m.f.bulbos=v;yield {ev:'contador',c:m.id,k:'Bulbos',n:k}}
/* Cepo Infernal Dorada: el primero que ataca cae en él. Devuelve true si ya no puede atacar */
function* cepo(E,A){const k=1-A.f.de+':cepo';if(E.partida[k]!==E.num)return false;E.partida[k]=0;yield {ev:'cepo',c:A.id};yield* danoHechizo(E,[A],160);return !A.f||!!E.fin||E.j[0].caido||E.j[1].caido}
/* Un ataque completo. Después pueden asistir los aliados con Aura de Asistencia, contra el mismo objetivo */
function* atacar(E,A,t){const p=A.f.de;if(yield* cepo(E,A))return;
 /* Araknyss Dorada: la trampa salta antes del ataque */
 if(venenosDe(A))for(const z of tiene(E,1-p,'Araknyss',2)){if(!venenosDe(A)||!usar(E,z.id+':seda'))continue;yield {ev:'salto',c:z.id,a:[A.id],seda:true};yield* azota(E,[A],50,'Veneno');if(!A.f||E.fin||E.j[0].caido||E.j[1].caido)return}
 const o=yield* embestir(E,A,t);if(o)yield* asistir(E,A,p,o);yield* sobrecarga(E,A,p);yield* sombra(E,A,p,o);yield* flechas(E,A,p);yield* gemelas(E,A,p,o);yield* segundoTajo(E,A,p,o);yield* hojas(E,A,p);yield* espiritu(E,A,p);yield* martillo(E,A,p,o);yield* plenitud(E,A)}
/* Thordrim Rara: el segundo martillo golpea a otro enemigo */
function* martillo(E,A,p,o){if(!o||!seguimos(E,A)||!es(A,'Thordrim')||A.r<1||usado(E,A.id+':gemelo'))return;const l=mons(E,1-p).filter(m=>atacable(E,m)&&(o==='J'||m!==o.c));if(!l.length)return;usar(E,A.id+':gemelo');yield {ev:'efecto',c:A.id};yield* golpe(E,A,uno(E,l),{mult:.6})}
/* Garrakesh Rara: el espíritu golpea después del ataque */
function* espiritu(E,A,p){const l=mons(E,1-p);if(!l.length||!seguimos(E,A)||!lleva(E,A,'Garrakesh',1).length||!usar(E,A.id+':espiritu'))return;const t=uno(E,l);yield {ev:'salto',c:A.id,a:[t.id],espiritu:true};yield* azota(E,[t],atk(E,A)*.5,'Sangrado',{turnos:2})}
/* Rey Galandur Común: una sola vez mientras siga en el campo, si el rival tiene más monstruos */
function* coleras(E){for(const p of [0,1])for(const m of tiene(E,p,'Rey Galandur')){if(m.f.rey||m.f.letal||mons(E,1-p).length<=mons(E,p).length)continue;const n=m.f.hpB,sana=!m.f.mald.Putrefacción;m.f.rey=1;m.f.hpX+=n;if(!sana)m.f.dano+=n;yield {ev:'colera',c:m.id,n};if(sana)yield* savia(E,p)}}
/* Pladyades: si termina su ataque con todo su HP, da mana a su dueño */
function* plenitud(E,A){if(A.f&&!A.f.letal&&es(A,'Pladyades')&&A.f.dano<=0){yield {ev:'efecto',c:A.id};yield* mana(E,A.f.de,2)}}
/* Pladyades Secreta: siete estrellas; cada una elige objetivo al salir */
function* estrellas(E,p){const q=1-p,m=tiene(E,p,'Pladyades',3).filter(m=>m.f.dano<=0).sort((a,b)=>atk(E,b)-atk(E,a))[0];if(!m||E.j[p].mana<3||usado(E,p+':estrellas'))return;const n=red(atk(E,m)*.2);
 if(!(yield* siNo(E,p,'Pladyades: ¿pagar 3 de mana para lanzar 7 estrellas? Cada una causa '+n+' de daño a un enemigo al azar.',m)))return;
 usar(E,p+':estrellas');yield* mana(E,p,-3);yield {ev:'constelacion',c:m.id};
 for(let i=0;i<7&&!E.j[q].caido;i++){const l=mons(E,q),t=l.length?uno(E,l):null;yield {ev:'estrella',c:m.id,t:t&&t.id,j:q,i};const d=t?yield* danarM(E,t,n*Math.max(0,1+recibe(E,t)),{tipo:'efecto'}):yield* danarJ(E,q,n,{tipo:'efecto'});if(m.f&&!m.f.letal&&es(m,'Pladyades'))yield* curarM(E,m,d*.5);if(t&&moribundo(E,t))yield* destruir(E,t,{})}
 yield {ev:'constelacionFin',c:m.id}}
const seguimos=(E,A)=>A.f&&!A.f.letal&&!E.j[0].caido&&!E.j[1].caido;
/* Noctharion Secreta: tras atacar a un enemigo, golpea al jugador rival y cura al suyo */
function* sombra(E,A,p,o){if(!o||o==='J'||o.f.de===p||!seguimos(E,A)||!es(A,'Noctharion')||A.r<3||!usar(E,A.id+':sombra'))return;const j=E.j[1-p],a=j.hp;
 yield {ev:'efecto',c:A.id};yield* golpe(E,A,null,{mult:.7});yield* curarJ(E,p,a-j.hp)}
/* Ventharis Secreta: 3 flechas sueltas; cada una elige objetivo al salir */
function* flechas(E,A,p){if(!seguimos(E,A)||!es(A,'Ventharis')||A.r<3||usado(E,p+':flechas'))return;
 for(let i=0;i<3;i++){if(!seguimos(E,A))return;const l=objetivos(E,A);if(!mons(E,1-p).length)l.push(null);if(!l.length)return;if(!i){usar(E,p+':flechas');yield {ev:'efecto',c:A.id}}yield* golpe(E,A,uno(E,l),{mult:.5})}}
/* Drakzar Rara: segundo golpe al mismo objetivo, o a otro si ya no está */
function* gemelas(E,A,p,o){if(!seguimos(E,A)||A.f.mald.Confusión||!lleva(E,A,'Drakzar',1).length)return;const r=Math.max(...lleva(E,A,'Drakzar',1).map(a=>a.r)),l=objetivos(E,A);
 if(!mons(E,1-p).length)l.push(null);if(!l.length||r<2&&!usar(E,A.id+':gemelas'))return;
 const T=o&&o!=='J'&&o.c.f===o.f&&l.includes(o.c)?o.c:uno(E,l);yield {ev:'efecto',c:A.id};yield* golpe(E,A,T,r>=3?{mult:.8}:{mult:.4,critico:false})}
/* Kolossar Dorada: otro ataque al mismo enemigo si sigue en pie */
function* segundoTajo(E,A,p,o){if(!o||o==='J'||o.f.de===p||o.c.f!==o.f||!seguimos(E,A)||!es(A,'Kolossar')||A.r<2||!listo(A)||A.f.mald.Confusión||usado(E,A.id+':segundo')||!objetivos(E,A).includes(o.c))return;
 const contra=o.f.auras.Contraataque&&red(atk(E,o.c)*factor(E,o.c,A,false,true))>=hp(E,A);if(!(yield* siNo(E,p,'Kolossar: ¿atacar otra vez a '+o.c.n+'?',A,!contra)))return;usar(E,A.id+':segundo');yield {ev:'efecto',c:A.id};yield* golpe(E,A,o.c)}
/* Efectos que se pagan al iniciar la batalla: el dueño decide si usarlos */
function* arengas(E,p){const q=1-p,j=E.j[p],puede=(m,n)=>m.f&&!m.f.letal&&j.mana>=n&&listo(m)&&!poseido(E,m),hay=()=>mons(E,q).length>0;
 {const v=tiene(E,p,'Vorhalt',3)[0];if(v&&j.mana>=3&&!usado(E,p+':corona')&&(yield* siNo(E,p,'Vorhalt: ¿pagar 3 de mana para que todos tus monstruos ganen Furia y él ataque 1 vez más?',v))){usar(E,p+':corona');yield* mana(E,p,-3);yield {ev:'efecto',c:v.id};v.f.extra++;for(const m of mons(E,p))yield* aura(E,m,'Furia',{exp:E.num})}}
 for(const m of tiene(E,p,'Bjornak',3)){if(!puede(m,0))continue;const n=red(hpMax(E,m)*.3);if(hp(E,m)<=n||!(yield* siNo(E,p,'Bjornak: ¿perder '+n+' de HP para atacar 1 vez más y ganar Vampirismo este turno?',m,m.f.auras.Vampirismo||hp(E,m)-n>=30)))continue;yield* costar(E,m,n);m.f.extra++;yield {ev:'efecto',c:m.id};yield* aura(E,m,'Vampirismo',{exp:E.num})}
 {const t=tiene(E,p,'Thanakar',3)[0],l=t?mons(E,p).filter(m=>m!==t&&noMuerto(m)&&listo(m)&&!m.f.mald.Confusión&&!poseido(E,m)):[];
  if(l.length&&j.mana>=3&&!usado(E,p+':marcha')&&(yield* siNo(E,p,'Thanakar: ¿pagar 3 de mana para que tus demás No Muertos ataquen de inmediato? No gastan su ataque del turno.',t,l.reduce((s,m)=>s+atk(E,m),0)>=60))){usar(E,p+':marcha');yield* mana(E,p,-3);yield {ev:'efecto',c:t.id};
   for(const m of l){if(!m.f||m.f.letal||E.j[q].caido)continue;const o=objetivos(E,m);if(!hay())o.push(null);if(o.length)yield* golpe(E,m,uno(E,o))}}}
 for(const m of tiene(E,p,'Skarvyn',3))if(puede(m,3)&&!usado(E,m.id+':caida')&&(yield* siNo(E,p,'Skarvyn: ¿pagar 3 de mana para atacar 2 veces más? Cada crítico suyo causa 60 de daño a otro enemigo.',m))){usar(E,m.id+':caida');yield* mana(E,p,-3);m.f.extra+=2;m.f.relampago=E.num;yield {ev:'efecto',c:m.id}}
 for(const m of tiene(E,p,'Espinarok',3))if(puede(m,3)&&hay()&&!usado(E,m.id+':caceria')&&(yield* siNo(E,p,'Espinarok: ¿pagar 3 de mana? Este turno atacará otra vez cada vez que destruya a un enemigo.',m,mons(E,q).some(t=>atk(E,m)*factor(E,m,t,false)>=hp(E,t))))){usar(E,m.id+':caceria');yield* mana(E,p,-3);m.f.caza=E.num;yield {ev:'efecto',c:m.id}}
 {const m=tiene(E,p,'Nemeroth',3)[0];if(m&&puede(m,3)&&hay()&&!usado(E,p+':eclipse')&&(yield* siNo(E,p,'Nemeroth: ¿pagar 3 de mana para quitar las Auras de los enemigos, causarles 80 de daño y atacar 1 vez más?',m))){usar(E,p+':eclipse');yield* mana(E,p,-3);m.f.extra++;const l=mons(E,q);yield {ev:'salto',c:m.id,a:l.map(t=>t.id),orbe:true};for(const t of l)yield* disipar(E,t);yield* rafaga(E,l,80)}}
 for(const m of tiene(E,p,'Kazrel',3))if(puede(m,3)&&!usado(E,m.id+':danza')&&(yield* siNo(E,p,'Kazrel: ¿pagar 3 de mana para que su próximo ataque dé 5 golpes a enemigos al azar?',m))){usar(E,m.id+':danza');yield* mana(E,p,-3);m.f.danza=E.num;yield {ev:'efecto',c:m.id}}
 for(const m of tiene(E,p,'Leondar',3))if(puede(m,4)&&!usado(E,p+':cargaRey')&&(yield* siNo(E,p,'Leondar: ¿pagar 4 de mana para que él y otro monstruo tuyo ataquen 1 vez más, con todos sus golpes críticos?',m))){usar(E,p+':cargaRey');yield* mana(E,p,-4);yield {ev:'efecto',c:m.id};
  const [o]=yield* elegir(E,p,'Leondar: elige quién carga con él',mons(E,p).filter(x=>x!==m),{ia:'manada'});for(const x of o?[m,o]:[m]){x.f.extra++;x.f.critTurno=E.num}if(o)yield {ev:'efecto',c:o.id}}
 for(const m of tiene(E,p,'Raigorn',3))if(puede(m,2)&&!usado(E,m.id+':relampago')&&(yield* siNo(E,p,'Raigorn: ¿pagar 2 de mana para que su próximo ataque sea un crítico seguro e ignore Provocación? Si destruye al enemigo, ataca 1 vez más.',m))){usar(E,m.id+':relampago');yield* mana(E,p,-2);m.f.brinco=E.num;yield {ev:'efecto',c:m.id}}
 for(const m of tiene(E,p,'Grizzak',3))if(puede(m,2)&&!usado(E,m.id+':saquear')&&(yield* siNo(E,p,'Grizzak: ¿pagar 2 de mana para atacar 1 vez más? La primera vez que cause daño con un ataque robas 1 carta.',m))){usar(E,m.id+':saquear');yield* mana(E,p,-2);m.f.extra++;m.f.saqueo=E.num;yield {ev:'efecto',c:m.id}}
 for(const m of portadores(E,p,'Kristalyon',3)){const z=lleva(E,m,'Kristalyon',3).find(z=>(z.f.fragmentos||0)>=3);if(z&&puede(m,0)&&!usado(E,m.id+':inestable')&&(yield* siNo(E,p,'Kristalyon: ¿gastar 3 Fragmentos para que '+m.n+' ataque 1 vez más, con todos sus golpes críticos?',z))){usar(E,m.id+':inestable');z.f.fragmentos=0;m.f.extra++;m.f.critTurno=E.num;yield {ev:'efecto',c:m.id}}}
 for(const m of tiene(E,p,'Rakauro',3))if(puede(m,3)&&hay()&&!usado(E,p+':barrido')&&(yield* siNo(E,p,'Rakauro: ¿pagar 3 de mana para que su próximo ataque golpee a todos los enemigos con 80 % de su ATK y les aplique Debilidad?',m,mons(E,q).length>1))){usar(E,p+':barrido');yield* mana(E,p,-3);m.f.barrido=E.num;yield {ev:'efecto',c:m.id}}
 for(const m of tiene(E,p,'Corvenath',3))if(puede(m,3)&&!usado(E,p+':juicioD')){const n=Math.min(100,20*j.tumba.filter(esMon).length);
  if(yield* siNo(E,p,'Corvenath: ¿pagar 3 de mana? Su próximo ataque ignora Provocación y tiene '+n+' de ATK más. Si destruye al enemigo, recupera todo su HP.',m,n>=40)){usar(E,p+':juicioD');yield* mana(E,p,-3);m.f.juicio={num:E.num,n};yield {ev:'efecto',c:m.id}}}
 for(const m of tiene(E,p,'Brasgorn',3))if(puede(m,2)&&!usado(E,m.id+':embestida')&&(yield* siNo(E,p,'Brasgorn: ¿pagar 2 de mana para que su próximo ataque cause 50 % más de daño e ignore Provocación?',m))){usar(E,m.id+':embestida');yield* mana(E,p,-2);m.f.embiste=E.num;yield {ev:'efecto',c:m.id}}}
/* Kazrel: 2 golpes al mismo objetivo, o 5 al azar con la Danza de cuchillas */
function* cuchillas(E,A,t){const danza=A.f.danza===E.num,azaroso=danza||!!A.f.mald.Confusión;let o=null;A.f.danza=0;
 for(let i=danza?5:2;i>0&&seguimos(E,A);i--){const l=objetivos(E,A);if(!mons(E,1-A.f.de).length)l.push(null);let T;
  if(!azaroso&&!o)T=t==='J'?null:buscar(E,t);else if(!azaroso&&o!=='J'&&o.c.f===o.f&&atacable(E,o.c))T=o.c;else if(l.length)T=uno(E,l);else break;
  o=o||(T?{c:T,f:T.f}:'J');yield* golpe(E,A,T,{mult:.6})}
 if(danza&&A.f&&!A.f.letal)yield* aura(E,A,'Sigilo');return o}
/* Verdanix Secreta: hojas de daño de efecto; cada una elige objetivo al salir */
function* hojas(E,A,p){if(!seguimos(E,A)||!lleva(E,A,'Verdanix',3).length||!usar(E,p+':hojas'))return;const n=atk(E,A)*.3;yield {ev:'efecto',c:A.id};
 for(let i=elem(A)==='Natura'?5:3;i>0&&seguimos(E,A);i--){const l=mons(E,1-p);if(!l.length){yield* danarJ(E,1-p,n,{tipo:'efecto'});continue}
  const t=uno(E,l);yield {ev:'salto',c:A.id,a:[t.id],hoja:true};yield* rafaga(E,[t],n)}}
/* Xenodactyl Dorada: paga HP para atacar otra vez cuando ya no le quedan ataques */
function* sobrecarga(E,A,p){if(!A.f||A.f.letal||!es(A,'Xenodactyl')||A.r<2||E.j[0].caido||E.j[1].caido||A.f.ataques<ataquesDe(E,A)||!listo(A)||usado(E,A.id+':sobrecarga'))return;
 const m=hpMax(E,A),n=red(m*.2),h=hp(E,A);if(h<=n||mons(E,1-p).length&&!objetivos(E,A).length)return;
 if(!(yield* siNo(E,p,'Xenodactyl: ¿perder '+n+' de HP para atacar 1 vez más este turno?',A,!mons(E,1-p).length||h>m*.4)))return;
 usar(E,A.id+':sobrecarga');A.f.dano+=n;A.f.extra++;yield {ev:'efecto',c:A.id};yield {ev:'dano',c:A.id,n,tipo:'costo',rel:0}}
function* embestir(E,A,t){A.f.ataques++;const marca=T=>T?{c:T,f:T.f}:'J',confuso=!!A.f.mald.Confusión;
 const blanco=()=>{const l=objetivos(E,A);if(!mons(E,1-A.f.de).length)l.push(null);return l};
 if(es(A,'Erenmus')){let o=null;for(let i=0;i<2;i++){if(!A.f)return o;const l=confuso?blanco():mons(E,1-A.f.de).length?objetivos(E,A):[null];if(!l.length)return o;const T=l[0]===null?null:uno(E,l);
   o=o||marca(T);yield* golpe(E,A,T,{mult:.7});
   if(A.f&&azar(E)<.5){const s=mons(E,A.f.de).filter(m=>!m.f.auras.Luz);if(s.length)yield* aura(E,uno(E,s),'Luz')}}return o}
 if(es(A,'Kazrel')&&(A.r>=1||A.f.danza===E.num))return yield* cuchillas(E,A,t);
 if(confuso){const l=blanco();if(!l.length)return null;const T=uno(E,l),o=marca(T);yield {ev:'confuso',c:A.id};yield* golpe(E,A,T);return o}
 if(A.f.barrido===E.num&&mons(E,1-A.f.de).some(m=>atacable(E,m))){A.f.barrido=0;yield {ev:'temblor',c:A.id};for(const m of mons(E,1-A.f.de).filter(m=>atacable(E,m)))if(m.f&&A.f&&!A.f.letal)yield* golpe(E,A,m,{mult:.8,debilita:true});return null}
 if(t==='todos'){const l=mons(E,1-A.f.de).filter(m=>atacable(E,m)),k=1.5/l.length;for(const m of l)if(m.f&&A.f)yield* golpe(E,A,m,{mult:k});return null}
 if(t==='tempestad'){usar(E,A.id+':tempestad');yield* mana(E,A.f.de,-3);yield {ev:'tempestad',c:A.id};A.f.siega=true;for(const m of mons(E,1-A.f.de).filter(m=>atacable(E,m)))if(m.f&&A.f)yield* golpe(E,A,m);if(A.f)delete A.f.siega;return null}
 const T=t==='J'?null:buscar(E,t),o=marca(T);yield* golpe(E,A,T);return o}
/* El ataque de asistencia es un golpe suelto: no gasta el ataque del turno ni activa otra Asistencia */
function* asistir(E,A,p,o){const puede=m=>m!==A&&m.f&&listo(m)&&!m.f.mald.Confusión&&!poseido(E,m);let van=[];
 /* Cernaris Secreta: la estampida son 2 asistencias seguras, antes que las del Aura */
 if(A.f&&es(A,'Cernaris')&&A.r>=3&&(o==='J'||o.f.de!==p)){van=mons(E,p).filter(puede).sort((a,b)=>atk(E,b)-atk(E,a)).slice(0,2);if(van.length&&!usar(E,p+':estampida'))van=[]}
 for(const m of [...van,...mons(E,p).filter(m=>!van.includes(m))]){const seguro=van.includes(m);
  if(!puede(m)||!seguro&&!m.f.auras.Asistencia)continue;
  const vale=()=>!E.j[1-p].caido&&(o==='J'?!mons(E,1-p).length:o.c.f===o.f&&o.f.de!==p&&atacable(E,o.c));
  if(!vale())return;if(!seguro&&azar(E)>=(tiene(E,p,'Cernaris',2).length?.6:.3))continue;
  yield {ev:'asiste',c:m.id};yield* golpe(E,m,o==='J'?null:o.c);yield* plenitud(E,m)}}
/* Posesión: el ataque obligatorio a un aliado, al iniciar la batalla o al final del turno si no la hubo */
function* posesiones(E){const p=E.turno;if(E.num<3)return;for(const m of mons(E,p)){if(!m.f||!poseido(E,m)||m.f.poseso===E.num)continue;m.f.poseso=E.num;
  const l=mons(E,p).filter(x=>x!==m&&atacable(E,x));if(!listo(m)||!l.length)continue;m.f.ataques++;yield {ev:'poseido',c:m.id};if(yield* cepo(E,m))continue;yield* golpe(E,m,uno(E,l));const [d]=tiene(E,1-p,'Doryan',2);if(d&&E.j[1-p].mazo.length&&usar(E,(1-p)+':teatro')){yield {ev:'efecto',c:d.id};yield* robar(E,1-p,1)}}}

/* ---------- Hechizos ---------- */
/* Cinerath Dorada: descuento del primer Hechizo del turno y daño extra a monstruos */
/* Obsidrax Dorada: la primera carta que paga su costo en el turno de p cuesta 2 más, sin pasar de 10 */
const cobro=(E,p,n)=>!usado(E,p+':jugadas')&&tiene(E,1-p,'Obsidrax',2).length?Math.max(n,Math.min(MANA,n+2)):n;
/* Costo impreso, menos lo que rebajan el Oráculo del Destino y Cartomancia Astral en este turno */
const precio=(E,c,n=def(c).costo)=>Math.max(0,n-(c.rebaja===E.num?2:0)-(usado(E,c.dueno+':astral')?1:0));
const costoHechizo=(E,c,p)=>cobro(E,p,Math.max(0,precio(E,c)-(usado(E,p+':conjuros')?0:(tiene(E,p,'Cinerath',2).length?1:0)+(portadores(E,p,'Grimnox',1).length?1:0)))),poderH=(E,p)=>1+(tiene(E,p,'Cinerath',2).length?.5:0)+(portadores(E,p,'Grimnox',2).length?.3:0);
function* danoHechizo(E,l,n){for(const m of l)if(m.f)yield* danarM(E,m,(typeof n==='function'?n(m):n)*poderH(E,1-m.f.de)*Math.max(0,1+recibe(E,m)),{tipo:'hechizo'});const caen=[];for(const m of l)if(moribundo(E,m)&&(yield* destruir(E,m,{})))caen.push(m);return caen}
function* danoYQuema(E,l,n){const f=l.map(m=>m.f);yield* danoHechizo(E,l,n);for(const [i,m] of l.entries())if(m.f&&m.f===f[i])yield* maldecir(E,m,'Quemadura',{turnos:2})}
function* danoYAturde(E,l,n){const f=l.map(m=>m.f);yield* danoHechizo(E,l,n);for(const [i,m] of l.entries())if(m.f&&m.f===f[i])yield* maldecir(E,m,'Encadenado')}
/* Mega Descarga: los n enemigos con menos ATK (s=1) o con más (s=-1); en los empates elige p */
function* extremos(E,p,n,s){const v=m=>s*atk(E,m),l=mons(E,1-p).sort((a,b)=>v(a)-v(b));if(l.length<=n)return l;const x=v(l[n-1]),o=l.filter(m=>v(m)<x),k=n-o.length;
 return [...o,...yield* elegir(E,p,'Mega Descarga: hay empate de ATK. Elige '+(k>1?k:'a quién golpear'),l.filter(m=>v(m)===x),{min:k,max:k,ia:'danar'})]}
const reliquiasMuertas=E=>E.j.flatMap(j=>j.tumba.filter(esRel)),monstruosMuertos=E=>E.j.flatMap(j=>j.tumba.filter(esMon));
/* Orbe de Viridia Rara: quién puede perder 30 % de su HP máximo sin caer */
const sangria=(E,m)=>hp(E,m)>red(hpMax(E,m)*.3);
/* Ritual de las Mil Almas: cuántas razas distintas hay en tu cementerio */
const razasMuertas=(E,p)=>new Set(E.j[p].tumba.filter(esMon).map(c=>def(c).raza)).size;
/* Irrupción Cristalina: qué monstruos salen del portal en cada rareza */
const emerge=c=>esMon(c)&&def(c).costo<=4,cruza=c=>esMon(c)&&def(c).costo<=7,ajenoAlCielo=c=>esMon(c)&&def(c).raza!=='Deidad';
const retoñable=c=>esMon(c)&&def(c).costo<=6; /* Espiral Esmeralda Secreta */
/* Calavera Maldita Dorada: Reliquias rivales que se pueden robar */
const saqueables=(E,q)=>relis(E,q).filter(z=>{const m=buscar(E,z.f.port);return m&&m.f&&!aSalvo(E,m)});
/* El Hechizo que está en el campo alcanza a los monstruos l */
function* magia(c,l,o={}){if(l.length)yield {ev:'salto',c:c.id,a:l.map(m=>m.id),magia:true,...o}}
/* Daño de Hechizo y varias Maldiciones [nombre, opciones, veces] a los que siguen en pie */
function* danoYMald(E,l,n,ks){const f=l.map(m=>m.f);if(n)yield* danoHechizo(E,l,n);for(const [i,m] of l.entries())for(const [k,o,v=1] of ks)for(let x=0;x<v;x++)if(m.f&&m.f===f[i])yield* maldecir(E,m,k,o||{})}
function* disipar(E,m){if(m.f&&!aSalvo(E,m))for(const k of Object.keys(m.f.auras)){quitarAura(m,k);yield {ev:'disipar',c:m.id,k}}}
/* otra: el Doble conjuro de Dark Castus vuelve a usar un Hechizo que ya está en el campo y pagado */
function modosHechizo(E,c,p,otra){const j=E.j[p],q=1-p,o=[];const ok=(i,b)=>{if(c.r>=i&&b)o.push(i)};
 if(!otra&&LIMITE.includes(c.n)&&usado(E,p+':'+c.n))return o;
 switch(c.n){
 case 'Necromantis':ok(0,j.mazo.length>=2);ok(1,j.hp>100);ok(2,mons(E,p).length&&reliquiasMuertas(E).length&&libres(j.a)>=(otra?1:2));ok(3,monstruosMuertos(E).length&&libres(j.m));break;
 case 'Cáliz de la Vida':ok(0,j.veneno||mons(E,p).some(m=>Object.keys(m.f.mald).length));ok(1,mons(E,p).some(m=>hp(E,m)<hpMax(E,m)*.5));ok(2,j.hp<HP||(j.mano.length>1&&j.mazo.length));ok(3,j.hp<HP*.2&&j.mazo.length>=3);break;
 case 'Megatormenta':ok(0,relis(E,0).length+relis(E,1).length);ok(2,mons(E,q).some(m=>Object.keys(m.f.auras).length));break;
 case 'Orbe de Viridia':ok(0,j.mano.some(esMon)&&mons(E,p).some(m=>m.f.dano>0));ok(1,mons(E,q).length&&mons(E,p).some(m=>sangria(E,m)));ok(2,mons(E,p).length);ok(3,mons(E,p).length&&mons(E,q).length);break;
 case 'Pacto de Sangre y Muerte':ok(0,j.hp>50&&j.mazo.some(esMon));ok(1,j.hp>100&&j.tumba.some(esMon));ok(2,j.hp>250&&j.mano.some(esMon)&&libres(j.m));ok(3,j.hp>V(1,10)&&!E.partida[p+':pacto']&&!mons(E,p).length&&mons(E,q).length&&j.tumba.some(esMon));break;
 case 'Aliento de la Destrucción':for(let i=0;i<4;i++)ok(i,mons(E,q).length&&(i!==2||mons(E,p).length));break;
 case 'Bola de Fuego':case 'Mega Descarga':for(let i=0;i<4;i++)ok(i,mons(E,q).length);break;
 case 'Ritual de las Mil Almas':{const n=razasMuertas(E,p),ataca=n&&E.num>=3&&E.fase!=='principal2'&&mons(E,p).length;ok(0,ataca);ok(1,n&&mons(E,q).length);ok(2,n&&libres(j.m));ok(3,ataca&&!E.partida[p+':ritual']);break}
 case 'Lamento Encadenado':ok(0,mons(E,q).length);ok(1,mons(E,q).length);ok(2,mons(E,q).length>1);ok(3,mons(E,q).length&&!E.partida[p+':lamento']);break;
 case 'Llamado del Averno':ok(0,libres(j.m));ok(1,mons(E,q).length);ok(2,mons(E,p).length&&libres(j.m));ok(3,mons(E,q).length&&libres(j.m)&&!E.partida[p+':averno']);break;
 case 'Apocalipsis Solar':ok(0,mons(E,q).length);ok(1,poblado(E));ok(2,true);ok(3,mons(E,q).length&&!E.partida[p+':apocalipsis']);break;
 case 'Vórtice Profundo':{const resto=j.mana-(otra?2:costoHechizo(E,c,p));ok(0,resto>=1&&relis(E,q).length);ok(1,resto>=1&&ligeros(E,q).length);ok(2,resto>=2&&mons(E,q).length);ok(3,resto>=4&&!E.partida[p+':vortice']&&mons(E,q).length);break}
 case 'Oráculo del Destino':ok(0,j.tumba.length);ok(1,j.mazo.length);ok(2,j.mazo.length>=3);ok(3,j.mazo.length);break;
 case 'Irrupción Cristalina':ok(0,libres(j.m)&&j.mazo.some(emerge));ok(1,mons(E,q).length);ok(2,libres(j.m)&&[...j.mano,...j.tumba].some(cruza));ok(3,libres(j.m)&&j.mazo.some(ajenoAlCielo)&&!E.partida[p+':irrupcion']);break;
 case 'Cartomancia Astral':ok(0,j.mazo.length>=2);ok(1,j.mazo.length);ok(2,j.mazo.length&&j.tumba.some(x=>esHec(x)&&x.n!==c.n));ok(3,j.mazo.length&&j.mano.length-(otra?0:1)<7&&!E.partida[p+':cartomancia']);break;
 case 'Brindis Ponzoñoso':ok(0,mons(E,q).length);ok(1,mons(E,q).length);ok(2,mons(E,q).some(m=>m.f.mald.Veneno));ok(3,mons(E,q).length&&!E.partida[p+':brindis']);break;
 case 'Zarpazo Salvaje':ok(0,mons(E,q).length);ok(1,mons(E,q).length);ok(2,E.num>=3&&E.fase!=='principal2'&&mons(E,p).length);ok(3,mons(E,q).some(m=>m.f.mald.Sangrado));break;
 case 'Esfera del Vacío':ok(0,mons(E,q).length);ok(1,mons(E,q).length);ok(2,mons(E,q).some(m=>def(m).costo<=6));ok(3,mons(E,q).length&&monstruosMuertos(E).length&&!E.partida[p+':vacio']);break;
 case 'Danza del Dragón':ok(0,mons(E,q).length);ok(1,mons(E,p).length);ok(2,true);ok(3,mons(E,q).length&&!E.partida[p+':danza']);break;
 case 'Contragolpe Ígneo':ok(0,mons(E,q).length);ok(1,mons(E,p).length);ok(2,E.num>=3&&E.fase!=='principal2'&&mons(E,p).length);ok(3,!E.partida[p+':contragolpe']);break;
 case 'Brazo de Hierro':ok(0,mons(E,p).length);ok(1,mons(E,p).length);ok(2,mons(E,p).length&&mons(E,q).length);ok(3,mons(E,p).length&&!E.partida[p+':brazo']);break;
 case 'Lanza del Ocaso':for(let i=0;i<4;i++)ok(i,mons(E,q).length);break;
 case 'Plaga Subterránea':ok(0,mons(E,q).length);ok(1,relis(E,q).length);ok(2,mons(E,q).some(m=>m.f.mald.Veneno));ok(3,mons(E,q).length);break;
 case 'Decreto de Guerra':for(let i=0;i<4;i++)ok(i,mons(E,p).length&&(i<3||!E.partida[p+':decreto']));break;
 case 'Calavera Maldita':ok(0,mons(E,q).length);ok(1,E.j[q].mano.length);ok(2,mons(E,p).length&&libres(j.a)>=(otra?1:2)&&saqueables(E,q).length);ok(3,(E.j[q].mano.length||E.j[q].mana)&&!E.partida[p+':calavera']);break;
 case 'Loto Fulminante':ok(0,mons(E,q).length);ok(1,mons(E,p).some(m=>m.f.dano>0||tiposMald(m)));ok(2,mons(E,q).length);ok(3,mons(E,q).length&&!E.partida[p+':loto']);break;
 case 'Espiral Esmeralda':ok(0,j.tumba.some(esMon));ok(1,j.mazo.length>=3);ok(2,j.tumba.length&&j.tumba.length+j.mazo.length>=3);ok(3,libres(j.m)&&j.tumba.some(retoñable)&&!E.partida[p+':espiral']);break;
 case 'Red de Plasma':for(let i=0;i<4;i++)ok(i,mons(E,q).length&&(i<3||!E.partida[p+':plasma']));break;
 case 'Dados de Jade':ok(0,mons(E,q).length);ok(1,mons(E,p).length);ok(2,mons(E,q).length);ok(3,!E.partida[p+':dados']);break;
 case 'Cepo Infernal':ok(0,mons(E,q).length);ok(1,mons(E,q).length);ok(2,true);ok(3,mons(E,q).length&&!E.partida[p+':cepoS']);break;
 case 'Lluvia de Gracia':{const h=mons(E,p).some(m=>m.f.dano>0);ok(0,h);ok(1,h||j.hp<HP);ok(2,mons(E,p).some(tiposMald));ok(3,(h||j.hp<HP)&&!E.partida[p+':gracia']);break}
 case 'Orbe del Vendaval':ok(0,mons(E,q).length);ok(1,baratos(E,q).length);ok(2,mons(E,q).length);ok(3,mons(E,q).length&&!E.partida[p+':vendavalO']);break;
 case 'Filo Quebrantacielos':for(let i=0;i<4;i++)ok(i,mons(E,q).length&&(i<3||!E.partida[p+':filo']));break;
 case 'Espíritu Yamikai':ok(0,mons(E,q).length);ok(1,mons(E,q).length);ok(2,libres(j.m));ok(3,true);break}
 return o}
function* pagarHP(E,p,n){E.j[p].hp-=n;yield {ev:'pagoHP',j:p,n}}
/* ATK solo por este turno; se suma si llega de varias cartas */
function animo(E,m,n){m.f.orden={num:E.num,n:n+(m.f.orden&&m.f.orden.num===E.num?m.f.orden.n:0)}}
/* El jugador p descarta n cartas al azar */
function* perder(E,p,n){for(let i=0;i<n;i++){const l=E.j[p].mano;if(l.length)yield* descartar(E,p,uno(E,l))}}
/* Dados de Jade: k dados de 6 caras */
function* dados(E,c,p,k){const l=Array.from({length:k},()=>1+Math.floor(azar(E)*6));yield {ev:'dados',c:c.id,j:p,l};return l}
function* hechizo(E,c,p,modo){const j=E.j[p],q=1-p;
 if(LIMITE.includes(c.n))usar(E,p+':'+c.n);
 switch(c.n+modo){
 case 'Necromantis0':yield* robar(E,p,2);yield* descartarN(E,p,1,'Necromantis: descarta 1 carta');break;
 case 'Necromantis1':j.hp-=100;yield {ev:'pagoHP',j:p,n:100};yield* mana(E,p,3);break;
 case 'Necromantis2':{const [m]=yield* elegir(E,p,'Necromantis: elige a quién equipar',mons(E,p),{ia:'aliado'});if(!m)break;
  const l=yield* elegir(E,p,'Necromantis: elige hasta 2 Reliquias',reliquiasMuertas(E),{min:1,max:Math.min(2,libres(j.a)),ia:'tomar'});
  for(const a of l){sacarTumba(E,a);yield* equipar(E,a,p,m);if(a.f){a.f.sello=++E.uid;E.alFinal.push({c:a.id,sello:a.f.sello,j:p})}}break}
 case 'Necromantis3':{const [m]=yield* elegir(E,p,'Necromantis: elige el monstruo que revivirá este turno',monstruosMuertos(E),{ia:'revivir'});
  if(m&&(yield* revivir(E,m,p,1))){m.f.sello=++E.uid;E.alFinal.push({c:m.id,sello:m.f.sello,j:p})}break}
 case 'Cáliz de la Vida0':{const l=mons(E,p).filter(m=>Object.keys(m.f.mald).length);let n=0;
  if(j.veneno&&(!l.length||(yield* siNo(E,p,'Cáliz de la Vida: ¿limpiar tu propio Veneno en lugar de un monstruo?',c,false)))){j.veneno=0;yield {ev:'limpiarJ',j:p};n=1}
  else{const [m]=yield* elegir(E,p,'Cáliz de la Vida: elige a quién limpiar',l,{ia:'maldito'});if(m)for(const k of Object.keys(m.f.mald)){n++;yield* limpiar(E,m,k)}}
  for(const m of mons(E,p))yield* curarM(E,m,hpMax(E,m)*Math.min(.6,.2*n));break}
 case 'Cáliz de la Vida1':for(const m of mons(E,p))if(hp(E,m)<hpMax(E,m)*.5)yield* aura(E,m,'Regeneración',{n:3});break;
 case 'Cáliz de la Vida2':{yield* curarJ(E,p,150);if(!j.mano.length||!j.mazo.length)break;const [m]=yield* elegir(E,p,'Cáliz de la Vida: puedes cambiar 1 carta de tu mano',j.mano,{min:0,ia:'cambiar'});if(m){sacar(j.mano,m);j.mazo.push(m);mezclar(E,j.mazo);yield {ev:'cambiar',j:p};yield* robar(E,p,1)}break}
 case 'Cáliz de la Vida3':{const f=x=>esMon(x);f.propio=true;const l=yield* robar(E,p,3,f);for(const x of l)if(!esMon(x)&&sacar(j.mano,x)){j.tumba.push(x);yield {ev:'moler',j:p,c:x.id}}break}
 case 'Megatormenta0':{const l=yield* elegir(E,p,'Megatormenta: destruye hasta 2 Reliquias',[...relis(E,q),...relis(E,p)],{min:1,max:2,ia:'reliquiaRival'});for(const a of l)if(yield* destruirR(E,a))yield* mana(E,p,1);break}
 case 'Megatormenta2':{let n=0;for(const m of mons(E,q))if(!aSalvo(E,m))for(const k of Object.keys(m.f.auras)){quitarAura(m,k);n++;yield {ev:'disipar',c:m.id,k}}yield* mana(E,q,-Math.min(3,n));break}
 case 'Orbe de Viridia0':{const [c]=yield* elegir(E,p,'Orbe de Viridia: elige qué monstruo de tu mano revelar',j.mano.filter(esMon),{ia:'masHP'});if(!c)break;yield {ev:'revelar',j:p,c:c.id,mano:true};
  for(const m of mons(E,p))yield* curarM(E,m,def(c).hp*.5);break}
 case 'Orbe de Viridia1':{const [m]=yield* elegir(E,p,'Orbe de Viridia: elige qué monstruo tuyo perderá 30 % de su HP',mons(E,p).filter(m=>sangria(E,m)),{ia:'masHP'});if(!m)break;const n=red(hpMax(E,m)*.3);
  const [t]=yield* elegir(E,p,'Orbe de Viridia: elige qué enemigo recibirá '+red(Math.min(120,n)*poderH(E,p))+' de daño',mons(E,q),{ia:'dano140'});if(!t)break;
  m.f.dano+=n;yield {ev:'dano',c:m.id,n,tipo:'costo',rel:0};yield* danoHechizo(E,[t],Math.min(120,n));break}
 case 'Orbe de Viridia2':{const [m]=yield* elegir(E,p,'Orbe de Viridia: elige a quién duplicarle el HP',mons(E,p),{ia:'masHP'});if(m)yield* aura(E,m,'Vitalidad',{pct:1});break}
 case 'Orbe de Viridia3':{const [m]=yield* elegir(E,p,'Orbe de Viridia: elige tu monstruo para el intercambio',mons(E,p),{ia:'menosHP'}),[t]=yield* elegir(E,p,'Orbe de Viridia: elige el enemigo para el intercambio',mons(E,q),{ia:'trueque'});if(!m||!t)break;if(aSalvo(E,t)){yield {ev:'inmune',c:t.id};break}
  const a=hp(E,m)/hpMax(E,m),b=hp(E,t)/hpMax(E,t);for(const [x,k] of [[m,b],[t,a]]){const h=hpMax(E,x),n=Math.max(V(1,10),red(h*k));if(n<hp(E,x)||!seco(E,x))x.f.dano=h-n}
  yield {ev:'trueque',c:m.id,a:t.id};break}
 case 'Pacto de Sangre y Muerte0':{yield* pagarHP(E,p,50);const [t]=yield* elegir(E,p,'Pacto de Sangre y Muerte: elige qué monstruo enviar a tu cementerio',ordenado(j.mazo.filter(esMon)),{ia:'sepultar'});
  if(t){sacar(j.mazo,t);j.tumba.push(t);mezclar(E,j.mazo);yield {ev:'moler',j:p,c:t.id}}break}
 case 'Pacto de Sangre y Muerte1':{yield* pagarHP(E,p,100);const [t]=yield* elegir(E,p,'Pacto de Sangre y Muerte: elige qué monstruo recuperar',j.tumba.filter(esMon),{ia:'tomar'});if(t){sacar(j.tumba,t);j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}break}
 case 'Pacto de Sangre y Muerte2':{yield* pagarHP(E,p,250);const [t]=yield* elegir(E,p,'Pacto de Sangre y Muerte: elige qué monstruo invocar sin pagar mana',j.mano.filter(esMon),{ia:'revivir'});if(t&&libres(j.m)&&sacar(j.mano,t))yield* invocar(E,t,p);break}
 case 'Pacto de Sangre y Muerte3':{E.partida[p+':pacto']=1;yield* pagarHP(E,p,BASE?Math.floor(j.hp/2):red(j.hp/2));const l=j.tumba.filter(esMon),n=Math.min(libres(j.m),l.length);
  for(const t of yield* elegir(E,p,'Pacto de Sangre y Muerte: elige '+n+' en el orden en que entrarán',l,{min:n,max:n,orden:true,ia:'ejercito'}))if(libres(j.m)&&sacar(j.tumba,t))yield* invocar(E,t,p);break}
 case 'Aliento de la Destrucción0':{const [m]=yield* elegir(E,p,'Aliento de la Destrucción: elige qué enemigo destruir',mons(E,q),{ia:'fulminar'});if(m){yield {ev:'aliento',c:m.id};yield* destruir(E,m,{})}break}
 case 'Aliento de la Destrucción1':{yield {ev:'aliento',j:q};const n=(yield* danoHechizo(E,mons(E,q),150)).length;if(n)yield* danarJ(E,q,50*n,{tipo:'hechizo'});break}
 case 'Aliento de la Destrucción2':{const [m]=yield* elegir(E,p,'Aliento de la Destrucción: elige qué monstruo tuyo destruir. Causa su HP máximo a todos los enemigos.',mons(E,p),{ia:'inmolar'});if(!m)break;const n=hpMax(E,m);
  if(yield* destruir(E,m,{})){yield {ev:'aliento',j:q,n};yield* danoHechizo(E,mons(E,q),n)}break}
 case 'Aliento de la Destrucción3':{const [m]=yield* elegir(E,p,'Aliento de la Destrucción: elige un enemigo. El jugador rival recibe daño igual a su HP actual, hasta 500.',mons(E,q),{ia:'alientoHP'});if(m){yield {ev:'aliento',c:m.id};yield* danarJ(E,q,Math.min(500,hp(E,m)),{tipo:'hechizo'})}break}
 case 'Bola de Fuego0':{const [m]=yield* elegir(E,p,'Bola de Fuego: elige a quién causar '+red(180*poderH(E,p))+' de daño',mons(E,q),{ia:'dano180'});if(m)yield* danoYQuema(E,[m],180);break}
 case 'Bola de Fuego1':{const n=220*poderH(E,p),[m]=yield* elegir(E,p,'Bola de Fuego: elige a quién causar '+red(n)+' de daño',mons(E,q),{ia:'dano220'});if(!m)break;const sobra=red(n*cortaH(E,q)*Math.max(0,1+recibe(E,m)))-hp(E,m);
  if((yield* danoHechizo(E,[m],220)).length&&sobra>0)yield* danarJ(E,q,sobra,{tipo:'hechizo'});break}
 case 'Bola de Fuego2':yield* danoYQuema(E,mons(E,q),110);break;
 case 'Bola de Fuego3':{const n=(200+40*j.mana);yield* mana(E,p,-j.mana);const [m]=yield* elegir(E,p,'Meteoro: '+red(n*poderH(E,p))+' de daño al enemigo que elijas y la mitad a los demás',mons(E,q),{ia:'meteoro'});if(!m)break;
  const otros=mons(E,q).filter(x=>x!==m),k=poderH(E,p);yield {ev:'meteoro',c:m.id};for(const [x,d] of [[m,n],...otros.map(x=>[x,n/2])])yield* danarM(E,x,d*k*Math.max(0,1+recibe(E,x)),{tipo:'hechizo'});for(const x of [m,...otros])if(moribundo(E,x))yield* destruir(E,x,{});break}
 case 'Oráculo del Destino0':{const n=Math.min(3,j.tumba.length);for(const t of yield* elegir(E,p,'Oráculo del Destino: elige '+(n>1?n+' cartas':'1 carta')+' para regresar a tu mazo',j.tumba,{min:n,max:n,ia:'revivir'}))if(sacar(j.tumba,t)){j.mazo.push(t);yield {ev:'alMazo',j:p,c:t.id}}
  mezclar(E,j.mazo);yield* robar(E,p,1);break}
 case 'Oráculo del Destino1':case 'Oráculo del Destino3':{const [t]=yield* elegir(E,p,'Oráculo del Destino: elige qué carta agregar a tu mano',modo===1?j.mazo.slice(-5).reverse():ordenado(j.mazo),{ia:'jugar'});if(t&&sacar(j.mazo,t)){j.mano.push(t);if(modo===3)t.rebaja=E.num;yield {ev:'recuperar',j:p,c:t.id}}mezclar(E,j.mazo);break}
 case 'Oráculo del Destino2':yield* robar(E,p,3);yield* descartarN(E,p,1,'Oráculo del Destino: descarta 1 carta');break;
 case 'Mega Descarga0':case 'Mega Descarga3':{const l=yield* extremos(E,p,modo?2:1,1);let n=0;for(const m of l)if(m.f){yield {ev:'descarga',c:m.id};if(yield* destruir(E,m,{}))n++}if(modo&&n)yield* danarJ(E,q,50*n,{tipo:'hechizo'});break}
 case 'Mega Descarga1':{const [m]=yield* extremos(E,p,1,-1);if(!m)break;yield {ev:'descarga',c:m.id};yield* danoYAturde(E,[m],160);break}
 case 'Mega Descarga2':yield {ev:'descarga',j:q};yield* danoYAturde(E,mons(E,q),90);break;
 case 'Ritual de las Mil Almas0':{const n=Math.min(3,razasMuertas(E,p)),[m]=yield* elegir(E,p,'Ritual de las Mil Almas: elige quién podrá atacar '+n+(n>1?' veces':' vez')+' más este turno',mons(E,p),{ia:'aliado'});if(m){m.f.extra+=n;yield {ev:'ritual',a:[m.id],n}}break}
 case 'Ritual de las Mil Almas1':{const n=Math.min(200,50*razasMuertas(E,p));yield {ev:'ritual',a:mons(E,q).map(m=>m.id),dano:true};yield* danoHechizo(E,mons(E,q),n);break}
 case 'Ritual de las Mil Almas2':{const [a]=yield* elegir(E,p,'Ritual de las Mil Almas: elige qué monstruo revivirá este turno',j.tumba.filter(esMon),{ia:'revivir'});if(!a)break;
  const otros=j.tumba.filter(c=>esMon(c)&&def(c).raza!==def(a).raza),[b]=otros.length&&libres(j.m)>1?yield* elegir(E,p,'Ritual de las Mil Almas: puedes elegir otro monstruo de una raza diferente',otros,{min:0,max:1,ia:'revivir'}):[];
  for(const m of [a,b])if(m&&(yield* revivir(E,m,p,1))){m.f.sello=++E.uid;E.alFinal.push({c:m.id,sello:m.f.sello,j:p})}break}
 case 'Ritual de las Mil Almas3':{E.partida[p+':ritual']=1;const n=Math.min(100,20*razasMuertas(E,p)),l=mons(E,p);for(const m of l){m.f.extra++;m.f.rito={n,num:E.num}}yield {ev:'ritual',a:l.map(m=>m.id),n:1,atk:n};break}
 case 'Lamento Encadenado0':{const [m]=yield* elegir(E,p,'Lamento Encadenado: elige a quién aplicar Encadenado y Silencio',mons(E,q),{ia:'danar'});if(m){yield {ev:'cadenas',a:[m.id]};for(const k of ['Encadenado','Silencio'])yield* maldecir(E,m,k,{turnos:1})}break}
 case 'Lamento Encadenado1':case 'Lamento Encadenado3':{if(modo===3)E.partida[p+':lamento']=1;const l=mons(E,q);yield {ev:'cadenas',a:l.map(m=>m.id)};for(const m of l)for(const k of modo===3?['Encadenado','Silencio']:['Agotamiento','Sangrado'])yield* maldecir(E,m,k,{turnos:modo===3?1:2});break}
 case 'Lamento Encadenado2':{const [a,b]=yield* elegir(E,p,'Lamento Encadenado: elige qué 2 enemigos enlazar',mons(E,q),{min:2,max:2,ia:'danar'});if(!b)break;a.f.lazo=b.id;b.f.lazo=a.id;a.f.lazoN=b.f.lazoN=E.num;yield {ev:'cadenas',a:[a.id,b.id]};break}
 case 'Llamado del Averno0':yield* averno(E,p);break;
 case 'Llamado del Averno1':{const [m]=yield* elegir(E,p,'Llamado del Averno: elige a quién causar '+150+' de daño',mons(E,q),{ia:'dano150'});if(!m)break;const n=yield* danarM(E,m,150*poderH(E,p)*Math.max(0,1+recibe(E,m)),{tipo:'hechizo'});if(moribundo(E,m))yield* destruir(E,m,{});yield* curarJ(E,p,n);break}
 case 'Llamado del Averno2':{const [s]=yield* elegir(E,p,'Llamado del Averno: elige qué monstruo sacrificar',mons(E,p),{ia:'sacrificio'});if(!s)break;yield* sacrificar(E,s);for(let i=0;i<2;i++)yield* averno(E,p);break}
 case 'Llamado del Averno3':{const [m]=yield* elegir(E,p,'Llamado del Averno: elige qué enemigo será destruido',mons(E,q),{ia:'danar'});if(!m)break;E.partida[p+':averno']=1;const mas=[red(m.f.atkB*.5),red(m.f.hpB*.5)];if(yield* destruir(E,m,{}))yield* averno(E,p,mas);break}
 case 'Apocalipsis Solar0':yield {ev:'apocalipsis',j:q};yield* danoYQuema(E,mons(E,q),180);break;
 case 'Apocalipsis Solar1':{const l=[...relis(E,0),...relis(E,1),...mons(E,q),...mons(E,p)];yield {ev:'apocalipsis'};for(const x of l)if(x.f)yield* (esRel(x)?destruirR(E,x):destruir(E,x,{}));break}
 case 'Apocalipsis Solar2':yield {ev:'apocalipsis',j:q};yield* danoHechizo(E,mons(E,q),240);yield* danarJ(E,q,100,{tipo:'hechizo'});break;
 case 'Apocalipsis Solar3':{E.partida[p+':apocalipsis']=1;let n=0;yield {ev:'apocalipsis',j:q};for(const m of mons(E,q))if(m.f&&(yield* destruir(E,m,{})))n++;if(n)yield* danarJ(E,q,50*n,{tipo:'hechizo'});break}
 case 'Vórtice Profundo0':case 'Vórtice Profundo1':{const l=yield* elegir(E,p,'Vórtice Profundo: paga 1 de mana por cada '+(modo?'enemigo de costo 4 o menos que devuelvas a la mano':'Reliquia rival que destruyas')+', hasta 2',modo?ligeros(E,q):relis(E,q),{min:1,max:Math.min(2,j.mana),ia:'danar'});
  yield* mana(E,p,-l.length);yield {ev:'vortice',j:q,a:l.map(x=>x.id)};for(const x of l)if(x.f)yield* (modo?aMano:destruirR)(E,x);break}
 case 'Vórtice Profundo2':{const [m]=yield* elegir(E,p,'Vórtice Profundo: elige qué enemigo vuelve al mazo',mons(E,q),{ia:'danar'});if(!m)break;yield* mana(E,p,-2);yield {ev:'vortice',j:q,a:[m.id]};yield* aMazo(E,m);break}
 case 'Vórtice Profundo3':{E.partida[p+':vortice']=1;yield* mana(E,p,-4);const l=[...relis(E,q),...mons(E,q)];yield {ev:'vortice',j:q,a:l.map(x=>x.id),todo:true};for(const x of l)if(x.f)yield* aMano(E,x);break}
 /* ---------- Hechizos del Mercader ---------- */
 case 'Loto Fulminante0':{const [m]=yield* elegir(E,p,'Loto Fulminante: elige a quién causar '+red(130*poderH(E,p))+' de daño',mons(E,q),{ia:'dano130'});if(!m)break;yield* magia(c,[m],{hoja:true});yield* danoHechizo(E,[m],130);yield* curarJ(E,p,40);break}
 case 'Loto Fulminante1':for(const m of mons(E,p)){yield* curarM(E,m,hpMax(E,m)*.4);yield* limpiarUna(E,m,p)}break;
 case 'Loto Fulminante2':{const l=mons(E,q);yield* magia(c,l,{hoja:true});yield* danoHechizo(E,l,mons(E,p).some(m=>elem(m)==='Natura')?120:90);break}
 case 'Loto Fulminante3':{const [m]=yield* elegir(E,p,'Loto Fulminante: elige a quién causar '+red(260*poderH(E,p))+' de daño. El sobrante lo recibe el jugador rival.',mons(E,q),{ia:'dano260'});if(!m)break;E.partida[p+':loto']=1;const sobra=red(260*poderH(E,p)*cortaH(E,q)*Math.max(0,1+recibe(E,m)))-hp(E,m);yield* magia(c,[m],{hoja:true});if((yield* danoHechizo(E,[m],260)).length&&sobra>0)yield* danarJ(E,q,sobra,{tipo:'hechizo'});yield* curarJ(E,p,100);break}
 case 'Espiral Esmeralda0':{const [t]=yield* elegir(E,p,'Espiral Esmeralda: elige qué monstruo recuperar',j.tumba.filter(esMon),{ia:'tomar'});if(t&&sacar(j.tumba,t)){j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id}}break}
 case 'Espiral Esmeralda1':{yield* robar(E,p,3);const [t]=yield* elegir(E,p,'Espiral Esmeralda: elige qué carta de tu mano devolver al mazo',j.mano,{ia:'tirar'});if(t&&sacar(j.mano,t)){j.mazo.push(t);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:t.id}}break}
 case 'Espiral Esmeralda2':{const l=yield* elegir(E,p,'Espiral Esmeralda: elige hasta 5 cartas de tu cementerio para devolver a tu mazo',j.tumba,{min:Math.max(1,3-j.mazo.length),max:5,ia:'tomar'});for(const t of l)if(sacar(j.tumba,t)){j.mazo.push(t);yield {ev:'alMazo',j:p,c:t.id}}mezclar(E,j.mazo);yield* robar(E,p,Math.min(3,j.mazo.length));break}
 case 'Espiral Esmeralda3':{const l=yield* elegir(E,p,'Espiral Esmeralda: elige hasta 2 monstruos de costo 6 o menos que revivirán con 50 % de su HP',j.tumba.filter(retoñable),{min:1,max:Math.min(2,libres(j.m)),ia:'revivir'});E.partida[p+':espiral']=1;for(const t of l)yield* revivir(E,t,p,.5);break}
 case 'Red de Plasma0':yield {ev:'descarga',j:q};yield* danoHechizo(E,mons(E,q),60);break;
 case 'Red de Plasma1':for(const m of yield* elegir(E,p,'Red de Plasma: elige hasta 2 enemigos que recibirán Encadenado',mons(E,q),{min:1,max:2,ia:'danar'}))yield* maldecir(E,m,'Encadenado',{turnos:1});break;
 case 'Red de Plasma2':{const dio=yield* proyectiles(E,p,c.id,5,60,{magia:true,estrella:true});for(const [m,x] of dio)if(x.n>=2&&m.f&&m.f===x.f)yield* maldecir(E,m,'Encadenado',{turnos:1});break}
 case 'Red de Plasma3':{E.partida[p+':plasma']=1;const l=mons(E,q);yield {ev:'descarga',j:q};yield* danoYMald(E,l,120,[['Encadenado',{turnos:1}]]);break}
 case 'Filo Quebrantacielos0':{const [m]=yield* elegir(E,p,'Filo Quebrantacielos: elige a quién causar '+red(200*poderH(E,p))+' de daño',mons(E,q),{ia:'dano200'});if(!m)break;yield* magia(c,[m],{metralla:true});yield* danoHechizo(E,[m],200);break}
 case 'Filo Quebrantacielos1':{const l=mons(E,q);yield* magia(c,l,{metralla:true});for(const m of l)if(!aSalvo(E,m))for(const k of ['Escudo','Armadura'])if(m.f.auras[k]){quitarAura(m,k);yield {ev:'disipar',c:m.id,k}}yield* danoHechizo(E,l,100);break}
 case 'Filo Quebrantacielos2':{const [m]=yield* elegir(E,p,'Filo Quebrantacielos: elige qué enemigo destruir',mons(E,q),{ia:'fulminar'});if(!m)break;yield* magia(c,[m],{metralla:true});yield* destruir(E,m,{});break}
 case 'Filo Quebrantacielos3':{E.partida[p+':filo']=1;let k=0;for(const z of relis(E,q))if(yield* destruirR(E,z))k++;const l=mons(E,q);yield* magia(c,l,{metralla:true});yield* danoHechizo(E,l,Math.min(240,150+30*k));break}
 /* ---------- Hechizos de Longwei y El Gran Predicador ---------- */
 case 'Lluvia de Gracia0':{const [m]=yield* elegir(E,p,'Lluvia de Gracia: elige quién recupera 150 de HP',mons(E,p).filter(m=>m.f.dano>0),{ia:'menosHP'});if(m){yield {ev:'efecto',c:m.id};yield* curarM(E,m,150)}break}
 case 'Lluvia de Gracia1':for(const m of mons(E,p))yield* curarM(E,m,60);yield* curarJ(E,p,60);break;
 case 'Lluvia de Gracia2':for(const m of mons(E,p)){for(const k of Object.keys(m.f.mald))yield* limpiar(E,m,k);yield* curarM(E,m,80)}break;
 case 'Lluvia de Gracia3':E.partida[p+':gracia']=1;for(const m of mons(E,p)){yield {ev:'efecto',c:m.id};yield* curarM(E,m,hpMax(E,m))}yield* curarJ(E,p,150);break;
 case 'Orbe del Vendaval0':{const [m]=yield* elegir(E,p,'Orbe del Vendaval: elige a quién causar '+red(80*poderH(E,p))+' de daño y quitar sus Auras',mons(E,q),{ia:'dano80'});if(!m)break;const f=m.f;yield* magia(c,[m],{viento:true});yield* danoHechizo(E,[m],80);if(m.f===f)yield* disipar(E,m);break}
 case 'Orbe del Vendaval1':{const [m]=yield* elegir(E,p,'Orbe del Vendaval: elige qué enemigo de costo 5 o menos vuelve a la mano',baratos(E,q),{ia:'danar'});if(!m)break;yield {ev:'vortice',j:q,a:[m.id]};yield* aMano(E,m);break}
 case 'Orbe del Vendaval2':{const l=mons(E,q);yield* magia(c,l,{viento:true});yield* danoHechizo(E,l,70);for(const m of mons(E,p))yield* aura(E,m,'Evasión',{exp:finRival(E,p,1)});break}
 case 'Orbe del Vendaval3':{E.partida[p+':vendavalO']=1;const l=yield* elegir(E,p,'Orbe del Vendaval: elige hasta 2 enemigos que vuelven a la mano',mons(E,q),{min:1,max:2,ia:'danar'});yield {ev:'vortice',j:q,a:l.map(m=>m.id)};for(const m of l)if(m.f)yield* aMano(E,m);break}
 case 'Dados de Jade0':{const [d]=yield* dados(E,c,p,1),[m]=yield* elegir(E,p,'Dados de Jade: salió '+d+'. Elige a quién causar '+red(30*d*poderH(E,p))+' de daño',mons(E,q),{ia:'dano'+30*d});if(!m)break;yield* magia(c,[m],{estrella:true});yield* danoHechizo(E,[m],30*d);break}
 case 'Dados de Jade1':{const [a,b]=yield* dados(E,c,p,2);for(const m of mons(E,p))yield* curarM(E,m,10*(a+b));if(a===b)yield* robar(E,p,Math.min(2,j.mazo.length));break}
 case 'Dados de Jade2':{const [a,b]=yield* dados(E,c,p,2),l=mons(E,q);yield* magia(c,l,{estrella:true});yield* danoYMald(E,l,10*(a+b),a===b?[['Encadenado',{turnos:1}]]:[]);break}
 case 'Dados de Jade3':{E.partida[p+':dados']=1;for(const d of yield* dados(E,c,p,3)){if(j.caido||E.j[q].caido)break;if(d<=2)yield* robar(E,p,Math.min(2,j.mazo.length));else if(d<=4)yield* mana(E,p,3);else{const l=mons(E,q);yield* magia(c,l,{estrella:true});yield* danoHechizo(E,l,120)}}break}
 case 'Cepo Infernal0':case 'Cepo Infernal1':{const n=modo?80:50,[m]=yield* elegir(E,p,'Cepo Infernal: elige a quién causar '+red(n*poderH(E,p))+' de daño y aplicar '+(modo?'Sangrado y Quemadura':'Encadenado'),mons(E,q),{ia:'dano'+n});if(!m)break;yield* magia(c,[m],{lava:true});yield* danoYMald(E,[m],n,modo?[['Sangrado',{turnos:2}],['Quemadura',{turnos:2}]]:[['Encadenado',{turnos:1}]]);break}
 case 'Cepo Infernal2':E.partida[p+':cepo']=E.num+1;yield {ev:'aviso',c:c.id,t:'Cepo Infernal: el primer monstruo '+(p?'tuyo':'rival')+' que ataque en el próximo turno caerá en el cepo.'};break;
 case 'Cepo Infernal3':{E.partida[p+':cepoS']=1;const l=yield* elegir(E,p,'Cepo Infernal: elige hasta 2 enemigos que recibirán '+red(120*poderH(E,p))+' de daño y Encadenado por 2 turnos',mons(E,q),{min:1,max:2,ia:'danar'});yield* magia(c,l,{lava:true});yield* danoYMald(E,l,120,[['Encadenado',{turnos:2}]]);break}
 /* ---------- Hechizos de jefe ---------- */
 case 'Irrupción Cristalina0':case 'Irrupción Cristalina3':{const s=modo===3,[t]=yield* elegir(E,p,'Irrupción Cristalina: elige qué monstruo de tu mazo invocar',ordenado(j.mazo.filter(s?ajenoAlCielo:emerge)),{ia:'revivir'});if(!t)break;if(s)E.partida[p+':irrupcion']=1;
  sacar(j.mazo,t);mezclar(E,j.mazo);yield* invocar(E,t,p);const l=mons(E,q);if(s&&t.f&&l.length){const n=atk(E,t);yield {ev:'salto',c:t.id,a:l.map(m=>m.id),magia:true};yield* danoHechizo(E,l,n)}break}
 case 'Irrupción Cristalina1':{const [m]=yield* elegir(E,p,'Irrupción Cristalina: elige quién recibirá '+red(200*poderH(E,p))+' de daño. Los demás enemigos recibirán '+red(60*poderH(E,p))+'.',mons(E,q),{ia:'dano200'});if(!m)break;const l=mons(E,q);yield* magia(c,l);yield* danoHechizo(E,l,x=>x===m?200:60);break}
 case 'Irrupción Cristalina2':{const [t]=yield* elegir(E,p,'Irrupción Cristalina: elige qué monstruo de tu mano o cementerio invocar',[...j.mano,...j.tumba].filter(cruza),{ia:'revivir'});if(t&&libres(j.m)&&(sacar(j.mano,t)||sacar(j.tumba,t)))yield* invocar(E,t,p);break}
 case 'Cartomancia Astral0':yield* robar(E,p,2);break;
 case 'Cartomancia Astral1':{const v=j.mazo.slice(-6).reverse(),n=Math.min(2,v.length);for(const t of yield* elegir(E,p,'Cartomancia Astral: elige '+(n>1?'2 cartas':'1 carta')+' para tu mano',v,{min:n,max:n,ia:'tomar'}))if(sacar(j.mazo,t)){j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id,oculta:true}}mezclar(E,j.mazo);break}
 case 'Cartomancia Astral2':{const [t]=yield* elegir(E,p,'Cartomancia Astral: elige qué Hechizo recuperar. Este turno cuesta 2 de mana menos.',j.tumba.filter(x=>esHec(x)&&x.n!==c.n),{ia:'tomar'});if(!t)break;sacar(j.tumba,t);j.mano.push(t);t.rebaja=E.num;yield {ev:'recuperar',j:p,c:t.id};if(j.mazo.length)yield* robar(E,p,1);break}
 case 'Cartomancia Astral3':E.partida[p+':cartomancia']=1;usar(E,p+':astral');yield {ev:'aviso',c:c.id,t:'Cartomancia Astral: este turno las cartas de '+(p?'tu rival':'tu mano')+' cuestan 1 de mana menos.'};yield* robar(E,p,Math.min(7-j.mano.length,j.mazo.length));break;
 case 'Brindis Ponzoñoso0':{const [m]=yield* elegir(E,p,'Brindis Ponzoñoso: elige a quién causar '+red(120*poderH(E,p))+' de daño y aplicar 2 Venenos',mons(E,q),{ia:'dano120'});if(!m)break;yield* magia(c,[m],{hoja:true});yield* danoYMald(E,[m],120,[['Veneno',{},2]]);break}
 case 'Brindis Ponzoñoso1':{const l=mons(E,q);yield* magia(c,l,{hoja:true});yield* danoYMald(E,l,0,[['Veneno',{},2]]);yield* venenoJ(E,q);break}
 case 'Brindis Ponzoñoso2':{const l=mons(E,q).filter(m=>m.f.mald.Veneno);yield* magia(c,l,{hoja:true});yield* danoHechizo(E,l,m=>Math.min(200,40*m.f.mald.Veneno.n));break}
 case 'Brindis Ponzoñoso3':{E.partida[p+':brindis']=1;const l=mons(E,q);yield* magia(c,l,{hoja:true});for(const m of l){while(m.f&&(!m.f.mald.Veneno||m.f.mald.Veneno.n<5)&&(yield* maldecir(E,m,'Veneno')));yield* maldecir(E,m,'Putrefacción',{turnos:2})}for(let i=0;i<2;i++)yield* venenoJ(E,q);break}
 case 'Zarpazo Salvaje0':{const [m]=yield* elegir(E,p,'Zarpazo Salvaje: elige a quién causar '+red(100*poderH(E,p))+' de daño y aplicar Sangrado',mons(E,q),{ia:'dano100'});if(!m)break;yield* magia(c,[m],{garra:true});yield* danoYMald(E,[m],100,[['Sangrado',{turnos:2}]]);break}
 case 'Zarpazo Salvaje1':{const l=mons(E,q);yield* magia(c,l,{garra:true});yield* danoYMald(E,l,50,[['Sangrado',{turnos:2}]]);break}
 case 'Zarpazo Salvaje2':{const [m]=yield* elegir(E,p,'Zarpazo Salvaje: elige quién gana Furia, Vampirismo y 1 ataque más',mons(E,p),{ia:'aliado'});if(!m)break;for(const k of ['Furia','Vampirismo'])yield* aura(E,m,k,{exp:E.num});if(m.f)m.f.extra++;break}
 case 'Zarpazo Salvaje3':{const l=mons(E,q).filter(m=>m.f.mald.Sangrado);yield* magia(c,l,{garra:true});yield* danoHechizo(E,l,130);for(const m of mons(E,p))yield* curarM(E,m,hpMax(E,m)*.3);break}
 case 'Esfera del Vacío0':{const [m]=yield* elegir(E,p,'Esfera del Vacío: elige a quién causar '+red(130*poderH(E,p))+' de daño y aplicar Silencio',mons(E,q),{ia:'dano130'});if(!m)break;yield* magia(c,[m],{alma:true});yield* danoYMald(E,[m],130,[['Silencio',{turnos:1}]]);break}
 case 'Esfera del Vacío1':{const l=mons(E,q);yield* magia(c,l,{alma:true});for(const m of l)yield* disipar(E,m);yield* danoHechizo(E,l,80);break}
 case 'Esfera del Vacío2':{const [m]=yield* elegir(E,p,'Esfera del Vacío: elige qué enemigo de costo 6 o menos silenciar y destruir',mons(E,q).filter(m=>def(m).costo<=6),{ia:'fulminar'});if(!m)break;yield* magia(c,[m],{alma:true});yield* maldecir(E,m,'Silencio',{turnos:1});yield* destruir(E,m,{});break}
 case 'Esfera del Vacío3':{E.partida[p+':vacio']=1;const l=mons(E,q),n=Math.min(240,20*monstruosMuertos(E).length);yield* magia(c,l,{alma:true});const k=Math.min(2,(yield* danoHechizo(E,l,n)).length,j.mazo.length);if(k)yield* robar(E,p,k);break}
 case 'Danza del Dragón0':{const [m]=yield* elegir(E,p,'Danza del Dragón: elige a quién causar '+red(180*poderH(E,p))+' de daño. Otro enemigo al azar recibirá '+red(80*poderH(E,p))+'.',mons(E,q),{ia:'dano180'});if(!m)break;const o=mons(E,q).filter(x=>x!==m),l=o.length?[m,uno(E,o)]:[m];yield* magia(c,l,{lava:true});yield* danoHechizo(E,l,x=>x===m?180:80);break}
 case 'Danza del Dragón1':for(const m of mons(E,p)){animo(E,m,30);yield* aura(E,m,'Fuego',{exp:E.num+1})}break;
 case 'Danza del Dragón2':for(let i=0;i<6&&!E.j[q].caido;i++){const l=mons(E,q);if(!l.length){yield* danarJ(E,q,60*poderH(E,p),{tipo:'hechizo'});continue}const t=uno(E,l);yield* magia(c,[t],{lava:true});yield* danoHechizo(E,[t],60)}break;
 case 'Danza del Dragón3':{E.partida[p+':danza']=1;const l=mons(E,q);yield* magia(c,l,{lava:true});yield* danoYQuema(E,l,mons(E,p).some(m=>def(m).raza==='Dragón')?200:150);break}
 case 'Contragolpe Ígneo0':{const l=mons(E,q);yield* magia(c,l,{lava:true});yield* danoYQuema(E,l,60);break}
 case 'Contragolpe Ígneo1':for(const m of mons(E,p)){for(const k of Object.keys(m.f.mald))yield* limpiar(E,m,k);yield* aura(E,m,'Protección',{exp:E.num+1})}break;
 case 'Contragolpe Ígneo2':{const [m]=yield* elegir(E,p,'Contragolpe Ígneo: elige quién ataca 1 vez más y daña más a los enemigos con Quemadura',mons(E,p),{ia:'aliado'});if(m){m.f.extra++;m.f.igneo=E.num;yield {ev:'efecto',c:m.id}}break}
 case 'Contragolpe Ígneo3':E.partida[p+':contragolpe']=E.num+1;for(const m of mons(E,p))yield {ev:'efecto',c:m.id};break;
 case 'Brazo de Hierro0':{const [m]=yield* elegir(E,p,'Brazo de Hierro: elige quién gana 50 de ATK este turno',mons(E,p),{ia:'aliado'});if(m){animo(E,m,50);yield {ev:'efecto',c:m.id}}break}
 case 'Brazo de Hierro1':case 'Brazo de Hierro3':{const s=modo===3,[m]=yield* elegir(E,p,'Brazo de Hierro: elige quién gana '+(s?'50 de ATK y 100':'20 de ATK y 40')+' de HP máximo mientras siga en el campo',mons(E,p),{ia:'aliado'});if(!m)break;if(s){E.partida[p+':brazo']=1;for(const k of Object.keys(m.f.mald))yield* limpiar(E,m,k)}m.f.hierro=(m.f.hierro||0)+(s?50:20);m.f.hpX+=s?100:40;yield {ev:'crece',c:m.id,n:s?100:40};break}
 case 'Brazo de Hierro2':{const [m]=yield* elegir(E,p,'Brazo de Hierro: elige quién golpeará con su ATK',mons(E,p),{ia:'brazo'});if(!m)break;const n=atk(E,m),[t]=yield* elegir(E,p,'Brazo de Hierro: elige a quién causar '+red(n*poderH(E,p))+' de daño y aplicar Encadenado',mons(E,q),{ia:'dano'+n});if(!t)break;yield {ev:'salto',c:m.id,a:[t.id],mangual:true,magia:true};yield* danoYMald(E,[t],n,[['Encadenado',{turnos:1}]]);break}
 case 'Lanza del Ocaso0':{const [m]=yield* elegir(E,p,'Lanza del Ocaso: elige a quién causar '+red(140*poderH(E,p))+' de daño y aplicar Quemadura',mons(E,q),{ia:'dano140'});if(!m)break;yield* magia(c,[m],{lava:true});yield* danoYQuema(E,[m],140);break}
 case 'Lanza del Ocaso1':{const l=yield* elegir(E,p,'Lanza del Ocaso: elige hasta 2 enemigos. Los que tengan Congelación reciben más daño.',mons(E,q),{min:1,max:Math.min(2,mons(E,q).length),ia:'danar'});yield* magia(c,l,{lava:true});yield* danoHechizo(E,l,m=>m.f.mald.Congelación?140:90);break}
 case 'Lanza del Ocaso2':{const [m]=yield* elegir(E,p,'Lanza del Ocaso: elige a quién quitar todas sus Auras y causar '+red(180*poderH(E,p))+' de daño',mons(E,q),{ia:'dano180'});if(!m)break;yield* magia(c,[m],{lava:true});yield* disipar(E,m);yield* danoHechizo(E,[m],180);break}
 case 'Lanza del Ocaso3':{const [m]=yield* elegir(E,p,'Lanza del Ocaso: elige a quién causar '+red(200*poderH(E,p))+' de daño. Si lo destruye, la carta vuelve a tu mano.',mons(E,q),{ia:'dano200'});if(!m)break;yield* magia(c,[m],{lava:true});if((yield* danoHechizo(E,[m],200)).length&&c.f)c.f.regresa=true;break}
 case 'Plaga Subterránea0':{const [m]=yield* elegir(E,p,'Plaga Subterránea: elige a quién causar '+red(80*poderH(E,p))+' de daño y aplicar 1 Veneno',mons(E,q),{ia:'dano80'});if(!m)break;yield* magia(c,[m],{hoja:true});yield* danoYMald(E,[m],80,[['Veneno']]);break}
 case 'Plaga Subterránea1':{const [z]=yield* elegir(E,p,'Plaga Subterránea: elige qué Reliquia rival destruir',relis(E,q),{ia:'danar'});if(!z)break;const m=buscar(E,z.f.port);yield* destruirR(E,z);if(m)for(let i=0;i<2;i++)yield* maldecir(E,m,'Veneno');break}
 case 'Plaga Subterránea2':{const [m]=yield* elegir(E,p,'Plaga Subterránea: elige qué enemigo con Veneno pierde 40 % de su HP máximo, hasta 200',mons(E,q).filter(m=>m.f.mald.Veneno),{ia:'colapso'});if(!m)break;yield* magia(c,[m],{hoja:true});yield* danarM(E,m,Math.min(200,hpMax(E,m)*.4),{tipo:'efecto'});if(moribundo(E,m))yield* destruir(E,m,{});break}
 case 'Plaga Subterránea3':for(let i=0;i<5;i++){const l=mons(E,q);if(!l.length)break;const t=uno(E,l);yield* magia(c,[t],{hoja:true});yield* danoYMald(E,[t],40,[['Veneno']])}break;
 case 'Decreto de Guerra0':{const [m]=yield* elegir(E,p,'Decreto de Guerra: elige quién gana Furia y Frenesí este turno',mons(E,p),{ia:'aliado'});if(m)for(const k of ['Furia','Frenesí'])yield* aura(E,m,k,{exp:E.num});break}
 case 'Decreto de Guerra1':for(const m of mons(E,p))yield* aura(E,m,'Armadura',{pct:.3,exp:E.num+1});break;
 case 'Decreto de Guerra2':for(const m of mons(E,p))yield* aura(E,m,'Furia',{exp:E.num});break;
 case 'Decreto de Guerra3':E.partida[p+':decreto']=1;for(const m of mons(E,p)){yield* aura(E,m,'Furia',{exp:E.num});yield* aura(E,m,'Escudo',{n:2})}break;
 case 'Calavera Maldita0':{const [m]=yield* elegir(E,p,'Calavera Maldita: elige a quién causar '+red(80*poderH(E,p))+' de daño y aplicar Putrefacción',mons(E,q),{ia:'dano80'});if(!m)break;yield* magia(c,[m],{alma:true});yield* danoYMald(E,[m],80,[['Putrefacción',{turnos:2}]]);break}
 case 'Calavera Maldita1':yield* perder(E,q,1);break;
 case 'Calavera Maldita2':{const [z]=yield* elegir(E,p,'Calavera Maldita: elige qué Reliquia rival robar',saqueables(E,q),{ia:'tomar'});if(!z)break;const [m]=yield* elegir(E,p,'Calavera Maldita: elige a quién equipar '+z.n,mons(E,p),{ia:'aliado'});if(!m||!libres(j.a))break;E.j[q].a[z.f.pos]=null;yield* equipar(E,z,p,m);break}
 case 'Calavera Maldita3':{E.partida[p+':calavera']=1;yield* perder(E,q,2);const n=Math.min(3,E.j[q].mana);if(n){yield* mana(E,q,-n);yield* mana(E,p,n)}break}
 case 'Espíritu Yamikai0':{const [m]=yield* elegir(E,p,'Espíritu Yamikai: '+140+' de daño a un monstruo',mons(E,q),{ia:'dano140'});if(m)yield* danoHechizo(E,[m],140);break}
 case 'Espíritu Yamikai1':yield* danoHechizo(E,mons(E,q),60);break;
 case 'Espíritu Yamikai2':for(let i=0;i<2;i++)if(libres(j.m))yield* invocar(E,nueva(E,'Dragón Espectral',0,p,true),p);break;
 case 'Espíritu Yamikai3':yield* danarJ(E,q,150+40*mons(E,p).filter(m=>def(m).raza==='Dragón').length,{tipo:'hechizo'});break;
 }}

/* Cinerath: una bola de fuego de daño de efecto */
function* bola(E,m,t,n){if(m.f)yield {ev:'salto',c:m.id,a:[t.id],fuego:true};yield* danarM(E,t,n*Math.max(0,1+recibe(E,t)),{tipo:'efecto'});if(moribundo(E,t))yield* destruir(E,t,{})}
function* cenizas(E,p){const m=tiene(E,p,'Cinerath',3)[0],j=E.j[p],q=1-p,h=j.tumba.filter(esHec);if(!m||!h.length||!mons(E,q).length||usado(E,p+':cenizas'))return;
 const l=yield* elegir(E,p,'Cinerath: puedes devolver a tu mazo hasta 3 Hechizos; cada uno lanza una bola de fuego',h,{min:0,max:3,ia:'cenizas'});if(!l.length)return;
 usar(E,p+':cenizas');const n=atk(E,m);for(const c of l)if(sacar(j.tumba,c))j.mazo.push(c);mezclar(E,j.mazo);yield {ev:'reciclar',j:p,c:m.id,n:l.length};
 for(let i=0;i<l.length;i++){const v=mons(E,q);if(!v.length)return;const t=uno(E,v),f=t.f;yield* bola(E,m,t,n);if(t.f&&t.f===f)yield* maldecir(E,t,'Quemadura',{turnos:2})}}

/* ---------- Acciones ---------- */
const JUGAR=['invocar','equipar','hechizo'],quedan=(E,p)=>Math.max(0,CARTAS_TURNO-(E.usos[p+':cartas']||0)),juega=(E,p)=>{E.usos[p+':cartas']=(E.usos[p+':cartas']||0)+1};
function legales(E){const l=posibles(E);return quedan(E,E.turno)?l:l.filter(o=>!JUGAR.includes(o.t))}
function posibles(E){const p=E.turno,q=1-p,j=E.j[p],o=[];
 if(E.fase==='batalla'){
  for(const m of j.m){if(!m||!puedeAtacar(E,m))continue;
   if(m.f.mald.Confusión){if(objetivos(E,m).length||!mons(E,q).length)o.push({t:'atacar',id:m.id,a:'azar'});continue}
   if(!mons(E,q).length){o.push({t:'atacar',id:m.id,a:es(m,'Erenmus')?'azar':'J'});continue}
   if(m.f.danza===E.num){if(objetivos(E,m).length)o.push({t:'atacar',id:m.id,a:'azar'});continue}
   const l=objetivos(E,m);if(es(m,'Erenmus')){if(l.length)o.push({t:'atacar',id:m.id,a:'azar'})}
   else for(const x of l)o.push({t:'atacar',id:m.id,a:x.id});
   if(elem(m)==='Fuego'&&lleva(E,m,'Magnastorm',1).length&&mons(E,q).filter(x=>atacable(E,x)).length>1)o.push({t:'atacar',id:m.id,a:'todos'});
   if(es(m,'Falcedrax')&&m.r>=3&&j.mana>=3&&!usado(E,m.id+':tempestad')&&mons(E,q).some(x=>atacable(E,x)))o.push({t:'atacar',id:m.id,a:'tempestad'})}
  o.push({t:'principal2'});return o}
 if(pjListo(E,p))o.push({t:'personaje'});
 const sitio=libres(j.m)>0;
 for(const c of j.mano){const d=def(c);
  if(c.n==='Nautilus'&&c.r>=1&&mons(E,p).some(tributo))o.push({t:'invocar',id:c.id,modo:'sacrificio',costo:0});
  if(c.n==='Dracodarkness'&&mons(E,p).some(estirpe))o.push({t:'invocar',id:c.id,modo:'ofrenda',costo:0});
  if(esMon(c)){
   if(sitio){const pc=cobro(E,p,precio(E,c)),pm=cobro(E,p,precio(E,c,4));if(j.mana>=pc)o.push({t:'invocar',id:c.id,modo:'normal',costo:pc});
    if(c.n==='Azekiel'&&j.mana>=pm)o.push({t:'invocar',id:c.id,modo:'mitad',costo:pm});
    if(c.n==='Gamasil'&&c.r>=1&&!usado(E,p+':gamasil')&&j.tumba.filter(x=>elem(x)==='Agua').length===3)o.push({t:'invocar',id:c.id,modo:'gratis',costo:0})}
   if(c.n==='Azekiel'&&c.r>=1&&j.mazo.some(buscaAzekiel))o.push({t:'hab',id:c.id,h:'buscar'});
   if(c.n==='Celotus'&&c.r>=3&&sitio&&!usado(E,p+':celotusS')&&parejas(j,c).length)o.push({t:'hab',id:c.id,h:'resurgir'});
   if(c.n==='Ra'&&sitio&&j.tumba.length>=10)o.push({t:'hab',id:c.id,h:'amanecer'});
   if(c.n==='Arkael'&&!usado(E,p+':arkael'))o.push({t:'hab',id:c.id,h:'ofrecer'});
   if(c.n==='Kobaltion'&&j.mazo.length)o.push({t:'hab',id:c.id,h:'cambio'})}
  else if(esRel(c)){const pc=cobro(E,p,precio(E,c));if(j.mana>=pc&&libres(j.a))for(const m of mons(E,p))o.push({t:'equipar',id:c.id,a:m.id,costo:pc})}
  else if(j.mana>=costoHechizo(E,c,p)&&libres(j.a))for(const i of modosHechizo(E,c,p))o.push({t:'hechizo',id:c.id,modo:i,costo:costoHechizo(E,c,p)})}
 for(const m of mons(E,p)){
  for(const [n,r,h,pago,vale] of ACTIVAS){const z=lleva(E,m,n,r)[0];if(z&&j.mana>=pago&&!usado(E,p+':'+h)&&vale(E,p,q,m))o.push({t:'hab',id:z.id,h})}
  {const v=lleva(E,m,'Vulkathar',3)[0],d=lleva(E,m,'Dravoltar',3)[0],k=lleva(E,m,'Nocthyra',3)[0],a=lleva(E,m,'Ignisar',2)[0],g=lleva(E,m,'Aetherion',1).sort((x,y)=>(y.f.gotas||0)-(x.f.gotas||0))[0],hay=mons(E,q).length>0,ya=h=>usado(E,p+':'+h),pon=(z,h)=>o.push({t:'hab',id:z.id,h});
   if(v&&hay&&hp(E,m)>V(1,10)&&!ya('desatar'))pon(v,'desatar');if(d&&hay&&j.mana>=3&&!ya('canonazo'))pon(d,'canonazo');
   if(k&&j.mana>=3&&libres(j.m)&&sueltos(E,q).length&&!ya('soberania'))pon(k,'soberania');if(a&&j.hp>50&&!ya('pacto'))pon(a,'pacto');
   if(g){const n=g.f.gotas||0;if(n>=2&&!ya('sorbo'))pon(g,'sorbo');if(g.r>=2&&n>=3&&j.mazo.length&&!ya('destilar'))pon(g,'destilar');if(g.r>=3&&n>=5&&hay&&!ya('botella'))pon(g,'botella')}}
  {const l=lleva(E,m,'Requiax',1).sort((a,b)=>(b.f.balas||0)-(a.f.balas||0)),z=l[0],t=l.find(z=>z.r>=3&&z.f.balas>=4);if(z&&z.f.balas>=1&&mons(E,q).length&&!usado(E,p+':disparo',2))o.push({t:'hab',id:z.id,h:'disparo'});if(t&&!usado(E,p+':tambor'))o.push({t:'hab',id:t.id,h:'tambor'})}
  if(!usado(E,p+':muda')&&(m.f.dano>0||tiposMald(m))&&mons(E,q).some(t=>venenosDe(t)>=2)){const z=lleva(E,m,'Basilyth',2)[0];if(z)o.push({t:'hab',id:z.id,h:'muda'})}
  {const z=lleva(E,m,'Malakrath',3)[0];if(z&&j.mana>=2&&!usado(E,m.id+':ojo')&&mons(E,q).some(t=>!t.f.mald.Posesión))o.push({t:'hab',id:z.id,h:'tirania'})}
  {const z=lleva(E,m,'Zafragor',2).filter(z=>z.f.cristales>=3).sort((a,b)=>b.f.cristales-a.f.cristales)[0];if(z&&mons(E,q).length&&!usado(E,m.id+':agarre'))o.push({t:'hab',id:z.id,h:'agarre'})}
  if(es(m,'Dracodarkness')&&m.r>=1&&!usado(E,m.id+':tinieblas')&&E.j[0].tumba.length+E.j[1].tumba.length)o.push({t:'hab',id:m.id,h:'tinieblas'});
  if(es(m,'Obsidrax')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':obsidrax'))o.push({t:'hab',id:m.id,h:'colapso'});
  if(es(m,'Hirkanor')&&m.r>=3&&libres(j.a)&&!usado(E,p+':hirkanor')&&(j.mazo.some(esRel)||j.tumba.some(esRel)))o.push({t:'hab',id:m.id,h:'forja'});
  if(es(m,'Astraeon')&&m.r>=2&&(m.f.estrellas||0)>=2&&j.mazo.length&&!usado(E,m.id+':estela'))o.push({t:'hab',id:m.id,h:'estela'});
  if(es(m,'Ossarkan')&&m.r>=3&&sitio&&j.mana>=2&&!usado(E,p+':ossarkan')&&E.j[q].tumba.some(esMon))o.push({t:'hab',id:m.id,h:'alzar'});
  if(es(m,'Nautilus')&&m.r>=2&&j.mana>=3&&!usado(E,p+':tridente')&&presos(E,q).length)o.push({t:'hab',id:m.id,h:'tridente'});
  if(es(m,'Grifaldor')&&m.r>=3&&j.mana>=2&&!usado(E,p+':vendaval')&&ligeros(E,q).length)o.push({t:'hab',id:m.id,h:'vendaval'});
  if(es(m,'Ursakar')&&m.r>=3&&j.mana>=2&&!usado(E,p+':glacial')&&mons(E,q).length)o.push({t:'hab',id:m.id,h:'glacial'});
  if(es(m,'Monolithor')&&m.r>=2&&(m.f.cargas||0)>=3&&!usado(E,m.id+':nucleo')&&mons(E,q).length)o.push({t:'hab',id:m.id,h:'nucleo'});
  if(es(m,'Anubis')&&m.r>=1&&j.mano.length&&j.mazo.length&&!usado(E,m.id+':ofrenda'))o.push({t:'hab',id:m.id,h:'ofrenda'});
  if(es(m,'Seth')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':trono'))o.push({t:'hab',id:m.id,h:'trono'});
  if(es(m,'Anubis')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':juicio'))o.push({t:'hab',id:m.id,h:'juicio'});
  if(es(m,'Sanguira')&&m.r>=3&&j.mana>=3&&sitio&&!usado(E,p+':beso')&&besables(E,q).length)o.push({t:'hab',id:m.id,h:'beso'});
  if(es(m,'Calabrixa')&&m.r>=3&&!usado(E,p+':noche')&&mons(E,q).length&&mons(E,p).some(x=>x.n==='Calabaza Voraz'))o.push({t:'hab',id:m.id,h:'noche'});
  if(es(m,'Morvenox')&&m.r>=3&&!usado(E,p+':morvenox')&&mons(E,q).some(x=>x.f.mald.Veneno))o.push({t:'hab',id:m.id,h:'estallar'});
  if(es(m,'Zahrakan')&&m.r>=3&&!usado(E,p+':deseo')&&deseos(E,m).length)o.push({t:'hab',id:m.id,h:'deseo'});
  if(es(m,'Faelkor')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':roble'))o.push({t:'hab',id:m.id,h:'roble'});
  if(es(m,'Voltusk')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':tormenta'))o.push({t:'hab',id:m.id,h:'tormenta'});
  if(es(m,'Aquilor')&&m.r>=3&&j.mana>=2&&j.mazo.some(esMon)&&!usado(E,p+':mirada'))o.push({t:'hab',id:m.id,h:'mirada'});
  if(es(m,'Marekai')&&m.r>=3&&j.mana>=3&&barribles(E,q).length&&!usado(E,p+':maremoto'))o.push({t:'hab',id:m.id,h:'maremoto'});
  if(es(m,'Carnathor')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':carnicero'))o.push({t:'hab',id:m.id,h:'carnicero'});
  if(es(m,'Vesperak')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':enjambre'))o.push({t:'hab',id:m.id,h:'enjambre'});
  if(es(m,'Bastior')&&m.r>=3&&j.mana>=3&&!usado(E,p+':consagrar'))o.push({t:'hab',id:m.id,h:'consagrar'});
  if(es(m,'Aurokron')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':metal'))o.push({t:'hab',id:m.id,h:'metal'});
  if(es(m,'Coralion')&&m.r>=3&&j.mana>=3&&!usado(E,p+':muralla'))o.push({t:'hab',id:m.id,h:'muralla'});
  if(es(m,'Gorvath')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':sismico'))o.push({t:'hab',id:m.id,h:'sismico'});
  if(es(m,'Krionthar')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':era'))o.push({t:'hab',id:m.id,h:'era'});
  if(es(m,'Runakhar')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':eras'))o.push({t:'hab',id:m.id,h:'eras'});
  if(es(m,'Magnethar')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':polos'))o.push({t:'hab',id:m.id,h:'polos'});
  if(es(m,'Kolossar')&&m.r>=3&&j.mana>=4&&mons(E,q).some(t=>hp(E,t)<hp(E,m))&&!usado(E,p+':montana'))o.push({t:'hab',id:m.id,h:'montana'});
  if(es(m,'Pestalgor')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&hp(E,m)>red(hpMax(E,m)*.2)&&!usado(E,p+':estallido'))o.push({t:'hab',id:m.id,h:'estallido'});
  if(es(m,'Fenrath')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&monstruosMuertos(E).length&&!usado(E,p+':almas'))o.push({t:'hab',id:m.id,h:'almas'});
  if(es(m,'Osgorath')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&hp(E,m)>red(hpMax(E,m)*.2)&&!usado(E,p+':tiempos'))o.push({t:'hab',id:m.id,h:'tiempos'});
  if(es(m,'Pyraxes')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':alientoSolar'))o.push({t:'hab',id:m.id,h:'alientoSolar'});
  if(es(m,'Azgareth')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':sentencia'))o.push({t:'hab',id:m.id,h:'sentencia'});
  if(es(m,'Mogrulth')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':podredumbre'))o.push({t:'hab',id:m.id,h:'podredumbre'});
  if(es(m,'Cindralok')&&m.r>=3&&j.mana>=3&&mons(E,q).some(t=>t.f.mald.Quemadura)&&!usado(E,p+':juicioLlamas'))o.push({t:'hab',id:m.id,h:'juicioLlamas'});
  if(es(m,'Krokthul')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':espesura'))o.push({t:'hab',id:m.id,h:'espesura'});
  if(es(m,'Cervandor')&&m.r>=3&&j.mana>=4&&sitio&&caidos(E,p).length&&!usado(E,p+':arboleda'))o.push({t:'hab',id:m.id,h:'arboleda'});
  if(es(m,'Zarkhul')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':vacio'))o.push({t:'hab',id:m.id,h:'vacio'});
  if(es(m,'Gravemor')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':devorador'))o.push({t:'hab',id:m.id,h:'devorador'});
  if(es(m,'Jotunvar')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':hacha'))o.push({t:'hab',id:m.id,h:'hacha'});
  if(es(m,'Karvoth')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':funerario'))o.push({t:'hab',id:m.id,h:'funerario'});
  if(es(m,'Terragor')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':veredicto'))o.push({t:'hab',id:m.id,h:'veredicto'});
  if(es(m,'Eldoran')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&j.tumba.some(esHec)&&!usado(E,p+':iraCielo'))o.push({t:'hab',id:m.id,h:'iraCielo'});
  if(es(m,'Kaelion')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':milHojas'))o.push({t:'hab',id:m.id,h:'milHojas'});
  if(es(m,'Nahirion')&&m.r>=3&&j.mana>=2&&!usado(E,p+':cascada'))o.push({t:'hab',id:m.id,h:'cascada'});
  if(es(m,'Altharion')&&m.r>=3&&j.mana>=4&&!m.f.ataques&&!m.f.quieto&&!usado(E,p+':celeste'))o.push({t:'hab',id:m.id,h:'celeste'});
  if(es(m,'Zephyrak')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':huracan'))o.push({t:'hab',id:m.id,h:'huracan'});
  if(es(m,'Velisath')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':tela'))o.push({t:'hab',id:m.id,h:'tela'});
  if(es(m,'Skolgarth')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':emboscada'))o.push({t:'hab',id:m.id,h:'emboscada'});
  if(es(m,'Thalgorak')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':olaColosal'))o.push({t:'hab',id:m.id,h:'olaColosal'});
  if(es(m,'Kaldrion')&&m.r>=3&&(m.f.presion||0)>=3&&mons(E,q).length&&!usado(E,p+':valvula'))o.push({t:'hab',id:m.id,h:'valvula'});
  if(es(m,'Lithorok')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':chatarra'))o.push({t:'hab',id:m.id,h:'chatarra'});
  if(es(m,'Krisorax')&&m.r>=3&&j.mana>=4&&!usado(E,p+':lluviaAcero'))o.push({t:'hab',id:m.id,h:'lluviaAcero'});
  if(es(m,'Nacarion')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':joya'))o.push({t:'hab',id:m.id,h:'joya'});
  if(es(m,'Araknyss')&&m.r>=3&&j.mana>=3&&mons(E,q).some(t=>venenosDe(t)>=3)&&!usado(E,p+':capullo'))o.push({t:'hab',id:m.id,h:'capullo'});
  if(es(m,'Thordrim')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':trueno'))o.push({t:'hab',id:m.id,h:'trueno'});
  if(es(m,'Aeronyx')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':tempestadZafiro'))o.push({t:'hab',id:m.id,h:'tempestadZafiro'});
  if(es(m,'Drosarion')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':devorar'))o.push({t:'hab',id:m.id,h:'devorar'});
  if(es(m,'Gorumbak')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':esporas'))o.push({t:'hab',id:m.id,h:'esporas'});
  if(es(m,'Carmesius')&&m.r>=2&&j.hp>60&&j.mazo.length&&!usado(E,p+':pactoCarmesi'))o.push({t:'hab',id:m.id,h:'pactoCarmesi'});
  if(es(m,'Carmesius')&&m.r>=3&&j.mana>=4&&sitio&&monstruosMuertos(E).some(llamable)&&!usado(E,p+':llamadoCarmesi'))o.push({t:'hab',id:m.id,h:'llamadoCarmesi'});
  if(es(m,'Calderyx')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':anilloMagma'))o.push({t:'hab',id:m.id,h:'anilloMagma'});
  if(es(m,'Quelodron')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':caidaColoso'))o.push({t:'hab',id:m.id,h:'caidaColoso'});
  if(es(m,'Tauroskar')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':alud'))o.push({t:'hab',id:m.id,h:'alud'});
  if(es(m,'Leviatrón')&&m.r>=3&&j.mana>=4&&mons(E,q).length&&!usado(E,p+':rayoAbismo'))o.push({t:'hab',id:m.id,h:'rayoAbismo'});
  if(es(m,'Halkyron')&&m.r>=3&&j.mana>=3&&!usado(E,p+':bombardeo'))o.push({t:'hab',id:m.id,h:'bombardeo'});
  if(es(m,'Serkator')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':cadenaCuchilla'))o.push({t:'hab',id:m.id,h:'cadenaCuchilla'});
  if(es(m,'Yvandor')&&m.r>=3&&j.mana>=3&&sitio&&j.mazo.some(cantable)&&!usado(E,p+':canto'))o.push({t:'hab',id:m.id,h:'canto'});
  if(es(m,'Robotus')&&m.r>=3&&j.mana>=3&&!usado(E,p+':andanada'))o.push({t:'hab',id:m.id,h:'andanada'});
  if(es(m,'Ofidrax')&&m.r>=3&&j.mana>=3&&(mons(E,q).some(t=>(t.f.mald.Veneno?.n||0)<5)||E.j[q].veneno<5)&&!usado(E,p+':nube'))o.push({t:'hab',id:m.id,h:'nube'});
  if(es(m,'Kaprion')&&m.r>=3&&j.mana>=3&&!usado(E,p+':manada'))o.push({t:'hab',id:m.id,h:'manada'});
  if(es(m,'Meltus')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!E.partida[p+':cabalgata'])o.push({t:'hab',id:m.id,h:'cabalgata'});
  if(es(m,'Doryan')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':funcion'))o.push({t:'hab',id:m.id,h:'funcion'});
  if(es(m,'Rey Galandur')&&m.r>=3&&j.mana>=3&&mons(E,q).length&&!usado(E,p+':galandur'))o.push({t:'hab',id:m.id,h:'yunque'});
  if(es(m,'Selendur')&&m.r>=3&&j.mana>=2&&mons(E,q).length&&!usado(E,p+':selendur'))o.push({t:'hab',id:m.id,h:'equilibrio'});
  if(es(m,'Radagorn')&&m.r>=3&&j.mazo.length&&!usado(E,m.id+':sembrar',2))o.push({t:'hab',id:m.id,h:'sembrar'});
  if(es(m,'Arcana')&&!usado(E,m.id+':doble')&&j.mano.some(esHec)&&E.fase==='principal1'&&E.num>=3)o.push({t:'hab',id:m.id,h:'doble'});
  if(es(m,'Karonte')&&m.r>=2&&m.f.huesos>=5&&sitio&&!usado(E,m.id+':huesos')&&monstruosMuertos(E).length)o.push({t:'hab',id:m.id,h:'huesos'});
  if(es(m,'Oceanus')&&m.r>=3&&j.mana>=5&&sitio&&!usado(E,m.id+':marea')&&monstruosMuertos(E).some(x=>elem(x)==='Agua'))o.push({t:'hab',id:m.id,h:'marea'});
  if(es(m,'Gamasil')&&m.r>=3&&!usado(E,p+':gamasilS',2)&&j.tumba.some(x=>elem(x)==='Agua')&&mons(E,q).length+relis(E,q).length)o.push({t:'hab',id:m.id,h:'corriente'})}
 for(const c of j.tumba){
  if(c.n==='Marekai'&&c.r>=2&&j.mana>=2&&libres(j.m)&&!usado(E,p+':cuerpo'))o.push({t:'hab',id:c.id,h:'cuerpo'});
  if(c.n==='Corvenath'&&c.r>=2&&j.mana>=2&&sitio&&!E.partida[p+':corvenath'])o.push({t:'hab',id:c.id,h:'sinDescanso'});
  if(c.n==='Mekatronidas'&&c.r>=3&&!usado(E,p+':mekaS')&&j.tumba.filter(esRel).length>=2)o.push({t:'hab',id:c.id,h:'reensamblar'});
  if(c.n==='Nautilus'&&c.r>=3&&!mons(E,p).length&&mons(E,q).length>=2&&!usado(E,p+':nautilus')&&j.tumba.filter(hundido).length>=2)o.push({t:'hab',id:c.id,h:'abismo'});
  if(c.n==='Mortagar'&&c.r>=3&&!usado(E,p+':mortagar')&&mons(E,p).filter(noMuerto).length>=2)o.push({t:'hab',id:c.id,h:'juramento'});
  if(c.n==='Drakocias'&&c.r>=3&&!usado(E,p+':drako')&&mons(E,p).filter(ofrenda).length>=2)o.push({t:'hab',id:c.id,h:'despertar'});
  if(c.n==='Arkael'&&c.r>=2&&sitio&&!usado(E,p+':arkaelT')){const l=j.mano.filter(esMon);if(l.length>=2&&costoDe(l)>=8)o.push({t:'hab',id:c.id,h:'ascender'})}
  if(c.n==='Oceanus'&&c.r>=2&&!usado(E,p+':oceanusT')&&j.mano.filter(x=>elem(x)==='Agua').length>=2&&j.mazo.length>=1)o.push({t:'hab',id:c.id,h:'retorno'});
  if(c.n==='Megatormenta'&&c.r>=1&&!usado(E,p+':megaT')&&mons(E,p).length)o.push({t:'hab',id:c.id,h:'reciclar'})}
 if(E.fase==='principal1'&&E.num>=3)o.push({t:'batalla'});
 o.push({t:'fin'});return o}
/* Reliquias con efecto que se activa: nombre, rareza, habilidad, mana y condición. Una vez por turno por jugador */
const baratos=(E,q)=>mons(E,q).filter(m=>def(m).costo<=5),caidos=(E,p)=>E.j[p].tumba.filter(c=>esMon(c)&&def(c).costo<=5);
const ACTIVAS=[['Magmaryx',3,'erupcion',2,(E,p,q)=>mons(E,q).some(m=>m.f.mald.Quemadura)],['Heliondra',2,'solar',1,(E,p,q)=>mons(E,q).length>0],['Azurfang',3,'resaca',2,(E,p,q)=>baratos(E,q).length>0],
 ['Chronaris',3,'rebobinar',2,(E,p)=>E.j[p].tumba.some(esHec)],['Lumenario',2,'bendecir',1,(E,p)=>mons(E,p).some(m=>!m.f.auras.Escudo)],['Lumenario',3,'plegaria',3,(E,p)=>caidos(E,p).length>0&&libres(E.j[p].m)>0],['Grimnox',3,'pagina',2,(E,p,q)=>mons(E,q).length>0],
 ['Garrakesh',3,'bestia',3,(E,p,q)=>mons(E,q).length>0],['Corsarion',3,'fantasma',3,(E,p,q)=>mons(E,q).length>0],['Sangralyr',2,'melodia',2,(E,p,q)=>mons(E,q).length>0],['Sangralyr',3,'cancion',0,(E,p,q)=>mons(E,q).length>0&&E.j[p].hp>80],
 ['Desideris',3,'tresDeseos',2,(E,p)=>anhelos(E,p).length>0],['Basilyth',3,'basilisco',3,(E,p,q)=>mons(E,q).length>0],['Atenkar',3,'fragmentoSol',3,(E,p,q)=>mons(E,q).length>0],['Nemoralis',3,'raices',2,(E,p,q)=>mons(E,q).length>0],
 ['Skaldryx',3,'alientoArco',3,()=>true],['Vendavia',3,'saltoViento',2,()=>true],['Pavorak',3,'furiaEscarlata',2,(E,p,q,m)=>m.f.dano>0&&mons(E,q).length>0],['Jaderon',3,'ordenJade',3,()=>true],['Zarcelion',3,'florecer',3,(E,p,q)=>mons(E,q).length>0],['Nevaskar',3,'gritoNorte',2,()=>true],['Behemor',3,'ofrendaInfernal',0,(E,p,q,m)=>E.fase==='principal1'&&!m.f.ataques&&mons(E,p).length>1]];
const llamable=x=>esMon(x)&&def(x).costo<=6&&def(x).raza!=='Deidad'; // Carmesius Secreta
/* Tres deseos de Desideris: no se repite el del turno propio anterior */
const ANHELO={C:'Robar 2 cartas',V:'Recuperar 100 HP',D:'100 de daño a un enemigo'};
const anhelos=(E,p)=>Object.keys(ANHELO).filter(k=>E.partida[p+':anheloAnt']!==k+(E.num-2)&&(k==='C'?E.j[p].mazo.length>=2:k==='V'?E.j[p].hp<HP:mons(E,1-p).length>0));
const disparo=M=>elem(M)==='Oscuridad'||noMuerto(M)?60:40;
const solar=t=>elem(t)==='Oscuridad'||noMuerto(t)?180:90;
/* Deseos de Zahrakan: los concedidos se guardan como texto en f.deseos */
const DESEO={F:'Fortuna: robas 2 cartas',P:'Poder: Furia y Vampirismo a un aliado',V:'Vida: Vitalidad de 40 % y Evasión a un aliado'};
const deseos=(E,m)=>Object.keys(DESEO).filter(k=>!(m.f.deseos||'').includes(k)&&(k!=='F'||E.j[m.f.de].mazo.length>=2));
const buscaAzekiel=c=>esMon(c)&&c.n!=='Azekiel'&&(def(c).clase==='Paladín'||elem(c)==='Luz');
const sueltos=(E,q)=>mons(E,q).filter(m=>def(m).costo<=4&&!equipadas(E,m).length);
const cantable=x=>esMon(x)&&elem(x)==='Natura'&&def(x).costo<=6&&x.n!=='Yvandor'; // Yvandor Secreta
const barribles=(E,q)=>mons(E,q).filter(m=>def(m).costo<=6); // Marekai Secreta
const ligeros=(E,q)=>mons(E,q).filter(m=>def(m).costo<=4),besables=(E,q)=>mons(E,q).filter(m=>m.f.mald.Sangrado&&!equipadas(E,m).length);
const presos=(E,q)=>mons(E,q).filter(m=>m.f.mald.Encadenado); // Nautilus Dorada
const hundido=x=>esMon(x)&&x.n!=='Nautilus';
const costoDe=l=>l.reduce((s,c)=>s+def(c).costo,0);
const tributo=m=>elem(m)==='Agua'&&def(m).costo>=4;
const ofrenda=m=>elem(m)==='Hielo'||def(m).raza==='Dragón';
function* hacer(E,x){yield* resolver(E,x);yield* pendientes(E);yield* coleras(E)}
function* resolver(E,x){const p=E.turno,q=1-p,j=E.j[p];
 if(x.t==='batalla'){yield* entrarBatalla(E);return}
 if(x.t==='principal2'){yield* salirBatalla(E);return}
 if(x.t==='fin')return;
 if(x.t==='personaje'){yield* habilidadPJ(E,p);return}
 const c=buscar(E,x.id);
 if(x.t==='atacar'){yield* atacar(E,c,x.a);return}
 if(x.t==='equipar'||x.t==='hechizo'||x.t==='invocar'&&['normal','mitad'].includes(x.modo))usar(E,p+':jugadas');
 if(x.t==='invocar'){if(x.modo==='gratis')usar(E,p+':gamasil');if(x.modo==='sacrificio'){const [s]=yield* elegir(E,p,'Nautilus: elige qué monstruo de Agua sacrificar',mons(E,p).filter(tributo),{ia:'sacrificio'});if(!s)return;yield* sacrificar(E,s)}
  if(x.modo==='ofrenda'){const [s]=yield* elegir(E,p,'Dracodarkness: elige qué monstruo de Oscuridad o Dragón destruir',mons(E,p).filter(estirpe),{min:0,ia:'sacrificio'});if(!s||!(yield* destruir(E,s,{}))||!libres(j.m)||!j.mano.includes(c))return}
  juega(E,p);yield* mana(E,p,-x.costo);sacar(j.mano,c);yield* invocar(E,c,p,{mitad:x.modo==='mitad',pagado:x.modo==='normal',pos:x.pos});return}
 if(x.t==='equipar'){juega(E,p);yield* mana(E,p,-x.costo);sacar(j.mano,c);yield* equipar(E,c,p,buscar(E,x.a));return}
 if(x.t==='hechizo'){juega(E,p);E.usos[p+':conjuros']=(E.usos[p+':conjuros']||0)+1;yield* mana(E,p,-x.costo);sacar(j.mano,c);const i=hueco(j.a);c.f={de:p,pos:i,hechizo:true};j.a[i]=c;yield {ev:'hechizo',c:c.id,j:p,modo:x.modo};
  for(const m of tiene(E,p,'Dark Castus',2))if((m.f.paginas||0)<5){m.f.paginas=(m.f.paginas||0)+1;yield {ev:'contador',c:m.id,k:'Páginas'}}
  for(const m of tiene(E,p,'Fulgoroth',1)){if(!m.f||!mons(E,q).length||!usar(E,m.id+':runas',2))continue;yield {ev:'efecto',c:m.id};const [t]=yield* elegir(E,p,'Fulgoroth: elige a quién aplicar Agotamiento',mons(E,q),{ia:'agotar'});if(t)yield* maldecir(E,t,'Agotamiento',{turnos:2})}
  if(E.usos[p+':conjuros']===1)for(const k of tiene(E,q,'Runakhar',2).slice(0,1)){yield {ev:'efecto',c:k.id};yield* danarJ(E,p,50,{tipo:'efecto'});if(E.j[q].mazo.length)yield* robar(E,q,1)}
  const as=tiene(E,p,'Ascuara',3)[0];if(as&&mons(E,q).length&&usar(E,p+':ascuara')){yield {ev:'efecto',c:as.id};const l=mons(E,q).filter(m=>m.f.mald.Quemadura);
   if(l.length)yield* avivar(E,l,q,1);else for(const m of mons(E,q))yield* maldecir(E,m,'Quemadura',{turnos:2})}
  for(const m of tiene(E,p,'Cinerath',1)){if(!m.f||!mons(E,q).length||!usar(E,m.id+':brasa',2))continue;const [t]=yield* elegir(E,p,'Cinerath: elige a quién causar '+red(atk(E,m)*.5)+' de daño',mons(E,q),{ia:'brasa'});if(t)yield* bola(E,m,t,atk(E,m)*.5)}
  const sabios=tiene(E,p,'Eldoran',1),estudia=E.usos[p+':conjuros']===1&&sabios.some(m=>m.r>=2);
  yield* hechizo(E,c,p,x.modo);yield* dobleConjuro(E,c,p,x.modo);j.a[i]=null;if(c.f.regresa){c.f=null;j.mano.push(c);yield {ev:'recuperar',j:p,c:c.id}}else aTumba(E,c);yield {ev:'hechizoFin',c:c.id,j:p};yield* gota(E,p);
  for(const m of sabios){const l=mons(E,q);if(!m.f||m.f.letal||callado(m)||!l.length)continue;const t=uno(E,l);yield {ev:'salto',c:m.id,a:[t.id]};yield* rafaga(E,[t],40)}
  if(estudia&&j.mazo.length)yield* robar(E,p,1);
  if(portadores(E,p,'Grimnox').length&&mons(E,q).length&&usar(E,p+':grimnox',2)){const t=uno(E,mons(E,q)),g=portadores(E,p,'Grimnox')[0];yield {ev:'salto',c:g.id,a:[t.id],alma:true,pagina:true};yield* rafaga(E,[t],40)}
  if(portadores(E,p,'Zarcelion',1).length&&!usado(E,p+':saviaZ')){const [h]=heridos(E,p);if(h){usar(E,p+':saviaZ');yield {ev:'efecto',c:portadores(E,p,'Zarcelion',1)[0].id};yield* curarM(E,h,60)}}
  if(portadores(E,p,'Chronaris',2).length&&j.mazo.length&&usar(E,p+':chronaris'))yield* robar(E,p,1);return}
 yield {ev:'habilidad',c:c.id,j:p,h:x.h};
 switch(x.h){
 case 'buscar':{yield* descartar(E,p,c);const [t]=yield* elegir(E,p,'Azekiel: elige qué monstruo agregar a tu mano',ordenado(j.mazo.filter(buscaAzekiel)),{ia:'tomar'});if(t){sacar(j.mazo,t);j.mano.push(t);mezclar(E,j.mazo);yield {ev:'recuperar',j:p,c:t.id}}break}
 case 'resurgir':{usar(E,p+':celotusS');const [a]=yield* elegir(E,p,'Celotus: elige el monstruo de Agua que descartarás con él',parejas(j,c),{ia:'resurgir'});yield* descartar(E,p,c);if(a)yield* descartar(E,p,a);
  const [t]=yield* elegir(E,p,'Celotus: elige qué monstruo de Agua invocar de tu cementerio',j.tumba.filter(aguaSin),{ia:'revivir'});if(t&&libres(j.m)&&sacar(j.tumba,t))yield* invocar(E,t,p);break}
 case 'amanecer':{const l=yield* elegir(E,p,'Ra: elige 10 cartas de tu cementerio para regresar a tu mazo. Robas 1 por cada Hechizo.',j.tumba,{min:10,max:10,ia:'amanecer'});if(l.length<10||!sacar(j.mano,c))break;
  for(const x of l){sacar(j.tumba,x);j.mazo.push(x);yield {ev:'alMazo',j:p,c:x.id}}mezclar(E,j.mazo);yield* invocar(E,c,p);const n=l.filter(esHec).length;if(n&&!j.caido&&!E.j[q].caido)yield* robar(E,p,Math.min(n,j.mazo.length));break}
 case 'ofrecer':usar(E,p+':arkael');yield* descartar(E,p,c);yield* mana(E,p,3);break;
 case 'ascender':{const l=j.mano.filter(esMon),s=yield* elegir(E,p,'Arkael: descarta 2 o más monstruos que sumen 8 de costo o más',l,{min:0,max:l.length,suma:8,ia:'ofrenda'});if(!s.length)break;
  for(const x of l.filter(x=>!s.includes(x)).sort((a,b)=>def(b).costo-def(a).costo))if(s.length<2||costoDe(s)<8)s.push(x);
  usar(E,p+':arkaelT');for(const x of s)yield* descartar(E,p,x);if(libres(j.m)&&sacar(j.tumba,c))yield* invocar(E,c,p);break}
 case 'cambio':yield* descartar(E,p,c);yield* robar(E,p,1);break;
 case 'doble':{usar(E,c.id+':doble');const [t]=yield* elegir(E,p,'Arcana: descarta un Hechizo para atacar 2 veces',j.mano.filter(esHec),{ia:'tirar'});if(t){yield* descartar(E,p,t);if(c.f)c.f.extra=Math.max(1,c.f.extra)}break}
 case 'huesos':{usar(E,c.id+':huesos');c.f.huesos-=5;const [t]=yield* elegir(E,p,'Karonte: elige qué monstruo revivir',monstruosMuertos(E),{ia:'revivir'});if(t&&(yield* revivir(E,t,p,1))){yield* aura(E,t,'Furia',{exp:finTurnos(E,p,2)});yield* aura(E,t,'Frenesí',{exp:finTurnos(E,p,2)})}break}
 case 'marea':{usar(E,c.id+':marea');yield* mana(E,p,-5);const [t]=yield* elegir(E,p,'Oceanus: elige qué monstruo de Agua revivir',monstruosMuertos(E).filter(y=>elem(y)==='Agua'),{ia:'revivir'});if(t&&(yield* revivir(E,t,p,1)))for(const m of mons(E,p))yield* aura(E,m,'Frenesí',{exp:finTurnos(E,p,2)});break}
 case 'corriente':{usar(E,p+':gamasilS',2);const [a]=yield* elegir(E,p,'Gamasil: devuelve un monstruo de Agua a tu mazo',j.tumba.filter(y=>elem(y)==='Agua'),{ia:'tomar'});sacar(j.tumba,a);j.mazo.push(a);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:a.id};
  const [t]=yield* elegir(E,p,'Gamasil: elige qué carta rival vuelve al mazo',[...mons(E,q),...relis(E,q)],{ia:'danar'});if(t)yield* aMazo(E,t);break}
 case 'despertar':{usar(E,p+':drako');const l=yield* elegir(E,p,'Drakocias: sacrifica 2 monstruos de Hielo o Dragones',mons(E,p).filter(ofrenda),{min:2,max:2,ia:'sacrificio'});for(const m of l)if(m.f)yield* sacrificar(E,m);if(sacar(j.tumba,c))yield* invocar(E,c,p);break}
 case 'retorno':{usar(E,p+':oceanusT');const l=yield* elegir(E,p,'Oceanus: envía 2 monstruos de Agua de tu mano al cementerio',j.mano.filter(y=>elem(y)==='Agua'),{min:2,max:2,ia:'tirar'});for(const m of l)if(sacar(j.mano,m)){j.tumba.push(m);yield {ev:'descartar',j:p,c:m.id};yield* enviado(E,p)}
  sacar(j.tumba,c);j.mazo.push(c);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:c.id};yield* robar(E,p,2,y=>elem(y)==='Agua');break}
 case 'abismo':{usar(E,p+':nautilus');const l=yield* elegir(E,p,'Nautilus: devuelve 2 monstruos de tu cementerio a tu mazo',j.tumba.filter(hundido),{min:2,max:2,ia:'hundir'});for(const m of l){sacar(j.tumba,m);j.mazo.push(m);yield {ev:'alMazo',j:p,c:m.id}}mezclar(E,j.mazo);
  if(sacar(j.tumba,c))yield* invocar(E,c,p);for(let i=l.filter(m=>elem(m)==='Agua').length;i>0;i--){const [t]=yield* elegir(E,p,'Nautilus: elige qué carta rival vuelve a la mano',[...mons(E,q),...relis(E,q)],{ia:'danar'});if(t)yield* aMano(E,t)}break}
 case 'sembrar':{usar(E,c.id+':sembrar',2);const t=j.mazo.pop();j.tumba.push(t);yield {ev:'moler',j:p,c:t.id};c.f.semillas=Math.min(5,(c.f.semillas||0)+1);yield {ev:'semilla',c:c.id};const s=c.f.semillas;if(s>=3){const a=atk(E,c);let ia=0,b=0;for(let k=0;k<=s;k++){const v=(1+s-k)*(a+50*k);if(v>b){b=v;ia=k}}if(E.fase!=='principal1')ia=0;
   const k=+(yield {q:'opcion',j:p,c:c.id,texto:'Radagorn: tiene '+s+' Semillas. ¿Cuántas consumes para ganar ATK?',ops:Array.from({length:s+1},(_,i)=>({v:i,t:i?`Consumir ${i}: +${50*i} de ATK`:'Guardarlas para atacar más veces'})),ia})||0;if(k){c.f.semillas-=k;gastar(E,c,k);const n=c.f.brote&&c.f.brote.num===E.num?c.f.brote.n:0;c.f.brote={num:E.num,n:n+50*k}}}break}
 case 'estallar':{const [t]=yield* elegir(E,p,'Morvenox: elige en quién hacer estallar los Venenos',mons(E,q).filter(m=>m.f.mald.Veneno),{min:0,ia:'estallar'});if(!t)break;
  usar(E,p+':morvenox');const n=t.f.mald.Veneno.n;yield* limpiar(E,t,'Veneno');yield* danarM(E,t,hpMax(E,t)*.12*n,{tipo:'veneno'});yield* trasVeneno(E,q);
  if(t.f&&moribundo(E,t)&&(yield* destruir(E,t,{}))){for(const m of mons(E,q))yield* maldecir(E,m,'Veneno');yield* venenoJ(E,q)}break}
 case 'deseo':{const l=deseos(E,c),ia=l.includes('F')&&j.mano.length<=5&&j.mazo.length>7?'F':l.includes('P')&&E.fase==='principal1'&&E.num>=3?'P':l.includes('V')?'V':l[0];
  const k=yield {q:'opcion',j:p,c:c.id,texto:'Zahrakan: ¿qué Deseo concedes?',ops:[...l.map(v=>({v,t:DESEO[v]})),{v:'',t:'Volver'}],ia};if(!l.includes(k))break;
  usar(E,p+':deseo');c.f.deseos=(c.f.deseos||'')+k;if(k==='F'){yield* robar(E,p,2);break}
  const [t]=yield* elegir(E,p,k==='P'?'Zahrakan: elige quién gana Furia y Vampirismo':'Zahrakan: elige quién gana Vitalidad y Evasión',mons(E,p),{ia:'aliado'});if(!t)break;
  if(k==='P'){yield* aura(E,t,'Furia',{exp:finTurnos(E,p,2)});yield* aura(E,t,'Vampirismo')}else{yield* aura(E,t,'Vitalidad',{pct:.4});yield* aura(E,t,'Evasión')}break}
 case 'reensamblar':{usar(E,p+':mekaS');const l=yield* elegir(E,p,'Mekatronidas: devuelve 2 Reliquias de tu cementerio a tu mazo',j.tumba.filter(esRel),{min:2,max:2,ia:'tomar'});for(const a of l){sacar(j.tumba,a);j.mazo.push(a);yield {ev:'alMazo',j:p,c:a.id}}mezclar(E,j.mazo);
  if(sacar(j.tumba,c)){j.mano.push(c);yield {ev:'recuperar',j:p,c:c.id}}yield* mana(E,p,4);break}
 case 'tinieblas':usar(E,c.id+':tinieblas');c.f.tinieblas={n:Math.min(150,10*(E.j[0].tumba.length+E.j[1].tumba.length)),exp:E.num+1};if(c.f.mald.Putrefacción)c.f.dano+=c.f.tinieblas.n;yield {ev:'tinieblas',c:c.id,n:c.f.tinieblas.n};break;
 case 'tirania':{const [t]=yield* elegir(E,p,'Malakrath: puedes pagar 2 de mana para aplicar Posesión a un enemigo',mons(E,q).filter(t=>!t.f.mald.Posesión),{min:0,ia:'poseer'});if(!t)break;usar(E,c.f.port+':ojo');yield* mana(E,p,-2);yield {ev:'efecto',c:c.id};yield* maldecir(E,t,'Posesión');break}
 case 'equilibrio':{const [t]=yield* elegir(E,p,'Selendur: elige a qué enemigo aplicar Confusión',mons(E,q),{min:0,ia:'agotar'});if(!t)break;usar(E,p+':selendur');yield* mana(E,p,-2);yield* maldecir(E,t,'Confusión',{turnos:1});
  const [a]=yield* elegir(E,p,'Selendur: elige quién gana Aura de Escudo Sagrado',mons(E,p),{ia:'cubrir'});if(a)yield* aura(E,a,'Escudo',{n:2});break}
 case 'erupcion':{const l=mons(E,q).filter(m=>m.f.mald.Quemadura);usar(E,p+':erupcion');yield* mana(E,p,-2);yield {ev:'salto',c:c.f.port,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,m=>hpMax(E,m)*.25);yield* danarJ(E,q,40*l.length,{tipo:'efecto'});break}
 case 'solar':{const [t]=yield* elegir(E,p,'Heliondra: '+90+' de daño a un enemigo, o '+180+' si es de Oscuridad o No Muerto',mons(E,q),{min:0,ia:'solar'});if(!t)break;usar(E,p+':solar');yield* mana(E,p,-1);yield {ev:'salto',c:c.f.port,a:[t.id],flecha:true};yield* rafaga(E,[t],solar(t));break}
 case 'resaca':{const [t]=yield* elegir(E,p,'Azurfang: elige qué enemigo de costo 5 o menos vuelve a la mano',baratos(E,q),{min:0,ia:'danar'});if(!t)break;usar(E,p+':resaca');yield* mana(E,p,-2);yield {ev:'efecto',c:c.id};yield* aMano(E,t);break}
 case 'disparo':{const m=buscar(E,c.f.port),n=c.r>=2?disparo(m):40,[t]=yield* elegir(E,p,'Requiax: elige a quién causar '+n+' de daño',mons(E,q),{min:0,ia:'dano'+n});if(!t)break;usar(E,p+':disparo',2);c.f.balas--;yield {ev:'salto',c:m.id,a:[t.id],balazo:true};yield* rafaga(E,[t],n);break}
 case 'tambor':{const m=c.f.port;let n=c.f.balas;usar(E,p+':tambor');c.f.balas=0;for(;n>0&&!E.j[q].caido;n--){const l=mons(E,q);if(!l.length){yield* danarJ(E,q,60,{tipo:'efecto'});continue}const t=uno(E,l);yield {ev:'salto',c:m,a:[t.id],balazo:true};yield* rafaga(E,[t],60)}break}
 case 'bestia':{const m=buscar(E,c.f.port),l=mons(E,q);usar(E,p+':bestia');yield* mana(E,p,-3);yield {ev:'salto',c:m.id,a:l.map(t=>t.id),espiritu:true};yield* rafaga(E,l,atk(E,m)*.6);break}
 case 'fantasma':{const m=buscar(E,c.f.port),[t]=yield* elegir(E,p,'Corsarion: 100 de daño a un enemigo y le robas 1 Reliquia, o 160 si no tiene',mons(E,q),{min:0,ia:'botin'});if(!t)break;usar(E,p+':fantasma');yield* mana(E,p,-3);const l=equipadas(E,t),n=l.length?100:160;yield {ev:'salto',c:m.id,a:[t.id],alma:true};
  if(l.length&&!aSalvo(E,t)&&libres(j.a)){const [z]=yield* elegir(E,p,'Corsarion: elige qué Reliquia le robas',l,{ia:'tomar'});if(z){E.j[q].a[z.f.pos]=null;yield* equipar(E,z,p,m)}}yield* rafaga(E,[t],n);break}
 case 'melodia':{const [t]=yield* elegir(E,p,'Sangralyr: elige a quién aplicar Confusión',mons(E,q),{min:0,ia:'agotar'});if(!t)break;usar(E,p+':melodia');yield* mana(E,p,-2);yield {ev:'efecto',c:c.id};yield* maldecir(E,t,'Confusión',{turnos:1});break}
 case 'cancion':{const l=mons(E,q);let n=0;usar(E,p+':cancion');yield* pagarHP(E,p,80);yield {ev:'salto',c:c.f.port,a:l.map(t=>t.id),arpa:true};for(const t of l)yield* danarM(E,t,100*Math.max(0,1+recibe(E,t)),{tipo:'efecto'});for(const t of l)if(moribundo(E,t)&&(yield* destruir(E,t,{})))n++;
  if(n){yield* curarJ(E,p,60*n);const k=Math.min(2,n,j.mazo.length);if(k&&!j.caido)yield* robar(E,p,k)}break}
 case 'tresDeseos':{const l=anhelos(E,p),ia=l.includes('D')&&mons(E,q).some(t=>hp(E,t)<=100)?'D':l.includes('V')&&j.hp<=400?'V':l[0];let k=yield {q:'opcion',j:p,c:c.id,texto:'Desideris: elige un deseo',ops:l.map(v=>({v,t:ANHELO[v]})),ia};if(!l.includes(k))k=ia;
  let t;if(k==='D')[t]=yield* elegir(E,p,'Desideris: elige a quién causar 100 de daño',mons(E,q),{ia:'dano100'});usar(E,p+':tresDeseos');yield* mana(E,p,-2);E.partida[p+':anheloAnt']=k+E.num;yield {ev:'efecto',c:c.id};
  if(k==='C')yield* robar(E,p,2);else if(k==='V')yield* curarJ(E,p,100);else if(t){yield {ev:'salto',c:c.f.port,a:[t.id],estrella:true};yield* rafaga(E,[t],100)}break}
 case 'muda':{const m=buscar(E,c.f.port),[t]=yield* elegir(E,p,'Basilyth: elige a qué enemigo quitarle 2 Venenos',mons(E,q).filter(t=>venenosDe(t)>=2),{min:0,ia:'menosVeneno'});if(!t)break;usar(E,p+':muda');if((t.f.mald.Veneno.n-=2)<=0)yield* limpiar(E,t,'Veneno');yield {ev:'efecto',c:m.id};for(const k of Object.keys(m.f.mald))yield* limpiar(E,m,k);yield* curarM(E,m,hpMax(E,m)*.3);break}
 case 'basilisco':{usar(E,p+':basilisco');yield* mana(E,p,-3);yield {ev:'efecto',c:c.id};for(const t of mons(E,q)){for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');if(venenosDe(t)>=4)yield* maldecir(E,t,'Encadenado',{turnos:1})}break}
 case 'fragmentoSol':{const m=buscar(E,c.f.port),n=atk(E,m)+20*(c.f.brasas||0),[t]=yield* elegir(E,p,'Atenkar: elige a quién causar '+n+' de daño. Los demás reciben Quemadura.',mons(E,q),{min:0,ia:'dano'+n});if(!t)break;usar(E,p+':fragmentoSol');yield* mana(E,p,-3);const o=mons(E,q).filter(x=>x!==t);yield {ev:'salto',c:m.id,a:[t.id],lava:true};yield* rafaga(E,[t],n);for(const x of o)yield* maldecir(E,x,'Quemadura',{turnos:2});break}
 case 'raices':{const [t]=yield* elegir(E,p,'Nemoralis: elige a quién causar 80 de daño',mons(E,q),{min:0,ia:'dano80'});if(!t)break;usar(E,p+':raices');yield* mana(E,p,-2);const s=!!t.f.mald.Sangrado,f=t.f;yield {ev:'salto',c:c.f.port,a:[t.id],hoja:true};yield* rafaga(E,[t],80);if(s&&t.f&&t.f===f)yield* maldecir(E,t,'Encadenado',{turnos:1});break}
 case 'rebobinar':{const [t]=yield* elegir(E,p,'Chronaris: elige qué Hechizo recuperas de tu cementerio',j.tumba.filter(esHec),{min:0,ia:'tomar'});if(!t)break;usar(E,p+':rebobinar');yield* mana(E,p,-2);yield {ev:'efecto',c:c.id};sacar(j.tumba,t);j.mano.push(t);yield {ev:'recuperar',j:p,c:t.id};break}
 case 'bendecir':{const [t]=yield* elegir(E,p,'Lumenario: elige quién gana Aura de Escudo Sagrado',mons(E,p).filter(m=>!m.f.auras.Escudo),{min:0,ia:'aliado'});if(!t)break;usar(E,p+':bendecir');yield* mana(E,p,-1);yield {ev:'efecto',c:c.id};yield* aura(E,t,'Escudo',{n:1});break}
 case 'plegaria':{const [t]=yield* elegir(E,p,'Lumenario: elige qué monstruo de costo 5 o menos revive con 50 % de su HP',caidos(E,p),{min:0,ia:'revivir'});if(!t)break;usar(E,p+':plegaria');yield* mana(E,p,-3);yield {ev:'efecto',c:c.id};yield* revivir(E,t,p,.5);break}
 case 'pagina':{const [t]=yield* elegir(E,p,'Grimnox: elige a quién aplicar Silencio, Quebranto y Putrefacción',mons(E,q),{min:0,ia:'maldito'});if(!t)break;usar(E,p+':pagina');yield* mana(E,p,-2);yield {ev:'efecto',c:c.id};for(const k of ['Silencio','Quebranto','Putrefacción'])yield* maldecir(E,t,k,{turnos:2});break}
 case 'agarre':{const [t]=yield* elegir(E,p,'Zafragor: elige a quién causar '+100+' de daño y congelar',mons(E,q),{min:0,ia:'dano100'});if(!t)break;usar(E,c.f.port+':agarre');c.f.cristales-=3;const f=t.f;yield {ev:'efecto',c:c.id};yield* rafaga(E,[t],100);if(t.f&&t.f===f)yield* maldecir(E,t,'Congelación',{turnos:2});break}
 case 'colapso':{const [t]=yield* elegir(E,p,'Obsidrax: elige qué enemigo perderá 50 % de su HP máximo, hasta '+200,mons(E,q),{min:0,ia:'colapso'});if(!t)break;usar(E,p+':obsidrax');yield* mana(E,p,-3);
  yield {ev:'temblor',c:t.id};yield* danarM(E,t,Math.min(200,hpMax(E,t)*.5),{tipo:'efecto'});if(moribundo(E,t)&&(yield* destruir(E,t,{})))yield* rafaga(E,mons(E,q),60);break}
 case 'forja':{const [a]=yield* elegir(E,p,'Hirkanor: elige qué Reliquia forjar',[...j.tumba.filter(esRel),...ordenado(j.mazo.filter(esRel))],{min:0,ia:'tomar'});if(!a)break;
  const [m]=yield* elegir(E,p,'Hirkanor: elige a quién equipar '+a.n,mons(E,p),{ia:'aliado'});if(!m)break;usar(E,p+':hirkanor');if(sacar(j.mazo,a))mezclar(E,j.mazo);else sacar(j.tumba,a);yield* equipar(E,a,p,m);break}
 case 'estela':usar(E,c.id+':estela');c.f.estrellas-=2;yield* mana(E,p,2);yield* robar(E,p,1);break;
 case 'alzar':{const [t]=yield* elegir(E,p,'Ossarkan: elige qué monstruo del cementerio rival alzar',E.j[q].tumba.filter(esMon),{min:0,ia:'revivir'});if(!t)break;usar(E,p+':ossarkan');yield* mana(E,p,-2);
  if(yield* revivir(E,t,p,.5))t.f.nomuerto=true;break}
 case 'tridente':{const [t]=yield* elegir(E,p,'Nautilus: elige qué enemigo con Encadenado vuelve a la mano',presos(E,q),{min:0,ia:'danar'});if(!t)break;usar(E,p+':tridente');yield* mana(E,p,-3);yield {ev:'efecto',c:c.id};yield* aMano(E,t);break}
 case 'vendaval':{const [t]=yield* elegir(E,p,'Grifaldor: elige qué enemigo de costo 4 o menos vuelve a la mano',ligeros(E,q),{min:0,ia:'danar'});if(!t)break;usar(E,p+':vendaval');yield* mana(E,p,-2);yield* aMano(E,t);for(const m of mons(E,p))yield* aura(E,m,'Evasión',{exp:E.num+1});break}
 case 'glacial':{const [t]=yield* elegir(E,p,'Ursakar: elige a quién causar '+100+' de daño y congelar ('+200+' si ya está congelado)',mons(E,q),{min:0,ia:'glacial'});if(!t)break;usar(E,p+':glacial');yield* mana(E,p,-2);const f=t.f;yield {ev:'salto',c:c.id,a:[t.id],metralla:true};yield* rafaga(E,[t],f.mald.Congelación?200:100);if(t.f&&t.f===f)yield* maldecir(E,t,'Congelación',{turnos:2});break}
 case 'roble':usar(E,p+':roble');yield* mana(E,p,-3);yield* roble(E,c,mons(E,q));break;
 case 'tormenta':{usar(E,p+':tormenta');yield* mana(E,p,-4);const l=mons(E,q);yield {ev:'salto',c:c.id,a:l.map(m=>m.id)};yield* rafaga(E,l,80);const [t]=mons(E,q).filter(m=>!m.f.letal).sort((a,b)=>atk(E,b)-atk(E,a));if(t)yield* maldecir(E,t,'Encadenado',{turnos:1});break}
 case 'mirada':usar(E,p+':mirada');yield* mana(E,p,-2);yield* aquilor(E,p,ordenado(j.mazo.filter(esMon)),'agregar a tu mano',true);break;
 case 'cuerpo':usar(E,p+':cuerpo');yield* mana(E,p,-2);if(sacar(j.tumba,c)){yield* invocar(E,c,p);if(c.f)yield* aura(E,c,'Furia',{exp:E.num})}break;
 case 'maremoto':{const [t]=yield* elegir(E,p,'Marekai: elige qué enemigo de costo 6 o menos vuelve a la mano',barribles(E,q),{min:0,ia:'danar'});if(!t)break;usar(E,p+':maremoto');yield* mana(E,p,-3);yield {ev:'vortice',j:q,a:[t.id]};yield* aMano(E,t);const l=mons(E,q).filter(m=>m!==t);if(l.length){yield {ev:'salto',c:c.id,a:l.map(m=>m.id),agua:true,marea:true};yield* rafaga(E,l,60)}break}
 case 'carnicero':{usar(E,p+':carnicero');yield* mana(E,p,-3);const l=mons(E,q).filter(m=>m.f.mald.Sangrado);yield {ev:'temblor',c:c.id};if(l.length)yield* rafaga(E,l,m=>Math.min(150,hpMax(E,m)*.2));for(const m of mons(E,q))yield* maldecir(E,m,'Sangrado',{turnos:2});break}
 case 'enjambre':{usar(E,p+':enjambre');yield* mana(E,p,-3);const l=mons(E,q);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),murcielago:true};let n=0;for(const m of l)n+=yield* danarM(E,m,50*Math.max(0,1+recibe(E,m)),{tipo:'efecto'});yield* curarJ(E,p,Math.min(150,n));for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{});break}
 case 'consagrar':usar(E,p+':consagrar');yield* mana(E,p,-3);for(const m of mons(E,p)){yield* aura(E,m,'Escudo',{n:2});yield* limpiarUna(E,m,p)}break;
 case 'metal':{usar(E,p+':metal');yield* mana(E,p,-4);const l=mons(E,q),f=l.map(m=>m.f);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,100);for(const [i,m] of l.entries())if(m.f&&m.f===f[i])yield* maldecir(E,m,'Quebranto',{turnos:2});break}
 case 'muralla':{usar(E,p+':muralla');yield* mana(E,p,-3);const l=mons(E,q);if(l.length){yield {ev:'salto',c:c.id,a:l.map(m=>m.id),agua:true,marea:true};yield* rafaga(E,l,hp(E,c)*.4)}for(const m of mons(E,p))yield* aura(E,m,'Armadura',{pct:.2,por:c,exp:E.num+1});break}
 case 'sismico':{const [t]=yield* elegir(E,p,'Gorvath: elige quién recibe el golpe completo. Los demás reciben la mitad.',mons(E,q),{min:0,ia:'dano100'});if(!t)break;usar(E,p+':sismico');yield* mana(E,p,-3);const n=atk(E,c);yield {ev:'temblor',c:c.id};yield* azota(E,mons(E,q),m=>m===t?n:n*.5,'Agotamiento',{turnos:2});break}
 case 'era':{usar(E,p+':era');yield* mana(E,p,-4);const l=mons(E,q),h=l.filter(m=>m.f.mald.Congelación);yield {ev:'escarcha',j:q,a:l.map(m=>m.id)};yield* azota(E,l,m=>h.includes(m)?160:80,'Congelación',{turnos:1});break}
 case 'eras':{const n=red(hp(E,c)*.4),[t]=yield* elegir(E,p,'Runakhar: elige a quién causar '+n+' de daño y aplicar Silencio',mons(E,q),{min:0,ia:'dano100'});if(!t)break;usar(E,p+':eras');yield* mana(E,p,-3);yield {ev:'temblor',c:t.id};yield* azota(E,[t],n,'Silencio',{turnos:1});break}
 case 'polos':{const l=mons(E,q),v=l.length>1?yield* elegir(E,p,'Magnethar: elige qué 2 enemigos chocan entre sí',l,{min:2,max:2,ia:'polos'}):l,[a,b]=v;usar(E,p+':polos');yield* mana(E,p,-3);
  if(!b){yield {ev:'temblor',c:a.id};yield* rafaga(E,[a],100);break}const x=atk(E,a),y=atk(E,b);yield {ev:'cadenas',a:[a.id,b.id],golpe:true};yield* rafaga(E,[a,b],m=>m===a?y:x);break}
 case 'montana':{const [t]=yield* elegir(E,p,'Kolossar: elige qué enemigo con menos HP que él será destruido',mons(E,q).filter(t=>hp(E,t)<hp(E,c)),{min:0,ia:'danar'});if(!t)break;usar(E,p+':montana');yield* mana(E,p,-4);yield {ev:'temblor',c:t.id};yield* destruir(E,t,{});for(const m of mons(E,p))if(elem(m)==='Acero')yield* aura(E,m,'Furia',{exp:E.num});break}
 case 'estallido':usar(E,p+':estallido');yield* mana(E,p,-3);yield* costar(E,c,red(hpMax(E,c)*.2));yield {ev:'efecto',c:c.id};yield* azota(E,mons(E,q),60,'Veneno',{veces:2});break;
 case 'almas':{const n=Math.min(200,20*monstruosMuertos(E).length),[t]=yield* elegir(E,p,'Fenrath: elige qué enemigo perderá '+n+' de HP',mons(E,q),{min:0,ia:'dano100'});if(!t)break;usar(E,p+':almas');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id],alma:true};yield* danarM(E,t,n,{tipo:'efecto'});if(moribundo(E,t)&&(yield* destruir(E,t,{}))&&c.f)yield* aura(E,c,'Sigilo');break}
 case 'tiempos':{usar(E,p+':tiempos');yield* mana(E,p,-4);const l=mons(E,q),n=atk(E,c);yield* costar(E,c,red(hpMax(E,c)*.2));yield {ev:'salto',c:c.id,a:l.map(m=>m.id),lava:true};yield* azota(E,l,n,'Putrefacción',{turnos:2});break}
 case 'alientoSolar':{const n=red(atk(E,c)*.8),l=yield* elegir(E,p,'Pyraxes: elige hasta 3 enemigos que recibirán '+n+' de daño y Quemadura',mons(E,q),{min:0,max:3,ia:'danar'});if(!l.length)break;usar(E,p+':alientoSolar');yield* mana(E,p,-4);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),lava:true};yield* azota(E,l,n,'Quemadura',{turnos:2});break}
 case 'sentencia':{const [t]=yield* elegir(E,p,'Azgareth: elige a quién quitar todas sus Auras y dañar',mons(E,q),{min:0,ia:'sentencia'});if(!t)break;usar(E,p+':sentencia');yield* mana(E,p,-3);yield {ev:'efecto',c:c.id};let n=0;if(!aSalvo(E,t))for(const k of Object.keys(t.f.auras)){quitarAura(t,k);n++;yield {ev:'disipar',c:t.id,k}}yield* rafaga(E,[t],atk(E,c)+50*n);break}
 case 'podredumbre':{usar(E,p+':podredumbre');yield* mana(E,p,-4);const l=mons(E,q),f=l.map(m=>m.f),x=l.map(m=>venenosDe(m)>=4);yield {ev:'efecto',c:c.id};for(const [i,m] of l.entries())if(m.f&&m.f===f[i]){if(x[i])yield* destruir(E,m,{});else for(let k=0;k<2;k++)yield* maldecir(E,m,'Veneno')}break}
 case 'juicioLlamas':{const l=mons(E,q).filter(m=>m.f.mald.Quemadura),f=l.map(m=>m.f);usar(E,p+':juicioLlamas');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),lava:true};yield* rafaga(E,l,60);for(const [i,m] of l.entries())if(m.f&&m.f===f[i]&&hp(E,m)<=hpMax(E,m)*.3)yield* destruir(E,m,{});break}
 case 'espesura':usar(E,p+':espesura');yield* mana(E,p,-3);yield {ev:'efecto',c:c.id};for(const m of mons(E,p))if(elem(m)==='Natura'||def(m).raza==='Reptil')yield* aura(E,m,'Furia',{exp:E.num});for(const t of mons(E,q))yield* maldecir(E,t,'Debilidad',{turnos:1});break;
 case 'arboleda':{const l=yield* elegir(E,p,'Cervandor: elige hasta 2 monstruos de costo 5 o menos que revivirán con todo su HP',caidos(E,p),{min:0,max:Math.min(2,libres(j.m)),ia:'revivir'});if(!l.length)break;usar(E,p+':arboleda');yield* mana(E,p,-4);yield {ev:'efecto',c:c.id};for(const t of l)if((yield* revivir(E,t,p,1))&&elem(t)==='Natura')yield* aura(E,t,'Furia',{exp:E.num});break}
 case 'vacio':{const n=j.mana;usar(E,p+':vacio');yield* mana(E,p,-n);const l=mons(E,q);yield {ev:'salto',c:c.id,a:l.map(m=>m.id)};yield* rafaga(E,l,20*n);break}
 case 'devorador':{const [t]=yield* elegir(E,p,'Gravemor: elige qué enemigo perderá 30 % de su HP máximo',mons(E,q),{min:0,ia:'colapso'});if(!t)break;usar(E,p+':devorador');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id],alma:true};const n=yield* danarM(E,t,hpMax(E,t)*.3,{tipo:'efecto'});if(moribundo(E,t))yield* destruir(E,t,{});if(c.f&&n)yield* curarM(E,c,n);break}
 case 'hacha':{const n=atk(E,c)*1.5,[t]=yield* elegir(E,p,'Jotunvar: elige a quién causar '+red(n)+' de daño y aplicar Congelación',mons(E,q),{min:0,ia:'glacial'});if(!t)break;usar(E,p+':hacha');yield* mana(E,p,-3);yield {ev:'escarcha',j:q,a:[t.id]};
  if(yield* tunde(E,c,t,n)){if(c.f)yield* aura(E,c,'Escudo',{n:2})}else if(t.f)yield* maldecir(E,t,'Congelación',{turnos:1});break}
 case 'funerario':{const [t]=yield* elegir(E,p,'Karvoth: elige a quién causar 100 de daño, más 40 por cada tipo de Maldición',mons(E,q),{min:0,ia:'funerario'});if(!t)break;usar(E,p+':funerario');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id]};yield* rafaga(E,[t],Math.min(220,100+40*tiposMald(t)));break}
 case 'veredicto':{usar(E,p+':veredicto');yield* mana(E,p,-4);const l=mons(E,q),f=l.map(m=>m.f),n=atk(E,c)*.8;yield {ev:'temblor',c:c.id};for(const m of l)yield* danarM(E,m,n*Math.max(0,1+recibe(E,m)),{tipo:'efecto'});let k=0;for(const m of l)if(moribundo(E,m)&&(yield* destruir(E,m,{})))k++;
  if(k)yield* danarJ(E,q,50*k,{tipo:'efecto'});for(const [i,m] of l.entries())if(m.f&&m.f===f[i])yield* maldecir(E,m,'Encadenado',{turnos:1});break}
 case 'iraCielo':{const l=mons(E,q),n=Math.min(160,40*j.tumba.filter(esHec).length);usar(E,p+':iraCielo');yield* mana(E,p,-3);yield {ev:'descarga',j:q};yield* rafaga(E,l,n);break}
 case 'milHojas':{usar(E,p+':milHojas');yield* mana(E,p,-3);const dio=new Map();for(let i=0;i<6;i++){const v=mons(E,q).filter(m=>!m.f.letal);if(!v.length)break;const t=uno(E,v),x=dio.get(t)||{f:t.f,n:0};x.n++;dio.set(t,x);yield {ev:'salto',c:c.id,a:[t.id],flecha:true};yield* danarM(E,t,40*Math.max(0,1+recibe(E,t)),{tipo:'efecto'})}
  for(const t of dio.keys())if(moribundo(E,t))yield* destruir(E,t,{});for(const [t,x] of dio)if(x.n>=3&&t.f&&t.f===x.f)yield* maldecir(E,t,'Quebranto',{turnos:2});break}
 case 'cascada':{const [t]=yield* elegir(E,p,'Nahirion: elige qué monstruo tuyo recupera todo su HP y gana Escudo Sagrado',mons(E,p),{min:mons(E,p).length>1?0:1,ia:'herido'});if(!t)break;usar(E,p+':cascada');yield* mana(E,p,-2);yield {ev:'efecto',c:c.id};yield* curarM(E,t,hpMax(E,t));yield* aura(E,t,'Escudo',{n:2,exp:finRival(E,p,1)});break}
 case 'celeste':usar(E,p+':celeste');yield* mana(E,p,-4);c.f.quieto=true;yield {ev:'efecto',c:c.id};yield* danarJ(E,q,atk(E,c),{tipo:'efecto'});break;
 case 'huracan':{const l=yield* elegir(E,p,'Zephyrak: elige hasta 2 enemigos de costo 5 o menos que vuelven a la mano. Los demás reciben 60 de daño.',baratos(E,q),{min:0,max:2,ia:'danar'});usar(E,p+':huracan');yield* mana(E,p,-4);if(l.length)yield {ev:'vortice',j:q,a:l.map(m=>m.id)};for(const t of l)if(t.f)yield* aMano(E,t);
  const r=mons(E,q).filter(m=>!l.includes(m));if(r.length){yield {ev:'salto',c:c.id,a:r.map(m=>m.id),hoja:true};yield* rafaga(E,r,60)}break}
 case 'tela':{usar(E,p+':tela');yield* mana(E,p,-3);yield {ev:'efecto',c:c.id};for(const m of mons(E,q))if(venenosDe(m)>=2)yield* maldecir(E,m,'Encadenado',{turnos:1});else for(let i=0;i<2;i++)yield* maldecir(E,m,'Veneno');break}
 case 'emboscada':{const [t]=mons(E,q).sort((a,b)=>venenosDe(b)-venenosDe(a)||atk(E,b)-atk(E,a));usar(E,p+':emboscada');yield* mana(E,p,-3);yield {ev:'temblor',c:t.id};yield* rafaga(E,[t],atk(E,c)+20*venenosDe(t));if(c.f)yield* aura(E,c,'Sigilo');break}
 case 'olaColosal':{const [t]=yield* elegir(E,p,'Thalgorak: elige a quién devolver sus Reliquias a la mano y causar 120 de daño, más 40 por cada una',mons(E,q),{min:0,ia:'botin'});if(!t)break;usar(E,p+':olaColosal');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id],agua:true,marea:true};let k=0;if(!aSalvo(E,t))for(const z of equipadas(E,t)){yield* aMano(E,z);k++}yield* rafaga(E,[t],Math.min(240,120+40*k));break}
 case 'valvula':{const k=c.f.presion,l=mons(E,q);usar(E,p+':valvula');c.f.presion=0;yield {ev:'salto',c:c.id,a:l.map(m=>m.id),vapor:true};yield* rafaga(E,l,30*k);for(const m of mons(E,p))yield* curarM(E,m,hpMax(E,m)*.05*k);break}
 case 'chatarra':usar(E,p+':chatarra');yield* mana(E,p,-3);yield* proyectiles(E,p,c.id,Math.min(6,2+reliquiasMuertas(E).length),50,{roca:true});break;
 case 'lluviaAcero':usar(E,p+':lluviaAcero');yield* mana(E,p,-4);yield* proyectiles(E,p,c.id,6,t=>t&&t.f.mald.Sangrado?80:60,{pua:true},true);break;
 case 'joya':{usar(E,p+':joya');yield* mana(E,p,-4);const l=mons(E,q);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),agua:true,marea:true};yield* rafaga(E,l,120);const k=l.filter(m=>!m.f).length;for(const m of mons(E,p))if(elem(m)==='Agua')yield* curarM(E,m,hpMax(E,m)*.3);if(k)yield* mana(E,p,k);break}
 case 'capullo':{const [t]=yield* elegir(E,p,'Araknyss: elige qué enemigo con 3 Venenos o más será destruido',mons(E,q).filter(t=>venenosDe(t)>=3),{min:0,ia:'danar'});if(!t)break;usar(E,p+':capullo');yield* mana(E,p,-3);const n=venenosDe(t);yield {ev:'salto',c:c.id,a:[t.id],seda:true};yield* destruir(E,t,{});const l=mons(E,q).filter(m=>m!==t);if(l.length){const o=uno(E,l);for(let i=0;i<n;i++)yield* maldecir(E,o,'Veneno')}break}
 case 'trueno':{const n=red(atk(E,c)*1.5),[t]=yield* elegir(E,p,'Thordrim: elige a quién causar '+n+' de daño y aplicar Encadenado. Los demás recibirán la mitad.',mons(E,q),{min:0,ia:'dano'+n});if(!t)break;usar(E,p+':trueno');yield* mana(E,p,-4);const l=mons(E,q),f=t.f;yield {ev:'descarga',j:q};yield* rafaga(E,l,m=>m===t?n:n*.5);if(t.f&&t.f===f)yield* maldecir(E,t,'Encadenado',{turnos:1});break}
 case 'tempestadZafiro':{usar(E,p+':tempestadZafiro');yield* mana(E,p,-4);const n=atk(E,c),l=mons(E,q).map(m=>({m,f:m.f,sobra:red(n*Math.max(0,1+recibe(E,m)))-hp(E,m)}));yield {ev:'salto',c:c.id,a:l.map(x=>x.m.id),zafiro:true};yield* rafaga(E,l.map(x=>x.m),n);const s=l.reduce((t,x)=>t+(x.m.f!==x.f?Math.max(0,x.sobra):0),0);if(s)yield* danarJ(E,q,Math.min(150,s),{tipo:'efecto'});break}
 case 'devorar':{const [t]=yield* elegir(E,p,'Drosarion: elige a quién causar 100 de daño. Si queda con 30 % de su HP o menos, lo devora.',mons(E,q),{min:0,ia:'devorar'});if(!t)break;usar(E,p+':devorar');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id],garra:true,zarpazo:true};yield* danarM(E,t,100*Math.max(0,1+recibe(E,t)),{tipo:'efecto'});if(t.f&&(t.f.letal||hp(E,t)<=hpMax(E,t)*.3)&&(yield* destruir(E,t,{}))&&c.f)yield* bulbos(E,c,3);break}
 case 'esporas':{const l=mons(E,q).filter(m=>m.f.mald.Veneno);usar(E,p+':esporas');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:mons(E,q).map(m=>m.id),espora:true};yield* rafaga(E,l,80);for(const t of mons(E,q))for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');break}
 case 'pactoCarmesi':usar(E,p+':pactoCarmesi');yield* pagarHP(E,p,60);yield* robar(E,p,Math.min(1,j.mazo.length));yield* mana(E,p,2);break;
 case 'llamadoCarmesi':{const l=[];for(const g of [p,q]){if(libres(j.m)<=l.length)break;const [t]=yield* elegir(E,p,'Carmesius: elige qué monstruo del cementerio '+(g===p?'propio':'rival')+' revive en tu campo con 50 % de su HP y Vampirismo',E.j[g].tumba.filter(llamable),{min:0,ia:'revivir'});if(t)l.push(t)}if(!l.length)break;
  usar(E,p+':llamadoCarmesi');yield* mana(E,p,-4);for(const t of l)if(yield* revivir(E,t,p,.5))yield* aura(E,t,'Vampirismo');break}
 case 'anilloMagma':{const l=mons(E,q).filter(m=>m.f.mald.Quemadura);usar(E,p+':anilloMagma');yield* mana(E,p,-4);yield {ev:'erupcion',c:c.id,a:mons(E,q).map(m=>m.id)};for(const t of l)yield* danarM(E,t,Math.min(160,hpMax(E,t)*.4),{tipo:'efecto'});for(const t of l)if(moribundo(E,t))yield* destruir(E,t,{});for(const t of mons(E,q))yield* maldecir(E,t,'Quemadura',{turnos:2});break}
 case 'caidaColoso':{const l=mons(E,q),n=red(Math.min(160,hpMax(E,c)*.3));usar(E,p+':caidaColoso');yield* mana(E,p,-4);yield {ev:'salto',c:c.id,a:l.map(m=>m.id),agua:true,marea:true};yield* azota(E,l,n,'Agotamiento',{turnos:1});break}
 case 'alud':{const n=red(atk(E,c)*1.2),[t]=yield* elegir(E,p,'Tauroskar: elige a quién causar '+n+' de daño. Si tiene Congelación, los demás reciben la mitad y Congelación.',mons(E,q),{min:0,ia:'dano'+n});if(!t)break;const h=!!t.f.mald.Congelación,l=mons(E,q).filter(m=>m!==t);usar(E,p+':alud');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id],helado:true};yield* rafaga(E,[t],n);if(h&&l.length){yield {ev:'salto',c:c.id,a:l.map(m=>m.id),helado:true};yield* azota(E,l,n*.5,'Congelación',{turnos:1})}break}
 case 'rayoAbismo':{const [t]=yield* elegir(E,p,'Leviatrón: elige a quién causar 200 de daño. El sobrante lo recibe el jugador rival, hasta 100.',mons(E,q),{min:0,ia:'dano200'});if(!t)break;usar(E,p+':rayoAbismo');yield* mana(E,p,-4);const f=t.f,s=red(200*Math.max(0,1+recibe(E,t)))-hp(E,t);yield {ev:'salto',c:c.id,a:[t.id],abismo:true};yield* rafaga(E,[t],200);if(t.f===f)yield* maldecir(E,t,'Encadenado',{turnos:1});else if(s>0)yield* danarJ(E,q,Math.min(100,s),{tipo:'efecto'});break}
 case 'florecer':{const l=mons(E,q);usar(E,p+':florecer');yield* mana(E,p,-3);yield {ev:'salto',c:c.f.port,a:l.map(m=>m.id),raiz:true};yield* rafaga(E,l,60);for(const m of mons(E,p))yield* curarM(E,m,60);break}
 case 'gritoNorte':{const m=buscar(E,c.f.port);usar(E,p+':gritoNorte');yield* mana(E,p,-2);yield {ev:'efecto',c:m.id};yield* aura(E,m,'Provocación',{exp:finRival(E,p,1)});yield* aura(E,m,'Armadura',{pct:.3,exp:finRival(E,p,1)});for(const x of mons(E,p))animo(E,x,20);break}
 case 'bombardeo':usar(E,p+':bombardeo');yield* mana(E,p,-3);for(let i=0;i<5&&!E.j[q].caido;i++){const l=mons(E,q);if(!l.length){yield* danarJ(E,q,50,{tipo:'efecto'});continue}const t=uno(E,l);yield {ev:'salto',c:c.id,a:[t.id],misil:true};yield* azota(E,[t],50,'Quemadura',{turnos:2})}break;
 case 'sinDescanso':E.partida[p+':corvenath']=1;yield* mana(E,p,-2);yield* revivir(E,c,p,.5);break;
 case 'ordenJade':{const m=buscar(E,c.f.port),l=mons(E,q),n=red(Math.min(160,hpMax(E,m)*.4)),[t]=yield* elegir(E,p,'Jaderon: elige a quién causar '+n+' de daño. Todos tus monstruos ganan Armadura.',l,{min:0,ia:'dano'+n});if(l.length&&!t)break;usar(E,p+':ordenJade');yield* mana(E,p,-3);for(const x of mons(E,p))yield* aura(E,x,'Armadura',{pct:.3,exp:finRival(E,p,1)});if(t){yield {ev:'salto',c:m.id,a:[t.id],jade:true};yield* rafaga(E,[t],n)}break}
 case 'ofrendaInfernal':{const m=buscar(E,c.f.port),[t]=yield* elegir(E,p,'Behemor: elige qué monstruo tuyo sacrificar. '+m.n+' gana el 50 % de su ATK y ataca 1 vez más.',mons(E,p).filter(x=>x!==m),{min:0,ia:'sacrificio'});if(!t)break;usar(E,p+':ofrendaInfernal');const n=red(atk(E,t)*.5);yield* sacrificar(E,t);if(c.f)c.f.ofrenda=Math.min(100,(c.f.ofrenda||0)+n);if(m.f){m.f.extra++;yield {ev:'efecto',c:m.id}}break}
 case 'alientoArco':{const m=buscar(E,c.f.port);usar(E,p+':alientoArco');yield* mana(E,p,-3);yield* proyectiles(E,p,m.id,tirador(m)?7:5,atk(E,m)*.4,{flecha:true},true);break}
 case 'saltoViento':{const m=buscar(E,c.f.port);usar(E,p+':saltoViento');yield* mana(E,p,-2);yield {ev:'efecto',c:m.id};yield* danarJ(E,q,atk(E,m)*.7,{tipo:'efecto'});break}
 case 'furiaEscarlata':{const m=buscar(E,c.f.port),n=red(Math.min(200,m.f.dano)),[t]=yield* elegir(E,p,'Pavorak: elige a quién causar '+n+' de daño',mons(E,q),{min:0,ia:'dano'+n});if(!t)break;usar(E,p+':furiaEscarlata');yield* mana(E,p,-2);yield {ev:'salto',c:m.id,a:[t.id],pua:true};yield* rafaga(E,[t],n);break}
 case 'cadenaCuchilla':{const n=atk(E,c)*1.2,[t]=yield* elegir(E,p,'Serkator: elige a quién causar '+red(n)+' de daño y aplicar Encadenado',mons(E,q),{min:0,ia:'dano100'});if(!t)break;usar(E,p+':cadenaCuchilla');yield* mana(E,p,-3);yield {ev:'salto',c:c.id,a:[t.id]};if(!(yield* tunde(E,c,t,n))&&t.f)yield* maldecir(E,t,'Encadenado',{turnos:1});break}
 case 'canto':{const [t]=yield* elegir(E,p,'Yvandor: elige qué monstruo de Natura invocar de tu mazo sin pagar mana',ordenado(j.mazo.filter(cantable)),{min:0,ia:'revivir'});if(!t)break;usar(E,p+':canto');yield* mana(E,p,-3);sacar(j.mazo,t);mezclar(E,j.mazo);yield {ev:'efecto',c:c.id};yield* invocar(E,t,p);break}
 case 'andanada':usar(E,p+':andanada');yield* mana(E,p,-3);for(let i=0;i<5&&!E.j[q].caido;i++){const l=mons(E,q);if(!l.length){yield* danarJ(E,q,40,{tipo:'efecto'});continue}const t=uno(E,l);yield {ev:'salto',c:c.id,a:[t.id],canon:true};yield* rafaga(E,[t],40)}break;
 case 'nube':usar(E,p+':nube');yield* mana(E,p,-3);for(const t of mons(E,q))for(let i=0;i<2;i++)yield* maldecir(E,t,'Veneno');yield* venenoJ(E,q);break;
 case 'manada':{usar(E,p+':manada');yield* mana(E,p,-3);const l=mons(E,p);yield {ev:'manada',c:c.id,a:l.map(m=>m.id)};for(const m of l)yield* curarM(E,m,hpMax(E,m)*.3);for(const m of l)yield* limpiarUna(E,m,p);for(const m of l)if(m.f&&m.f.dano<=0)yield* aura(E,m,'Furia',{exp:E.num});break}
 case 'cabalgata':{E.partida[p+':cabalgata']=1;yield* mana(E,p,-3);const l=mons(E,q),n=atk(E,c);yield {ev:'cabalgata',c:c.id,a:l.map(m=>m.id)};yield* rafaga(E,l,n);if(c.f){E.partida[c.id+':jinete']=1;yield* destruir(E,c,{inevitable:true})}break}
 case 'funcion':{const l=mons(E,q),[a]=yield* elegir(E,p,'Doryan: elige qué enemigo será tu marioneta',l,{min:0,ia:'marioneta'});if(!a)break;const o=l.filter(m=>m!==a),[b]=o.length?yield* elegir(E,p,'Doryan: elige a quién golpeará '+a.n+' ('+red(atk(E,a))+' de daño)',o,{ia:'victima'}):[a];
  usar(E,p+':funcion');yield* mana(E,p,-3);const f=a.f;yield {ev:'titeres',c:c.id,a:[a.id,b.id]};yield* rafaga(E,[b],atk(E,a));if(a.f===f)yield* maldecir(E,a,'Posesión');break}
 case 'yunque':{usar(E,p+':galandur');yield* mana(E,p,-3);const n=hpMax(E,c)*.2;yield {ev:'yunque',c:c.id,j:q};yield* rafaga(E,mons(E,q),n);const [t]=mons(E,q).sort((a,b)=>atk(E,b)-atk(E,a));if(t)yield* maldecir(E,t,'Encadenado',{turnos:1});break}
 case 'nucleo':usar(E,c.id+':nucleo');c.f.cargas-=3;yield {ev:'descarga',j:q};yield* rafaga(E,mons(E,q),80);break;
 case 'ofrenda':{const [t]=yield* elegir(E,p,'Anubis: elige qué carta descartar. Robas 1, o 2 si es de costo 5 o más.',j.mano,{min:0,ia:'tirar'});if(!t)break;usar(E,c.id+':ofrenda');yield {ev:'efecto',c:c.id};yield* descartar(E,p,t);yield* robar(E,p,Math.min(j.mazo.length,def(t).costo>=5?2:1));break}
 case 'trono':{const [t]=yield* elegir(E,p,'Seth: elige qué enemigo será destruido. Los demás reciben Posesión.',mons(E,q),{min:0,ia:'danar'});if(!t)break;usar(E,p+':trono');yield* mana(E,p,-4);yield {ev:'caos',c:c.id,a:mons(E,q).map(m=>m.id),trono:true};yield* destruir(E,t,{});for(const m of mons(E,q))if(m!==t)yield* maldecir(E,m,'Posesión');break}
 case 'juicio':{const [t]=yield* elegir(E,p,'Anubis: elige qué enemigo será destruido',mons(E,q),{min:0,ia:'danar'});if(!t)break;usar(E,p+':juicio');yield* mana(E,p,-4);yield {ev:'juicio',c:c.id,a:[t.id]};yield* destruir(E,t,{});
  const l=caidos(E,p);if(!l.length||!libres(j.m)||j.caido||E.j[q].caido)break;const [v]=yield* elegir(E,p,'Anubis: elige qué monstruo de costo 5 o menos revivirá con 50 % de su HP',l,{ia:'revivir'});if(v)yield* revivir(E,v,p,.5);break}
 case 'desatar':{const m=buscar(E,c.f.port),n=Math.min(red(hpMax(E,m)*.3),hp(E,m)-V(1,10));usar(E,p+':desatar');m.f.dano+=n;yield {ev:'dano',c:m.id,n,tipo:'costo',rel:0};const l=mons(E,q);yield {ev:'salto',c:m.id,a:l.map(t=>t.id),lava:true};yield* rafaga(E,l,atk(E,m)*.75);break}
 case 'canonazo':{const [t]=yield* elegir(E,p,'Dravoltar: elige a qué enemigo causar '+200+' de daño',mons(E,q),{min:0,ia:'dano200'});if(!t)break;usar(E,p+':canonazo');yield* mana(E,p,-3);const sobra=red(200*Math.max(0,1+recibe(E,t)))-hp(E,t);yield {ev:'salto',c:c.f.port,a:[t.id],canon:true};yield* rafaga(E,[t],200);if(!t.f&&sobra>0)yield* danarJ(E,q,sobra,{tipo:'efecto'});break}
 case 'soberania':{const [t]=yield* elegir(E,p,'Nocthyra: elige de qué enemigo tomar el control este turno',sueltos(E,q),{min:0,ia:'beso'});if(!t)break;usar(E,p+':soberania');yield* mana(E,p,-3);yield* tomarControl(E,t,p);break}
 case 'pacto':usar(E,p+':pacto');yield* arderAnillo(E,p,c,50);if(!j.caido)yield* mana(E,p,2);break;
 case 'sorbo':usar(E,p+':sorbo');c.f.gotas-=2;yield {ev:'efecto',c:c.id};yield* mana(E,p,2);break;
 case 'destilar':usar(E,p+':destilar');c.f.gotas-=3;yield {ev:'efecto',c:c.id};yield* robar(E,p,Math.min(2,j.mazo.length));break;
 case 'botella':{usar(E,p+':botella');c.f.gotas-=5;const l=mons(E,q);yield {ev:'salto',c:c.f.port,a:l.map(t=>t.id),botella:true};yield* rafaga(E,l,150);break}
 case 'beso':{const [t]=yield* elegir(E,p,'Sanguira: elige de qué enemigo tomar el control este turno',besables(E,q),{min:0,ia:'beso'});if(!t)break;usar(E,p+':beso');yield* mana(E,p,-3);yield* tomarControl(E,t,p);break}
 case 'noche':{usar(E,p+':noche');let n=0;for(const m of mons(E,p).filter(m=>m.n==='Calabaza Voraz'))if(yield* destruir(E,m,{}))n++;const l=mons(E,q);if(n&&l.length){if(c.f)yield {ev:'salto',c:c.id,a:l.map(m=>m.id),alma:true,calabaza:true};yield* rafaga(E,l,40*n)}break}
 case 'juramento':{usar(E,p+':mortagar');let n=0;for(const m of yield* elegir(E,p,'Mortagar: elige 2 No Muertos de tu campo que serán destruidos',mons(E,p).filter(noMuerto),{min:2,max:2,ia:'sacrificio'}))if(yield* destruir(E,m,{}))n++;
  if(n<2||!libres(j.m)||!sacar(j.tumba,c))break;yield* invocar(E,c,p);if(c.f)for(const k of ['Furia','Frenesí'])yield* aura(E,c,k,{exp:finTurnos(E,p,2)});break}
 case 'reciclar':{usar(E,p+':megaT');const [m]=yield* elegir(E,p,'Megatormenta: elige qué monstruo sacrificar',mons(E,p),{ia:'sacrificio'});yield* sacrificar(E,m);sacar(j.tumba,c);j.mazo.push(c);mezclar(E,j.mazo);yield {ev:'alMazo',j:p,c:c.id};yield* robar(E,p,1);yield* mana(E,p,2);break}
 }}

function gastar(E,m,n){const g=m.f.gastadas;m.f.gastadas=g&&g.num===E.num?{num:E.num,n:g.n+n}:{num:E.num,n}}
/* ---------- Fases ---------- */
/* Hidrolanza: el portador gana 10 % de ATK por cada monstruo de Agua de su campo, hasta 100 % */
function* marea(E,p,r){const n=mons(E,p).filter(m=>elem(m)==='Agua').length;if(n)for(const m of mons(E,p))for(const h of lleva(E,m,'Hidrolanza',r)){const a=h.f.marea||0;if(a<10){h.f.marea=Math.min(10,a+n);yield {ev:'contador',c:h.id,k:'Marea',n:10*(h.f.marea-a)}}}}
function* entrarBatalla(E){const p=E.turno,q=1-p;E.fase='batalla';yield {ev:'fase',f:'batalla',j:p};
 yield* marea(E,p,2);
 for(const c of tiene(E,p,'Cernaris',1))for(const m of yield* elegir(E,p,'Cernaris: elige hasta 2 aliados que ganarán Asistencia',mons(E,p).filter(m=>!m.f.auras.Asistencia),{min:0,max:2,ia:'manada'}))yield* aura(E,m,'Asistencia',{exp:E.num});
 if(mons(E,q).some(m=>m.f.mald.Sangrado))for(const m of tiene(E,p,'Carnathor',2))if(usar(E,m.id+':olor')){m.f.extra++;yield {ev:'efecto',c:m.id}}
 for(const m of tiene(E,p,'Radagorn',2)){const n=m.f.semillas||0;if(n){m.f.semillas=0;gastar(E,m,n);m.f.extra+=n;yield {ev:'efecto',c:m.id}}}
 for(const m of mons(E,p)){
  if(m.f&&lleva(E,m,'Magnastorm',2).length&&Object.keys(m.f.mald).length&&(yield* siNo(E,p,'Magnastorm: ¿consumir una Maldición de '+m.n+' para que todos sus ataques sean críticos este turno?',m))){yield* limpiarUna(E,m,p);m.f.critTurno=E.num;yield {ev:'efecto',c:m.id}}
  if(m.f&&es(m,'Erenmus')&&m.r>=2&&mons(E,q).length){const cu={};for(const x of mons(E,q))cu[elem(x)]=(cu[elem(x)]||0)+1;const ia=Object.keys(cu).sort((a,b)=>cu[b]-cu[a])[0];
   const e=yield {q:'opcion',j:p,c:m.id,texto:'Erenmus: declara un elemento. El jugador rival recibirá el mismo daño que esos monstruos.',ops:Object.keys(VENTAJA).map(k=>({v:k,t:k+(cu[k]?' ('+cu[k]+')':'')})),ia};m.f.elemento=VENTAJA[e]?e:ia}}
 if(tiene(E,p,'Fulgoroth',3).length&&E.j[p].mana>=2&&mons(E,q).length&&usar(E,p+':fulgoroth')){const m=tiene(E,p,'Fulgoroth',3)[0],[t]=yield* elegir(E,p,'Fulgoroth: puedes pagar 2 de mana para disipar las Auras de un enemigo y aplicarle Silencio',mons(E,q),{min:0,ia:'silenciar'});
  if(t){yield* mana(E,p,-2);yield {ev:'efecto',c:m.id};if(!aSalvo(E,t))for(const k of Object.keys(t.f.auras)){quitarAura(t,k);yield {ev:'disipar',c:t.id,k}}yield* maldecir(E,t,'Silencio',{turnos:1})}}
 for(const m of portadores(E,p,'Valkirius',3))if(mons(E,q).length>=3){m.f.extra++;m.f.runas=E.num;yield {ev:'efecto',c:m.id}}
 /* Akagetsu Secreta: paga HP para que todos sus ataques sean críticos e ignoren Escudo Sagrado y Armadura */
 for(const m of tiene(E,p,'Akagetsu',3)){const n=red(hpMax(E,m)*.25);if(hp(E,m)<=n||!(yield* siNo(E,p,'Akagetsu: ¿perder '+n+' de HP para que todos sus ataques de este turno sean críticos e ignoren Escudo Sagrado y Armadura?',m,listo(m)&&!poseido(E,m)&&hp(E,m)-n>=V(15,20))))continue;
  m.f.dano+=n;m.f.critTurno=m.f.luna=E.num;yield {ev:'luna',c:m.id};yield {ev:'dano',c:m.id,n,tipo:'costo',rel:0}}
 /* Zarzavor Secreta: los Venenos de los monstruos rivales dañan sin gastarse */
 {const [z]=tiene(E,p,'Zarzavor',3).sort((a,b)=>atk(E,b)-atk(E,a)),n=mons(E,q).reduce((s,m)=>s+(m.f.mald.Veneno?m.f.mald.Veneno.n:0),0);
  if(z&&n&&usar(E,p+':cosecha')){z.f.cosecha={n:Math.min(100,10*n),num:E.num};yield {ev:'cosecha',c:z.id,n:z.f.cosecha.n,a:mons(E,q).filter(m=>m.f.mald.Veneno).map(m=>m.id)};yield* venenos(E,q,true)}}
 yield* cenizas(E,p);
 {const m=tiene(E,p,'Tectodón',3).sort((a,b)=>atk(E,b)-atk(E,a))[0],l=mons(E,q),d=t=>atk(E,m)*(t.f.mald.Encadenado?2:1);
  if(m&&l.length&&E.j[p].mana>=3&&!usado(E,p+':cataclismo')&&(yield* siNo(E,p,'Tectodón: ¿pagar 3 de mana para causar '+atk(E,m)+' de daño a todos los enemigos? El doble a los que tengan Encadenado.',m,l.some(t=>d(t)>=hp(E,t))||l.reduce((s,t)=>s+d(t),0)>=120))){
   usar(E,p+':cataclismo');yield* mana(E,p,-3);yield {ev:'temblor',c:m.id};yield* rafaga(E,l,d)}}
 for(const m of tiene(E,p,'Astraeon',3)){const n=m.f?m.f.estrellas||0:0,l=mons(E,q),j=E.j[q];if(n<3||j.caido||usado(E,m.id+':supernova'))continue;
  if(!(yield* siNo(E,p,'Astraeon: ¿consumir sus '+n+' Estrellas para causar '+40*n+' de daño a todos los enemigos y '+20*n+' al jugador rival?',m,l.length>1||l.some(t=>hp(E,t)<=40*n)||j.hp<=20*n)))continue;
  usar(E,m.id+':supernova');m.f.estrellas=0;yield {ev:'supernova',c:m.id};yield* rafaga(E,l,40*n);yield* danarJ(E,q,20*n,{tipo:'efecto'})}
 for(const g of portadores(E,p,'Regalux',2)){const n=['Luz','Acero'].includes(elem(g))?20:10,l=mons(E,p).filter(m=>m!==g);if(l.length)yield {ev:'efecto',c:g.id};for(const m of l)animo(E,m,n)}
 yield* arengas(E,p);
 yield* estrellas(E,p);
 yield* posesiones(E);
 const a=tiene(E,q,'Azekiel',3).find(m=>m.f.pagado),l=E.j[q].tumba.filter(c=>esMon(c)&&c.n!=='Azekiel');
 if(a&&l.length&&libres(E.j[q].m)){yield {ev:'efecto',c:a.id};yield* reviveAzekiel(E,a,uno(E,l),q)}}
function* salirBatalla(E){const p=E.turno,q=1-p,j=E.j[p];
 yield* marea(E,p,0);
 if(mons(E,p).some(m=>lleva(E,m,'Squegox',3).length)&&mons(E,q).filter(m=>m.f.mald.Encadenado).length>=2&&j.mazo.length>=3&&(yield* siNo(E,p,'Squegox: ¿robar 3 cartas y descartar 1?',null,j.mazo.length>5))){
  yield* robar(E,p,3);const [c]=yield* elegir(E,p,'Squegox: descarta 1 carta. Si es Reliquia o Hechizo, destruyes un monstruo rival.',j.mano,{ia:'tirarNoMonstruo'});
  if(c){const b=!esMon(c);yield* descartar(E,p,c);if(b&&mons(E,q).length){const [t]=yield* elegir(E,p,'Squegox: elige el monstruo que será destruido',mons(E,q),{ia:'danar'});if(t)yield* destruir(E,t,{})}}}
 for(const m of mons(E,p))delete m.f.elemento;
 E.fase='principal2';yield {ev:'fase',f:'principal2',j:p}}
function* inicioTurno(E){const p=E.turno,q=1-p,j=E.j[p];E.fase='inicio';E.usos={};E.invocados=[0,0];
 for(const m of mons(E,p)){m.f.ataques=0;m.f.extra=0;if(m.f.auras.Sigilo){delete m.f.auras.Sigilo;m.f.sinSigilo=E.num+1}}
 yield {ev:'turno',j:p,n:E.num};
 yield* mana(E,p,MANA_TURNO);yield* robar(E,p,1);
 for(const m of tiene(E,p,'Vanargand'))yield* cadena(E,m);
 {const s=tiene(E,p,'Sylvaron',1)[0];if(s)yield* mana(E,p,Math.min(2,mons(E,p).filter(m=>elem(m)==='Natura').length-1))}
 for(const c of j.tumba.slice())if(E.partida[c.id+':jinete']===1){delete E.partida[c.id+':jinete'];yield* revivir(E,c,p,1)} /* Meltus Secreta */
 for(const c of j.tumba.slice())if(E.partida[c.id+RITO]===1){if(libres(j.m)&&(yield* revivir(E,c,p,1))){E.partida[c.id+RITO]=2;yield* aura(E,c,'Escudo',{n:2});yield* aura(E,c,'Furia',{exp:finTurnos(E,p,1)})}else delete E.partida[c.id+RITO]}
 {const id=E.partida[p+':nucleoMaldito'],c=typeof id==='string'&&j.tumba.find(c=>c.id===id);if(c){if(libres(j.m)&&(yield* revivir(E,c,p,1))){E.partida[p+':nucleoMaldito']=1;yield* aura(E,c,'Furia',{exp:E.num})}else delete E.partida[p+':nucleoMaldito']}}
 /* Inmortal Osiris: la Dorada va antes que la Secreta para no usar las dos en el mismo turno */
 {const o=tiene(E,p,OSIRIS,2)[0],l=j.tumba.filter(c=>esMon(c)&&c.n!==OSIRIS);if(o&&l.length&&libres(j.m)){const [t]=yield* elegir(E,p,'Inmortal Osiris: elige qué monstruo revive con todo su HP y Escudo Sagrado',l,{ia:'revivir'});if(t){yield {ev:'efecto',c:o.id};if(yield* revivir(E,t,p,1))yield* aura(E,t,'Escudo',{n:2})}}}
 {const o=j.tumba.find(c=>c.n===OSIRIS&&c.r>=3);if(o&&!E.partida[p+':osiris']&&libres(j.m)&&(yield* revivir(E,o,p,1))){E.partida[p+':osiris']=1;const l=mons(E,q);yield {ev:'amanecer',c:o.id,a:l.map(m=>m.id)};for(const m of l)if(m.f)yield* destruir(E,m,{})}}
 {const y=tiene(E,p,'Yvandor',2)[0],n=y?Math.min(2,mons(E,p).filter(m=>m!==y&&elem(m)==='Natura').length):0;if(n)yield* mana(E,p,n)}
 for(const m of tiene(E,p,'Drosarion',1))yield* bulbos(E,m,1);
 for(const m of tiene(E,p,'Pyraxes',2))if((m.f.soles||0)<4){m.f.soles=(m.f.soles||0)+1;yield {ev:'contador',c:m.id,k:'Soles'}}
 if(portadores(E,p,'Chronaris').length)yield* mana(E,p,1);
 for(const m of portadores(E,p,'Chronaris',1))for(const k of Object.keys(m.f.mald))yield* limpiar(E,m,k);
 for(const z of relis(E,p))if(z.n==='Requiax')yield* bala(E,z);
 for(const m of portadores(E,p,'Atenkar',2)){yield* limpiarUna(E,m,p);yield* curarM(E,m,hpMax(E,m)*.1)}
 for(const m of tiene(E,p,'Altharion',2)){for(const k of Object.keys(m.f.mald))yield* limpiar(E,m,k);yield* aura(E,m,'Protección',{exp:E.num+1})}
 for(const m of tiene(E,p,'Kaldrion'))yield* presion(E,m);
 for(const m of tiene(E,p,'Thordrim',2)){const k=yield {q:'opcion',j:p,c:m.id,texto:'Thordrim: elige la runa de este turno',ops:[{v:'T',t:'Tormenta: 30 de ATK más este turno'},{v:'P',t:'Piedra: 30 % menos de daño hasta tu próximo turno'},{v:'S',t:'Sangre: recupera 25 % de su HP máximo'}],ia:hp(E,m)<hpMax(E,m)*.5&&!seco(E,m)?'S':mons(E,q).length?'T':'P'};
  yield {ev:'efecto',c:m.id};if(k==='S')yield* curarM(E,m,hpMax(E,m)*.25);else if(k==='P')m.f.piedra=E.num+1;else animo(E,m,30)}
 yield* quemaduras(E,p);yield* venenos(E,p);
 for(const m of mons(E,q))if(m.f&&lleva(E,m,'Frostward',3).length){yield* aura(E,m,'Provocación',{exp:E.num});yield* aura(E,m,'Gélida',{exp:E.num})}
 for(const m of portadores(E,p,'Esmeryn'))yield* curarM(E,m,hpMax(E,m)*(elem(m)==='Natura'?.2:.1));
 for(const k of tiene(E,p,'Kaprion',1)){const [m]=mons(E,p).filter(m=>m.f.dano>0&&!m.f.letal).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b));if(m){yield {ev:'efecto',c:k.id};yield* curarM(E,m,hpMax(E,m)*.2)}}
 {const l=portadores(E,p,'Zodiarys',2);if(l.length)yield* mana(E,p,1);for(const m of l)m.f.brote={num:E.num,n:V(15,20)}}
 yield* zodiaco(E,q);
 {const c=j.tumba.find(c=>c.n==='Hrimgar'&&c.r>=3);if(c&&!E.partida[p+':hrimgar']&&libres(j.m)&&mons(E,q).some(m=>m.f.mald.Congelación)&&(yield* siNo(E,p,'Hrimgar: ¿invocarlo desde tu cementerio con 50 % de su HP? Una vez por duelo.',c))&&libres(j.m)&&sacar(j.tumba,c)){E.partida[p+':hrimgar']=1;yield* invocar(E,c,p,{pct:.5})}}
 for(const o of tiene(E,p,'Oceanus')){const l=[...mons(E,q),...relis(E,q)];if(!o.f||!j.mano.length||!l.length)continue;
  const [c]=yield* elegir(E,p,'Oceanus: puedes descartar 1 carta para devolver una carta rival a la mano',j.mano,{min:0,ia:'tirarCaro'});
  if(c){yield* descartar(E,p,c);const l2=[...mons(E,q),...relis(E,q)];const [t]=yield* elegir(E,p,'Oceanus: elige qué carta rival vuelve a la mano',l2,{ia:'danar'});if(t)yield* aMano(E,t)}}
 if(tiene(E,p,'Sanguira',1).length)for(const m of mons(E,p))yield* aura(E,m,'Vampirismo',{exp:E.num});
 yield* pendientes(E);
 E.fase='principal1';yield {ev:'fase',f:'principal1',j:p}}
/* Zodiarys: al inicio del turno rival, los portadores de p eligen un Aura */
function* zodiaco(E,p){const una=function*(m,z){const f=m.f,sig=!(f.sinSigilo>=E.num)&&!f.auras.Sigilo,frag=hp(E,m)<Math.max(120,hpMax(E,m)*.6);
  const k=yield {q:'opcion',j:p,c:m.id,texto:'Zodiarys: ¿qué Aura gana '+m.n+'?',ops:[{v:'Contraataque',t:'Contraataque'},...(sig?[{v:'Sigilo',t:'Sigilo'}]:[]),{v:'',t:'Ninguna'}],ia:sig&&frag?'Sigilo':'Contraataque'};
  if(k==='Sigilo'&&sig){yield* aura(E,m,'Sigilo');if(z.r>=1)yield* curarM(E,m,hpMax(E,m)*.15)}
  else if(k==='Contraataque'){yield* aura(E,m,'Contraataque',{exp:E.num});if(z.r>=1)m.f.temple=E.num;if(z.r>=3)m.f.espejo=E.num}};
 for(const m of portadores(E,p,'Zodiarys')){const z=lleva(E,m,'Zodiarys').sort((a,b)=>b.r-a.r)[0];yield* una(m,z);
  const l=mons(E,p).filter(x=>x!==m);if(z.r<3||!l.length||!usar(E,p+':alineacion'))continue;const [o]=yield* elegir(E,p,'Zodiarys: elige qué otro monstruo ganará un Aura',l,{min:0,ia:'aliado'});if(o)yield* una(o,z)}}
function* finTurno(E){const p=E.turno,q=1-p,j=E.j[p];E.fase='final';yield {ev:'fase',f:'final',j:p};yield* posesiones(E);
 for(const s of tiene(E,p,'Selendur'))if(s.f.ataques>0){yield {ev:'efecto',c:s.id};yield* mana(E,p,2)}
 for(const a of tiene(E,p,'Arcana',2)){const l=j.tumba.filter(c=>!esMon(c));if(j.mana<2||!l.length)break;
  const [c]=yield* elegir(E,p,'Arcana: puedes pagar 2 de mana para recuperar un Hechizo o Reliquia',l,{min:0,ia:'recuperar'});if(c){yield* mana(E,p,-2);sacar(j.tumba,c);j.mano.push(c);yield {ev:'recuperar',j:p,c:c.id}}}
 for(const x of E.alFinal){const c=buscar(E,x.c);if(!c||!c.f||c.f.sello!==x.sello)continue;
  if(esRel(c)){yield* destruirR(E,c);yield* mana(E,x.j,2)}else{const h=Math.min(200,red(hpMax(E,c)*.5));yield* destruir(E,c,{inevitable:true});yield* curarJ(E,x.j,h)}}
 E.alFinal=[];
 {const s=tiene(E,p,'Sylvaron',3)[0],l=j.tumba.filter(c=>esMon(c)&&elem(c)==='Natura'&&c.n!=='Sylvaron');if(s&&l.length&&j.mana>=2&&libres(j.m)){const [t]=yield* elegir(E,p,'Sylvaron: puedes pagar 2 de mana para revivir un monstruo Natura con 50 % de su HP',l,{min:0,ia:'revivir'});
  if(t){yield* mana(E,p,-2);yield {ev:'efecto',c:s.id};yield* revivir(E,t,p,.5)}}}
 for(const z of tiene(E,p,'Zarzavor',1)){const l=mezclar(E,mons(E,q)).slice(0,2);if(!z.f||!l.length)continue;yield {ev:'efecto',c:z.id};for(const t of l)yield* maldecir(E,t,'Veneno')}
 for(const o of tiene(E,p,'Obsidrax',1)){if(!o.f||!mons(E,q).length)continue;yield {ev:'efecto',c:o.id};const l=new Set();for(let i=0;i<3;i++){const v=mons(E,q).filter(m=>!m.f.letal);if(!v.length)break;const t=uno(E,v);l.add(t);yield* danarM(E,t,V(25,30)*Math.max(0,1+recibe(E,t)),{tipo:'efecto'})}for(const m of l)if(moribundo(E,m))yield* destruir(E,m,{})}
 for(const o of tiene(E,p,'Ossarkan',1)){const v=mons(E,q),n=Math.min(100,10*monstruosMuertos(E).length);if(!o.f||!v.length||!n)continue;const t=uno(E,v);yield {ev:'salto',c:o.id,a:[t.id],alma:true};yield* rafaga(E,[t],n)}
 for(const r of tiene(E,q,'Radagorn')){const n=mons(E,p).length;if(n&&r.f){r.f.savia={exp:E.num+1,n:.25*n};yield {ev:'efecto',c:r.id};yield* curarM(E,r,hpMax(E,r)*.07*n)}}
 for(const s of tiene(E,q,'Drakocias',1).slice(0,1)){const l=mons(E,p).filter(m=>m.f.mald.Congelación);if(l.length){yield {ev:'efecto',c:s.id};yield* destruir(E,uno(E,l),{})}}
 /* Magmarius Secreta: la Quemadura de los enemigos arde otra vez */
 {const [g]=tiene(E,p,'Magmarius',3).sort((a,b)=>b.f.dano-a.f.dano),l=mons(E,q).filter(m=>m.f.mald.Quemadura);if(g&&l.length){yield {ev:'efecto',c:g.id};yield* avivar(E,l,q,1);if(g.f)yield* curarM(E,g,hpMax(E,g)*.1*l.length)}}
 {const [g]=portadores(E,p,'Valkirius',2),l=mons(E,q);if(g&&l.length){yield {ev:'efecto',c:g.id};yield* rafaga(E,l,30)}}
 /* Malakrath y Valkirius Común: el precio que paga su portador */
 for(const m of mons(E,p)){const n=Math.min(red(hpMax(E,m)*.1*lleva(E,m,'Malakrath').length)+V(15,20)*lleva(E,m,'Valkirius').length,hp(E,m)-V(1,10));if(n>0){m.f.dano+=n;yield {ev:'dano',c:m.id,n,tipo:'costo',rel:0}}}
 for(const m of mons(E,p)){const con=(n,r=0)=>lleva(E,m,n,r).length>0,exp=E.num+1;
  if(con('Solferis',1)){yield* curarM(E,m,hpMax(E,m)*.15);yield* limpiarUna(E,m,p)}
  if(con('Solferis'))yield* aura(E,m,'Fuego',{exp});
  if(con('Astramor'))yield* aura(E,m,'Armadura',{pct:.2,exp});if(con('Astramor',2))yield* aura(E,m,'Contraataque',{exp});if(con('Astramor',3))yield* aura(E,m,'Escudo',{n:1})}
 for(const m of mons(E,p)){const con=(n,r=0)=>m.f?lleva(E,m,n,r):[],raya=()=>def(m).raza==='Dragón'||elem(m)==='Rayo';
  for(const z of con('Dravoltar'))for(let i=z.r>=2?(raya()?4:3):1;i>0&&m.f;i--){const l=mons(E,q);if(!l.length){yield* danarJ(E,q,40,{tipo:'efecto'});continue}
   const t=uno(E,l),f=t.f;yield {ev:'salto',c:m.id,a:[t.id],canon:true};yield* rafaga(E,[t],40);if(z.r>=1&&t.f===f&&azar(E)<.5)yield* maldecir(E,t,'Encadenado',{turnos:1})}
  for(const z of con('Ignisar'))if(z.f&&!j.caido)yield* arderAnillo(E,p,z,20);
  for(const z of con('Sangralyr')){const l=mons(E,q);if(!z.f||!l.length)continue;const n=l.filter(t=>!aSalvo(E,t)).length;yield {ev:'salto',c:m.id,a:l.map(t=>t.id),arpa:true};yield* rafaga(E,l,30);if(z.r>=1&&n)yield* curarJ(E,p,20*n)}
  for(const z of con('Atenkar')){if(!z.f)continue;if((z.f.brasas||0)<4){z.f.brasas=(z.f.brasas||0)+1;yield {ev:'contador',c:z.id,k:'Brasas'}}
   const [t]=mons(E,q).sort((a,b)=>hp(E,b)-hp(E,a));if(z.r>=1&&t){yield {ev:'salto',c:m.id,a:[t.id],lava:true};yield* azota(E,[t],40,'Quemadura',{turnos:2})}}
  if(con('Nemoralis').length)yield* curarM(E,m,hpMax(E,m)*.1);
  if(con('Nemoralis',1).length)yield* aura(E,m,'Espinas',{exp:E.num+1});
  if(con('Desideris',1).length&&j.mana>=1)yield* aura(E,m,'Evasión',{exp:E.num+1});
  if(con('Nocthyra',1).length&&mons(E,q).length)yield* maldecir(E,mons(E,q).sort((a,b)=>atk(E,b)-atk(E,a))[0],'Agotamiento',{turnos:1});
  if(con('Esmeryn',2).length){yield* aura(E,m,'Armadura',{pct:.2,exp:E.num+1});const o=mons(E,p).filter(x=>x!==m);if(elem(m)==='Natura'&&o.length)yield* aura(E,uno(E,o),'Armadura',{pct:.2,exp:E.num+1})}}
 if(portadores(E,p,'Lumenario').length){yield* curarJ(E,p,30);for(const m of mons(E,p))yield* curarM(E,m,hpMax(E,m)*.05)}
 for(const k of [p,q])for(const m of mons(E,k)){const r=m.f.auras.Regeneración;if(r){yield* curarM(E,m,hpMax(E,m)*.1);if(--r.n<=0)delete m.f.auras.Regeneración}
  if(es(m,'Karonte')&&m.f.huesos)yield* curarM(E,m,hpMax(E,m)*.05*m.f.huesos)}
 /* Jaderon Rara: también al final del turno rival */
 for(const k of [p,q])for(const m of portadores(E,k,'Jaderon',1))yield* curarM(E,m,(def(m).raza==='Dragón'||elem(m)==='Natura'?40:20)*lleva(E,m,'Jaderon',1).length);
 for(const m of tiene(E,p,'Cindralok',2)){const n=Math.min(3,mons(E,q).filter(t=>t.f.mald.Quemadura).length);if(n)yield* curarM(E,m,hpMax(E,m)*.1*n)}
 for(const m of tiene(E,p,'Nemeroth',1))if(m.f)yield* proyectiles(E,p,m.id,2,t=>tiposMald(t)?60:40,{orbe:true});
 for(const m of tiene(E,p,'Thalgorak',1))yield* curarM(E,m,hpMax(E,m)*(mons(E,p).some(x=>x!==m&&elem(x)==='Agua')?.2:.1));
 for(const m of portadores(E,p,'Pavorak',2)){yield* curarM(E,m,hpMax(E,m)*.1);yield* aura(E,m,'Provocación',{exp:E.num+1})}
 for(const m of portadores(E,p,'Vendavia',2))if(m.f.vendaval===E.num)yield* aura(E,m,'Sigilo');
 for(const m of tiene(E,p,'Kaldrion',2)){const [t]=mons(E,p).filter(x=>!x.f.letal).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)||hp(E,a)-hp(E,b));if(t){yield {ev:'efecto',c:m.id};yield* aura(E,t,'Armadura',{pct:.3,por:m,exp:E.num+1})}}
 {const c=tiene(E,p,'Nacarion',2)[0],[t]=mons(E,q).sort((a,b)=>atk(E,b)-atk(E,a));if(c&&t){yield {ev:'efecto',c:c.id};yield* maldecir(E,t,'Confusión',{turnos:1})}}
 for(const m of tiene(E,p,'Krokthul',1))yield* curarM(E,m,hpMax(E,m)*.15);
 for(const c of tiene(E,p,'Cervandor',1)){if(!c.f)continue;yield {ev:'efecto',c:c.id};yield* rafaga(E,mons(E,q),20);for(const m of mons(E,p))yield* curarM(E,m,20)}
 for(const c of tiene(E,p,'Kaelion',1)){const l=c.f?mezclar(E,mons(E,q)).slice(0,2):[];if(l.length){yield {ev:'salto',c:c.id,a:l.map(m=>m.id),flecha:true};yield* rafaga(E,l,40)}}
 for(const m of tiene(E,p,'Velisath',2)){const n=Math.min(80,10*mons(E,q).reduce((s,t)=>s+venenosDe(t),0));if(n)yield* curarM(E,m,n)}
 for(const c of tiene(E,p,'Nahirion',1)){const l=mons(E,p).filter(tiposMald);if(l.length){yield {ev:'efecto',c:c.id};yield* limpiarUna(E,uno(E,l),p)}}
 for(const m of [...mons(E,p),...mons(E,q)])if(es(m,'Skolgarth')&&m.r>=2)yield* curarM(E,m,hpMax(E,m)*.1);
 for(const m of tiene(E,p,'Gravemor',2))yield* aura(E,m,'Provocación',{exp:E.num+1});
 for(const m of tiene(E,p,'Kaelion',2))yield* aura(E,m,'Evasión',{exp:E.num+1});
 for(const z of tiene(E,p,'Zephyrak',1))for(const m of mons(E,p))if(m===z||elem(m)==='Aire')yield* aura(E,m,'Evasión',{exp:E.num+1});
 for(const s of tiene(E,p,'Selendur',2)){const [t]=mons(E,p).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)||hp(E,a)-hp(E,b));yield {ev:'efecto',c:s.id};yield* curarM(E,t,hpMax(E,t)*.2);yield* limpiarUna(E,t,p)}
 {const [g]=portadores(E,p,'Egidion',3),l=mons(E,p).filter(m=>m!==g&&!m.f.auras.Escudo);if(g&&l.length)for(const m of yield* elegir(E,p,'Egidion: elige hasta 2 monstruos que ganarán Aura de Escudo Sagrado',l,{min:0,max:2,ia:'cubrir'}))yield* aura(E,m,'Escudo',{n:2,exp:E.num+1})}
 if(tiene(E,p,'Calabrixa',2).length)yield* calabaza(E,p);
 for(const n of ['Monolithor','Rey Galandur'])for(const m of tiene(E,p,n,1))yield* aura(E,m,'Provocación',{exp:E.num+1});
 if(mons(E,q).some(m=>m.f.mald.Congelación))for(const m of tiene(E,p,'Ursakar',1))yield* aura(E,m,'Armadura',{pct:.25,exp:E.num+1});
 for(const m of tiene(E,p,'Ferrumgar',1))if(equipadas(E,m).length){yield* aura(E,m,'Provocación',{exp:E.num+1});yield* aura(E,m,'Armadura',{pct:.25,exp:E.num+1})}
 for(const m of tiene(E,p,'Musgarok',1))yield* aura(E,m,'Provocación',{exp:E.num+1});
 for(const m of tiene(E,p,'Coralion',2))for(const k of ['Provocación','Contraataque'])yield* aura(E,m,k,{exp:E.num+1});
 for(const m of tiene(E,p,'Espinarok',2))if(m.f.mato===E.num)yield* aura(E,m,'Sigilo');
 for(const m of tiene(E,p,'Krionthar',1)){yield* aura(E,m,'Gélida',{exp:E.num+1});yield* aura(E,m,'Armadura',{pct:.2,exp:E.num+1})}
 for(const m of tiene(E,p,'Magnethar',2)){const [t]=mons(E,q).sort((a,b)=>atk(E,b)-atk(E,a));if(t)yield* maldecir(E,t,'Incitar',{por:m.id});yield* aura(E,m,'Armadura',{pct:.3,exp:E.num+1})}
 for(const m of tiene(E,p,'Pyraxes',1))yield* aura(E,m,'Fuego',{exp:E.num+1});
 for(const m of tiene(E,p,'Aurokron',1))yield* aura(E,m,'Armadura',{pct:.25,exp:E.num+1});
 for(const m of tiene(E,p,'Bastior',2)){const s=m.f.auras.Escudo;yield* aura(E,m,'Provocación',{exp:E.num+1});yield* aura(E,m,'Escudo',{n:2,exp:s&&s.exp==null?null:E.num+1})}
 {const g=tiene(E,p,'Musgarok',3).sort((a,b)=>hpMax(E,b)-hpMax(E,a))[0];if(g)for(const m of mons(E,p))yield* aura(E,m,'Armadura',{pct:.2,por:g,exp:E.num+1})}
 for(const m of tiene(E,p,'Petrauro',1)){const [t]=mons(E,p).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)||hp(E,a)-hp(E,b));yield {ev:'efecto',c:m.id};yield* aura(E,t,'Armadura',{pct:.2,por:m,exp:E.num+1})}
 {const brota=m=>['Natura','Aire'].includes(elem(m)),l=portadores(E,p,'Verdanix',1),m=l.find(brota)||l[0];if(m){yield* aura(E,m,'Evasión',{exp:E.num+1});const o=mons(E,p).filter(x=>x!==m);if(brota(m)&&o.length)yield* aura(E,uno(E,o),'Evasión',{exp:E.num+1})}}
 for(const m of tiene(E,p,'Ra',1)){const l=mons(E,q),f=l.map(t=>t.f);if(!l.length)break;yield {ev:'salto',c:m.id,a:l.map(t=>t.id),lava:true};yield* rafaga(E,l,60*(m.f.cenit===E.num?2:1));for(const [i,t] of l.entries())if(t.f&&t.f===f[i])yield* maldecir(E,t,'Quemadura',{turnos:2})}
 for(const m of tiene(E,p,'Tsunagor',1))yield* aura(E,m,'Armadura',{pct:.25,exp:E.num+1});
 for(const m of tiene(E,p,'Morvenox',1)){yield* aura(E,m,'Tóxica',{exp:E.num+1});for(const t of mons(E,q))if(t.f.mald.Veneno&&t.f.mald.Veneno.n>=3)yield* maldecir(E,t,'Putrefacción',{turnos:1})}
 if(tiene(E,p,'Roruk').length){yield* curarJ(E,p,HP*Math.min(.15,.05*mons(E,p).filter(m=>elem(m)==='Natura').length));
  if(tiene(E,p,'Roruk',1).length)for(const m of mons(E,p).sort((a,b)=>hp(E,a)/hpMax(E,a)-hp(E,b)/hpMax(E,b)).slice(0,2))yield* aura(E,m,'Regeneración',{n:2})}
 for(const m of [...mons(E,0),...mons(E,1)]){const f=m.f;delete f.quieto;
  if(f.tinieblas&&f.tinieblas.exp<=E.num){f.dano=Math.max(0,f.dano-f.tinieblas.n);delete f.tinieblas}
  for(const k of Object.keys(f.auras))if(f.auras[k].exp!=null&&f.auras[k].exp<=E.num)quitarAura(m,k);
  for(const k of Object.keys(f.mald))if(f.mald[k].exp!=null&&f.mald[k].exp<=E.num){if(['Encadenado','Congelación','Confusión','Posesión'].includes(k))quitarControl(E,m,k,E.num+2);else delete f.mald[k]}}
 if((E.usos[q+':caidos']||0)>=2)for(const c of E.j[q].tumba.filter(c=>c.n==='Dracodarkness'&&c.r>=2)){if(!libres(E.j[q].m))break;
  if((yield* siNo(E,q,'Dracodarkness: ¿invocarlo desde tu cementerio sin pagar mana?',c))&&sacar(E.j[q].tumba,c))yield* invocar(E,c,q)}
 for(const k of [p,q])for(const m of tiene(E,k,'Astraeon',1))if((m.f.estrellas||0)<6){m.f.estrellas=(m.f.estrellas||0)+1;yield {ev:'contador',c:m.id,k:'Estrellas'}}
 yield* pendientes(E);yield* devolver(E,p);yield* pendientes(E);
 yield* coleras(E);while(j.mano.length>=10)yield* descartarN(E,p,1,'Tienes 10 cartas: descarta 1');
 yield {ev:'finTurno',j:p}}
function comprobar(E){const [a,b]=E.j;if(!E.fin&&(a.caido||b.caido))E.fin={gana:a.caido&&b.caido?-1:a.caido?1:0};return E.fin}

/* ---------- Partida ---------- */
/* heroes: personaje de cada jugador (su clave en personajes.js) o nada */
function crear(mazos,semilla,empieza,heroes=[]){const E={heroe:[0,1].map(p=>typeof heroes[p]==='string'?Object.hasOwn(PJ,heroes[p])?PJ[heroes[p]]:null:heroes[p]||null),sem:semilla|0,uid:0,num:1,turno:0,fase:'inicio',usos:{},invocados:[0,0],partida:{},alFinal:[],fin:null,
  j:[0,1].map(()=>({hp:HP,mana:MANA,veneno:0,caido:false,mazo:[],mano:[],tumba:[],m:Array(5).fill(null),a:Array(5).fill(null)}))};
 mazos.forEach((l,p)=>{E.j[p].mazo=l.map(x=>{if(!DEF[x.n])throw Error('Carta desconocida: '+x.n);return nueva(E,x.n,x.r||0,p)});mezclar(E,E.j[p].mazo)});
 E.turno=E.empezo=empieza!=null?empieza:azar(E)<.5?0:1;E.j[E.empezo].mana=MANA_PRIMERO-MANA_TURNO;return E}
function* partida(E){yield {ev:'moneda',j:E.empezo};
 for(const p of [E.empezo,1-E.empezo]){const j=E.j[p];for(let i=0;i<(p===E.empezo?4:5);i++)j.mano.push(j.mazo.pop())}
 yield {ev:'manos'};
 for(const p of [E.empezo,1-E.empezo])yield* cicloPJ(E,p);
 while(true){yield* inicioTurno(E);yield* coleras(E);if(comprobar(E))break;
  while(true){const ops=legales(E);const x=yield {q:'accion',j:E.turno,ops};const ok=ops.find(o=>o.t===x.t&&o.id===x.id&&o.a===x.a&&o.modo===x.modo&&o.h===x.h);if(!ok)throw Error('Acción no permitida: '+JSON.stringify(x));
   if(ok.t==='fin')break;yield* hacer(E,{...ok,pos:x.pos});if(comprobar(E))break}
  if(E.fin)break;
  yield* finTurno(E);if(comprobar(E))break;
  E.num++;E.turno=1-E.turno}
 yield {ev:'fin',gana:E.fin.gana};return E}

const api={quedan,CARTAS_TURNO,MANA_TURNO,merma,poderCastus,pj,pjListo,herida,afin,marcadores,precio,intocable,noMuerto,cobro,tiene,costoHechizo,salvaciones,ataquesDe,provoca,DEF,VENTAJA,HP,MANA,CONTROL,crear,partida,hacer,legales,comprobar,atk,hp,hpMax,critico,factor,relacion,buscar,mons,relis,equipadas,def,esMon,esRel,esHec,elem,mezclar,azar,inicioTurno,finTurno,entrarBatalla,salirBatalla,invocar,equipar,aura,maldecir,destruir,golpe,atacar,furioso,callado,listo,finRival,nueva,puedeAtacar,objetivos,robar,descartar,curarM,rafaga};
if(typeof module!=='undefined')module.exports=api;else raiz.Motor=api;
})(typeof window!=='undefined'?window:globalThis);
