/* Sobres: 5 cartas distintas por sobre, todas con la misma probabilidad; la rareza se sortea aparte.
   Una carta NUNCA cambia de sobre. Las nuevas entran donde haya menos y donde falte su arquetipo (herramientas/repartir-sobres.js). */
const SOBRES=[
{id:'arcana',n:'Explosión Arcana',portada:'Arcana',pos:'50% 0%',c:'#4aa8ff',f:'#0a1d44',h:'La magia se desborda y nadie sabe qué va a salir de ella.',cartas:['Arcana','Karonte','Roruk','Erenmus','Kobaltion','Gamasil','Ignadón','Petrauro','Arkael','Hirkanor','Ventharis','Ursakar','Akagetsu','Calabrixa','Falcedrax','Verdanix','Magmaryx','Azurfang','Valkirius','Egidion','Dravoltar','Nocthyra','Cáliz de la Vida','Espíritu Yamikai','Orbe de Viridia','Pacto de Sangre y Muerte','Rey Galandur','Vesperak','Aquilor','Marekai','Zarcelion','Orbe del Vendaval']},
{id:'oscuridad',n:'Tormenta de la Oscuridad',portada:'Noctharion',pos:'50% 0%',c:'#b06bff',f:'#1d0b38',h:'Cuando cae la noche, cada bando muestra lo que escondía.',cartas:['Kogarashi','Azekiel','Celotus','Morvenox','Vanargand','Cinerath','Tectodón','Sylvaron','Noctharion','Ossarkan','Magmarius','Selendur','Grifaldor','Vaelorn','Ferrumgar','Zafragor','Drakzar','Heliondra','Chronaris','Ignisar','Aetherion','Esmeryn','Oráculo del Destino','Vórtice Profundo','Lamento Encadenado','Apocalipsis Solar','Kaprion','Aurokron','Robotus','Ofidrax','Quelodron']},
{id:'caos',n:'Poder del Caos',portada:'Dracodarkness',pos:'50% 40%',c:'#ff7a35',f:'#3a0d06',h:'Fuerzas que nunca debieron juntarse, en un mismo sobre.',cartas:['Barakus','Drakocias','Nautilus','Mekatronidas','Fulgoroth','Zahrakan','Akravex','Ascuara','Grand Pretorius','Astraeon','Dracodarkness','Musgarok','Zarzavor','Mortagar','Fuerza Nebular','Voltaryon','Hemorrath','Solferis','Astramor','Zodiarys','Hidrolanza','Vulkathar','Necromantis','Megatormenta','Mega Descarga','Llamado del Averno','Pladyades','Doryan','Carnathor','Faelkor','Leviatrón']},
{id:'ancestral',n:'Despertar Ancestral',portada:'Radagorn',pos:'62% 30%',c:'#6fd15a',f:'#0d2a12',h:'Lo que dormía bajo la tierra acaba de abrir los ojos.',cartas:['Volcanus','Yagumaki el Castigo','Nagunko','Oceanus','Radagorn','Rapaxia','Tsunagor','Xenodactyl','Cernaris','Obsidrax','Aldebrand','Castor el Nórdico','Hrimgar','Monolithor','Sanguira','Magnastorm','Squegox','Frostward','Malakrath','Umbrakar','Lumenario','Grimnox','Bola de Fuego','Aliento de la Destrucción','Ritual de las Mil Almas','Meltus','Dark Castus','Bastior','Voltusk','Tauroskar','Nevaskar','Lluvia de Gracia']}];
const {PRECIO_SOBRE,RANGOS}=ECONOMIA;
/* Cartas que no salen en sobres. MERCADER: aparecen al azar con las demás. EVENTO: aún sin evento. PRONTO: cartas nuevas que esperan lugar en un sobre. COFRES: por jefe, `deidades` (1 % por victoria) y `cartas` (sus exclusivas, cada una con su % por victoria: 1 muy buena, 3 buena, 4 promedio, 5 sencilla); como mucho una por cofre. Luego se sortea la rareza con RAREZA_JEFE */
/* Porcentaje de cada carta en su sobre, según su fuerza (herramientas/probabilidades.py). Cada sobre suma 100. El Mercader usa los mismos números como referencia */
const PORCENTAJES={2:['Rey Galandur','Calabrixa','Pacto de Sangre y Muerte','Erenmus','Roruk','Ventharis','Hirkanor','Espíritu Yamikai','Kaprion','Magmarius','Vaelorn','Vanargand','Kogarashi','Aurokron','Robotus','Apocalipsis Solar','Pladyades','Doryan','Musgarok','Llamado del Averno','Mega Descarga','Mortagar','Carnathor','Mekatronidas','Meltus','Dark Castus','Hrimgar','Xenodactyl','Yagumaki el Castigo','Bastior','Voltusk','Anubis','Cáliz de la Vida','Egidion','Vesperak','Grifaldor','Vórtice Profundo','Dracodarkness','Faelkor','Nagunko','Castor el Nórdico','Rapaxia','Bola de Fuego','Aldebrand','Orbe del Vendaval'],3:['Arkael','Aquilor','Dravoltar','Verdanix','Orbe de Viridia','Karonte','Magmaryx','Oráculo del Destino','Ofidrax','Heliondra','Celotus','Esmeryn','Ignisar','Chronaris','Lamento Encadenado','Solferis','Akravex','Megatormenta','Necromantis','Hidrolanza','Astramor','Zodiarys','Vulkathar','Ritual de las Mil Almas','Oceanus','Volcanus','Magnastorm','Valkirius','Akagetsu','Drakzar','Grand Pretorius','Lumenario','Frostward','Aliento de la Destrucción','Quelodron','Leviatrón','Tauroskar','Lluvia de Gracia'],4:['Arcana','Marekai','Petrauro','Falcedrax','Kobaltion','Selendur','Ossarkan','Aetherion','Azekiel','Tectodón','Zafragor','Voltaryon','Barakus','Fuerza Nebular','Zahrakan','Hemorrath','Ascuara','Grimnox','Umbrakar','Squegox','Cernaris','Nocthyra','Monolithor','Malakrath','Zarcelion','Nevaskar'],5:['Ignadón','Azurfang','Ursakar','Noctharion','Ferrumgar','Cinerath','Sylvaron','Nautilus','Drakocias','Fulgoroth','Zarzavor','Tsunagor','Obsidrax','Sanguira'],6:['Gamasil','Morvenox','Astraeon','Radagorn']},PESO=Object.fromEntries(Object.entries(PORCENTAJES).flatMap(([p,l])=>l.map(n=>[n,+p])));
const SOLO_MERCADER=['Anubis'],SOLO_EVENTO=['Seth'],PRONTO=[],COFRES={
'Sekhem-Ra':{deidades:['Ra','Inmortal Osiris'],cartas:[['Runakhar',3],['Pyraxes',3],['Altharion',3],['Atenkar',3]]},
'Drogmar':{cartas:[['Coralion',3],['Espinarok',1],['Eldoran',4],['Corsarion',1],['Quebramar',5],['Calavera Maldita',4]]},
'Kharuk':{cartas:[['Terragor',1],['Serkator',3],['Brasgorn',4],['Gorvath',5],['Garrakesh',1],['Danza del Dragón',3]]},
'Haldrak':{cartas:[['Krionthar',1],['Jotunvar',3],['Bjornak',4],['Glacivorn',1],['Brazo de Hierro',3],['Lanza del Ocaso',4]]},
'Amethra':{cartas:[['Skarvyn',1],['Magnethar',3],['Zarkhul',3],['Raigorn',5],['Kristalyon',3],['Irrupción Cristalina',1]]},
'Alaric':{cartas:[['Kolossar',1],['Leondar',1],['Vorhalt',4],['Grizzak',5],['Regalux',3],['Decreto de Guerra',4]]},
'Mordrel':{cartas:[['Mogrulth',1],['Pestalgor',3],['Skolgarth',4],['Basilyth',3],['Brindis Ponzoñoso',1],['Plaga Subterránea',4]]},
'Vezmor':{cartas:[['Fenrath',1],['Thanakar',3],['Karvoth',3],['Gravemor',4],['Requiax',1],['Esfera del Vacío',3]]},
'El Heraldo':{cartas:[['Osgorath',1],['Azgareth',3],['Cindralok',3],['Ferrokhar',4],['Sangralyr',1],['Contragolpe Ígneo',3]]},
'Eskarron':{cartas:[['Yvandor',1],['Cervandor',1],['Velisath',3],['Krokthul',4],['Nemoralis',4],['Zarpazo Salvaje',3]]},
'Solmeth':{cartas:[['Zephyrak',1],['Kaelion',3],['Kazrel',3],['Nahirion',4],['Desideris',3],['Cartomancia Astral',1]]},
'Longwei':{cartas:[['Aeronyx',1],['Dados de Jade',1],['Drosarion',3],['Jaderon',3],['Gorumbak',4],['Rakauro',4]]},
'El Gran Predicador':{cartas:[['Carmesius',1],['Behemor',1],['Calderyx',3],['Halkyron',3],['Cepo Infernal',3],['Corvenath',4]]}},/* Exclusivas del Mercader: % en cada renovación. Suman 48: como máximo una por surtido */
FERIA={'Krisorax':1,'Nacarion':1,'Thordrim':1,'Skaldryx':1,'Filo Quebrantacielos':1,'Nemeroth':3,'Kaldrion':3,'Belikorn':3,'Espiral Esmeralda':3,'Thalgorak':4,'Araknyss':4,'Vendavia':4,'Loto Fulminante':4,'Lithorok':5,'Pavorak':5,'Red de Plasma':5},P_DEIDAD=1,RAREZA_JEFE=[70,20,8,2],/* % de una exclusiva; las Deidades cuentan como 1 */
suerteDe=n=>{if(FERIA[n])return FERIA[n];for(const j in COFRES){if(COFRES[j].deidades?.includes(n))return 1;const x=COFRES[j].cartas.find(x=>x[0]===n);if(x)return x[1]}return 0},
exclusivaDe=n=>Object.keys(COFRES).find(j=>COFRES[j].deidades?.includes(n)||COFRES[j].cartas.some(x=>x[0]===n));
/* Cartas de los jefes de las tierras cerradas: no se ven en la Colección ni las usan los rivales */
const guardada=n=>{const j=exclusivaDe(n);return !!j&&typeof CERRADAS!=='undefined'&&CERRADAS.some(m=>JEFES[m]===j)};
/* Datos para las reglas de economia.js. La bóveda del servidor los toma de aquí (herramientas/armar-servidor.js) */
const DATOS_EC={peso:PESO,cofres:COFRES,feria:FERIA,soloMercader:SOLO_MERCADER,deidad:P_DEIDAD,rarezaJefe:RAREZA_JEFE,venta:CARTAS.map(c=>c.nombre).filter(n=>SOBRES.some(s=>s.cartas.includes(n))||SOLO_MERCADER.includes(n))},EC=ECONOMIA.Economia(DATOS_EC);
const sobreDe=n=>SOBRES.find(s=>s.cartas.includes(n)),origen=n=>sobreDe(n)?'Sobre '+sobreDe(n).n:SOLO_MERCADER.includes(n)||FERIA[n]?'Solo con el Mercader':SOLO_EVENTO.includes(n)?'En un evento especial':PRONTO.includes(n)?'Próximamente':('En el cofre de '+exclusivaDe(n)).replace('de El ','del ');
/* Para qué sirve cada carta, en una línea */
const RESUMEN={
'Quelodron':'Tortuga acorazada: aguanta más cuantos más enemigos haya y responde con púas.',
'Tauroskar':'Minotauro de hielo: congela y crece con cada enemigo congelado.',
'Leviatrón':'Bestia marina mecánica: remata a los heridos y dispara un rayo enorme.',
'Zarcelion':'Báculo vivo: tus Hechizos curan y sus golpes encadenan.',
'Nevaskar':'Armadura del norte: protege del hielo y castiga a quien golpea.',
'Lluvia de Gracia':'Magia de curación: recupera HP y quita Maldiciones.',
'Orbe del Vendaval':'Magia de viento: quita Auras y regresa enemigos a la mano.',
'Aeronyx':'Dragón de zafiro: sus garras no se pueden esquivar ni frenar con Armadura.',
'Drosarion':'Dragón carnívoro: guarda Bulbos para curarse y devora a los enemigos débiles.',
'Gorumbak':'Gorila de hongos: envenena a quien lo golpea y protege a tus demás monstruos.',
'Rakauro':'Guerrero de la selva: crece con cada golpe y barre a todos los enemigos.',
'Jaderon':'Armadura de jade: cura a su portador en cada turno y detiene Maldiciones.',
'Dados de Jade':'Magia de azar: daño, curación o premios según lo que salga en los dados.',
'Carmesius':'Señor de la sangre: revive monstruos de los dos cementerios.',
'Calderyx':'Serpiente de magma: vive de la Quemadura y explota al caer.',
'Halkyron':'Halcón de guerra: lanza misiles y acompaña los ataques de los tuyos.',
'Corvenath':'Verdugo de la cripta: regresa de la tumba y remata a los heridos.',
'Behemor':'Espada infernal: quema, golpea a varios y se alimenta de sacrificios.',
'Cepo Infernal':'Trampa de hierro: daña, encadena o espera al primero que ataque.',
'Nemeroth':'León de sombras: debilita al rival, lanza orbes oscuros y crece con cada presa.',
'Thalgorak':'Gólem de agua que golpea a todos y arranca las Reliquias del rival.',
'Kaldrion':'Caballero a vapor: acumula Presión, protege a los tuyos y la suelta de golpe.',
'Lithorok':'Gólem de chatarra: se fortalece con las Reliquias de los cementerios y se come las rivales.',
'Krisorax':'Dinosaurio con púas de acero: hiere a quien lo ataca y nunca pierde mucho HP de un golpe.',
'Nacarion':'Serpiente marina: devuelve las Maldiciones, confunde al más fuerte y arrasa con su joya.',
'Araknyss':'Araña venenosa: atrapa a los envenenados antes de que ataquen y los devora.',
'Thordrim':'Enano del trueno: golpea con dos martillos y elige una runa cada turno.',
'Skaldryx':'Arco de dragón: quema, congela y dispara flechas a varios enemigos.',
'Vendavia':'Botas del viento: esquivan, ignoran la Provocación y golpean al jugador rival.',
'Belikorn':'Yelmo de guerra: más fuerza, y un ataque extra cuando estás en desventaja.',
'Pavorak':'Escudo con púas: mucho HP y castigo para quien golpee a su portador.',
'Loto Fulminante':'Rayo de la naturaleza: daña a los enemigos o cura a los tuyos.',
'Espiral Esmeralda':'Magia de vida: recupera monstruos, te da cartas y revive a los caídos.',
'Red de Plasma':'Descargas que golpean a todos y dejan encadenados a los enemigos.',
'Filo Quebrantacielos':'Espada de cristal: rompe defensas, destruye a un enemigo o arrasa el campo.',
'Irrupción Cristalina':'Abre un portal: trae monstruos de tu mazo, tu mano o tu cementerio sin pagar mana.',
'Cartomancia Astral':'Te llena la mano: roba, elige del mazo y recupera Hechizos.',
'Brindis Ponzoñoso':'Reparte Veneno a todos y lo convierte en daño.',
'Zarpazo Salvaje':'Aplica Sangrado y castiga a los enemigos que sangran.',
'Esfera del Vacío':'Calla, quita Auras y destruye enemigos. Más fuerte con cementerios llenos.',
'Danza del Dragón':'Fuego para todo el campo rival, aún mejor si tienes un Dragón.',
'Contragolpe Ígneo':'Quema a los enemigos y les devuelve sus propios golpes.',
'Brazo de Hierro':'Da ATK y HP a un monstruo, o golpea y encadena con él.',
'Lanza del Ocaso':'Daño directo; vuelve a tu mano si destruye con su Secreta.',
'Plaga Subterránea':'Gusanos que rompen Reliquias y envenenan.',
'Decreto de Guerra':'Furia y defensa para todos tus monstruos.',
'Calavera Maldita':'Le quita al rival cartas, mana y Reliquias.',
'Glacivorn':'Hacha de hielo: congela, salpica astillas y premia destruir enemigos congelados.',
'Garrakesh':'Espíritu cazador: golpea otra vez, aplica Sangrado e impide que se curen.',
'Requiax':'Revólver espectral: guarda Balas y las dispara cuando tú quieras.',
'Corsarion':'Sable pirata: roba Auras y Reliquias, y da cartas y mana al destruir.',
'Sangralyr':'Arpa maldita: daña a todos los enemigos cada turno y te cura.',
'Kristalyon':'Cristal de rayo: cada golpe crítico hace más fácil el siguiente.',
'Desideris':'Amuleto de los deseos: da Evasión, cartas y un deseo cada turno.',
'Basilyth':'Bastón de serpiente: pega más fuerte mientras más Veneno tenga el enemigo.',
'Regalux':'Maza del rey: castiga a la Oscuridad y da ATK a tus demás monstruos.',
'Atenkar':'Hoja del sol: gana ATK cada turno y quema a los enemigos.',
'Nemoralis':'Anillo del bosque: cura al portador y le da Espinas.',
'Quebramar':'Maza pesada: ignora Armadura, agota enemigos y recupera Reliquias.',
'Cindralok':'Segador de fuego: enciende a los enemigos y remata a los que arden.',
'Krokthul':'Guerrero reptil: se cura cada turno y no suelta a su presa.',
'Ferrokhar':'Máquina de guerra: crece con cada golpe y vuelve una vez del cementerio.',
'Cervandor':'Espíritu del bosque: revive monstruos y salva a los de Natura.',
'Zarkhul':'Demonio de tormenta: roba mana y lo convierte en daño.',
'Gravemor':'Muro de huesos: llama los ataques, hiere a quien lo golpea y protege a tus No Muertos.',
'Jotunvar':'Gigante de hielo: congela y golpea más fuerte a los congelados.',
'Karvoth':'Segador de rayos: castiga a los enemigos con Maldiciones.',
'Grizzak':'Capitán goblin barato: roba cartas y genera mana al atacar.',
'Terragor':'Martillo de la montaña: sacude a todo el campo rival y no se deja controlar.',
'Leondar':'Rey guerrero: cubre a tus monstruos con Escudo Sagrado y carga junto a un aliado.',
'Eldoran':'Sabio de la tormenta: cada Hechizo tuyo lanza un rayo y el primero te da una carta.',
'Kaelion':'Mago del viento: devuelve enemigos a la mano y lanza espadas al azar.',
'Nahirion':'Espíritu del agua: cura a tus monstruos y limpia sus Maldiciones.',
'Raigorn':'León eléctrico barato: vive de los golpes críticos.',
'Altharion':'Halcón de luz: se limpia solo y puede dañar directo al jugador rival.',
'Zephyrak':'Señor del huracán: devuelve enemigos a la mano y crece con cada uno.',
'Velisath':'Reina araña: envenena a todo lo que el rival invoca y lo atrapa.',
'Skolgarth':'Ciempiés acorazado: resiste golpes, se cura y embosca al más envenenado.',
'Serkator':'Guerrero escorpión: agota, envenena y encadena a su presa.',
'Coralion':'Guardián marino: llama los ataques y devuelve cada golpe.',
'Gorvath':'Bruto del cañón: debilita a un enemigo y se enfurece con cada golpe que recibe.',
'Espinarok':'Cazador del río: ataca al más débil y no se detiene mientras siga destruyendo.',
'Krionthar':'Coloso de hielo: congela a todo el campo rival.',
'Runakhar':'Guardián de piedra que resiste los Hechizos y castiga a quien los lanza.',
'Magnethar':'Gólem magnético: destruye Reliquias, atrae al más fuerte y hace chocar a los enemigos.',
'Kolossar':'Gigante de acero: golpea dos veces y destruye a quien tenga menos HP que él.',
'Pestalgor':'Bestia putrefacta que esparce Veneno cada vez que la hieren.',
'Skarvyn':'Dragón de tormenta: encadena enemigos y vive de los golpes críticos.',
'Vorhalt':'Capitán de la guardia: enfurece a tus monstruos y quiebra al enemigo.',
'Fenrath':'Lobo espectral: más fuerte con cada caído, y ninguna defensa lo detiene.',
'Osgorath':'Demonio de magma: quema a todos y crece con cada enemigo en llamas.',
'Pyraxes':'Dragón solar: gana fuerza cada turno y su aliento alcanza a 3 enemigos.',
'Brasgorn':'Guerrero de lava: entra con Furia y da mana cuando destruye.',
'Azgareth':'Paladín caído: inmune a las Maldiciones, quita todas las Auras de un enemigo.',
'Thanakar':'Caballero de los muertos: levanta Esqueletos y los lanza al ataque.',
'Mogrulth':'Tirano del pantano: envenena a todos y destruye a los más envenenados.',
'Yvandor':'Druida: trae monstruos de Natura de tu mazo y da mana con ellos en el campo.',
'Bjornak':'Guerrero en trance: pierde HP a cambio de golpes más fuertes.',
'Kazrel':'Asesino del viento: esquiva, contraataca y golpea varias veces.',
'Ofidrax':'Serpiente venenosa: al llegar envenena a todos los enemigos.',
'Robotus':'Autómata de guerra: al llegar trae una Reliquia de tu mazo a tu mano.',
'Aurokron':'Dragón oscuro: su ataque también quema a los demás enemigos.',
'Bastior':'Paladín protector: al llegar cubre a un aliado con un Escudo Sagrado.',
'Vesperak':'Murciélago hambriento: cada golpe suyo te devuelve HP.',
'Carnathor':'Dinosaurio feroz: hace sangrar a sus presas y las muerde más fuerte.',
'Marekai':'Tritón barato: cuando cae, robas una carta.',
'Aquilor':'Águila guerrera: al llegar busca una buena carta entre las 3 primeras de tu mazo.',
'Voltusk':'Bestia de rayo: cada ataque que recibe te da mana.',
'Faelkor':'Arquero del bosque: sus golpes debilitan al enemigo y todos le hacen más daño.',
'Dark Castus':'Maestro oscuro: reparte la mitad de su ATK a tus monstruos de Oscuridad y Magos.',
'Kaprion':'Protector de la manada: cura a tus monstruos y cada curación golpea a un enemigo.',
'Meltus':'Jinete que deja un ejército al caer: trae monstruos de tu cementerio y crece con cada muerto.',
'Doryan':'Titiritero que posee a quien ataca, se esconde en Sigilo y hace que los enemigos se golpeen entre ellos.',
'Rey Galandur':'Tanque que se crece cuando está en desventaja: duplica su HP, gana Furia y golpea a todos.',
'Pladyades':'Se cura al atacar y premia mantenerlo con la vida completa: mana, defensa y siete estrellas.',
'Kogarashi':'Encadena enemigos y castiga con más daño a los que no pueden actuar.',
'Volcanus':'Guardián que atrae los ataques, quema a quien lo golpea y crece con la Quemadura.',
'Arcana':'Maga de golpes críticos que recupera Hechizos y Reliquias del cementerio.',
'Barakus':'Rompe defensas: castiga a los Guardianes y reparte el daño entre los demás.',
'Yagumaki el Castigo':'Apoyo que limpia Maldiciones, da mana al caer y puede entrar gratis.',
'Azekiel':'Revive aliados una y otra vez y busca otros Paladines o monstruos de Luz.',
'Karonte':'Levanta un ejército de Esqueletos y se fortalece con cada muerte.',
'Roruk':'Cura al jugador y a sus aliados; ideal para resistir con monstruos de Natura.',
'Nagunko':'Envenena con cada golpe y convierte el Veneno en mana.',
'Erenmus':'Golpea dos veces por ataque y puede dañar también al jugador rival.',
'Drakocias':'Congela a todo el campo rival y destruye a los congelados.',
'Kobaltion':'Genera mana, roba cartas y salva a tus Dragones y monstruos de Rayo.',
'Oceanus':'Devuelve cartas rivales a la mano y crece con el Agua de los cementerios.',
'Gamasil':'Encadena invocaciones gratis de Agua y potencia a tu campo.',
'Celotus':'Recicla monstruos de Agua: siempre trae a otro de vuelta.',
'Nautilus':'Encadena al más fuerte y la marea se lo lleva.',
'Radagorn':'Mientras más monstruos tenga el rival, más fuerte pega y más veces ataca.',
'Mekatronidas':'Reparte impactos y ataca más veces por cada Reliquia equipada.',
'Rapaxia':'Remata a los heridos, ignora la Provocación y roba Reliquias.',
'Fulgoroth':'Controla con Confusión y Agotamiento cada vez que usas Hechizos.',
'Zahrakan':'Esquiva golpes, devuelve daño y concede deseos a tu equipo.',
'Morvenox':'Envenena a todo el campo y hace estallar los Venenos acumulados.',
'Tsunagor':'Coloso caro que limpia el campo al llegar y ataca varias veces.',
'Akravex':'Acumula Veneno muy rápido y remata a los envenenados.',
'Ignadón':'Quema a todo el campo y gana ATK por cada enemigo en llamas.',
'Ascuara':'Vuelve más fuerte la Quemadura y la convierte en daño al jugador rival.',
'Petrauro':'Provoca, reparte Armadura y salva a un aliado de ser destruido.',
'Arkael':'Daña a todos al llegar, limpia Maldiciones y revive al destruir enemigos.',
'Xenodactyl':'Da mana al llegar, debilita al rival y ataca de nuevo a cambio de HP.',
'Vanargand':'Empieza lento y crece cada turno; destroza a los enemigos congelados.',
'Cernaris':'Une a la manada: da Espinas y hace que tus aliados ataquen juntos.',
'Cinerath':'Centro de un mazo de Hechizos: los abarata, los potencia y los reutiliza.',
'Grand Pretorius':'Tanque que rompe defensas y también daña al jugador rival.',
'Tectodón':'Sacude todo el campo, encadena enemigos y castiga más a los encadenados.',
'Obsidrax':'Agota al rival, encarece sus cartas y aplasta al más resistente.',
'Aldebrand':'Paladín que crece con sus compañeros de Luz y vuelve una vez de la muerte.',
'Hirkanor':'Equipa Reliquias gratis, crece con ellas y destruye las del rival.',
'Sylvaron':'Curación masiva, mana extra y regreso de monstruos de Natura.',
'Ventharis':'Dispara sin recibir respuesta y castiga cada invocación rival.',
'Astraeon':'Acumula Estrellas para robar, ganar mana o arrasar con una Supernova.',
'Noctharion':'Se cura al atacar, hace sangrar y golpea directo al jugador rival.',
'Ossarkan':'Daña según los cementerios y revive monstruos del rival a tu favor.',
'Dracodarkness':'Dragón que entra gratis con sacrificios y crece con los cementerios.',
'Castor el Nórdico':'Más fuerte mientras más lleno esté el campo; da Furia a tu equipo.',
'Hrimgar':'Congela al golpear y también al caer, y puede volver del cementerio.',
'Magmarius':'Entra gratis cuando cae un aliado y multiplica la Quemadura.',
'Musgarok':'Defensor que provoca y da Armadura a todo tu campo cada turno.',
'Selendur':'Apoyo constante: genera mana, cura y agota a los enemigos.',
'Zarzavor':'Envenena cada turno y se cura con el daño del Veneno.',
'Grifaldor':'Da Evasión a tus monstruos de Aire y crece con cada golpe esquivado.',
'Ursakar':'Defensor que ejerce control con congelaciones y daña al romper el hielo.',
'Monolithor':'Muro que acumula Cargas al ser atacado y las suelta contra todos.',
'Akagetsu':'Asesino de golpes críticos que arriesga su HP para atacar más.',
'Vaelorn':'Marca a un enemigo para que todo tu equipo le haga más daño.',
'Ferrumgar':'Protege y potencia a todos tus monstruos que llevan Reliquias.',
'Mortagar':'Guerrero No Muerto que quema e invoca Esqueletos al destruir enemigos.',
'Sanguira':'Hace sangrar a todos, da Vampirismo y toma el control de un enemigo.',
'Calabrixa':'Llena tu campo de Calabazas que envenenan o explotan.',
'Falcedrax':'Lluvia de cortes, Sangrado y más ATK con cada monstruo caído.',
'Anubis':'Genera mana con cada invocación y cambia cartas caras por más cartas.',
'Inmortal Osiris':'No puede morir una vez por turno y revive a un aliado cada turno.',
'Ra':'Quema todo el campo y golpea al doble en el turno en que llega.',
'Seth':'Siembra Confusión y pone a los enemigos a pelear entre ellos.',
'Magnastorm':'Más ATK mientras más enemigos haya; con Fuego ataca a todos.',
'Squegox':'Encadena al golpear, da mana al destruir y puede salvar al portador.',
'Frostward':'Reduce el daño y congela a quien ataque al portador.',
'Fuerza Nebular':'Golpes críticos que dan mana y dañan directo al jugador rival.',
'Zafragor':'Junta Cristales para ganar ATK, quitar Auras y congelar.',
'Malakrath':'Mucho ATK a cambio de HP; pudre al enemigo y se alimenta al destruir.',
'Verdanix':'Cura a tu equipo al atacar y convierte la curación en mana.',
'Magmaryx':'Quema al golpear y daña más a los enemigos en llamas.',
'Voltaryon':'Críticos que rebotan en otros enemigos y te hacen robar cartas.',
'Umbrakar':'Roba mana, silencia y hace que el rival descarte cartas.',
'Hemorrath':'Hace sangrar, te cura al atacar y ejecuta a los malheridos.',
'Solferis':'Protege con fuego y salva al portador de ser destruido.',
'Drakzar':'Da un segundo golpe en cada ataque; mejor en manos de un Dragón.',
'Heliondra':'Dispara a distancia y pasa parte del daño al jugador rival.',
'Azurfang':'Roba, da mana, disipa Auras y regresa enemigos a la mano.',
'Chronaris':'Mana cada turno y Hechizos que regresan del cementerio.',
'Lumenario':'Cura a todos cada turno, protege con escudos y revive aliados.',
'Grimnox':'Para mazos de Hechizos: más baratos, más fuertes y con daño extra.',
'Astramor':'Defensa completa: Armadura, menos daño y Contraataque.',
'Valkirius':'Más ATK por cada enemigo y daño a todos al final del turno.',
'Egidion':'Bloquea el primer ataque de cada turno y encadena al atacante.',
'Zodiarys':'Elige cada turno entre Contraataque o Sigilo para tu portador.',
'Hidrolanza':'Crece con tus monstruos de Agua y atraviesa defensas.',
'Vulkathar':'Más fuerte mientras más herido esté; derriba a los gigantes.',
'Dravoltar':'Dispara solo cada turno y puede encadenar a quien golpea.',
'Nocthyra':'Gana ATK con un campo lleno, agota al más fuerte y roba enemigos.',
'Ignisar':'Mucho poder a cambio de tus propios HP; daña a todos cada turno.',
'Aetherion':'Acumula Gotas con Hechizos y Reliquias para mana, cartas o daño.',
'Esmeryn':'Más HP, curación y Armadura; al caer hace brotar otro monstruo.',
'Necromantis':'Versátil: roba, da mana, recupera Reliquias o revive un monstruo.',
'Cáliz de la Vida':'Limpia Maldiciones, cura a tu equipo y puede salvarte al borde de perder.',
'Megatormenta':'Destruye Reliquias, disipa Auras y le quita mana al rival.',
'Espíritu Yamikai':'Daño directo o Dragones Espectrales, según lo que necesites.',
'Orbe de Viridia':'Cura a todos, aumenta el HP o intercambia la salud con un enemigo.',
'Pacto de Sangre y Muerte':'Paga con tus HP para buscar, recuperar o invocar monstruos gratis.',
'Bola de Fuego':'Mucho daño a un enemigo o a todos, con Quemadura.',
'Aliento de la Destrucción':'Destruye al enemigo más peligroso o arrasa su campo.',
'Oráculo del Destino':'Encuentra la carta que necesitas y recicla tu cementerio.',
'Mega Descarga':'Elimina a los débiles o daña y encadena a todo el campo rival.',
'Vórtice Profundo':'Regresa monstruos y Reliquias rivales a la mano o al mazo.',
'Lamento Encadenado':'Control puro: encadena, silencia, agota y hace sangrar.',
'Llamado del Averno':'Invoca Demonios o cambia la vida de un enemigo por la tuya.',
'Apocalipsis Solar':'Limpia el campo completo cuando vas perdiendo.',
'Ritual de las Mil Almas':'Más ataques y daño según las razas que haya en tu cementerio.'};
/* ---- Dibujo del sobre ---- */
const sobreHTML=s=>`<span class="sobre" style="--c:${s.c};--f:${s.f}"><span class="papel"><img src="${arte(s.portada)}" alt="" style="object-position:${s.pos}" draggable="false"><i class="velo2"></i><em>Invoria</em><b>${s.n}</b><small>5 cartas</small><i class="brillo"></i></span></span>`;
/* Lista de lo que puede salir, con su descripción */
async function verSobre(s){const p=$('panel'),T=[['monstruo','Monstruos'],['reliquia','Reliquias'],['hechizo','Hechizos']],C=s.cartas.map(n=>CARTAS.find(c=>c.nombre===n)).sort((a,b)=>a.nombre.localeCompare(b.nombre)),t=C.filter(c=>G.cartas[c.nombre]).length;
 const r=new Promise(ok=>{p.innerHTML=`<div class="cabeza">${sobreHTML(s)}<div><h2>${s.n}</h2><p>Tienes ${t} de sus ${C.length} cartas.</p><p class="nota">Cada sobre trae 5 cartas distintas. El porcentaje de cada carta es su probabilidad de salir en cada lugar del sobre. Después se sortea su rareza: ${RANGOS.map(x=>`${x[0]} ${x[1]<1?x[1].toFixed(2):x[1]}\u00a0%`).join(' · ')}.</p></div></div><div class="lista">${T.map(([k,n])=>{const L=C.filter(c=>c.tipo===k);return `<h3>${n} (${L.length})</h3><div class="filas">${L.map(c=>{const l=G.cartas[c.nombre];return `<button class="fila" data-n="${c.nombre}"><img loading="lazy" src="${arte(c.nombre)}" alt=""><span><b>${c.nombre}</b><small>${c.elemento?`${c.elemento} · ${c.raza} · ${c.clase}`:n.slice(0,-1)} · Costo ${c.costo}</small><small class="sale">Probabilidad: ${PESO[c.nombre]}\u00a0%</small><span class="res">${RESUMEN[c.nombre]}</span></span><u${l?' class="si"':''}>${l?l.length+' de 3':'Te falta'}</u></button>`}).join('')}</div>`}).join('')}</div><div class="ops"><button class="op f">Volver</button></div><div class="detalle" hidden></div>`;$('velo').className='vitrina';$('velo').hidden=false;p.scrollTop=0;
  const D=p.querySelector('.detalle');p.querySelector('.ops .op').onclick=()=>ok();p.querySelectorAll('.fila').forEach(b=>b.onclick=()=>fichaCarta(D,b.dataset.n,()=>b.focus()));p.querySelector('.ops .op').focus({preventScroll:true})});
 await r;$('velo').hidden=true}
