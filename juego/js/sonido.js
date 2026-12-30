/* Efectos de sonido y música de Invoria, generados al momento con Web Audio (sin archivos) */
const Sonido=(()=>{
const semilla=()=>Math.random();
let ctx=null,sal=null;
/* Conecta efectos y música a un contexto; también sirve para medir sin reproducir */
function montar(c,vm,ve){const lim=c.createDynamicsCompressor();lim.threshold.value=-12;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.2;lim.connect(c.destination);
 const m=c.createGain(),e=c.createGain();m.gain.value=vm;e.gain.value=ve;m.connect(lim);e.connect(lim);
 const n=c.sampleRate*2.6,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const d=b.getChannelData(k);for(let i=0;i<n;i++)d[i]=(semilla()*2-1)*(1-i/n)**3.2}
 const eco=c.createConvolver();eco.buffer=b;const ge=c.createGain(),gm=c.createGain();ge.gain.value=.22;gm.gain.value=.45;
 const eco2=c.createConvolver();eco2.buffer=b;e.connect(ge);ge.connect(eco);eco.connect(lim);m.connect(gm);gm.connect(eco2);eco2.connect(lim);
 const r=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=r.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=semilla()*2-1;
 return {c,m,e,ruido:r}}
/* Tono con envolvente. f puede ser [inicio, fin] */
function tono(S,d,t,f,dur,vol,{tipo='sine',at=.005,filtro=0,vib=0}={}){const {c}=S,o=c.createOscillator(),g=c.createGain(),[a,b]=Array.isArray(f)?f:[f,f];o.type=tipo;o.frequency.setValueAtTime(a,t);if(b!==a)o.frequency.exponentialRampToValueAtTime(b,t+dur);
 g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);let u=o;
 if(filtro){const q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=filtro;o.connect(q);u=q}
 if(vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=5.2;lg.gain.value=a*vib;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.05)}
 u.connect(g);g.connect(d);o.start(t);o.stop(t+dur+.05)}
/* Ruido filtrado: aire, golpes, hielo, fuego */
function soplo(S,d,t,f,dur,vol,{tipo='bandpass',q=1,at=.005}={}){const {c}=S,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),[a,z]=Array.isArray(f)?f:[f,f];s.buffer=S.ruido;s.loop=true;b.type=tipo;b.Q.value=q;b.frequency.setValueAtTime(a,t);if(z!==a)b.frequency.exponentialRampToValueAtTime(z,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(b);b.connect(g);g.connect(d);s.start(t,semilla());s.stop(t+dur+.05)}
/* Refuerzo de cada efecto para que todos se oigan a un nivel parecido según su importancia */
const NIVEL={sobreSube:3.2,sobreCarta:1.6,sobreRara:2,sobreMisterio:1.4,sobreFin:2,clic:3,toque:3,carta:4,mana:3.5,golpe:2.2,romper:2.4,hielo:3.5,fuego:2.4,veneno:1.5,trueno:5,critico:1.8,herida:2.2,aura:1.8,mejora:1.5,escudo:1.8,equipar:1.6,efecto:1.4,hechizo:1.3,maldicion:1.7,turno:1.5,turnoRival:1.5,moneda:1.8};
/* Archivos de sonido (sonidos-archivos.js): si existe uno con ese nombre, sustituye al generado */
const archivos={};
async function cargar(c){if(typeof SONIDOS==='undefined')return;await Promise.all(Object.entries(SONIDOS).map(async([k,v])=>{try{const b=await c.decodeAudioData(Uint8Array.from(atob(v.datos),x=>x.charCodeAt(0)).buffer);let ini=0;if(/^(dado|agregar|quitar|boton)/.test(k)){const d=b.getChannelData(0);while(ini<d.length&&Math.abs(d[ini])<.01)ini++;ini=Math.max(0,ini/b.sampleRate-.002)}archivos[k]={b,ini,nivel:v.nivel,pausa:v.pausa}}catch(e){console.warn('No se pudo cargar el sonido',k)}}))}
const activo={}; // un conteo o invocación nueva calla a la anterior para que no se encimen
const unico=(k,g,t)=>{const tau={hp:.015,invocar:.12,golpe:.06}[k];if(!tau)return;activo[k]?.gain.cancelScheduledValues(t);activo[k]?.gain.setTargetAtTime(0,t,tau);activo[k]=g};
function toca(S,k,t,dato){const a=archivos[k];if(a){const f=S.c.createBufferSource(),g=S.c.createGain();f.buffer=a.b;g.gain.value=a.nivel;if(k==='paso'){f.playbackRate.value=.93+semilla()*.14;g.gain.value*=.8+semilla()*.3}f.connect(g);g.connect(S.e);unico(k,g,t);f.start(t,a.ini||0);
 return}if(!EFECTOS[k])return;const g=S.c.createGain();g.gain.value=NIVEL[k]||1;g.connect(S.e);unico(k,g,t);EFECTOS[k]({...S,e:g},t,dato)}
