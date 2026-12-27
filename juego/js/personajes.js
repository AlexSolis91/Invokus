/* Bonos de los personajes del jugador: los usan el duelo y el mapa.
   de: a qué monstruos ayuda (raza, clase, elemento o llevar una Reliquia); atk y hp: lo que ganan; herida: daño extra de tus ataques a enemigos con Veneno o Sangrado.
   hab: habilidad de una vez por duelo. inicio: se ofrece al repartir la mano; las demás, en tus fases principales.
   Regla para los personajes nuevos: un bono fijo pequeño y una habilidad, siempre en torno a una estrategia. Deben subir entre 5 y 8 victorias de cada 100 en su mazo (se mide con herramientas/medir-bonos.js). */
(function(raiz){
'use strict';
const PERSONAJES={
caballero:{estilo:'Resistir',fijo:'Tus Humanos y Paladines tienen +20 HP.',de:{raza:['Humano'],clase:['Paladín']},hp:20,hab:'juramento',escudos:2,n:'Juramento',t:'Un Humano o Paladín tuyo gana Escudo Sagrado para 2 ataques.'},
hechicero:{estilo:'Hechizos',fijo:'Tus Magos tienen +10 ATK.',de:{clase:['Mago']},atk:10,hab:'memoria',n:'Memoria arcana',t:'Recuperas un Hechizo de tu cementerio a tu mano.'},
enano:{estilo:'Reliquias',fijo:'Tus monstruos con Reliquia tienen +10 HP.',de:{reliquia:true},hp:10,hab:'fragua',n:'Fragua',t:'Descartas una Reliquia y generas 2 de mana.'},
elfa:{estilo:'Veneno y Sangrado',fijo:'Los ataques de tus monstruos causan +20 de daño a enemigos con Veneno o Sangrado.',herida:20,hab:'filo',n:'Filo envenenado',t:'Aplicas 2 Venenos a un enemigo.'},
segadora:{estilo:'Cementerio',fijo:'Tus Segadores, Nigromantes y No Muertos tienen +20 HP.',de:{raza:['No Muerto'],clase:['Segador','Nigromante']},hp:20,hab:'cosecha',costo:4,n:'Última cosecha',t:'Recuperas a tu mano un monstruo de costo 4 o menos de tu cementerio.'},
astado:{estilo:'Bestias y Natura',fijo:'Tus Bestias y monstruos de Natura tienen +10 HP.',de:{raza:['Bestia'],elemento:['Natura']},hp:10,hab:'ciclo',inicio:true,n:'Ciclo natural',t:'Al inicio puedes regresar una carta de tu mano al mazo, barajarlo y robar 1.'}};
if(typeof module!=='undefined')module.exports=PERSONAJES;else raiz.PERSONAJES=PERSONAJES;
})(typeof window!=='undefined'?window:globalThis);
