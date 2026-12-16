/* Interfaz · el armado de la aplicación: datos, lienzo, hilo de cálculo y paneles. */

const $ = (id: string): HTMLElement => document.getElementById(id)!;
const oculto = (id: string): boolean => ($(id) as HTMLElement).hidden === true;
const txt = (id: string, s: string): void => { const e = document.getElementById(id); if (e) e.textContent = s; };

interface Paquete {
  reglas: DatosCrudos;
  geo: GeoDatos;
  esquema: Esquema;
  flota: FlotaDatos;
  sala: Record<string, Record<string, string>>;
  aerolineas: Record<string, Aerolinea>;
  operacion: { salidas: Vuelo[] };
}

/* ---------- el hilo de cálculo, con respaldo en el hilo principal ---------- */
let hilo: Worker | null = null;
let pendientes = new Map<number, (r: unknown) => void>();
let siguienteId = 1;

function pedir(msg: Record<string, unknown>): Promise<any> {
  return new Promise((resolve) => {
    const id = siguienteId++;
    pendientes.set(id, resolve);
    if (hilo) hilo.postMessage({ ...msg, id });
    else {
      /* sin hilo disponible (algunos navegadores con archivo local): se hace aquí mismo */
      const r = msg.tipo === 'paso'
        ? { tipo: 'paso', id, i: msg.i, ...estadoEnPaso(msg.i as number) }
        : atender({ ...msg, id } as never);
      setTimeout(() => resolve(r), 0);
    }
  });
}

function conectarHilo(fuente: string | null): void {
  if (!fuente) return;
  try {
    const url = fuente.startsWith('blob:') || fuente.endsWith('.js')
      ? fuente
      : URL.createObjectURL(new Blob([fuente], { type: 'text/javascript' }));
    hilo = new Worker(url);
    hilo.addEventListener('message', (ev) => {
      const d = ev.data as { id?: number };
      if (d.id && pendientes.has(d.id)) { pendientes.get(d.id)!(d); pendientes.delete(d.id); }
    });
    hilo.addEventListener('error', () => { hilo = null; });
  } catch {
    hilo = null;
  }
}

/* ---------- arranque ---------- */

const medianocheBogota = (): number => {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const [Y, M, D] = f.split('-').map(Number);
  return Date.UTC(Y, M - 1, D, 5, 0, 0) / 1000;
};
const aISO = (ts: number): string =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ts * 1000));
const deISO = (s: string): number => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || '');
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], 5, 0, 0) / 1000 : medianocheBogota();
};

/* ---------- pantalla de carga ---------- */
let saltarPrecarga = false;

function paso(texto: string, pct: number, detalle = ''): void {
  txt('cargaPaso', texto);
  txt('cargaDetalle', detalle);
  const r = document.getElementById('cargaRelleno');
  if (r) r.style.width = Math.max(0, Math.min(100, pct)) + '%';
}
const respirar = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));

async function arrancar(p: Paquete, fuenteHilo: string | null): Promise<void> {
  const t0 = performance.now();
  $('cargaSaltar').onclick = () => { saltarPrecarga = true; };

  paso('Preparando las posiciones y las reglas…', 4);
  await respirar();
  compilarRed(p.reglas);
  compilarTablas(p.sala);
  cargarFlota(p.aerolineas);
  cargarGeometriaFlota(p.flota);
  compilarSectores();

  paso('Dibujando las aeronaves…', 10);
  await respirar();
  /* cada tipo de avión se convierte ahora en su silueta, no al vuelo mientras se usa */
  for (const modelo in p.flota.acft) silueta(modelo);

  paso('Armando el mapa…', 16);
  await respirar();
  iniciarLienzo($('lienzo') as HTMLCanvasElement, p.geo, p.esquema);
  iniciarFondo($('fondoCapa'));
  conectarGestos($('lienzo'), tocarPosicion);
  window.addEventListener('resize', () => { ajustarTamano(); if (window.__fondoCam) window.__fondoCam(); });
  encuadrar(0, 0, MUNDO.w, MUNDO.h, 20, 0);
  if (window.__fondoCam) window.__fondoCam();
  marcarSucio();

  paso('Encendiendo el hilo de cálculo…', 20);
  await respirar();
  conectarHilo(fuenteHilo);
  await pedir({ tipo: 'init', reglas: p.reglas, sala: p.sala, aerolineas: p.aerolineas, banco: p.operacion.salidas });

  const hoy = medianocheBogota();
  ($('fIni') as HTMLInputElement).value = aISO(hoy - 6 * 86400);
  ($('fFin') as HTMLInputElement).value = aISO(hoy);
  conectarPaneles();

  /* la parte larga: la foto satelital de todo el aeropuerto, de una vez */
  $('cargaSaltar').hidden = false;
  const tTeselas = performance.now();
  await precargarTeselas(
    (hechas, total) => paso('Bajando la foto satelital del aeropuerto…', 20 + (hechas / total) * 60,
      hechas + ' de ' + total + ' imágenes'),
    () => saltarPrecarga,
  );
  $('cargaSaltar').hidden = true;
  const msTeselas = Math.round(performance.now() - tTeselas);

  paso('Armando la operación de la semana…', 86, 'siete días con sus rotaciones');
  await respirar();
  await armarPeriodoUI(true);

  paso('Listo', 100);
  await respirar();
  ponerTeselas();
  const total = Math.round(performance.now() - t0);
  txt('estado', RED.n + ' posiciones · ' + RED.m + ' reglas · ' + teselas.size + ' imágenes · listo en ' +
    (total / 1000).toFixed(1) + ' s');
  $('btnVista').textContent = EST.vista === 'real' ? '🛰' : '▦';
  const capa = $('carga');
  capa.classList.add('listo');
  setTimeout(() => { capa.hidden = true; }, 400);
  /* si el usuario entró antes de tiempo, lo que falte se sigue bajando por detrás */
  if (saltarPrecarga) {
    saltarPrecarga = false;
    precargarTeselas(() => {}, () => false).then(() => {
      txt('estado', RED.n + ' posiciones · ' + RED.m + ' reglas · ' + teselas.size + ' imágenes · satélite completo');
    });
  }
  console.log('[arranque] total', total, 'ms · satélite', msTeselas, 'ms');
}