/* Conteo de HP del jugador: más pulsos cuanto más HP pierde. La pantalla baja el número al mismo ritmo */
const conteo=(n=100,v=1)=>({k:Math.max(7,Math.min(18,Math.round(6+n/16))),paso:.056/(v>1?1.6:1)});
const BAJADA=[[1396.9,1174.7],[1318.5,1046.5],[1174.7,880],[1046.5,784]];
const EFECTOS={
 /* ---- Apertura de sobres ---- */
 sobreSube:(S,t)=>{soplo(S,S.e,t,[380,1500],.42,.3,{q:1.1,at:.22});for(let i=0;i<5;i++)soplo(S,S.e,t+.1+i*.06,[5200,7400],.035,.12,{q:3})}, // el sobre llega y cruje
 sobreRasga:(S,t)=>{for(let i=0;i<7;i++)soplo(S,S.e,t+i*.055+semilla()*.015,[4200+semilla()*2600,6500],.04,.26,{q:2.4}); // plástico que se aprieta
  const r=t+.42;for(let i=0;i<20;i++)soplo(S,S.e,r+i*.016,[1900+i*170,2600+i*210],.032,.32+semilla()*.36,{q:1}); // rasgadura
  soplo(S,S.e,r,[2400,7200],.36,.5,{q:.8,at:.03});soplo(S,S.e,r+.3,[1500,260],.55,.5,{tipo:'lowpass',at:.02});tono(S,S.e,r+.3,[150,46],.42,.6);[1175,1568,2349].forEach((f,i)=>tono(S,S.e,r+.34+i*.05,f,.8,.07,{tipo:'triangle'}))},
 sobreCarta:(S,t)=>{soplo(S,S.e,t,[3400,1300],.15,.36,{q:.9,at:.03});soplo(S,S.e,t+.2,[2200,5600],.1,.3,{q:1.2,at:.05});tono(S,S.e,t+.3,[260,130],.07,.3,{tipo:'triangle'});soplo(S,S.e,t+.3,[4200,2000],.045,.36,{q:1})}, // desliza y voltea
 sobreRara:(S,t)=>{[784,1175,1568,2349].forEach((f,i)=>tono(S,S.e,t+i*.06,f,.75,.13,{tipo:'triangle'}));soplo(S,S.e,t,[3200,7800],.5,.12,{q:2,at:.2})},
 sobreMisterio:(S,t)=>{for(const f of [146.8,220,293.7])tono(S,S.e,t,f,1.7,.13,{tipo:'triangle',at:.35,vib:.004});[1760,2093,2637].forEach((f,i)=>tono(S,S.e,t+.15+i*.13,f,.7,.05));soplo(S,S.e,t,[900,3200],.8,.14,{q:3,at:.4})},
 sobreCarga:(S,t)=>{tono(S,S.e,t,[55,220],2.3,.34,{tipo:'sawtooth',filtro:900,at:1.9});tono(S,S.e,t,[110,443],2.3,.14,{tipo:'sawtooth',filtro:1600,at:1.9});soplo(S,S.e,t,[240,5200],2.3,.42,{q:1.1,at:2});for(let i=0;i<17;i++)tono(S,S.e,t+2.2*(1-(1-i/17)**1.7),[95+i*7,55],.1,.26+i*.014)}, // tambor que acelera
 sobreDorada:(S,t)=>{tono(S,S.e,t,[130,32],1,1);soplo(S,S.e,t,[4200,140],.8,.7,{tipo:'lowpass'});[293.7,370,440,587.3].forEach(f=>tono(S,S.e,t+.03,f,1.9,.13,{tipo:'sawtooth',filtro:2400,at:.02}));[1174.7,1480,1760,2349].forEach((f,i)=>tono(S,S.e,t+.12+i*.08,f,1.1,.09,{tipo:'triangle'}))},
 sobreSecreta:(S,t)=>{tono(S,S.e,t,[150,26],1.5,1);soplo(S,S.e,t,[6000,110],1.2,.8,{tipo:'lowpass'});[146.8,293.7,370,440,587.3,740].forEach(f=>{tono(S,S.e,t+.03,f,3,.11,{tipo:'sawtooth',filtro:2800,at:.03});tono(S,S.e,t+.65,f*1.1225,2.6,.08,{tipo:'sawtooth',filtro:3000,at:.12})});[1174.7,1480,1760,2349,2960,3520,4699].forEach((f,i)=>tono(S,S.e,t+.15+i*.085,f,1.6,.08,{tipo:'triangle'}));soplo(S,S.e,t+.5,[2600,9000],1.6,.13,{q:2,at:.7})},
 sobreFin:(S,t)=>{for(let i=0;i<5;i++)soplo(S,S.e,t+i*.06,[3000,1500],.08,.3,{q:1,at:.02});[587.3,740,880].forEach((f,i)=>tono(S,S.e,t+.3+i*.06,f,.9,.1,{tipo:'triangle'}))},
 hp:(S,t,{n,v}={})=>{const {k,paso}=conteo(n,v);for(let i=0;i<k;i++){const [a,b]=BAJADA[Math.floor(i/k*4)],f=i%2?b:a,x=t+i*paso;tono(S,S.e,x,f,.05,.2,{tipo:'square',filtro:3600,at:.002});tono(S,S.e,x,f*2,.075,.1,{tipo:'triangle',at:.002})}
  const x=t+k*paso;[[587.3,.2,.8],[880,.13,.7],[1174.7,.08,.55]].forEach(([f,g,d])=>tono(S,S.e,x,f,d,g,{tipo:'triangle',at:.004}));tono(S,S.e,x,[146.8,73.4],.45,.32)},
 clic:(S,t)=>{tono(S,S.e,t,[900,620],.06,.16,{tipo:'triangle'})},
 toque:(S,t)=>{tono(S,S.e,t,[900,620],.06,.16,{tipo:'triangle'})}, // tocar una carta de la mano
 carta:(S,t)=>{soplo(S,S.e,t,[2600,900],.13,.34,{q:.8});soplo(S,S.e,t+.05,[5200,3000],.05,.14)},
 invocar:(S,t)=>{/* coro que crece, brilla y se apaga */
  for(const [f,g] of [[146.8,.1],[293.7,.13],[349.2,.12],[466.2,.12],[698.5,.07]])for(const d of [.997,1.004]){tono(S,S.e,t,f*d,1.9,g,{tipo:'sawtooth',filtro:1150,at:.46,vib:.004});tono(S,S.e,t+.05,f*d*2,1.5,g*.3,{at:.45,vib:.005})}
  soplo(S,S.e,t,[500,3400],.6,.13,{q:1.6,at:.44});[698.5,932.3,1174.7,1396.9,1864.7].forEach((f,i)=>tono(S,S.e,t+.4+i*.07,f,.75,.085,{tipo:'triangle',at:.01}));tono(S,S.e,t+.45,[110,49],.5,.42,{at:.02})},
 revivir:(S,t)=>{soplo(S,S.e,t,[300,2600],.42,.3,{q:1.4,at:.3});tono(S,S.e,t+.4,[150,42],.5,.75);soplo(S,S.e,t+.4,[1500,180],.35,.5,{tipo:'lowpass'});[293.7,440,587.3].forEach((f,i)=>tono(S,S.e,t+.42+i*.05,f,.9,.13,{tipo:'triangle'}))},
 granInvocar:(S,t)=>{soplo(S,S.e,t,[90,1800],.75,.42,{q:1,at:.6});tono(S,S.e,t,[55,110],.75,.35,{tipo:'sawtooth',filtro:500,at:.6});tono(S,S.e,t+.75,[120,28],1.2,.95);soplo(S,S.e,t+.75,[2600,90],1,.75,{tipo:'lowpass'});[146.8,220,293.7,349.2,440].forEach(f=>tono(S,S.e,t+.78,f,1.8,.12,{tipo:'sawtooth',filtro:1800,at:.02}))},
 equipar:(S,t)=>{[1244,1865,2489].forEach((f,i)=>tono(S,S.e,t+i*.03,f,.5,.14,{tipo:'triangle'}));soplo(S,S.e,t,[6000,3500],.12,.25,{q:3})},
 hechizo:(S,t)=>{[440,554,659,880,1109].forEach((f,i)=>tono(S,S.e,t+i*.065,f,.6,.15));soplo(S,S.e,t,[700,5200],.6,.2,{q:2,at:.35})},
 efecto:(S,t)=>{[659,988].forEach((f,i)=>tono(S,S.e,t+i*.08,f,.45,.16))},
 duelo:(S,t)=>{soplo(S,S.e,t,[240,1700],.3,.4,{q:1.3,at:.2});tono(S,S.e,t+.26,[98,49],.55,.6,{tipo:'triangle'});tono(S,S.e,t+.26,196,.7,.12,{tipo:'sawtooth',filtro:900})},
 golpe:(S,t)=>{tono(S,S.e,t,[190,48],.28,.85);soplo(S,S.e,t,[2100,240],.2,.6,{tipo:'lowpass'})},
 critico:(S,t)=>{tono(S,S.e,t,[240,30],.7,1);soplo(S,S.e,t,[5200,160],.55,.85,{tipo:'lowpass'});tono(S,S.e,t+.02,[1500,500],.45,.18,{tipo:'sawtooth',filtro:3000});tono(S,S.e,t+.04,587,.9,.14,{tipo:'triangle'})},
 romper:(S,t)=>{soplo(S,S.e,t,[4200,900],.32,.55,{q:.9});for(let i=0;i<7;i++)tono(S,S.e,t+.03+i*.035+semilla()*.02,1500+semilla()*2600,.13,.09,{tipo:'triangle'});tono(S,S.e,t,[130,40],.4,.6)},
 grimorio:(S,t)=>{tono(S,S.e,t,[70,140],1,.3,{tipo:'sine'});for(let i=0;i<7;i++)soplo(S,S.e,t+.12+i*.07,[1800+i*250,5200],.09,.15,{q:1.2});[392,466,587,784].forEach((f,i)=>tono(S,S.e,t+.3+i*.1,f,.75,.08,{tipo:'triangle'}))}, // páginas que corren y un acorde oscuro
 espiritu:(S,t)=>{tono(S,S.e,t,[330,880],.3,.09,{tipo:'triangle'});soplo(S,S.e,t,[600,2600],.28,.16,{q:2});tono(S,S.e,t+.26,[240,70],.16,.35)},
 manada:(S,t)=>{tono(S,S.e,t,[110,165],.9,.3,{tipo:'sawtooth'});tono(S,S.e,t+.05,[165,247],.95,.14,{tipo:'sawtooth'});[523,659,784,1047].forEach((f,i)=>tono(S,S.e,t+.35+i*.09,f,.8,.08,{tipo:'triangle'}));soplo(S,S.e,t+.2,[300,3000],.9,.2,{q:1.4})}, // cuerno de caza y brisa del bosque
 galope:(S,t)=>{for(let i=0;i<4;i++)[0,.07,.14].forEach((d,k)=>{const x=t+i*.27+d;tono(S,S.e,x,[150-k*18,46],.12,.6);soplo(S,S.e,x,[900,200],.07,.28,{tipo:'lowpass'})});tono(S,S.e,t+.08,[700,1180],.22,.07,{tipo:'sawtooth'});tono(S,S.e,t+.3,[1180,520],.45,.07,{tipo:'sawtooth'});soplo(S,S.e,t,[260,900],1.2,.16,{q:1.5})}, // cascos, relincho y viento
 hueste:(S,t)=>{tono(S,S.e,t,[70,38],.9,.7);[196,233,294].forEach((f,i)=>tono(S,S.e,t+.08*i,[f,f*.94],.9,.09,{tipo:'sawtooth'}));soplo(S,S.e,t,[180,700],.9,.32,{tipo:'lowpass'})}, // tierra que se abre y voces de los caídos
 titeres:(S,t)=>{[880,1319,1109,1760,1480,2093].forEach((f,i)=>{tono(S,S.e,t+i*.11,f,.7,.1,{tipo:'triangle'});tono(S,S.e,t+i*.11,f*3,.18,.025)});soplo(S,S.e,t+.1,[500,3600],.6,.1,{q:5});tono(S,S.e,t+.72,[420,980],.22,.08,{tipo:'sawtooth'})}, // caja de música e hilos que se tensan
 yunque:(S,t)=>{for(let i=0;i<5;i++)tono(S,S.e,t+i*.05,1500+(i*733)%900,.05,.06,{tipo:'square'});soplo(S,S.e,t,[300,1500],.3,.16);const g=t+.34;tono(S,S.e,g,[130,30],.7,1);tono(S,S.e,g,[230,70],.3,.5);[523,1187,1871,2793].forEach((f,i)=>tono(S,S.e,g,f,1.1-i*.2,.1,{tipo:'triangle'}));soplo(S,S.e,g,[1800,120],.8,.55,{tipo:'lowpass'})}, // el bloque de Galandur cae: cadenas, golpe de metal y roca
 estrellas:(S,t)=>{[1047,1319,1568,1760,2093,2349,2637].forEach((f,i)=>tono(S,S.e,t+i*.055,f,.9,.075,{tipo:'triangle'}));soplo(S,S.e,t,[900,5200],.6,.14,{q:2,at:.35})}, // constelación de Pladyades
 estrella:(S,t)=>{tono(S,S.e,t,[2600,1200],.24,.13,{tipo:'triangle'});soplo(S,S.e,t,[5200,1600],.24,.2,{q:1.6});tono(S,S.e,t+.23,[320,70],.2,.42);[1568,2637].forEach(f=>tono(S,S.e,t+.23,f,.4,.07))},
 escudo:(S,t)=>{[784,1175,1568].forEach(f=>tono(S,S.e,t,f,.7,.14));soplo(S,S.e,t,[3000,1500],.12,.3,{q:4})},
 mejora:(S,t)=>{[523,659,784,1047].forEach((f,i)=>tono(S,S.e,t+i*.07,f,.5,.12))},
 mana:(S,t)=>{tono(S,S.e,t,[520,1040],.22,.14);tono(S,S.e,t+.07,[780,1560],.2,.08)},
 aura:(S,t)=>{[587,740,880].forEach((f,i)=>tono(S,S.e,t+i*.03,f,.55,.11,{tipo:'triangle',at:.04}))},
 maldicion:(S,t)=>{[233,247,175].forEach((f,i)=>tono(S,S.e,t+i*.04,[f*1.15,f*.8],.55,.15,{tipo:'sawtooth',filtro:900,at:.03}));soplo(S,S.e,t,[900,250],.4,.18,{q:3})},
 hielo:(S,t)=>{for(let i=0;i<8;i++)tono(S,S.e,t+i*.03,2200+semilla()*3200,.22,.06,{tipo:'triangle'});soplo(S,S.e,t,[7000,3800],.4,.2,{q:2})},
 veneno:(S,t)=>{for(let i=0;i<5;i++)tono(S,S.e,t+i*.06,[180+semilla()*160,420+semilla()*260],.09,.2)},
 fuego:(S,t)=>{soplo(S,S.e,t,[500,1500],.45,.42,{q:.7,at:.08});soplo(S,S.e,t+.08,[180,90],.4,.4,{tipo:'lowpass'})},
 herida:(S,t)=>{tono(S,S.e,t,[150,36],.45,.95);soplo(S,S.e,t,[1300,140],.32,.6,{tipo:'lowpass'});tono(S,S.e,t,[330,220],.35,.13,{tipo:'sawtooth',filtro:1100})},
 turno:(S,t)=>{[440,587].forEach((f,i)=>tono(S,S.e,t+i*.11,f,.7,.16,{tipo:'triangle'}));tono(S,S.e,t,[110,73],.5,.3)},
 turnoRival:(S,t)=>{[349,294].forEach((f,i)=>tono(S,S.e,t+i*.11,f,.7,.16,{tipo:'triangle'}));tono(S,S.e,t,[98,65],.5,.3)},
 batalla:(S,t)=>{[0,.17,.34].forEach((d,i)=>{tono(S,S.e,t+d,[130,52],.34,.7+i*.1);soplo(S,S.e,t+d,[800,150],.14,.3,{tipo:'lowpass'})});[220,293.7,440].forEach(f=>tono(S,S.e,t+.34,f,.9,.1,{tipo:'sawtooth',filtro:1500,at:.04}))},
 moneda:(S,t)=>{[0,.11,.21,.3,.38].forEach(d=>tono(S,S.e,t+d,2350,.1,.1,{tipo:'triangle'}));tono(S,S.e,t+1.2,1760,.8,.18,{tipo:'triangle'})},
 trueno:(S,t)=>{soplo(S,S.e,t,[190,55],2.4,.32,{tipo:'lowpass',at:.25});soplo(S,S.e,t+.5,[120,45],2,.26,{tipo:'lowpass',at:.4})},
 victoria:(S,t)=>{[[293.7,0],[370,.16],[440,.32],[587.3,.5],[740,.5],[880,.5]].forEach(([f,d])=>{tono(S,S.e,t+d,f,d<.5?.4:2.2,.17,{tipo:'sawtooth',filtro:2200,at:.02});tono(S,S.e,t+d,f*2,d<.5?.3:1.6,.06)});tono(S,S.e,t+.5,[98,73],1.4,.6)},
 derrota:(S,t)=>{[[293.7,0],[261.6,.3],[233.1,.6],[220,.95],[146.8,.95]].forEach(([f,d])=>tono(S,S.e,t+d,f,d<.9?.6:2.4,.19,{tipo:'sawtooth',filtro:1000,at:.04}));tono(S,S.e,t+.95,[82,40],2,.6)}};
