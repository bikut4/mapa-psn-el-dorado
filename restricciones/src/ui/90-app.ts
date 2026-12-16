/* Interfaz · el armado de la aplicación de restricciones. */

const $ = (id: string): HTMLElement => document.getElementById(id)!;
const oculto = (id: string): boolean => ($(id) as HTMLElement).hidden === true;
const txt = (id: string, s: string): void => { const e = document.getElementById(id); if (e) e.textContent = s; };
const esc = (s: string): string => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

interface Paquete {
  reglas: DatosCrudos;
  geo: GeoDatos;
  esquema: Esquema;
  flota: FlotaDatos;
}

/* ---------- pantalla de carga ---------- */
let bajando = false;
function paso(texto: string, pct: number, detalle = ''): void {
  txt('cargaPaso', texto);
  txt('cargaDetalle', detalle);
  const r = document.getElementById('cargaRelleno');
  if (r) r.style.width = Math.max(0, Math.min(100, pct)) + '%';
}
const respirar = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()));

async function arrancar(p: Paquete): Promise<void> {
  const t0 = performance.now();
  paso('Preparando las posiciones y las reglas…', 6);
  await respirar();
  compilarRed(p.reglas);
  cargarGeometriaFlota(p.flota);

  paso('Dibujando las aeronaves…', 14);
  await respirar();
  for (const modelo in p.flota.acft) silueta(modelo);

  paso('Armando el mapa…', 22);
  await respirar();
  iniciarLienzo($('lienzo') as HTMLCanvasElement, p.geo, p.esquema);
  iniciarFondo($('fondoCapa'));
  conectarGestos($('lienzo'), tocarPosicion);
  window.addEventListener('resize', () => { ajustarTamano(); if (window.__fondoCam) window.__fondoCam(); });
  encuadrar(0, 0, MUNDO.w, MUNDO.h, 20, 0);
  if (window.__fondoCam) window.__fondoCam();
  marcarSucio();
  conectarInterfaz();

  /* Nada más que pedir: el mapa de vectores ya viene dentro del archivo.  La foto
     satelital solo se baja si el usuario la enciende en el menú. */
  paso('Listo', 100);
  await respirar();
  txt('estado', RED.n + ' posiciones · ' + RED.m + ' reglas · listo en ' +
    ((performance.now() - t0) / 1000).toFixed(1) + ' s');
  const capa = $('carga');
  capa.classList.add('listo');
  setTimeout(() => { capa.hidden = true; }, 400);
}

/* ---------- selección ---------- */

function tocarPosicion(psn: number): void {
  if (EST.seleccion.has(psn)) EST.seleccion.delete(psn);
  else EST.seleccion.add(psn);
  tras();
}
function tras(): void {
  recalcular();
  pintarHoja();
  marcarSucio();
}
function limpiarSeleccion(): void {
  EST.seleccion.clear();
  tras();
}

const NOMBRE_EFECTO: Record<number, string> = {
  [Efecto.Cerrada]: 'queda cerrada',
  [Efecto.CerradaCondicional]: 'se cierra según el avión',
  [Efecto.Limitada]: 'queda limitada',
  [Efecto.SinModelos]: 'queda restringida',
  [Efecto.Movimiento]: 'restricción de movimiento',
};
const TIPO_PUESTO = ['con puente', 'remota', 'de carga', 'de mantenimiento', 'recinto'];

function explicaRegla(k: number, origen: number): string {
  const e = RED.rEfeTxt[k];
  if (e.toUpperCase().startsWith('MOVE:')) return e.slice(5).trim();
  const c = RED.rCondTxt[k];
  return 'por ' + RED.ids[origen] + (c && c.toUpperCase() !== 'ANY' ? ' con ' + c : ' con cualquier avión');
}

