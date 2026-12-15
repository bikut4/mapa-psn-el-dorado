/* Núcleo · la flota: qué avión suele operar cada vuelo y de qué tamaño es. */

interface Aerolinea {
  /** Nombre. */
  n: string;
  /** pax o cargo. */
  t: string;
  /** Modelos que opera, del más común al menos. */
  m: string[];
  /** Zonas donde suele parquear. */
  z: string[];
}

let AEROLINEAS: Record<string, Aerolinea> = {};

/** El avión típico de cada aerolínea en El Dorado, cuando el tablero no publica el tipo. */
const MODELO_TIPICO: Record<string, string> = {
  AV: '320', LA: '320', JA: '32N', P5: '73H', VE: 'AT7', '9R': 'AT4',
  CM: '73H', IB: '359', AA: '73H', UA: '7M8', CO: '320', VB: '32N',
};

function cargarFlota(aerolineas: Record<string, Aerolinea>): void {
  AEROLINEAS = aerolineas;
}

const codigoDe = (v: string): string => (v || '').split(' ')[0];

/** Modelo de un vuelo: el publicado si el mapa lo conoce; si no, el típico de su aerolínea. */
function modeloDeVuelo(v: Vuelo): string {
  if (v.m && RED.catDeModelo.has(v.m)) return v.m;
  const c = codigoDe(v.v);
  if (MODELO_TIPICO[c] && RED.catDeModelo.has(MODELO_TIPICO[c])) return MODELO_TIPICO[c];
  const al = AEROLINEAS[c];
  if (al && al.m && al.m.length) {
    /* el modelo más repetido de su categoría dominante */
    const cuenta: Record<number, number> = {};
    let mejor = al.m[0], n = 0;
    for (const m of al.m) {
      const k = RED.catDeModelo.get(m) ?? 1;
      cuenta[k] = (cuenta[k] || 0) + 1;
      if (cuenta[k] > n) { n = cuenta[k]; mejor = m; }
    }
    return mejor;
  }
  return '320';
}
