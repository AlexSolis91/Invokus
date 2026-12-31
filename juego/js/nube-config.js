/* Datos públicos del proyecto de Supabase: {url:'https://….supabase.co',clave:'clave publicable (sb_publishable_… o anon)'}. No son secretos: lo que protege las partidas son las reglas de herramientas/supabase.sql. Nunca poner aquí la clave secreta (service_role).
   Con null el juego funciona como antes, solo en este navegador. */
/* boveda: true solo cuando en Supabase ya estén herramientas/supabase-boveda.sql y la función «boveda»; mientras tanto el juego guarda todo como antes */
const NUBE_CONFIG={url:'https://wgwgdsbvupjflerdvnba.supabase.co',clave:'sb_publishable_949lJZQ7hEYu04FdVajnJQ_I1btV_N2',boveda:true};
/* Cuentas con velocidad ×2 y ×4 en los duelos (número interno de Supabase, nunca el correo). El resto juega a velocidad normal hasta que exista el Pase Premium; ese deberá comprobarlo el servidor */
/* Vacía desde el 2026-12-31 a petición del usuario, para medir cuánto oro se consigue a ×1. Para devolver ×2 y ×4 a su cuenta: ['ea9c4709-04a2-402b-bb21-f85f95f21ab6'] */
const CUENTAS_VELOCES=[];
