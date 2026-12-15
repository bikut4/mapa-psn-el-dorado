/* Armado de las dos entregas.

   1 · dist/index.html      un solo archivo, se abre con doble clic y funciona sin internet
   2 · dist/app/            la misma aplicación instalable y publicable (GitHub Pages)

   Compila TypeScript con tsc, junta las piezas en el orden declarado y mete los datos.
   Uso: node herramientas/armar.mjs                                                      */
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const R = new URL('..', import.meta.url).pathname;
const leer = (p) => readFileSync(R + p, 'utf8');

const NUCLEO = ['nucleo/10-tipos', 'nucleo/20-red', 'nucleo/25-flota', 'nucleo/30-operacion', 'nucleo/40-analisis'];
const HILO = [...NUCLEO, 'hilo/90-calculo'];
const UI = [...NUCLEO, 'ui/10-estado', 'ui/20-siluetas', 'ui/30-lienzo', 'ui/40-gestos', 'ui/50-fondo', 'ui/90-app'];
const DATOS = ['reglas', 'geo_mapa', 'esquema', 'flota', 'psn_sala', 'aerolineas', 'operacion_emb'];

/* --- 1 · compilar --- */
console.log('compilando TypeScript…');
execFileSync('tsc', ['-p', R + 'tsconfig.json'], { stdio: 'inherit' });

const junta = (lista) => lista.map((f) => leer('build/' + f + '.js')).join('\n');

/* --- 2 · datos --- */
const cadena = (s) =>
  "JSON.parse('" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r/g, '')
    .replace(/\n/g, '\\n').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
    .replace(/<\//g, '<\\/') + "')";

const paquete = {};
for (const d of DATOS) paquete[d] = leer('datos/' + d + '.json').trim();
const paqueteJS = 'var PAQUETE={' + [
  'reglas:' + cadena(paquete.reglas),
  'geo:' + cadena(paquete.geo_mapa),
  'esquema:' + cadena(paquete.esquema),
  'flota:' + cadena(paquete.flota),
  'sala:' + cadena(paquete.psn_sala),
  'aerolineas:' + cadena(paquete.aerolineas),
  'operacion:' + cadena(paquete.operacion_emb),
].join(',') + '};';

/* --- 3 · armar el archivo suelto --- */
const plantilla = leer('src/pagina.html');
const estilos = leer('src/estilos.css');
const app = junta(UI);
/* el archivo suelto lleva también el calculador: si el navegador no deja crear el hilo
   (pasa al abrir desde el disco), el mismo código corre en la página */
const appSuelto = junta([...UI, 'hilo/90-calculo']);
const hilo = junta(HILO);

const arranqueSuelto = `
(function(){
  var fuente = document.getElementById('codigoHilo') ? document.getElementById('codigoHilo').textContent : null;
  arrancar(PAQUETE, fuente);
})();`;

const sueltoHtml = plantilla
  .replace('<!--@manifiesto@-->', '')
  .replace('/*@estilos@*/', estilos)
  .replace('/*@datos@*/', paqueteJS)
  .replace('/*@app@*/', appSuelto)
  .replace('/*@arranque@*/', arranqueSuelto)
  .replace('</body>', '<script type="text/plain" id="codigoHilo">' + hilo.replace(/<\//g, '<\\/') + '</script>\n</body>');

mkdirSync(R + 'dist', { recursive: true });
writeFileSync(R + 'dist/index.html', sueltoHtml);

/* --- 4 · armar la app publicable --- */
const salidaApp = R + 'dist/app';
if (existsSync(salidaApp)) rmSync(salidaApp, { recursive: true });
mkdirSync(salidaApp + '/datos', { recursive: true });

const manifiesto = {
  name: 'Mapa PSN El Dorado',
  short_name: 'Mapa PSN',
  description: 'Restricciones y ocupación de las posiciones de estacionamiento de El Dorado',
  start_url: './',
  display: 'standalone',
  background_color: '#eef2f6',
  theme_color: '#0f172a',
  lang: 'es-CO',
  icons: [{ src: './icono.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' }],
};
const icono = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#0f172a"/><path fill="#38bdf8" d="M256 72c-14 0-24 11-24 25v96l-120 74v34l120-38v84l-34 26v26l58-16 58 16v-26l-34-26v-84l120 38v-34l-120-74V97c0-14-10-25-24-25z"/></svg>`;

const arranqueApp = `
(async function(){
  var base = './datos/';
  var nombres = ['reglas','geo_mapa','esquema','flota','psn_sala','aerolineas','operacion_emb'];
  var partes = await Promise.all(nombres.map(function(n){ return fetch(base+n+'.json').then(function(r){return r.json();}); }));
  var P = {reglas:partes[0],geo:partes[1],esquema:partes[2],flota:partes[3],sala:partes[4],aerolineas:partes[5],operacion:partes[6]};
  arrancar(P, './hilo.js');
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(function(){});
})();`;

const appHtml = plantilla
  .replace('<!--@manifiesto@-->', '<link rel="manifest" href="./manifest.webmanifest"><link rel="icon" href="./icono.svg">')
  .replace('/*@estilos@*/', estilos)
  .replace('<script>/*@datos@*/</script>', '')
  .replace('<script>/*@app@*/</script>', '<script src="./app.js"></script>')
  .replace('/*@arranque@*/', arranqueApp);

writeFileSync(salidaApp + '/index.html', appHtml);
writeFileSync(salidaApp + '/app.js', app);
writeFileSync(salidaApp + '/hilo.js', hilo);
writeFileSync(salidaApp + '/manifest.webmanifest', JSON.stringify(manifiesto, null, 1));
writeFileSync(salidaApp + '/icono.svg', icono);
for (const d of DATOS) cpSync(R + 'datos/' + d + '.json', salidaApp + '/datos/' + d + '.json');

const version = 'v' + Date.now();
const sw = `/* Guarda la aplicación y la foto satelital para que abra y se mueva sin internet. */
const CACHE='mapa-psn-${version}';
const SAT='mapa-psn-satelite';
const ARCHIVOS=['./','./index.html','./app.js','./hilo.js','./manifest.webmanifest','./icono.svg',
${DATOS.map((d) => `'./datos/${d}.json'`).join(',')}];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==SAT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
    return;
  }
  /* las imágenes del satélite se guardan la primera vez y ya no se vuelven a pedir */
  if(/arcgisonline|tile\\.openstreetmap/.test(u.hostname)){
    e.respondWith(caches.open(SAT).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{
      if(res&&(res.ok||res.type==='opaque'))c.put(e.request,res.clone());
      return res;
    }).catch(()=>r))));
  }
});`;
writeFileSync(salidaApp + '/sw.js', sw);

const kb = (s) => (s.length / 1024).toFixed(0) + ' KB';
console.log('dist/index.html  ', kb(sueltoHtml), '(un archivo, doble clic)');
console.log('dist/app/        ', 'app.js', kb(app), '· hilo.js', kb(hilo), '· datos', kb(Object.values(paquete).join('')));
