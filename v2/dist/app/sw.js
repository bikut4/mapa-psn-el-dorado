/* Guarda la aplicación para que abra sin internet. */
const CACHE='mapa-psn-v1797320999840';
const ARCHIVOS=['./','./index.html','./app.js','./hilo.js','./manifest.webmanifest','./icono.svg',
'./datos/reglas.json','./datos/geo_mapa.json','./datos/esquema.json','./datos/flota.json','./datos/psn_sala.json','./datos/aerolineas.json','./datos/operacion_emb.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin!==location.origin)return;                 /* las teselas del satélite van a la red */
  e.respondUntil ? 0 : e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});