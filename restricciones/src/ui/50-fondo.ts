/* Interfaz · el fondo satelital.

   Vive fuera del lienzo, en su propia capa, y se mueve con una sola transformación que el
   navegador resuelve en la tarjeta gráfica.  Las imágenes se bajan TODAS al principio, en
   la pantalla de carga, y se quedan en memoria: moverse por el mapa no vuelve a pedir nada. */

interface Window { __fondoCam?: () => void; }

const CIRCUNF = 40075016.686;
const Z_MIN = 13;
const Z_MAX = 17;
let capaFondo: HTMLElement;
/** Un grupo por nivel de acercamiento; se guardan todos, no se destruyen. */
const grupos = new Map<number, HTMLElement>();
/** Todas las teselas ya pedidas, de cualquier nivel. */
const teselas = new Map<string, HTMLImageElement>();
const fallidas = new Set<string>();
/** Las que están colgadas en la página ahora mismo; el resto vive en memoria. */
const colgadas = new Set<string>();
let zActual = -1;
let temporizador = 0;
/* Arranca APAGADO: esta aplicación responde con el mapa de vectores, que ya va dentro
   del archivo.  La foto satelital es un gusto, no un requisito, y se pide solo si el
   usuario la enciende. */
let FONDO: 'sat' | 'osm' | 'none' = 'none';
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
    temporizador = window.setTimeout(ponerTeselas, 60);
  };
}

function grupoDe(z: number): HTMLElement {
  let g = grupos.get(z);
  if (!g) {
    g = document.createElement('div');
    g.style.cssText = 'position:absolute;left:0;top:0;display:none';
    capaFondo.append(g);
    grupos.set(z, g);
  }
  return g;
}

/** Crea la imagen de una tesela si todavía no existe.  Devuelve null si ya falló antes. */
function asegurarTesela(z: number, tx: number, ty: number): HTMLImageElement | null {
  const clave = `${z}/${tx}/${ty}`;
  const ya = teselas.get(clave);
  if (ya) return ya;
  if (fallidas.has(clave)) return null;
  const A = aMundoLL(latDeTy(ty, z), lonDeTx(tx, z));
  const B = aMundoLL(latDeTy(ty + 1, z), lonDeTx(tx + 1, z));
  const im = document.createElement('img');
  im.decoding = 'async';
  im.alt = '';
  im.style.cssText = `position:absolute;left:${A.x - 0.5}px;top:${A.y - 0.5}px;width:${B.x - A.x + 1}px;height:${B.y - A.y + 1}px`;
  im.addEventListener('error', () => { im.remove(); teselas.delete(clave); fallidas.add(clave); });
  im.src = urlTesela(z, tx, ty);
  /* se queda en memoria, pero fuera de la página: solo se cuelgan las que se ven.
     Tener 200 imágenes colgadas obliga al navegador a mantener una capa enorme. */
  teselas.set(clave, im);
  return im;
}

/** Nivel de acercamiento que corresponde a la cámara actual. */
function nivelPara(k: number): number {
  const z = Math.round(Math.log2((CIRCUNF * Math.cos((GEO.lat0 * Math.PI) / 180) * GEO.S * k) / 256) + 0.4);
  return Math.max(Z_MIN, Math.min(Z_MAX, z));
}

function ponerTeselas(): void {
  if (EST.vista !== 'real' || FONDO === 'none' || !EST.capas.fondo) {
    for (const g of grupos.values()) g.style.display = 'none';
    return;
  }
  const z = nivelPara(CAM.k);
  if (z !== zActual) {
    for (const [zz, g] of grupos) g.style.display = zz === z ? '' : 'none';
    zActual = z;
  }
  const nw = aLatLon(CAM.cx - CAM.vw / 2 / CAM.k, CAM.cy - CAM.vh / 2 / CAM.k);
  const se = aLatLon(CAM.cx + CAM.vw / 2 / CAM.k, CAM.cy + CAM.vh / 2 / CAM.k);
  const x0 = Math.floor(txDeLon(nw.lon, z)) - 1, x1 = Math.floor(txDeLon(se.lon, z)) + 1;
  const y0 = Math.floor(tyDeLat(nw.lat, z)) - 1, y1 = Math.floor(tyDeLat(se.lat, z)) + 1;
  const quieren = new Set<string>();
  if ((x1 - x0 + 1) * (y1 - y0 + 1) <= 160)
    for (let ty = y0; ty <= y1; ty++)
      for (let tx = x0; tx <= x1; tx++) {
        const im = asegurarTesela(z, tx, ty);
        if (!im) continue;
        const clave = z + '/' + tx + '/' + ty;
        quieren.add(clave);
        if (!colgadas.has(clave)) { grupoDe(z).append(im); colgadas.add(clave); }
      }
  for (const clave of colgadas)
    if (!quieren.has(clave)) { teselas.get(clave)?.remove(); colgadas.delete(clave); }
  capaFondo.style.opacity = String(opacidadFondo / 100);
  grupoDe(z).style.display = '';
}

