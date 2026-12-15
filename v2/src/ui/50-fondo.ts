/* Interfaz · el fondo satelital.

   Vive fuera del lienzo, en su propia capa de imágenes, y se mueve con una sola
   transformación que el navegador resuelve en la tarjeta gráfica.  Así arrastrar el
   mapa no obliga a reescalar las imágenes. */

interface Window { __fondoCam?: () => void; }

const CIRCUNF = 40075016.686;
let capaFondo: HTMLElement;
let grupoActual: HTMLElement | null = null;
let zActual = -1;
let teselas = new Map<string, HTMLImageElement>();
const fallidas = new Set<string>();
let temporizador = 0;
let FONDO: 'sat' | 'osm' | 'none' = 'sat';
let opacidadFondo = 100;

const urlTesela = (z: number, x: number, y: number): string =>
  FONDO === 'sat'
    ? `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`
    : `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;

const lonDeTx = (x: number, z: number): number => (x / Math.pow(2, z)) * 360 - 180;
const latDeTy = (y: number, z: number): number => {
  const n = Math.PI - (2 * Math.PI * y) / Math.pow(2, z);
  return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
};
const txDeLon = (lon: number, z: number): number => ((lon + 180) / 360) * Math.pow(2, z);
const tyDeLat = (lat: number, z: number): number => {
  const r = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * Math.pow(2, z);
};
const aLatLon = (x: number, y: number): { lat: number; lon: number } => ({
  lat: GEO.lat0 + (GEO.NMAX - y / GEO.S) / GEO.KY,
  lon: GEO.lon0 + (x / GEO.S + GEO.EMIN) / GEO.KX,
});
const aMundoLL = (lat: number, lon: number): { x: number; y: number } => ({
  x: ((lon - GEO.lon0) * GEO.KX - GEO.EMIN) * GEO.S,
  y: (GEO.NMAX - (lat - GEO.lat0) * GEO.KY) * GEO.S,
});

function iniciarFondo(el: HTMLElement): void {
  capaFondo = el;
  window.__fondoCam = () => {
    if (EST.vista !== 'real' || FONDO === 'none') return;
    capaFondo.style.transform =
      `translate3d(${CAM.vw / 2 - CAM.cx * CAM.k}px,${CAM.vh / 2 - CAM.cy * CAM.k}px,0) scale(${CAM.k})`;
    clearTimeout(temporizador);
    temporizador = window.setTimeout(ponerTeselas, 110);
  };
}

function limpiarFondo(): void {
  capaFondo.replaceChildren();
  grupoActual = null; zActual = -1; teselas = new Map();
}

function ponerTeselas(): void {
  if (EST.vista !== 'real' || FONDO === 'none' || !EST.capas.fondo) { if (capaFondo.firstChild) limpiarFondo(); return; }
  const k = CAM.k;
  const nw = aLatLon(CAM.cx - CAM.vw / 2 / k, CAM.cy - CAM.vh / 2 / k);
  const se = aLatLon(CAM.cx + CAM.vw / 2 / k, CAM.cy + CAM.vh / 2 / k);
  let z = Math.round(Math.log2((CIRCUNF * Math.cos((GEO.lat0 * Math.PI) / 180) * GEO.S * k) / 256) + 0.4);
  z = Math.max(11, Math.min(18, z));
  let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
  for (;;) {
    x0 = Math.floor(txDeLon(nw.lon, z)); x1 = Math.floor(txDeLon(se.lon, z));
    y0 = Math.floor(tyDeLat(nw.lat, z)); y1 = Math.floor(tyDeLat(se.lat, z));
    if ((x1 - x0 + 1) * (y1 - y0 + 1) <= 64 || z <= 11) break;
    z--;
  }
  if (z !== zActual) {
    const viejo = grupoActual;
    if (viejo) setTimeout(() => viejo.remove(), 900);
    grupoActual = document.createElement('div');
    grupoActual.style.cssText = 'position:absolute;left:0;top:0';
    capaFondo.append(grupoActual);
    zActual = z; teselas = new Map();
  }
  const quedan = new Set<string>();
  for (let ty = y0; ty <= y1; ty++)
    for (let tx = x0; tx <= x1; tx++) {
      const clave = `${z}/${tx}/${ty}`;
      quedan.add(clave);
      if (teselas.has(clave) || fallidas.has(clave)) continue;
      const A = aMundoLL(latDeTy(ty, z), lonDeTx(tx, z));
      const B = aMundoLL(latDeTy(ty + 1, z), lonDeTx(tx + 1, z));
      const im = document.createElement('img');
      im.decoding = 'async'; im.alt = '';
      im.style.cssText = `position:absolute;left:${A.x - 0.5}px;top:${A.y - 0.5}px;width:${B.x - A.x + 1}px;height:${B.y - A.y + 1}px`;
      im.addEventListener('error', () => { im.remove(); teselas.delete(clave); fallidas.add(clave); });
      im.src = urlTesela(z, tx, ty);
      grupoActual!.append(im);
      teselas.set(clave, im);
    }
  for (const [clave, im] of teselas)
    if (!quedan.has(clave)) {
      const [, a, b] = clave.split('/').map(Number);
      if (a < x0 - 1 || a > x1 + 1 || b < y0 - 1 || b > y1 + 1) { im.remove(); teselas.delete(clave); }
    }
  capaFondo.style.opacity = String(opacidadFondo / 100);
}
