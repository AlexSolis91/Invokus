/* Rival controlado por la computadora: prueba cada jugada legal en una copia del duelo
   y se queda con la que deja mejor la mesa. No ve la mano rival ni el orden de los mazos. */
(function(raiz){
'use strict';
const M=typeof module!=='undefined'?require('./motor.js'):raiz.Motor;
const {def,mons,relis,critico,esMon,esRel,elem}=M;
const {atk,hp,hpMax}=M;

function copiar(E,p,sem){
 const c=x=>x&&{...x,f:x.f&&{...x.f,auras:x.f.auras&&prof(x.f.auras),mald:x.f.mald&&prof(x.f.mald),inm:{...x.f.inm}}};
 const N={...E,sem,usos:{...E.usos},invocados:E.invocados.slice(),partida:{...E.partida},alFinal:E.alFinal.slice(),j:E.j.map(j=>({...j,mazo:j.mazo.map(c),mano:j.mano.map(c),tumba:j.tumba.map(c),m:j.m.map(c),a:j.a.map(c)}))};
 // lo oculto se baraja para que la simulación no haga trampa
 M.mezclar(N,N.j[p].mazo);const q=N.j[1-p],n=q.mano.length,l=M.mezclar(N,[...q.mano,...q.mazo]);q.mano=l.slice(0,n);q.mazo=l.slice(n);
 return N}
const prof=o=>{const n={};for(const k in o)n[k]={...o[k]};return n};

/* Valor de una carta fuera del campo */
function valor(c){const d=def(c);return (esMon(c)?(d.atk*.9+d.hp*.3):22+d.costo*11)+c.r*9}
function valorM(E,m){const f=m.f,a=atk(E,m),h=hp(E,m),mx=hpMax(E,m);let v=a*(1+critico(E,m)/100)*1.1+Math.min(h,260)*.34+Math.max(0,h-260)*.15+(m.gen?0:8)+m.r*8;
 if(f.mald.Congelación)v-=a*.55+8;if(f.mald.Encadenado)v-=a*.45;if(f.mald.Debilidad)v-=12;if(f.mald.Quemadura)v-=mx*.05*f.mald.Quemadura.n;if(f.mald.Veneno)v-=mx*.05*f.mald.Veneno.n*.8;
 if(f.auras.Escudo)v+=14*f.auras.Escudo.n;if(f.auras.Regeneración)v+=6;if(f.auras.Protección)v+=5;if(f.auras.Sigilo)v+=12;if(f.auras.Provocación)v+=5;if(f.auras.Contraataque)v+=a*.3;
 if(f.mald.Sangrado)v-=mx*.07;if(f.mald.Confusión)v-=a*.35+6;if(f.mald.Posesión)v-=a*.45+10;if(f.mald.Putrefacción)v-=6;if(f.mald.Silencio)v-=8+m.r*7;
 for(const k of ['Fuego','Espinas','Tóxica','Gélida'])if(f.auras[k])v+=6;if(f.auras.Armadura)v+=f.auras.Armadura.n*.3;if(f.auras.Evasión)v+=8;if(f.auras.Asistencia)v+=a*.25;if(f.auras.Vampirismo)v+=a*.15;
 if(f.auras.Furia&&f.auras.Furia.exp<=E.num&&E.fase!=='batalla')v-=a*.25;
 if(f.tinieblas)v-=f.tinieblas.n*(E.fase==='principal2'?.5:.8);
 for(const r of M.equipadas(E,m))v+=6+r.r*6+(r.n==='Frostward'?28:r.n==='Egidion'?22:['Squegox','Malakrath','Verdanix'].includes(r.n)?12:r.n==='Hidrolanza'?12+(r.f.marea||0)*3:r.n==='Zafragor'?r.f.cristales*3*(r.r>=2?1.6:1):r.n==='Dravoltar'?16+r.r*6:r.n==='Aetherion'?8+(r.f.gotas||0)*4:r.n==='Requiax'?14+(r.f.balas||0)*(r.r>=3?6:5):r.n==='Glacivorn'?24+(r.f.ventisca||0)*6:r.n==='Kristalyon'?14+(r.f.fragmentos||0)*7:r.n==='Atenkar'?22+(r.f.brasas||0)*5:r.n==='Sangralyr'?36:r.n==='Skaldryx'?20+r.r*4:['Pavorak','Belikorn'].includes(r.n)?14+r.r*2:r.n==='Vendavia'?8:r.n==='Jaderon'?6+r.r*4:['Nevaskar','Zarcelion'].includes(r.n)?8+r.r*4:r.n==='Behemor'?10+r.r*4:['Garrakesh','Corsarion','Regalux'].includes(r.n)?18:r.n==='Basilyth'?32:r.n==='Desideris'?10:r.n==='Esmeryn'?14+(r.f.brote||0)*.5:['Vulkathar','Nocthyra','Ignisar','Chronaris','Lumenario','Grimnox','Astramor','Solferis','Zodiarys'].includes(r.n)?14:4);
 v+=(f.bulbos||0)*7+(f.cargas||0)*(m.r>=2?6:3)+(m.r>=3?(f.presion||0)*4:0);v+=(f.huesos||0)*4+(f.semillas||0)*14+(f.estrellas||0)*7+(M.intocable(E,m)?12:0)+(m.n==='Selendur'&&f.ataques>0&&f.de===E.turno&&E.fase!=='final'?12:0)+(m.n==='Vanargand'?(f.cadenas||0)*(m.r>=3?6:2):0)+(m.n==='Zahrakan'&&m.r>=3?(3-(f.deseos||'').length)*7:0);return Math.max(4,v)}
function lado(E,p){const j=E.j[p];let v=0;if(E.partida[p+':cepo']>E.num&&mons(E,1-p).length)v+=42; /* Cepo Infernal armado */
 if(E.partida[p+':contragolpe']>E.num&&E.turno===p)v+=34*mons(E,p).length;if(M.precio&&E.turno===p&&E.usos[p+':astral']&&E.fase!=='final')v+=Math.min(6,j.mano.length)*3;for(const m of mons(E,p))if(m.f.vuelve==null)v+=valorM(E,m);for(const m of mons(E,1-p))if(m.f.vuelve!=null)v+=valorM(E,m); /* lo prestado por Sanguira sigue siendo de su dueño */
 v+=j.hp*.32+(j.hp<300?(j.hp-300)*.35:0);v+=Math.min(j.mana,8)*7+Math.max(0,j.mana-8)*2;v+=Math.min(j.mano.length,7)*24;v-=j.veneno*22;if(j.mazo.length<4)v-=(4-j.mazo.length)*45;
 for(const c of j.tumba){if(E.partida[c.id+':cruzada']===1||E.partida[c.id+':jinete']===1)v+=valor(c)*.6;if(c.r>=3&&['Yagumaki el Castigo','Magnastorm','Drakocias','Nagunko'].includes(c.n))v+=6}return v}
function evaluar(E,p){const [a,b]=[E.j[p],E.j[1-p]];if(a.caido||b.caido)return a.caido&&b.caido?0:a.caido?-1e6:1e6;return lado(E,p)-lado(E,1-p)}

const mejor=(l,f)=>l.slice().sort((a,b)=>f(b)-f(a));
/* Decisiones dentro de un efecto */
function responder(E,q){const p=q.j;
 if(q.q==='si'||q.q==='opcion')return q.ia;
 const l=q.ops.map(id=>M.buscar(E,id)),j=E.j[p],ids=x=>x.map(c=>c.id),m=mons(E,p);
 const vc=c=>c.f?(esRel(c)?20+def(c).costo*8+c.r*6:valorM(E,c)):valor(c);
 const jugable=c=>valor(c)+(def(c).costo<=j.mana+2?25:0);
 switch(/^dano\d/.test(q.ia)?'dano':q.ia){
 case 'menosVeneno':return ids(mejor(l,c=>-valorM(E,c)-(c.f.mald.Veneno.n===2?40:0)).slice(0,1));
 case 'devorar':return ids(mejor(l,c=>{const h=hp(E,c),d=100*(1+(c.f.mald.Debilidad?.5:0)+(c.f.mald.Congelación?.2:0));return h-d<=hpMax(E,c)*.3?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'brazo':return ids(mejor(l,c=>atk(E,c)).slice(0,1));
 case 'botin':return ids(mejor(l,c=>{const r=M.equipadas(E,c),d=r.length?100:160,h=hp(E,c);return (h<=d?500+valorM(E,c):valorM(E,c)*d/h)+(r.length?60:0)}).slice(0,1));
 case 'danar':{const riv=l.filter(c=>c.f&&c.f.de!==p);return ids(mejor(riv.length?riv:l,vc).slice(0,q.max))}
 case 'reliquiaRival':{const riv=l.filter(c=>c.f.de!==p);return ids(mejor(riv.length?riv:l,vc).slice(0,riv.length?q.max:q.min))}
 case 'repuesto':return ids(mejor(l,c=>-vc(c)).slice(0,1));
 case 'marcar':case 'beso':return ids(mejor(l,c=>valorM(E,c)).slice(0,1));
 case 'glacial':return ids(mejor(l,c=>{const d=(c.f.mald.Congelación?240:100)*(c.f.mald.Debilidad?1.5:1),h=hp(E,c);return h<=d?500+valorM(E,c):valorM(E,c)*(d/h+(c.f.auras.Protección?0:.4))}).slice(0,1));
 case 'fulminar':return ids(mejor(l,c=>valorM(E,c)).slice(0,1));
 case 'alientoHP':return ids(mejor(l,c=>hp(E,c)).slice(0,1));
 case 'inmolar':{const en=E.j[1-p].m.filter(Boolean);return ids(mejor(l,c=>{const d=hpMax(E,c);return en.reduce((s,m)=>s+valorM(E,m)*(hp(E,m)<=d?1.3:.5*d/hp(E,m)),0)-valorM(E,c)}).slice(0,1))}
 case 'estirpe':{const v=c=>valor(c)+(def(c).costo<=6&&j.m.includes(null)?90:0);return ids(mejor(l,v).slice(0,1))}
 case 'colapso':return ids(mejor(l,c=>{const d=Math.min(200,hpMax(E,c)*.5),h=hp(E,c);return d>=h?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'estallar':return ids(mejor(l,c=>{const d=hpMax(E,c)*.12*c.f.mald.Veneno.n,h=hp(E,c);return d>=h?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'quemar':return ids(mejor(l,c=>valorM(E,c)*(c.f.mald.Quemadura||c.f.auras.Protección?.1:1)).slice(0,1));
 case 'masHP':return ids(mejor(l,c=>c.f?hp(E,c):def(c).hp).slice(0,1));
 case 'menosHP':return ids(mejor(l,c=>valorM(E,c)*(1-hp(E,c)/hpMax(E,c))).slice(0,1));
 case 'trueque':return ids(mejor(l,c=>hp(E,c)/hpMax(E,c)*(valorM(E,c)+hp(E,c)*.2)).slice(0,1));
 case 'sepultar':return ids(mejor(l,c=>valor(c)+(c.r>=2&&['Arkael','Oceanus','Celotus','Mekatronidas'].includes(c.n)||c.r>=3&&['Yagumaki el Castigo','Nagunko','Drakocias'].includes(c.n)||c.r>=2&&c.n==='Dracodarkness'?200:0)).slice(0,1));
 case 'ejercito':return ids(mejor(l,valor).slice(0,q.max).sort((a,b)=>(a.n==='Karonte')-(b.n==='Karonte')));
 case 'brasa':{const d=Math.max(0,...M.tiene(E,p,'Cinerath',1).map(c=>atk(E,c)))*.5;return ids(mejor(l,c=>hp(E,c)<=d?500+valorM(E,c):valorM(E,c)*d/hp(E,c)).slice(0,1))}
 case 'cenizas':return ids(l.slice(0,q.max));
 case 'cubrir':return ids(mejor(l,c=>valorM(E,c)*(c.f.auras.Escudo?.3:1)).slice(0,q.max));
 case 'ciclo':{const c=mejor(l,c=>def(c).costo*10+(l.filter(x=>x.n===c.n).length>1?15:0))[0],bajos=l.filter(c=>esMon(c)&&def(c).costo<=5).length;return c&&(def(c).costo>=7||bajos<2)?[c.id]:[]}
 case 'jugar':return ids(mejor(l,jugable).slice(0,1));
 case 'aliento':return ids(mejor(l,c=>{const d=c.f.mald.Quemadura?160:80,h=hp(E,c);return h<=d?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'funerario':return ids(mejor(l,c=>{const d=Math.min(220,100+40*Object.keys(c.f.mald).length),h=hp(E,c);return h<=d?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'sentencia':return ids(mejor(l,c=>{const d=100+50*Object.keys(c.f.auras).length,h=hp(E,c);return h<=d?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'polos':{let b=l.slice(0,2),bv=-1;const v=(x,y)=>{const d=atk(E,y),h=hp(E,x);return d>=h?300+valorM(E,x):valorM(E,x)*d/h};for(const x of l)for(const y of l)if(x!==y){const n=v(x,y)+v(y,x);if(n>bv){bv=n;b=[x,y]}}return ids(b)}
 case 'manada':return ids(mejor(l,c=>atk(E,c)).slice(0,q.max));
 case 'ofrenda':{let b=l,bv=1e9;for(let k=1;k<1<<l.length;k++){const s=l.filter((_,i)=>k>>i&1);if(s.length<2||s.reduce((a,c)=>a+def(c).costo,0)<q.suma)continue;const v=s.reduce((a,c)=>a+20+jugable(c),0);if(v<bv){bv=v;b=s}}return ids(b)}
 case 'solar':return ids(mejor(l,c=>{const d=elem(c)==='Oscuridad'||M.noMuerto(c)?180:90,h=hp(E,c);return d>=h?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'maldito':return ids(mejor(l,c=>c.f.auras.Protección?-1:valorM(E,c)).slice(0,1));
 case 'poseer':{const v=c=>c.f.auras.Protección||c.f.inm.Posesión>=E.num||c.n==='Tsunagor'?0:atk(E,c)*(l.length>1||m.length?1:.5),t=mejor(l,v)[0];return t&&v(t)>0?[t.id]:[]}
 case 'marioneta':return ids(mejor(l,c=>atk(E,c)*(l.length>1&&!c.f.auras.Protección&&!c.f.mald.Posesión?1.4:1)).slice(0,1));
 case 'victima':{const a=E.j[1-p].m.find(c=>c&&!l.includes(c)),d=a?atk(E,a):0;return ids(mejor(l,c=>hp(E,c)<=d?500+valorM(E,c):valorM(E,c)*d/hp(E,c)).slice(0,1))}
 case 'agotar':return ids(mejor(l,c=>atk(E,c)*(c.f.mald.Agotamiento||c.f.auras.Protección?.1:1)).slice(0,1));
 case 'silenciar':{const v=c=>Object.keys(c.f.auras).length*14+(c.f.mald.Silencio?0:c.r*9+def(c).costo*3+(M.provoca(E,c)?12:0));const c=mejor(l,v)[0];return c&&v(c)>=24?[c.id]:[]}
 case 'dano':case 'meteoro':return ids(mejor(l,c=>{const d=(+q.ia.slice(4)||300)*(1+(c.f.mald.Debilidad?.5:0)+(c.f.mald.Congelación?.2:0)),h=hp(E,c);return h<=d?500+valorM(E,c):valorM(E,c)*d/h}).slice(0,1));
 case 'aliado':return ids(mejor(l,c=>atk(E,c)*(1+(elem(c)==='Fuego'?.4:0))+Math.min(hp(E,c),200)*.2).slice(0,1));
 case 'herido':return ids(mejor(l,c=>hpMax(E,c)-hp(E,c)).slice(0,1));
 case 'maldito':return ids(mejor(l,c=>Object.keys(c.f.mald).length*100+valorM(E,c)).slice(0,1));
 case 'revivir':return ids(mejor(l,valor).slice(0,q.max));
 case 'sacrificio':return ids(mejor(l,c=>(c.f&&c.f.vuelve!=null?1e4:0)-valorM(E,c)).slice(0,q.min||1));
 case 'tirar':return ids(mejor(l,c=>-jugable(c)+(c.n==='Fuerza Nebular'&&c.r>=1?80:0)+(['Drakocias','Magnastorm'].includes(c.n)&&c.r>=3?35:0)).slice(0,q.min||1));
 case 'amanecer':return ids(mejor(l,c=>(M.esHec(c)?300:0)+valor(c)).slice(0,10));
 case 'resurgir':{const t=Math.max(0,...j.tumba.filter(c=>elem(c)==='Agua'&&c.n!=='Celotus').map(valor)),h=Math.max(...l.filter(c=>c.n!=='Celotus').map(valor),0);return ids(mejor(l,t>=h?c=>-jugable(c):valor).slice(0,1))}
 case 'hundir':return ids(mejor(l,c=>(elem(c)==='Agua'?1000:0)+valor(c)).slice(0,2));
 case 'tirarNoMonstruo':return ids(mejor(l,c=>(esMon(c)?0:200)-valor(c)).slice(0,1));
 case 'tirarCaro':{const o=[...mons(E,1-p),...relis(E,1-p)];if(!o.length||j.mano.length<3)return [];return Math.max(...o.map(vc))>70?ids(mejor(l,c=>-jugable(c)).slice(0,1)):[]}
 case 'cambiar':{const c=mejor(l,c=>-jugable(c))[0];return c&&j.mazo.length>5&&def(c).costo>j.mana+3?[c.id]:[]}
 case 'recuperar':return j.mana>=4||j.mano.length<3?ids(mejor(l,valor).slice(0,1)):[];
 case 'moler':return ids(mejor(l,c=>(c.r>=3&&['Drakocias','Yagumaki el Castigo','Nagunko','Magnastorm'].includes(c.n)?200:0)+(elem(c)==='Agua'?60:0)-valor(c)*.2).slice(0,1));
 default:return ids(mejor(l,vc).slice(0,q.max))}}

function correr(E,g){let r=g.next(),n=0;while(!r.done&&n++<4000){const v=r.value;r=g.next(v.q?responder(E,v):undefined);if(E.j[0].caido||E.j[1].caido)break}return E}
/* Lo que vale quedarse como está: en la primera fase principal incluye lo que haría en batalla */
function trasBatalla(E,p){if(E.fase!=='principal1'||E.num<3)return evaluar(E,p);correr(E,M.entrarBatalla(E));let n=0;
 while(n++<14&&!E.j[0].caido&&!E.j[1].caido){const o=M.legales(E).filter(x=>x.t==='atacar');if(!o.length)break;
  let b=null,bv=-1e9;for(const x of o){const v=rapido(E,x,p);if(v>bv){bv=v;b=x}}if(bv<=0)break;correr(E,M.hacer(E,b))}
 E.fase='principal2';return evaluar(E,p)}
/* Estimación sin copiar el duelo, para la batalla simulada */
function rapido(E,x){const A=M.buscar(E,x.id);if(A.f.barrido===E.num)return 45+atk(E,A)*.8;if(x.a==='J')return 50+atk(E,A);if(x.a==='azar')return 40;if(x.a==='todos')return 45+atk(E,A)*.6;if(x.a==='tempestad')return mons(E,1-A.f.de).length>1?58+atk(E,A)*.5:5;
 const T=M.buscar(E,x.a),d=Math.max(0,atk(E,A)*M.factor(E,A,T,false)-M.merma(T)),h=hp(E,T)+(T.f.auras.Armadura?T.f.auras.Armadura.n:0),vt=valorM(E,T);if(T.f.auras.Escudo)return 6;
 return (d>=h?60+vt:vt*.5*d/h+1)-(d>h*2?6:0)-(T.f.auras.Contraataque&&d<h?atk(E,T)*.4:0)}
function decidir(E,q,{muestras=3,fuerza=1}={}){const p=E.turno,ops=q.ops,sem=(E.sem^0x5bd1e995)|0;
 if(ops.length===1)return ops[0];
 const nota=(x)=>{let s=0;for(let k=0;k<muestras;k++){const N=copiar(E,p,sem+k*7919);if(x)correr(N,M.hacer(N,x));s+=x&&N.fase==='batalla'?evaluar(N,p):trasBatalla(N,p)}return s/muestras};
 const paso=ops.find(o=>['batalla','principal2','fin'].includes(o.t));let b=paso,bv=nota(null)+(E.fase==='batalla'?-6:1.5);
 for(const x of ops){if(['batalla','principal2','fin'].includes(x.t))continue;const v=nota(x)*fuerza;if(v>bv){bv=v;b=x}}
 return b}
const contestar=(E,q,o)=>q.q==='accion'?decidir(E,q,o):responder(E,q);
const api={contestar,decidir,responder,evaluar,copiar};
if(typeof module!=='undefined')module.exports=api;else raiz.Rival=api;
})(typeof window!=='undefined'?window:globalThis);
