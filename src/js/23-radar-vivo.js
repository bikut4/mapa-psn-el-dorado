/* ===== v77: radar en vivo (OpenSky) para la asignación =====
   De la app de referencia (BOG Ops) toma: la consulta de /states/all con un recuadro
   alrededor de SKBO y el mapeo de los vectores de estado.
   NO toma: los vuelos inventados cuando falla la red, el tipo de avión adivinado por el
   indicativo, el ARR/DEP fijo ni la hora por altitud.
   Reglas de este módulo:
   - Apagado al abrir: no pide nada a la red hasta que el usuario lo enciende.
   - Sin respuesta, no se inventa nada: se muestra el error y, si la lectura es vieja, se borra.
   - La hora de llegada sale de la distancia y la velocidad actual (estimada).
   - Un avión cuyo tipo no está en la flota conocida NO se asigna solo: se muestra y se elige a mano.
   - Solo las llegadas alimentan la asignación; los que ya están en tierra se muestran aparte. */

var RADAR = {
  /* mismo recuadro que la app de referencia: 4.35–5.05 N, −74.55 a −73.75 */
  url: 'https://opensky-network.org/api/states/all?lamin=4.35&lomin=-74.55&lamax=5.05&lomax=-73.75',
  lat: 4.7016, lon: -74.1469,          /* SKBO */
  cadaSeg: 240,                         /* anónimo: 400 créditos al día; 1 crédito por consulta de este recuadro */
  on: false,
  timer: null,
  vivos: [],                            /* lectura parseada de la última respuesta */
  cuando: 0,                            /* momento de la última respuesta buena (ms) */
  error: '',
  esperarHasta: 0                       /* si OpenSky dio 429, no se vuelve a consultar hasta esa hora */
};

