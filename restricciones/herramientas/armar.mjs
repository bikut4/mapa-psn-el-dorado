/* Arma las dos entregas: el archivo suelto y la app instalable.
   Uso: node herramientas/armar.mjs                                        */
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const R = new URL('..', import.meta.url).pathname;
const leer = (p) => readFileSync(R + p, 'utf8');
const ORDEN = ['nucleo/10-tipos', 'nucleo/20-red', 'ui/10-estado', 'ui/20-siluetas',
  'ui/30-lienzo', 'ui/40-gestos', 'ui/50-fondo', 'ui/90-app'];
const DATOS = ['reglas', 'geo_mapa', 'esquema', 'flota'];

console.log('compilando TypeScript…');
execFileSync('tsc', ['-p', R + 'tsconfig.json'], { stdio: 'inherit' });

const app = ORDEN.map((f) => leer('build/' + f + '.js')).join('\n');
const cadena = (s) =>
  "JSON.parse('" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '')
    .replace(/\n/g, '\\n').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
    .replace(/<\//g, '<\\/') + "')";

const paquete = {};
for (const d of DATOS) paquete[d] = leer('datos/' + d + '.json').trim();
const paqueteJS = 'var PAQUETE={reglas:' + cadena(paquete.reglas) +
  ',geo:' + cadena(paquete.geo_mapa) + ',esquema:' + cadena(paquete.esquema) +
  ',flota:' + cadena(paquete.flota) + '};';

const plantilla = leer('src/pagina.html');
const estilos = leer('src/estilos.css');

const suelto = plantilla
  .replace('<!--@manifiesto@-->', '')
  .replace('/*@estilos@*/', estilos)
  .replace('/*@datos@*/', paqueteJS)
  .replace('/*@app@*/', app)
  .replace('/*@arranque@*/', 'arrancar(PAQUETE);');
mkdirSync(R + 'dist', { recursive: true });
writeFileSync(R + 'dist/index.html', suelto);

const salida = R + 'dist/app';
if (existsSync(salida)) rmSync(salida, { recursive: true });
mkdirSync(salida + '/datos', { recursive: true });
const manifiesto = {
  name: 'Restricciones PSN El Dorado', short_name: 'Restricciones PSN',
  description: 'Qué posiciones se cierran al ocupar cada posición de estacionamiento de El Dorado',
  start_url: './', display: 'standalone', background_color: '#eef2f6', theme_color: '#0f172a',
  lang: 'es-CO', icons: [{ src: './icono.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
};
const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0f172a"/><circle cx="256" cy="256" r="132" fill="none" stroke="#f87171" stroke-width="40"/><path d="M163 163l186 186" stroke="#f87171" stroke-width="40" stroke-linecap="round"/></svg>`;
const arranqueApp = `
(async function(){
  var n=['reglas','geo_mapa','esquema','flota'];
  var p=await Promise.all(n.map(function(x){return fetch('./datos/'+x+'.json').then(function(r){return r.json();});}));
  arrancar({reglas:p[0],geo:p[1],esquema:p[2],flota:p[3]});
  if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(function(){});
})();`;
writeFileSync(salida + '/index.html', plantilla
  .replace('<!--@manifiesto@-->', '<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./icono.svg">')
  .replace('/*@estilos@*/', estilos)
  .replace('<script>/*@datos@*/</script>', '')
  .replace('<script>/*@app@*/</script>', '<script src="./app.js"></script>')
  .replace('/*@arranque@*/', arranqueApp));
writeFileSync(salida + '/app.js', app);
writeFileSync(salida + '/manifest.webmanifest', JSON.stringify(manifiesto, null, 1));
writeFileSync(salida + '/icono.svg', icono);
for (const d of DATOS) cpSync(R + 'datos/' + d + '.json', salida + '/datos/' + d + '.json');
const version = 'v' + Date.now();
writeFileSync(salida + '/sw.js', `/* Guarda la aplicación y la foto satelital para abrir sin internet. */
const CACHE='restricciones-${version}';
const SAT='restricciones-satelite';
const ARCHIVOS=['./','./index.html','./app.js','./manifest.webmanifest','./icono.svg',
${DATOS.map((d) => `'./datos/${d}.json'`).join(',')}];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==SAT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin===location.origin){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));return;}
  if(/arcgisonline|tile\\.openstreetmap/.test(u.hostname)){
    e.respondWith(caches.open(SAT).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{
      if(res&&(res.ok||res.type==='opaque'))c.put(e.request,res.clone());return res;}).catch(()=>r))));
  }
});`);
const kb = (s) => (s.length / 1024).toFixed(0) + ' KB';
console.log('dist/index.html  ', kb(suelto), '(un archivo, doble clic)');
console.log('dist/app/        ', 'app.js', kb(app), '· datos', kb(Object.values(paquete).join('')));
