/* Personajes fijos del mapa: 2 que dan misiones y 2 duelistas con revancha en cada tierra, más el Mercader.
   Retrato: si existe `img` (../imagenes/npc/...png) se usa; mientras tanto se dibuja uno. */
const NPCS={
galek:{n:'Galek',of:'viejo guardián de Libanus',m:'reino',cas:59,g:'casco',c:'#5f7f8f',h:'He visto salir a muchos por esa puerta. A ti quiero verte volver.'},
marcus:{n:'Marcus',of:'mensajero del reino',m:'reino',en:'plaza',g:'casco',c:'#a8433a',h:'Los caminos ya no son seguros y yo ya no corro como antes.'},
guardia:{n:'Brenna',of:'custodia de la entrada',m:'reino',en:'castillo',g:'casco',c:'#3f6ea8',h:'¡Alto! Nadie cruza esta puerta sin un buen motivo.'},
elda:{n:'Eldan',of:'curandero del bosque',m:'bosque',en:'cabana',g:'capucha',c:'#4f8a4a',h:'El bosque escucha todo. Habla bajo.'},
tobin:{n:'Tobin',of:'guardabosques',m:'bosque',en:'sur',g:'barba',c:'#94602f',h:'Anoche los árboles cambiaron de lugar. Te lo juro.'},
ingra:{n:'Ingvar',of:'guía de las cumbres',m:'nieve',en:'aldea',g:'capucha',c:'#7fb2d6',h:'Pisa donde yo piso o el hielo te traga.'},
borin:{n:'Bertram',of:'tabernero de la mina',m:'nieve',en:'mina',g:'barba',c:'#6d7686',h:'Aquí el frío se cura con una jarra. O con dos.'},
samira:{n:'Samira',of:'exploradora de ruinas',m:'canon',en:'aldea',g:'turbante',c:'#c9853a',h:'Cada piedra de este cañón tuvo un nombre.'},
rocco:{n:'Rocco',of:'espadachín de caminos',m:'canon',en:'sur',g:'barba',c:'#8a4a2c',h:'Cruzo este cañón por gusto. El peligro cobra menos que los peajes.'},
yazid:{n:'Yazid',of:'guardia del palacio',m:'oasis',en:'palacio',g:'turbante',c:'#2f8f8a',h:'Solmeth no recibe visitas. Yo sí.'},
nura:{n:'Nurim',of:'vendedor de dátiles',m:'oasis',en:'zoco',g:'capucha',c:'#c05a7a',h:'¿Dátiles? ¿Agua? ¿Un chisme fresco?'},
morga:{n:'Morgan',of:'brujo del pantano',m:'pantano',en:'choza',g:'capucha',c:'#6b7a2e',h:'No toques el caldero. Ni la escoba. Ni a la rana.'},
silas:{n:'Silas',of:'rastreador de la ciénaga',m:'pantano',en:'aldea',g:'barba',c:'#4c6f5a',h:'El agua está quieta. Mala señal.'},
vesna:{n:'Veskar',of:'guardián de almas',m:'inframundo',en:'puerta',g:'capucha',c:'#7b3fa0',h:'Llegas vivo. Eso es raro por aquí.'},
dorian:{n:'Dorian',of:'caballero caído',m:'inframundo',en:'cripta',g:'casco',c:'#5a4148',h:'Perdí mi nombre en una apuesta. Este es prestado.'},
helga:{n:'Hakon',of:'maestro herrero',m:'cavernas',en:'taller',g:'turbante',c:'#b0552c',h:'Habla fuerte, que el yunque no descansa.'},
pip:{n:'Oswin',of:'buscador de cristales',m:'cavernas',en:'cristal',g:'casco',c:'#3fa7c4',h:'Llevo media vida aquí abajo. La otra media la perdí buscando la salida.'},
amenis:{n:'Amenis',of:'escriba real',m:'piramide',en:'sagrario',g:'turbante',c:'#d0a63a',h:'Todo lo que digas quedará escrito.'},
kafra:{n:'Kafra',of:'custodio de tumbas',m:'piramide',en:'tesoro',g:'capucha',c:'#5b6aa8',h:'Los muertos son buenos vecinos: nunca hacen ruido. Casi nunca.'},
marea:{n:'Capitana Marea',of:'navegante',m:'archipielago',en:'muelle',g:'turbante',c:'#2c5fa3',h:'Si flota, lo navego. Si se hunde, también.'},
otis:{n:'Otis',of:'guardián del faro',m:'archipielago',en:'faro',g:'barba',c:'#c9b23f',h:'Llevo cuarenta años encendiendo esta luz.'},
iris:{n:'Ismael',of:'último vecino',m:'fantasma',en:'plaza',g:'capucha',c:'#7f9f98',h:'¿Tú también oyes la campana?'},
bruno:{n:'Bruno',of:'sepulturero',m:'fantasma',en:'iglesia',g:'barba',c:'#596173',h:'Cavo de día y tapo de noche. Alguien los abre otra vez.'},
baldric:{n:'Baldric',of:'proveedor de viajeros',m:'ruinas',en:'camp',g:'barba',c:'#2f6b52',h:'Nadie descifra una ruina con el estómago vacío. Come algo.'},
ilaria:{n:'Ilaria',of:'cronista de la Vigilia',m:'ruinas',en:'v1',g:'capucha',c:'#4b6694',h:'Este libro se escribe solo. Hoy escribió tu nombre.'},
nahuel:{n:'Nahuel',of:'guía de la selva',m:'jungla',en:'aldea',g:'turbante',c:'#2f8a7a',h:'Pisa donde yo piso. Lo demás muerde.'},
edrik:{n:'Edrik',of:'rastreador perdido',m:'jungla',en:'a1',g:'capucha',c:'#5a4d6e',h:'Entré por un día. Dejé de contar los años.'},
lysandra:{n:'Lysandra',of:'cronista de la ceniza',m:'ceniza',en:'forja',g:'capucha',c:'#c9b27a',h:'Escribo los nombres antes de que el viento los borre.'},
solenne:{n:'Solenne',of:'luz del pueblo sepultado',m:'ceniza',en:'aldea',g:'capucha',c:'#d0453a',h:'Rezo por ellos. Algunos todavía escuchan.'}};
/* Imagen propia de cada uno; las claves de arriba no cambian porque la partida guardada las usa. Número: alto en el mapa */
{const ALTO={galek:200,marcus:190,guardia:188,elda:194,tobin:188,ingra:206,borin:192,samira:184,rocco:192,yazid:196,nura:192,morga:196,silas:192,vesna:198,dorian:194,helga:194,pip:186,amenis:192,kafra:194,marea:182,otis:190,iris:192,bruno:196,baldric:192,ilaria:192,nahuel:192,edrik:198,lysandra:190,solenne:188};for(const k in NPCS)Object.assign(NPCS[k],{alto:ALTO[k],img:k+'-cara.jpg',fig:k+'.png',busto:k+'-busto.webp'})}
/* fig: figura de cuerpo entero junto a la casilla; alto en puntos del mapa (el jugador mide unos 190) */
const MERCADER={n:'El Mercader',c:'#8a5bb0',g:'capucha',img:'mercader-cara.jpg',fig:'mercader.png',alto:188};
/* Duelistas. Los de FIJOS (dos por mapa) siempre están y dan revancha; los demás son caminantes. Tienen nombre propio, nunca el de una carta; mazo: la carta principal del mazo que usan; dif: 0 fácil, 1 moderado, 2 difícil, 3 muy difícil (los más fuertes, en las regiones lejanas). */
const DUELISTAS={
amadis:{n:'Azhrael',of:'paladín de escamas',mazo:'Aldebrand',dif:0,alto:200,h:'Mi juramento es más viejo que tu reino.'},
ogrim:{n:'Droggan',of:'puño de la corona',mazo:'Barakus',dif:0,alto:204,h:'El rey me paga por no romper cosas. Hoy es mi día libre.'},
corvan:{n:'Corvan',of:'arquero de la espesura',mazo:'Cernaris',dif:0,alto:192,h:'Te sigo desde hace una hora. Haces mucho ruido.'},
runhild:{n:'Torvald',of:'lobo de las cumbres',mazo:'Hrimgar',dif:0,alto:196,h:'Con un ojo me basta para verte perder.'},
tharrok:{n:'Skarn',of:'cuchillo del cañón',mazo:'Petrauro',dif:3,alto:168,h:'Dos cuchillos, un mazo y ninguna vergüenza.'},
vorzhan:{n:'Glubor',of:'corriente del cañón',mazo:'Celotus',dif:2,alto:210,h:'Yo abrí este cañón. Me tomó mil años y no tengo prisa.'},
nyssara:{n:'Nyssara',of:'envenenadora del pantano',mazo:'Akravex',dif:0,alto:188,h:'Uno de estos frascos cura. Ya no recuerdo cuál.'},
urzok:{n:'Urzok',of:'segador de cráneos',mazo:'Mortagar',dif:2,alto:206,h:'Cada cráneo fue alguien que pidió revancha.'},
malvyra:{n:'Morthas',of:'voz del Inframundo',mazo:'Yagumaki el Castigo',dif:3,alto:206,h:'Todos llegan a mí. Tú solo te adelantaste.'},
brumdin:{n:'Brumdin',of:'señor de la forja',mazo:'Obsidrax',dif:2,alto:158,h:'En estas cavernas mando yo. Pregúntale a mi martillo.'},
sekhara:{n:'Velkar',of:'prisionero de la pirámide',mazo:'Cinerath',dif:2,alto:204,h:'Estas cadenas no me detienen. Solo avisan que llego.'},
galdrec:{n:'Galdrec',of:'caballero sin descanso',mazo:'Noctharion',dif:2,alto:208,h:'Mi armadura sigue aquí. Yo no estoy tan seguro.'},
ilmareth:{n:'Ilmareth',of:'portador del farol',mazo:'Ventharis',dif:1,alto:204,h:'Mi farol no alumbra el camino. Alumbra a quien te sigue.'},
ramuk:{n:'Ramuk',of:'chamán de las astas',mazo:'Ursakar',dif:1,alto:196,h:'Los árboles ya votaron. Dicen que pierdes.'},
hjalvar:{n:'Hjalvar',of:'escudo del norte',mazo:'Kogarashi',dif:1,alto:194,h:'He esperado inviernos enteros. Puedo esperar tu turno.'},
azhimar:{n:'Azhimar',of:'vidente errante',mazo:'Selendur',dif:1,alto:196,h:'Ya vi este duelo en un sueño. No te gustó el final.'},
kaelbor:{n:'Kaelbor',of:'mercenario sin bandera',mazo:'Ferrumgar',dif:1,alto:194,h:'Cobro por pelear. A ti te lo dejo gratis.'},
gorvald:{n:'Gorvald',of:'viejo señor de la ciénaga',mazo:'Zarzavor',dif:1,alto:196,h:'El pantano se tragó mi castillo. A mí no pudo.'},
zodrik:{n:'Zodrik',of:'rúnico de los cristales',mazo:'Kobaltion',dif:1,alto:198,h:'Cada runa de mi piel es un duelo ganado. Queda espacio.'},
horakh:{n:'Horakh',of:'halcón del faraón',mazo:'Magmarius',dif:3,alto:200,h:'Te vi llegar desde lo más alto de la pirámide.'},
thalorin:{n:'Thalorin',of:'mago de las mareas',mazo:'Oceanus',dif:1,alto:200,h:'La marea sube cuando yo lo pido. Casi siempre.'},
varkoss:{n:'Varkoss',of:'náufrago sin tumba',mazo:'Gamasil',dif:1,alto:182,h:'Mi barco se hundió hace cien años. Yo salí caminando.'},
idris:{n:'Idris',of:'guardián de los pozos',mazo:'Musgarok',dif:1,alto:192,h:'El agua es de todos. La victoria, de uno.'},
rashid:{n:'Rashid',of:'primera hoja del sultán',mazo:'Grifaldor',dif:2,alto:196,h:'El sultán me paga por ganar. Lo demás lo hago por gusto.'},
krannoc:{n:'Krannoc',of:'lancero sin carne',mazo:'Ossarkan',dif:1,alto:192,h:'Perdí la carne, no la costumbre de ganar.'},
joram:{n:'Joram',of:'espadachín errante',mazo:'Castor el Nórdico',dif:0,alto:190,h:'No busco pelea. Pero nunca la dejo pasar.'},
siraj:{n:'Siraj',of:'hoja del viento',mazo:'Rapaxia',dif:0,alto:192,h:'Si ves mi espada, ya es tarde.'},
lucan:{n:'Lucan',of:'cazador de la niebla',mazo:'Xenodactyl',dif:1,alto:198,h:'La niebla no me esconde. Te esconde a ti la salida.'},
kester:{n:'Kester',of:'contrabandista',mazo:'Nagunko',dif:0,alto:194,h:'Todo tiene precio. Dejarte pasar también.'},
grumak:{n:'Grumak',of:'guardia sin castillo',mazo:'Hirkanor',dif:2,alto:204,h:'Mi castillo cayó. Yo sigo de pie.'},
renjiro:{n:'Renjiro',of:'guerrero sin amo',mazo:'Akagetsu',dif:2,alto:200,h:'Un solo golpe. Una sola carta.'},
ithren:{n:'Ithren',of:'lancero exiliado',mazo:'Ascuara',dif:0,alto:196,h:'Mi gente me echó por jugar con fuego.'},
fenrik:{n:'Fenrik',of:'ladrón de reliquias',mazo:'Mekatronidas',dif:0,alto:190,h:'Bonito mazo. ¿Seguro que es tuyo?'},
zelira:{n:'Zelira',of:'cazarrecompensas',mazo:'Sanguira',dif:3,alto:194,h:'Alguien pagó por verte perder. No digo quién.'},
nimroth:{n:'Nimroth',of:'arquero del ocaso',mazo:'Vaelorn',dif:1,alto:194,h:'Disparo a lo que se mueve en la niebla. Tú te moviste.'},
ashkar:{n:'Ashkar',of:'lanza del silencio',mazo:'Nautilus',dif:2,alto:198,h:'Shh… La niebla está escuchando.'},
dargan:{n:'Dargan',of:'verdugo errante',mazo:'Dracodarkness',dif:3,alto:196,h:'No es personal. Casi nunca lo es.'},
tariq:{n:'Tariq',of:'jinete sin montura',mazo:'Ignadón',dif:1,alto:194,h:'Perdí mi montura en un duelo. Hoy la recupero.'},
farid:{n:'Farid',of:'príncipe desterrado',mazo:'Arcana',dif:0,alto:194,h:'Me quitaron el trono, no el mazo.'},
leoric:{n:'Leoric',of:'martillo peregrino',mazo:'Erenmus',dif:0,alto:202,h:'Camino de templo en templo y de duelo en duelo.'},
evander:{n:'Evander',of:'mago viajero',mazo:'Astraeon',dif:3,alto:192,h:'Mi luz abre la niebla. Mira qué encontré.'},
orvane:{n:'Orvane',of:'coleccionista de hechizos',mazo:'Fulgoroth',dif:2,alto:198,h:'Me falta un hechizo en mi libro. Creo que tú lo tienes.'},
malric:{n:'Malric',of:'última hoja de la Vigilia',mazo:'Vesperak',dif:2,alto:200,h:'Juré cuidar esta ciudad. Nadie me avisó que ya no existe.'},
soren:{n:'Soren',of:'cazador de ecos',mazo:'Falcedrax',dif:3,en:'j5',alto:200,h:'Cazo lo que la niebla devuelve. Tú todavía no cuentas.'},
faelan:{n:'Faelan',of:'arquero de las copas',mazo:'Faelkor',dif:2,alto:196,h:'Te vi llegar desde hace tres árboles.'},
shuren:{n:'Shuren',of:'maestro de la montaña',mazo:'Kaprion',dif:3,alto:200,h:'Primero respira. Después pierde con calma.'},
hollin:{n:'Hollin',of:'llama sin dueño',mazo:'Volcanus',dif:2,alto:200,h:'Ya ardí una vez. Te toca.'},
ondrak:{n:'Ondrak',of:'el marcado',mazo:'Carnathor',dif:3,alto:212,h:'Cada marca fue una promesa. Ninguna se cumplió.'}};
/* Jefes con imagen y mazo propios; los demás son una carta y usan la suya */
const JEFE_PROPIO={'Sekhem-Ra':{n:'Sekhem-Ra',of:'el Faraón',mazo:'Ra',h:'Encerré al sol para no volver a ver un atardecer.',img:'faraon-cara.jpg',fig:'faraon.png',busto:'faraon-busto.webp'},
'El Heraldo':{n:'El Heraldo',of:'señor del Inframundo',mazo:'Arkael',h:'No vengo a destruir nada. Vengo a que deje de doler.',img:'heraldo-cara.jpg',fig:'heraldo.png',busto:'heraldo-busto.webp'}};
for(const [n,of,mazo,h,k] of [
 ['Alaric','rey de Libanus','Grand Pretorius','Un reino cerrado es un reino a salvo.','alaric'],
 ['Eskarron','raíz del bosque','Roruk','¿Eres un viajero… o un incendio? Ya no lo recuerdo.','eskarron'],
 ['Haldrak','centinela del hielo','Vanargand','Prometieron volver por mí. Sigo en mi puesto.','haldrak'],
 ['Kharuk','cazador del ocaso','Tectodón','Ya excavaron bastante. Esta tierra no se toca más.','kharuk'],
 ['Solmeth','el que concede deseos','Zahrakan','Pide lo que quieras. Yo decido cuánto te cuesta.','solmeth'],
 ['Mordrel','sin rostro','Calabrixa','Vendí mi sello para volver a oír una voz.','mordrel'],
 ['Vezmor','juez de los muertos','Karonte','Nadie parte. A mi lista le falta un nombre.','vezmor'],
 ['Amethra','vidente de cristal','Monolithor','Nhur me habló mil años. Nunca le respondí. ¿Y tú?','amethra'],
 ['Drogmar','señor del archipiélago','Tsunagor','Mi ancla cerraba este mar. Alguien la levantó mientras yo dormía.','drogmar'],
 /* Tierras nuevas */
 ['Longwei','general del dragón verde','Radagorn','Juré cuidar este templo. Nadie vino a relevarme.','longwei'],
 ['El Gran Predicador','voz del cráter','Azekiel','Les prometí que no sentirían dolor. Cumplí.','predicador']])JEFE_PROPIO[n]={n,of,mazo,h,img:k+'-cara.jpg',fig:k+'.png',busto:k+'-busto.webp'};
