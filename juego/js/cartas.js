// Generado por herramientas/generar-cartas.js a partir de docs/. No editar a mano.
const CARTAS=[
 {
  "nombre": "Kogarashi",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/kogarashi.jpg",
  "raza": "Humano",
  "clase": "Asesino",
  "elemento": "Rayo",
  "atk": 60,
  "hp": 140,
  "efectos": [
   "Al ser invocado, tiene 25 % de probabilidad de aplicar Encadenado a cada enemigo. Genera 1 de mana por cada Encadenado que aplique.",
   "Gana 10 % de ATK por cada monstruo en el campo enemigo.",
   "Los enemigos con Maldiciones de Control reciben 50 % más de daño de Kogarashi.",
   "La primera vez que el rival invoca un monstruo en cada turno, 50 % de probabilidad de aplicar Encadenado a un enemigo aleatorio. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Volcanus",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/volcanus.jpg",
  "raza": "Dragón",
  "clase": "Guardián",
  "elemento": "Fuego",
  "atk": 30,
  "hp": 300,
  "efectos": [
   "Al ser invocado, y la primera vez que recibe un ataque en cada turno, aplica Incitar a hasta 2 enemigos aleatorios.",
   "Cuando recibe daño de un ataque, aplica Quemadura al atacante por 2 turnos.",
   "Cuando un enemigo recibe daño de Quemadura, Volcanus aumenta su HP máximo y recupera HP, ambos en 10 % de su HP base (30). Máximo 3 veces por turno y hasta +100 % de HP máximo.",
   "Cuando otro Dragón es invocado en tu campo, recibe Aura de Furia y Aura de Sigilo por 1 turno."
  ]
 },
 {
  "nombre": "Arcana",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/arcana.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 120,
  "efectos": [
   "Una vez por turno, puedes descartar un Hechizo de tu mano para que Arcana pueda atacar 2 veces este turno.",
   "Gana 15 % de probabilidad de crítico por cada Reliquia que tenga equipada.",
   "Al final de tu turno, puedes pagar 2 de mana para recuperar un Hechizo o una Reliquia de tu cementerio a tu mano.",
   "Una vez por turno, cuando Arcana acierta un golpe crítico, ataca una vez a cada enemigo en el campo. Estos ataques no pueden ser críticos."
  ]
 },
 {
  "nombre": "Barakus",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/barakus.jpg",
  "raza": "Bestia",
  "clase": "Berserker",
  "elemento": "Tierra",
  "atk": 80,
  "hp": 110,
  "efectos": [
   "Cuando ataca a un enemigo con Provocación o de clase Guardián, causa 25 % del daño infligido a los demás enemigos.",
   "Gana 5 % de ATK por cada monstruo de Tierra en ambos campos (se cuenta a sí mismo).",
   "Cuando es destruido y enviado al cementerio, devuelve a tu mazo otro monstruo de Tierra aleatorio de tu cementerio, revuelve el mazo y roba 1 carta.",
   "Una vez por turno, cuando destruye a un enemigo con su ataque, equípale una Reliquia de tu cementerio o mazo, a tu elección, sin pagar su costo."
  ]
 },
 {
  "nombre": "Yagumaki el Castigo",
  "tipo": "monstruo",
  "costo": 1,
  "img": "../imagenes/monstruos/yagumaki.jpg",
  "raza": "Demonio",
  "clase": "Nigromante",
  "elemento": "Oscuridad",
  "atk": 30,
  "hp": 120,
  "efectos": [
   "Al ser invocado, limpia una Maldición de un aliado a tu elección. Si ningún aliado tiene Maldiciones, uno recupera 10 % de su HP máximo.",
   "Cuando es destruido, genera 2 de mana.",
   "Cuando la robas de tu mazo en tu turno, puedes revelarla e invocarla sin pagar mana.",
   "Mientras esté en tu cementerio, una vez por turno, cuando un enemigo ataca a uno de tus monstruos, puedes pagar 1 de mana para que ese aliado gane Aura de Furia y Aura de Contraataque hasta el final del turno."
  ]
 },
 {
  "nombre": "Azekiel",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/azekiel.jpg",
  "raza": "Humano",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 40,
  "hp": 400,
  "efectos": [
   "Puedes invocarlo por la mitad de su costo, con la mitad de su ATK y HP. Al ser invocado, revive un monstruo de tu cementerio con 50 % de su HP; si pagaste la mitad, debe ser de costo 4 o menos.",
   "Puedes descartarlo de tu mano para agregar de tu mazo a tu mano otro monstruo de clase Paladín o elemento Luz que no sea Azekiel.",
   "Los monstruos que revive reciben Aura de Protección Sagrada por 2 turnos y Aura de Escudo Sagrado.",
   "Si pagaste su costo completo, al inicio de cada fase de batalla rival revive un monstruo aleatorio de tu cementerio con 50 % de su HP. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Karonte",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/karonte.jpg",
  "raza": "No Muerto",
  "clase": "Nigromante",
  "elemento": "Oscuridad",
  "atk": 60,
  "hp": 180,
  "efectos": [
   "Al ser invocado, invoca hasta 2 Esqueletos de 30 / 50. Cuando un Esqueleto aliado es destruido, Karonte gana 1 contador de Huesos.",
   "Cuando un monstruo de cualquier campo que no sea Esqueleto es destruido y enviado al cementerio, invoca un Esqueleto. Cada Esqueleto aliado invocado le da 5 % de ATK y HP máximo, hasta +100 %.",
   "Una vez por turno, en tu turno, puedes consumir 5 Huesos para revivir en tu campo un monstruo de cualquier cementerio con 100 % de su HP, Aura de Furia y Aura de Frenesí por 2 turnos.",
   "Una vez por turno, si Karonte fuera a ser destruido, destruye un Esqueleto aliado en su lugar. Karonte queda con 50 % de su HP máximo y recuperas una carta a tu elección de tu cementerio a tu mano."
  ]
 },
 {
  "nombre": "Roruk",
  "tipo": "monstruo",
  "costo": 1,
  "img": "../imagenes/monstruos/roruk.jpg",
  "raza": "Espíritu",
  "clase": "Mago",
  "elemento": "Natura",
  "atk": 30,
  "hp": 120,
  "efectos": [
   "Al final de tu turno, recuperas 5 % de tus HP de jugador por cada monstruo Natura en tu campo, hasta 15 %. No se acumula con otras copias.",
   "Al final de tu turno, aplica Aura de Regeneración por 2 turnos a los 2 aliados con menor porcentaje de HP.",
   "Una vez por turno, cuando un aliado Natura causa daño a los HP del jugador rival, devuelve a tu mazo un Hechizo o Reliquia a tu elección de tu cementerio, revuelve el mazo y roba 1 carta.",
   "Cuando es destruido y enviado al cementerio, limpia 1 Maldición de cada aliado y destruye una carta aleatoria del campo rival, monstruo o Reliquia."
  ]
 },
 {
  "nombre": "Nagunko",
  "tipo": "monstruo",
  "costo": 0,
  "img": "../imagenes/monstruos/nagunko.jpg",
  "raza": "Reptil",
  "clase": "Guerrero",
  "elemento": "Veneno",
  "atk": 30,
  "hp": 90,
  "efectos": [
   "Cuando causa daño con un ataque, aplica 1 Veneno al objetivo, monstruo o jugador.",
   "Cuando un enemigo recibe daño de Veneno, generas 1 de mana, máximo 2 por turno. No se acumula con otras copias.",
   "Cuando es destruido, activa de inmediato el daño de todos los Venenos enemigos, sin gastarlos.",
   "Cuando un enemigo recibe daño de Veneno, hay 10 % de probabilidad de activar uno de estos efectos, cada uno una vez por turno y sin acumularse entre copias. **Desde el cementerio**: revive con 100 % de su HP. **Desde la mano**: se descarta e invoca un monstruo de Veneno aleatorio de tu mazo sin pagar mana."
  ]
 },
 {
  "nombre": "Erenmus",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/erenmus.jpg",
  "raza": "Elfo",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 70,
  "hp": 100,
  "efectos": [
   "Al atacar, golpea 2 veces a enemigos aleatorios con 70 % de su ATK. Cada golpe tiene 50 % de probabilidad de dar Aura de Luz a un aliado aleatorio que no la tenga.",
   "Al ser invocado, puedes descartar 2 cartas para robar 2. Si lo hiciste, cuando Erenmus sea destruido descartas 1 carta; si no puedes, recibes 100 de daño.",
   "Al inicio de tu fase de batalla, declara un elemento. Cuando Erenmus golpea a un enemigo de ese elemento, el jugador rival recibe el mismo daño.",
   "Causa daño doble a Enanos, Nigromantes y Magos."
  ]
 },
 {
  "nombre": "Drakocias",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/drakocias.jpg",
  "raza": "Dragón",
  "clase": "Ancestral",
  "elemento": "Hielo",
  "atk": 90,
  "hp": 200,
  "efectos": [
   "Al ser invocada, aplica Congelación a todos los enemigos por 2 turnos.",
   "Al final del turno rival, destruye un monstruo enemigo congelado aleatorio. No se acumula con otras copias.",
   "Cuando destruye a un enemigo con su ataque, aplica Congelación por 2 turnos a otro enemigo aleatorio. Si ya estaba congelado, lo destruye.",
   "Una vez por turno, en tu turno, si está en tu cementerio, puedes sacrificar 2 monstruos de Hielo o Dragones de tu campo para invocarla sin pagar mana."
  ]
 },
 {
  "nombre": "Kobaltion",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/kobaltion.jpg",
  "raza": "Dragón",
  "clase": "Ancestral",
  "elemento": "Rayo",
  "atk": 50,
  "hp": 160,
  "efectos": [
   "Puedes descartarlo de tu mano para robar 1 carta.",
   "Cuando recibe una Maldición, genera 1 de mana. Cuando recibe un Aura, envía 1 carta a tu elección de tu mazo al cementerio. Máximo 2 veces cada una por turno.",
   "Cuando destruye a un enemigo, genera 3 de mana.",
   "Una vez por turno, si otro aliado Dragón o de Rayo que no sea Kobaltion fuera a ser destruido, puedes revelar esta carta en tu mano. Ese monstruo vuelve a tu mano y Kobaltion se invoca sin pagar mana, con Aura de Furia y Maldición de Debilidad por 2 turnos."
  ]
 },
 {
  "nombre": "Oceanus",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/oceanus.jpg",
  "raza": "Tritón",
  "clase": "Segador",
  "elemento": "Agua",
  "atk": 90,
  "hp": 140,
  "efectos": [
   "Al inicio de tu turno, puedes descartar 1 carta para devolver un monstruo o Reliquia del campo rival a la mano de su dueño.",
   "Gana 10 de ATK y 30 de HP máximo por cada monstruo de Agua en ambos cementerios, máximo 8.",
   "Una vez por turno, en tu turno, si está en tu cementerio, puedes enviar 2 monstruos de Agua de tu mano al cementerio. Oceanus vuelve a tu mazo, lo revuelves y robas 2 cartas. Los monstruos de Agua robados se invocan sin pagar mana.",
   "Una vez por turno, paga 5 de mana para revivir en tu campo un monstruo de Agua de cualquier cementerio con 100 % de su HP. Si lo haces, todos tus monstruos ganan Aura de Frenesí por 2 turnos."
  ]
 },
 {
  "nombre": "Gamasil",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/gamasil.jpg",
  "raza": "Naga",
  "clase": "Berserker",
  "elemento": "Agua",
  "atk": 90,
  "hp": 180,
  "efectos": [
   "Cuando un monstruo es enviado de tu campo o mano al cementerio, un monstruo aleatorio de tu campo gana Aura de Furia y Aura de Contraataque hasta el final del turno siguiente.",
   "Una vez por turno, si en tu cementerio hay exactamente 3 monstruos de Agua, puedes invocar esta carta de tu mano sin pagar mana.",
   "Una vez por turno, cuando inflige daño con un ataque, puedes robar 1 carta. Si es un monstruo de Agua que no sea Gamasil, puedes invocarlo sin pagar mana.",
   "Hasta 2 veces por turno, en tu turno, puedes devolver a tu mazo un monstruo de Agua de tu cementerio para devolver una carta del campo rival al mazo de su dueño. Ambos mazos se revuelven. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Celotus",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/celotus.jpg",
  "raza": "Dragón",
  "clase": "Ancestral",
  "elemento": "Agua",
  "atk": 50,
  "hp": 150,
  "efectos": [
   "Una vez por turno, cuando es destruido y enviado al cementerio, puedes recuperar a tu mano un monstruo de Agua de tu cementerio que no sea Celotus.",
   "Al ser invocado, genera 1 de mana por cada monstruo de Agua en tu campo.",
   "Una vez por turno, si está en tu cementerio cuando un monstruo de Agua de tu campo que no sea Celotus es destruido y enviado al cementerio, puedes descartar un monstruo de Agua para invocar a Celotus sin pagar mana.",
   "Una vez por turno, en tu turno, puedes descartar de tu mano a Celotus y otro monstruo de Agua para invocar de tu cementerio un monstruo de Agua que no sea Celotus, sin pagar mana."
  ]
 },
 {
  "nombre": "Nautilus",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/nautilus.jpg",
  "raza": "Tritón",
  "clase": "Cazador",
  "elemento": "Agua",
  "atk": 80,
  "hp": 180,
  "efectos": [
   "**Descarga abisal**: al ser invocado, aplica Encadenado por 1 turno al enemigo con más ATK.",
   "Puedes sacrificar un monstruo de Agua de costo 4 o más de tu campo para invocar a Nautilus de tu mano sin pagar mana.",
   "**Resaca del tridente**: una vez por turno, en tu turno, puedes pagar 3 de mana para devolver a la mano de su dueño a un enemigo con Encadenado, sin importar su costo. No se acumula con otras copias.",
   "Una vez por turno, en tu turno, si está en tu cementerio, no tienes monstruos en tu campo y el rival tiene 2 o más, puedes devolver a tu mazo 2 monstruos de tu cementerio que no sean Nautilus para invocarlo sin pagar mana. Por cada monstruo de Agua devuelto así, devuelve una carta del campo rival a la mano de su dueño."
  ]
 },
 {
  "nombre": "Radagorn",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/radagorn.jpg",
  "raza": "Dragón",
  "clase": "Ancestral",
  "elemento": "Natura",
  "atk": 100,
  "hp": 210,
  "efectos": [
   "Al final del turno rival, por cada monstruo en el campo rival, recupera 7 % de su HP máximo y gana 25 % de ATK hasta el final de tu próximo turno.",
   "Cuando tú o un monstruo de tu campo recuperan HP, genera 1 de mana.",
   "Cuando el rival invoca un monstruo de costo 4 o menos, Radagorn acumula 1 Semilla, máximo 5. Al inicio de tu fase de batalla las consume todas y gana 1 ataque adicional por cada una. Si consumió 2 o más este turno, el daño que cause a un monstruo también lo recibe el jugador rival.",
   "Hasta 2 veces por turno, en tu turno, puedes enviar la carta superior de tu mazo al cementerio para acumular 1 Semilla. Si al hacerlo tiene 3 o más, puedes consumir las que quieras: gana 50 de ATK por cada una hasta el final del turno."
  ]
 },
 {
  "nombre": "Mekatronidas",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/mekatronidas.jpg",
  "raza": "Autómata",
  "clase": "Guerrero",
  "elemento": "Acero",
  "atk": 80,
  "hp": 120,
  "efectos": [
   "Al ser invocado, causa 100 de daño en 5 impactos de 20, cada uno a un enemigo aleatorio (puede repetir sobre un enemigo).",
   "Una vez por turno, cuando otro monstruo de cualquier campo es destruido, puedes devolver a Mekatronidas de tu campo a tu mano. Si lo haces, agrega una Reliquia a tu elección de tu mazo a tu mano.",
   "Puede atacar 1 vez más por turno por cada Reliquia que tenga equipada.",
   "Una vez por turno, en tu turno, si está en tu cementerio, puedes devolver a tu mazo 2 Reliquias de tu cementerio para recuperarlo a tu mano y generar 4 de mana."
  ]
 },
 {
  "nombre": "Rapaxia",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/rapaxia.jpg",
  "raza": "Ave",
  "clase": "Asesino",
  "elemento": "Aire",
  "atk": 70,
  "hp": 100,
  "efectos": [
   "Causa 30 % más de daño con sus ataques a los enemigos con menos de 50 % de su HP.",
   "Una vez por turno, cuando destruye a un enemigo con su ataque, gana Aura de Sigilo por 1 turno y genera 1 de mana.",
   "Sus ataques ignoran Provocación e Incitar. Una vez por turno, cuando otro monstruo de Aire es invocado en tu campo, Rapaxia puede atacar 1 vez más este turno.",
   "Una vez por turno, cuando causa daño a un enemigo con un ataque, puedes arrebatarle una Reliquia a tu elección y equiparla a Rapaxia sin pagar mana. Si el enemigo no tiene Reliquias, robas 1 carta."
  ]
 },
 {
  "nombre": "Fulgoroth",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/fulgoroth.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Rayo",
  "atk": 70,
  "hp": 160,
  "efectos": [
   "Al ser invocado, aplica Confusión por 1 turno al enemigo con más ATK.",
   "Cuando activas un Hechizo, aplica Agotamiento por 2 turnos a un enemigo a tu elección. Máximo 2 veces por turno.",
   "Cuando causa daño a un enemigo con un ataque, un rayo salta a hasta 2 enemigos más al azar y les causa 50 % de ese daño.",
   "Una vez por turno, al inicio de tu fase de batalla, puedes pagar 2 de mana y elegir un enemigo: disipa todas sus Auras y le aplica Silencio por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Zahrakan",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/zahrakan.jpg",
  "raza": "Genio",
  "clase": "Guerrero",
  "elemento": "Aire",
  "atk": 80,
  "hp": 190,
  "efectos": [
   "Al ser invocado, gana Aura de Evasión por 2 turnos.",
   "Cuando un monstruo de tu campo esquiva un golpe, el atacante recibe daño igual al 50 % del ATK de Zahrakan. Máximo 2 veces por turno.",
   "Su primer ataque de cada turno ignora Evasión, Escudo Sagrado y Armadura. Si destruye al enemigo, el daño sobrante lo recibe el jugador rival.",
   "Una vez por turno, en tu turno, concede 1 Deseo; cada uno solo una vez mientras esté en el campo. **Fortuna**: robas 2 cartas. **Poder**: un aliado gana Aura de Furia y Aura de Vampirismo por 2 turnos. **Vida**: un aliado gana Aura de Vitalidad de 40 % y Aura de Evasión por 2 turnos."
  ]
 },
 {
  "nombre": "Morvenox",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/morvenox.jpg",
  "raza": "Dragón",
  "clase": "Segador",
  "elemento": "Veneno",
  "atk": 60,
  "hp": 200,
  "efectos": [
   "Al ser invocado, aplica 2 Venenos a todos los enemigos.",
   "Al final de tu turno, gana Aura Tóxica hasta el final del turno rival y aplica Putrefacción por 1 turno a los enemigos con 3 Venenos o más.",
   "Sus ataques causan 15 % más de daño por cada Veneno del objetivo. Cuando destruye a un enemigo con su ataque, los Venenos de ese enemigo pasan a otro enemigo aleatorio.",
   "Una vez por turno, en tu turno, puedes consumir todos los Venenos de un enemigo: pierde 12 % de su HP máximo por cada uno. Si es destruido, los demás enemigos y el jugador rival reciben 1 Veneno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Tsunagor",
  "tipo": "monstruo",
  "costo": 10,
  "img": "../imagenes/monstruos/tsunagor.jpg",
  "raza": "Kaiju",
  "clase": "Berserker",
  "elemento": "Agua",
  "atk": 120,
  "hp": 270,
  "efectos": [
   "No puede recibir Maldiciones de Control.",
   "Al final de tu turno, gana Aura de Armadura equivalente al 25 % de su HP máximo hasta el final del turno rival.",
   "Cuando destruye a un enemigo con su ataque, puede atacar 1 vez más este turno. Máximo 2 veces por turno.",
   "Al ser invocado, si pagaste su costo completo, devuelve a la mano de su dueño todos los monstruos rivales de costo 4 o menos y causa 100 de daño a los demás."
  ]
 },
 {
  "nombre": "Akravex",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/akravex.jpg",
  "raza": "Arácnido",
  "clase": "Asesino",
  "elemento": "Veneno",
  "atk": 70,
  "hp": 100,
  "efectos": [
   "Cuando ataca a un enemigo, le aplica 1 Veneno antes de causar el daño.",
   "Causa 25 % más de daño con sus ataques a los enemigos con 2 Venenos o más y, si los daña, les aplica Sangrado por 2 turnos.",
   "Una vez por turno, cuando causa daño con un ataque a un enemigo con 3 Venenos o más, le aplica Encadenado por 1 turno.",
   "Una vez por turno, después de causar daño a un enemigo con un ataque, duplica sus Venenos. Si así llega a 5, esos Venenos causan su daño de inmediato, sin gastarse. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Ignadón",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/ignadon.jpg",
  "raza": "Dinosaurio",
  "clase": "Berserker",
  "elemento": "Fuego",
  "atk": 100,
  "hp": 150,
  "efectos": [
   "Al ser invocado, aplica Quemadura por 2 turnos a todos los enemigos.",
   "Gana 10 % de ATK por cada enemigo con Quemadura.",
   "Una vez por turno, cuando destruye a un enemigo con su ataque, una explosión causa a los demás enemigos daño igual al 50 % de su ATK y les aplica Quemadura por 2 turnos.",
   "Una vez por duelo, cuando fuera a ser destruido, se niega a la extinción: queda con 30 % de su HP máximo, gana Aura de Furia hasta el final de su próximo turno y la Quemadura de todos los enemigos causa su daño 2 veces de inmediato, sin gastar turnos."
  ]
 },
 {
  "nombre": "Ascuara",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/ascuara.jpg",
  "raza": "Espíritu",
  "clase": "Mago",
  "elemento": "Fuego",
  "atk": 30,
  "hp": 120,
  "efectos": [
   "Al ser invocada, aplica Quemadura por 2 turnos a un enemigo a tu elección.",
   "Cuando un enemigo recibe daño de Quemadura, el jugador rival recibe 10 de daño. Máximo 5 veces por turno. No se acumula con otras copias.",
   "La Quemadura de los enemigos causa 15 % de su HP máximo en lugar de 10 %. No se acumula con otras copias.",
   "Una vez por turno, cuando activas un Hechizo, la Quemadura de todos los enemigos causa su daño de inmediato, sin gastar turnos. Si ningún enemigo tiene Quemadura, la aplica a todos por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Petrauro",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/petrauro.jpg",
  "raza": "Gólem",
  "clase": "Guardián",
  "elemento": "Tierra",
  "atk": 30,
  "hp": 340,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación durante los próximos 2 turnos del rival.",
   "Al final de tu turno, el aliado con menos HP gana Aura de Armadura equivalente al 20 % del HP máximo de Petrauro hasta el final del turno rival.",
   "Una vez por turno, cuando recibe daño de un ataque, golpea el suelo con su escudo y causa daño igual al 10 % de su HP máximo a todos los enemigos.",
   "Una vez por turno, cuando otro aliado fuera a ser destruido, puedes hacer que Petrauro lo proteja: el aliado queda con 20 % de su HP máximo y Petrauro pierde 20 % del suyo. No se puede usar si eso lo destruiría. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Arkael",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/arkael.jpg",
  "raza": "Ángel",
  "clase": "Guerrero",
  "elemento": "Luz",
  "atk": 120,
  "hp": 170,
  "efectos": [
   "Una vez por turno, en tu turno, puedes descartarlo de tu mano para generar 3 de mana.",
   "Al ser invocado, causa 50 de daño a todos los enemigos y limpia 1 Maldición de cada aliado.",
   "Una vez por turno, en tu turno, si está en tu cementerio, puedes descartar 2 o más monstruos de tu mano cuyos costos sumen 8 o más para invocarlo sin pagar mana.",
   "Una vez por turno, cuando destruye a un enemigo con su ataque, revive un monstruo a tu elección de tu cementerio que no sea Arkael, con 50 % de su HP y Aura de Escudo Sagrado."
  ]
 },
 {
  "nombre": "Xenodactyl",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/xenodactyl.jpg",
  "raza": "Dinosaurio",
  "clase": "Cazador",
  "elemento": "Acero",
  "atk": 80,
  "hp": 110,
  "efectos": [
   "Al ser invocado, genera 2 de mana.",
   "Una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Debilidad por 1 turno.",
   "Una vez por turno, después de atacar, puedes sobrecargarlo: pierde 20 % de su HP máximo y puede atacar 1 vez más este turno. No se puede usar si eso lo destruiría.",
   "Una vez por turno, su ataque a un enemigo con Debilidad es un golpe crítico seguro y, si lo destruye, el daño sobrante pasa al jugador rival."
  ]
 },
 {
  "nombre": "Vanargand",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/vanargand.jpg",
  "raza": "Bestia",
  "clase": "Guerrero",
  "elemento": "Hielo",
  "atk": 60,
  "hp": 140,
  "efectos": [
   "Al inicio de tu turno, rompe 1 de sus 5 Cadenas. Cada Cadena rota le da 10 de ATK y 20 de HP máximo.",
   "Una vez por turno, cuando causa daño a un enemigo con un ataque, tiene 40 % de probabilidad de aplicarle Congelación por 1 turno.",
   "Causa 50 % más de daño con sus ataques a los enemigos con Congelación, y sus ataques no rompen el cristal.",
   "También rompe 1 Cadena cuando destruye a un enemigo con su ataque. Con las 5 rotas queda libre: ataca 2 veces por turno y no puede recibir Maldiciones de Control."
  ]
 },
 {
  "nombre": "Cernaris",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/cernaris.jpg",
  "raza": "Bestia",
  "clase": "Ancestral",
  "elemento": "Natura",
  "atk": 50,
  "hp": 160,
  "efectos": [
   "Al ser invocado, todos tus aliados ganan Aura de Espinas por 2 turnos.",
   "Al inicio de tu fase de batalla, hasta 2 aliados a tu elección ganan Aura de Asistencia por 1 turno.",
   "Las Auras de tus aliados son más fuertes: Espinas siempre aplica Sangrado y la probabilidad de Asistencia sube de 30 % a 60 %. No se acumula con otras copias.",
   "Estampida: una vez por turno, cuando Cernaris ataca, los 2 aliados con más ATK asisten el ataque contra el mismo objetivo. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Cinerath",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/cinerath.jpg",
  "raza": "Espectro",
  "clase": "Mago",
  "elemento": "Fuego",
  "atk": 90,
  "hp": 140,
  "efectos": [
   "Al ser invocado, revela las 3 primeras cartas de tu mazo: añade a tu mano 1 Hechizo a tu elección de entre ellas. Devuelve el resto y revuelve el mazo.",
   "Cuando activas un Hechizo, causa daño igual al 50 % de su ATK a un enemigo a tu elección. Máximo 2 veces por turno.",
   "El primer Hechizo que activas cada turno cuesta 1 de mana menos, y tus Hechizos causan 50 % más de daño a los monstruos. No se acumula con otras copias.",
   "Lluvia de cenizas: una vez por turno, al inicio de tu fase de batalla, puedes devolver a tu mazo hasta 3 Hechizos de tu cementerio. Por cada uno, una bola de fuego causa daño igual al 100 % de su ATK a un enemigo al azar y le aplica Quemadura por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Grand Pretorius",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/grand-pretorius.jpg",
  "raza": "Humano",
  "clase": "Paladín",
  "elemento": "Acero",
  "atk": 90,
  "hp": 220,
  "efectos": [
   "Al ser invocado, gana Aura de Armadura equivalente al 40 % de su HP máximo por 2 turnos.",
   "Una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Quebranto por 2 turnos.",
   "Causa 50 % más de daño a enemigos con Quebranto. Además, el jugador rival recibe el 50 % del daño que Grand Pretorius cause a un monstruo con sus ataques.",
   "Si no controlas monstruos y recibes un ataque directo, puedes invocar esta carta de tu mano sin pagar mana. Si lo haces, aplica Quebranto por 2 turnos a todos los enemigos."
  ]
 },
 {
  "nombre": "Tectodón",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/tectodon.jpg",
  "raza": "Dinosaurio",
  "clase": "Guerrero",
  "elemento": "Tierra",
  "atk": 70,
  "hp": 240,
  "efectos": [
   "Al ser invocado, un terremoto causa 40 de daño a todos los enemigos.",
   "Recibe 20 % menos de daño. Cuando recibe daño de un ataque, gana 10 de ATK mientras siga en el campo, hasta 50.",
   "Coletazo: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Encadenado por 1 turno. Otro enemigo al azar recibe el 50 % de ese daño y también Encadenado.",
   "Cataclismo: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana para causar a todos los enemigos daño igual al 100 % de su ATK. Los que tengan Encadenado reciben el doble. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Obsidrax",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/obsidrax.jpg",
  "raza": "Gólem",
  "clase": "Mago",
  "elemento": "Tierra",
  "atk": 80,
  "hp": 190,
  "efectos": [
   "Al ser invocado, su gravedad aplica Agotamiento por 2 turnos a todos los enemigos.",
   "Al final de tu turno, lanza 3 cubos. Cada uno causa 30 de daño a un enemigo al azar.",
   "La primera carta que el rival juega en cada uno de sus turnos le cuesta 2 de mana más, hasta un costo de 10. No se acumula con otras copias.",
   "Colapso: una vez por turno, en tu turno, puedes pagar 3 de mana para que un enemigo a tu elección pierda 50 % de su HP máximo, hasta 200. Si es destruido, los demás enemigos reciben 60 de daño. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Aldebrand",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/aldebrand.jpg",
  "raza": "Humano",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 80,
  "hp": 190,
  "efectos": [
   "Al ser invocado, gana Aura de Escudo Sagrado.",
   "Cuando destruye a un enemigo con su ataque, recuperas 60 HP y limpia 1 Maldición de cada aliado.",
   "Gana 15 % de ATK por cada otro monstruo de Luz o Paladín en tu campo y cementerio, hasta 75 %.",
   "Última cruzada: una vez por duelo, si fue destruido, al inicio de tu próximo turno revive con 100 % de su HP, Aura de Escudo Sagrado y Aura de Furia."
  ]
 },
 {
  "nombre": "Hirkanor",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/hirkanor.jpg",
  "raza": "Bestia",
  "clase": "Guerrero",
  "elemento": "Acero",
  "atk": 90,
  "hp": 210,
  "efectos": [
   "Al ser invocado, puedes equiparle 1 Reliquia de tu mano sin pagar mana.",
   "Gana 10 de ATK y 20 de HP máximo por cada Reliquia en tu campo.",
   "Martillazo: una vez por turno, cuando causa daño a un enemigo con un ataque, destruye todas sus Reliquias y generas 1 de mana por cada una. Si no tenía, le aplica Encadenado por 1 turno.",
   "Forja de guerra: una vez por turno, en tu turno, puedes equipar a un aliado 1 Reliquia de tu mazo o cementerio sin pagar mana. Con 3 o más Reliquias equipadas, Hirkanor ataca 1 vez más por turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Sylvaron",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/sylvaron.jpg",
  "raza": "Espíritu",
  "clase": "Ancestral",
  "elemento": "Natura",
  "atk": 70,
  "hp": 210,
  "efectos": [
   "Al ser invocado, cada aliado recupera 30 % de su HP máximo y tú recuperas 100 HP.",
   "Al inicio de tu turno, genera 1 de mana por cada otro monstruo Natura en tu campo, hasta 2. No se acumula con otras copias.",
   "Cuando un aliado se cura por encima de su HP máximo, ese sobrante aumenta su HP máximo, hasta +50 % de su HP base. No se acumula con otras copias.",
   "Renacer del bosque: una vez por turno, al final de tu turno, puedes pagar 2 de mana para revivir un monstruo Natura de tu cementerio que no sea Sylvaron, con 50 % de su HP. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Ventharis",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/ventharis.jpg",
  "raza": "Espectro",
  "clase": "Cazador",
  "elemento": "Aire",
  "atk": 80,
  "hp": 110,
  "efectos": [
   "Dispara a distancia: sus ataques no activan Contraataque ni las Auras de Fuego, Espinas, Tóxica y Gélida.",
   "Gana 30 % de probabilidad de crítico. Sus críticos aplican Sangrado por 2 turnos.",
   "Centinela: la primera vez que el rival invoca un monstruo en cada turno, le dispara y le causa daño igual al 100 % de su ATK. No se acumula con otras copias.",
   "Lluvia de flechas: una vez por turno, después de atacar, dispara 3 flechas a enemigos al azar con 50 % de su ATK. Cada una puede ser crítica. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Astraeon",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/astraeon.jpg",
  "raza": "Astral",
  "clase": "Mago",
  "elemento": "Luz",
  "atk": 130,
  "hp": 180,
  "efectos": [
   "Al ser invocado, causa 120 de daño a un enemigo a tu elección.",
   "Al final de cada turno, propio y rival, acumula 1 Estrella, máximo 6. Cada Estrella le da 8 % de ATK.",
   "Una vez por turno, en tu turno, puedes consumir 2 Estrellas para robar 1 carta y generar 2 de mana.",
   "Supernova: una vez por turno, al inicio de tu fase de batalla, puedes consumir todas sus Estrellas si tiene 3 o más. Por cada una, todos los enemigos reciben 40 de daño y el jugador rival 20."
  ]
 },
 {
  "nombre": "Noctharion",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/noctharion.jpg",
  "raza": "Vampiro",
  "clase": "Asesino",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 120,
  "efectos": [
   "Al ser invocado, gana Aura de Vampirismo por 2 turnos.",
   "Una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos. Causa 20 % más de daño a enemigos con Sangrado.",
   "Cuando destruye a un enemigo con su ataque, absorbe su alma: gana 20 de ATK y 30 de HP máximo mientras siga en el campo, hasta 4 veces.",
   "Paso sombrío: una vez por turno, después de atacar a un enemigo, ataca directamente al jugador rival con 70 % de su ATK, aunque controle monstruos. Recuperas HP igual al daño causado."
  ]
 },
 {
  "nombre": "Ossarkan",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/ossarkan.jpg",
  "raza": "No Muerto",
  "clase": "Nigromante",
  "elemento": "Oscuridad",
  "atk": 70,
  "hp": 160,
  "efectos": [
   "Al ser invocado, puedes enviar las 2 primeras cartas de tu mazo al cementerio. Si alguna es un monstruo, invoca 1 Esqueleto.",
   "Al final de tu turno, causa a un enemigo al azar 10 de daño por cada monstruo en ambos cementerios, hasta 100.",
   "Tus demás No Muertos ganan 50 % de ATK. Mientras controles un No Muerto que no sea Ossarkan, Ossarkan no puede ser atacado. No se acumula con otras copias.",
   "Alzar a los caídos: una vez por turno, en tu turno, puedes pagar 2 de mana para revivir en tu campo un monstruo del cementerio rival con 50 % de su HP. Mientras siga en el campo, también es No Muerto. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Dracodarkness",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/dracodarkness.jpg",
  "raza": "Dragón",
  "clase": "Segador",
  "elemento": "Oscuridad",
  "atk": 90,
  "hp": 180,
  "efectos": [
   "Puedes destruir un monstruo de Oscuridad o Dragón de tu campo para invocar esta carta de tu mano sin pagar mana.",
   "Una vez por turno, en tu turno, puedes hacer que Dracodarkness gane 10 de ATK y HP por cada carta en ambos cementerios (máximo 150) hasta el final del próximo turno del rival.",
   "Si está en tu cementerio y 2 o más monstruos de tu campo fueron destruidos en la fase de batalla rival, puedes invocarlo al final de ese turno sin pagar mana.",
   "Cuando robas esta carta, puedes descartarla para agregar de tu mazo a tu mano un monstruo Dragón o de Oscuridad. Si es de costo 6 o menos, puedes invocarlo sin pagar mana."
  ]
 },
 {
  "nombre": "Castor el Nórdico",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/castor-el-nordico.jpg",
  "raza": "Humano",
  "clase": "Guerrero",
  "elemento": "Tierra",
  "atk": 60,
  "hp": 160,
  "efectos": [
   "Gana 10 de ATK por cada monstruo en ambos campos.",
   "Cuando destruye a un enemigo con su ataque, recupera 20 % de su HP máximo.",
   "Grito de guerra: al ser invocado, tus demás monstruos ganan Aura de Furia hasta el final del turno.",
   "Si hay 5 monstruos o más en ambos campos, ataca 1 vez más por turno y sus ataques aplican Encadenado."
  ]
 },
 {
  "nombre": "Hrimgar",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/hrimgar.jpg",
  "raza": "Humano",
  "clase": "Guerrero",
  "elemento": "Hielo",
  "atk": 70,
  "hp": 100,
  "efectos": [
   "Al ser destruido y enviado al cementerio, aplica Congelación a hasta 2 enemigos al azar por 2 turnos.",
   "Los enemigos que congela al ser destruido también reciben 40 de daño.",
   "Cuando causa daño a un enemigo con un ataque, tiene 50 % de probabilidad de aplicarle Congelación por 1 turno.",
   "Una vez por duelo, al inicio de tu turno, si está en tu cementerio y un enemigo tiene Congelación, puedes invocarlo sin pagar mana con 50 % de su HP."
  ]
 },
 {
  "nombre": "Magmarius",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/magmarius.jpg",
  "raza": "Demonio",
  "clase": "Berserker",
  "elemento": "Fuego",
  "atk": 90,
  "hp": 210,
  "efectos": [
   "Cuando un aliado es destruido y enviado al cementerio, puedes revelar esta carta en tu mano e invocarla sin pagar mana. Si es invocada de esta forma, aplica Quemadura a todos los enemigos por 3 turnos.",
   "Mientras esté en el campo, los enemigos con Quemadura no pueden recuperar HP.",
   "Cuando destruye a un enemigo con su ataque, causa 60 de daño a los demás enemigos con Quemadura.",
   "Al final de tu turno, la Quemadura de cada enemigo causa su daño una vez más, y Magmarius recupera 10 % de su HP máximo por cada uno."
  ]
 },
 {
  "nombre": "Musgarok",
  "tipo": "monstruo",
  "costo": 1,
  "img": "../imagenes/monstruos/musgarok.jpg",
  "raza": "Gólem",
  "clase": "Guardián",
  "elemento": "Natura",
  "atk": 30,
  "hp": 250,
  "efectos": [
   "Al ser invocado, aplica Aura de Armadura del 30 % al aliado con menos HP en el campo.",
   "Al final de tu turno, gana Aura de Provocación hasta el final del turno rival.",
   "Mientras tenga Aura de Provocación, recibe 25 % menos de daño.",
   "Al final de tu turno, todos tus monstruos ganan Aura de Armadura del 20 % hasta el final del turno rival."
  ]
 },
 {
  "nombre": "Selendur",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/selendur.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Luz",
  "atk": 60,
  "hp": 170,
  "efectos": [
   "Al final de tu turno, si Selendur atacó en este turno, generas 2 de mana.",
   "Una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Agotamiento por 2 turnos.",
   "Al final de tu turno, tu monstruo con menor porcentaje de HP recupera 20 % de su HP máximo y limpias 1 de sus Maldiciones.",
   "Una vez por turno, en tu turno, puedes pagar 2 de mana para aplicar Confusión por 1 turno a un enemigo y dar Aura de Escudo Sagrado a un aliado."
  ]
 },
 {
  "nombre": "Zarzavor",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/zarzavor.jpg",
  "raza": "Espectro",
  "clase": "Segador",
  "elemento": "Veneno",
  "atk": 70,
  "hp": 160,
  "efectos": [
   "Cuando causa daño a un enemigo con un ataque, le aplica 1 Veneno y recupera HP igual al 20 % de ese daño.",
   "Al final de tu turno, aplica 1 Veneno a hasta 2 enemigos al azar.",
   "**Savia robada**: cuando un monstruo enemigo recibe daño de Veneno, Zarzavor y tú recuperan HP igual a ese daño, hasta 120 por turno. No se acumula con otras copias.",
   "**Cosecha de espinas**: una vez por turno, al inicio de tu fase de batalla, los Venenos de los monstruos enemigos causan su daño de inmediato, sin gastarse. Zarzavor gana 10 de ATK por cada uno de esos Venenos, hasta 100, hasta el final del turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Grifaldor",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/grifaldor.jpg",
  "raza": "Ave",
  "clase": "Guardián",
  "elemento": "Aire",
  "atk": 70,
  "hp": 180,
  "efectos": [
   "Al ser invocado, tus monstruos de Aire ganan Aura de Evasión por 2 turnos.",
   "Cuando un monstruo de tu campo esquiva un golpe, Grifaldor gana 20 de ATK mientras siga en el campo, hasta 80.",
   "**Vuelo en picada**: su primer ataque de cada turno causa 40 % más de daño. Si destruye al enemigo, puede atacar 1 vez más este turno.",
   "**Vendaval**: una vez por turno, en tu turno, puedes pagar 2 de mana para devolver a la mano de su dueño un monstruo rival de costo 4 o menos. Todos tus monstruos ganan Aura de Evasión hasta el final del turno rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Ursakar",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/ursakar.jpg",
  "raza": "Bestia",
  "clase": "Guardián",
  "elemento": "Hielo",
  "atk": 70,
  "hp": 240,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación y Aura Gélida hasta el final del turno rival.",
   "Al final de tu turno, si un enemigo tiene Congelación, gana Aura de Armadura del 25 % hasta el final del turno rival.",
   "**Metralla**: cuando un ataque rompe el cristal de un enemigo, los demás enemigos reciben 50 de daño. Máximo 2 veces por turno. No se acumula con otras copias.",
   "**Cañón glacial**: una vez por turno, en tu turno, puedes pagar 2 de mana para causar 100 de daño a un enemigo y aplicarle Congelación por 2 turnos. Si ya la tenía, le causa 200. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Monolithor",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/monolithor.jpg",
  "raza": "Gólem",
  "clase": "Guardián",
  "elemento": "Rayo",
  "atk": 40,
  "hp": 380,
  "efectos": [
   "Cuando recibe un ataque, acumula 1 Carga, máximo 5. Cada Carga le da 10 de ATK mientras siga en el campo.",
   "Al final de tu turno, gana Aura de Provocación hasta el final del turno rival.",
   "**Descarga del núcleo**: una vez por turno, en tu turno, puedes consumir 3 Cargas para causar 80 de daño a todos los enemigos.",
   "**Sobrecarga**: una vez por duelo, si fuera a ser destruido, queda con 25 % de su HP máximo, acumula 5 Cargas y aplica Encadenado por 1 turno a todos los enemigos."
  ]
 },
 {
  "nombre": "Akagetsu",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/akagetsu.jpg",
  "raza": "Demonio",
  "clase": "Asesino",
  "elemento": "Rayo",
  "atk": 80,
  "hp": 120,
  "efectos": [
   "Cuando destruye a un enemigo con su ataque, gana Aura de Frenesí por 2 turnos.",
   "Sus golpes críticos causan 50 % más de daño.",
   "**Filo carmesí**: una vez por turno, cuando acierta un golpe crítico, puede atacar 1 vez más este turno.",
   "**Luna roja**: una vez por turno, al inicio de tu fase de batalla, puede perder 25 % de su HP máximo. Si lo hace, todos sus ataques de este turno son críticos e ignoran Escudo Sagrado y Armadura. No se puede usar si eso lo destruiría."
  ]
 },
 {
  "nombre": "Vaelorn",
  "tipo": "monstruo",
  "costo": 1,
  "img": "../imagenes/monstruos/vaelorn.jpg",
  "raza": "Elfo",
  "clase": "Cazador",
  "elemento": "Aire",
  "atk": 60,
  "hp": 90,
  "efectos": [
   "Al ser invocado, marca a un enemigo a tu elección. El marcado recibe 20 % más de daño de tus monstruos mientras Vaelorn siga en el campo.",
   "Sus ataques contra el marcado ignoran Provocación y no activan Contraataque.",
   "Una vez por turno, cuando el marcado es destruido, robas 1 carta y marcas a otro enemigo a tu elección.",
   "**Flecha astral**: cuando otro aliado ataca al marcado, Vaelorn le dispara y le causa daño igual al 100 % de su ATK. Máximo 2 veces por turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Ferrumgar",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/ferrumgar.jpg",
  "raza": "Gólem",
  "clase": "Guardián",
  "elemento": "Acero",
  "atk": 60,
  "hp": 220,
  "efectos": [
   "Cuando equipas una Reliquia a un monstruo de tu campo, ese monstruo recupera 15 % de su HP máximo.",
   "Al final de tu turno, si tiene una Reliquia equipada, gana Aura de Provocación y Aura de Armadura del 25 % hasta el final del turno rival.",
   "**Refundir**: una vez por turno, cuando una de tus Reliquias pasa del campo al cementerio, puedes pagar 1 de mana para recuperarla a tu mano.",
   "**Yunque viviente**: tus monstruos con Reliquias causan 25 % más de daño y reciben 25 % menos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Mortagar",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/mortagar.jpg",
  "raza": "No Muerto",
  "clase": "Guerrero",
  "elemento": "Fuego",
  "atk": 60,
  "hp": 160,
  "efectos": [
   "Cuando destruye a un enemigo con su ataque, invoca 1 Esqueleto de 30 / 50.",
   "Gana 15 % de ATK por cada otro No Muerto en tu campo, hasta 60 %.",
   "**Espada rúnica**: cuando causa daño a un enemigo con un ataque, le aplica Quemadura por 2 turnos. Causa 30 % más de daño a enemigos con Quemadura.",
   "**Juramento eterno**: una vez por turno, en tu turno, si está en tu cementerio, puedes destruir 2 No Muertos de tu campo para invocarlo sin pagar mana, con Aura de Furia y Aura de Frenesí por 2 turnos."
  ]
 },
 {
  "nombre": "Sanguira",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/sanguira.jpg",
  "raza": "Vampiro",
  "clase": "Mago",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 180,
  "efectos": [
   "Al ser invocada, aplica Sangrado por 2 turnos a todos los enemigos.",
   "Al inicio de tu turno, todos tus monstruos ganan Aura de Vampirismo hasta el final del turno.",
   "**Nube de murciélagos**: cuando un monstruo de tu campo recupera HP, un enemigo al azar recibe 30 de daño. Máximo 5 veces por turno. No se acumula con otras copias.",
   "**Beso carmesí**: una vez por turno, en tu turno, puedes pagar 3 de mana para tomar el control de un enemigo con Sangrado y sin Reliquias hasta el final del turno. Puede atacar. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Calabrixa",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/calabrixa.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Veneno",
  "atk": 50,
  "hp": 150,
  "efectos": [
   "Al ser invocada, invoca 1 Calabaza Voraz de 30 / 60.",
   "Cuando una Calabaza Voraz de tu campo es destruida, aplica 1 Veneno a todos los enemigos.",
   "Al final de tu turno, invoca 1 Calabaza Voraz. No se acumula con otras copias.",
   "**Noche de cosecha**: una vez por turno, en tu turno, puedes destruir todas tus Calabazas Voraces. Por cada una, todos los enemigos reciben 40 de daño. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Falcedrax",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/falcedrax.jpg",
  "raza": "Dragón",
  "clase": "Segador",
  "elemento": "Acero",
  "atk": 130,
  "hp": 180,
  "efectos": [
   "Al ser invocado, lanza 8 cortes de 30 de daño a enemigos al azar.",
   "Cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos. Sus ataques ignoran Armadura.",
   "**Cosecha de acero**: cuando otro monstruo de cualquier campo es destruido, gana 20 de ATK mientras siga en el campo, hasta 120, y recupera 10 % de su HP máximo.",
   "**Tempestad de guadañas**: una vez por turno, puedes pagar 3 de mana para que su ataque golpee a todos los enemigos. Por cada uno que destruya, el jugador rival recibe 50 de daño."
  ]
 },
 {
  "nombre": "Anubis",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/anubis.jpg",
  "raza": "Deidad",
  "clase": "Ancestral",
  "elemento": "Tierra",
  "atk": 100,
  "hp": 200,
  "efectos": [
   "Cada vez que otro monstruo es invocado en cualquier campo, generas 1 de mana, o 2 si su costo es 5 o más. No se acumula con otras copias.",
   "**Ofrenda**: una vez por turno, en tu turno, puedes descartar 1 carta para robar 1. Si la descartada es de costo 5 o más, robas 2.",
   "Cuando es destruido y enviado al cementerio, puedes descartar 1 carta de costo 5 o más. Si lo haces, Anubis vuelve a tu mazo, lo barajas y generas 5 de mana.",
   "**Juicio de las almas**: una vez por turno, en tu turno, puedes pagar 4 de mana para destruir un enemigo a tu elección. Luego revives en tu campo un monstruo de costo 5 o menos de tu cementerio con 50 % de su HP. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Inmortal Osiris",
  "tipo": "monstruo",
  "costo": 10,
  "img": "../imagenes/monstruos/inmortal-osiris.jpg",
  "raza": "Deidad",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 130,
  "hp": 290,
  "efectos": [
   "Al ser invocado, devuelve hasta 2 monstruos rivales a la mano de su dueño. Si devolviste solo 1, regresa 2 cartas a tu elección de tu cementerio a tu mazo, barájalo y roba 1 carta. Si es un monstruo, puedes invocarlo sin pagar mana.",
   "**Inmortal**: una vez por turno, si fuera a ser destruido, no lo es y recupera 50 % de su HP máximo.",
   "**Señor de la resurrección**: al inicio de tu turno, revives en tu campo un monstruo a tu elección de tu cementerio con 100 % de su HP y Aura de Escudo Sagrado. No se acumula con otras copias.",
   "**Juicio eterno**: una vez por duelo, si está en tu cementerio al inicio de tu turno, revive con 100 % de su HP y destruye a todos los enemigos."
  ]
 },
 {
  "nombre": "Ra",
  "tipo": "monstruo",
  "costo": 10,
  "img": "../imagenes/monstruos/ra.jpg",
  "raza": "Deidad",
  "clase": "Ancestral",
  "elemento": "Fuego",
  "atk": 150,
  "hp": 240,
  "efectos": [
   "En tu turno, si está en tu mano, puedes regresar 10 cartas de tu cementerio a tu mazo y barajarlo para invocarlo sin pagar mana. Roba 1 carta por cada Hechizo que regresaste.",
   "**Calor abrasador**: al final de tu turno, causa 60 de daño a todos los enemigos y les aplica Quemadura por 2 turnos.",
   "**Dios del sol**: causa el doble de daño durante el turno en que es invocado. Hasta el final de tu próximo turno, no le afectan los efectos de las cartas rivales.",
   "**Eclipse**: una vez por duelo, al ser invocado, destruye todos los monstruos y Reliquias del campo rival. El jugador rival recibe 50 de daño por cada carta destruida, hasta 300."
  ]
 },
 {
  "nombre": "Seth",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/seth.jpg",
  "raza": "Deidad",
  "clase": "Berserker",
  "elemento": "Oscuridad",
  "atk": 110,
  "hp": 260,
  "efectos": [
   "Al ser invocado, aplica Confusión a todos los enemigos por 2 turnos.",
   "**Discordia**: cuando un enemigo causa daño a uno de sus aliados con un ataque, el jugador rival recibe ese mismo daño. La primera vez de cada turno, además robas 1 carta.",
   "**Usurpador**: una vez por turno, cuando Seth destruye un enemigo con un ataque, lo revives en tu campo con 50 % de su HP.",
   "**Trono del caos**: una vez por turno, en tu turno, puedes pagar 4 de mana para destruir un enemigo a tu elección y aplicar Posesión a todos los demás. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Pladyades",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/pladyades.jpg",
  "raza": "Humano",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 90,
  "hp": 210,
  "efectos": [
   "Recupera HP igual al 50 % del daño que cause a sus enemigos. Si tiene 100 % de su HP al terminar su ataque, generas 2 de mana.",
   "**Guardia estelar**: mientras tenga 100 % de su HP, recibe 30 % menos de daño.",
   "**Luz desbordante**: los HP que recupere de más pasan a tu otro monstruo con menos HP. Si ninguno está herido, los recuperas tú.",
   "**Siete estrellas**: una vez por turno, al inicio de tu fase de batalla, si tiene 100 % de su HP, puedes pagar 3 de mana para lanzar 7 estrellas contra enemigos al azar. Cada una causa daño igual al 20 % de su ATK. Si el rival no tiene monstruos, caen sobre él. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Rey Galandur",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/rey-galandur.jpg",
  "raza": "Enano",
  "clase": "Guardián",
  "elemento": "Fuego",
  "atk": 50,
  "hp": 250,
  "efectos": [
   "Si el rival controla más monstruos que tú, duplica su HP y gana Aura de Furia permanente mientras siga en el campo.",
   "**Muro del rey**: al ser invocado y al final de tu turno, gana Aura de Provocación hasta el final del turno rival.",
   "**Puños de lava**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Quemadura por 2 turnos y los demás enemigos reciben el 50 % de ese daño. Además, recibe 10 % menos de daño por cada Reliquia que tenga equipada, hasta 30 %.",
   "**Yunque encadenado**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a todos los enemigos daño igual al 20 % de su HP máximo y aplicar Encadenado por 1 turno al que tenga más ATK. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Doryan",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/doryan.jpg",
  "raza": "Humano",
  "clase": "Asesino",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 180,
  "efectos": [
   "Cuando ataca a un monstruo, le aplica Posesión por 1 turno y Doryan gana Aura de Sigilo.",
   "**Hilos cortantes**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos. Causa 20 % más de daño a enemigos con Posesión.",
   "**Teatro de sombras**: cuando un enemigo con Posesión ataca a uno de sus aliados, causa 50 % más de daño. La primera vez de cada turno, además robas 1 carta.",
   "**Gran función**: una vez por turno, en tu turno, puedes pagar 3 de mana y elegir un enemigo como marioneta y otro como víctima. La víctima recibe daño igual al ATK de la marioneta, y la marioneta queda con Posesión por 1 turno. Si solo hay un enemigo, se golpea a sí mismo. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Meltus",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/meltus.jpg",
  "raza": "No Muerto",
  "clase": "Segador",
  "elemento": "Veneno",
  "atk": 90,
  "hp": 170,
  "efectos": [
   "Cuando es destruido y enviado al cementerio, invocas hasta 2 monstruos de tu cementerio que no sean Meltus, con la mitad de su ATK. Ganan Aura de Vitalidad del 30 % por 2 turnos.",
   "**Llamado del jinete**: al ser invocado, envías a tu cementerio 1 monstruo a tu elección de tu mazo.",
   "**Hueste caída**: gana 10 de ATK por cada monstruo en tu cementerio, hasta 80. Cuando destruye a un enemigo con su ataque, recuperas 50 HP.",
   "**Última cabalgata**: una vez por duelo, en tu turno, puedes pagar 3 de mana para destruir a Meltus. Todos los enemigos reciben daño igual a su ATK, y al inicio de tu próximo turno Meltus revive con 100 % de su HP."
  ]
 },
 {
  "nombre": "Kaprion",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/kaprion.jpg",
  "raza": "Bestia",
  "clase": "Ancestral",
  "elemento": "Natura",
  "atk": 80,
  "hp": 200,
  "efectos": [
   "Al ser invocado, todos tus monstruos ganan Aura de Regeneración por 2 turnos. Cuando un monstruo de tu campo recupera HP, un enemigo al azar recibe ese mismo daño. No se acumula con otras copias.",
   "**Aliento del bosque**: al inicio de tu turno, tu monstruo con menor porcentaje de HP recupera 20 % de su HP máximo.",
   "**Savia salvaje**: tus monstruos recuperan 50 % más de HP con cualquier curación. No se acumula con otras copias.",
   "**Espíritus de la manada**: una vez por turno, en tu turno, puedes pagar 3 de mana para que todos tus monstruos recuperen 30 % de su HP máximo y limpies 1 Maldición de cada uno. Los que queden con todo su HP ganan Aura de Furia hasta el final del turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Dark Castus",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/dark-castus.jpg",
  "raza": "Espectro",
  "clase": "Mago",
  "elemento": "Oscuridad",
  "atk": 70,
  "hp": 160,
  "efectos": [
   "Al ser invocado, gana Aura de Furia y Aura de Evasión por 2 turnos. Tus demás monstruos de Oscuridad y Magos ganan ATK igual al 50 % del ATK de Dark Castus. No se acumula con otras copias.",
   "**Grimorio abierto**: al ser invocado, agregas de tu mazo a tu mano 1 Hechizo a tu elección de costo 3 o menos.",
   "**Páginas vivientes**: cada vez que lanzas un Hechizo, gana 10 de ATK mientras siga en el campo, hasta 50.",
   "**Doble conjuro**: una vez por turno, cuando lanzas un Hechizo de costo 3 o menos, puedes pagar 2 de mana para que su efecto ocurra otra vez. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Faelkor",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/faelkor.jpg",
  "raza": "Elfo",
  "clase": "Cazador",
  "elemento": "Natura",
  "atk": 70,
  "hp": 110,
  "efectos": [
   "Cuando golpea a un enemigo con un ataque, le aplica Debilidad por 2 turnos.",
   "**Emboscada**: al ser invocado, dispara a un enemigo a tu elección: le causa daño igual al 100 % de su ATK y le aplica Debilidad por 2 turnos.",
   "**Presa fácil**: una vez por turno, en tu turno, cuando un enemigo con Debilidad es destruido, generas 2 de mana y Faelkor puede atacar 1 vez más.",
   "**Lluvia de flechas de roble**: una vez por turno, en tu turno, puedes pagar 3 de mana para disparar a todos los enemigos: cada uno recibe daño igual al 100 % de su ATK y Debilidad por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Voltusk",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/voltusk.jpg",
  "raza": "Bestia",
  "clase": "Guardián",
  "elemento": "Rayo",
  "atk": 50,
  "hp": 260,
  "efectos": [
   "Cada vez que recibe un ataque, generas 1 de mana.",
   "**Rugido desafiante**: al ser invocado, gana Aura de Provocación hasta el final del turno rival.",
   "**Púas eléctricas**: cuando recibe un ataque, causa 50 de daño al atacante. Máximo 2 veces por turno.",
   "**Tormenta salvaje**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar 80 de daño a todos los enemigos y aplicar Encadenado por 1 turno al que tenga más ATK. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Aquilor",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/aquilor.jpg",
  "raza": "Ave",
  "clase": "Guerrero",
  "elemento": "Aire",
  "atk": 60,
  "hp": 150,
  "efectos": [
   "**Vista de águila**: al ser invocado, mira las 3 primeras cartas de tu mazo, agrega 1 a tu mano y baraja las demás en tu mazo.",
   "**Viento a favor**: tus demás monstruos ganan 20 de ATK mientras Aquilor siga en el campo. No se acumula con otras copias.",
   "**Garras del cielo**: una vez por turno, cuando destruye a un enemigo con su ataque, robas 1 carta y puede atacar 1 vez más este turno.",
   "**Mirada infinita**: una vez por turno, en tu turno, puedes pagar 2 de mana para agregar de tu mazo a tu mano 1 monstruo a tu elección. En este turno cuesta 2 de mana menos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Marekai",
  "tipo": "monstruo",
  "costo": 1,
  "img": "../imagenes/monstruos/marekai.jpg",
  "raza": "Tritón",
  "clase": "Guerrero",
  "elemento": "Agua",
  "atk": 40,
  "hp": 100,
  "efectos": [
   "Cuando es destruido y enviado al cementerio, robas 1 carta.",
   "**Puño de marea**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Agotamiento por 2 turnos.",
   "**Cuerpo de agua**: una vez por turno, en tu turno, si está en tu cementerio, puedes pagar 2 de mana para invocarlo. Entra con Aura de Furia hasta el final del turno.",
   "**Golpe del maremoto**: una vez por turno, en tu turno, puedes pagar 3 de mana para devolver a la mano de su dueño a un enemigo de costo 6 o menos. Los demás enemigos reciben 60 de daño. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Carnathor",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/carnathor.jpg",
  "raza": "Dinosaurio",
  "clase": "Berserker",
  "elemento": "Oscuridad",
  "atk": 90,
  "hp": 180,
  "efectos": [
   "Cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos. Causa 20 % más de daño a enemigos con Sangrado.",
   "**Festín**: cuando daña con un ataque a un enemigo que ya tenía Sangrado, recupera HP igual al 50 % de ese daño.",
   "**Olor a sangre**: al inicio de tu fase de batalla, si algún enemigo tiene Sangrado, puede atacar 1 vez más este turno.",
   "**Rugido carnicero**: una vez por turno, en tu turno, puedes pagar 3 de mana. Los enemigos con Sangrado reciben daño igual al 20 % de su HP máximo, hasta 150. Luego aplica Sangrado por 2 turnos a todos los enemigos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Vesperak",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/vesperak.jpg",
  "raza": "Vampiro",
  "clase": "Asesino",
  "elemento": "Oscuridad",
  "atk": 60,
  "hp": 100,
  "efectos": [
   "Cuando causa daño con un ataque, recuperas tus HP de jugador igual al 50 % de ese daño.",
   "**Chillido de la cueva**: al ser invocado, aplica Confusión por 1 turno a un enemigo al azar.",
   "**Olfato nocturno**: causa 50 % más de daño a enemigos con Sangrado, y sus ataques ignoran Provocación.",
   "**Enjambre**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar 50 de daño a todos los enemigos. Recuperas tus HP de jugador igual al daño total causado, hasta 150. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Bastior",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/bastior.jpg",
  "raza": "Humano",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 60,
  "hp": 200,
  "efectos": [
   "Al ser invocado, otro monstruo de tu campo a tu elección gana Aura de Escudo Sagrado. Si no tienes otro, la gana él.",
   "**Mangual gemelo**: cuando causa daño a un enemigo con un ataque, otro enemigo al azar recibe el 50 % de ese daño.",
   "**Muro de fe**: al final de tu turno, gana Aura de Provocación y Aura de Escudo Sagrado hasta el final del turno rival.",
   "**Tierra consagrada**: una vez por turno, en tu turno, puedes pagar 3 de mana para que todos tus monstruos ganen Aura de Escudo Sagrado y pierdan 1 Maldición cada uno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Aurokron",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/aurokron.jpg",
  "raza": "Dragón",
  "clase": "Berserker",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 150,
  "efectos": [
   "**Aliento fundido**: una vez por turno, cuando causa daño a un enemigo con un ataque, los demás enemigos reciben 30 de daño.",
   "**Escamas de oro**: al final de tu turno, gana Aura de Armadura del 25 % hasta el final del turno rival.",
   "**Tesoro del dragón**: gana 20 de ATK por cada Reliquia en tu campo, hasta 60. Sus ataques ignoran Escudo Sagrado y Armadura.",
   "**Lluvia de metal**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar 100 de daño a todos los enemigos y aplicarles Quebranto por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Robotus",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/robotus.jpg",
  "raza": "Autómata",
  "clase": "Guerrero",
  "elemento": "Acero",
  "atk": 60,
  "hp": 140,
  "efectos": [
   "Al ser invocado, agregas de tu mazo a tu mano 1 Reliquia a tu elección.",
   "**Núcleo de energía**: gana 30 de ATK y 40 de HP máximo por cada Reliquia que tenga equipada.",
   "**Piezas de repuesto**: una vez por turno, si fuera a ser destruido, puedes destruir una de tus Reliquias en el campo en su lugar. Queda con 50 % de su HP máximo.",
   "**Andanada de cañones**: una vez por turno, en tu turno, puedes pagar 3 de mana para lanzar 5 cañonazos de 40 de daño, cada uno a un enemigo al azar. Si ya no quedan enemigos, los que falten golpean al jugador rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Ofidrax",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/ofidrax.jpg",
  "raza": "Reptil",
  "clase": "Guerrero",
  "elemento": "Veneno",
  "atk": 60,
  "hp": 120,
  "efectos": [
   "Al ser invocado, aplica 1 Veneno a todos los enemigos.",
   "**Muda de piel**: una vez por turno, cuando recibe daño de un ataque, recupera 30 HP y aplica 1 Veneno al atacante.",
   "**Toxina paralizante**: los monstruos enemigos pierden 10 de ATK por cada Veneno que tengan. No se acumula con otras copias.",
   "**Nube tóxica**: una vez por turno, en tu turno, puedes pagar 3 de mana para aplicar 2 Venenos a todos los enemigos y 1 al jugador rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Coralion",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/coralion.jpg",
  "raza": "Tritón",
  "clase": "Guardián",
  "elemento": "Agua",
  "atk": 60,
  "hp": 200,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación y Aura de Contraataque hasta el final del turno rival.",
   "**Escudo de la fosa**: recibe 20 % menos de daño de los ataques.",
   "**Guardia eterna**: al final de tu turno, gana Aura de Provocación y Aura de Contraataque hasta el final del turno rival.",
   "**Muralla de marea**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a todos los enemigos daño igual al 40 % de su HP actual (el de Coralion). Todos tus monstruos ganan Aura de Armadura del 20 % hasta el final del turno rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Gorvath",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/gorvath.jpg",
  "raza": "Reptil",
  "clase": "Berserker",
  "elemento": "Tierra",
  "atk": 80,
  "hp": 110,
  "efectos": [
   "Al ser invocado, aplica Debilidad por 1 turno a un enemigo a tu elección.",
   "**Mazo quebrantahuesos**: causa 30 % más de daño a enemigos con más HP actual que él.",
   "**Furia herida**: cuando recibe daño de un ataque, gana 20 de ATK mientras siga en el campo, hasta 60.",
   "**Golpe sísmico**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo daño igual al 100 % de su ATK y a los demás el 50 %. Todos reciben Agotamiento por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Espinarok",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/espinarok.jpg",
  "raza": "Dinosaurio",
  "clase": "Cazador",
  "elemento": "Agua",
  "atk": 110,
  "hp": 180,
  "efectos": [
   "Al ser invocado, causa daño igual a su ATK al enemigo con menos HP actual. Si lo destruye, robas 1 carta.",
   "**Mandíbula sumergida**: cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos.",
   "**Bajo la superficie**: al final de tu turno, si destruyó a un enemigo este turno, gana Aura de Sigilo.",
   "**Cacería sin fin**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana. Este turno, cada vez que destruya a un enemigo con su ataque puede atacar 1 vez más, sin límite, y causa 50 % más de daño a enemigos con Sangrado."
  ]
 },
 {
  "nombre": "Krionthar",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/krionthar.jpg",
  "raza": "Kaiju",
  "clase": "Ancestral",
  "elemento": "Hielo",
  "atk": 110,
  "hp": 260,
  "efectos": [
   "Al ser invocado, aplica Congelación por 1 turno a todos los enemigos.",
   "**Púas de cristal**: al final de tu turno, gana Aura Gélida y Aura de Armadura del 20 % hasta el final del turno rival.",
   "**Pisada glacial**: una vez por turno, cuando causa daño con un ataque a un enemigo con Congelación, los demás enemigos reciben el mismo daño.",
   "**Era de hielo**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar 80 de daño a todos los enemigos y aplicarles Congelación por 1 turno. Los que ya la tenían reciben 160. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Runakhar",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/runakhar.jpg",
  "raza": "Gólem",
  "clase": "Guardián",
  "elemento": "Tierra",
  "atk": 40,
  "hp": 360,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación y Aura de Escudo Sagrado hasta el final del turno rival.",
   "**Piedra antigua**: los Hechizos rivales causan 50 % menos de daño a tus monstruos. No se acumula con otras copias.",
   "**Sello del faraón**: la primera vez que el rival activa un Hechizo en cada turno, recibe 50 de daño y tú robas 1 carta. No se acumula con otras copias.",
   "**Puño de las eras**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo daño igual al 40 % del HP actual de Runakhar y aplicarle Silencio por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Magnethar",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/magnethar.jpg",
  "raza": "Gólem",
  "clase": "Berserker",
  "elemento": "Rayo",
  "atk": 80,
  "hp": 190,
  "efectos": [
   "Al ser invocado, destruye 1 Reliquia rival a tu elección. Si el rival no tiene, aplica Encadenado por 1 turno a un enemigo al azar.",
   "**Imán viviente**: gana 20 de ATK por cada Reliquia en el campo rival, hasta 60.",
   "**Campo magnético**: al final de tu turno, aplica Incitar al enemigo con más ATK y gana Aura de Armadura del 30 % hasta el final del turno rival.",
   "**Choque de polos**: una vez por turno, en tu turno, puedes pagar 3 de mana para estrellar a dos enemigos entre sí: cada uno recibe daño igual al ATK del otro. Si solo hay uno, recibe 100. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Kolossar",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/kolossar.jpg",
  "raza": "Autómata",
  "clase": "Guerrero",
  "elemento": "Acero",
  "atk": 110,
  "hp": 230,
  "efectos": [
   "Al ser invocado, causa 80 de daño a los 2 enemigos con más HP actual.",
   "**Blindaje de placas**: recibe 10 % menos de daño por cada monstruo de Acero en tu campo, incluido él, hasta 30 %.",
   "**Segundo tajo**: una vez por turno, si su ataque no destruye al enemigo, puede atacarlo 1 vez más.",
   "**Filo que parte montañas**: una vez por turno, en tu turno, puedes pagar 4 de mana para destruir a un enemigo con menos HP actual que Kolossar. Tus monstruos de Acero ganan Aura de Furia hasta el final del turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Pestalgor",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/pestalgor.jpg",
  "raza": "No Muerto",
  "clase": "Berserker",
  "elemento": "Veneno",
  "atk": 80,
  "hp": 220,
  "efectos": [
   "Al ser invocado, aplica 2 Venenos a 2 enemigos al azar.",
   "**Pústulas**: cuando recibe daño de un ataque, aplica 1 Veneno al atacante y a otro enemigo al azar. Máximo 2 veces por turno.",
   "**Aire infecto**: los enemigos con 3 Venenos o más causan 30 % menos de daño con sus ataques y no pueden recuperar HP. No se acumula con otras copias.",
   "**Estallido pestilente**: una vez por turno, en tu turno, puedes pagar 3 de mana y 20 % de su HP máximo para causar 60 de daño a todos los enemigos y aplicarles 2 Venenos. No se puede usar si eso lo destruiría. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Skarvyn",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/skarvyn.jpg",
  "raza": "Dragón",
  "clase": "Asesino",
  "elemento": "Rayo",
  "atk": 100,
  "hp": 150,
  "efectos": [
   "Al ser invocado, sus ataques de este turno ignoran Provocación y el primero es un golpe crítico seguro.",
   "**Cola eléctrica**: una vez por turno, cuando causa daño a un enemigo con un ataque, aplica Encadenado por 1 turno a otro enemigo al azar. Si no hay otro, al mismo.",
   "**Olfato de tormenta**: mientras algún enemigo tenga Encadenado, su probabilidad de crítico sube 50 puntos. Cada crítico suyo genera 1 de mana, máximo 2 por turno.",
   "**Caída del relámpago**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana. Este turno puede atacar 2 veces más, y cada crítico suyo causa 60 de daño a otro enemigo al azar."
  ]
 },
 {
  "nombre": "Vorhalt",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/vorhalt.jpg",
  "raza": "Humano",
  "clase": "Guerrero",
  "elemento": "Acero",
  "atk": 70,
  "hp": 180,
  "efectos": [
   "Al ser invocado, un aliado Humano o de Acero a tu elección gana Aura de Furia hasta el final del turno. Si no tienes otro, la gana él.",
   "**Guardia real**: tus demás Humanos ganan 10 de ATK. No se acumula con otras copias.",
   "**Estocada de mando**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Quebranto por 2 turnos.",
   "**Por la corona**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana para que todos tus monstruos ganen Aura de Furia hasta el final del turno. Vorhalt puede atacar 1 vez más. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Fenrath",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/fenrath.jpg",
  "raza": "Espectro",
  "clase": "Segador",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 150,
  "efectos": [
   "Gana 10 de ATK por cada monstruo en ambos cementerios, hasta 60.",
   "**Garras espectrales**: sus ataques ignoran Escudo Sagrado, Armadura y Evasión.",
   "**Rastro de almas**: una vez por turno, cuando destruye a un enemigo con su ataque, recuperas a tu mano un monstruo de costo 4 o menos de tu cementerio.",
   "**Cacería de almas**: una vez por turno, en tu turno, puedes pagar 3 de mana para que un enemigo a tu elección pierda 20 de HP por cada monstruo en ambos cementerios, hasta 200. Si es destruido, Fenrath gana Aura de Sigilo. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Osgorath",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/osgorath.jpg",
  "raza": "Demonio",
  "clase": "Berserker",
  "elemento": "Fuego",
  "atk": 120,
  "hp": 190,
  "efectos": [
   "Al ser invocado, aplica Quemadura por 2 turnos a todos los enemigos y el jugador rival recibe 50 de daño.",
   "**Costillas de magma**: gana 20 de ATK por cada enemigo con Quemadura.",
   "**Corazón ardiente**: cuando destruye a un enemigo con Quemadura, el jugador rival recibe daño igual al 50 % de su ATK.",
   "**Fin de los tiempos**: una vez por turno, en tu turno, puedes pagar 4 de mana y 20 % de su HP máximo para causar a todos los enemigos daño igual al 100 % de su ATK y aplicarles Putrefacción por 2 turnos. No se puede usar si eso lo destruiría. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Pyraxes",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/pyraxes.jpg",
  "raza": "Dragón",
  "clase": "Ancestral",
  "elemento": "Fuego",
  "atk": 100,
  "hp": 190,
  "efectos": [
   "Al ser invocado, causa 80 de daño a un enemigo a tu elección. Si tiene Quemadura, le causa 160.",
   "**Escamas ardientes**: al final de tu turno, gana Aura de Fuego hasta el final del turno rival.",
   "**Sol interior**: al inicio de tu turno, gana 20 de ATK mientras siga en el campo, hasta 80.",
   "**Aliento solar**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar a hasta 3 enemigos a tu elección daño igual al 80 % de su ATK y aplicarles Quemadura por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Brasgorn",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/brasgorn.jpg",
  "raza": "Dragón",
  "clase": "Guerrero",
  "elemento": "Fuego",
  "atk": 80,
  "hp": 130,
  "efectos": [
   "Al ser invocado, gana Aura de Furia hasta el final del turno.",
   "**Carrera de lava**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Quemadura por 2 turnos.",
   "**Cuernos de oro**: una vez por turno, cuando destruye a un enemigo con su ataque, generas 2 de mana.",
   "**Embestida volcánica**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 2 de mana. Su próximo ataque de este turno causa 50 % más de daño e ignora Provocación. Si destruye al enemigo, el daño sobrante lo recibe el jugador rival."
  ]
 },
 {
  "nombre": "Azgareth",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/azgareth.jpg",
  "raza": "Demonio",
  "clase": "Paladín",
  "elemento": "Oscuridad",
  "atk": 90,
  "hp": 220,
  "efectos": [
   "Al ser invocado, él y tus demás Demonios ganan Aura de Vampirismo por 2 turnos.",
   "**Espada profana**: cuando causa daño a un enemigo con un ataque, le aplica Putrefacción por 2 turnos.",
   "**Voto roto**: no puede recibir Maldiciones y causa 30 % más de daño a enemigos que tengan alguna.",
   "**Sentencia rúnica**: una vez por turno, en tu turno, puedes pagar 3 de mana para disipar todas las Auras de un enemigo y causarle daño igual al 100 % de su ATK, más 50 por cada Aura disipada. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Thanakar",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/thanakar.jpg",
  "raza": "No Muerto",
  "clase": "Guerrero",
  "elemento": "Oscuridad",
  "atk": 90,
  "hp": 200,
  "efectos": [
   "Al ser invocado, invoca 1 Esqueleto.",
   "**Espada devoraalmas**: una vez por turno, cuando destruye a un enemigo con su ataque, invoca 1 Esqueleto.",
   "**Muralla de ánimas**: recibe 10 % menos de daño por cada otro No Muerto en tu campo, hasta 40 %.",
   "**Marcha de los condenados**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana para que tus demás No Muertos ataquen de inmediato a enemigos al azar, sin gastar su ataque del turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Mogrulth",
  "tipo": "monstruo",
  "costo": 10,
  "img": "../imagenes/monstruos/mogrulth.jpg",
  "raza": "Demonio",
  "clase": "Segador",
  "elemento": "Veneno",
  "atk": 120,
  "hp": 270,
  "efectos": [
   "Al ser invocado, aplica 2 Venenos a todos los enemigos y 1 al jugador rival.",
   "**Fuego pútrido**: cuando un enemigo con Veneno es destruido, el jugador rival recibe 1 Veneno.",
   "**Cinturón de cráneos**: cuando un enemigo es destruido, recupera 10 % de su HP máximo y gana 10 de ATK mientras siga en el campo, hasta 50.",
   "**Reino de la podredumbre**: una vez por turno, en tu turno, puedes pagar 4 de mana para destruir a todos los enemigos con 4 Venenos o más. Los demás reciben 2 Venenos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Yvandor",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/yvandor.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Natura",
  "atk": 50,
  "hp": 160,
  "efectos": [
   "Al ser invocado, todos tus monstruos ganan Aura de Regeneración por 2 turnos.",
   "**Voz del bosque**: al ser invocado, agregas de tu mazo a tu mano 1 monstruo de Natura a tu elección de costo 4 o menos.",
   "**Pacto de raíces**: al inicio de tu turno, generas 1 de mana por cada otro monstruo de Natura en tu campo, hasta 2. No se acumula con otras copias.",
   "**Canto ancestral**: una vez por turno, en tu turno, puedes pagar 3 de mana para invocar de tu mazo 1 monstruo de Natura a tu elección de costo 6 o menos que no sea Yvandor. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Bjornak",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/bjornak.jpg",
  "raza": "Humano",
  "clase": "Berserker",
  "elemento": "Rayo",
  "atk": 80,
  "hp": 120,
  "efectos": [
   "Al ser invocado, gana Aura de Furia por 2 turnos y pierde 20 % de su HP máximo.",
   "**Piel de oso**: mientras tenga 50 % de su HP o menos, gana 30 de ATK.",
   "**Relámpago rojo**: cuando causa daño a un enemigo con un ataque, otro enemigo al azar recibe 30 de daño, o 60 si Bjornak tiene 50 % de su HP o menos.",
   "**Trance del trueno**: una vez por turno, al inicio de tu fase de batalla, puede perder 30 % de su HP máximo para atacar 1 vez más este turno y ganar Aura de Vampirismo hasta el final del turno. No se puede usar si eso lo destruiría."
  ]
 },
 {
  "nombre": "Kazrel",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/kazrel.jpg",
  "raza": "Humano",
  "clase": "Asesino",
  "elemento": "Aire",
  "atk": 80,
  "hp": 110,
  "efectos": [
   "Al ser invocado, gana Aura de Evasión por 2 turnos.",
   "**Doble garra**: sus ataques son 2 golpes de 60 % de su ATK. Cada uno puede ser crítico.",
   "**Contragolpe del viento**: una vez por turno, cuando esquiva un golpe, causa al atacante daño igual al 100 % de su ATK y gana Aura de Furia hasta el final de tu próximo turno.",
   "**Danza de cuchillas**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana. En su próximo ataque de este turno da 5 golpes de 60 % de su ATK a enemigos al azar y, al terminar, gana Aura de Sigilo."
  ]
 },
 {
  "nombre": "Cindralok",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/cindralok.jpg",
  "raza": "No Muerto",
  "clase": "Segador",
  "elemento": "Fuego",
  "atk": 100,
  "hp": 180,
  "efectos": [
   "Al ser invocado, aplica Quemadura por 2 turnos a hasta 2 enemigos a tu elección.",
   "**Cráneos ardientes**: cuando destruye a un enemigo con su ataque, otro enemigo al azar recibe 50 de daño y Quemadura por 2 turnos.",
   "**Cosecha de brasas**: al final de tu turno, recupera 10 % de su HP máximo por cada enemigo con Quemadura, hasta 30 %.",
   "**Juicio de las llamas**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar 60 de daño a todos los enemigos con Quemadura. Los que queden con 30 % de su HP o menos son destruidos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Krokthul",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/krokthul.jpg",
  "raza": "Reptil",
  "clase": "Guerrero",
  "elemento": "Natura",
  "atk": 90,
  "hp": 190,
  "efectos": [
   "Al ser invocado, gana Aura de Espinas por 2 turnos.",
   "**Escamas de jade**: al final de tu turno, recupera 15 % de su HP máximo.",
   "**Mandíbula de presa**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos. Si ya lo tenía, también le aplica Encadenado por 1 turno.",
   "**Rugido de la espesura**: una vez por turno, en tu turno, puedes pagar 3 de mana para que tus monstruos de Natura y tus Reptiles ganen Aura de Furia hasta el final del turno. Todos los enemigos reciben Debilidad por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Ferrokhar",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/ferrokhar.jpg",
  "raza": "Autómata",
  "clase": "Guerrero",
  "elemento": "Acero",
  "atk": 80,
  "hp": 150,
  "efectos": [
   "Al ser invocado, gana Aura de Armadura del 30 % hasta el final del turno rival.",
   "**Motor de guerra**: cuando causa daño a un enemigo con un ataque, gana 10 de ATK mientras siga en el campo, hasta 40.",
   "**Cuchilla demoledora**: cuando ataca a un enemigo, primero le quita Aura de Armadura y Aura de Escudo Sagrado.",
   "**Núcleo maldito**: una vez por duelo, cuando es destruido, vuelve a tu campo al inicio de tu próximo turno con 100 % de su HP y Aura de Furia hasta el final de ese turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Cervandor",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/cervandor.jpg",
  "raza": "Espíritu",
  "clase": "Mago",
  "elemento": "Natura",
  "atk": 110,
  "hp": 250,
  "efectos": [
   "Al ser invocado, aplica Confusión por 1 turno a hasta 2 enemigos a tu elección.",
   "**Raíces hambrientas**: al final de tu turno, todos los enemigos reciben 20 de daño y todos tus monstruos recuperan 20 de HP.",
   "**Ciclo corrompido**: una vez por turno, cuando otro monstruo de Natura de tu campo es destruido, vuelve a tu mano en lugar de ir al cementerio. No se acumula con otras copias.",
   "**Llamado de la arboleda**: una vez por turno, en tu turno, puedes pagar 4 de mana para revivir hasta 2 monstruos de costo 5 o menos de tu cementerio con 100 % de su HP. Los de Natura ganan Aura de Furia hasta el final del turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Zarkhul",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/zarkhul.jpg",
  "raza": "Demonio",
  "clase": "Berserker",
  "elemento": "Rayo",
  "atk": 100,
  "hp": 170,
  "efectos": [
   "Al ser invocado, generas 1 de mana por cada enemigo, hasta 3.",
   "**Cristales de tormenta**: gana 10 de ATK por cada mana que tengas, hasta 50.",
   "**Ladrón de energía**: una vez por turno, cuando causa daño a un enemigo con un ataque, el rival pierde 2 de mana y tú generas 1.",
   "**Estallido del vacío**: una vez por turno, en tu turno, puedes gastar todo tu mana si tienes 3 o más. Todos los enemigos reciben 20 de daño por cada mana gastado. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Gravemor",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/gravemor.jpg",
  "raza": "No Muerto",
  "clase": "Guardián",
  "elemento": "Oscuridad",
  "atk": 50,
  "hp": 270,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación hasta el final del turno rival.",
   "**Púas de cripta**: cuando recibe daño de un ataque, el atacante recibe 30 de daño.",
   "**Vigilia de los muertos**: al final de tu turno, gana Aura de Provocación hasta el final del turno rival. Tus demás No Muertos reciben 20 % menos de daño. No se acumula con otras copias.",
   "**Escudo devorador**: una vez por turno, en tu turno, puedes pagar 3 de mana para que un enemigo pierda 30 % de su HP máximo. Gravemor recupera esa misma cantidad. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Jotunvar",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/jotunvar.jpg",
  "raza": "No Muerto",
  "clase": "Berserker",
  "elemento": "Hielo",
  "atk": 110,
  "hp": 210,
  "efectos": [
   "Al ser invocado, aplica Congelación por 1 turno a un enemigo a tu elección.",
   "**Aliento de tumba**: causa 30 % más de daño a enemigos con Congelación.",
   "**Frío eterno**: una vez por turno, cuando destruye a un enemigo con su ataque, aplica Congelación por 1 turno a otro enemigo al azar.",
   "**Hacha del glaciar**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo daño igual al 150 % de su ATK y aplicarle Congelación por 1 turno. Si lo destruye, Jotunvar gana Aura de Escudo Sagrado. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Karvoth",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/karvoth.jpg",
  "raza": "Humano",
  "clase": "Segador",
  "elemento": "Rayo",
  "atk": 90,
  "hp": 170,
  "efectos": [
   "Al ser invocado, aplica Quebranto por 2 turnos a un enemigo a tu elección.",
   "**Espada fulminante**: una vez por turno, cuando causa daño a un enemigo con un ataque, los demás enemigos con alguna Maldición reciben 40 de daño.",
   "**Fuerza robada**: una vez por turno, cuando destruye a un enemigo con su ataque, recupera 30 % de su HP máximo y gana Aura de Vampirismo por 2 turnos.",
   "**Relámpago funerario**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo 100 de daño, más 40 por cada tipo de Maldición que tenga, hasta 220. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Grizzak",
  "tipo": "monstruo",
  "costo": 2,
  "img": "../imagenes/monstruos/grizzak.jpg",
  "raza": "Goblin",
  "clase": "Asesino",
  "elemento": "Acero",
  "atk": 60,
  "hp": 100,
  "efectos": [
   "Al ser invocado, robas 1 carta si el rival tiene más monstruos que tú.",
   "**Botín de guerra**: una vez por turno, cuando destruye a un enemigo con su ataque o causa daño al jugador rival, generas 1 de mana.",
   "**Capitán de la horda**: gana 10 de ATK por cada otro monstruo en tu campo, hasta 40.",
   "**Saqueo**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 2 de mana. Este turno puede atacar 1 vez más y la primera vez que cause daño con un ataque robas 1 carta."
  ]
 },
 {
  "nombre": "Terragor",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/terragor.jpg",
  "raza": "Espectro",
  "clase": "Guerrero",
  "elemento": "Tierra",
  "atk": 120,
  "hp": 220,
  "efectos": [
   "Al ser invocado, causa 60 de daño a todos los enemigos y les aplica Quebranto por 1 turno.",
   "**Martillo quiebracorazas**: sus ataques ignoran Armadura y causan 30 % más de daño a enemigos con Reliquias.",
   "**Inamovible**: no puede recibir Maldiciones de Control. El primer golpe que recibe cada turno le causa 50 % menos de daño.",
   "**Juicio de la montaña**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar a todos los enemigos daño igual al 80 % de su ATK. Por cada uno destruido, el jugador rival recibe 50 de daño. Los que sobrevivan reciben Encadenado por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Leondar",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/leondar.jpg",
  "raza": "Humano",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 100,
  "hp": 250,
  "efectos": [
   "Al ser invocado, todos tus monstruos ganan Aura de Escudo Sagrado hasta el final del turno rival.",
   "**Estandarte del león**: tus demás monstruos Humanos o de Luz ganan 20 de ATK. No se acumula con otras copias.",
   "**Corazón indomable**: una vez por turno, cuando otro monstruo de tu campo es destruido, recupera 30 % de su HP máximo y gana Aura de Furia hasta el final de tu próximo turno.",
   "**Carga del rey**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 4 de mana. Leondar y otro monstruo tuyo a tu elección pueden atacar 1 vez más este turno y todos sus golpes son críticos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Eldoran",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/eldoran.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Rayo",
  "atk": 60,
  "hp": 170,
  "efectos": [
   "Al ser invocado, causa 80 de daño a un enemigo a tu elección.",
   "**Cadena de relámpagos**: cuando activas un Hechizo, un enemigo al azar recibe 40 de daño.",
   "**Sabio de la tormenta**: la primera vez que activas un Hechizo en cada turno, robas 1 carta. No se acumula con otras copias.",
   "**Ira del cielo**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a todos los enemigos 40 de daño por cada Hechizo en tu cementerio, hasta 160. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Kaelion",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/kaelion.jpg",
  "raza": "Humano",
  "clase": "Mago",
  "elemento": "Aire",
  "atk": 80,
  "hp": 170,
  "efectos": [
   "Al ser invocado, devuelve a la mano de su dueño a un enemigo a tu elección de costo 3 o menos.",
   "**Lluvia de espadas**: al final de tu turno, hasta 2 enemigos al azar reciben 40 de daño.",
   "**Paso del vendaval**: al final de tu turno, gana Aura de Evasión hasta el final del turno rival. Cuando esquiva un golpe, generas 1 de mana, máximo 2 por turno.",
   "**Tormenta de mil hojas**: una vez por turno, en tu turno, puedes pagar 3 de mana para lanzar 6 espadas de 40 de daño a enemigos al azar. Quien reciba 3 o más queda con Quebranto por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Nahirion",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/nahirion.jpg",
  "raza": "Genio",
  "clase": "Mago",
  "elemento": "Agua",
  "atk": 50,
  "hp": 180,
  "efectos": [
   "Al ser invocado, todos tus monstruos recuperan 40 de HP.",
   "**Agua bendita**: al final de tu turno, quita 1 Maldición a uno de tus monstruos al azar.",
   "**Fuente eterna**: tus monstruos recuperan 50 % más de HP con cualquier efecto. No se acumula con otras copias.",
   "**Deseo de la cascada**: una vez por turno, en tu turno, puedes pagar 2 de mana para que un monstruo tuyo recupere todo su HP y gane Aura de Escudo Sagrado hasta el final del turno rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Raigorn",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/raigorn.jpg",
  "raza": "Bestia",
  "clase": "Cazador",
  "elemento": "Rayo",
  "atk": 80,
  "hp": 120,
  "efectos": [
   "Al ser invocado, gana Aura de Frenesí hasta el final del turno.",
   "**Melena eléctrica**: cuando recibe daño de un ataque, el atacante recibe 20 de daño.",
   "**Zarpa del trueno**: una vez por turno, cuando da un golpe crítico a un enemigo, le aplica Encadenado por 1 turno.",
   "**Salto del relámpago**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 2 de mana. Su próximo ataque de este turno es un golpe crítico seguro e ignora Provocación. Si destruye al enemigo, puede atacar 1 vez más."
  ]
 },
 {
  "nombre": "Altharion",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/altharion.jpg",
  "raza": "Ave",
  "clase": "Paladín",
  "elemento": "Luz",
  "atk": 100,
  "hp": 180,
  "efectos": [
   "Al ser invocado, gana Aura de Luz.",
   "**Descenso dorado**: una vez por turno, si destruye a un enemigo con su ataque, el daño sobrante lo recibe el jugador rival.",
   "**Vuelo del alba**: al inicio de tu turno, limpia todas sus Maldiciones y gana Aura de Protección Sagrada hasta el final del turno rival.",
   "**Espada celestial**: una vez por turno, en tu turno y antes de atacar, puedes pagar 4 de mana para causar al jugador rival daño igual al 100 % de su ATK. Este turno Altharion no puede atacar. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Zephyrak",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/zephyrak.jpg",
  "raza": "Ave",
  "clase": "Ancestral",
  "elemento": "Aire",
  "atk": 120,
  "hp": 230,
  "efectos": [
   "Al ser invocado, devuelve a la mano de su dueño a un enemigo a tu elección de costo 6 o menos.",
   "**Plumaje de tormenta**: al final de tu turno, él y tus demás monstruos de Aire ganan Aura de Evasión hasta el final del turno rival.",
   "**Ojo del huracán**: cuando un monstruo de tu campo esquiva un golpe o un enemigo vuelve a la mano de su dueño, gana 20 de ATK mientras siga en el campo, hasta 80.",
   "**Huracán absoluto**: una vez por turno, en tu turno, puedes pagar 4 de mana para devolver a la mano de su dueño hasta 2 enemigos a tu elección de costo 5 o menos y causar 60 de daño a los demás. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Velisath",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/velisath.jpg",
  "raza": "Arácnido",
  "clase": "Nigromante",
  "elemento": "Veneno",
  "atk": 70,
  "hp": 200,
  "efectos": [
   "Al ser invocado, aplica 1 Veneno y Encadenado por 1 turno a un enemigo a tu elección.",
   "**Hilos en la oscuridad**: cuando el rival invoca un monstruo, ese monstruo recibe 1 Veneno. No se acumula con otras copias.",
   "**Festín del nido**: al final de tu turno, recupera 10 de HP por cada Veneno en los enemigos, hasta 80.",
   "**Tela mortal**: una vez por turno, en tu turno, puedes pagar 3 de mana para aplicar Encadenado por 1 turno a todos los enemigos con 2 Venenos o más. Los demás reciben 2 Venenos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Skolgarth",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/skolgarth.jpg",
  "raza": "Insecto",
  "clase": "Cazador",
  "elemento": "Veneno",
  "atk": 80,
  "hp": 190,
  "efectos": [
   "Al ser invocado, aplica 2 Venenos a un enemigo a tu elección.",
   "**Caparazón segmentado**: cada golpe que recibe le causa 20 menos de daño.",
   "**Segmentos nuevos**: al final de cada turno, propio y rival, recupera 10 % de su HP máximo.",
   "**Emboscada subterránea**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar al enemigo con más Venenos daño igual al 100 % de su ATK, más 20 por cada Veneno que tenga. Luego Skolgarth gana Aura de Sigilo. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Serkator",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/serkator.jpg",
  "raza": "Arácnido",
  "clase": "Guerrero",
  "elemento": "Tierra",
  "atk": 80,
  "hp": 160,
  "efectos": [
   "Al ser invocado, aplica Agotamiento por 2 turnos a un enemigo a tu elección.",
   "**Aguijón del desierto**: una vez por turno, cuando causa daño a un enemigo con un ataque, le aplica 2 Venenos.",
   "**Sin escapatoria**: causa 30 % más de daño a enemigos con Agotamiento o Encadenado.",
   "**Cadena y cuchilla**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo daño igual al 120 % de su ATK y aplicarle Encadenado por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Nemeroth",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/nemeroth.jpg",
  "raza": "Bestia",
  "clase": "Cazador",
  "elemento": "Oscuridad",
  "atk": 100,
  "hp": 180,
  "efectos": [
   "Al ser invocado, aplica Debilidad por 1 turno a hasta 2 enemigos a tu elección.",
   "**Orbes oscuros**: al final de tu turno, lanza 2 orbes a enemigos al azar. Cada uno causa 40 de daño, o 60 si el enemigo tiene alguna Maldición.",
   "**Orgullo de la noche**: cuando destruye a un enemigo con su ataque, gana 20 de ATK mientras siga en el campo, hasta 60, y aplica Agotamiento por 1 turno a todos los enemigos.",
   "**Rugido del eclipse**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana. Disipa todas las Auras de los enemigos, les causa 80 de daño y Nemeroth puede atacar 1 vez más este turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Thalgorak",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/thalgorak.jpg",
  "raza": "Gólem",
  "clase": "Segador",
  "elemento": "Agua",
  "atk": 90,
  "hp": 190,
  "efectos": [
   "Al ser invocado, causa 70 de daño a un enemigo a tu elección y 30 a los demás.",
   "**Cuerpo de marea**: al final de tu turno, recupera 10 % de su HP máximo, o 20 % si tienes otro monstruo de Agua.",
   "**Filo de la corriente**: cuando destruye a un enemigo con su ataque, el daño sobrante lo recibe otro enemigo al azar. Si no hay otro, lo recibe el jugador rival.",
   "**Ola colosal**: una vez por turno, en tu turno, puedes pagar 3 de mana para devolver a la mano del rival todas las Reliquias de un enemigo y causarle 120 de daño, más 40 por cada Reliquia devuelta, hasta 240. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Kaldrion",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/kaldrion.jpg",
  "raza": "Autómata",
  "clase": "Paladín",
  "elemento": "Acero",
  "atk": 90,
  "hp": 240,
  "efectos": [
   "Al ser invocado y al inicio de tu turno, gana 1 Presión, hasta 5. Cada una le da 10 de ATK.",
   "**Placas ardientes**: cuando recibe daño de un ataque, gana 1 Presión. Con 3 o más, recibe 20 % menos de daño.",
   "**Vapor protector**: al final de tu turno, tu monstruo con menor porcentaje de HP gana Aura de Armadura del 30 % hasta el final del turno rival.",
   "**Válvula abierta**: una vez por turno, en tu turno, puedes gastar toda su Presión si tiene 3 o más. Por cada una, todos los enemigos reciben 30 de daño y todos tus monstruos recuperan 5 % de su HP máximo. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Lithorok",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/lithorok.jpg",
  "raza": "Gólem",
  "clase": "Berserker",
  "elemento": "Tierra",
  "atk": 70,
  "hp": 180,
  "efectos": [
   "Al ser invocado, puedes enviar 1 Reliquia de tu mano al cementerio. Si lo haces, gana 20 de ATK y 60 de HP máximo mientras siga en el campo.",
   "**Cuerpo de chatarra**: gana 10 de ATK por cada Reliquia en ambos cementerios, hasta 50.",
   "**Devorametal**: una vez por turno, cuando causa daño a un enemigo con un ataque, destruye 1 de sus Reliquias y recupera 20 % de su HP máximo.",
   "**Avalancha de chatarra**: una vez por turno, en tu turno, puedes pagar 3 de mana para lanzar 2 rocas, más 1 por cada Reliquia en ambos cementerios, hasta 6. Cada roca causa 50 de daño a un enemigo al azar. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Krisorax",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/krisorax.jpg",
  "raza": "Dinosaurio",
  "clase": "Berserker",
  "elemento": "Acero",
  "atk": 120,
  "hp": 230,
  "efectos": [
   "Al ser invocado, lanza 4 púas. Cada una causa 50 de daño a un enemigo al azar.",
   "**Corona de púas**: cuando recibe un ataque, el atacante recibe 40 de daño y Sangrado por 2 turnos. Máximo 2 veces por turno.",
   "**Piel de acero**: ningún golpe o efecto puede quitarle más de 90 HP de una vez.",
   "**Lluvia de acero**: una vez por turno, en tu turno, puedes pagar 4 de mana para lanzar 6 púas a enemigos al azar. Cada una causa 60 de daño, u 80 si el enemigo tiene Sangrado. Sin enemigos, van al jugador rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Nacarion",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/nacarion.jpg",
  "raza": "Dragón",
  "clase": "Mago",
  "elemento": "Agua",
  "atk": 100,
  "hp": 230,
  "efectos": [
   "Al ser invocado, robas 1 carta, o 2 si tienes otro monstruo de Agua.",
   "**Escamas de nácar**: la primera vez en cada turno que fuera a recibir una Maldición, la recibe un enemigo al azar en su lugar.",
   "**Canto de las profundidades**: al final de tu turno, aplica Confusión por 1 turno al enemigo con más ATK. No se acumula con otras copias.",
   "**Joya abisal**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar 120 de daño a todos los enemigos. Tus monstruos de Agua recuperan 30 % de su HP máximo y generas 1 de mana por cada enemigo destruido. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Araknyss",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/araknyss.jpg",
  "raza": "Arácnido",
  "clase": "Cazador",
  "elemento": "Veneno",
  "atk": 80,
  "hp": 140,
  "efectos": [
   "Al ser invocado, aplica 2 Venenos a un enemigo a tu elección.",
   "**Red pegajosa**: los enemigos con Veneno causan 20 % menos de daño con sus ataques. No se acumula con otras copias.",
   "**Trampa de seda**: una vez por turno, cuando un enemigo con Veneno va a atacar, antes recibe 50 de daño y 1 Veneno.",
   "**Capullo**: una vez por turno, en tu turno, puedes pagar 3 de mana para destruir a un enemigo con 3 Venenos o más. Otro enemigo al azar recibe sus Venenos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Thordrim",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/thordrim.jpg",
  "raza": "Enano",
  "clase": "Guerrero",
  "elemento": "Rayo",
  "atk": 110,
  "hp": 230,
  "efectos": [
   "Al ser invocado, causa 100 de daño a un enemigo a tu elección y le aplica Encadenado por 1 turno.",
   "**Martillos gemelos**: una vez por turno, después de atacar, golpea a otro enemigo al azar con 60 % de su ATK.",
   "**Runa del clan**: al inicio de tu turno, elige una: Tormenta (30 de ATK más hasta el final del turno), Piedra (recibe 30 % menos de daño hasta tu próximo turno) o Sangre (recupera 25 % de su HP máximo).",
   "**Trueno de la montaña**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar a un enemigo daño igual al 150 % de su ATK y aplicarle Encadenado por 1 turno. Los demás enemigos reciben el 50 % de ese daño. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Aeronyx",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/aeronyx.jpg",
  "raza": "Dragón",
  "clase": "Guerrero",
  "elemento": "Aire",
  "atk": 120,
  "hp": 240,
  "efectos": [
   "Al ser invocado, causa 100 de daño a un enemigo a tu elección.",
   "**Garras de zafiro**: sus ataques ignoran Provocación y Armadura, y no pueden ser esquivados.",
   "**Viento de caza**: una vez por turno, cuando destruye a un enemigo con su ataque, puede atacar 1 vez más y tus demás monstruos ganan Aura de Evasión hasta el final del turno rival.",
   "**Tempestad del dragón**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar a todos los enemigos daño igual al 100 % de su ATK. El daño sobrante de cada destruido lo recibe el jugador rival, hasta 150 en total. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Drosarion",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/drosarion.jpg",
  "raza": "Dragón",
  "clase": "Cazador",
  "elemento": "Natura",
  "atk": 90,
  "hp": 170,
  "efectos": [
   "Al ser invocado, aplica Encadenado por 1 turno a un enemigo a tu elección de costo 5 o menos.",
   "**Bulbos rojos**: al inicio de tu turno gana 1 Bulbo, hasta 3. Cuando recibe daño de un ataque y sobrevive, pierde 1 Bulbo y recupera 50 de HP.",
   "**Digestión**: una vez por turno, cuando destruye a un enemigo con su ataque, gana 1 Bulbo y 40 de HP máximo mientras siga en el campo, hasta 120.",
   "**Planta carnívora**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar 100 de daño a un enemigo. Si queda con 30 % de su HP o menos, lo devora: es destruido y Drosarion gana 3 Bulbos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Gorumbak",
  "tipo": "monstruo",
  "costo": 6,
  "img": "../imagenes/monstruos/gorumbak.jpg",
  "raza": "Bestia",
  "clase": "Guardián",
  "elemento": "Veneno",
  "atk": 50,
  "hp": 330,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación y Aura Tóxica hasta el final del turno rival.",
   "**Lomo de hongos**: cuando recibe daño de un ataque, un enemigo al azar recibe 1 Veneno. Máximo 3 veces por turno.",
   "**Guardián del claro**: una vez por turno, cuando un ataque fuera a destruir a otro de tus monstruos, Gorumbak recibe ese golpe en su lugar, con 30 % menos de daño.",
   "**Estallido de esporas**: una vez por turno, en tu turno, puedes pagar 3 de mana. Los enemigos que ya tenían Veneno reciben 80 de daño y luego todos los enemigos reciben 2 Venenos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Rakauro",
  "tipo": "monstruo",
  "costo": 3,
  "img": "../imagenes/monstruos/rakauro.jpg",
  "raza": "Humano",
  "clase": "Berserker",
  "elemento": "Natura",
  "atk": 80,
  "hp": 130,
  "efectos": [
   "Al ser invocado, gana 20 de ATK hasta el final del turno por cada otro monstruo de Natura en tu campo, hasta 60.",
   "**Raíz firme**: con 50 % de su HP o más recibe 20 % menos de daño. Con menos, causa 30 % más de daño.",
   "**Tatuajes vivos**: cuando sobrevive a un ataque, gana 20 de ATK mientras siga en el campo, hasta 60.",
   "**Barrido del gran árbol**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana. Su próximo ataque de este turno golpea a todos los enemigos con 80 % de su ATK y les aplica Debilidad por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Carmesius",
  "tipo": "monstruo",
  "costo": 9,
  "img": "../imagenes/monstruos/carmesius.jpg",
  "raza": "Vampiro",
  "clase": "Nigromante",
  "elemento": "Oscuridad",
  "atk": 100,
  "hp": 250,
  "efectos": [
   "Al ser invocado, revive a un monstruo a tu elección de costo 3 o menos de tu cementerio con 50 % de su HP.",
   "**Libro de sangre**: cuando un monstruo de cualquier campo es destruido, tú y Carmesius recuperan 30 HP. Máximo 3 veces por turno.",
   "**Pacto carmesí**: una vez por turno, en tu turno, puedes perder 60 HP para robar 1 carta y generar 2 de mana. No se acumula con otras copias.",
   "**Llamado carmesí**: una vez por turno, en tu turno, puedes pagar 4 de mana para revivir en tu campo 1 monstruo de cada cementerio, de costo 6 o menos y que no sea Deidad, con 50 % de su HP y Aura de Vampirismo por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Calderyx",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/calderyx.jpg",
  "raza": "Reptil",
  "clase": "Ancestral",
  "elemento": "Fuego",
  "atk": 100,
  "hp": 200,
  "efectos": [
   "Al ser invocado, aplica Quemadura por 2 turnos al enemigo con más ATK y gana Aura de Fuego por 2 turnos.",
   "**Cuerpo de lava**: cuando un enemigo pierde HP por Quemadura, Calderyx recupera 30 de HP.",
   "**Última erupción**: cuando es destruido, causa 100 de daño a todos los enemigos y les aplica Quemadura por 2 turnos.",
   "**Anillo de magma**: una vez por turno, en tu turno, puedes pagar 4 de mana. Cada enemigo con Quemadura pierde 40 % de su HP máximo, hasta 160. Luego todos los enemigos reciben Quemadura por 2 turnos. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Halkyron",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/halkyron.jpg",
  "raza": "Autómata",
  "clase": "Cazador",
  "elemento": "Fuego",
  "atk": 90,
  "hp": 160,
  "efectos": [
   "Al ser invocado, lanza 3 misiles a enemigos al azar. Cada uno causa 40 de daño.",
   "**Mira térmica**: tiene 20 % más de probabilidad de golpe crítico, o 50 % más contra enemigos con Quemadura.",
   "**Escuadrón de apoyo**: cuando otro de tus monstruos ataca a un enemigo, Halkyron le lanza 1 misil de 40 de daño. Máximo 3 veces por turno. No se acumula con otras copias.",
   "**Bombardeo**: una vez por turno, en tu turno, puedes pagar 3 de mana para lanzar 5 misiles a enemigos al azar. Cada uno causa 50 de daño y Quemadura por 2 turnos. Sin enemigos, van al jugador rival. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Corvenath",
  "tipo": "monstruo",
  "costo": 4,
  "img": "../imagenes/monstruos/corvenath.jpg",
  "raza": "No Muerto",
  "clase": "Asesino",
  "elemento": "Oscuridad",
  "atk": 80,
  "hp": 140,
  "efectos": [
   "Al ser invocado, causa 50 de daño a un enemigo a tu elección, o 100 si hay 3 o más monstruos en tu cementerio.",
   "**Alas de la cripta**: causa 30 % más de daño a enemigos con menor porcentaje de HP que él.",
   "**Sin descanso**: una vez por duelo, en tu turno, si está en tu cementerio, puedes pagar 2 de mana para revivirlo con 50 % de su HP.",
   "**Juicio descarnado**: una vez por turno, al inicio de tu fase de batalla, puedes pagar 3 de mana. Su próximo ataque de este turno ignora Provocación y tiene 20 de ATK más por cada monstruo en tu cementerio, hasta 100. Si destruye al enemigo, Corvenath recupera todo su HP. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Quelodron",
  "tipo": "monstruo",
  "costo": 7,
  "img": "../imagenes/monstruos/quelodron.jpg",
  "raza": "Reptil",
  "clase": "Guardián",
  "elemento": "Agua",
  "atk": 60,
  "hp": 350,
  "efectos": [
   "Al ser invocado, gana Aura de Provocación y Aura de Espinas hasta el final del turno rival.",
   "**Caparazón de tormenta**: recibe 10 % menos de daño por cada monstruo en el campo rival, hasta 40 %.",
   "**Marejada de púas**: una vez por turno, cuando recibe daño de un ataque y sobrevive, todos los enemigos reciben 40 de daño.",
   "**Caída del coloso**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar a todos los enemigos daño igual al 30 % del HP máximo de Quelodron, hasta 160, y aplicarles Agotamiento por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Tauroskar",
  "tipo": "monstruo",
  "costo": 5,
  "img": "../imagenes/monstruos/tauroskar.jpg",
  "raza": "Bestia",
  "clase": "Berserker",
  "elemento": "Hielo",
  "atk": 100,
  "hp": 170,
  "efectos": [
   "Al ser invocado, aplica Congelación por 1 turno al enemigo con más ATK.",
   "**Furia del invierno**: gana 20 de ATK por cada enemigo con Congelación, hasta 60.",
   "**Cadenas rotas**: una vez por turno, cuando destruye a un enemigo con su ataque, aplica Congelación por 1 turno a otro enemigo al azar y puede atacar 1 vez más.",
   "**Hacha del alud**: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo daño igual al 120 % de su ATK. Si tenía Congelación, los demás enemigos reciben la mitad de ese daño y Congelación por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Leviatrón",
  "tipo": "monstruo",
  "costo": 8,
  "img": "../imagenes/monstruos/leviatron.jpg",
  "raza": "Autómata",
  "clase": "Cazador",
  "elemento": "Acero",
  "atk": 120,
  "hp": 220,
  "efectos": [
   "Al ser invocado, causa 60 de daño a todos los enemigos.",
   "**Mandíbula hidráulica**: sus ataques causan 40 % más de daño a los enemigos con 50 % de su HP o menos.",
   "**Reactor abisal**: una vez por turno, cuando destruye a un enemigo con su ataque, generas 2 de mana y recupera 20 % de su HP máximo.",
   "**Rayo del abismo**: una vez por turno, en tu turno, puedes pagar 4 de mana para causar 200 de daño a un enemigo. Si lo destruye, el jugador rival recibe el daño sobrante, hasta 100. Si sobrevive, le aplica Encadenado por 1 turno. No se acumula con otras copias."
  ]
 },
 {
  "nombre": "Magnastorm",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/magnastorm.jpg",
  "efectos": [
   "El portador gana 10 de ATK, más 10 de ATK por cada monstruo en el campo rival.",
   "Si el portador es de Fuego y hay 2 o más enemigos, puede atacar a todos a la vez. El 150 % de su ATK se reparte en partes iguales entre ellos.",
   "Al inicio de tu fase de batalla, si el portador tiene una Maldición, puedes consumirla. Si lo haces, todos sus ataques de este turno son críticos.",
   "Una vez por partida, si esta carta está en tu cementerio cuando uno de tus monstruos es destruido, puedes equiparla a otro monstruo de tu campo sin pagar mana. Si lo haces, generas 5 de mana."
  ]
 },
 {
  "nombre": "Squegox",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/squegox.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Cuando destruye a un enemigo con su ataque, generas 2 de mana. Máximo 2 veces por turno.",
   "Cuando el portador causa daño a un enemigo con un ataque, tiene 60 % de probabilidad de aplicarle Encadenado.",
   "Si el portador fuera a ser destruido, puedes destruir esta carta en su lugar. El portador se cura 30 % de su HP máximo.",
   "Al final de tu fase de batalla, si el rival controla 2 o más monstruos con Encadenado, puedes robar 3 cartas y luego descartar 1. Si descartas una Reliquia o un Hechizo, destruyes un monstruo rival a tu elección."
  ]
 },
 {
  "nombre": "Frostward",
  "tipo": "reliquia",
  "costo": 5,
  "img": "../imagenes/reliquias/frostward.jpg",
  "efectos": [
   "El portador recibe 25 % menos de daño. La primera vez que recibe un ataque en cada turno, aplica Congelación al atacante por 2 turnos.",
   "Mientras el portador tenga menos de 50 % de su HP, sus ataques aplican Congelación al objetivo por 1 turno.",
   "Cuando un enemigo recibe Congelación por cualquier medio, el portador se cura 15 % de su HP máximo. Máximo 2 veces por turno.",
   "Al inicio del turno rival, el portador gana Aura de Provocación y Aura Gélida hasta el final de ese turno."
  ]
 },
 {
  "nombre": "Fuerza Nebular",
  "tipo": "reliquia",
  "costo": 1,
  "img": "../imagenes/reliquias/fuerza-nebular.jpg",
  "efectos": [
   "El portador gana 20 % de probabilidad de golpe crítico.",
   "Si esta carta es descartada de tu mano al cementerio, puedes equiparla a un monstruo de tu campo sin pagar mana. Si lo haces, robas 1 carta.",
   "Cuando el portador acierta un golpe crítico, generas 2 de mana. Máximo 2 veces por turno.",
   "Una vez por turno, cuando el portador acierta un golpe crítico, puede atacar 2 veces directamente al jugador rival con 50 % de su ATK. Estos ataques no pueden ser críticos."
  ]
 },
 {
  "nombre": "Zafragor",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/zafragor.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Al equiparse, Zafragor gana 1 Cristal, y otro cada vez que el portador causa daño a un enemigo con un ataque, hasta 5. Cada Cristal da 10 de ATK más.",
   "Garra rompeauras: una vez por turno, antes de que el portador ataque a un enemigo, le quita 1 Aura a tu elección.",
   "Agarre glacial: una vez por turno, en tu turno, puedes consumir 3 Cristales para causar 100 de daño a un enemigo y aplicarle Congelación por 2 turnos.",
   "Con 5 Cristales, el portador ataca 1 vez más por turno. Si el portador es destruido, puedes equipar Zafragor a otro monstruo de tu campo sin pagar mana, con todos sus Cristales."
  ]
 },
 {
  "nombre": "Malakrath",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/malakrath.jpg",
  "efectos": [
   "El portador gana 30 de ATK. Al final de tu turno, pierde 10 % de su HP máximo, sin bajar de 10 HP.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Putrefacción por 2 turnos. El portador causa 20 % más de daño a los enemigos con Putrefacción.",
   "Festín: cuando el portador destruye a un enemigo con su ataque, recupera 30 % de su HP máximo y el jugador rival pierde HP igual al 30 % del HP máximo del monstruo destruido.",
   "Ojo del tirano: una vez por turno, en tu turno, puedes pagar 2 de mana para aplicar Posesión a un enemigo. En su próximo turno, atacará a uno de sus propios aliados."
  ]
 },
 {
  "nombre": "Verdanix",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/verdanix.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Cuando causa daño a un enemigo con un ataque, tú recuperas 30 HP y tu monstruo con menor porcentaje de HP recupera 10 % de su HP máximo. Máximo 2 veces por turno.",
   "Al final de tu turno, el portador gana Aura de Evasión hasta el final del turno rival. Si es de Natura o Aire, otro aliado al azar también la gana.",
   "Savia: en tu turno, cuando uno de tus monstruos recupera HP, generas 1 de mana. Máximo 2 veces por turno.",
   "Danza de hojas: una vez por turno, después de que el portador ataque, lanza 3 hojas a enemigos al azar con 30 % de su ATK cada una. Si el portador es de Natura, lanza 5. Sin enemigos, van al jugador rival."
  ]
 },
 {
  "nombre": "Magmaryx",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/magmaryx.jpg",
  "efectos": [
   "El portador gana 20 de ATK. Cuando causa daño a un enemigo con un ataque, le aplica Quemadura por 2 turnos.",
   "Los ataques del portador causan 25 % más de daño a los enemigos con Quemadura.",
   "Latigazo: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, otros 2 enemigos al azar reciben 50 % de ese daño y Quemadura por 2 turnos.",
   "Erupción: una vez por turno, en tu turno, puedes pagar 2 de mana. Cada enemigo con Quemadura recibe daño igual al 25 % de su HP máximo y el jugador rival recibe 40 por cada uno."
  ]
 },
 {
  "nombre": "Voltaryon",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/voltaryon.jpg",
  "efectos": [
   "El portador gana 10 de ATK y 15 % de probabilidad de golpe crítico.",
   "Cuando el portador daña a un enemigo con un golpe crítico, el disco rebota: otro enemigo al azar recibe 60 % de ese daño. Si no hay otro, lo recibe el jugador rival. Máximo 2 veces por turno.",
   "Una vez por turno, en tu turno, cuando el portador hace un golpe crítico, robas 1 carta.",
   "El primer ataque del portador en cada uno de tus turnos es un golpe crítico seguro. Si daña a un enemigo, le aplica Encadenado."
  ]
 },
 {
  "nombre": "Umbrakar",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/umbrakar.jpg",
  "efectos": [
   "El portador gana 20 de ATK. Una vez por turno, cuando causa daño a un enemigo con un ataque, le robas 1 de mana al rival.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Silencio por 1 turno.",
   "Una vez por turno, cuando el portador destruye a un enemigo con su ataque, el rival descarta 1 carta al azar.",
   "Tajo del vacío: una vez por turno, su ataque a un enemigo ignora Evasión, Escudo Sagrado y Armadura, y si lo destruye, el daño sobrante lo recibe el jugador rival."
  ]
 },
 {
  "nombre": "Hemorrath",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/hemorrath.jpg",
  "efectos": [
   "El portador gana 20 de ATK. Cuando causa daño a un enemigo con un ataque, le aplica Sangrado por 2 turnos.",
   "Cuando el portador causa daño a un enemigo con un ataque, el portador y tú recuperan HP igual al 20 % de ese daño.",
   "El portador gana 10 de ATK más por cada monstruo en ambos cementerios, hasta 50.",
   "Ejecución: una vez por turno, si el ataque del portador deja a un enemigo con 30 % de su HP máximo o menos, lo destruye."
  ]
 },
 {
  "nombre": "Solferis",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/solferis.jpg",
  "efectos": [
   "El portador gana 20 de ATK. Al final de tu turno, gana Aura de Fuego hasta el final del turno rival.",
   "Al final de tu turno, el portador recupera 15 % de su HP máximo y limpias 1 de sus Maldiciones.",
   "Renacer: si el portador fuera a ser destruido, puedes destruir esta carta en su lugar. El portador recupera 50 % de su HP máximo.",
   "Al renacer, causa 100 de daño a todos los enemigos y les aplica Quemadura por 2 turnos. La primera vez en cada duelo, Solferis no es destruida."
  ]
 },
 {
  "nombre": "Drakzar",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/drakzar.jpg",
  "efectos": [
   "El portador gana 20 de ATK, o 40 si es un Dragón.",
   "Hojas gemelas: una vez por turno, después de que el portador ataca, da un segundo golpe con 40 % de su ATK.",
   "El segundo golpe funciona en todos sus ataques. Además, cuando el portador destruye a un enemigo con su ataque, gana Aura de Furia hasta el final del turno.",
   "El segundo golpe pasa a 80 % de su ATK y puede ser un golpe crítico."
  ]
 },
 {
  "nombre": "Heliondra",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/heliondra.jpg",
  "efectos": [
   "El portador gana 20 de ATK y dispara a distancia: sus ataques no activan Contraataque ni las Auras de Fuego, Espinas, Tóxica y Gélida.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, el jugador rival recibe 40 % de ese daño.",
   "Disparo solar: una vez por turno, en tu turno, puedes pagar 1 de mana para causar 90 de daño a un enemigo. Si es de Oscuridad o No Muerto, causa 180.",
   "El portador ataca 1 vez más por turno y causa 50 % más de daño a los enemigos con todo su HP."
  ]
 },
 {
  "nombre": "Azurfang",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/azurfang.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Una vez por turno, en tu turno, al equiparse robas 1 carta.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, generas 1 de mana.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, disipa todas sus Auras.",
   "Resaca: una vez por turno, en tu turno, puedes pagar 2 de mana para devolver a la mano a un enemigo de costo 5 o menos."
  ]
 },
 {
  "nombre": "Chronaris",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/chronaris.jpg",
  "efectos": [
   "Al inicio de tu turno, generas 1 de mana.",
   "Al inicio de tu turno, limpia todas las Maldiciones del portador.",
   "Una vez por turno, cuando lanzas un Hechizo, robas 1 carta.",
   "Rebobinar: una vez por turno, en tu turno, puedes pagar 2 de mana para recuperar a tu mano 1 Hechizo de tu cementerio."
  ]
 },
 {
  "nombre": "Lumenario",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/lumenario.jpg",
  "efectos": [
   "Al final de tu turno, tú recuperas 30 HP y todos tus monstruos recuperan 5 % de su HP máximo.",
   "Al equiparse, el portador gana Aura de Protección Sagrada por 2 turnos.",
   "Bendición: una vez por turno, en tu turno, puedes pagar 1 de mana para dar Aura de Escudo Sagrado a un monstruo de tu campo.",
   "Plegaria: una vez por turno, en tu turno, puedes pagar 3 de mana para revivir un monstruo de costo 5 o menos de tu cementerio con 50 % de su HP."
  ]
 },
 {
  "nombre": "Grimnox",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/grimnox.jpg",
  "efectos": [
   "Cuando lanzas un Hechizo, un enemigo al azar recibe 40 de daño. Máximo 2 veces por turno.",
   "El primer Hechizo que lanzas en cada turno cuesta 1 menos.",
   "Tus Hechizos causan 30 % más de daño a los monstruos.",
   "Página prohibida: una vez por turno, en tu turno, puedes pagar 2 de mana para aplicar Silencio, Quebranto y Putrefacción a un enemigo por 2 turnos."
  ]
 },
 {
  "nombre": "Astramor",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/astramor.jpg",
  "efectos": [
   "Al equiparse y al final de tu turno, el portador gana Aura de Armadura igual al 20 % de su HP máximo hasta el final del turno rival.",
   "El portador recibe 20 % menos de daño.",
   "Al final de tu turno, el portador gana Aura de Contraataque hasta el final del turno rival.",
   "Al final de tu turno, el portador gana Aura de Escudo Sagrado. Mientras esté en el campo, tus demás monstruos reciben 15 % menos de daño."
  ]
 },
 {
  "nombre": "Valkirius",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/valkirius.jpg",
  "efectos": [
   "El portador gana 20 % de ATK por cada monstruo del enemigo, pero al final del turno pierde 20 de HP.",
   "Cuando el portador destruye a un enemigo con su ataque, recupera 40 HP.",
   "Runas de sangre: al final de tu turno, cada enemigo recibe 30 de daño.",
   "Al inicio de tu fase de batalla, si hay 3 enemigos o más, el portador ataca 1 vez más en este turno y sus ataques causan 25 % más de daño."
  ]
 },
 {
  "nombre": "Egidion",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/egidion.jpg",
  "efectos": [
   "1 vez por turno, el portador no recibe daño del primer ataque. Si el portador es destruido, devuelve esta carta a tu mazo y barájalo.",
   "Cuando Egidion evita el daño de un ataque, el atacante recibe 40 de daño.",
   "Cuando Egidion evita el daño de un ataque enemigo, aplica Encadenado al atacante hasta el final de su próximo turno.",
   "Tres escudos: al final de tu turno, hasta 2 de tus demás monstruos, a tu elección, ganan Aura de Escudo Sagrado hasta el final del turno rival."
  ]
 },
 {
  "nombre": "Zodiarys",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/zodiarys.jpg",
  "efectos": [
   "Al inicio del turno del rival, el portador puede ganar Aura de Contraataque o Aura de Sigilo (solo 1 de las dos).",
   "Si eliges Contraataque, el portador recibe 25 % menos de daño en ese turno. Si eliges Sigilo, recupera 15 % de su HP máximo.",
   "Al inicio de tu turno, generas 1 de mana y el portador gana 20 de ATK hasta el final del turno.",
   "Alineación: otro de tus monstruos, a tu elección, también puede ganar una de las dos Auras, con el beneficio de la Rara. El Contraataque que da Zodiarys causa 50 % más de daño."
  ]
 },
 {
  "nombre": "Hidrolanza",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/hidrolanza.jpg",
  "efectos": [
   "Al final de tu fase de batalla, el portador gana 10 % de ATK por cada monstruo de Agua en tu campo, hasta 100 %. Si el portador es de Agua, el daño que cause a un enemigo con un ataque también lo recibe el jugador rival.",
   "Punta perforante: los ataques del portador ignoran Escudo Sagrado y Armadura.",
   "Marea creciente: el portador también gana el aumento de ATK de la Común al inicio de tu fase de batalla.",
   "Torbellino: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, los demás enemigos reciben 50 % de ese daño. Si el portador es de Agua, reciben 100 %."
  ]
 },
 {
  "nombre": "Vulkathar",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/vulkathar.jpg",
  "efectos": [
   "El portador gana 20 de ATK, y 10 más por cada 20 % de HP que le falte, hasta 40.",
   "Golpe demoledor: los ataques del portador causan 40 % más de daño a los enemigos con más HP que él.",
   "Última furia: una vez por duelo, si el portador fuera a ser destruido, queda con 10 HP y gana Aura de Furia hasta el final de tu próximo turno.",
   "Runas desatadas: una vez por turno, en tu turno, el portador puede perder 30 % de su HP máximo, sin bajar de 10 HP, para causar a todos los enemigos daño igual al 75 % de su ATK."
  ]
 },
 {
  "nombre": "Dravoltar",
  "tipo": "reliquia",
  "costo": 5,
  "img": "../imagenes/reliquias/dravoltar.jpg",
  "efectos": [
   "El portador gana 20 de ATK. Al final de tu turno, dispara a un enemigo al azar y le causa 40 de daño. Sin enemigos, lo recibe el jugador rival.",
   "Cada disparo tiene 50 % de probabilidad de aplicar Encadenado al enemigo.",
   "Ráfaga: dispara 3 veces en lugar de 1, o 4 si el portador es de Rayo o Dragón.",
   "Cañón de tormenta: una vez por turno, en tu turno, puedes pagar 3 de mana para causar 200 de daño a un enemigo. Si lo destruye, el daño sobrante lo recibe el jugador rival."
  ]
 },
 {
  "nombre": "Nocthyra",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/nocthyra.jpg",
  "efectos": [
   "El portador gana 10 de ATK por cada otro monstruo en tu campo.",
   "Decreto: al final de tu turno, aplica Agotamiento por 1 turno al enemigo con más ATK.",
   "Tributo: una vez por turno, cuando otro monstruo de tu campo es destruido, robas 1 carta.",
   "Soberanía: una vez por turno, en tu turno, puedes pagar 3 de mana para tomar el control de un enemigo de costo 4 o menos y sin Reliquias hasta el final del turno. Puede atacar."
  ]
 },
 {
  "nombre": "Ignisar",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/ignisar.jpg",
  "efectos": [
   "El portador gana 30 de ATK. Al final de tu turno, pierdes 20 HP.",
   "Cuando pierdes HP por Ignisar, todos los enemigos reciben 30 de daño.",
   "Pacto ardiente: una vez por turno, en tu turno, puedes perder 50 HP para generar 2 de mana.",
   "Precio final: una vez por duelo, si tus HP fueran a llegar a 0, quedas con 100 HP e Ignisar es destruida."
  ]
 },
 {
  "nombre": "Aetherion",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/aetherion.jpg",
  "efectos": [
   "Al equiparse, gana 1 Gota, y otra cada vez que lanzas un Hechizo o equipas otra Reliquia, hasta 5. Cada Gota da 10 de ATK al portador.",
   "Una vez por turno, en tu turno, puedes consumir 2 Gotas para generar 2 de mana.",
   "Una vez por turno, en tu turno, puedes consumir 3 Gotas para robar 2 cartas.",
   "Tormenta embotellada: una vez por turno, en tu turno, puedes consumir 5 Gotas para causar 150 de daño a todos los enemigos."
  ]
 },
 {
  "nombre": "Esmeryn",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/esmeryn.jpg",
  "efectos": [
   "El portador gana 40 de HP máximo. Al inicio de tu turno, recupera 10 % de su HP máximo, o 20 % si es de Natura.",
   "Brote: cuando el portador recupera HP, gana 10 de ATK mientras lleve a Esmeryn, hasta 40.",
   "Savia dura: al final de tu turno, el portador gana Aura de Armadura igual al 20 % de su HP máximo hasta el final del turno rival. Si es de Natura, otro de tus monstruos también.",
   "Semilla de vida: una vez por turno, si el portador es destruido, invocas sin pagar mana un monstruo a tu elección de costo 4 o menos de tu mazo."
  ]
 },
 {
  "nombre": "Glacivorn",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/glacivorn.jpg",
  "efectos": [
   "El portador gana 20 de ATK y causa 30 % más de daño a los enemigos con Congelación.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Congelación por 1 turno.",
   "Astillas de hielo: cuando el portador daña con un ataque a un enemigo con Congelación, los demás enemigos reciben 50 % de ese daño. Máximo 2 veces por turno.",
   "Golpe de ventisca: una vez por turno, cuando el portador destruye con su ataque a un enemigo con Congelación, gana 20 de ATK mientras lleve a Glacivorn, hasta 80, y puede atacar 1 vez más."
  ]
 },
 {
  "nombre": "Garrakesh",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/garrakesh.jpg",
  "efectos": [
   "El portador gana 20 de ATK y 40 de HP máximo.",
   "Espíritu cazador: una vez por turno, después de que el portador ataque, el espíritu golpea a un enemigo al azar con 50 % del ATK del portador y le aplica Sangrado por 2 turnos.",
   "Los enemigos con Sangrado no pueden recuperar HP y reciben 20 % más de daño del portador.",
   "Bestia liberada: una vez por turno, en tu turno, puedes pagar 3 de mana para que el espíritu cause a todos los enemigos daño igual al 60 % del ATK del portador. Si el portador es destruido, lo hace gratis con 100 %."
  ]
 },
 {
  "nombre": "Requiax",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/requiax.jpg",
  "efectos": [
   "El portador gana 20 de ATK. Al equiparse, carga 2 Balas. Al inicio de tu turno carga 1 más, hasta 6.",
   "Disparo espectral: en tu turno, puedes gastar 1 Bala para causar 40 de daño a un enemigo. Máximo 2 veces por turno.",
   "Cuando un monstruo de cualquier campo es destruido, carga 1 Bala. Si el portador es de Oscuridad o No Muerto, el Disparo espectral causa 60 de daño.",
   "Tambor del juicio: una vez por turno, en tu turno, puedes gastar todas tus Balas si tienes 4 o más. Cada una causa 60 de daño a un enemigo al azar. Sin enemigos, van al jugador rival."
  ]
 },
 {
  "nombre": "Corsarion",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/corsarion.jpg",
  "efectos": [
   "El portador gana 20 de ATK, o 30 si es de Agua.",
   "Abordaje: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le roba 1 Aura al azar.",
   "Una vez por turno, cuando el portador destruye a un enemigo con su ataque, robas 1 carta y generas 1 de mana.",
   "Botín fantasma: una vez por turno, en tu turno, puedes pagar 3 de mana para causar 100 de daño a un enemigo y robarle 1 Reliquia, que se equipa al portador. Si no tiene Reliquias, recibe 160 de daño."
  ]
 },
 {
  "nombre": "Sangralyr",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/sangralyr.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Al final de tu turno, todos los enemigos reciben 30 de daño.",
   "Nota de sangre: al final de tu turno, recuperas 20 HP por cada enemigo dañado por Sangralyr.",
   "Melodía hipnótica: una vez por turno, en tu turno, puedes pagar 2 de mana para aplicar Confusión por 1 turno a un enemigo.",
   "Última canción: una vez por turno, en tu turno, puedes perder 80 HP para causar 100 de daño a todos los enemigos. Por cada uno destruido recuperas 60 HP y robas 1 carta, hasta 2 cartas."
  ]
 },
 {
  "nombre": "Kristalyon",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/kristalyon.jpg",
  "efectos": [
   "El portador gana 10 de ATK y 10 % de probabilidad de golpe crítico.",
   "Cuando el portador acierta un golpe crítico, gana 1 Fragmento, hasta 3. Cada uno da 10 de ATK y 10 % más de probabilidad de golpe crítico.",
   "Descarga: una vez por turno, cuando el portador acierta un golpe crítico a un enemigo, los demás enemigos reciben 40 de daño.",
   "Cristal inestable: una vez por turno, al inicio de tu fase de batalla, puedes gastar 3 Fragmentos. Este turno el portador ataca 1 vez más y todos sus golpes son críticos."
  ]
 },
 {
  "nombre": "Desideris",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/desideris.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Al equiparse, generas 1 de mana.",
   "Al final de tu turno, si te queda 1 de mana o más, el portador gana Aura de Evasión hasta el final del turno rival.",
   "Una vez por turno, cuando el portador esquiva un golpe o un enemigo vuelve a la mano, robas 1 carta.",
   "Tres deseos: una vez por turno, en tu turno, puedes pagar 2 de mana y elegir 1: robar 2 cartas, recuperar 100 HP o causar 100 de daño a un enemigo. No puedes repetir el deseo del turno anterior."
  ]
 },
 {
  "nombre": "Basilyth",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/basilyth.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Cuando causa daño a un enemigo con un ataque, le aplica 1 Veneno.",
   "El portador causa 10 % más de daño por cada Veneno que tenga el enemigo, hasta 50 %.",
   "Muda de piel: una vez por turno, en tu turno, puedes quitar 2 Venenos a un enemigo para que el portador recupere 30 % de su HP máximo y limpie todas sus Maldiciones.",
   "Mirada del basilisco: una vez por turno, en tu turno, puedes pagar 3 de mana para aplicar 2 Venenos a todos los enemigos. Los que lleguen a 4 o más reciben Encadenado por 1 turno."
  ]
 },
 {
  "nombre": "Regalux",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/regalux.jpg",
  "efectos": [
   "El portador gana 20 de ATK y causa 30 % más de daño a los enemigos de Oscuridad, Demonios y No Muertos.",
   "Cuando el portador causa daño a un enemigo con un ataque, otro de tus monstruos al azar recupera 40 HP. Máximo 2 veces por turno.",
   "Orden del rey: al inicio de tu fase de batalla, tus demás monstruos ganan 10 de ATK hasta el final del turno, o 20 si el portador es de Luz o Acero.",
   "Estallido real: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, los demás enemigos reciben 50 de daño y pierden todas sus Auras."
  ]
 },
 {
  "nombre": "Atenkar",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/atenkar.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Al final de tu turno gana 1 Brasa, hasta 4. Cada Brasa da 10 de ATK.",
   "Al final de tu turno, el enemigo con más HP recibe 40 de daño y Quemadura por 2 turnos.",
   "Amanecer: al inicio de tu turno, el portador recupera 10 % de su HP máximo y limpia 1 de sus Maldiciones.",
   "Fragmento del sol: una vez por turno, en tu turno, puedes pagar 3 de mana para causar a un enemigo daño igual al 100 % del ATK del portador, más 20 por cada Brasa. Los demás enemigos reciben Quemadura por 2 turnos."
  ]
 },
 {
  "nombre": "Nemoralis",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/nemoralis.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Al final de tu turno, recupera 10 % de su HP máximo.",
   "Al final de tu turno, el portador gana Aura de Espinas hasta el final del turno rival.",
   "Cuando un enemigo recibe Sangrado, tu monstruo con menor porcentaje de HP recupera 40 HP. Máximo 2 veces por turno.",
   "Raíces del anillo: una vez por turno, en tu turno, puedes pagar 2 de mana para causar 80 de daño a un enemigo. Si tiene Sangrado, también recibe Encadenado por 1 turno."
  ]
 },
 {
  "nombre": "Quebramar",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/quebramar.jpg",
  "efectos": [
   "El portador gana 20 de ATK.",
   "Los ataques del portador ignoran Armadura y causan 20 % más de daño a los enemigos con Reliquias.",
   "Una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Agotamiento por 2 turnos.",
   "Tesoro hundido: una vez por turno, cuando el portador destruye a un enemigo con su ataque, recuperas a tu mano 1 Reliquia de tu cementerio y generas 1 de mana."
  ]
 },
 {
  "nombre": "Skaldryx",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/skaldryx.jpg",
  "efectos": [
   "El portador gana 20 de ATK, o 30 si es Dragón o Cazador.",
   "Flecha doble: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Quemadura por 2 turnos. Si ya la tenía, le aplica Congelación por 1 turno.",
   "Cuerda de relámpago: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, otros 2 enemigos al azar reciben 60 % de ese daño.",
   "Aliento del arco: una vez por turno, en tu turno, puedes pagar 3 de mana para disparar 5 flechas a enemigos al azar, o 7 si el portador es Dragón o Cazador. Cada una causa 40 % del ATK del portador. Sin enemigos, van al jugador rival."
  ]
 },
 {
  "nombre": "Vendavia",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/vendavia.jpg",
  "efectos": [
   "El portador gana 10 de ATK. Al equiparse, gana Aura de Evasión por 2 turnos.",
   "Paso ligero: el portador puede atacar a cualquier enemigo, aunque otro tenga Aura de Provocación.",
   "Una vez por turno, cuando el portador destruye a un enemigo con su ataque, gana Aura de Sigilo al final de ese turno.",
   "Salto del vendaval: una vez por turno, en tu turno, puedes pagar 2 de mana para que el portador cause al jugador rival daño igual al 70 % de su ATK, sin gastar su ataque."
  ]
 },
 {
  "nombre": "Belikorn",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/belikorn.jpg",
  "efectos": [
   "El portador gana 20 de ATK y 20 de HP máximo.",
   "Embestida: el primer ataque del portador en cada turno causa 30 % más de daño.",
   "Grito de guerra: una vez por turno, cuando el portador destruye a un enemigo con su ataque, tus demás monstruos ganan 20 de ATK hasta el final del turno.",
   "Último en pie: mientras el rival tenga más monstruos que tú, el portador no puede recibir Maldiciones de Control y ataca 1 vez más por turno."
  ]
 },
 {
  "nombre": "Pavorak",
  "tipo": "reliquia",
  "costo": 2,
  "img": "../imagenes/reliquias/pavorak.jpg",
  "efectos": [
   "El portador gana 50 de HP máximo.",
   "Púas de guerra: cuando el portador recibe daño de un ataque, el atacante recibe 30 de daño.",
   "Al final de tu turno, el portador gana Aura de Provocación hasta el final del turno rival y recupera 10 % de su HP máximo.",
   "Furia escarlata: una vez por turno, en tu turno, puedes pagar 2 de mana para causar a un enemigo daño igual al HP que le falta al portador, hasta 200."
  ]
 },
 {
  "nombre": "Jaderon",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/jaderon.jpg",
  "efectos": [
   "El portador gana 60 de HP máximo.",
   "Jade vivo: al final de cada turno, propio y rival, el portador recupera 20 de HP, o 40 si es Dragón o de Natura.",
   "Sello de jade: una vez por turno, cuando el portador fuera a recibir una Maldición, no la recibe y gana Aura de Armadura del 30 % hasta el final del turno rival.",
   "Orden del general: una vez por turno, en tu turno, puedes pagar 3 de mana. Todos tus monstruos ganan Aura de Armadura del 30 % hasta el final del turno rival y un enemigo a tu elección recibe daño igual al 40 % del HP máximo del portador, hasta 160."
  ]
 },
 {
  "nombre": "Behemor",
  "tipo": "reliquia",
  "costo": 4,
  "img": "../imagenes/reliquias/behemor.jpg",
  "efectos": [
   "El portador gana 20 de ATK, o 30 si es Demonio o de Fuego.",
   "Filo ardiente: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Quemadura por 2 turnos. Si ya la tenía, recibe 50 de daño.",
   "Fuego voraz: una vez por turno, cuando el portador destruye a un enemigo con su ataque, los demás enemigos reciben 60 de daño y el portador recupera 20 % de su HP máximo.",
   "Ofrenda infernal: una vez por turno, en tu turno y antes de atacar, puedes sacrificar otro monstruo tuyo. El portador gana el 50 % del ATK de ese monstruo mientras lleve a Behemor, hasta 100 en total, y este turno ataca 1 vez más."
  ]
 },
 {
  "nombre": "Zarcelion",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/zarcelion.jpg",
  "efectos": [
   "El portador gana 10 de ATK, o 30 si es Mago o de Natura.",
   "Savia antigua: una vez por turno, cuando lanzas un Hechizo, tu monstruo con menor porcentaje de HP recupera 60 de HP.",
   "Raíces de sombra: una vez por turno, cuando el portador causa daño a un enemigo con un ataque, le aplica Encadenado por 1 turno.",
   "Florecer de la gema: una vez por turno, en tu turno, puedes pagar 3 de mana para causar 60 de daño a todos los enemigos. Todos tus monstruos recuperan 60 de HP."
  ]
 },
 {
  "nombre": "Nevaskar",
  "tipo": "reliquia",
  "costo": 3,
  "img": "../imagenes/reliquias/nevaskar.jpg",
  "efectos": [
   "El portador gana 10 de ATK y 40 de HP máximo.",
   "Abrigo del norte: el portador recibe 10 % menos de daño y no puede recibir Congelación ni Debilidad.",
   "Hombreras de púas: una vez por turno, cuando el portador recibe daño de un ataque, el atacante recibe 40 de daño y Agotamiento por 1 turno.",
   "Grito del jefe de guerra: una vez por turno, en tu turno, puedes pagar 2 de mana. El portador gana Aura de Provocación y Aura de Armadura del 30 % hasta el final del turno rival, y todos tus monstruos ganan 20 de ATK hasta el final del turno."
  ]
 },
 {
  "nombre": "Necromantis",
  "tipo": "hechizo",
  "costo": 1,
  "img": "../imagenes/hechizos/necromantis.jpg",
  "efectos": [
   "Roba 2 cartas y luego descarta 1.",
   "Sacrifica 100 de tus HP para generar 3 de mana.",
   "Equipa a un monstruo de tu campo hasta 2 Reliquias de cualquier cementerio. Al final del turno son destruidas y generas 2 de mana por cada una.",
   "Revive en tu campo un monstruo de cualquier cementerio con 100 % de su HP. Al final del turno es destruido y recuperas HP igual al 50 % de su HP máximo, hasta 200."
  ]
 },
 {
  "nombre": "Cáliz de la Vida",
  "tipo": "hechizo",
  "costo": 1,
  "img": "../imagenes/hechizos/caliz-de-la-vida.jpg",
  "efectos": [
   "Limpia todas las Maldiciones de un monstruo de tu campo. Por cada tipo de Maldición limpiada, todos tus monstruos se curan 20 % de su HP máximo, hasta 60 %.",
   "Tus monstruos con menos de 50 % de su HP ganan Aura de Regeneración por 3 turnos.",
   "Recuperas 150 HP. Luego puedes devolver 1 carta de tu mano a tu mazo, revolverlo y robar 1 carta.",
   "Solo si tienes menos de 20 % de tus HP: roba 3 cartas. Los monstruos robados se invocan sin pagar mana y las demás cartas van al cementerio."
  ]
 },
 {
  "nombre": "Megatormenta",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/megatormenta.jpg",
  "efectos": [
   "Destruye hasta 2 Reliquias de cualquier campo. Generas 1 de mana por cada una.",
   "**Desde el cementerio**, una vez por turno, en tu turno: sacrifica un monstruo de tu campo para devolver esta carta a tu mazo y revolverlo. Luego robas 1 carta y generas 2 de mana.",
   "Disipa todas las Auras de los monstruos rivales. El rival pierde 1 de mana por cada una, hasta 3.",
   "**Al robarla en tu turno**: puedes revelarla, pagar 2 de mana y enviarla al cementerio para destruir un monstruo rival a tu elección."
  ]
 },
 {
  "nombre": "Espíritu Yamikai",
  "tipo": "hechizo",
  "costo": 4,
  "img": "../imagenes/hechizos/espiritu-yamikai.jpg",
  "efectos": [
   "Causa 140 de daño a un monstruo rival.",
   "Causa 60 de daño a todos los monstruos rivales.",
   "Invoca hasta 2 Dragones Espectrales de 50 / 90.",
   "Causa 150 de daño al jugador rival, más 40 por cada Dragón en tu campo."
  ]
 },
 {
  "nombre": "Orbe de Viridia",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/orbe-de-viridia.jpg",
  "efectos": [
   "Revela un monstruo de tu mano: todos tus monstruos recuperan HP igual al 50 % del HP de ese monstruo.",
   "Un monstruo de tu campo pierde 30 % de su HP máximo y causa ese mismo daño a un enemigo a tu elección, hasta 120. No se puede usar si eso lo destruiría.",
   "Un monstruo de tu campo gana Aura de Vitalidad equivalente al 100 % de su HP base por 2 turnos.",
   "Elige un monstruo de tu campo y un enemigo: intercambian su porcentaje de HP."
  ]
 },
 {
  "nombre": "Pacto de Sangre y Muerte",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/pacto-de-sangre-y-muerte.jpg",
  "efectos": [
   "Paga 50 de tus HP: envía 1 monstruo a tu elección de tu mazo a tu cementerio.",
   "Paga 100 de tus HP: recupera a tu mano 1 monstruo a tu elección de tu cementerio.",
   "Paga 250 de tus HP: invoca 1 monstruo de tu mano sin pagar mana.",
   "Una vez por duelo, si no controlas monstruos y tu rival sí: paga la mitad de tus HP e invoca de tu cementerio todos los monstruos que puedas."
  ]
 },
 {
  "nombre": "Bola de Fuego",
  "tipo": "hechizo",
  "costo": 4,
  "img": "../imagenes/hechizos/bola-de-fuego.jpg",
  "efectos": [
   "Causa 180 de daño a un enemigo a tu elección y le aplica Quemadura por 2 turnos.",
   "Causa 220 de daño a un enemigo a tu elección. Si lo destruye, el daño sobrante lo recibe el jugador rival.",
   "Causa 110 de daño a todos los enemigos y les aplica Quemadura por 2 turnos.",
   "Meteoro: gasta todo tu mana restante. Causa 200 de daño, más 40 por cada mana gastado, a un enemigo a tu elección, y la mitad a los demás enemigos."
  ]
 },
 {
  "nombre": "Aliento de la Destrucción",
  "tipo": "hechizo",
  "costo": 6,
  "img": "../imagenes/hechizos/aliento-de-la-destruccion.jpg",
  "efectos": [
   "Destruye un enemigo a tu elección.",
   "Causa 150 de daño a todos los enemigos. Por cada uno que destruya, el jugador rival recibe 50 de daño.",
   "Destruye un monstruo de tu campo. Si lo haces, causa a todos los enemigos daño igual al HP máximo que tenía.",
   "Elige un enemigo: el jugador rival recibe daño directo igual al HP actual de ese monstruo, hasta 500."
  ]
 },
 {
  "nombre": "Oráculo del Destino",
  "tipo": "hechizo",
  "costo": 1,
  "img": "../imagenes/hechizos/oraculo-del-destino.jpg",
  "efectos": [
   "Regresa 3 cartas de tu cementerio a tu mazo y luego barájalo y roba 1 carta.",
   "Mira las 5 primeras cartas de tu mazo, agrega 1 a tu mano y baraja las demás en tu mazo.",
   "Roba 3 cartas y luego descarta 1.",
   "Busca 1 carta en tu mazo y agrégala a tu mano. En este turno cuesta 2 de mana menos. Luego baraja tu mazo."
  ]
 },
 {
  "nombre": "Mega Descarga",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/mega-descarga.jpg",
  "efectos": [
   "Destruye el monstruo del campo del rival con menos ATK.",
   "Causa 160 de daño al enemigo con más ATK y le aplica Encadenado.",
   "Causa 90 de daño a todos los enemigos y les aplica Encadenado.",
   "Destruye los 2 enemigos con menos ATK. El jugador rival recibe 50 de daño por cada uno destruido."
  ]
 },
 {
  "nombre": "Vórtice Profundo",
  "tipo": "hechizo",
  "costo": 1,
  "img": "../imagenes/hechizos/vortice-profundo.jpg",
  "efectos": [
   "Paga 1 de mana hasta 2 veces. Por cada mana pagado, destruyes una Reliquia del campo rival.",
   "Paga 1 de mana hasta 2 veces. Por cada mana pagado, devuelves a la mano de su dueño un enemigo de costo 4 o menos.",
   "Paga 2 de mana: devuelve al mazo de su dueño un enemigo a tu elección. Luego baraja ese mazo.",
   "Una vez por duelo, paga 4 de mana: devuelve a la mano de su dueño todos los monstruos y Reliquias del campo rival."
  ]
 },
 {
  "nombre": "Lamento Encadenado",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/lamento-encadenado.jpg",
  "efectos": [
   "Aplica Encadenado y Silencio por 1 turno a un enemigo a tu elección.",
   "Aplica Agotamiento y Sangrado por 2 turnos a todos los enemigos.",
   "Enlaza a 2 enemigos a tu elección. Hasta el final del turno, cuando uno recibe daño de un ataque, el otro recibe el mismo daño.",
   "Una vez por duelo: aplica Encadenado y Silencio por 1 turno a todos los enemigos."
  ]
 },
 {
  "nombre": "Llamado del Averno",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/llamado-del-averno.jpg",
  "efectos": [
   "Invoca 1 Demonio del Averno de 70 / 120.",
   "Causa 150 de daño a un enemigo a tu elección y recuperas esa misma cantidad de HP.",
   "Sacrifica un monstruo de tu campo para invocar 2 Demonios del Averno.",
   "Una vez por duelo: destruye un enemigo a tu elección e invoca 1 Demonio del Averno que gana 50 % del ATK y HP base de ese monstruo."
  ]
 },
 {
  "nombre": "Apocalipsis Solar",
  "tipo": "hechizo",
  "costo": 7,
  "img": "../imagenes/hechizos/apocalipsis-solar.jpg",
  "efectos": [
   "Causa 180 de daño a todos los enemigos y les aplica Quemadura por 2 turnos.",
   "Destruye todos los monstruos y Reliquias de ambos campos.",
   "Causa 240 de daño a todos los enemigos y 100 al jugador rival.",
   "Una vez por duelo: destruye a todos los enemigos. El jugador rival recibe 50 de daño por cada uno."
  ]
 },
 {
  "nombre": "Ritual de las Mil Almas",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/ritual-de-las-mil-almas.jpg",
  "efectos": [
   "Elige un monstruo de tu campo. Este turno puede atacar 1 vez más por cada raza diferente entre los monstruos de tu cementerio, hasta 3.",
   "Causa 50 de daño a todos los enemigos por cada raza diferente entre los monstruos de tu cementerio, hasta 200.",
   "Revive en tu campo hasta 2 monstruos de razas diferentes de tu cementerio con 100 % de su HP. Al final del turno son destruidos.",
   "Una vez por duelo: este turno, todos tus monstruos pueden atacar 1 vez más y ganan 20 de ATK por cada raza diferente entre los monstruos de tu cementerio, hasta 100."
  ]
 },
 {
  "nombre": "Irrupción Cristalina",
  "tipo": "hechizo",
  "costo": 4,
  "img": "../imagenes/hechizos/irrupcion-cristalina.jpg",
  "efectos": [
   "Invoca de tu mazo un monstruo a tu elección de costo 4 o menos, sin pagar su mana.",
   "Causa 200 de daño a un enemigo a tu elección y 60 a los demás enemigos.",
   "Invoca de tu mano o de tu cementerio un monstruo a tu elección de costo 7 o menos, sin pagar su mana.",
   "Una vez por duelo: invoca de tu mazo un monstruo a tu elección de cualquier costo, sin pagar su mana, que no sea Deidad. Al llegar, causa a todos los enemigos daño igual a su ATK."
  ]
 },
 {
  "nombre": "Cartomancia Astral",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/cartomancia-astral.jpg",
  "efectos": [
   "Roba 2 cartas.",
   "Mira las 6 primeras cartas de tu mazo, agrega 2 a tu mano y baraja las demás en tu mazo.",
   "Recupera a tu mano 1 Hechizo a tu elección de tu cementerio que no sea Cartomancia Astral y roba 1 carta. Este turno, el Hechizo recuperado cuesta 2 de mana menos.",
   "Una vez por duelo: roba cartas hasta tener 7 en tu mano. Este turno, todas tus cartas cuestan 1 de mana menos."
  ]
 },
 {
  "nombre": "Brindis Ponzoñoso",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/brindis-ponzonoso.jpg",
  "efectos": [
   "Causa 120 de daño a un enemigo a tu elección y le aplica 2 Venenos.",
   "Aplica 2 Venenos a todos los enemigos y 1 al jugador rival.",
   "Causa a todos los enemigos 40 de daño por cada Veneno que tengan, hasta 200. No gasta los Venenos.",
   "Una vez por duelo: todos los enemigos quedan con 5 Venenos y Putrefacción por 2 turnos. El jugador rival recibe 2 Venenos."
  ]
 },
 {
  "nombre": "Zarpazo Salvaje",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/zarpazo-salvaje.jpg",
  "efectos": [
   "Causa 100 de daño a un enemigo a tu elección y le aplica Sangrado por 2 turnos.",
   "Causa 50 de daño a todos los enemigos y les aplica Sangrado por 2 turnos.",
   "Un monstruo de tu campo gana Aura de Furia y Aura de Vampirismo hasta el final del turno, y puede atacar 1 vez más.",
   "Causa 130 de daño a todos los enemigos con Sangrado. Tus monstruos recuperan 30 % de su HP máximo."
  ]
 },
 {
  "nombre": "Esfera del Vacío",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/esfera-del-vacio.jpg",
  "efectos": [
   "Causa 130 de daño a un enemigo a tu elección y le aplica Silencio por 1 turno.",
   "Disipa todas las Auras de los enemigos y les causa 80 de daño.",
   "Aplica Silencio a un enemigo a tu elección de costo 6 o menos y luego lo destruye.",
   "Una vez por duelo: causa a todos los enemigos 20 de daño por cada monstruo en ambos cementerios, hasta 240. Robas 1 carta por cada uno destruido, hasta 2."
  ]
 },
 {
  "nombre": "Danza del Dragón",
  "tipo": "hechizo",
  "costo": 4,
  "img": "../imagenes/hechizos/danza-del-dragon.jpg",
  "efectos": [
   "Causa 180 de daño a un enemigo a tu elección y 80 a otro al azar.",
   "Todos tus monstruos ganan 30 de ATK hasta el final del turno y Aura de Fuego hasta el final del turno rival.",
   "Lanza 6 llamaradas de 60 de daño a enemigos al azar. Si no quedan enemigos, las restantes van al jugador rival.",
   "Una vez por duelo: causa 150 de daño a todos los enemigos, o 200 si tienes un Dragón en tu campo, y les aplica Quemadura por 2 turnos."
  ]
 },
 {
  "nombre": "Contragolpe Ígneo",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/contragolpe-igneo.jpg",
  "efectos": [
   "Causa 60 de daño a todos los enemigos y les aplica Quemadura por 2 turnos.",
   "Limpia todas las Maldiciones de tus monstruos. Ganan Aura de Protección Sagrada hasta el final del turno rival.",
   "Este turno, un monstruo de tu campo puede atacar 1 vez más y causa 50 % más de daño a los enemigos con Quemadura.",
   "Una vez por duelo: hasta el final del turno rival, cuando un enemigo cause daño a uno de tus monstruos con un ataque, recibe ese mismo daño."
  ]
 },
 {
  "nombre": "Brazo de Hierro",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/brazo-de-hierro.jpg",
  "efectos": [
   "Un monstruo de tu campo gana 50 de ATK hasta el final del turno.",
   "Un monstruo de tu campo gana 20 de ATK y 40 de HP máximo mientras siga en el campo.",
   "Elige un monstruo de tu campo y un enemigo: le causa daño igual al 100 % de su ATK y le aplica Encadenado por 1 turno.",
   "Una vez por duelo: un monstruo de tu campo limpia todas sus Maldiciones y gana 50 de ATK y 100 de HP máximo mientras siga en el campo."
  ]
 },
 {
  "nombre": "Lanza del Ocaso",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/lanza-del-ocaso.jpg",
  "efectos": [
   "Causa 140 de daño a un enemigo a tu elección y le aplica Quemadura por 2 turnos.",
   "Causa 90 de daño a hasta 2 enemigos a tu elección, o 140 a los que tengan Congelación.",
   "Disipa todas las Auras de un enemigo a tu elección y le causa 180 de daño.",
   "Causa 200 de daño a un enemigo a tu elección. Si lo destruye, esta carta vuelve a tu mano."
  ]
 },
 {
  "nombre": "Plaga Subterránea",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/plaga-subterranea.jpg",
  "efectos": [
   "Causa 80 de daño a un enemigo a tu elección y le aplica 1 Veneno.",
   "Destruye 1 Reliquia rival a tu elección. Quien la llevaba recibe 2 Venenos.",
   "Un enemigo con Veneno a tu elección pierde 40 % de su HP máximo, hasta 200.",
   "Cinco mordidas de 40 de daño a enemigos al azar. Cada una aplica 1 Veneno."
  ]
 },
 {
  "nombre": "Decreto de Guerra",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/decreto-de-guerra.jpg",
  "efectos": [
   "Un monstruo de tu campo gana Aura de Furia y Aura de Frenesí hasta el final del turno.",
   "Todos tus monstruos ganan Aura de Armadura del 30 % de su HP máximo hasta el final del turno rival.",
   "Todos tus monstruos ganan Aura de Furia hasta el final del turno.",
   "Una vez por duelo: todos tus monstruos ganan Aura de Furia hasta el final del turno y Aura de Escudo Sagrado."
  ]
 },
 {
  "nombre": "Calavera Maldita",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/calavera-maldita.jpg",
  "efectos": [
   "Causa 80 de daño a un enemigo a tu elección y le aplica Putrefacción por 2 turnos.",
   "El rival descarta 1 carta al azar.",
   "Roba 1 Reliquia rival a tu elección y equípala a un monstruo de tu campo.",
   "Una vez por duelo: el rival descarta 2 cartas al azar y pierde hasta 3 de mana. Tú generas el mana que pierda."
  ]
 },
 {
  "nombre": "Loto Fulminante",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/loto-fulminante.jpg",
  "efectos": [
   "Causa 130 de daño a un enemigo a tu elección y tú recuperas 40 HP.",
   "Todos tus monstruos recuperan 40 % de su HP máximo y limpias 1 Maldición de cada uno.",
   "Causa 90 de daño a todos los enemigos, o 120 si tienes un monstruo de Natura.",
   "Una vez por duelo: causa 260 de daño a un enemigo a tu elección. El daño sobrante lo recibe el jugador rival y tú recuperas 100 HP."
  ]
 },
 {
  "nombre": "Espiral Esmeralda",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/espiral-esmeralda.jpg",
  "efectos": [
   "Recupera a tu mano 1 monstruo a tu elección de tu cementerio.",
   "Roba 3 cartas y luego devuelve 1 de tu mano al mazo.",
   "Devuelve a tu mazo hasta 5 cartas a tu elección de tu cementerio, barájalo y roba 3 cartas.",
   "Una vez por duelo: revive hasta 2 monstruos a tu elección de costo 6 o menos de tu cementerio con 50 % de su HP."
  ]
 },
 {
  "nombre": "Red de Plasma",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/red-de-plasma.jpg",
  "efectos": [
   "Causa 60 de daño a todos los enemigos.",
   "Aplica Encadenado por 1 turno a hasta 2 enemigos a tu elección.",
   "Lanza 5 descargas de 60 de daño a enemigos al azar. Quien reciba 2 o más también recibe Encadenado por 1 turno.",
   "Una vez por duelo: causa 120 de daño a todos los enemigos y les aplica Encadenado por 1 turno."
  ]
 },
 {
  "nombre": "Filo Quebrantacielos",
  "tipo": "hechizo",
  "costo": 4,
  "img": "../imagenes/hechizos/filo-quebrantacielos.jpg",
  "efectos": [
   "Causa 200 de daño a un enemigo a tu elección.",
   "Quita Aura de Escudo Sagrado y Aura de Armadura a todos los enemigos y les causa 100 de daño.",
   "Destruye a un enemigo a tu elección.",
   "Una vez por duelo: destruye todas las Reliquias rivales. Luego causa 150 de daño a todos los enemigos, más 30 por cada Reliquia destruida, hasta 240."
  ]
 },
 {
  "nombre": "Dados de Jade",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/dados-de-jade.jpg",
  "efectos": [
   "Lanza 1 dado: causa 30 de daño por punto a un enemigo a tu elección (de 30 a 180).",
   "Lanza 2 dados: todos tus monstruos recuperan 10 de HP por punto (de 20 a 120). Si salen iguales, robas 2 cartas.",
   "Lanza 2 dados: todos los enemigos reciben 10 de daño por punto (de 20 a 120). Si salen iguales, también reciben Encadenado por 1 turno.",
   "Una vez por duelo: lanza 3 dados y cada uno te da un premio. Con 1 o 2, robas 2 cartas. Con 3 o 4, generas 3 de mana. Con 5 o 6, causas 120 de daño a todos los enemigos."
  ]
 },
 {
  "nombre": "Cepo Infernal",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/cepo-infernal.jpg",
  "efectos": [
   "Causa 50 de daño a un enemigo a tu elección y le aplica Encadenado por 1 turno.",
   "Causa 80 de daño a un enemigo a tu elección y le aplica Sangrado y Quemadura por 2 turnos.",
   "Arma un cepo: el primer enemigo que ataque en el próximo turno rival recibe antes 160 de daño. Si sobrevive, su ataque continúa.",
   "Una vez por duelo: causa 120 de daño a hasta 2 enemigos a tu elección y les aplica Encadenado por 2 turnos."
  ]
 },
 {
  "nombre": "Lluvia de Gracia",
  "tipo": "hechizo",
  "costo": 2,
  "img": "../imagenes/hechizos/lluvia-de-gracia.jpg",
  "efectos": [
   "Un monstruo tuyo a tu elección recupera 150 de HP.",
   "Todos tus monstruos recuperan 60 de HP y tú recuperas 60 HP.",
   "Quita todas las Maldiciones de tus monstruos y cada uno recupera 80 de HP.",
   "Una vez por duelo: todos tus monstruos recuperan todo su HP y tú recuperas 150 HP."
  ]
 },
 {
  "nombre": "Orbe del Vendaval",
  "tipo": "hechizo",
  "costo": 3,
  "img": "../imagenes/hechizos/orbe-del-vendaval.jpg",
  "efectos": [
   "Causa 80 de daño a un enemigo a tu elección y le quita todas sus Auras.",
   "Un enemigo a tu elección de costo 5 o menos vuelve a la mano de su dueño.",
   "Causa 70 de daño a todos los enemigos. Tus monstruos ganan Aura de Evasión hasta el final del turno rival.",
   "Una vez por duelo: hasta 2 enemigos a tu elección, de cualquier costo, vuelven a la mano de su dueño."
  ]
 }
];
const GENERADOS=[
 {
  "nombre": "Esqueleto",
  "tipo": "monstruo",
  "costo": 0,
  "img": "../imagenes/generados/esqueleto.jpg",
  "raza": "No Muerto",
  "clase": "sin clase",
  "elemento": "Oscuridad",
  "atk": 30,
  "hp": 50,
  "efectos": [],
  "generado": true
 },
 {
  "nombre": "Calabaza Voraz",
  "tipo": "monstruo",
  "costo": 0,
  "img": "../imagenes/generados/calabaza-voraz.jpg",
  "raza": "Espíritu",
  "clase": "sin clase",
  "elemento": "Veneno",
  "atk": 30,
  "hp": 60,
  "efectos": [],
  "generado": true
 },
 {
  "nombre": "Dragón Espectral",
  "tipo": "monstruo",
  "costo": 0,
  "img": "../imagenes/generados/dragon-espectral.jpg",
  "raza": "Dragón",
  "clase": "sin clase",
  "elemento": "Agua",
  "atk": 50,
  "hp": 90,
  "efectos": [],
  "generado": true
 },
 {
  "nombre": "Demonio del Averno",
  "tipo": "monstruo",
  "costo": 0,
  "img": "../imagenes/generados/demonio-del-averno.jpg",
  "raza": "Demonio",
  "clase": "sin clase",
  "elemento": "Oscuridad",
  "atk": 70,
  "hp": 120,
  "efectos": [],
  "generado": true
 }
];
if(typeof module!=="undefined")module.exports={CARTAS,GENERADOS};