/* ---------- selección y hoja inferior ---------- */

let relojAviso = 0;

/** Mensaje corto y flotante; se va solo. */
function avisar(m: string): void {
  const e = $('aviso');
  e.textContent = m;
  e.hidden = false;
  requestAnimationFrame(() => e.classList.add('ver'));
  clearTimeout(relojAviso);
  relojAviso = window.setTimeout(() => {
    e.classList.remove('ver');
    setTimeout(() => { if (!e.classList.contains('ver')) e.hidden = true; }, 220);
  }, 4000);
}

/**
 * Si la posición que se va a sumar ya está restringida por las elegidas, devuelve el
 * motivo para avisarlo; si se puede usar igual, devuelve null.
 */
function motivoBloqueo(psn: number): string | null {
  const a = AFECTADAS.get(psn);
  if (!a) return null;
  const yo = RED.ids[psn], otra = RED.ids[a.origen];
  if (esCierre(a.efecto)) return 'La ' + yo + ' está restringida: no se puede usar mientras la ' + otra + ' esté en uso.';
  if (a.efecto === Efecto.Movimiento) return 'La ' + yo + ' está restringida: con la ' + otra + ' en uso no se puede sacar ni meter el avión.';
  const cat = EST.modelo ? RED.catDeModelo.get(EST.modelo) ?? null : (EST.cat >= 0 ? EST.cat : null);
  if (a.efecto === Efecto.Limitada && a.maxCat < 4 && cat !== null && cat > a.maxCat)
    return 'La ' + yo + ' está restringida: con la ' + otra + ' en uso solo admite hasta tamaño ' + CATS[a.maxCat] +
      ', y ' + (EST.modelo ? 'el ' + EST.modelo + ' es' : 'buscas') + ' tamaño ' + CATS[cat] + '.';
  return null;
}

/* ---------- la E15: un solo espacio con cinco variantes ---------- */

let e15Directo = false;

/** Qué cierra y qué limita cada variante de la E15, para poder compararlas. */
function e15Efectos(p: number): { cierra: string[]; limita: string[] } {
  const salida: Afectacion[] = [];
  const n = afectadasDe(p, catAsumida(p), null, salida);
  const cierra: string[] = [], limita: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = salida[i];
    (esCierre(a.efecto) ? cierra : limita).push(RED.ids[a.psn]);
  }
  return { cierra, limita };
}

function abrirE15(): void {
  const lista = $('e15Lista');
  lista.replaceChildren();
  const enUso = E15IDX.find((p) => EST.seleccion.has(p));
  for (const p of E15IDX) {
    const id = RED.ids[p], { cierra, limita } = e15Efectos(p);
    const entra = !hayAvion() || CABEN.has(p);
    const b = document.createElement('button');
    b.className = 'e15Opt' + (p === enUso ? ' on' : !entra ? ' na' : '');
    const marca = p === enUso ? '<span class="tg2 ok">✓ en uso</span>'
      : !entra ? '<span class="tg2 bad">no admite el avión elegido</span>' : '';
    b.innerHTML = `<b>${id}</b>${marca}` +
      `<div class="nt">Aviones tamaño ${CATS[RED.min[p]]}–${CATS[RED.max[p]]}</div>` +
      `<div class="ef">${cierra.length ? '<b>Deja sin uso:</b> ' + cierra.join(', ') + '. ' : ''}` +
      `${limita.length ? '<b>Limita:</b> ' + limita.join(', ') + '.' : ''}` +
      `${!cierra.length && !limita.length ? 'No afecta otras posiciones.' : ''}</div>`;
    b.onclick = () => {
      $('e15Fondo').hidden = true;
      EST.e15 = id;
      if (p === enUso) return;
      for (const o of E15IDX) EST.seleccion.delete(o);
      e15Directo = true;
      try { tocarPosicion(p); } finally { e15Directo = false; }
    };
    lista.append(b);
  }
  $('e15Fondo').hidden = false;
}

