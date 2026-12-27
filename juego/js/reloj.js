/* Reloj para esperar aunque la ventana esté minimizada: el navegador frena los temporizadores de una página oculta, pero no los de un Worker */
const Reloj=(()=>{let w=null,id=0;const p=new Map(),cae=()=>{w=null;for(const f of p.values())setTimeout(f,0);p.clear()};
 try{w=new Worker(URL.createObjectURL(new Blob(['onmessage=e=>setTimeout(()=>postMessage(e.data[0]),e.data[1])'],{type:'text/javascript'})));w.onmessage=e=>{const f=p.get(e.data);p.delete(e.data);f?.()};w.onerror=cae}catch{w=null}
 return {tras(f,ms){if(w&&document.hidden){p.set(++id,f);w.postMessage([id,ms])}else setTimeout(f,ms)},vivo:()=>!!w}})();