/* distancia en km entre dos puntos (fórmula del haversine) */
function radarKm(la1, lo1, la2, lo2) {
  const R = 6371, r = Math.PI / 180;
  const dA = (la2 - la1) * r, dO = (lo2 - lo1) * r;
  const h = Math.sin(dA / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(dO / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/* Vector de estado de OpenSky: 0 icao24 · 1 indicativo · 5 lon · 6 lat · 7 altitud barométrica ·
   8 en tierra · 9 velocidad (m/s) · 11 velocidad vertical (m/s) · 13 altitud geométrica */
function radarParsear(data) {
  const t = data.time || Math.floor(Date.now() / 1000);
  const out = [];
  for (const s of (data.states || [])) {
    const icao = s[0], lat = s[6], lon = s[5];
    if (!icao || lat == null || lon == null) continue;
    const cs = (s[1] || '').trim() || icao;
    const tierra = !!s[8];
    const vel = s[9], vr = s[11], alt = s[7] != null ? s[7] : s[13];
    const km = radarKm(RADAR.lat, RADAR.lon, lat, lon);
    let tipo = 'ruta';
    if (tierra && km <= 3) tipo = 'tierra';
    else if (!tierra && vr != null && vr <= -1 && km <= 40) tipo = 'llegada';
    if (tipo === 'ruta') continue;
    /* hora de llegada: distancia entre velocidad actual; sin velocidad no se estima */
    const eta = tipo === 'llegada' && vel && vel > 10 ? Math.round(km / (vel * 3.6) * 60) : null;
    out.push({ icao: icao.toLowerCase(), cs, lat, lon, km: +km.toFixed(1), alt, vel, vr, tipo, eta, ts: t });
  }
  return out;
}

/* flota conocida (la que trae el archivo de ocupación): icao → tipo, categoría, matrícula */
function radarFlota() {
  const m = new Map();
  for (const a of (OCU.aeronaves || [])) if (a.icao) m.set(a.icao.toLowerCase(), a);
  return m;
}

/* las llegadas en vivo, con el mismo formato que los aterrizajes del archivo, para la asignación */
function radarLlegadas() {
  if (!RADAR.on || !RADAR.vivos.length) return [];
  const fl = radarFlota();
  const archivo = OCU.aterrizajes || [];
  const out = [];
  for (const v of RADAR.vivos) {
    if (v.tipo !== 'llegada' || v.eta == null || v.eta > ocuWin) continue;
    /* el mismo avión puede aterrizar dos veces en el día: solo cuenta como repetido si la hora es parecida */
    const ts = v.ts + v.eta * 60;
    if (archivo.some(a => (a.icao || '').toLowerCase() === v.icao && Math.abs(a.ts - ts) < 1800)) continue;
    const ac = fl.get(v.icao);
    if (!ac || !ac.cat) continue;             /* tipo desconocido: no se asigna solo */
    out.push({
      icao: v.icao, cs: v.cs, ts: v.ts + v.eta * 60, min: -v.eta,
      tipo: ac.tipo, modelo: ac.modelo, cat: ac.cat, matricula: ac.matricula || null,
      operador: ac.operador || null, fab: ac.fab || null,
      origen: null, origen_nom: null, origen_tab: null, estado_actual: null, cs_actual: null,
      psn: null, vuelo: null, banda: null, zona: null, zona_txt: null,
      candidatas: null, psn_probable: null, en_vivo: true
    });
  }
  return out;
}

async function radarConsultar() {
  if (Date.now() < RADAR.esperarHasta) { radarPintar(); return; }
  try {
    const ctl = new AbortController();
    const to = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch(RADAR.url + '&t=' + Date.now(), { cache: 'no-store', signal: ctl.signal });
    clearTimeout(to);
    if (r.status === 429) {
      /* el encabezado de espera no siempre es legible desde una página: si falta, esperamos una hora */
      const s = +(r.headers.get('X-Rate-Limit-Retry-After-Seconds') || 3600);
      RADAR.esperarHasta = Date.now() + s * 1000;
      RADAR.error = 'OpenSky agotó el cupo anónimo. Se vuelve a consultar en ' + Math.ceil(s / 60) + ' min.';
    } else if (!r.ok) {
      throw new Error('HTTP ' + r.status);
    } else {
      const d = await r.json();
      RADAR.vivos = radarParsear(d);
      RADAR.cuando = Date.now();
      RADAR.error = '';
    }
  } catch (e) {
    RADAR.error = 'Sin respuesta de OpenSky. Se conserva la última lectura, no se inventan vuelos.';
    /* una lectura vieja puede llevar a asignar a un avión que ya no viene: se borra */
    if (Date.now() - RADAR.cuando > 3 * RADAR.cadaSeg * 1000) RADAR.vivos = [];
  }
  radarRefrescar();
}

/* vuelve a calcular la asignación si ya estaba puesta, y repinta las listas */
function radarRefrescar() {
  if (typeof ASG !== 'undefined' && ASG) ASG = asignar();
  if (typeof renderAsg === 'function') renderAsg();
  if (typeof renderOcuLand === 'function') renderOcuLand();
  radarPintar();
}

function radarEncender(on) {
  RADAR.on = on;
  clearInterval(RADAR.timer);
  RADAR.timer = null;
  if (on) {
    RADAR.esperarHasta = 0;
    radarConsultar();
    RADAR.timer = setInterval(radarConsultar, RADAR.cadaSeg * 1000);
  } else {
    RADAR.vivos = [];
    RADAR.error = '';
    radarRefrescar();
  }
}

function radarPintar() {
  const b = document.getElementById('radarBtn');
  const e = document.getElementById('radarEst');
  if (!b || !e) return;
  b.textContent = RADAR.on ? '📡 Radar en vivo: encendido · apagar' : '📡 Encender radar en vivo';
  b.classList.toggle('on', RADAR.on);
  if (!RADAR.on) { e.textContent = 'Apagado. No se consulta nada hasta que lo enciendas.'; return; }
  const llegan = RADAR.vivos.filter(v => v.tipo === 'llegada');
  const conTipo = radarLlegadas().length;
  const sinTipo = llegan.filter(v => !radarFlota().get(v.icao)).length;
  const hora = RADAR.cuando ? new Date(RADAR.cuando).toTimeString().slice(0, 8) : '—';
  e.textContent = llegan.length + ' llegando (' + conTipo + ' con tipo conocido para asignar' +
    (sinTipo ? ', ' + sinTipo + ' sin tipo: elígelas a mano' : '') + ') · última lectura ' + hora +
    ' · cada ' + Math.round(RADAR.cadaSeg / 60) + ' min' + (RADAR.error ? ' · ⚠ ' + RADAR.error : '');
}

function radarIniciar() {
  const b = document.getElementById('radarBtn');
  if (!b) return;
  b.onclick = () => radarEncender(!RADAR.on);
  radarPintar();
}
if (document.readyState !== 'loading') radarIniciar();
else document.addEventListener('DOMContentLoaded', radarIniciar);