function tocarPosicion(psn: number): void {
  /* la E15 pregunta cuál de las cinco antes de elegirla */
  if (!e15Directo && E15IDX.includes(psn) && !EST.seleccion.has(psn)) { abrirE15(); return; }
  if (EST.seleccion.has(psn)) EST.seleccion.delete(psn);
  else {
    /* de a una, salvo que el usuario haya pedido varias en el menú */
    if (!EST.multiple) EST.seleccion.clear();
    else {
      /* sumando a lo ya elegido: no se deja elegir una que quedó restringida */
      const motivo = motivoBloqueo(psn);
      if (motivo) { avisar(motivo); return; }
    }
    EST.seleccion.add(psn);
    /* como en la v1: si el avión elegido no cabe ahí, se avisa */
    if (hayAvion() && !CABEN.has(psn))
      avisar('⚠ La ' + RED.ids[psn] + ' no admite ' +
        (EST.modelo ? 'el ' + EST.modelo : 'categoría ' + CATS[EST.cat]) +
        ': ' + rangoDe(psn) + '. Se elige igual, pero no cierra nada.');
  }
  recalcularAfectadas();
  marcarSucio();
  pintarHoja();
  if (typeof pintarAvion === 'function') pintarAvion();
}

/** «con cualquier avión», «con un avión tamaño D», «con un avión del grupo C5 o C6». */
function fraseCondicion(k: number): string {
  if (RED.rAny[k]) return 'con cualquier avión';
  const letras: string[] = [];
  for (let c = 0; c < 5; c++) if (RED.rCatCond[k] & (1 << c)) letras.push(CATS[c]);
  const grupos: string[] = [];
  for (let i = 0; i < GRUPOS.length; i++) if (RED.rGrpCond[k] & (1 << i)) grupos.push(GRUPOS[i]);
  const partes: string[] = [];
  if (letras.length) partes.push('un avión tamaño ' + letras.join(' o '));
  if (grupos.length) partes.push('un avión del grupo ' + grupos.join(' o '));
  return partes.length ? 'con ' + partes.join(', o ') : 'con cualquier avión';
}
/** Qué le pasa a la posición afectada, dicho de frente. */
function fraseEfecto(efecto: Efecto, maxCat: number, k: number): string {
  switch (efecto) {
    case Efecto.Cerrada: return 'no se puede usar';
    case Efecto.CerradaCondicional: return 'puede quedar sin uso, depende del modelo exacto';
    case Efecto.SinModelos: return 'no admite ciertos modelos';
    case Efecto.Movimiento: return 'no se puede sacar o meter el avión';
    default:
      return maxCat < 4 ? 'solo admite hasta tamaño ' + CATS[maxCat]
        : 'queda con una condición: ' + RED.rEfeTxt[k];
  }
}
const esCierre = (e: Efecto): boolean => e === Efecto.Cerrada || e === Efecto.CerradaCondicional;