/* ---------- Música: 16 compases en re menor, con arpa, coro, bajo, flauta y tambores ---------- */
const N=m=>440*2**((m-69)/12),PASO=60/78/2;
const ACORDES=[[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64],[50,57,62,65],[43,55,58,62],[46,53,58,65],[45,52,57,61],[50,57,62,65],[41,53,57,60],[43,50,58,62],[45,52,57,64],[46,53,58,62],[48,55,60,64],[50,57,62,65],[45,52,57,61]];
const ARPA=[0,1,2,3,2,1,2,1],MELODIA={0:[[0,74,3],[4,72,2],[6,69,2]],1:[[0,70,6]],2:[[0,72,3],[4,69,4]],3:[[0,67,6]],4:[[0,69,2],[2,74,2],[4,77,4]],5:[[0,74,6]],6:[[0,77,3],[3,74,1],[4,70,4]],7:[[0,73,7]],10:[[0,70,4],[4,74,4]],11:[[0,76,6]],12:[[0,77,4],[4,74,4]],13:[[0,76,3],[4,72,4]],14:[[0,74,8]]};
function compas(S,n,t,guerra){const k=n%16,a=ACORDES[k],d=PASO*8,vuelta=Math.floor(n/16);
 for(const m of a.slice(1)){tono(S,S.m,t,N(m),d*1.25,.034,{tipo:'sawtooth',filtro:620,at:d*.35});tono(S,S.m,t,N(m)*1.004,d*1.25,.03,{tipo:'sawtooth',filtro:560,at:d*.4})}
 tono(S,S.m,t,N(a[0]-12),d*1.05,.2,{tipo:'triangle',filtro:300,at:.06});
 for(let i=0;i<8;i++)if(i%2===0||(n+i)%3)tono(S,S.m,t+i*PASO,N(a[ARPA[i]]+12),1.1,i?.065:.09,{tipo:'triangle'});
 if(MELODIA[k]&&(vuelta%2===0||k>7))for(const [p,m,l] of MELODIA[k])tono(S,S.m,t+p*PASO,N(m),l*PASO*1.15,.085,{at:.12,vib:.006});
 tono(S,S.m,t,[95,44],.5,.3);if(guerra){for(const i of [2,3,4,6,7]){tono(S,S.m,t+i*PASO,[115,55],.26,i===4?.34:.2);soplo(S,S.m,t+i*PASO,[900,200],.09,.09,{tipo:'lowpass'})}
  for(let i=0;i<8;i++)tono(S,S.m,t+i*PASO,N(a[0]),PASO*.8,.075,{tipo:'sawtooth',filtro:520})}}
