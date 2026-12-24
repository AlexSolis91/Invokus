/* Mazos de prueba: [carta, copias, rareza de la primera copia al mezclar (opcional)] */
(function(raiz){
const MAZOS=[
 {id:'dragones',nombre:'Furia de Dragones',lema:'Resiste con Volcanus, congela con Drakocias y remata.',cartas:[['Volcanus',3],['Kobaltion',2],['Drakocias',2],['Kogarashi',3],['Radagorn',1],['Yagumaki el Castigo',1],['Magnastorm',2],['Frostward',1],['Fuerza Nebular',2],['Espíritu Yamikai',2],['Megatormenta',1],['Morvenox',2,3],['Fulgoroth',2,3]]},
 {id:'marea',nombre:'Marea Abisal',lema:'Llena los cementerios de Agua y devuelve cartas rivales.',cartas:[['Oceanus',3],['Gamasil',3],['Nagunko',2],['Kobaltion',2],['Nautilus',3],['Erenmus',1],['Necromantis',3],['Cáliz de la Vida',1],['Squegox',2],['Megatormenta',2],['Celotus',3],['Tsunagor',2,3]]},
 {id:'huesos',nombre:'Legión de Huesos',lema:'Karonte levanta un ejército mientras Arcana busca críticos.',cartas:[['Karonte',3],['Arcana',3],['Yagumaki el Castigo',3],['Nagunko',2],['Mekatronidas',2],['Necromantis',3],['Fuerza Nebular',2],['Squegox',2],['Megatormenta',1],['Fulgoroth',1,3],['Pacto de Sangre y Muerte',2,3]]},
 {id:'santuario',nombre:'Juramento de Luz',lema:'Azekiel revive a los caídos y Roruk mantiene a todos en pie.',cartas:[['Azekiel',3],['Erenmus',3],['Roruk',2],['Aldebrand',2,3],['Astraeon',2,3],['Cáliz de la Vida',2,2],['Magnastorm',2,1],['Zahrakan',2,3],['Rapaxia',2,3],['Arkael',2,3],['Grand Pretorius',2,3]]},
 {id:'ceniza',nombre:'Ceniza Eterna',lema:'Quema a todos y convierte cada Hechizo en daño.',cartas:[['Cinerath',3,3],['Ascuara',3,3],['Ignadón',2,3],['Bola de Fuego',3,3],['Volcanus',2],['Arcana',2],['Necromantis',3],['Espíritu Yamikai',2],['Magnastorm',2],['Cáliz de la Vida',1],['Megatormenta',1]]},
 {id:'manada',nombre:'Manada Salvaje',lema:'Protege a la manada y ataca en grupo con la Estampida.',cartas:[['Cernaris',3,3],['Vanargand',3,3],['Barakus',3,3],['Akravex',2,3],['Xenodactyl',2,3],['Petrauro',2,3],['Orbe de Viridia',2,3],['Roruk',2],['Radagorn',1,3],['Sylvaron',2,3],['Squegox',1],['Cáliz de la Vida',1]]},
 {id:'noche',nombre:'Corte de la Noche',lema:'Sacrifica Esqueletos, llena los cementerios y despierta a Dracodarkness.',cartas:[['Dracodarkness',3,3],['Noctharion',3,3],['Ossarkan',3,3],['Ventharis',2,3],['Arcana',2],['Karonte',2,3],['Yagumaki el Castigo',2],['Necromantis',3],['Pacto de Sangre y Muerte',2,3],['Fuerza Nebular',2]]},
 {id:'forja',nombre:'Forja de Guerra',lema:'Arma a Hirkanor con Reliquias y haz temblar el campo rival.',cartas:[['Hirkanor',3,3],['Tectodón',2,3],['Obsidrax',2,3],['Mekatronidas',3,3],['Barakus',2],['Xenodactyl',2,3],['Fuerza Nebular',3],['Magnastorm',2],['Squegox',2],['Necromantis',2],['Cáliz de la Vida',1]]},
];
/* rareza: 0 a 3 para todas las copias, o 'mezcla': la primera copia es la mejor */
function lista(m,rareza){const o=[];m.cartas.forEach(([n,k,alta],i)=>{for(let c=0;c<k;c++)o.push({n,r:rareza==='mezcla'?Math.max(0,(alta??(i%4===0?3:i%2?1:2))-c):+rareza})});return o}
const api={MAZOS,lista};
if(typeof module!=='undefined')module.exports=api;else raiz.Mazos=api;
})(typeof window!=='undefined'?window:globalThis);