for(const k in DUELISTAS)Object.assign(DUELISTAS[k],{img:k+'-cara.jpg',fig:k+'.png',busto:k+'-busto.webp'});
/* Caminantes: todos los que no tienen lugar fijo. Salen de la niebla, en los duelos del camino y como rivales de élite, en cualquier mapa */
const duelista=k=>DUELISTAS[k],caminantes=()=>Object.keys(DUELISTAS).filter(k=>!MAPA_FIJO(k));
const FIJOS={reino:['ogrim','amadis'],bosque:['ramuk','corvan'],nieve:['hjalvar','runhild'],canon:['tharrok','vorzhan'],oasis:['idris','rashid'],pantano:['nyssara','gorvald'],inframundo:['urzok','malvyra'],cavernas:['brumdin','zodrik'],piramide:['sekhara','horakh'],archipielago:['thalorin','varkoss'],fantasma:['galdrec','ilmareth'],ruinas:['malric','soren'],nucleo:[],jungla:['faelan','shuren'],ceniza:['hollin','ondrak']};
/* (los pasos de las Ruinas a la Jungla y a la Ceniza no cuentan, para que Malric siga en su lugar) */
/* Casillas: se eligen siempre igual, cerca de su lugar y separadas entre sí */
for(const m in TABLEROS){const C=TABLEROS[m].casillas,L=TABLEROS[m].nombres,fijas=C.filter(c=>['mercader','jefe','refugio','portal'].includes(c.t)&&!(m==='ruinas'&&/^(jungla|ceniza):/.test(c.a))),d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),libre=(c,s)=>fijas.every(f=>d(f,c)>=s);
 /* cabe: la figura de pie no se corta con la orilla ni queda bajo la barra o el cuadro de misiones */
 const cabe=c=>c.x>180&&c.x<TABLEROS[m].w-180&&c.y>290&&!(c.x<480&&c.y<480);
 const pon=(c,t,n)=>{c.t=t;c.n=n;fijas.push(c)};
 for(const k in NPCS)if(NPCS[k].m===m&&!NPCS[k].cas){const o=C[L[NPCS[k].en]]||C[0],c=C.filter(c=>['evento','camino','cofre'].includes(c.t)&&libre(c,105)&&cabe(c)).sort((a,b)=>d(a,o)-d(b,o))[0];pon(c,'npc',k)}
 for(const n of FIJOS[m]){const c=C.filter(c=>['duelo','niebla'].includes(c.t)&&cabe(c)).sort((a,b)=>{const o=C[L[DUELISTAS[n].en]],q=x=>o?(Math.min(...fijas.map(f=>d(f,x)))<190?-9999:0)-d(o,x):Math.min(...fijas.map(f=>d(f,x)))-(x.t==='niebla'?200:0);return q(b)-q(a)})[0]; // en: cerca de un punto; si no, lo más lejos posible de los demás
 pon(c,'fijo',n)}
 for(const k in NPCS)if(NPCS[k].m===m&&NPCS[k].cas)Object.assign(C[NPCS[k].cas],{t:'npc',n:k})}
