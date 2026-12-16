"use strict";
/* Interfaz · el armado de la aplicación de restricciones. */
const $ = (id) => document.getElementById(id);
const oculto = (id) => $(id).hidden === true;
const txt = (id, s) => { const e = document.getElementById(id); if (e)
    e.textContent = s; };
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* ---------- pantalla de carga ---------- */
let bajando = false;
function paso(texto, pct, detalle = '') {
    txt('cargaPaso', texto);
    txt('cargaDetalle', detalle);
    const r = document.getElementById('cargaRelleno');
    if (r)
        r.style.width = Math.max(0, Math.min(100, pct)) + '%';
}
const respirar = () => new Promise((r) => requestAnimationFrame(() => r()));
async function arrancar(p) {
    const t0 = performance.now();
    paso('Preparando las posiciones y las reglas…', 6);
    await respirar();
    compilarRed(p.reglas);
    cargarGeometriaFlota(p.flota);
    paso('Dibujando las aeronaves…', 14);
    await respirar();
    for (const modelo in p.flota.acft)
        silueta(modelo);
    paso('Armando el mapa…', 22);
    await respirar();
    iniciarLienzo($('lienzo'), p.geo, p.esquema);
    iniciarFondo($('fondoCapa'));
    conectarGestos($('lienzo'), tocarPosicion);
    window.addEventListener('resize', () => { ajustarTamano(); if (window.__fondoCam)
        window.__fondoCam(); });
    encuadrar(0, 0, MUNDO.w, MUNDO.h, 20, 0);
    if (window.__fondoCam)
        window.__fondoCam();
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
let relojAviso = 0;
/** Mensaje corto y flotante; se va solo. */
function avisar(m) {
    const e = $('aviso');
    e.textContent = m;
    e.hidden = false;
    requestAnimationFrame(() => e.classList.add('ver'));
    clearTimeout(relojAviso);
    relojAviso = window.setTimeout(() => {
        e.classList.remove('ver');
        setTimeout(() => { if (!e.classList.contains('ver'))
            e.hidden = true; }, 220);
    }, 4000);
}
/**
 * Si la posición que se va a sumar ya está restringida por las elegidas, devuelve el
 * motivo para avisarlo; si se puede usar igual, devuelve null.
 */
function motivoBloqueo(psn) {
    const a = AFECTADAS.get(psn);
    if (!a)
        return null;
    const yo = RED.ids[psn], otra = RED.ids[a.origen];
    if (esCierre(a.efecto))
        return 'La ' + yo + ' está restringida: no se puede usar mientras la ' + otra + ' esté en uso.';
    if (a.efecto === 4 /* Efecto.Movimiento */)
        return 'La ' + yo + ' está restringida: con la ' + otra + ' en uso no se puede sacar ni meter el avión.';
    if (a.efecto === 2 /* Efecto.Limitada */ && a.maxCat < 4 && hayAvion() && EST.cat > a.maxCat)
        return 'La ' + yo + ' está restringida: con la ' + otra + ' en uso solo admite hasta tamaño ' + CATS[a.maxCat] +
            ', y ' + (EST.modelo ? 'el ' + EST.modelo + ' es' : 'buscas') + ' tamaño ' + CATS[EST.cat] + '.';
    return null;
}
function tocarPosicion(psn) {
    if (EST.seleccion.has(psn))
        EST.seleccion.delete(psn);
    else {
        /* de a una, salvo que el usuario haya pedido varias en el menú */
        if (!EST.multiple)
            EST.seleccion.clear();
        else {
            /* sumando a lo ya elegido: no se deja elegir una que quedó restringida */
            const motivo = motivoBloqueo(psn);
            if (motivo) {
                avisar(motivo);
                return;
            }
        }
        EST.seleccion.add(psn);
    }
    tras();
}
function tras() {
    recalcular();
    pintarHoja();
    marcarSucio();
}
function limpiarSeleccion() {
    EST.seleccion.clear();
    tras();
}
const TIPO_PUESTO = ['Puesto con puente', 'Puesto remoto', 'Puesto de carga', 'Puesto de mantenimiento', 'Recinto'];
/** «con cualquier avión», «con un avión tamaño D», «con un avión del grupo C5 o C6». */
function fraseCondicion(k) {
    if (RED.rAny[k])
        return 'con cualquier avión';
    const letras = [];
    for (let c = 0; c < 5; c++)
        if (RED.rCatCond[k] & (1 << c))
            letras.push(CATS[c]);
    const grupos = [];
    for (let i = 0; i < GRUPOS.length; i++)
        if (RED.rGrpCond[k] & (1 << i))
            grupos.push(GRUPOS[i]);
    const partes = [];
    if (letras.length)
        partes.push('un avión tamaño ' + letras.join(' o '));
    if (grupos.length)
        partes.push('un avión del grupo ' + grupos.join(' o '));
    return partes.length ? 'con ' + partes.join(', o ') : 'con cualquier avión';
}
/** Qué le pasa a la posición afectada, dicho de frente. */
function fraseEfecto(efecto, maxCat, k) {
    switch (efecto) {
        case 1 /* Efecto.Cerrada */: return 'no se puede usar';
        case 5 /* Efecto.CerradaCondicional */: return 'puede quedar sin uso, depende del modelo exacto';
        case 3 /* Efecto.SinModelos */: return 'no admite ciertos modelos';
        case 4 /* Efecto.Movimiento */: return 'no se puede sacar o meter el avión';
        default:
            return maxCat < 4 ? 'solo admite hasta tamaño ' + CATS[maxCat]
                : 'queda con una condición: ' + RED.rEfeTxt[k];
    }
}
const esCierre = (e) => e === 1 /* Efecto.Cerrada */ || e === 5 /* Efecto.CerradaCondicional */;
function pintarHoja() {
    const hoja = $('hoja');
    if (!EST.seleccion.size) {
        hoja.hidden = true;
        return;
    }
    hoja.hidden = false;
    const elegidas = [...EST.seleccion].sort((a, b) => RED.rank[a] - RED.rank[b]);
    txt('hojaTitulo', (elegidas.length === 1 ? 'Posición ' : 'Posiciones ') + elegidas.map((p) => RED.ids[p]).join(', '));
    /* ficha de la posición, cuando es una sola */
    const ficha = $('hojaFicha');
    if (elegidas.length === 1) {
        const p = elegidas[0];
        const rango = RED.min[p] === RED.max[p] ? 'solo aviones tamaño ' + CATS[RED.max[p]]
            : 'aviones de tamaño ' + CATS[RED.min[p]] + ' a ' + CATS[RED.max[p]];
        const partes = [TIPO_PUESTO[RED.tipo[p]], 'admite ' + rango];
        if (RED.puerta[p] && RED.tipo[p] === 0)
            partes.push('puerta ' + RED.puerta[p]);
        if (hayAvion()) {
            const nom = EST.modelo ? 'el ' + EST.modelo : 'un avión tamaño ' + CATS[EST.cat];
            partes.push(CABEN.has(p) ? '✓ ' + nom + ' cabe aquí' : '✕ ' + nom + ' no cabe aquí');
        }
        ficha.textContent = partes.join(' · ');
        ficha.hidden = false;
    }
    else {
        ficha.hidden = true;
    }
    let cerradas = 0, limitadas = 0;
    for (const [, a] of AFECTADAS)
        esCierre(a.efecto) ? cerradas++ : limitadas++;
    const cual = elegidas.length === 1 ? 'la ' + RED.ids[elegidas[0]] : 'estas ' + elegidas.length;
    const conAvion = hayAvion() ? ' con ' + (EST.modelo ? 'el ' + EST.modelo : 'un avión tamaño ' + CATS[EST.cat]) : '';
    txt('hojaResumen', cerradas || limitadas
        ? 'Si ocupas ' + cual + conAvion + ': ' +
            (cerradas ? cerradas + (cerradas === 1 ? ' posición no se puede usar' : ' posiciones no se pueden usar') : '') +
            (cerradas && limitadas ? ' y ' : '') +
            (limitadas ? limitadas + (limitadas === 1 ? ' queda limitada' : ' quedan limitadas') : '')
        : 'Ocupar ' + cual + conAvion + ' no afecta a ninguna otra posición.');
    const lista = $('hojaLista');
    lista.replaceChildren();
    const filas = [...AFECTADAS.entries()].sort((a, b) => (a[1].efecto === 1 /* Efecto.Cerrada */ ? 0 : 1) - (b[1].efecto === 1 /* Efecto.Cerrada */ ? 0 : 1) ||
        RED.rank[a[0]] - RED.rank[b[0]]);
    for (const [psn, a] of filas)
        lista.append(fila(a.origen, psn, a.efecto, a.maxCat, a.regla, false));
    /* la pregunta al revés */
    const inv = $('hojaInverso');
    inv.replaceChildren();
    if (elegidas.length === 1) {
        const yo = RED.ids[elegidas[0]];
        const quien = quienAfectaA(elegidas[0]);
        txt('hojaInversoTitulo', quien.length
            ? 'Y al revés: la ' + yo + ' se ve afectada si ocupan ' + quien.length +
                (quien.length === 1 ? ' posición' : ' posiciones')
            : 'Al revés: ninguna otra posición afecta a la ' + yo);
        for (const q of quien)
            inv.append(fila(q.origen, elegidas[0], q.efecto, q.maxCat, q.regla, true));
    }
    else
        txt('hojaInversoTitulo', '');
}
/**
 * Una fila de la lista.  `desde` es la posición que causa la restricción y `hacia` la
 * que la sufre; la frase se arma mirando desde donde está parado el usuario.
 */
function fila(desde, hacia, efecto, maxCat, regla, inverso) {
    const b = document.createElement('button');
    b.className = 'fila ' + (esCierre(efecto) ? 'cerrada' : 'limitada');
    const otra = inverso ? desde : hacia; /* la que se muestra en negrilla */
    const efe = RED.rEfeTxt[regla];
    let dice, porque;
    if (efe.toUpperCase().startsWith('MOVE:')) {
        dice = 'restricción de movimiento';
        porque = efe.slice(5).trim();
    }
    else if (inverso) {
        /* parado en la posición afectada: qué le hace la otra */
        dice = esCierre(efecto) ? 'deja sin uso la ' + RED.ids[hacia]
            : efecto === 2 /* Efecto.Limitada */ && maxCat < 4 ? 'limita la ' + RED.ids[hacia] + ' a tamaño ' + CATS[maxCat]
                : 'afecta la ' + RED.ids[hacia];
        porque = 'cuando la ' + RED.ids[desde] + ' se ocupa ' + fraseCondicion(regla);
    }
    else {
        /* parado en la que se va a ocupar: qué le hace a la otra */
        dice = fraseEfecto(efecto, maxCat, regla);
        porque = 'mientras la ' + RED.ids[desde] + ' esté ocupada ' + fraseCondicion(regla);
    }
    b.innerHTML = `<b>${esc(RED.ids[otra])}</b><span>${esc(dice)}</span><small>${esc(porque)}</small>`;
    b.onclick = () => { irA(PX[otra], PY[otra], Math.max(CAM.k, 1), 420); };
    return b;
}
/* ---------- avión elegido ---------- */
function listaModelos() {
    return [...RED.catDeModelo.keys()].sort((a, b) => (RED.catDeModelo.get(a) - RED.catDeModelo.get(b)) || a.localeCompare(b));
}
function pintarAvion() {
    const cont = $('avionLista');
    cont.replaceChildren();
    const filtro = $('avionBuscar').value.trim().toUpperCase();
    for (const m of listaModelos()) {
        if (filtro && !m.includes(filtro))
            continue;
        const b = document.createElement('button');
        b.className = 'avionItem' + (EST.modelo === m ? ' on' : '');
        const c = RED.catDeModelo.get(m);
        b.innerHTML = `<b>${esc(m)}</b><small>cat. ${CATS[c]} · ${FLOTA.enverg[m] || FLOTA.acft[m]?.b || '?'} m</small>`;
        b.onclick = () => { elegirAvion(m, -1); };
        cont.append(b);
    }
    for (const b of Array.from(document.querySelectorAll('#catChips button')))
        b.classList.toggle('on', !EST.modelo && EST.cat === CATS.indexOf(b.dataset.cat));
    const n = CABEN.size;
    txt('avionResumen', hayAvion()
        ? (EST.modelo ? 'El ' + EST.modelo : 'Categoría ' + CATS[EST.cat]) + ' cabe en ' + n + ' de ' + RED.n + ' posiciones'
        : 'Elige un avión para ver dónde cabe');
    $('btnAvion').classList.toggle('on', hayAvion());
}
function elegirAvion(modelo, cat) {
    EST.modelo = modelo;
    EST.cat = cat;
    recalcular();
    pintarAvion();
    pintarHoja();
    marcarSucio();
}
/* ---------- interfaz ---------- */
function abrir(id, si) {
    $(id).hidden = !si;
    const b = { menu: 'btnMenu', avion: 'btnAvion' }[id];
    if (b)
        $(b).classList.toggle('on', si && id !== 'avion' ? true : si && hayAvion() ? true : si);
    document.body.classList.toggle('conPanel', !oculto('avion'));
}
function conectarInterfaz() {
    $('btnMenu').onclick = () => { abrir('menu', oculto('menu')); abrir('avion', false); };
    $('menu').onclick = (e) => { if (e.target === $('menu'))
        abrir('menu', false); };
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
        if (window.__fondoCam)
            window.__fondoCam();
        marcarSucio();
    };
    for (const c of Array.from(document.querySelectorAll('[data-capa]'))) {
        c.onchange = () => {
            EST.capas[c.dataset.capa] = c.checked;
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
        if (bajando)
            return;
        const chk = document.querySelector('[data-capa=fondo]');
        if (!chk.checked) {
            chk.checked = true;
            EST.capas.fondo = true;
            encenderSatelite(true);
            marcarSucio();
        }
        bajando = true;
        await precargarTeselas((hechas, total) => txt('satEstado', 'Bajando ' + hechas + ' de ' + total + ' imágenes…'), () => false);
        bajando = false;
        txt('satEstado', 'Foto satelital completa: moverse por el mapa ya no pide nada.');
    };
    for (const b of Array.from(document.querySelectorAll('#segTamano button')))
        b.onclick = () => {
            EST.tamano = b.dataset.tam;
            document.querySelectorAll('#segTamano button').forEach((x) => x.classList.toggle('on', x === b));
            marcarSucio();
        };
    const atenuar = $('chkAtenuar');
    atenuar.onchange = () => { EST.atenuarNoCaben = atenuar.checked; marcarSucio(); };
    const multiple = $('chkMultiple');
    multiple.checked = EST.multiple;
    multiple.onchange = () => {
        EST.multiple = multiple.checked;
        /* al volver a una sola, se deja la última elegida */
        if (!EST.multiple && EST.seleccion.size > 1) {
            const ultima = [...EST.seleccion].pop();
            EST.seleccion.clear();
            EST.seleccion.add(ultima);
            tras();
        }
    };
    for (const b of Array.from(document.querySelectorAll('#catChips button')))
        b.onclick = () => {
            const c = CATS.indexOf(b.dataset.cat);
            elegirAvion(null, !EST.modelo && EST.cat === c ? -1 : c);
        };
    $('avionNinguno').onclick = () => elegirAvion(null, -1);
    $('avionBuscar').oninput = pintarAvion;
    const buscar = $('buscar');
    const ir = () => {
        const q = buscar.value.trim().toUpperCase();
        const p = RED.indice.get(q);
        if (p === undefined)
            return;
        EST.seleccion.clear();
        EST.seleccion.add(p);
        tras();
        irA(PX[p], PY[p], Math.max(CAM.k, 1.2), 450);
        buscar.blur();
    };
    buscar.oninput = ir;
    buscar.onkeydown = (e) => { if (e.key === 'Enter')
        ir(); };
    pintarAvion();
}
