/* Núcleo · el análisis de un periodo.  Todo sobre los arreglos que dejó la simulación. */

interface Pico { valor: number; i: number; }
interface UsoPsn { psn: number; pasos: number; vuelos: number; }

interface Analisis {
  pico: Pico;
  valle: Pico;
  promedio: number;
  mediana: number;
  picoDemanda: Pico;
  /** Pasos en los que faltaron puestos, y cuántos faltaron como máximo. */
  pasosConFalta: number;
  pctFalta: number;
  faltaMax: number;
  /** Pico simultáneo por categoría. */
  porCat: Pico[];
  /** Pico por sector, en el orden de SECTORES. */
  porSector: Pico[];
  picoContacto: number;
  picoRemota: number;
  uso: UsoPsn[];
  usadas: number;
  nunca: number[];
  aptas: number;
  utilPax: number;
  utilCarga: number;
  /** Posiciones cerradas por restricción: promedio y máximo a lo largo del periodo. */
  bloqueoProm: number;
  bloqueoMax: Pico;
  /** Promedio de ocupación por hora del día. */
  porHora: Float64Array;
  capacidadPractica: number;
  pasosSobre80: number;
  pctSobre80: number;
}

const SECTORES: { clave: string; nombre: string; f: (i: number) => boolean }[] = [];

function compilarSectores(): void {
  const ids = RED.ids;
  SECTORES.length = 0;
  SECTORES.push(
    { clave: 'norte', nombre: 'Muelle norte (11–24)', f: (i) => enRango(ids[i], 11, 24) },
    { clave: 'espin', nombre: 'Espigón norte (26–61)', f: (i) => enRango(ids[i], 26, 61) },
    { clave: 'remnorte', nombre: 'Remotas norte (62–68)', f: (i) => enRango(ids[i], 62, 68) },
    { clave: 'sur', nombre: 'Muelle sur (71–89)', f: (i) => enRango(ids[i], 71, 89) },
    { clave: 'remsur', nombre: 'Remotas sur (101–107)', f: (i) => enRango(ids[i], 101, 107) },
    { clave: 't2', nombre: 'Terminal 2 (F)', f: (i) => /^F\d+$/.test(ids[i]) },
    { clave: 'carga', nombre: 'Carga (E)', f: (i) => /^E/.test(ids[i]) },
    { clave: 'manto', nombre: 'Mantenimiento (G)', f: (i) => RED.tipo[i] === 3 || RED.tipo[i] === 4 },
  );
}

const sectorDe = (p: number): number => {
  for (let s = 0; s < SECTORES.length; s++) if (SECTORES[s].f(p)) return s;
  return -1;
};

/** Pico y su paso sobre una curva acumulada por diferencias. */
function picoDe(c: Int32Array): Pico {
  let valor = 0, i = 0;
  for (let j = 0; j < c.length; j++) if (c[j] > valor) { valor = c[j]; i = j; }
  return { valor, i };
}

/** Curva de ocupación por clave, usando diferencias (una pasada por estancia). */
function curvasPorClave(per: Periodo, clave: (e: Estancia) => number, cuantas: number): Int32Array[] {
  const n = per.n;
  const dif: Int32Array[] = Array.from({ length: cuantas }, () => new Int32Array(n + 1));
  for (const e of per.estancias) {
    const k = clave(e);
    if (k < 0 || k >= cuantas) continue;
    const i0 = Math.max(0, e.i0), i1 = Math.min(n, e.i1);
    if (i1 <= i0) continue;
    dif[k][i0]++; dif[k][i1]--;
  }
  return dif.map((d) => {
    const c = new Int32Array(n);
    let a = 0;
    for (let i = 0; i < n; i++) { a += d[i]; c[i] = a; }
    return c;
  });
}

