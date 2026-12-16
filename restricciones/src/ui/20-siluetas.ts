/* Interfaz · las siluetas de aeronave, dibujadas una vez y reutilizadas.

   En la versión anterior cada avión era un grupo de elementos SVG dentro del documento:
   137 grupos con sus trazos, textos y círculos, casi 7.000 elementos que el navegador
   tenía que volver a medir y dibujar en cada movimiento.  Aquí cada tipo de avión se
   convierte UNA vez en un Path2D en metros, y dibujarlo es una operación del lienzo. */

interface Silueta {
  /** Contorno principal (ala, fuselaje, cola) en metros, centrado en el origen. */
  cuerpo: Path2D;
  /** Motores y hélices. */
  piezas: Path2D;
  /** Ventanilla y techo de cabina, en claro. */
  claro: Path2D;
  /** Envergadura y longitud reales, en metros. */
  b: number;
  l: number;
}

let FLOTA: FlotaDatos;
const SILUETAS = new Map<string, Silueta>();

function cargarGeometriaFlota(f: FlotaDatos): void { FLOTA = f; }

type Av = FlotaDatos['acft'][string];

const avFus = (d: Av): string => {
  const L = d.l, hw = d.w || L * 0.052;
  return `M0 ${-L / 2}Q${hw} ${-L * 0.455} ${hw} ${-L * 0.3}L${hw} ${L * 0.16}Q${hw * 0.92} ${L * 0.38} ${hw * 0.22} ${L * 0.49}L${-hw * 0.22} ${L * 0.49}Q${-hw * 0.92} ${L * 0.38} ${-hw} ${L * 0.16}L${-hw} ${-L * 0.3}Q${-hw} ${-L * 0.455} 0 ${-L / 2}Z`;
};
const avAla = (d: Av): string => {
  const L = d.l, B = d.b, y0 = d.high ? -L * 0.1 : -L * 0.03;
  const s = (B / 2) * Math.tan(((d.sw || 27) * Math.PI) / 180), c0 = L * 0.23, c1 = L * 0.075;
  return `M0 ${y0}L${B / 2} ${y0 + s}L${B / 2} ${y0 + s + c1}L0 ${y0 + c0}L${-B / 2} ${y0 + s + c1}L${-B / 2} ${y0 + s}Z`;
};
const avEstab = (d: Av): string => {
  const L = d.l, B = d.b, tb = B * 0.36, ty = L * 0.39, ts = (tb / 2) * 0.55, tc0 = L * 0.095, tc1 = L * 0.04;
  return `M0 ${ty}L${tb / 2} ${ty + ts}L${tb / 2} ${ty + ts + tc1}L0 ${ty + tc0}L${-tb / 2} ${ty + ts + tc1}L${-tb / 2} ${ty + ts}Z`;
};
const avDeriva = (d: Av): string => {
  const L = d.l;
  return `M0 ${L * 0.3}L${L * 0.028} ${L * 0.47}L${-L * 0.028} ${L * 0.47}Z`;
};
function avWinglets(d: Av): string[] {
  const L = d.l, B = d.b, o: string[] = [];
  if (d.prop || d.nose) return o;
  const y0 = d.high ? -L * 0.1 : -L * 0.03;
  const s = (B / 2) * Math.tan(((d.sw || 27) * Math.PI) / 180), c1 = L * 0.075, t = L * 0.018;
  for (const sg of [1, -1]) {
    const x = (sg * B) / 2, y = y0 + s;
    o.push(`M${x} ${y}L${x - sg * t * 1.2} ${y - L * 0.035}L${x - sg * t * 1.2} ${y + c1 * 0.8}L${x} ${y + c1}Z`);
  }
  return o;
}
function avMotores(d: Av): [number, number, number, number][] {
  const L = d.l, B = d.b, o: [number, number, number, number][] = [];
  if (d.rear) {
    const ex = (d.w || L * 0.052) * 2.2, ey = L * 0.17, el = L * 0.15, ew = L * 0.05;
    o.push([ex, ey, ew, el], [-ex, ey, ew, el]);
  } else if (!d.nose) {
    const sw = ((d.sw || 27) * Math.PI) / 180, y0 = d.high ? -L * 0.1 : -L * 0.03;
    for (const k of d.epos || [0.33]) {
      const x = (k * B) / 2, yle = y0 + x * Math.tan(sw);
      const el = d.turbo ? L * 0.2 : L * 0.15, ew = d.turbo ? L * 0.055 : L * 0.065;
      o.push([x, yle - el * 0.45, ew, el], [-x, yle - el * 0.45, ew, el]);
    }
  }
  if (d.rear3) o.push([0, L * 0.3, L * 0.06, L * 0.14]);
  return o;
}
function avHelices(d: Av): [number, number, number, number][] {
  const L = d.l, B = d.b, o: [number, number, number, number][] = [];
  if (!d.prop) return o;
  if (d.nose) { o.push([0, -L * 0.44, B * 0.17, L * 0.04]); return o; }
  const sw = ((d.sw || 3) * Math.PI) / 180, y0 = d.high ? -L * 0.1 : -L * 0.03;
  for (const k of d.epos || [0.33]) {
    const x = (k * B) / 2, yle = y0 + x * Math.tan(sw);
    o.push([x, yle - L * 0.205, B * 0.145, L * 0.032], [-x, yle - L * 0.205, B * 0.145, L * 0.032]);
  }
  return o;
}
const rectRedondo = (p: Path2D, x: number, y: number, w: number, h: number, r: number): void => {
  p.roundRect(x - w / 2, y, w, h, Math.min(r, w / 2, h / 2));
};

