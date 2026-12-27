/* Ficha del jugador: la figura con la tela al viento, respiración y un destello en el arma (o runas que laten).
   Imagen y máscara: herramientas/recortar-caballero.py y recortar-heroes.py */
const FICHA=(()=>{
const FR=`precision highp float;varying vec2 v;uniform sampler2D uI,uK;uniform float uT,uV,uR;
void main(){vec2 p=v;vec3 k=texture2D(uK,p).rgb;float t=uT,f=(1.-p.x)*9.+p.y*4.;
 float o=sin(f-t*3.1)+.45*sin(f*1.9-t*4.7+p.y*6.),c=cos(f*.8-t*2.6);
 vec2 d=vec2(k.r*(o*.012+uV*.035),k.r*(c*.017+o*.006-uV*.02));
 d.y+=sin(t*1.7)*.0022*(1.-smoothstep(.25,.62,p.y));
 vec4 a=texture2D(uI,p+d);a.rgb*=1.+k.r*o*.09;
 float s=(p.x*.55+p.y)-mod(t*.42,2.6)-.45,b=texture2D(uK,p).b;vec3 w=(exp(-s*s*900.)*.95+exp(-s*s*90.)*.22)*vec3(1.,.96,.85),r=(.5+.5*sin(t*2.1-p.y*5.))*vec3(.18,.62,.5);
 a.rgb+=a.a*b*mix(w,r,uR);
 gl_FragColor=a;}`;
let gl,cv,U={},vi=0,obj=0,ult=0,listo=false;const foto=s=>new Promise((r,x)=>{const i=new Image();i.onload=()=>r(i);i.onerror=x;i.src=s});
let turno=0,runas=0;
/* C: figura y máscara; M: medidas en el mapa (tablero-heroes.js) */
async function monta(d,C,M){const yo=++turno;listo=false;runas=C.runas||0;d.insertAdjacentHTML('afterbegin',`<div id="heroe" style="${M.luz?`filter:brightness(${M.luz}) drop-shadow(0 0 1.5px #fff8) drop-shadow(0 3px 3px #0007);`:''}width:${M.W}px;height:${M.H}px;left:${-M.x}px;--sube:${-M.y}px"><img alt="" src="${C.i}"></div>`);const h=d.firstChild;try{
 cv=document.createElement('canvas');cv.width=C.w*.75;cv.height=C.h*.75;gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:true});if(!gl)return;
 const s=(t,c)=>{const x=gl.createShader(t);gl.shaderSource(x,c);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();
 gl.attachShader(p,s(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}'));gl.attachShader(p,s(gl.FRAGMENT_SHADER,FR));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);for(const u of['uI','uK','uT','uV','uR'])U[u]=gl.getUniformLocation(p,u);
 (await Promise.all([foto(C.i),foto(C.m)])).forEach((i,n)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!n);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const [a,b] of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)});
 if(yo!==turno)return;gl.uniform1i(U.uI,0);gl.uniform1f(U.uR,runas);gl.uniform1i(U.uK,1);pinta(0);h.replaceChildren(cv);listo=true;cv.addEventListener('webglcontextlost',()=>{if(yo!==turno)return;listo=false;h.innerHTML=`<img alt="" src="${C.i}">`});requestAnimationFrame(m=>cuadro(m,yo))}catch(e){console.error('Personaje sin animación: '+e.message)}}
function pinta(t){gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(U.uT,t);gl.uniform1f(U.uV,vi);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function cuadro(ms,yo){if(!listo||yo!==turno)return;requestAnimationFrame(m=>cuadro(m,yo));if(ms-ult<30||document.hidden||window.RAPIDO||G.quieto||DUELOS.abierto())return;ult=ms;vi+=(obj-vi)*.12;pinta(ms/1000%3600)}
return {monta,anda:x=>obj=x?1:0,estado:()=>({listo,vi})}})();
