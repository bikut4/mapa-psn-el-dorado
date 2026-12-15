/* Núcleo · la operación: de una lista de vuelos a la ocupación de la plataforma.

   Todo en arreglos tipados y con las listas de candidatas y los costos precalculados.
   Corre dentro del hilo de cálculo, así que puede simular meses sin tocar la pantalla. */

/** Un vuelo de salida, con la rotación que lo trae. */
interface Vuelo {
  /** Número de vuelo, «AV 123». */
  v: string;
  /** Hora de salida, «14:35». */
  h: string;
  /** Hora de llegada del avión que lo opera, si se conoce. */
  in?: string | null;
  /** Sala o puerta publicada. */
  p?: string | null;
  /** Zona: nal, int, t2, carga. */
  z?: string;
  /** Modelo, si se conoce. */
  m?: string | null;
  /** 1 si el vuelo es real y no simulado. */
  real?: number;
  /** Fecha «YYYY-MM-DD», solo para vuelos propios. */
  fecha?: string;
  d?: string;
}

/** Una estancia: un avión en una posición, de un paso a otro. */
interface Estancia {
  psn: number;
  cat: number;
  i0: number;
  i1: number;
  vuelo: string;
  modelo: string;
  dia: number;
  carga: boolean;
  real: boolean;
  /** 0 sala, 1 criterio, 2 sugerida, 3 parqueo prolongado. */
  origen: number;
  motivo: string;
}

interface Periodo {
  estancias: Estancia[];
  /** Posiciones ocupadas en cada paso. */
  niveles: Int32Array;
  /** Aviones que querían estar en tierra en cada paso, con posición o sin ella. */
  demanda: Int32Array;
  n: number;
  paso: number;
  t0: number;
  dias: { ts: number; nombre: string; corto: string; salidas: number; carga: number; pico: number; horaPico: string }[];
  sinPsn: number;
  sinCat: Int32Array;
  porDia: number;
  nDias: number;
  fuente: string;
}

/* ---------- tablas auxiliares, calculadas una vez ---------- */

interface Tablas {
  /** Posiciones de cada zona de asignación. */
  zona: Record<string, Int32Array>;
  /** Costo de ocupar cada posición con cada categoría: n × 5. */
  costo: Int32Array;
  /** Sala o puerta → posiciones, en orden oficial. */
  sala: Map<string, Int32Array>;
  /** Puertas de Terminal 2 → posición del puente aéreo. */
  t2: Map<string, number>;
  /** Muelle habitual por aerolínea. */
  muelle: Record<string, string>;
  esContacto: Uint8Array;
  esRemota: Uint8Array;
  esCargaChica: Uint8Array;
  usable: Uint8Array;
  /** Puesto de cada posición en el orden natural (11, 12, …, F1, G1): sirve de desempate. */
  rank: Int32Array;
}

let TAB: Tablas;

const PESO_CAT = [1, 1, 3, 5, 8];
const T2_PUERTA: Record<string, string> = {
  G1: 'F1', G2: 'F2', G3: 'F3', G4: 'F4', G5: 'F5',
  H1: 'F6', H2: 'F7', H3: 'F8', H4: 'F9', H5: 'F10',
};

function enRango(id: string, a: number, b: number): boolean {
  if (!/^\d+$/.test(id)) return false;
  const v = +id;
  return v >= a && v <= b;
}

