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

/** Lo que el usuario está mirando ahora mismo. */
const EST = {
  /** Posiciones elegidas, por índice. */
  seleccion: new Set<number>(),
  /** Si está apagado se elige de a una; el usuario lo prende en el menú. */
  multiple: false,
  /** Avión elegido, si lo hay. */
  modelo: null as string | null,
  /** Categoría elegida, si no hay modelo. */
  cat: -1,
  /** 'real' = mapa real con satélite; 'esquema' = el diagrama ordenado. */
  vista: 'real' as 'real' | 'esquema',
  /** Tamaño de los iconos: por categoría o por envergadura real. */
  tamano: 'cat' as 'cat' | 'real',
  capas: { plataformas: true, pistas: true, calles: true, edificios: true, rotulos: true, fondo: true },
  /** Paso de la línea del tiempo que se está mirando, o −1 si está apagada. */
  pasoLinea: -1,
  /** Posiciones ocupadas en ese paso, y las que quedan cerradas. */
  ocupadas: new Set<number>(),
  cerradasLinea: new Set<number>(),
  /** Mientras se arrastra, el dibujo suelta los adornos caros. */
  moviendo: false,
};

/** Resultado del motor para la selección actual, recalculado solo cuando cambia. */
const AFECTADAS = new Map<number, Afectacion>();
let afectadasFirma = '';

function recalcularAfectadas(): void {
  const firma = [...EST.seleccion].join(',') + '|' + (EST.modelo || '') + '|' + EST.cat;
  if (firma === afectadasFirma) return;
  afectadasFirma = firma;
  if (typeof marcarE15 === 'function') marcarE15();
  AFECTADAS.clear();
  const salida: Afectacion[] = [];
  for (const p of EST.seleccion) {
    const cat = EST.modelo
      ? RED.catDeModelo.get(EST.modelo) ?? catAsumida(p)
      : EST.cat >= 0 && cabe(p, EST.cat) ? EST.cat : catAsumida(p);
    if ((EST.modelo || EST.cat >= 0) && !cabe(p, cat)) continue;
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
