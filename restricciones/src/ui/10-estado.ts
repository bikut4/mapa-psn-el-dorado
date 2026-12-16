/* Interfaz · el estado de lo que se está mirando. */

interface Esquema {
  W: number;
  H: number;
  pos: Record<string, { x: number; y: number; rot: number }>;
  zonas: { key: string; t: string; x: number; y: number; w: number; h: number }[];
  edificios: { key?: string; t?: string; x: number; y: number; w: number; h: number }[];
}
interface GeoDatos {
  W: number; H: number; S: number;
  lat0: number; lon0: number; EMIN: number; NMAX: number; KX: number; KY: number;
  pos: Record<string, { x: number; y: number; rot: number; est?: number }>;
  rw: Record<string, [number, number]>;
  taxi: { name?: string; w?: number; pts: [number, number][] }[];
  spots: { id: string; x: number; y: number }[];
  blds: { pts: [number, number][]; name?: string }[];
}
interface FlotaDatos {
  acft: Record<string, { b: number; l: number; sw?: number; epos?: number[]; rear?: number; rear3?: number; prop?: number; nose?: number; high?: number; turbo?: number; w?: number }>;
  enverg: Record<string, number>;
  env_std: Record<string, number>;
}

const EST = {
  /** Posiciones elegidas, por índice. */
  seleccion: new Set<number>(),
  /** Avión elegido, si lo hay. */
  modelo: null as string | null,
  /** Categoría elegida, si no hay modelo. */
  cat: -1,
  vista: 'real' as 'real' | 'esquema',
  tamano: 'cat' as 'cat' | 'real',
  capas: { plataformas: true, pistas: true, calles: true, edificios: true, rotulos: true, fondo: false },
  /** Atenuar las posiciones donde el avión elegido no cabe. */
  atenuarNoCaben: true,
  /** De a una por defecto; con esto encendido se pueden elegir varias a la vez. */
  multiple: false,
  moviendo: false,
};

/** Resultado del motor para la selección actual, recalculado solo cuando cambia. */
const AFECTADAS = new Map<number, Afectacion>();
/** Posiciones donde cabe el avión elegido. */
const CABEN = new Set<number>();
let afectadasFirma = '';

/** La categoría con la que se evalúa una posición ahora mismo. */
function catDeTrabajo(p: number): number {
  if (EST.modelo) {
    const c = RED.catDeModelo.get(EST.modelo);
    if (c !== undefined) return c;
  }
  if (EST.cat >= 0) return EST.cat;
  return catAsumida(p);
}

/** ¿Hay un avión elegido (modelo o categoría)? */
const hayAvion = (): boolean => !!EST.modelo || EST.cat >= 0;

function recalcular(): void {
  const firma = [...EST.seleccion].join(',') + '|' + (EST.modelo || '') + '|' + EST.cat;
  if (firma === afectadasFirma) return;
  afectadasFirma = firma;

  CABEN.clear();
  if (hayAvion()) {
    const c = EST.modelo ? RED.catDeModelo.get(EST.modelo) ?? -1 : EST.cat;
    for (const p of dondeCabe(c)) CABEN.add(p);
  }

  if (typeof marcarE15 === 'function') marcarE15();
  AFECTADAS.clear();
  const salida: Afectacion[] = [];
  for (const p of EST.seleccion) {
    const cat = hayAvion() && cabe(p, catDeTrabajo(p)) ? catDeTrabajo(p) : catAsumida(p);
    if (hayAvion() && !cabe(p, cat)) continue;    /* ese avión no entra ahí: no cierra nada */
    const n = afectadasDe(p, cat, EST.modelo, salida);
    for (let i = 0; i < n; i++) {
      const a = salida[i];
      if (EST.seleccion.has(a.psn)) continue;
      const ya = AFECTADAS.get(a.psn);
      if (!ya || (ya.efecto !== Efecto.Cerrada && a.efecto === Efecto.Cerrada))
        AFECTADAS.set(a.psn, { ...a });
    }
  }
}
