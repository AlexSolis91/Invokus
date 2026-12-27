/* Logotipo de Invoria: la imagen del usuario completa (herramientas/recortar-logo.py). Solo se le agrega el fuego dentro de la O y el círculo de runas que gira detrás */
const LOGO=(()=>{
 const llama='M600 154C612 180 642 194 638 230C636 256 620 270 600 270C580 270 564 256 562 232C560 214 570 206 576 194C580 204 586 208 590 208C584 188 590 170 600 154Z',
  nucleo='M602 204C608 220 622 226 620 244C618 258 610 264 600 264C590 264 581 257 581 245C581 234 588 230 591 222C595 228 598 228 600 228C598 220 599 212 602 204Z';
 const runas=Array.from({length:16},(_,i)=>`<path d="${['M-5 -7L5 7M5 -7L-5 7','M0 -8V8M0 -8L6 -2','M-5 8V-8L5 0L-5 3','M0 -8V8M-5 -3L5 3','M-5 8L0 -8L5 8'][i%5]}" transform="rotate(${i*22.5} 600 213) translate(600 73)"/>`).join('');
 /* La imagen va a 1.25; el centro de su O (511.6, 515.5 en el original) cae en 600, 213 */
 const palabra=`<image href="../imagenes/interfaz/logo.webp" x="${600-(511.6-58)*1.25}" y="${213-(515.5-380)*1.25}" width="${908*1.25}" height="${290*1.25}"/>`;
 return `<svg class="logo" viewBox="20 36 1160 368" role="img" aria-label="Invoria"><defs>
 <linearGradient id="lgMana" x1="0" y1="154" x2="0" y2="270" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d8f6ff"/><stop offset=".4" stop-color="#49b9ff"/><stop offset="1" stop-color="#1546e0"/></linearGradient>
 <radialGradient id="lgAura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4fb4ff" stop-opacity=".75"/><stop offset=".45" stop-color="#2a78e0" stop-opacity=".28"/><stop offset="1" stop-color="#1a4fb8" stop-opacity="0"/></radialGradient>
 <linearGradient id="lgLuz" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="lgFuego" x="-80%" y="-60%" width="260%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
 <mask id="lgCorte" maskUnits="userSpaceOnUse" x="20" y="36" width="1160" height="380" style="mask-type:alpha">${palabra}</mask></defs>
 <ellipse class="lg-aura" cx="600" cy="213" rx="300" ry="215" fill="url(#lgAura)"/>
 <g class="lg-runas" fill="none" stroke="#8fd8ff" stroke-width="2.200"><circle cx="600" cy="213" r="126"/><circle cx="600" cy="213" r="155"/>${runas}</g>
 <g class="lg-letras">${palabra}</g>
 <g transform="translate(600 213) scale(.78) translate(-600 -212)"><g class="lg-llama"><path d="${llama}" fill="#49b9ff" opacity=".8" filter="url(#lgFuego)"/><path d="${llama}" fill="url(#lgMana)"/><path d="${nucleo}" fill="#f2fcff"/></g></g>
 <g mask="url(#lgCorte)"><rect class="lg-luz" x="-480" y="-20" width="220" height="470" fill="url(#lgLuz)"/></g></svg>`})();
