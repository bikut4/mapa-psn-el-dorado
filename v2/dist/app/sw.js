/* Guarda la aplicación y la foto satelital para que abra y se mueva sin internet. */
const CACHE='mapa-psn-v1797324291768';
const SAT='mapa-psn-satelite';
const ARCHIVOS=['./','./index.html','./app.js','./hilo.js','./manifest.webmanifest','./icono.svg',
'./datos/reglas.json','./datos/geo_mapa.json','./datos/esquema.json','./datos/flota.json','./datos/psn_sala.json','./datos/aerolineas.json','./datos/operacion_emb.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==SAT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
    return;
  }
  /* las imágenes del satélite se guardan la primera vez y ya no se vuelven a pedir */
  if(/arcgisonline|tile\.openstreetmap/.test(u.hostname)){
    e.respondWith(caches.open(SAT).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{
      if(res&&(res.ok||res.type==='opaque'))c.put(e.request,res.clone());
      return res;
    }).catch(()=>r))));
  }
});