function init(){const cw=vw(),ch=vh();kMin=Math.min(cw/W,(ch-120)/H)*.8;cam.k=Math.min(cw/W,(ch-120)/H)*1.0;cam.k=clampK(cam.k);cam.cx=W/2;cam.cy=H/2+25/cam.k;applyCam();}
addEventListener('resize',()=>{kMin=Math.min(vw()/W,(vh()-120)/H)*.8;applyCam();try{linDock();}catch(e){}});init();
try{if(!localStorage.getItem(HELP_KEY))$('helpModal').classList.add('open');}catch(e){}
window.__v28Sync();
/* v73: la interfaz se pinta primero y el mapa real se arma en el siguiente cuadro,
   así en teléfonos lentos la aplicación responde de una vez en vez de quedarse en blanco */
render();applyCam();
requestAnimationFrame(()=>{
  /* siempre arranca en esquema, sin importar cómo se cerró */
  try{setGeo(false,{instant:true});render();applyCam();}
  catch(e){try{setGeo(false,{instant:true});render();}catch(e2){}}
});
