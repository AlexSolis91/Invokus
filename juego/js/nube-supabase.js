/* Conexión real con Supabase: entrar con Google y guardar la partida. nube.js solo usa estas funciones. Tablas y permisos: herramientas/supabase.sql */
export async function conecta({url,clave}){
 const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/+esm');
 const s=createClient(url,clave,{auth:{flowType:'pkce',storageKey:'konvokus.sesion'}}),ya=({data,error})=>{if(error)throw error;return data},fila=d=>d&&{...d,cuando:Date.parse(d.cuando)||0};
 const quien=u=>u?{uid:u.id,correo:u.email||'',foto:(u.user_metadata?.avatar_url||u.user_metadata?.picture||'').replace(/=s\d+(-c)?$/,'=s256-c')}:null;
 return {
  /* Avisa al abrir y solo cuando cambia la persona. El aviso va fuera de la llamada de Supabase, que se traba si se la usa ahí dentro */
  alCambiar(f){let antes;s.auth.onAuthStateChange((e,x)=>{const u=quien(x?.user),id=u?.uid||'';if(id===antes)return;antes=id;setTimeout(()=>f(u),0)})},
  /* Lleva a la página de Google y regresa al juego */
  entra:async()=>ya(await s.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname.replace(/\/$/,'/index.html'),queryParams:{prompt:'select_account'}}})),
  sale:async()=>{const {error}=await s.auth.signOut({scope:'local'});if(error)throw error},
  lee:async uid=>fila(ya(await s.from('partidas').select('*').eq('uid',uid).maybeSingle())),
  async guarda(uid,d,base){const r=ya(await s.rpc('guardar_partida',{p_datos:d.datos,p_nombre:d.nombre,p_heroe:d.heroe,p_nivel:d.nivel,p_equipo:d.equipo,p_base:base}));return 'choque' in r?{choque:fila(r.choque)}:r},
  /* Oro, plata y cartas: servidor/boveda.js */
  boveda:async x=>ya(await s.functions.invoke('boveda',{body:x})),
  /* Chat global. Tablas y reglas: herramientas/supabase-chat.sql */
  chat:(()=>{let canal;const pide=async(f,x)=>ya(await s.rpc(f,x));return {
   lee:async()=>ya(await s.from('chat_mensajes').select('id,uid,nombre,heroe,nivel,texto,borrado,cuando').order('id',{ascending:false}).limit(80)),
   envia:t=>pide('chat_enviar',{p_texto:t}),presente:l=>pide('chat_presente',{p_lista:l}),reporta:i=>pide('chat_reportar',{p_id:i}),modera:(i,m)=>pide('chat_moderar',{p_id:i,p_minutos:m}),
   adios:()=>pide('chat_se_va').catch(()=>{}),
   escucha(f,estado){canal=s.channel('chat-global').on('postgres_changes',{event:'*',schema:'public',table:'chat_mensajes'},x=>{if(x.new?.id)f(x.new)}).subscribe(e=>estado(e==='SUBSCRIBED'))},
   para(){if(canal)s.removeChannel(canal);canal=null}}})(),
  /* Duelos online. Tablas y reglas: herramientas/supabase-duelos.sql; el duelo lo lleva la función «duelo» (servidor/) */
  online:(()=>{let canal;const pide=async(f,x)=>ya(await s.rpc(f,x));return {
   salas:()=>pide('salas_lee'),crea:c=>pide('sala_crea',{p_clave:c}),cierra:()=>pide('sala_cierra'),late:()=>pide('sala_late'),entra:(i,c)=>pide('sala_entra',{p_id:i,p_clave:c}),
   desafia:u=>pide('desafia',{p_uid:u}),responde:(i,r)=>pide('desafio_responde',{p_id:i,p_resp:r}),cancela:i=>pide('desafio_cancela',{p_id:i}),no:b=>pide('desafios_no',{p_no:b}),
   latido:d=>pide('duelo_late',{p_duelo:d}),pasos:async(d,n)=>ya(await s.from('duelo_pasos').select('datos').eq('duelo',d).gt('n',n).order('n')).map(x=>x.datos),pide:async x=>ya(await s.functions.invoke('duelo',{body:x})),
   escucha(desafio,paso,estado){canal=s.channel('duelos').on('postgres_changes',{event:'*',schema:'public',table:'desafios'},x=>{if(x.new?.id)desafio(x.new)}).on('postgres_changes',{event:'INSERT',schema:'public',table:'duelo_pasos'},x=>paso(x.new)).subscribe(e=>estado(e==='SUBSCRIBED'))},
   para(){if(canal)s.removeChannel(canal);canal=null}}})()}}