function pintarHoja(): void {
  const hoja = $('hoja');
  if (!EST.seleccion.size) { hoja.hidden = true; return; }
  hoja.hidden = false;
  const soloUna = [...EST.seleccion];
  const elegidas = soloUna.map((p) => RED.ids[p]).join(', ');
  let cerradas = 0, limitadas = 0;
  for (const [, a] of AFECTADAS) esCierre(a.efecto) ? cerradas++ : limitadas++;
  txt('hojaTitulo', (EST.seleccion.size === 1 ? 'Posición ' : 'Posiciones ') + elegidas);

  /* ficha: qué es esa posición y si el avión elegido cabe */
  const ficha = $('hojaFicha');
  if (soloUna.length === 1) {
    const p = soloUna[0];
    const rango = RED.min[p] === RED.max[p] ? 'solo aviones tamaño ' + CATS[RED.max[p]]
      : 'aviones de tamaño ' + CATS[RED.min[p]] + ' a ' + CATS[RED.max[p]];
    const partes = [TIPO_PUESTO[RED.tipo[p]], 'admite ' + rango];
    if (RED.puerta[p] && RED.tipo[p] === 0) partes.push('puerta ' + RED.puerta[p]);
    if (hayAvion()) {
      const nom = EST.modelo ? 'el ' + EST.modelo : 'un avión tamaño ' + CATS[EST.cat];
      partes.push(CABEN.has(p) ? '✓ ' + nom + ' cabe aquí' : '✕ ' + nom + ' no cabe aquí');
    }
    ficha.textContent = partes.join(' · ');
    ficha.hidden = false;
  } else ficha.hidden = true;

  txt('hojaResumen', cerradas || limitadas
    ? 'Si ocupas ' + (EST.seleccion.size === 1 ? 'la ' + elegidas : 'estas ' + EST.seleccion.size) + ': ' +
      (cerradas ? cerradas + (cerradas === 1 ? ' posición no se puede usar' : ' posiciones no se pueden usar') : '') +
      (cerradas && limitadas ? ' y ' : '') +
      (limitadas ? limitadas + (limitadas === 1 ? ' queda limitada' : ' quedan limitadas') : '')
    : 'No afecta a ninguna otra posición.');
  const lista = $('hojaLista');
  lista.replaceChildren();
  const filas = [...AFECTADAS.entries()].sort((a, b) => a[1].efecto === b[1].efecto
    ? RED.ids[a[0]].localeCompare(RED.ids[b[0]], undefined, { numeric: true })
    : (a[1].efecto === Efecto.Cerrada ? -1 : 1));
  for (const [psn, a] of filas) {
    const b = document.createElement('button');
    b.className = 'fila ' + (esCierre(a.efecto) ? 'cerrada' : 'limitada');
    const efe = RED.rEfeTxt[a.regla];
    const mov = efe.toUpperCase().startsWith('MOVE:');
    const dice = mov ? 'restricción de movimiento' : fraseEfecto(a.efecto, a.maxCat, a.regla);
    const porque = mov ? efe.slice(5).trim()
      : 'mientras la ' + RED.ids[a.origen] + ' esté ocupada ' + fraseCondicion(a.regla);
    b.innerHTML = `<b>${RED.ids[psn]}</b><span>${dice}</span><small>${porque}</small>`;
    b.onclick = () => irA(PX[psn], PY[psn], Math.max(CAM.k, 1), 420);
    lista.append(b);
  }

  /* la pregunta al revés: quién me deja sin este puesto */
  const inv = $('hojaInverso');
  inv.replaceChildren();
  if (soloUna.length === 1) {
    const yo = RED.ids[soloUna[0]];
    const quien = quienAfectaA(soloUna[0]);
    txt('hojaInversoTitulo', quien.length
      ? 'Y al revés: la ' + yo + ' se ve afectada si ocupan ' + quien.length +
        (quien.length === 1 ? ' posición' : ' posiciones')
      : 'Al revés: ninguna otra posición afecta a la ' + yo);
    for (const q of quien) {
      const b = document.createElement('button');
      b.className = 'fila ' + (esCierre(q.efecto) ? 'cerrada' : 'limitada');
      const efe = RED.rEfeTxt[q.regla];
      const mov = efe.toUpperCase().startsWith('MOVE:');
      const dice = mov ? 'restricción de movimiento'
        : esCierre(q.efecto) ? 'deja sin uso la ' + yo
          : q.efecto === Efecto.Limitada && q.maxCat < 4 ? 'limita la ' + yo + ' a tamaño ' + CATS[q.maxCat]
            : 'afecta la ' + yo;
      const porque = mov ? efe.slice(5).trim()
        : 'cuando la ' + RED.ids[q.origen] + ' se ocupa ' + fraseCondicion(q.regla);
      b.innerHTML = `<b>${RED.ids[q.origen]}</b><span>${dice}</span><small>${porque}</small>`;
      b.onclick = () => irA(PX[q.origen], PY[q.origen], Math.max(CAM.k, 1), 420);
      inv.append(b);
    }
  } else txt('hojaInversoTitulo', '');
}

const TIPO_PUESTO = ['Puesto con puente', 'Puesto remoto', 'Puesto de carga', 'Puesto de mantenimiento', 'Recinto'];

/* ---------- elegir avión ---------- */

function listaModelos(): string[] {
  return [...RED.catDeModelo.keys()].sort((a, b) =>
    (RED.catDeModelo.get(a)! - RED.catDeModelo.get(b)!) || a.localeCompare(b));
}