function compilarTablas(salaPsn: Record<string, Record<string, string>>): Tablas {
  const n = RED.n, ids = RED.ids;
  const esRemota = new Uint8Array(n);
  const esContacto = new Uint8Array(n);
  const esCargaChica = new Uint8Array(n);
  const usable = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const id = ids[i], t = RED.tipo[i];
    const esF = /^F\d+$/.test(id), esE = /^E/.test(id);
    esRemota[i] = esF ? 0 : esE ? 1 : t === 1 ? 1 : 0;
    esContacto[i] = esF ? 1 : esE ? 0 : t === 0 ? 1 : 0;
    esCargaChica[i] = /^E(1[89]|2[0-8])$/.test(id) ? 1 : 0;
    usable[i] = t === 3 || t === 4 ? 0 : 1;   /* mantenimiento y recinto no entran al reparto normal */
  }

  const pred: Record<string, (i: number) => boolean> = {
    inter: (i) => enRango(ids[i], 26, 61) || esRemota[i] === 1,
    sur: (i) => enRango(ids[i], 71, 89) && esContacto[i] === 1,
    norte: (i) => enRango(ids[i], 11, 24),
    puente: (i) => /^F\d+$/.test(ids[i]) || enRango(ids[i], 62, 68),
    carga: (i) => /^E/.test(ids[i]),
    cargaCD: (i) => esCargaChica[i] === 1,
  };
  const zona: Record<string, Int32Array> = {};
  for (const z in pred) {
    const lista: number[] = [];
    for (let i = 0; i < n; i++) if (pred[z](i)) lista.push(i);
    zona[z] = Int32Array.from(lista);
  }

  /* costo de ocupar: cuántas vecinas cierra, pesando más las grandes.
     Antes se recalculaba a cada consulta; ahora son n × 5 enteros. */
  const costo = new Int32Array(n * 5);
  for (let p = 0; p < n; p++) {
    for (let c = 0; c < 5; c++) {
      let total = 0;
      const ini = RED.rDesdeOff[p], fin = RED.rDesdeOff[p + 1];
      const bc = 1 << c;
      for (let j = ini; j < fin; j++) {
        const k = RED.rDesde[j];
        const activa = RED.rAny[k] === 1 || (RED.rCatCond[k] & bc) !== 0 || (RED.rGrpCatCond[k] & bc) !== 0;
        if (!activa) continue;
        const tg = RED.rDestino[k];
        const peso = PESO_CAT[RED.max[tg]] || 1;
        if (RED.rEfecto[k] === Efecto.Cerrada) total += peso;
        else if (RED.rEfecto[k] === Efecto.Limitada && RED.rMaxCat[k] < RED.max[tg]) total += Math.round(peso * 0.6);
      }
      costo[p * 5 + c] = total;
    }
  }

  const sala = new Map<string, Int32Array>();
  const acum: Record<string, number[]> = {};
  for (const psn in salaPsn) {
    const p = RED.indice.get(psn);
    if (p === undefined) continue;
    for (const tipo in salaPsn[psn]) {
      const s = salaPsn[psn][tipo];
      (acum[s] = acum[s] || []).push(p);
    }
  }
  for (const s in acum) sala.set(s, Int32Array.from(acum[s]));

  const t2 = new Map<string, number>();
  for (const g in T2_PUERTA) {
    const p = RED.indice.get(T2_PUERTA[g]);
    if (p !== undefined) t2.set(g, p);
  }

  const porNombre = Array.from({ length: n }, (_, i) => i).sort((a, b) =>
    ids[a].localeCompare(ids[b], undefined, { numeric: true }));
  const rank = new Int32Array(n);
  porNombre.forEach((p, r) => { rank[p] = r; });

  TAB = {
    zona, costo, sala, t2, rank,
    muelle: { AV: 'sur', P5: 'sur', VB: 'sur', LA: 'norte' },
    esContacto, esRemota, esCargaChica, usable,
  };
  return TAB;
}

/* ---------- a qué posición va un vuelo ---------- */

interface Puesto { psn: number; origen: number; motivo: string; }
const SIN_PUESTO: Puesto = { psn: -1, origen: 0, motivo: '' };

const NOMBRE_ZONA: Record<string, string> = {
  inter: 'muelle internacional', sur: 'muelle D (sur)', norte: 'muelle C (norte)',
  puente: 'puente aéreo', carga: 'plataforma de carga', cargaCD: 'carga pequeña (E18–E28)',
};

/**
 * Los criterios de la operación, en orden: sala publicada → sugerida del usuario →
 * muelle de la aerolínea → contacto antes que remota → la que cierre menos vecinas.
 * `largo` permite parquear en carga o mantenimiento cuando el avión se queda muchas horas.
 */