function pintarHoja(): void {
  const hoja = $('hoja');
  if (!EST.seleccion.size) { hoja.hidden = true; return; }
  hoja.hidden = false;
  const elegidas = [...EST.seleccion].sort((a, b) => RED.rank[a] - RED.rank[b]);
  txt('hojaTitulo', (elegidas.length === 1 ? 'Posición ' : 'Posiciones ') + elegidas.map((p) => RED.ids[p]).join(', '));

  /* ficha de la posición, cuando es una sola */
  const ficha = $('hojaFicha');
  if (elegidas.length === 1) {
    const p = elegidas[0];
    const rango = RED.min[p] === RED.max[p] ? 'solo categoría ' + CATS[RED.max[p]]
      : 'de ' + CATS[RED.min[p]] + ' a ' + CATS[RED.max[p]];
    const partes = [TIPO_PUESTO[RED.tipo[p]], 'admite ' + rango];
    if (RED.puerta[p] && RED.tipo[p] === 0) partes.push('puerta ' + RED.puerta[p]);
    if (hayAvion()) {
      const nom = EST.modelo || 'categoría ' + CATS[EST.cat];
      partes.push(CABEN.has(p) ? '✓ el ' + nom + ' cabe aquí' : '✕ el ' + nom + ' no cabe aquí');
    }
    ficha.textContent = partes.join(' · ');
    ficha.hidden = false;
  } else { ficha.hidden = true; }

  let cerradas = 0, limitadas = 0;
  for (const [, a] of AFECTADAS)
    (a.efecto === Efecto.Cerrada || a.efecto === Efecto.CerradaCondicional) ? cerradas++ : limitadas++;
  txt('hojaResumen', cerradas
    ? 'Al ocuparla' + (elegidas.length > 1 ? 's' : '') + ': ' + cerradas + (cerradas === 1 ? ' posición se cierra' : ' posiciones se cierran') + (limitadas ? ' y ' + limitadas + ' quedan limitadas' : '')
    : limitadas ? 'Al ocuparla: ' + limitadas + ' quedan limitadas, ninguna se cierra'
      : 'Al ocuparla no se cierra ninguna otra posición');

  const lista = $('hojaLista');
  lista.replaceChildren();
  const filas = [...AFECTADAS.entries()].sort((a, b) =>
    (a[1].efecto === Efecto.Cerrada ? 0 : 1) - (b[1].efecto === Efecto.Cerrada ? 0 : 1) ||
    RED.rank[a[0]] - RED.rank[b[0]]);
  for (const [psn, a] of filas) lista.append(fila(psn, a.efecto, a.maxCat, explicaRegla(a.regla, a.origen)));

  /* la pregunta al revés */
  const inv = $('hojaInverso');
  inv.replaceChildren();
  if (elegidas.length === 1) {
    const quien = quienAfectaA(elegidas[0]);
    const cierran = quien.filter((q) => q.efecto === Efecto.Cerrada || q.efecto === Efecto.CerradaCondicional).length;
    txt('hojaInversoTitulo', quien.length
      ? 'Se queda sin uso cuando ocupan ' + (cierran || quien.length) + (((cierran || quien.length) === 1) ? ' posición' : ' posiciones')
      : 'Ninguna otra posición la afecta');
    for (const q of quien) inv.append(fila(q.origen, q.efecto, q.maxCat, explicaRegla(q.regla, q.origen), true));
  } else txt('hojaInversoTitulo', '');
}

function fila(psn: number, efecto: Efecto, maxCat: number, detalle: string, inverso = false): HTMLElement {
  const b = document.createElement('button');
  const cerrada = efecto === Efecto.Cerrada || efecto === Efecto.CerradaCondicional;
  b.className = 'fila ' + (cerrada ? 'cerrada' : 'limitada');
  const extra = efecto === Efecto.Limitada && maxCat < 4 ? ' · hasta tamaño ' + CATS[maxCat] : '';
  /* mirando desde la posición elegida: lo que le pasa a ella */
  const dice = inverso
    ? (efecto === Efecto.Cerrada ? 'la cierra'
      : efecto === Efecto.CerradaCondicional ? 'la cierra según el avión'
        : efecto === Efecto.Movimiento ? 'le restringe el movimiento' : 'la limita')
    : NOMBRE_EFECTO[efecto] || '';
  b.innerHTML = `<b>${esc(RED.ids[psn])}</b><span>${dice}${extra}</span><small>${esc(detalle)}</small>`;
  b.onclick = () => { irA(PX[psn], PY[psn], Math.max(CAM.k, 1), 420); };
  return b;
}

/* ---------- avión elegido ---------- */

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
    b.innerHTML = `<b>${esc(m)}</b><small>cat. ${CATS[c]} · ${FLOTA.enverg[m] || FLOTA.acft[m]?.b || '?'} m</small>`;
    b.onclick = () => { elegirAvion(m, -1); };
    cont.append(b);
  }
  for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>('#catChips button')))
    b.classList.toggle('on', !EST.modelo && EST.cat === CATS.indexOf(b.dataset.cat as Cat));
  const n = CABEN.size;
  txt('avionResumen', hayAvion()
    ? (EST.modelo ? 'El ' + EST.modelo : 'Categoría ' + CATS[EST.cat]) + ' cabe en ' + n + ' de ' + RED.n + ' posiciones'
    : 'Elige un avión para ver dónde cabe');
  $('btnAvion').classList.toggle('on', hayAvion());
}

