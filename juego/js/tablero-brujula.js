/* Brújula de misiones: al tocar una misión dice hacia dónde ir desde donde estás parado, y la sigue mientras caminas.
   G.sigue: personaje que dio la misión elegida. El norte es la parte de arriba del mapa. */
const BRUJULA=(()=>{
const RUMBOS=['al este','al sureste','al sur','al suroeste','al oeste','al noroeste','al norte','al noreste'];
/* Camino más corto, casilla por casilla y cruzando pasadizos, desde donde estás hasta la primera casilla que cumpla f(casilla, número, tierra). Algunos rincones solo se alcanzan desde otra tierra */
function camino(f){const ini=G.m+':'+G.c,de={[ini]:null},q=[ini];while(q.length){const k=q.shift(),[m,n]=k.split(':'),i=+n,c=TABLEROS[m].casillas[i];
  if(k!==ini&&f(c,i,m)){const r=[];for(let x=k;x;x=de[x]){const [m,i]=x.split(':');r.unshift({m,i:+i})}return r}
  const V=c.v.map(x=>m+':'+x);if(c.t==='portal'){const [o,p]=c.a.split(':');if(TABLEROS[o])V.push(o+':'+(p?TABLEROS[o].nombres[p]:TABLEROS[o].inicio))}
  for(const x of V)if(de[x]===undefined){de[x]=k;q.push(x)}}return null}
const VARIOS={cofre:['cofres','El cofre más cercano está'],evento:['eventos','El evento más cercano está'],elite:['rivales de élite','El rival de élite más cercano está'],gana:['duelos','El duelo más cercano está']};
/* Devuelve {i: casilla de destino en este mapa, rumbo, giro en grados, pasos, ruta, t: texto} */
function busca(x){const q=mision(x),aqui=q.m===G.m,libre=(m,i)=>!(G.usadas[m]||[]).includes(i),sirve=(c,i,m,ya)=>m===q.m&&(q.k==='recolecta'||(q.k==='entrega'?c.t==='npc'&&c.n===q.a:q.k==='fijo'?c.t==='fijo'&&c.n===q.a:q.k==='gana'?c.t==='fijo'||['duelo','elite'].includes(c.t)&&(ya||libre(m,i)):c.t===q.k&&(ya||!VARIOS[q.k]||libre(m,i))));
 if(aqui&&q.k==='recolecta')return {t:'Ya estás en el lugar. Sumas 1 cada vez que te detienes en cualquier casilla de esta tierra.'};
 let R=camino((c,i,m)=>sirve(c,i,m));if(!R&&aqui)return {t:VARIOS[q.k]?`Por hoy ya no quedan ${VARIOS[q.k][0]} en ${enM(q.m)}. Vuelven a medianoche.`:'Da una vuelta y regresa a esta casilla.'};R=R||camino((c,i,m)=>sirve(c,i,m,true));if(!R)return {t:`Tu destino es ${enM(q.m)}.`};
 const da=(ruta,t)=>{const i=ruta.at(-1).i,a=cas(),b=cas(i),g=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI,rumbo=RUMBOS[Math.round((g+360)/45)%8];return {i,rumbo,giro:Math.round(g+90),pasos:ruta.length-1,ruta:ruta.map(x=>x.i),t:t(rumbo)}};
 const cruce=R.findIndex(x=>x.m!==G.m);
 if(cruce>0){const T=[];R.forEach(x=>{if(x.m!==(T.at(-1)||G.m))T.push(x.m)});if(cruce===1)return {t:`Estás sobre el pasadizo hacia ${enM(T[0])}. Da una vuelta y regresa a esta casilla para cruzar.`};
  return da(R.slice(0,cruce),u=>`Dirígete ${u} y cruza el pasadizo hacia ${enM(T[0])}.${T.length>1?` Después sigue por ${T.slice(1).map(enM).join(', luego ')}.`:' Ahí es tu destino.'}`)}
 const N=q.k==='fijo'?duelista(q.a):NPCS[q.a];
 return da(R,u=>q.k==='entrega'?`Dirígete ${u} para encontrar a ${N.n}. Detente en su casilla para entregar el encargo.`:q.k==='fijo'?`Dirígete ${u} para encontrar a ${N.n}. Detente en su casilla para retarle.`:q.k==='mercader'?`Dirígete ${u} para encontrar al Mercader.`:q.k==='refugio'?`Dirígete ${u} para encontrar un refugio.`:q.k==='niebla'?`Recorre las casillas de niebla: en algunas se esconde un rival. La más cercana está ${u}.`:`${VARIOS[q.k][1]} ${u}.`)}
const aguja=g=>`<svg class="aguja" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29"/><path d="M32 5V10M32 54V59M5 32H10M54 32H59"/><text x="32" y="17">N</text>${g.giro===undefined?'<circle class="punto" cx="32" cy="34" r="6"/>':`<g style="transform:rotate(${g.giro}deg)"><path class="punta" d="M32 9L41 36L32 31L23 36Z"/><path class="cola" d="M32 55L38 37L32 33L26 37Z"/></g>`}</svg>`;
const sigue=()=>G.mis.find(x=>x.n===G.sigue);
/* Ayuda que se abre dentro de la misión elegida */
const ayuda=x=>{const g=busca(x);return `<div class="ayuda">${aguja(g)}<span>${g.t}${g.pasos?`<small>A ${g.pasos} ${g.pasos>1?'casillas':'casilla'} de aquí</small>`:''}</span>${g.i!==undefined?'<button class="ver" id="verDestino">Ver en el mapa</button>':''}</div>`};
/* Señal sobre la casilla de destino, punto en el minimapa y botón con la aguja cuando el cuadro de misiones está cerrado */
function pinta(){const x=sigue(),g=x&&busca(x);let f=$('faro'),p=$('miniDestino'),b=$('brujula');if(!x&&G.sigue)delete G.sigue;
 if(!f){f=document.createElement('i');f.id='faro';f.setAttribute('aria-hidden','true');$('mundo').append(f)}if(!p){p=document.createElement('u');p.id='miniDestino';$('mini').firstElementChild.after(p)}
 if(!b){b=document.createElement('button');b.id='brujula';$('misiones').after(b);b.onclick=()=>{$('misiones').hidden=false;pinta()}}
 const hay=g?.i!==undefined;f.hidden=p.hidden=!hay;if(hay){const c=cas(g.i),t=T();f.style.left=c.x+'px';f.style.top=c.y+'px';p.style.left=c.x/t.w*100+'%';p.style.top=c.y/t.h*100+'%'}
 b.hidden=!x||!$('misiones').hidden;if(x&&!b.hidden){b.innerHTML=`${aguja(g)}<span><b>${mision(x).t}</b><small>${g.rumbo?g.rumbo[0].toUpperCase()+g.rumbo.slice(1)+` · ${g.pasos} ${g.pasos>1?'casillas':'casilla'}`:'Toca para ver'}</small></span>`}}
/* Enseña el destino y marca el camino más corto por unos segundos; después regresa al jugador */
let vuelta=0;function muestra(){const x=sigue(),g=x&&busca(x);if(g?.i===undefined||!libre)return;if(innerWidth<900)$('misiones').hidden=true;pinta();const m=G.m;g.ruta.slice(1).forEach((i,j)=>{const e=el(i);e.style.setProperty('--d',Math.min(j*45,1400)+'ms');e.classList.add('senda')});
 const a=cas(),b=cas(g.i);V.z=Math.min(V.z,(innerWidth-220)/(Math.abs(a.x-b.x)+260),(innerHeight-230)/(Math.abs(a.y-b.y)+260));tope();V.x=innerWidth/2-(a.x+b.x)/2*V.z;V.y=innerHeight*.52-(a.y+b.y)/2*V.z;cam();
 clearTimeout(vuelta);vuelta=setTimeout(()=>{document.querySelectorAll('.senda').forEach(e=>e.classList.remove('senda'));if(libre&&G.m===m)centra(true,innerWidth<900?.7:.95)},5200)}
document.getElementById('misiones').addEventListener('click',e=>{if(e.target.closest('#verDestino'))return muestra();const b=e.target.closest('.mis');if(!b)return;suena('boton');const n=b.dataset.n;if(G.sigue===n)delete G.sigue;else G.sigue=n;guarda();datos();$('misiones').querySelector(`[data-n=${n}]`)?.focus({preventScroll:true})});
return {pinta,ayuda,busca,muestra,sigue}})();