/* Carta grande con sus 4 efectos */
function fichaCarta(D,n,alCerrar){const c=CARTAS.find(c=>c.nombre===n);D.innerHTML=`<div class="sitio"></div><div class="ficha todo"><h2>${n}</h2><p class="res">${RESUMEN[n]}</p><ul>${c.efectos.map((x,i)=>`<li><b class="r${i}">${RANGOS[i][0]}.</b> ${resaltar(x)}</li>`).join('')}</ul><p class="nota">Una carta tiene el efecto de su rareza y los de las anteriores.</p><div class="ops"><button class="op f">Volver</button></div></div>`;D.hidden=false;cartaEn(D.querySelector('.sitio'),c,0);D.querySelector('.op').onclick=()=>{D.hidden=true;D.innerHTML='';alCerrar?.()};D.querySelector('.op').focus({preventScroll:true})}
/* ---- Abrir ---- */
function sorteaSobre(s){return EC.sobre(s.cartas,Math.random)}
/* Se paga y se guarda todo antes de animar: si se cierra el juego a la mitad, no se pierde nada */
function compraSobre(s){if(G.oro<PRECIO_SOBRE)return null;const o=sorteaSobre(s);G.oro-=PRECIO_SOBRE;G.abiertos=(G.abiertos||0)+1;for(const x of o){const l=G.cartas[x.n]||[];x.eti=!l.length?'Nueva':x.k>Math.max(...l)?'Mejor rareza':'';x.rec=guardaCarta(x.n,x.k);if(x.rec!==null)G.plata+=RANGOS[x.rec][3]}guarda();datos();return o}
/* Con cuenta: el servidor cobra, sortea y guarda; aquí solo se muestra lo que salió */
async function sobreCuenta(s){if(G.oro<PRECIO_SOBRE)return null;const antes=G.cartas,r=await BOVEDA.compra('sobre',{s:s.n});if(r.no){await BOVEDA.falla(r);return null}return r.cartas.map(x=>{const l=antes[x.n]||[];return {...x,eti:!l.length?'Nueva':x.k>Math.max(...l)?'Mejor rareza':''}})}
const paga=s=>BOVEDA.activa()?sobreCuenta(s):compraSobre(s);
async function abreSobre(s){let o=await paga(s);if(!o)return;const A=$('apertura'),quieto=()=>window.RAPIDO||matchMedia('(prefers-reduced-motion:reduce)').matches,GR=['Común','Rara','Dorada','Secreta'],son=(k,d)=>{if(!window.RAPIDO)suena(k,0,d)};A.hidden=false;
 for(;;){let saltar=false,sigue=null,i=0,visto=-1;const toca=()=>new Promise(r=>sigue=r),mov=(e,k,op)=>{if(!e)return Promise.resolve();const a=e.animate(k,{fill:'both',...op,duration:quieto()?1:op.duration,delay:quieto()?0:op.delay||0});return a.finished.catch(()=>{})},esp=ms=>pausa(quieto()?1:ms);
  o.forEach(x=>{const m=new Image();m.src=arte(x.n)});
  A.className='cerrado';A.style.setProperty('--c',s.c);A.innerHTML=`<div class="circulo"></div><div class="rayos"></div><div class="rafaga"></div><div class="escena"><div class="mesa"><div class="mitades"><div class="mitad a">${sobreHTML(s)}</div><div class="mitad b">${sobreHTML(s)}</div><i class="corte"></i></div><div class="monton">${o.map((_,j)=>`<div class="sitio" style="--j:${j}"></div>`).join('')}</div></div><div class="lado"><div class="minis">${o.map(()=>'<i></i>').join('')}</div><div class="letrero ve"><b class="r0">${s.n}</b><span class="res">Toca el sobre para abrirlo</span></div><div class="mando"><button class="op mudo" data-a="ant">Anterior</button><button class="op mudo" data-a="res">Resumen</button><button class="op f mudo" data-a="sig">Abrir</button></div></div></div><div class="grito" aria-hidden="true"></div>`;
  A.querySelectorAll('.monton .sitio').forEach(dorsoEn);const mesa=A.querySelector('.mesa'),lado=A.querySelector('.lado'),letrero=A.querySelector('.letrero'),grito=A.querySelector('.grito'),mini=[...A.querySelectorAll('.minis i')],[bA,bR,bS]=A.querySelectorAll('.mando button');bA.hidden=true;
  /* Durante una animación los toques no cuentan; Resumen sí queda anotado */
  const pide=a=>{if(a==='res')saltar=true;const f=sigue;sigue=null;f?.(a)};A.querySelectorAll('.mando button').forEach(b=>b.onclick=e=>{e.stopPropagation();pide(b.dataset.a)});A.onclick=()=>pide('sig');const listo=()=>{A.classList.remove('ocupada');if(!matchMedia('(pointer:coarse)').matches)bS.focus({preventScroll:true})};
  const chispas=(n,cs,papel)=>{if(quieto())return;const r=mesa.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;for(let q=0;q<n;q++){const c=document.createElement('i'),g=Math.random()*6.283,d=(.25+Math.random()*.75)*innerWidth*(papel?.6:.45),gi=Math.random()*900-450;c.className='chispa'+(papel?' papelito':'');c.style.cssText=`left:${cx}px;top:${cy}px;background:${cs[q%cs.length]}`;A.append(c);c.animate([{transform:'translate(0,0) scale(1.4)',opacity:1},{opacity:1,offset:.6},{transform:`translate(${Math.cos(g)*d}px,${Math.sin(g)*d*.7+70}px) rotate(${gi}deg) scale(${papel?.6:0})`,opacity:0}],{duration:800+Math.random()*900,easing:'cubic-bezier(.08,.75,.3,1)'}).finished.then(()=>c.remove())}};
  /* 1. El sobre sube y espera; al tocarlo tiembla, se rasga y deja ver las cartas */
  const [a,b]=A.querySelectorAll('.mitad'),caja=A.querySelector('.mitades'),pila=A.querySelector('.monton');pila.style.visibility='hidden';A.classList.add('ocupada');son('sobreSube');
  await mov(caja,[{transform:'translateY(80vh) rotate(-14deg) scale(.6)',opacity:0},{opacity:1,offset:.5},{transform:'none',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.9,.3,1.1)'});
  if(!window.RAPIDO&&!saltar){listo();caja.classList.add('flota');await toca();caja.classList.remove('flota')}
  A.classList.add('ocupada');lado.classList.add('fuera');
  if(!saltar){son('sobreRasga');await mov(caja,[{transform:'none'},{transform:'translate(-5px,-6px) rotate(1.6deg)'},{transform:'translate(5px,3px) rotate(-1.8deg) scale(1.02)'},{transform:'translate(-4px,0) rotate(1.5deg) scale(1.03)'},{transform:'translate(4px,0) rotate(-1.2deg) scale(1.03)'},{transform:'scale(.97)'}],{duration:420});
   A.classList.add('corta');pila.style.visibility='';chispas(44,[s.c,'#fff','#ffe08a']);chispas(34,[s.c,'#ffffffd0',s.f],true);
   mov(a,[{transform:'none',opacity:1},{transform:'translate(-26%,-24%) rotate(-16deg)',opacity:1,offset:.4},{transform:'translate(-70%,-90%) rotate(-38deg)',opacity:0}],{duration:620,easing:'ease-out'});mov(b,[{transform:'none',opacity:1},{transform:'translate(16%,26%) rotate(12deg)',opacity:1,offset:.4},{transform:'translate(50%,100%) rotate(30deg)',opacity:0}],{duration:620,easing:'ease-out'});
   await mov(pila,[{transform:'scale(.8)'},{transform:'scale(1.03) rotate(-1.5deg)',offset:.45},{transform:'none'}],{duration:760,easing:'ease-out'})}
  /* 2. Una por una; la mejor va al final. Dorada y Secreta se animan siempre */
  A.classList.remove('corta','cerrado');lado.classList.remove('fuera');bA.hidden=false;
  const colores=k=>[[s.c],['#e8f3ff','#a9c8ec'],['#ffe9a0','#f2bd3c','#fff'],['#ff5d8f','#ffd23f','#5dff9b','#4dc3ff','#c77dff']][k],raf=A.querySelector('.rafaga'),luz=k=>mov(raf,[{opacity:0,transform:'scale(.2)'},{opacity:1,transform:'scale(1)',offset:.25},{opacity:0,transform:'scale(1.7)'}],{duration:k>1?1100:650,easing:'ease-out'});
  while(i<5){const x=o[i],c=CARTAS.find(c=>c.nombre===x.n),nueva=i>visto,marca=()=>{mini[i].style.backgroundImage=`url("${arte(x.n)}")`;mini[i].className='ya m'+x.k+' on';mini[i].title=x.n},ultima=i===4;
   if(saltar&&x.k<2){if(nueva)visto=i;marca();mini[i].classList.remove('on');i++;continue}
   A.className='ocupada '+(nueva&&x.k>1?'espera':'g'+x.k);mini.forEach((m,j)=>m.classList.toggle('on',j===i));mesa.innerHTML='<div class="gira"><div class="sitio frente"></div><div class="sitio espalda"></div></div>';
   const g=mesa.firstChild;g.classList.add('k'+x.k);dorsoEn(g.querySelector('.espalda'));cartaEn(g.querySelector('.frente'),c,x.k);const de=g.children,lados=()=>{const v=new DOMMatrix(getComputedStyle(g).transform).m11<0;de[0].style.visibility=v?'hidden':'';de[1].style.visibility=v?'':'hidden';if(g.isConnected)requestAnimationFrame(lados)};lados(); // Chrome no siempre esconde el lado que no toca
   letrero.className='letrero';letrero.innerHTML=`<b class="r${x.k}">${GR[x.k]}</b><span class="nom">${x.n}</span><span class="res">${RESUMEN[x.n]}</span>${x.eti?`<span class="eti">${x.eti==='Nueva'?'¡Nueva!':x.eti}</span>`:''}${x.rec!==null?`<span class="eti cambio">Cuarta copia: +${RANGOS[x.rec][3]} de plata</span>`:''}`;
   bA.disabled=!i;bR.hidden=ultima;bS.textContent=ultima?'Ver resumen':'Siguiente';
   if(!nueva){g.style.transform='none';if(x.k===3)A.classList.add('prisma');son('sobreCarta');mov(g,[{transform:'translateX(-26px)',opacity:0},{transform:'none',opacity:1}],{duration:200,easing:'ease-out'})}
   else if(x.k<2){son('sobreCarta');await mov(g,[{transform:'translate(60px,10px) rotateY(180deg) scale(.94)',opacity:0},{transform:'rotateY(180deg) scale(.97)',opacity:1}],{duration:170,easing:'ease-out'});if(x.k){son('sobreRara',.16);luz(1);chispas(30,colores(1))}
    await mov(g,[{transform:'rotateY(180deg) scale(.97)'},{transform:'rotateY(90deg) scale(.98)',offset:.46},{transform:'rotateY(-7deg) scale(1.02)',offset:.76},{transform:'none'}],{duration:x.k?540:400,easing:'ease-out'})}
   else{/* Aparece de espaldas, brillando, y espera a que la reveles */
    son('sobreMisterio');await mov(g,[{transform:'translate(60px,10px) rotateY(180deg) scale(.94)',opacity:0},{transform:'rotateY(180deg) scale(1)',opacity:1}],{duration:260,easing:'ease-out'});
    if(!window.RAPIDO&&!saltar){bS.textContent='Revelar';bR.hidden=true;listo();const q=await toca();if(q==='ant'&&i){i--;continue}bR.hidden=ultima;bS.textContent=ultima?'Ver resumen':'Siguiente'}
    A.className='ocupada enmedio carga';const r=mesa.getBoundingClientRect();mesa.style.setProperty('--dx',innerWidth/2-r.left-r.width/2+'px');son('sobreCarga');const n=14,te=Array.from({length:n+1},(_,j)=>({transform:`rotateY(180deg) translate(${(j%2?1:-1)*j*.6}px,${-j*1.1}px) rotate(${(j%2?1:-1)*j*.17}deg) scale(${1+j*.004})`}));await mov(g,te,{duration:1150});
    await mov(g,[{transform:'rotateY(180deg) scale(1.05)'},{transform:'rotateY(-180deg) scale(.8)',offset:.5},{transform:'rotateY(-180deg) scale(.82)',offset:.6},{transform:'rotateY(-360deg) scale(1.1)',offset:.9},{transform:'rotateY(-360deg) scale(1)'}],{duration:1150,easing:'ease-in-out'});
    A.className='ocupada enmedio golpe g'+x.k+(x.k===3?' prisma':'');grito.innerHTML=`<b class="r${x.k}">${GR[x.k]}</b>`;son(x.k===3?'sobreSecreta':'sobreDorada');luz(x.k);chispas(70,colores(x.k));mov(A.querySelector('.escena'),[{transform:'none'},{transform:'translate(-9px,5px)'},{transform:'translate(8px,-5px)'},{transform:'translate(-4px,3px)'},{transform:'none'}],{duration:300});await esp(650);
    if(x.k===3){luz(3);chispas(90,colores(3));await mov(g,[{transform:'none'},{transform:'scale(1.09)',offset:.3},{transform:'scale(1.09)',offset:.75},{transform:'none'}],{duration:1500,easing:'ease-in-out'})}else{chispas(30,colores(2));await esp(650)}
    grito.innerHTML='';A.classList.remove("enmedio");await esp(420)}
   visto=Math.max(visto,i);marca();letrero.classList.add('ve');A.classList.add('vista');
   if(window.RAPIDO||saltar&&x.k<2){i++;continue}
   listo();const q=await toca();if(q==='ant')saltar=false;i+=q==='ant'?i?-1:0:1;if(q==='res')i=Math.max(i,visto+1)}
  /* 3. Resumen: la mejor al centro */
  const cu=GR.map((n,k)=>[n,o.filter(x=>x.k===k).length]).filter(x=>x[1]),nu=o.filter(x=>x.eti==='Nueva').length,pl=o.reduce((q,x)=>q+(x.rec===null?0:RANGOS[x.rec][3]),0),t=s.cartas.filter(n=>G.cartas[n]).length,orden=[0,1,4,2,3];A.onclick=null;A.className='fin';son('sobreFin');
  A.innerHTML=`<div class="circulo"></div><div class="cuadro"><h2>${s.n}</h2><p>${cu.map(([n,q])=>`${q} ${q>1?(n==='Común'?'Comunes':n+'s'):n}`).join(' · ')} · ${nu?`${nu} ${nu>1?'nuevas':'nueva'}`:'Ninguna nueva'}${pl?` · +${pl} de plata por copias de más`:''}</p><div class="cinco${o[4].k?' estelar':''}">${orden.map(i=>[o[i],i]).map(([x,i])=>`<button class="art rar${x.k}${i===4?' mejor':''}" data-i="${i}" aria-label="${x.n}, ${GR[x.k]}"><span class="sitio"></span><small>${GR[x.k]}</small>${x.eti||x.rec!==null?`<span class="eti${x.rec!==null&&!x.eti?' cambio':''}">${x.eti||'+'+RANGOS[x.rec][3]+' plata'}</span>`:''}</button>`).join('')}</div><p class="avance"><span><i style="width:${t/s.cartas.length*100}%"></i></span>Llevas ${t} de las ${s.cartas.length} cartas de este sobre</p><div class="ops"><button class="op">Listo</button><button class="op f"${G.oro<PRECIO_SOBRE?' disabled':''}>Abrir otro · <i class="moneda"></i>${PRECIO_SOBRE}</button></div><p class="nota">Tienes ${G.oro} fichas de oro.</p></div><div class="detalle" hidden></div>`;
  A.querySelectorAll('.art').forEach((e,p)=>{const x=o[+e.dataset.i];cartaEn(e.querySelector('.sitio'),CARTAS.find(c=>c.nombre===x.n),x.k);e.onclick=()=>fichaCarta(A.querySelector('.detalle'),x.n,()=>e.focus());mov(e,[{transform:'translateY(40px) scale(.9)',opacity:0},{transform:'none',opacity:1}],{duration:300,delay:p*60,easing:'ease-out'})});
  const otra=await new Promise(r=>{const [x,y]=A.querySelectorAll('.cuadro .op');x.onclick=()=>r(false);y.onclick=()=>{x.disabled=y.disabled=true;r(true)};x.focus()});if(!otra)break;o=await paga(s);if(!o)break}
 A.hidden=true;A.innerHTML=''}
/* ---- Banco de pruebas (probar-sobres.html): abre gratis y elige la rareza que quieres ver ---- */
async function bancoSobres(){const QUE=[['Al azar, como en el juego',null],['Una Rara',[0,0,0,0,1]],['Una Dorada',[0,0,0,0,2]],['Una Secreta',[0,0,0,0,3]],['Una de cada rareza',[0,0,1,2,3]]],azarSobre=sorteaSobre;let q=0;
 sorteaSobre=s=>{const o=azarSobre(s);if(QUE[q][1])o.forEach((x,i)=>x.k=QUE[q][1][i]);return o};
 for(;;){G.oro=999999;const p=$('panel'),i=await new Promise(ok=>{p.innerHTML=`<h2>Prueba de sobres</h2><p>Elige qué quieres ver y toca un sobre. Es gratis y no toca tu partida.</p><div class="opciones">${QUE.map(([t],j)=>`<button class="ver" data-q="${j}" aria-pressed="${j===q}">${t}</button>`).join('')}</div><div class="sobres banco">${SOBRES.map((s,j)=>`<div><button class="abre" data-s="${j}" aria-label="Abrir ${s.n}">${sobreHTML(s)}</button><button class="ver" data-v="${j}">Ver cartas</button></div>`).join('')}</div><p class="nota">${matchMedia('(prefers-reduced-motion:reduce)').matches?'Tu computadora tiene apagadas las animaciones, así que la apertura saldrá sin movimiento. Se encienden en Windows: Configuración → Accesibilidad → Efectos visuales.':'Haz clic en cualquier parte para pasar a la siguiente carta.'}</p><div class="ops"><button class="op" id="limpia">Vaciar colección de prueba</button></div>`;$('velo').className='vitrina';$('velo').hidden=false;
   p.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{q=+b.dataset.q;p.querySelectorAll('[data-q]').forEach(x=>x.setAttribute('aria-pressed',x===b))});p.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>ok(+b.dataset.s));p.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>ok(-1-b.dataset.v));$('limpia').onclick=()=>{G.cartas={};$('limpia').textContent='Colección vacía: todas saldrán como nuevas'}});
  if(i<0)await verSobre(SOBRES[-1-i]);else{$('velo').hidden=true;await abreSobre(SOBRES[i])}}}