function elegirAvion(modelo: string | null, cat: number): void {
  EST.modelo = modelo;
  EST.cat = cat;
  recalcular();
  pintarAvion();
  pintarHoja();
  marcarSucio();
}

/* ---------- interfaz ---------- */

function abrir(id: string, si: boolean): void {
  $(id).hidden = !si;
  const b = { menu: 'btnMenu', avion: 'btnAvion' }[id];
  if (b) $(b).classList.toggle('on', si && id !== 'avion' ? true : si && hayAvion() ? true : si);
  document.body.classList.toggle('conPanel', !oculto('avion'));
}

function conectarInterfaz(): void {
  $('btnMenu').onclick = () => { abrir('menu', oculto('menu')); abrir('avion', false); };
  $('menu').onclick = (e) => { if (e.target === $('menu')) abrir('menu', false); };
  $('btnAvion').onclick = () => { abrir('avion', oculto('avion')); abrir('menu', false); pintarAvion(); };
  $('cerrarAvion').onclick = () => abrir('avion', false);
  $('miAvion').onclick = () => { abrir('menu', false); abrir('avion', true); pintarAvion(); };
  $('miLimpiar').onclick = () => { abrir('menu', false); limpiarSeleccion(); };
  $('hojaCerrar').onclick = limpiarSeleccion;

  $('btnVista').onclick = () => {
    EST.vista = EST.vista === 'real' ? 'esquema' : 'real';
    $('btnVista').textContent = EST.vista === 'real' ? '🛰' : '▦';
    aplicarVista();
    $('fondo').style.display = EST.vista === 'real' ? '' : 'none';
    encuadrar(0, 0, MUNDO.w, MUNDO.h, 20, 300);
    if (window.__fondoCam) window.__fondoCam();
    marcarSucio();
  };

  for (const c of Array.from(document.querySelectorAll<HTMLInputElement>('[data-capa]'))) {
    c.onchange = () => {
      (EST.capas as Record<string, boolean>)[c.dataset.capa!] = c.checked;
      invalidarFija();
      if (c.dataset.capa === 'fondo') {
        encenderSatelite(c.checked);
        txt('satEstado', c.checked ? 'Se van bajando las imágenes de lo que vas mirando.' : '');
      }
      marcarSucio();
    };
  }
  avisoFallo = (m) => { txt('satEstado', m); };
  $('miBajarSat').onclick = async () => {
    if (bajando) return;
    const chk = document.querySelector<HTMLInputElement>('[data-capa=fondo]')!;
    if (!chk.checked) { chk.checked = true; EST.capas.fondo = true; encenderSatelite(true); marcarSucio(); }
    bajando = true;
    await precargarTeselas(
      (hechas, total) => txt('satEstado', 'Bajando ' + hechas + ' de ' + total + ' imágenes…'),
      () => false,
    );
    bajando = false;
    txt('satEstado', 'Foto satelital completa: moverse por el mapa ya no pide nada.');
  };
  for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>('#segTamano button')))
    b.onclick = () => {
      EST.tamano = b.dataset.tam as 'cat' | 'real';
      document.querySelectorAll('#segTamano button').forEach((x) => x.classList.toggle('on', x === b));
      marcarSucio();
    };
  const atenuar = $('chkAtenuar') as HTMLInputElement;
  atenuar.onchange = () => { EST.atenuarNoCaben = atenuar.checked; marcarSucio(); };

  for (const b of Array.from(document.querySelectorAll<HTMLButtonElement>('#catChips button')))
    b.onclick = () => {
      const c = CATS.indexOf(b.dataset.cat as Cat);
      elegirAvion(null, !EST.modelo && EST.cat === c ? -1 : c);
    };
  $('avionNinguno').onclick = () => elegirAvion(null, -1);
  ($('avionBuscar') as HTMLInputElement).oninput = pintarAvion;

  const buscar = $('buscar') as HTMLInputElement;
  const ir = (): void => {
    const q = buscar.value.trim().toUpperCase();
    const p = RED.indice.get(q);
    if (p === undefined) return;
    EST.seleccion.clear();
    EST.seleccion.add(p);
    tras();
    irA(PX[p], PY[p], Math.max(CAM.k, 1.2), 450);
    buscar.blur();
  };
  buscar.oninput = ir;
  buscar.onkeydown = (e) => { if ((e as KeyboardEvent).key === 'Enter') ir(); };
  pintarAvion();
}