function analizar(per: Periodo, muestras = 16): Analisis {
  const n = per.n, niv = per.niveles, dem = per.demanda;

  const orden = Int32Array.from(niv).sort();
  const pico = picoDe(niv);
  let valle: Pico = { valor: Infinity, i: 0 };
  for (let i = 0; i < n; i++) if (niv[i] < valle.valor) valle = { valor: niv[i], i };
  let suma = 0;
  for (let i = 0; i < n; i++) suma += niv[i];

  const picoDemanda = picoDe(dem);
  let pasosConFalta = 0, faltaMax = 0;
  for (let i = 0; i < n; i++) {
    const f = dem[i] - niv[i];
    if (f > 0) { pasosConFalta++; if (f > faltaMax) faltaMax = f; }
  }

  if (!SECTORES.length) compilarSectores();
  const porCat = curvasPorClave(per, (e) => e.cat, 5).map(picoDe);
  const porSector = curvasPorClave(per, (e) => sectorDe(e.psn), SECTORES.length).map(picoDe);
  const tipoC = curvasPorClave(per, (e) => (TAB.esContacto[e.psn] ? 0 : 1), 2).map(picoDe);

  /* uso por posición */
  const pasos = new Int32Array(RED.n), vuelos = new Int32Array(RED.n);
  for (const e of per.estancias) {
    const d = Math.min(n, e.i1) - Math.max(0, e.i0);
    if (d <= 0) continue;
    pasos[e.psn] += d; vuelos[e.psn]++;
  }
  const uso: UsoPsn[] = [];
  const nunca: number[] = [];
  let aptas = 0, utilPax = 0, utilCarga = 0;
  for (let p = 0; p < RED.n; p++) {
    if (RED.tipo[p] !== 3 && RED.tipo[p] !== 4) aptas++;
    if (/^E/.test(RED.ids[p])) utilCarga++;
    else if (RED.tipo[p] !== 3 && RED.tipo[p] !== 4) utilPax++;
    if (pasos[p] > 0) uso.push({ psn: p, pasos: pasos[p], vuelos: vuelos[p] });
    else if (RED.tipo[p] !== 3 && RED.tipo[p] !== 4) nunca.push(p);
  }
  uso.sort((a, b) => b.pasos - a.pasos);

  /* cuánta plataforma cierran las restricciones, muestreada a lo largo del periodo */
  const bloqueo = new Int16Array(RED.n);
  const ocup = new Uint8Array(RED.n);
  let sumaBloq = 0;
  let bloqueoMax: Pico = { valor: 0, i: 0 };
  const paso = Math.max(1, Math.floor(n / Math.max(1, muestras)));
  let tomadas = 0;
  for (let i = 0; i < n; i += paso) {
    bloqueo.fill(0); ocup.fill(0);
    for (const e of per.estancias) if (e.i0 <= i && i < e.i1) { ocup[e.psn] = 1; }
    for (const e of per.estancias) if (e.i0 <= i && i < e.i1) cerradasDe(e.psn, e.cat, bloqueo, 1);
    let c = 0;
    for (let p = 0; p < RED.n; p++) if (bloqueo[p] > 0 && !ocup[p]) c++;
    sumaBloq += c; tomadas++;
    if (c > bloqueoMax.valor) bloqueoMax = { valor: c, i };
  }

  /* capacidad práctica: cuántas posiciones de pasajeros se pueden usar a la vez con C */
  const capacidadPractica = capacidadSimultanea(1);
  let pasosSobre80 = 0;
  for (let i = 0; i < n; i++) if (niv[i] >= capacidadPractica * 0.8) pasosSobre80++;

  /* promedio por hora local */
  const porHora = new Float64Array(24), cuenta = new Int32Array(24);
  for (let i = 0; i < n; i++) {
    const h = new Date((per.t0 + i * per.paso) * 1000).getUTCHours();
    const hb = (h + 19) % 24;                      /* Bogotá es UTC−5 */
    porHora[hb] += niv[i]; cuenta[hb]++;
  }
  for (let h = 0; h < 24; h++) if (cuenta[h]) porHora[h] /= cuenta[h];

  return {
    pico, valle, promedio: suma / Math.max(1, n), mediana: orden[n >> 1] || 0,
    picoDemanda, pasosConFalta, pctFalta: Math.round((pasosConFalta / Math.max(1, n)) * 100), faltaMax,
    porCat, porSector, picoContacto: tipoC[0].valor, picoRemota: tipoC[1].valor,
    uso, usadas: uso.length, nunca, aptas, utilPax, utilCarga,
    bloqueoProm: sumaBloq / Math.max(1, tomadas), bloqueoMax,
    porHora, capacidadPractica, pasosSobre80,
    pctSobre80: Math.round((pasosSobre80 / Math.max(1, n)) * 100),
  };
}

/**
 * Cuántas posiciones de pasajeros se pueden ocupar a la vez con aviones de una
 * categoría, repartiendo bien: se van tomando por orden de menor cierre, respetando
 * las restricciones que cada una genera.
 */
function capacidadSimultanea(cat: number): number {
  const bloqueo = new Int16Array(RED.n);
  const orden: number[] = [];
  for (let p = 0; p < RED.n; p++) {
    if (RED.tipo[p] === 3 || RED.tipo[p] === 4) continue;
    if (cat < RED.min[p] || cat > RED.max[p]) continue;
    orden.push(p);
  }
  orden.sort((a, b) => TAB.costo[a * 5 + cat] - TAB.costo[b * 5 + cat] || TAB.rank[a] - TAB.rank[b]);
  let total = 0;
  for (const p of orden) {
    if (bloqueo[p] > 0) continue;
    total++;
    cerradasDe(p, cat, bloqueo, 1);
  }
  return total;
}