let vol={musica:.5,efectos:.7},prox=0,num=0,reloj=null,guerra=false;const ult={};
/* ---------- Pistas de duelo: se eligen al azar sin repetir y se enlazan con un cruce de 3.5 segundos ---------- */
const CRUCE=3.5;let modo='menu',pista=null,ultima=-1,falla=false;
const meta=()=>pista?vol.musica*pista.nivel*(modo==='final'?.35:1):0;
function deslizar(a,fin,ms,luego){clearInterval(a.desliza);const ini=a.volume,t0=performance.now();a.desliza=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,ini+(fin-ini)*k));if(k===1){clearInterval(a.desliza);luego?.()}},40)}
function callar(ms){const a=pista;if(!a)return;pista=null;a.fuera=true;deslizar(a,0,ms,()=>{a.pause();a.removeAttribute('src')})}
function sonar(){if(!ctx||falla||typeof MUSICA==='undefined'||!MUSICA.length)return;let i=Math.floor(Math.random()*MUSICA.length);if(i===ultima&&MUSICA.length>1)i=(i+1)%MUSICA.length;ultima=i;
 const a=new Audio('../sonidos/musica/'+MUSICA[i].archivo);a.nivel=MUSICA[i].nivel;a.volume=0;const seguir=()=>{if(a.fuera)return;callar(CRUCE*1000);sonar()};
 a.ontimeupdate=()=>{if(a.duration-a.currentTime<CRUCE)seguir()};a.onended=seguir;a.onerror=()=>{if(a.fuera)return;falla=true;pista=null;mezcla()};
 pista=a;a.play().then(()=>deslizar(a,meta(),1500)).catch(()=>{if(pista===a){pista=null;mezcla()}});mezcla()}