function pintarAvion(): void {
  const cont = $('avionLista');
  cont.replaceChildren();
  const filtro = ($('avionBuscar') as HTMLInputElement).value.trim().toUpperCase();
  for (const m of listaModelos()) {
    if (filtro && !m.includes(filtro)) continue;
    const b = document.createElement('button');
    b.className = 'avionItem' + (EST.modelo === m ? ' on' : '');
    const c = RED.catDeModelo.get(m)!;
    const env = FLOTA.enverg[m] || FLOTA.acft[m]?.b;
    b.innerHTML = `<b>${m}</b><small>cat. ${CATS[c]}${env ? ' · ' + env + ' m' : ''}</small>`;
    b.onclick = () => elegirAvion(m, -1);
    cont.append(b);
  }
  for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>('#catChips button')))
    if (b.dataset.cat) b.classList.toggle('on', !EST.modelo && EST.cat === CATS.indexOf(b.dataset.cat as Cat));
  txt('avionResumen', hayAvion()
    ? (EST.modelo ? 'El ' + EST.modelo : 'Categoría ' + CATS[EST.cat]) + ' cabe en ' + CABEN.size + ' de ' + RED.n + ' posiciones'
    : 'Elige un avión para ver dónde cabe');
  $('btnAvion').classList.toggle('on', hayAvion());
}

function elegirAvion(modelo: string | null, cat: number): void {
  EST.modelo = modelo;
  EST.cat = cat;
  recalcularAfectadas();
  pintarAvion();
  pintarHoja();
  marcarSucio();
  /* si lo elegido no admite ese avión, hay que decirlo: en la v1 salía un aviso */
  if (hayAvion() && EST.seleccion.size) {
    const malas = [...EST.seleccion].filter((p) => !CABEN.has(p)).map((p) => RED.ids[p]);
    if (malas.length) {
      const que = modelo ? 'el ' + modelo : 'categoría ' + CATS[cat];
      avisar(malas.length === 1
        ? '⚠ La ' + malas[0] + ' no admite ' + que + ': ' + rangoDe(RED.indice.get(malas[0])!) + '.'
        : '⚠ ' + malas.length + ' de las elegidas no admiten ' + que + ': ' + malas.slice(0, 6).join(', ') +
          (malas.length > 6 ? '…' : '') + '.');
    }
  }
}

/** «admite aviones de tamaño B a D», para los avisos. */
function rangoDe(p: number): string {
  return RED.min[p] === RED.max[p] ? 'admite solo tamaño ' + CATS[RED.max[p]]
    : 'admite de ' + CATS[RED.min[p]] + ' a ' + CATS[RED.max[p]];
}

/* ---------- paneles ---------- */

let periodoActual: any = null;

function abrirMenu(abrir: boolean): void {
  $('menu').hidden = !abrir;
  $('btnMenu').classList.toggle('on', abrir);
}
function abrirPanel(abrir: boolean): void {
  $('panel').hidden = !abrir;
  document.body.classList.toggle('conPanel', abrir);
  document.body.classList.toggle('sinPanel', !abrir);
  if (abrir && periodoActual) dibujarCurva(periodoActual);
}
function abrirLinea(abrir: boolean): void {
  if (abrir && !periodoActual) { abrirPanel(true); return; }
  $('linBar').hidden = !abrir;
  document.body.classList.toggle('conLinea', abrir);
  $('btnLinea').classList.toggle('on', abrir);
  if (!abrir) { reproducir(false); EST.pasoLinea = -1; EST.ocupadas.clear(); EST.cerradasLinea.clear(); marcarSucio(); }
  else mostrarPaso(+($('linea') as HTMLInputElement).value);
}

/* reproducción de la línea del tiempo */
let reloj = 0;
function reproducir(on: boolean): void {
  if (reloj) { clearInterval(reloj); reloj = 0; }
  $('linPlay').textContent = on ? '❙❙' : '▶';
  if (!on || !periodoActual) return;
  reloj = window.setInterval(() => {
    const b = $('linea') as HTMLInputElement;
    let i = +b.value + 1;
    if (i > +b.max) i = 0;
    b.value = String(i);
    mostrarPaso(i);
  }, 110);
}