const EL={nieve:'las',cavernas:'las',piramide:'la',fantasma:'la',ruinas:'las',jungla:'la',ceniza:'las'},enM=m=>(EL[m]||'el')+' '+TABLEROS[m].nombre.replace(/^El /,''),deM=m=>('de '+enM(m)).replace('de el ','del '),alN=n=>/^Guardia/.test(n)?'al '+n:/^Capitana/.test(n)?'a la '+n:'a '+n;
const MAPA_FIJO=n=>Object.keys(FIJOS).find(m=>FIJOS[m].includes(n));
/* Mapas de distancia por los pasadizos */
const LEJOS=(()=>{const D={};for(const a in TABLEROS){const o=D[a]={[a]:0},q=[a];while(q.length){const m=q.shift();for(const c of TABLEROS[m].casillas)if(c.t==='portal'){const b=c.a.split(':')[0];if(TABLEROS[b]&&o[b]===undefined){o[b]=o[m]+1;q.push(b)}}}}return D})();
/* Tierras que se abren después del final de la historia: mientras tanto sus pasos en las Ruinas se ven sellados. Para abrirlas, dejar la lista vacía */
const CERRADAS=['jungla','ceniza'];
for(const c of TABLEROS.ruinas.casillas)if(c.t==='portal'&&CERRADAS.includes(c.a.split(':')[0])){c.t='sellado';c.a=c.a.split(':')[0]}
/* ---- 50 misiones por personaje. k: tipo · m: mapa · a: a quién · n: cuántas · p: fichas que paga ---- */
const OBJ=['una carta sellada','un paquete atado con cuerda','una llave oxidada','un medallón roto','un frasco de medicina','un mapa manchado','una bolsa de semillas','un libro prohibido','una daga ceremonial','un anillo de compromiso','una lista de deudas','un farol encantado','una receta secreta','un reloj parado','una estatuilla de piedra','un pergamino en blanco','una pluma negra','un saco de harina','un cuerno de guerra','una botella con humo','un retrato antiguo','una moneda maldita','un hueso tallado','una invitación'];
const COSAS={reino:['espigas doradas','herraduras perdidas','flores de manzano'],bosque:['setas azules','bellotas antiguas','plumas de búho'],nieve:['cristales de hielo','bayas de invierno','mechones de lobo'],canon:['puntas de flecha','espinas de cactus','huesos fósiles'],oasis:['dátiles maduros','conchas del oasis','hilos de seda'],pantano:['hierbas de bruja','ancas de rana','juncos negros'],inframundo:['cenizas vivas','monedas de difunto','brasas moradas'],cavernas:['fragmentos de cristal','hongos brillantes','pepitas de hierro'],piramide:['escarabajos de jade','vendas antiguas','tablillas rotas'],archipielago:['perlas','caracolas','trozos de vela'],fantasma:['velas apagadas','cartas sin dueño','campanillas rotas'],ruinas:['tablillas de la Vigilia','fragmentos de sello','flores de piedra'],jungla:['raíces azules','plumas de quetzal','semillas gigantes'],ceniza:['escamas de obsidiana','campanas quemadas','piedras de azufre']};
/* Dónde está cada objeto: tablero-cosecha.js */
const reune=q=>`Reúne ${q.n} ${q.o}. Están en lugares fijos ${deM(q.m)}: pasa por su casilla para ${/^(cristales|mechones|huesos|dátiles|hilos|juncos|fragmentos|hongos|escarabajos|trozos)/.test(q.o)?'recogerlos':'recogerlas'}.`;
/* El Núcleo está sellado: ningún pasadizo llega hasta ahí y nadie da misiones allá. NUEVAS: tierras que se abren al final; solo sus propios personajes mandan ahí, y así las misiones de los demás no cambian */
const NUEVAS=['jungla','ceniza'];
const MAPAS_VIAJE=Object.keys(TABLEROS).filter(m=>LEJOS.reino[m]!==undefined&&!NUEVAS.includes(m)),MAPAS_VIEJOS=MAPAS_VIAJE.filter(m=>m!=='ruinas');
const DE_PELEAR=['fijo','gana','elite','niebla'];
/* viejo: la lista de antes de los personajes de las Ruinas, para las misiones que ya estaban aceptadas */
const hazMisiones=(mapas,viejo)=>{const R={},deAqui=k=>mapas.includes(NPCS[k].m),ids=Object.keys(NPCS).filter(k=>viejo?NPCS[k].m!=='ruinas'&&!NUEVAS.includes(NPCS[k].m):deAqui(k));
 for(const k of ids){const N=NPCS[k],D=LEJOS[N.m],s=[...k].reduce((h,x)=>(h*31+x.charCodeAt(0))>>>0,7),cerca=mapas.slice().sort((a,b)=>D[a]-D[b]||a.localeCompare(b)),o=[];
  ids.filter(x=>x!==k&&x!=='galek').sort((a,b)=>D[NPCS[a].m]-D[NPCS[b].m]).slice(0,14).forEach((a,i)=>{const X=NPCS[a],c=OBJ[(s+i*5)%OBJ.length];o.push({k:'entrega',a,m:X.m,n:1,o:c,p:20+15*D[X.m],t:`Encargo para ${X.n}`,d:`Lleva ${c} ${alN(X.n)}, ${X.of}, en ${enM(X.m)}.`})});
  for(let i=0;i<8;i++){const m=cerca[i%5],c=COSAS[m][(s+i%5+Math.floor(i/5))%3],n=3+(s+i)%3;o.push({k:'recolecta',m,n,o:c,p:4*n+10*D[m]+4,t:`Busca ${c}`,d:reune({m,n,o:c})})}
  cerca.flatMap(m=>(viejo&&m==='ruinas'?[]:FIJOS[m]).map(a=>[m,a])).slice(0,6).forEach(([m,a])=>o.push({k:'fijo',a,m,n:1,p:25+12*D[m],t:`Reta a ${duelista(a).n}`,d:`Vence a ${duelista(a).n}, duelista ${deM(m)}.`}));
  for(let i=0;i<5;i++){const m=cerca[i],n=2+(s+i)%3;o.push({k:'gana',m,n,p:12*n+10*D[m],t:`Paz en ${enM(m)}`,d:`Gana ${n} duelos en ${enM(m)}.`})}
  for(let i=0;i<4;i++){const m=cerca[i],n=1+i%2;o.push({k:'elite',m,n,p:28*n+10*D[m],t:'Rivales de élite',d:`Vence a ${n} ${n>1?'rivales':'rival'} de élite en ${enM(m)}.`})}
  for(let i=0;i<4;i++){const m=cerca[i],n=1+(s+i)%3;o.push({k:'niebla',m,n,p:16*n+10*D[m],t:'Sombras en la niebla',d:`Vence a ${n} ${n>1?'rivales ocultos':'rival oculto'} en la niebla ${deM(m)}.`})}
  for(let i=0;i<3;i++){const m=cerca[i],n=2+(s+i)%2;o.push({k:'cofre',m,n,p:11*n+10*D[m],t:'Tesoros olvidados',d:`Abre ${n} cofres en ${enM(m)}.`})}
  for(let i=0;i<3;i++){const m=cerca[i],n=2+(s+i)%2;o.push({k:'evento',m,n,p:11*n+10*D[m],t:'Ojos abiertos',d:`Resuelve ${n} eventos en ${enM(m)}.`})}
  for(const m of cerca.slice(1,3))o.push({k:'refugio',m,n:1,p:10+15*D[m],t:'Fuego encendido',d:`Descansa en un refugio ${deM(m)}.`});
  o.push({k:'mercader',m:cerca[1],n:1,p:10+15*D[cerca[1]],t:'Precios de otra tierra',d:`Visita al Mercader ${deM(cerca[1])}.`});
  /* f: las de pelear pagan oro (de 30 a 55) y las de explorar, plata */
  R[k]=o.map(x=>{const oro=!viejo&&DE_PELEAR.includes(x.k);return {...x,f:oro?'oro':'plata',p:oro?30+Math.round((x.p-16)/12)*5:Math.round(x.p/5)*5}})}return R},MISIONES={...hazMisiones([...MAPAS_VIAJE,...NUEVAS]),...hazMisiones(MAPAS_VIAJE)};
