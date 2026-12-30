/* Filtro de groserías del chat y de los nombres. Aquí solo avisa antes de enviar: quien decide es el servidor, con la misma lista y los mismos pasos (herramientas/supabase-chat.sql, que se arma con herramientas/armar-chat.js).
   r: cualquier palabra que empiece así · p: la palabra exacta o su plural · e: exacta y sin juntar pedazos, porque separada es normal («mi mama da clases») */
const FILTRO=(()=>{
const LISTA={
r:'pendej pndej chinga chingu chingo chinge xinga verga vergot vergud culer culiad culiao culicag cabron kabron cbron mierd mrda malparid gonorrea hijueput hijodeput hijaput joput conchatumadre conchetumare conchesumadre conchasumadre reconchatu gilipoll subnormal estupid stupid idiot imbecil pelotud maricon marikon malnacid mamaguev mamahuev mamavergas chupapoll chupavergas chupapij comemierd carechimb caremond putea puteri putaz putot jodid jodet jodans follad follart violador violart fuck fuk motherf bitch biatch asshole nigger nigga faggot whore cocksuck wank bullshit dickhead porno masturb pajer caralh bucet viado viadinh arrombad piroca foder fodas cuzao filhodaput merda sudaca hitler pedofil pederast huevon guevon cojud zorron',
p:'shit shity shithead puta puto puton putona putita putito puta putisima putisimo culo culito culote pija polla pene vagina teta tetona verguita pinche joto jotito marica marika mariquita tarado tarada baboso babosa zorra perra bastardo bastarda cagon cagona cagada cerote mongolico mongolica cunt slut pussy bastard retard dick cock ojete carajo conio nazi prostituta ramera porra vrg ptm ctm hdp hpta hptm csm ntm vtc fdp stfu kys mamon mamona mamadora',
e:'mamada mamadas matate suicidate mongolo mongola coger cojer cagar joder jodes jodan vetealamierda'};
const PAL=Object.entries(LISTA).flatMap(([t,l])=>[...new Set(l.split(' '))].map(w=>{const x=w.replace(/./g,'(?:$&|\\*)+');return {t,w,uno:new RegExp('^'+x+(t==='p'?'(?:e?s)?$':t==='e'?'$':'')),dentro:new RegExp(x)}}));
const HOMO={а:'a',е:'e',о:'o',р:'p',с:'c',у:'y',х:'x',к:'k',і:'i',т:'t',м:'m',в:'b',н:'h'};
const base=t=>t.normalize('NFKC').toLowerCase().replace(/ñ/g,'ni').normalize('NFD').replace(/[\u0300-\u036f\u200b-\u200f\u2060\ufeff\u00ad]/g,'').replace(/[аеорсухкітмвн]/g,x=>HOMO[x]).replace(/\s+/g,' ');
const cambia=(t,de,a)=>t.replace(/[^]/g,x=>{const i=de.indexOf(x);return i<0?x:a[i]});
function grosero(texto){const b=base(texto),l=b.replace(/([a-z0-9])!(?=[a-z0-9])/g,'$1i');
 for(const v of [cambia(l,'0134578@$€','oieastbase'),cambia(l,'0134578@$€','oleastbase'),b.replace(/[0-9]/g,' ')])for(const w of [v,v.replace(/([a-z*])[^a-z* ]+(?=[a-z*])/g,'$1')]){
  const T=w.split(/[^a-z*]+/).map(x=>x.replace(/^\*+/,'')).filter(x=>x.length===1||x.replace(/\*/g,'').length>1);
  const pares=T.slice(1).map((x,i)=>[T[i],x]).filter(([a,c])=>a.length>1||c.length>1),corto=pares.filter(([a,c])=>a.length<3||c.length<3).map(x=>x.join('')),largo=pares.map(x=>x.join(''));
  const sueltas=T.map(x=>x.length===1?x:' ').join('').split(/ +/).filter(x=>x.length>2);
  for(const p of PAL)if(T.some(x=>p.uno.test(x))||p.t==='p'&&corto.some(x=>p.uno.test(x))||p.t==='r'&&largo.some(x=>p.uno.test(x))||sueltas.some(x=>p.dentro.test(x)))return p.w}
 return ''}
/* Enlaces, correos y teléfonos: nadie necesita darlos aquí y protegen a los menores */
const datos=t=>/(https?:|www\.|[a-z0-9-]\.(com|net|org|ru|xyz|tk|link|app|site|online|mx|es|io)([^a-z]|$)|\.(gg|me|ly)\/|[^ ]@[a-z0-9-]+\.[a-z])/i.test(t)||/[0-9]([ .-]?[0-9]){7}/.test(t);
return {grosero,datos,LISTA}})();
if(typeof module!=='undefined')module.exports=FILTRO;