function conectarPaneles(): void {
  $('btnMenu').onclick = () => abrirMenu(oculto('menu'));
  $('menu').onclick = (e) => { if (e.target === $('menu')) abrirMenu(false); };
  $('miPeriodo').onclick = () => { abrirMenu(false); abrirPanel(true); };
  $('miLinea').onclick = () => { abrirMenu(false); abrirLinea(oculto('linBar')); };
  $('miLimpiar').onclick = () => { abrirMenu(false); limpiarSeleccion(); };

  /* elegir avión */
  const abrirAvion = (si: boolean): void => {
    $('avion').hidden = !si;
    if (si) { abrirMenu(false); pintarAvion(); }
  };
  $('btnAvion').onclick = () => abrirAvion(oculto('avion'));
  $('miAvion').onclick = () => abrirAvion(true);
  $('cerrarAvion').onclick = () => abrirAvion(false);
  ($('avionBuscar') as HTMLInputElement).oninput = () => pintarAvion();
  for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>('#catChips button')))
    if (b.dataset.cat) {
      const c = CATS.indexOf(b.dataset.cat as Cat);
      b.onclick = () => elegirAvion(null, !EST.modelo && EST.cat === c ? -1 : c);
    }
  $('avionNinguno').onclick = () => elegirAvion(null, -1);

  /* ayuda y cuadro de la E15 */
  $('miAyuda').onclick = () => { abrirMenu(false); $('ayudaFondo').hidden = false; };
  $('ayudaCerrar').onclick = () => { $('ayudaFondo').hidden = true; };
  $('ayudaFondo').onclick = (e) => { if (e.target === $('ayudaFondo')) $('ayudaFondo').hidden = true; };
  $('e15Cerrar').onclick = () => { $('e15Fondo').hidden = true; };
  $('e15Fondo').onclick = (e) => { if (e.target === $('e15Fondo')) $('e15Fondo').hidden = true; };

  /* ver el mapa: acercar, alejar, todo, centrar lo elegido */
  const zoom = (f: number): void => zoomEn(f, innerWidth / 2, innerHeight / 2);
  $('miMas').onclick = () => zoom(1.5);
  $('miMenos').onclick = () => zoom(1 / 1.5);
  $('miTodo').onclick = () => { abrirMenu(false); encuadrar(0, 0, MUNDO.w, MUNDO.h, 40); };
  $('miCentrar').onclick = () => {
    abrirMenu(false);
    const ps = [...EST.seleccion, ...AFECTADAS.keys()];
    if (!ps.length) { avisar('Primero elige una posición.'); return; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of ps) {
      x0 = Math.min(x0, PX[p]); x1 = Math.max(x1, PX[p]);
      y0 = Math.min(y0, PY[p]); y1 = Math.max(y1, PY[p]);
    }
    encuadrar(x0, y0, x1, y1, 160);
  };

  const atenuar = $('chkAtenuar') as HTMLInputElement;
  atenuar.checked = EST.atenuarNoCaben;
  atenuar.onchange = () => { EST.atenuarNoCaben = atenuar.checked; marcarSucio(); };

  const multiple = $('chkMultiple') as HTMLInputElement;
  multiple.checked = EST.multiple;
  multiple.onchange = () => {
    EST.multiple = multiple.checked;
    /* al volver a una sola, se deja la última elegida */
    if (!EST.multiple && EST.seleccion.size > 1) {
      const ultima = [...EST.seleccion].pop()!;
      EST.seleccion.clear();
      EST.seleccion.add(ultima);
      recalcularAfectadas();
      marcarSucio();
      pintarHoja();
    }
  };
  $('btnLinea').onclick = () => abrirLinea(oculto('linBar'));

  $('btnVista').onclick = () => {
    EST.vista = EST.vista === 'real' ? 'esquema' : 'real';
    $('btnVista').textContent = EST.vista === 'real' ? '🛰' : '▦';
    $('btnVista').title = EST.vista === 'real' ? 'Ver el esquema' : 'Ver el mapa real';
    aplicarVista();
    $('fondo').style.display = EST.vista === 'real' ? '' : 'none';
    encuadrar(0, 0, MUNDO.w, MUNDO.h, 20, 300);
    if (window.__fondoCam) window.__fondoCam();
    marcarSucio();
  };
  $('hojaCerrar').onclick = limpiarSeleccion;

  for (const c of Array.from(document.querySelectorAll<HTMLInputElement>('[data-capa]'))) {
    c.onchange = () => {
      (EST.capas as Record<string, boolean>)[c.dataset.capa!] = c.checked;
      invalidarFija();
      if (c.dataset.capa === 'fondo') { if (window.__fondoCam) window.__fondoCam(); else ponerTeselas(); }
      marcarSucio();
    };
  }
  for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>('#segTamano button'))) {
    b.onclick = () => {
      EST.tamano = b.dataset.tam as 'cat' | 'real';
      document.querySelectorAll('#segTamano button').forEach((x) => x.classList.toggle('on', x === b));
      marcarSucio();
    };
  }

  const buscar = $('buscar') as HTMLInputElement;
  const irAlTexto = (): void => {
    const q = buscar.value.trim().toUpperCase();
    const p = RED.indice.get(q);
    if (p === undefined) return;
    EST.seleccion.clear(); EST.seleccion.add(p);
    recalcularAfectadas(); pintarHoja(); marcarSucio();
    irA(PX[p], PY[p], Math.max(CAM.k, 1.2), 450);
    buscar.blur();
  };
  buscar.oninput = irAlTexto;
  buscar.onkeydown = (e) => { if (e.key === 'Enter') irAlTexto(); };

  $('cerrarPanel').onclick = () => abrirPanel(false);
  $('btnArmar').onclick = () => { void armarPeriodoUI(); };
  $('verEnLinea').onclick = () => { abrirPanel(false); abrirLinea(true); };

  const barra = $('linea') as HTMLInputElement;
  barra.oninput = () => { reproducir(false); mostrarPaso(+barra.value); };
  $('linPrev').onclick = () => { reproducir(false); pasoRelativo(-1); };
  $('linNext').onclick = () => { reproducir(false); pasoRelativo(1); };
  $('linPlay').onclick = () => reproducir(!reloj);
  $('linCerrar').onclick = () => abrirLinea(false);
  $('linPico').onclick = () => {
    if (!periodoActual) return;
    reproducir(false);
    const i = periodoActual.an.pico.i;
    (barra as HTMLInputElement).value = String(i);
    mostrarPaso(i);
  };
  addEventListener('keydown', (ev: Event) => {
    const e = ev as KeyboardEvent;
    if (oculto('linBar') || /input|textarea|select/i.test((e.target as HTMLElement).tagName || '')) return;
    if (e.key === 'ArrowLeft') { reproducir(false); pasoRelativo(-1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { reproducir(false); pasoRelativo(1); e.preventDefault(); }
    else if (e.key === ' ') { reproducir(!reloj); e.preventDefault(); }
  });
  abrirPanel(false);
}

function limpiarSeleccion(): void {
  EST.seleccion.clear();
  recalcularAfectadas();
  pintarHoja();
  marcarSucio();
}

function pasoRelativo(d: number): void {
  const b = $('linea') as HTMLInputElement;
  const i = Math.max(0, Math.min(+b.max, +b.value + d));
  b.value = String(i);
  mostrarPaso(i);
}

async function armarPeriodoUI(silencioso = false): Promise<void> {
  const ini = deISO(($('fIni') as HTMLInputElement).value);
  const fin = deISO(($('fFin') as HTMLInputElement).value);
  const nDias = Math.max(1, Math.min(31, Math.round((fin - ini) / 86400) + 1));
  if (!silencioso) txt('panelEstado', `Armando ${nDias} ${nDias === 1 ? 'día' : 'días'}…`);
  const t = performance.now();
  const r = await pedir({ tipo: 'periodo', t0: ini, nDias });
  if (r.error) { txt('panelEstado', r.error); return; }
  periodoActual = r;
  const total = Math.round(performance.now() - t);
  txt('panelEstado',
    `${nDias} ${nDias === 1 ? 'día' : 'días'} · ${r.per.estancias.length} estancias · ` +
    `armado en ${r.msArmar} ms, analizado en ${r.msAnalizar} ms (${total} ms en total)`);
  const barra = $('linea') as HTMLInputElement;
  barra.max = String(r.per.n - 1);
  barra.value = String(Math.round(r.per.n / 2));
  if (!oculto('panel')) dibujarCurva(r);
  escribirConclusiones(r);
  if (!oculto('linBar')) mostrarPaso(+barra.value);
}

function dibujarCurva(r: any): void {
  const c = $('curva') as HTMLCanvasElement;
  const g = c.getContext('2d')!;
  const dp = Math.min(2, window.devicePixelRatio || 1);
  c.width = Math.round(c.clientWidth * dp); c.height = Math.round(c.clientHeight * dp);
  g.setTransform(dp, 0, 0, dp, 0, 0);
  const W = c.clientWidth, H = c.clientHeight;
  g.clearRect(0, 0, W, H);
  const niv = r.per.niveles as Int32Array, dem = r.per.demanda as Int32Array, n = r.per.n;
  const mx = Math.max(1, r.an.picoDemanda.valor, r.an.pico.valor);
  const X = (i: number): number => (i / Math.max(1, n - 1)) * W;
  const Y = (v: number): number => H - (v / mx) * (H - 10);
  g.fillStyle = '#f1f5f9'; g.fillRect(0, 0, W, H);
  if (r.per.nDias > 1 && r.per.nDias <= 16) {
    g.strokeStyle = '#cbd5e1'; g.lineWidth = 1; g.setLineDash([3, 4]);
    for (let d = 1; d < r.per.nDias; d++) { g.beginPath(); g.moveTo(X(d * r.per.porDia), 0); g.lineTo(X(d * r.per.porDia), H); g.stroke(); }
    g.setLineDash([]);
  }
  g.beginPath(); g.moveTo(0, H);
  for (let i = 0; i < n; i++) g.lineTo(X(i), Y(niv[i]));
  g.lineTo(W, H); g.closePath();
  g.fillStyle = 'rgba(56,189,248,.45)'; g.fill();
  g.strokeStyle = '#0284c7'; g.lineWidth = 1.5; g.stroke();
  g.beginPath();
  for (let i = 0; i < n; i++) i ? g.lineTo(X(i), Y(dem[i])) : g.moveTo(X(i), Y(dem[i]));
  g.strokeStyle = '#dc2626'; g.setLineDash([5, 4]); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.moveTo(0, Y(r.an.utilPax)); g.lineTo(W, Y(r.an.utilPax));
  g.strokeStyle = '#f59e0b'; g.setLineDash([6, 5]); g.stroke(); g.setLineDash([]);
  c.onclick = (e) => {
    const rect = c.getBoundingClientRect();
    const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - rect.left) / rect.width) * (n - 1))));
    ($('linea') as HTMLInputElement).value = String(i);
    mostrarPaso(i);
  };
}

