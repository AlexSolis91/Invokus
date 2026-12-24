/* Logotipo de Invokus: letras propias dibujadas a mano. La O, justo al centro, es el círculo de invocación con la llama de mana */
const LOGO=(()=>{
 const L={
  I:'M128 92L232 92L216 116L204 128L204 296L217 318L180 384L143 318L156 296L156 128L144 116Z',
  N:'M232 130L280 130L334 232L334 150L322 130L378 130L366 150L366 324L340 302L279 188L279 282L292 300L232 300L245 282L245 150Z',
  V:'M386 130L442 130L434 148L456 240L480 150L472 130L520 130L506 150L454 330L399 150Z',
  K:'M700 130L758 130L746 150L746 202L786 150L778 130L834 130L770 208L842 332L792 304L746 230L746 282L758 300L700 300L713 282L713 150Z',
  U:'M842 130L900 130L888 150L888 248Q888 274 912 274Q936 274 936 248L936 150L924 130L982 130L970 150L970 250Q970 306 912 306Q854 306 854 250L854 150Z',
  S:'M1096 84L1086 160Q1066 126 1042 130Q1026 134 1028 154Q1032 176 1060 194Q1106 222 1104 268Q1098 326 1040 330Q1010 332 976 372L990 270Q1010 300 1038 294Q1060 288 1058 264Q1054 242 1026 224Q986 198 988 152Q994 100 1042 96Q1068 94 1096 84Z'};
 const letras=Object.values(L).join(''),
  puas='M170 202L-6 213L170 225ZM1050 202L1206 213L1050 225Z',
  aro='M600 111A102 102 0 1 1 600 315A102 102 0 1 1 600 111ZM600 145A68 68 0 1 0 600 281A68 68 0 1 0 600 145Z',
  lanza='M600 0L622 58L613 70L613 120L587 120L587 70L578 58ZM600 82L640 60Q654 84 640 116Q634 92 613 96L587 96Q566 92 560 116Q546 84 560 60ZM600 426L624 352L613 338L613 306L587 306L587 338L576 352ZM600 340L644 372Q664 344 648 310Q640 336 613 330L587 330Q560 336 552 310Q536 344 556 372Z',
  llama='M600 154C612 180 642 194 638 230C636 256 620 270 600 270C580 270 564 256 562 232C560 214 570 206 576 194C580 204 586 208 590 208C584 188 590 170 600 154Z',
  nucleo='M602 204C608 220 622 226 620 244C618 258 610 264 600 264C590 264 581 257 581 245C581 234 588 230 591 222C595 228 598 228 600 228C598 220 599 212 602 204Z';
 const runas=Array.from({length:16},(_,i)=>`<path d="${['M-5 -7L5 7M5 -7L-5 7','M0 -8V8M0 -8L6 -2','M-5 8V-8L5 0L-5 3','M0 -8V8M-5 -3L5 3','M-5 8L0 -8L5 8'][i%5]}" transform="rotate(${i*22.5} 600 213) translate(600 73)"/>`).join('');
 return `<svg class="logo" viewBox="-10 -6 1220 440" role="img" aria-label="Invokus"><defs>
 <linearGradient id="lgOro" x1="0" y1="90" x2="0" y2="345" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6cc"/><stop offset=".2" stop-color="#f7cb62"/><stop offset=".44" stop-color="#c27f22"/><stop offset=".52" stop-color="#5e2f0b"/><stop offset=".6" stop-color="#a8651b"/><stop offset=".8" stop-color="#f3bf55"/><stop offset="1" stop-color="#7c430f"/></linearGradient>
 <linearGradient id="lgBronce" x1="0" y1="0" x2="0" y2="426" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".25" stop-color="#b8682a"/><stop offset=".75" stop-color="#8d4a1c"/><stop offset="1" stop-color="#ffc37a"/></linearGradient>
 <linearGradient id="lgPua" x1="-6" x2="1206" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff4cf" stop-opacity=".2"/><stop offset=".1" stop-color="#ffd886"/><stop offset=".9" stop-color="#ffd886"/><stop offset="1" stop-color="#fff4cf" stop-opacity=".2"/></linearGradient>
 <linearGradient id="lgMana" x1="0" y1="154" x2="0" y2="270" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d8f6ff"/><stop offset=".4" stop-color="#49b9ff"/><stop offset="1" stop-color="#1546e0"/></linearGradient>
 <radialGradient id="lgPozo" cx="600" cy="222" r="70" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1c62c9"/><stop offset=".6" stop-color="#0a2550"/><stop offset="1" stop-color="#040b18"/></radialGradient>
 <radialGradient id="lgAura" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#4fb4ff" stop-opacity=".75"/><stop offset=".45" stop-color="#2a78e0" stop-opacity=".28"/><stop offset="1" stop-color="#1a4fb8" stop-opacity="0"/></radialGradient>
 <linearGradient id="lgLuz" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <filter id="lgRelieve" x="-3%" y="-6%" width="106%" height="112%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="b"/><feSpecularLighting in="b" surfaceScale="6" specularConstant="1.05" specularExponent="22" lighting-color="#fff3cc" result="s"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s"/><feDiffuseLighting in="b" surfaceScale="5" diffuseConstant="1.15" lighting-color="#fff" result="d"><feDistantLight azimuth="235" elevation="55"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="1" k2=".12" result="m"/><feComposite in="m" in2="SourceAlpha" operator="in" result="m"/><feComposite in="s" in2="m" operator="arithmetic" k2=".8" k3="1"/></filter>
 <filter id="lgHumo" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
 <filter id="lgFuego" x="-80%" y="-60%" width="260%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
 <clipPath id="lgCorte"><path d="${letras}"/><path d="${aro}" clip-rule="evenodd"/></clipPath></defs>
 <ellipse class="lg-aura" cx="600" cy="213" rx="600" ry="215" fill="url(#lgAura)"/>
 <g class="lg-runas" fill="none" stroke="#8fd8ff" stroke-width="2.200"><circle cx="600" cy="213" r="126"/><circle cx="600" cy="213" r="155"/>${runas}</g>
 <path d="${lanza}${puas}" fill="#050302" stroke="#050302" stroke-width="9" stroke-linejoin="round"/>
 <g filter="url(#lgRelieve)"><path d="${lanza}" fill="url(#lgBronce)"/><path d="${puas}" fill="url(#lgPua)"/></g>
 <g fill="#000" opacity=".75" filter="url(#lgHumo)" transform="translate(0 12)"><path d="${letras}"/><circle cx="600" cy="213" r="102"/></g>
 <path d="${letras}" fill="#1c0d03" stroke="#1c0d03" stroke-width="13" stroke-linejoin="round"/><circle cx="600" cy="213" r="108" fill="#1c0d03"/>
 <path d="${letras}" fill="none" stroke="#c98232" stroke-width="5" stroke-linejoin="round"/><circle cx="600" cy="213" r="104" fill="none" stroke="#c98232" stroke-width="3"/>
 <circle cx="600" cy="213" r="69" fill="url(#lgPozo)"/>
 <g filter="url(#lgRelieve)" fill="url(#lgOro)"><path d="${letras}"/><path d="${aro}" fill-rule="evenodd"/></g>
 <g clip-path="url(#lgCorte)" fill="#2a1204" stroke="#ffe7a6" stroke-width=".8"><path d="M164 156L188 168L170 164ZM196 262L206 246L203 270ZM252 214L274 224L256 220ZM352 176L364 164L360 184ZM432 232L446 226L440 242ZM720 250L736 262L722 258ZM788 226L800 236L786 234ZM862 196L878 184L870 202ZM942 236L960 228L948 246ZM1010 152L1024 164L1008 162ZM1072 246L1092 240L1078 258ZM1030 316L1048 304L1042 322Z"/></g>
 <g fill="none" stroke="#4a2407" stroke-width="3"><circle cx="600" cy="213" r="85" stroke-dasharray="3 10.350"/></g>
 <g class="lg-llama"><path d="${llama}" fill="#49b9ff" opacity=".8" filter="url(#lgFuego)"/><path d="${llama}" fill="url(#lgMana)"/><path d="${nucleo}" fill="#f2fcff"/></g>
 <g clip-path="url(#lgCorte)"><rect class="lg-luz" x="-260" y="-20" width="220" height="470" fill="url(#lgLuz)"/></g></svg>`})();