/* La música generada suena en el menú, o si las pistas no cargan */
const mezcla=()=>{if(sal)sal.m.gain.setTargetAtTime(pista?0:vol.musica*1.7,ctx.currentTime,.25)};
function bucle(){if(!ctx||ctx.state!=='running'||pista)return;if(prox<ctx.currentTime)prox=ctx.currentTime+.08;while(prox<ctx.currentTime+1.6){if(vol.musica>0)compas(sal,num,prox,guerra);num++;prox+=PASO*8}}
function crea(){if(ctx)return true;const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;ctx=new C();sal=montar(ctx,vol.musica*1.7,vol.efectos*.8);cargar(ctx);
 /* Señal inaudible: con 30 s de silencio Chrome apaga la salida y el siguiente efecto llegaría tarde */
 const s=ctx.createConstantSource?.();if(s){const g=ctx.createGain();g.gain.value=.00002;s.connect(g);g.connect(ctx.destination);s.start()}return true}
function despertar(){if(!crea())return;if(!reloj)reloj=setInterval(bucle,250);if(modo!=='menu'&&!pista)sonar();if(ctx.state==='suspended'&&!document.hidden)ctx.resume()}
if(typeof document!=='undefined'){for(const e of ['pointerdown','pointerup','touchend','click','keydown'])addEventListener(e,ev=>{if(ev.isTrusted)despertar()},{capture:true});document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden){ctx.suspend();pista?.pause()}else{ctx.resume();pista?.play().catch(()=>{})}})}
return {conteo,EFECTOS,archivos,
 /* Prepara los sonidos antes del primer clic, para que ese clic ya suene a tiempo */
 adelanta:crea,listo:()=>ctx?.state==='running',
 /* Intenta sonar sin esperar un toque. Responde si el navegador lo permitió */
 async enciende(){despertar();if(!ctx)return false;await Promise.race([ctx.resume().catch(()=>{}),new Promise(r=>setTimeout(r,300))]);return ctx.state==='running'},
 cargar,toca,compas,montar,PASO,
 suena(k,dato,tras=0){if(!ctx||ctx.state!=='running'||!vol.efectos||!EFECTOS[k]&&!archivos[k])return;const t=ctx.currentTime;if(t-(ult[k]||-1)<(archivos[k]?.pausa||.06))return;ult[k]=t;toca(sal,k,t+.005+tras,dato)},
 volumen(v){vol={...vol,...v};if(sal){mezcla();if(pista)deslizar(pista,meta(),120);sal.e.gain.setTargetAtTime(vol.efectos*.8,ctx.currentTime,.05)}},
 /* menu, duelo o final (baja la música para que se oiga la victoria o la derrota) */
 escena(m){modo=m;if(m==='menu'){callar(1200);mezcla()}else if(!pista)sonar();else deslizar(pista,meta(),700)},
 estado:()=>({modo,falla,pista:pista&&{t:pista.currentTime,dur:pista.duration,vol:pista.volume,pausa:pista.paused,fuera:!!pista.fuera},obj:pista}),
 guerra(b){guerra=b}}})();