function buscarPuesto(
  v: Vuelo, cat: number, ocupadas: Uint8Array, bloqueo: Int16Array,
  sugeridas: ((v: Vuelo, cat: number) => number[]) | null, largo: boolean,
): Puesto {
  const libre = (p: number): boolean =>
    ocupadas[p] === 0 && bloqueo[p] <= 0 && cat >= RED.min[p] && cat <= RED.max[p];

  /* 1 · la sala que publica el tablero */
  const g = (v.p || '').toUpperCase();
  if (g) {
    const t2 = TAB.t2.get(g);
    if (t2 !== undefined) {
      if (libre(t2)) return { psn: t2, origen: 0, motivo: 'sala ' + g };
      for (const [, p] of TAB.t2) if (libre(p)) return { psn: p, origen: 1, motivo: 'puente aéreo (sala ' + g + ' ocupada)' };
    }
    const lista = TAB.sala.get(g);
    if (lista) {
      for (let i = 0; i < lista.length; i++) if (libre(lista[i])) return { psn: lista[i], origen: i === 0 ? 0 : 1, motivo: 'sala ' + g };
    }
  }

  /* 2 · las sugeridas que configuró el usuario */
  if (sugeridas) {
    for (const p of sugeridas(v, cat)) if (libre(p)) return { psn: p, origen: 2, motivo: 'sugerida por configuración' };
  }

  /* 3 · el muelle habitual, y de ahí en adelante por costo */
  const cod = (v.v || '').split(' ')[0];
  const carga = v.z === 'carga';
  const mn = TAB.muelle[cod];
  const zonas: string[] = carga
    ? (cat <= 1 ? ['cargaCD', 'carga'] : ['carga'])
    : v.z === 't2' ? ['puente', 'sur']
      : v.z === 'int' ? ['inter', 'norte', 'sur']
        : mn ? [mn, mn === 'sur' ? 'norte' : 'sur', 'inter']
          : ['sur', 'norte', 'inter'];

  for (const z of zonas) {
    const lista = TAB.zona[z];
    let mejor = -1, mejorClave = Infinity;
    for (let i = 0; i < lista.length; i++) {
      const p = lista[i];
      if (!libre(p) || !TAB.usable[p]) continue;
      if (!carga && RED.ids[p].charCodeAt(0) === 69) continue;      /* la E es de carga */
      /* contacto antes que remota, y entre iguales la que cierre menos */
      const clave = (carga ? 0 : TAB.esContacto[p] ? 0 : 1000000) + TAB.costo[p * 5 + cat] * 1000 + TAB.rank[p];
      if (clave < mejorClave) { mejorClave = clave; mejor = p; }
    }
    if (mejor >= 0) return { psn: mejor, origen: 1, motivo: NOMBRE_ZONA[z] || z };
  }

  /* 4 · se queda muchas horas: se parquea donde quepa, incluidas carga y mantenimiento */
  if (largo) {
    let mejor = -1, mejorClave = Infinity;
    for (let p = 0; p < RED.n; p++) {
      if (!libre(p)) continue;
      const clave = (TAB.esContacto[p] ? 1000000 : 0) + TAB.costo[p * 5 + cat] * 1000 + TAB.rank[p];
      if (clave < mejorClave) { mejorClave = clave; mejor = p; }
    }
    if (mejor >= 0) return { psn: mejor, origen: 3, motivo: 'parqueo prolongado' };
  }

  return SIN_PUESTO;
}

/* ---------- armar la ocupación de un periodo ---------- */

const minutos = (h: string | null | undefined): number | null => {
  if (!h) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(h);
  return m ? +m[1] * 60 + +m[2] : null;
};
const azar = (s: number) => () => {
  s |= 0; s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const DIAS_SEM = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const CORTO_SEM = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
const FACTOR_SEM = [1.0, 0.95, 0.97, 0.98, 1.05, 0.92, 1.03];

const fechaISO = (ts: number): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date(ts * 1000));
const diaSemana = (ts: number): number =>
  ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', weekday: 'short' }).format(new Date(ts * 1000)).toLowerCase());