/** La silueta de un tipo de avión; si no se conoce, la del tipo más parecido por tamaño. */
function silueta(modelo: string): Silueta {
  const hecha = SILUETAS.get(modelo);
  if (hecha) return hecha;
  const d = FLOTA.acft[modelo] || FLOTA.acft['320'];
  const cuerpo = new Path2D();
  cuerpo.addPath(new Path2D(avAla(d)));
  for (const w of avWinglets(d)) cuerpo.addPath(new Path2D(w));
  cuerpo.addPath(new Path2D(avEstab(d)));
  cuerpo.addPath(new Path2D(avFus(d)));
  cuerpo.addPath(new Path2D(avDeriva(d)));
  const piezas = new Path2D();
  for (const [x, y, w, h] of avMotores(d)) rectRedondo(piezas, x, y, w, h, w / 2);
  for (const [x, y, w, h] of avHelices(d)) rectRedondo(piezas, x, y, w, h, h / 2);
  const claro = new Path2D();
  const L = d.l, hw = d.w || L * 0.052;
  claro.addPath(new Path2D(
    `M0 ${-L * 0.47}Q${hw * 0.8} ${-L * 0.44} ${hw * 0.62} ${-L * 0.37}L${-hw * 0.62} ${-L * 0.37}Q${-hw * 0.8} ${-L * 0.44} 0 ${-L * 0.47}Z`));
  if (!d.nose) rectRedondo(claro, 0, -L * 0.33, hw * 0.68, L * 0.52, hw * 0.34);
  const s: Silueta = { cuerpo, piezas, claro, b: d.b, l: d.l };
  SILUETAS.set(modelo, s);
  return s;
}

/** Qué modelo dibujar en una posición, según lo que se sepa. */
function modeloParaPosicion(p: number): string {
  if (EST.modelo && FLOTA.acft[EST.modelo] && cabe(p, RED.catDeModelo.get(EST.modelo) ?? -1)) return EST.modelo;
  const cat = EST.cat >= 0 && cabe(p, EST.cat) ? EST.cat : catAsumida(p);
  return MODELO_POR_CAT[cat] || '320';
}
const MODELO_POR_CAT = ['AT7', '320', '752', '788', '744'];

/** Envergadura con la que se dibuja: estandarizada por categoría, o la real del tipo. */
function envergaduraDe(p: number, modelo: string): number {
  if (EST.tamano === 'real') return FLOTA.enverg[modelo] || FLOTA.acft[modelo]?.b || 35;
  const cat = EST.modelo && cabe(p, RED.catDeModelo.get(EST.modelo) ?? -1)
    ? RED.catDeModelo.get(EST.modelo)!
    : EST.cat >= 0 && cabe(p, EST.cat) ? EST.cat : catAsumida(p);
  return FLOTA.env_std[CATS[cat]] || 35;
}

/* ---------- estampas: cada silueta dibujada una vez y pegada ----------
   Rellenar 137 contornos con sus motores en cada cuadro es lo más caro que queda.
   Cada combinación de tipo, color y tamaño se dibuja UNA vez en un lienzo pequeño y
   después solo se pega girada, que es una operación del navegador. */
interface Estampa { lienzo: HTMLCanvasElement; lado: number; }
const ESTAMPAS = new Map<string, Estampa>();
/** Tamaños a los que se guarda la estampa; se pega escalada al tamaño exacto. */
const ESCALONES = [12, 18, 26, 38, 54, 76, 108, 152, 214, 300];
const escalonDe = (px: number): number => {
  for (const e of ESCALONES) if (px <= e) return e;
  return 0;                      /* más grande que el último: se dibuja el trazo real */
};

function estampaDe(modelo: string, color: string, escalon: number, dpr: number): Estampa {
  const clave = modelo + '|' + color + '|' + escalon + '|' + dpr;
  const ya = ESTAMPAS.get(clave);
  if (ya) return ya;
  const s = silueta(modelo);
  const largo = Math.max(s.b, s.l);
  /* el lienzo es cuadrado para poder girarlo sin recortar */
  const lado = Math.ceil(escalon * (largo / s.b) * 1.08);
  const c = document.createElement('canvas');
  c.width = Math.ceil(lado * dpr);
  c.height = Math.ceil(lado * dpr);
  const g = c.getContext('2d')!;
  const esc = (escalon / s.b) * dpr;
  g.setTransform(esc, 0, 0, esc, (lado * dpr) / 2, (lado * dpr) / 2);
  g.fillStyle = color;
  g.fill(s.cuerpo);
  g.fill(s.piezas);
  if (escalon >= 38) {
    g.fillStyle = '#ffffff';
    g.globalAlpha = 0.4;
    g.fill(s.claro);
  }
  const e: Estampa = { lienzo: c, lado };
  ESTAMPAS.set(clave, e);
  return e;
}
