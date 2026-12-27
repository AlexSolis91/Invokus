/* Ambiente del campo: grieta, partículas, cascadas, niebla, anillos y chispas */
const $=id=>document.getElementById(id);
const g=$('fx').getContext('2d'),g2=$('fx2').getContext('2d');let destello=0,parts=[],aros=[];
const GRIETA=[[165,375],[230,378],[300,385],[390,377],[440,383],[540,375],[600,378],[660,382],[690,385],[740,375],[800,378],[880,381],[960,378],[1010,378],[1060,385],[1120,378],[1170,372]];
const CASCADAS=[[214,272,578,756,30],[1072,1124,578,756,30],[146,160,535,650,8],[1176,1192,520,660,8]];
const gotas=CASCADAS.flatMap(([a,b,y0,y1,n])=>Array.from({length:n},()=>({x:a+Math.random()*(b-a),y:y0+Math.random()*(y1-y0),y0,y1,v:150+Math.random()*130,l:14+Math.random()*26})));
const motas=Array.from({length:46},()=>nueva({}));
function nueva(m){m.x=165+Math.random()*1005;m.y=370+Math.random()*16;m.v=12+Math.random()*26;m.t=0;m.d=2.5+Math.random()*3;m.r=.7+Math.random()*1.7;m.f=Math.random()*6;return m}
function chispas(x,y,c,n,v){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=(.3+Math.random())*v*34;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.8-40,t:0,d:.45+Math.random()*.6,c,r:1.2+Math.random()*2.6})}}
function onda(x,y,c,grande){aros.push({x,y,c,t:0,d:grande?1.3:.8,R:grande?190:92})}
let ant=performance.now();const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
function cuadro(t){const dt=Math.min(.05,(t-ant)/1000),s=t/1000;ant=t;destello=Math.max(0,destello-dt*1.6);
 g.clearRect(0,0,1344,756);g.globalCompositeOperation='lighter';
 // grieta de mana: resplandor que respira y rayos finos que saltan
 const pulso=.35+.18*Math.sin(s*1.7)+destello;
 for(const [w,al] of [[26,.1],[11,.17],[3,.4]]){g.beginPath();GRIETA.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=`rgba(70,170,255,${al*pulso*1.5})`;g.lineWidth=w*(1+destello);g.lineJoin='round';g.stroke()}
 for(let k=0;k<2+destello*5;k++){const f=Math.floor(s*9+k*7.3),az=n=>{const v=Math.sin((f+k*31)*12.9898+n*78.233)*43758.5453;return v-Math.floor(v)};
  const i=Math.floor(az(1)*(GRIETA.length-3));let [x,y]=GRIETA[i];g.beginPath();g.moveTo(x,y);for(let j=1;j<9;j++){x+=(GRIETA[i+2][0]-GRIETA[i][0])/8;y=GRIETA[i][1]+(az(j+2)-.5)*(22+destello*50);g.lineTo(x,y)}g.strokeStyle='rgba(190,235,255,.6)';g.lineWidth=1.1;g.stroke()}
 for(const m of motas){m.t+=dt;if(m.t>m.d)nueva(m);m.y-=m.v*dt;m.x+=Math.sin(s*1.5+m.f)*7*dt;const al=Math.sin(m.t/m.d*Math.PI);g.fillStyle=`rgba(140,215,255,${al*.8})`;g.beginPath();g.arc(m.x,m.y,m.r,0,7);g.fill()}
 for(const q of gotas){q.y+=q.v*dt;if(q.y>q.y1)q.y=q.y0;const p=(q.y-q.y0)/(q.y1-q.y0);g.strokeStyle=`rgba(190,240,250,${.3*Math.sin(p*Math.PI)})`;g.lineWidth=1.6;g.beginPath();g.moveTo(q.x,q.y);g.lineTo(q.x,q.y+q.l);g.stroke()}
 // reacciones, por encima de las cartas
 g2.clearRect(0,0,1344,756);g2.globalCompositeOperation='lighter';
 aros=aros.filter(a=>(a.t+=dt)<a.d);for(const a of aros){const p=a.t/a.d,R=a.R*(1-(1-p)**3);g2.save();g2.translate(a.x,a.y);g2.scale(1,.72);g2.globalAlpha=1-p;g2.strokeStyle=a.c;g2.shadowColor=a.c;g2.shadowBlur=14;g2.lineWidth=4*(1-p)+1;g2.beginPath();g2.arc(0,0,R,0,7);g2.stroke();g2.lineWidth=1.5;g2.beginPath();g2.arc(0,0,R*.78,0,7);g2.stroke();g2.rotate(p*1.6);for(let i=0;i<12;i++){g2.rotate(.5236);g2.beginPath();g2.moveTo(R*.8,0);g2.lineTo(R*.97,0);g2.stroke()}g2.restore()}
 parts=parts.filter(p=>(p.t+=dt)<p.d);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.96;p.vy=p.vy*.96+90*dt;g2.globalAlpha=1-p.t/p.d;g2.fillStyle=p.c;g2.beginPath();g2.arc(p.x,p.y,p.r,0,7);g2.fill()}g2.globalAlpha=1;if(typeof hilos==='function')hilos(g2,s);
 if(!quieto||parts.length||aros.length||t<900)requestAnimationFrame(cuadro);else setTimeout(()=>requestAnimationFrame(cuadro),120)}
[[-120,430,520,300,150,-40,19],[940,470,560,320,-170,-30,23],[-60,-90,480,260,120,40,26],[900,-60,560,240,-140,30,21],[420,610,560,220,110,-20,28]].forEach(([x,y,w,h,a,b,v])=>{const i=document.createElement('i');i.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;--x:${a}px;--y:${b}px;--v:${v}s`;$('niebla').append(i)});


/* Relámpagos azules ocultos en la niebla, a intervalos irregulares */
const NUBES=[[60,190,420,300],[70,560,460,320],[1290,250,440,320],[1270,560,420,300],[430,40,460,190],[930,50,480,200]].map(([x,y,w,h])=>{const i=document.createElement('i');i.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px`;$('relampagos').append(i);return i});
function relampago(){if(!document.hidden){const n=NUBES[Math.floor(Math.random()*NUBES.length)],f=.45+Math.random()*.5;n.animate([{opacity:0},{opacity:f,offset:.06},{opacity:f*.2,offset:.16},{opacity:f*.85,offset:.24},{opacity:f*.3,offset:.45},{opacity:0}],{duration:900+Math.random()*700});
 if(Math.random()<.4)NUBES[Math.floor(Math.random()*NUBES.length)].animate([{opacity:0},{opacity:f*.6,offset:.2},{opacity:0}],{duration:900,delay:240});if(Math.random()<.3&&document.body.classList.contains('duelo'))setTimeout(()=>Sonido.suena('trueno'),500+Math.random()*900)}setTimeout(relampago,2200+Math.random()*4300)}
if(!quieto)setTimeout(relampago,1500);