/* Retrato provisional */
const retrato=x=>{if(x.img)return '../imagenes/npc/'+x.img;const c=x.c,G={casco:`<path d="M27 46C25 22 75 22 73 46L70 52H30Z" fill="#aab4c0" stroke="#2a2f38" stroke-width="3"/><path d="M50 26V58" stroke="#2a2f38" stroke-width="5"/><path d="M50 26C52 10 72 10 78 22C68 20 60 22 50 30Z" fill="${c}"/>`,capucha:`<path d="M20 74C14 18 86 18 80 74L68 68C74 34 26 34 32 68Z" fill="${c}" stroke="#1d1a22" stroke-width="3"/>`,barba:`<path d="M30 54C30 88 70 88 70 54C62 64 38 64 30 54Z" fill="#8c6a48" stroke="#3a2818" stroke-width="2.500"/><path d="M29 44C28 24 72 24 71 44C62 36 38 36 29 44Z" fill="#8c6a48"/>`,turbante:`<path d="M26 44C16 20 84 20 74 44C60 36 40 36 26 44Z" fill="${c}" stroke="#2a1c12" stroke-width="3"/><path d="M30 38C44 26 62 28 72 38" fill="none" stroke="#fff6" stroke-width="4"/><circle cx="50" cy="32" r="5" fill="#ffd772"/>`}[x.g];
 return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#17222f"/><circle cx="50" cy="44" r="46" fill="${c}" opacity=".28"/><path d="M12 100C14 74 34 72 50 74C66 72 86 74 88 100Z" fill="${c}" stroke="#14100c" stroke-width="3"/><ellipse cx="50" cy="52" rx="20" ry="23" fill="#d9a57c" stroke="#4a2f1e" stroke-width="2.500"/><path d="M41 51H44M56 51H59" stroke="#22150c" stroke-width="5" stroke-linecap="round"/><path d="M44 63Q50 66 56 63" fill="none" stroke="#6a3b26" stroke-width="2.500"/>${G}</svg>`)};