function rangoAeropuerto(z: number): { x0: number; x1: number; y0: number; y1: number } {
  const nw = aLatLon(-200, -200);
  const se = aLatLon(GEO.W + 200, GEO.H + 200);
  return {
    x0: Math.floor(txDeLon(nw.lon, z)), x1: Math.floor(txDeLon(se.lon, z)),
    y0: Math.floor(tyDeLat(nw.lat, z)), y1: Math.floor(tyDeLat(se.lat, z)),
  };
}

/**
 * En el máximo detalle no hace falta la foto de los potreros: solo la de donde hay
 * posiciones.  Esto baja la descarga a la mitad sin que se note al usarla.
 */
function cercaDeAlgunaPosicion(z: number, tx: number, ty: number, metros: number): boolean {
  const A = aMundoLL(latDeTy(ty, z), lonDeTx(tx, z));
  const B = aMundoLL(latDeTy(ty + 1, z), lonDeTx(tx + 1, z));
  const cx = (A.x + B.x) / 2, cy = (A.y + B.y) / 2;
  const r = (metros * GEO.S) + Math.abs(B.x - A.x) / 2 + Math.abs(B.y - A.y) / 2;
  for (const id in GEO.pos) {
    const q = GEO.pos[id];
    if (Math.abs(q.x - cx) <= r && Math.abs(q.y - cy) <= r) return true;
  }
  return false;
}
const vale = (z: number, tx: number, ty: number): boolean =>
  z < 16 ? true : cercaDeAlgunaPosicion(z, tx, ty, z >= 17 ? 400 : 700);

/** Cuántas teselas hacen falta para cubrir todo el aeropuerto entre dos niveles. */
function cuentaPrecarga(zMin = Z_MIN, zMax = Z_MAX): number {
  let n = 0;
  for (let z = zMin; z <= zMax; z++) {
    const r = rangoAeropuerto(z);
    for (let ty = r.y0; ty <= r.y1; ty++) for (let tx = r.x0; tx <= r.x1; tx++) if (vale(z, tx, ty)) n++;
  }
  return n;
}

/**
 * Baja la foto satelital de TODO el aeropuerto, de los niveles más lejanos a los más
 * cercanos, con unas pocas descargas a la vez.  Lo que se baja se queda en memoria.
 */
/** Se rinde si el servidor de la foto no responde: no deja la aplicación esperando. */
let avisoFallo: ((m: string) => void) | null = null;
function encenderSatelite(on: boolean): void {
  FONDO = on ? 'sat' : 'none';
  if (!on) { for (const g of grupos.values()) g.style.display = 'none'; return; }
  if (window.__fondoCam) window.__fondoCam();
  ponerTeselas();
}

async function precargarTeselas(
  avisar: (hechas: number, total: number) => void,
  cancelado: () => boolean,
  zMin = Z_MIN, zMax = Z_MAX,
): Promise<void> {
  const total = cuentaPrecarga(zMin, zMax);
  let hechas = 0;
  const cola: [number, number, number][] = [];
  for (let z = zMin; z <= zMax; z++) {
    const r = rangoAeropuerto(z);
    for (let ty = r.y0; ty <= r.y1; ty++) for (let tx = r.x0; tx <= r.x1; tx++) if (vale(z, tx, ty)) cola.push([z, tx, ty]);
  }
  let siguiente = 0;
  const obrero = async (): Promise<void> => {
    while (siguiente < cola.length) {
      if (cancelado()) return;
      const [z, tx, ty] = cola[siguiente++];
      const im = asegurarTesela(z, tx, ty);
      if (im && !im.complete) {
        await new Promise<void>((res) => {
          const fin = (): void => res();
          im.addEventListener('load', fin, { once: true });
          im.addEventListener('error', fin, { once: true });
          setTimeout(fin, 4000);   /* no esperar eternamente a un servidor que no responde */
        });
      }
      hechas++;
      if (hechas % 3 === 0 || hechas === total) avisar(hechas, total);
      if (fallidas.size >= 12 && teselas.size === 0) {
        if (avisoFallo) avisoFallo('No se pudo traer la foto satelital. El mapa funciona igual sin ella.');
        return;
      }
    }
  };
  await Promise.all(Array.from({ length: 6 }, obrero));
  avisar(total, total);
}
