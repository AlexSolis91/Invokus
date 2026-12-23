/* Mazos de prueba: [carta, copias] */
(function(raiz){
const MAZOS=[
 {id:'dragones',nombre:'Furia de Dragones',lema:'Resiste con Volcanus, congela con Drakocias y remata.',cartas:[['Volcanus',3],['Kobaltion',3],['Drakocias',2],['Kogarashi',3],['Radagorn',2],['Yagumaki el Castigo',2],['Magnastorm',3],['Frostward',1],['Fuerza Nebular',2],['Espíritu Yamikai',2],['Megatormenta',1]]},
 {id:'marea',nombre:'Marea Abisal',lema:'Llena los cementerios de Agua y devuelve cartas rivales.',cartas:[['Oceanus',3],['Gamasil',3],['Nagunko',3],['Kobaltion',2],['Nautilus',3],['Erenmus',2],['Necromantis',3],['Cáliz de la Vida',1],['Squegox',2],['Megatormenta',2],['Celotus',3]]},
 {id:'huesos',nombre:'Legión de Huesos',lema:'Karonte levanta un ejército mientras Arcana busca críticos.',cartas:[['Karonte',3],['Arcana',3],['Yagumaki el Castigo',3],['Nagunko',3],['Mekatronidas',2],['Necromantis',3],['Fuerza Nebular',3],['Squegox',2],['Megatormenta',2]]},
 {id:'santuario',nombre:'Juramento de Luz',lema:'Azekiel revive a los caídos y Roruk mantiene a todos en pie.',cartas:[['Azekiel',3],['Erenmus',3],['Roruk',3],['Barakus',3],['Yagumaki el Castigo',2],['Volcanus',2],['Cáliz de la Vida',2],['Magnastorm',2],['Squegox',2],['Frostward',1],['Espíritu Yamikai',1]]},
];
/* rareza: 0 a 3 para todas las copias, o 'mezcla': la primera copia es la mejor */
function lista(m,rareza){const o=[];m.cartas.forEach(([n,k],i)=>{for(let c=0;c<k;c++)o.push({n,r:rareza==='mezcla'?Math.max(0,(i%4===0?3:i%2?1:2)-c):+rareza})});return o}
const api={MAZOS,lista};
if(typeof module!=='undefined')module.exports=api;else raiz.Mazos=api;
})(typeof window!=='undefined'?window:globalThis);
