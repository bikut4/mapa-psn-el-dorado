/* El hilo de cálculo.

   Aquí dentro no hay pantalla: solo los datos y el núcleo.  La interfaz le pide
   «ármame estos días» y sigue respondiendo mientras tanto; cuando termina, le manda
   la ocupación y el análisis ya resueltos. */

interface PeticionInit {
  tipo: 'init';
  reglas: DatosCrudos;
  sala: Record<string, Record<string, string>>;
  aerolineas: Record<string, Aerolinea>;
  banco: Vuelo[];
}
interface PeticionPeriodo {
  tipo: 'periodo';
  id: number;
  t0: number;
  nDias: number;
  vuelos?: Vuelo[] | null;
}
interface PeticionPaso { tipo: 'paso'; id: number; i: number; }
type Peticion = PeticionInit | PeticionPeriodo | PeticionPaso;

let BANCO: Vuelo[] = [];
let ultimo: Periodo | null = null;

function atender(p: Peticion): unknown {
  if (p.tipo === 'paso') return { tipo: 'paso', id: p.id, i: p.i, ...estadoEnPaso(p.i) };
  if (p.tipo === 'init') {
    const t = Date.now();
    compilarRed(p.reglas);
    compilarTablas(p.sala);
    cargarFlota(p.aerolineas);
    compilarSectores();
    BANCO = p.banco || [];
    return { tipo: 'listo', ms: Date.now() - t, posiciones: RED.n, reglas: RED.m };  /* el id lo pone quien responde */
  }
  if (p.tipo === 'periodo') {
    const t = Date.now();
    const per = armarPeriodo({
      t0: p.t0, nDias: p.nDias,
      vuelos: p.vuelos || null, banco: BANCO,
      modeloDe: modeloDeVuelo,
    });
    if (!per) return { tipo: 'periodo', id: p.id, error: 'no hay vuelos para ese periodo' };
    const ta = Date.now();
    const an = analizar(per);
    ultimo = per;
    return {
      tipo: 'periodo', id: p.id,
      per: {
        estancias: per.estancias, niveles: per.niveles, demanda: per.demanda,
        n: per.n, paso: per.paso, t0: per.t0, dias: per.dias,
        sinPsn: per.sinPsn, sinCat: per.sinCat, porDia: per.porDia,
        nDias: per.nDias, fuente: per.fuente,
      },
      an: {
        pico: an.pico, valle: an.valle, promedio: an.promedio,
        picoDemanda: an.picoDemanda, pctFalta: an.pctFalta, faltaMax: an.faltaMax,
        porCat: an.porCat, porSector: an.porSector,
        sectores: SECTORES.map((s) => s.nombre),
        picoContacto: an.picoContacto, picoRemota: an.picoRemota,
        uso: an.uso.slice(0, 14).map((u) => ({ id: RED.ids[u.psn], pasos: u.pasos, vuelos: u.vuelos })),
        usadas: an.usadas, nunca: an.nunca.map((p2) => RED.ids[p2]), aptas: an.aptas,
        utilPax: an.utilPax, utilCarga: an.utilCarga,
        bloqueoProm: an.bloqueoProm, bloqueoMax: an.bloqueoMax,
        capacidadPractica: an.capacidadPractica, pctSobre80: an.pctSobre80,
        aptasPorCat: [0, 1, 2, 3, 4].map((c) => {
          let n = 0;
          for (let q = 0; q < RED.n; q++) if (cabe(q, c)) n++;
          return n;
        }),
      },
      /* todos los pasos resueltos de una vez: mover la barra del tiempo no vuelve a calcular */
      pasos: pasosDelPeriodo(per),
      msArmar: ta - t, msAnalizar: Date.now() - ta,
    };
  }
  return { tipo: 'nada' };
}

/**
 * Deja resueltos TODOS los pasos del periodo de una sola pasada: qué está ocupado y qué
 * queda cerrado en cada instante, como mapas de bits.  Así recorrer la línea del tiempo
 * no vuelve a calcular nada, por largo que sea el periodo.
 */
function pasosDelPeriodo(per: Periodo): { palabras: number; ocupadas: Uint32Array; cerradas: Uint32Array } {
  const n = RED.n, w = palabras(n), pasos = per.n;
  const ocupadas = new Uint32Array(pasos * w);
  const cerradas = new Uint32Array(pasos * w);
  /* eventos ordenados por paso */
  const entra: Estancia[][] = Array.from({ length: pasos + 1 }, () => []);
  const sale: Estancia[][] = Array.from({ length: pasos + 1 }, () => []);
  for (const e of per.estancias) {
    const i0 = Math.max(0, e.i0), i1 = Math.min(pasos, e.i1);
    if (i1 <= i0) continue;
    entra[i0].push(e); sale[i1].push(e);
  }
  const vivo = new Uint8Array(n);
  const bloqueo = new Int16Array(n);
  for (let i = 0; i < pasos; i++) {
    for (const e of sale[i]) { vivo[e.psn] = 0; cerradasDe(e.psn, e.cat, bloqueo, -1); }
    for (const e of entra[i]) { vivo[e.psn] = 1; cerradasDe(e.psn, e.cat, bloqueo, 1); }
    const base = i * w;
    for (let p = 0; p < n; p++) {
      if (vivo[p]) ocupadas[base + (p >> 5)] |= 1 << (p & 31);
      else if (bloqueo[p] > 0) cerradas[base + (p >> 5)] |= 1 << (p & 31);
    }
  }
  return { palabras: w, ocupadas, cerradas };
}

/** Qué posiciones están ocupadas y cuáles quedan cerradas en un paso. */
function estadoEnPaso(i: number): { ocupadas: number[]; cerradas: number[] } {
  if (!ultimo) return { ocupadas: [], cerradas: [] };
  const bloqueo = new Int16Array(RED.n);
  const ocupadas: number[] = [];
  const dentro = new Uint8Array(RED.n);
  for (const e of ultimo.estancias)
    if (e.i0 <= i && i < e.i1) { ocupadas.push(e.psn); dentro[e.psn] = 1; cerradasDe(e.psn, e.cat, bloqueo, 1); }
  const cerradas: number[] = [];
  for (let p = 0; p < RED.n; p++) if (bloqueo[p] > 0 && !dentro[p]) cerradas.push(p);
  return { ocupadas, cerradas };
}

/* solo dentro del hilo: en la página no hay que escuchar nada */
if (typeof document === 'undefined' && typeof self !== 'undefined') {
  self.addEventListener('message', (ev: MessageEvent) => {
    const p = ev.data as Peticion;
    if (p.tipo === 'paso') {
      (self as unknown as Worker).postMessage({ tipo: 'paso', id: p.id, i: p.i, ...estadoEnPaso(p.i) });
      return;
    }
    /* la respuesta lleva siempre el número de la petición: la página resuelve por ahí */
    const r = atender(p) as Record<string, unknown>;
    (self as unknown as Worker).postMessage({ ...r, id: (p as { id?: number }).id });
  });
}