const horaDe = (r: any, i: number): string =>
  new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota', weekday: 'short', day: '2-digit', month: 'short',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date((r.per.t0 + i * r.per.paso) * 1000));

function escribirConclusiones(r: any): void {
  const an = r.an, per = r.per;
  const f: string[] = [];
  f.push(`El máximo del periodo fue de <b>${an.pico.valor} aeronaves en tierra a la vez</b>, el ${horaDe(r, an.pico.i)}: el <b>${Math.round((an.pico.valor / an.aptas) * 100)}%</b> de las ${an.aptas} posiciones utilizables. El mínimo fue ${an.valle.valor} y el promedio ${an.promedio.toFixed(1)}. Con una flota toda tamaño C caben ${an.capacidadPractica} a la vez sin que las restricciones se crucen.`);
  const e = an.porCat[3], ff = an.porCat[4];
  f.push(`Aviones grandes: en el pico hubo <b>${e.valor} tamaño E</b> y <b>${ff.valor} tamaño F</b> a la vez, de ${an.aptasPorCat[3]} y ${an.aptasPorCat[4]} posiciones que los admiten.`);
  if (per.sinPsn)
    f.push(`La demanda llegó a <b>${an.picoDemanda.valor}</b> y la plataforma solo pudo atender <b>${an.pico.valor}</b>: <b>${per.sinPsn} vuelos se quedaron sin posición</b> y faltaron puestos el ${an.pctFalta}% del tiempo, hasta ${an.faltaMax} a la vez.`);
  else f.push(`Todos los vuelos encontraron posición: la demanda tocó ${an.picoDemanda.valor} y alcanzó en todo momento.`);
  f.push(`Las restricciones dejan fuera de uso <b>${an.bloqueoProm.toFixed(1)} posiciones en promedio</b> y hasta <b>${an.bloqueoMax.valor}</b> en el momento más apretado: capacidad perdida sin que haya un avión encima.`);
  f.push(`Se usaron <b>${an.usadas}</b> posiciones distintas de ${an.aptas} aptas; ${an.nunca.length} no se usaron nunca. Contacto llegó a ${an.picoContacto} y remotas a ${an.picoRemota}.`);
  $('conclusiones').innerHTML = f.map((t, i) => `<div class="conc"><i>${i + 1}</i><span>${t}</span></div>`).join('');

  const sec = an.porSector.map((s: Pico, i: number) => `<tr><td>${an.sectores[i]}</td><td>${s.valor}</td></tr>`).join('');
  const cat = [0, 1, 2, 3, 4].map((c) => `<tr><td>${CATS[c]}</td><td>${an.porCat[c].valor}</td><td>${an.aptasPorCat[c]}</td></tr>`).join('');
  $('tablas').innerHTML =
    `<table><caption>Pico simultáneo por sector</caption><tbody>${sec}</tbody></table>` +
    `<table><caption>Por tamaño de avión</caption><thead><tr><th>Tamaño</th><th>Pico</th><th>Aptas</th></tr></thead><tbody>${cat}</tbody></table>`;
}

/** Mover la barra del tiempo no calcula nada: los pasos vienen resueltos del hilo. */
function mostrarPaso(i: number): void {
  if (!periodoActual) return;
  EST.pasoLinea = i;
  txt('lineaHora', horaDe(periodoActual, i) + ' · ' + periodoActual.per.niveles[i] + ' en tierra');
  const ps = periodoActual.pasos;
  if (!ps) return;
  const w = ps.palabras, base = i * w;
  const ocu = new Set<number>(), cer = new Set<number>();
  for (let q = 0; q < RED.n; q++) {
    const bit = 1 << (q & 31), pal = base + (q >> 5);
    if (ps.ocupadas[pal] & bit) ocu.add(q);
    else if (ps.cerradas[pal] & bit) cer.add(q);
  }
  EST.ocupadas = ocu;
  EST.cerradasLinea = cer;
  marcarE15();
  marcarSucio();
}