const fechaCorta = (ts: number): string =>
  new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', day: '2-digit', month: 'short' }).format(new Date(ts * 1000));

interface OpcionesPeriodo {
  t0: number;
  nDias: number;
  /** Vuelos propios con fecha; si no hay, se usa el banco repetido por día. */
  vuelos?: Vuelo[] | null;
  banco?: Vuelo[] | null;
  modeloDe: (v: Vuelo) => string;
  sugeridas?: ((v: Vuelo, cat: number) => number[]) | null;
}

interface Pieza { v: Vuelo; modelo: string; cat: number; i0: number; i1: number; d: number; psn: number; }

function armarPeriodo(o: OpcionesPeriodo): Periodo | null {
  const propios = o.vuelos && o.vuelos.length ? o.vuelos : null;
  const banco = o.banco || null;
  if (!propios && (!banco || !banco.length)) return null;

  /* un día antes y otro después, que se descartan: así la curva no arranca con todos
     los aviones entrando a la vez ni se vacía sola al final */
  const nDias = o.nDias + 2;
  const t0 = o.t0 - 86400;
  const paso = o.nDias <= 1 && !propios ? 900 : 1800;
  const porDia = Math.round(86400 / paso);
  const n = nDias * porDia;
  const minPaso = paso / 60;
  const rnd = azar(912 + o.nDias);
  const piezas: Pieza[] = [];
  const dias: Periodo['dias'] = [];

  const porFecha = new Map<string, Vuelo[]>();
  if (propios) for (const v of propios) {
    const f = v.fecha || '';
    const l = porFecha.get(f);
    if (l) l.push(v); else porFecha.set(f, [v]);
  }

  for (let d = 0; d < nDias; d++) {
    const ts = t0 + d * 86400;
    const base = d * porDia;
    let salidas = 0, carga = 0;
    const lista = propios ? porFecha.get(fechaISO(ts)) || [] : banco!;
    const idxSem = propios ? -1 : (diaSemana(ts) + 6) % 7;
    const f = idxSem >= 0 ? FACTOR_SEM[idxSem] : 1;

    for (const v of lista) {
      if (!propios && !v.real && f < 1 && rnd() > f) continue;
      const dep = minutos(v.h);
      if (dep === null) continue;
      const jit = !propios && !v.real ? Math.round((rnd() - 0.5) * 12) : 0;
      const modelo = o.modeloDe(v);
      const cat = RED.catDeModelo.get(modelo) ?? 1;
      const llg = minutos(v.in);
      const dMin = Math.max(0, Math.min(1439, dep + jit));
      let i1 = base + Math.round(dMin / minPaso);
      let i0 = llg !== null && llg < dep
        ? base + Math.max(0, Math.round((llg + 10) / minPaso))
        : Math.max(0, base - Math.round((v.z === 'carga' ? 240 : 300) / minPaso));
      if (i1 <= i0) i1 = i0 + 1;   /* una estancia dura al menos un paso */
      piezas.push({ v, modelo, cat, i0, i1, d, psn: -1 });
      salidas++;
      if (v.z === 'carga') carga++;

      if (!propios && !v.real && f > 1 && rnd() < f - 1) {
        const dep2 = Math.max(0, Math.min(1439, dep + Math.round((rnd() - 0.5) * 40)));
        const j0 = base + Math.max(0, Math.round((dep2 - (v.z === 'carga' ? 200 : 70)) / minPaso));
        piezas.push({ v, modelo, cat, i0: j0, i1: Math.max(j0 + 1, base + Math.round(dep2 / minPaso)), d, psn: -1 });
        salidas++;
        if (v.z === 'carga') carga++;
      }
    }
    dias.push({
      ts,
      nombre: propios ? fechaCorta(ts) : DIAS_SEM[idxSem] + ' ' + fechaCorta(ts),
      corto: propios ? fechaCorta(ts) : CORTO_SEM[idxSem],
      salidas, carga, pico: 0, horaPico: '',
    });
  }

  /* barrido de eventos: liberar antes de ocupar en el mismo paso */
  const ev = new Int32Array(piezas.length * 2);
  const evK = new Int32Array(piezas.length * 2);
  for (let k = 0; k < piezas.length; k++) {
    ev[k * 2] = piezas[k].i0 * 2 + 1;       /* +1 = llegada, va después de las salidas */
    evK[k * 2] = k;
    ev[k * 2 + 1] = piezas[k].i1 * 2;       /* salida */
    evK[k * 2 + 1] = ~k;
  }
  const orden = Array.from({ length: ev.length }, (_, i) => i).sort((a, b) => ev[a] - ev[b]);

  const ocupadas = new Uint8Array(RED.n);
  const bloqueo = new Int16Array(RED.n);
  const estancias: Estancia[] = [];
  const sinCat = new Int32Array(5);
  let sinPsn = 0;

  for (const oi of orden) {
    const k = evK[oi];
    if (k < 0) {
      const p = piezas[~k];
      if (p.psn < 0) continue;
      ocupadas[p.psn] = 0;
      cerradasDe(p.psn, p.cat, bloqueo, -1);
      continue;
    }
    const p = piezas[k];
    const largo = (p.i1 - p.i0) * paso >= 4 * 3600;
    const r = buscarPuesto(p.v, p.cat, ocupadas, bloqueo, o.sugeridas || null, largo);
    if (r.psn < 0) {
      if (p.i1 > porDia) { sinPsn++; sinCat[p.cat]++; }
      continue;
    }
    p.psn = r.psn;
    ocupadas[r.psn] = 1;
    cerradasDe(r.psn, p.cat, bloqueo, 1);
    estancias.push({
      psn: r.psn, cat: p.cat, i0: p.i0, i1: p.i1,
      vuelo: p.v.v, modelo: p.modelo, dia: p.d,
      carga: p.v.z === 'carga', real: !!p.v.real,
      origen: r.origen,
      motivo: (p.v.z === 'carga' ? 'carga · ' : '') + r.motivo + ' · sale ' + p.v.h + (p.v.d ? ' a ' + p.v.d : ''),
    });
  }

  /* curvas */
  const nivExt = new Int32Array(n + 1);
  const demExt = new Int32Array(n + 1);
  for (const e of estancias) { nivExt[Math.max(0, e.i0)]++; nivExt[Math.min(n, e.i1)]--; }
  for (const p of piezas) { demExt[Math.max(0, p.i0)]++; demExt[Math.min(n, p.i1)]--; }
  let a1 = 0, a2 = 0;
  for (let i = 0; i < n; i++) { a1 += nivExt[i]; nivExt[i] = a1; a2 += demExt[i]; demExt[i] = a2; }

  /* se recorta el día de calentamiento y el de cierre */
  const nR = o.nDias * porDia, t0R = t0 + 86400;
  const niveles = nivExt.slice(porDia, porDia + nR);
  const demanda = demExt.slice(porDia, porDia + nR);
  const recortadas: Estancia[] = [];
  for (const e of estancias) {
    const i0 = e.i0 - porDia, i1 = e.i1 - porDia;
    if (i1 <= 0 || i0 >= nR) continue;
    recortadas.push({ ...e, i0: Math.max(0, i0), i1: Math.min(nR, i1), dia: Math.max(0, e.dia - 1) });
  }
  const diasR = dias.slice(1, 1 + o.nDias);
  for (let d = 0; d < diasR.length; d++) {
    let mx = 0, mi = d * porDia;
    for (let i = d * porDia; i < (d + 1) * porDia && i < nR; i++) if (niveles[i] > mx) { mx = niveles[i]; mi = i; }
    const min = ((mi - d * porDia) * paso / 60) | 0;
    diasR[d].pico = mx;
    diasR[d].horaPico = ('0' + Math.floor(min / 60)).slice(-2) + ':' + ('0' + (min % 60)).slice(-2);
  }

  return {
    estancias: recortadas, niveles, demanda, n: nR, paso, t0: t0R, dias: diasR,
    sinPsn, sinCat, porDia, nDias: o.nDias, fuente: propios ? 'propios' : 'banco',
  };
}
