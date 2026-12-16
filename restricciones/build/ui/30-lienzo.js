"use strict";
/* Interfaz · el mapa, dibujado en un lienzo.

   Un solo elemento en la página en vez de casi 7.000.  Dibujar es recorrer arreglos y
   llamar al lienzo; no hay nada que el navegador tenga que medir, ordenar ni comparar.
   Lo que no se ve no se dibuja, y mientras se arrastra se sueltan los rótulos. */
let lienzo;
let ctx;
let GEO;
let ESQ;
/** Coordenadas de cada posición en la vista actual. */
let PX = new Float32Array(0);
let PY = new Float32Array(0);
let PROT = new Float32Array(0);
/** Tamaño del mundo en la vista actual. */
let MUNDO = { w: 3660, h: 1680 };
/** Unidades de mundo por metro. */
let UPM = 2;
const COLOR = {
    fondo: '#eef2f6',
    plataforma: '#b6c2d1', plataformaRem: '#c4b5fd', plataformaCarga: '#c8b79a',
    pista: '#475569', pistaEje: '#f8fafc',
    calle: '#94a3b8', calleEje: '#facc15',
    edificio: '#cbd5e1', edificioBorde: '#94a3b8',
    avion: '#2563eb', avionRemoto: '#7c3aed', avionCerrado: '#dc2626',
    avionElegido: '#16a34a', avionLimitado: '#f59e0b', cabe: '#16a34a',
    borde: '#0b1220',
    texto: '#0f172a', textoHalo: '#ffffff',
    zona: '#f8fafc', zonaBorde: '#e2e8f0',
};
function iniciarLienzo(c, geo, esq) {
    lienzo = c;
    ctx = c.getContext('2d', { alpha: true });
    GEO = geo;
    ESQ = esq;
    aplicarVista();
    ajustarTamano();
}
/* La E15 es un solo puesto con cinco variantes según el avión (E15, E15A…E15D).  En el
   mapa se dibuja UNA, como en la versión original; cuál, depende del avión elegido. */
const E15 = ['E15', 'E15A', 'E15B', 'E15C', 'E15D'];
let E15IDX = [];
let OCULTA = new Uint8Array(0);
function unificarE15() {
    E15IDX = E15.map((id) => RED.indice.get(id) ?? -1).filter((p) => p >= 0);
    if (E15IDX.length < 2)
        return;
    const base = E15IDX[0];
    for (const p of E15IDX) {
        PX[p] = PX[base];
        PY[p] = PY[base];
        PROT[p] = PROT[base];
    }
    marcarE15();
}
/** Deja visible la variante que admite el avión elegido, y esconde las demás. */
function marcarE15() {
    if (OCULTA.length !== RED.n)
        OCULTA = new Uint8Array(RED.n);
    if (E15IDX.length < 2)
        return;
    let elegida = E15IDX[0];
    if (typeof hayAvion === 'function' && hayAvion()) {
        const c = EST.modelo ? RED.catDeModelo.get(EST.modelo) ?? -1 : EST.cat;
        const cabeAqui = E15IDX.filter((p) => cabe(p, c));
        if (cabeAqui.length)
            elegida = cabeAqui[0];
    }
    const sel = E15IDX.find((p) => EST.seleccion.has(p));
    if (sel !== undefined)
        elegida = sel;
    for (const p of E15IDX)
        OCULTA[p] = p === elegida ? 0 : 1;
}
/** Pasa las coordenadas de la vista elegida a los arreglos de dibujo. */
function aplicarVista() {
    const n = RED.n;
    PX = new Float32Array(n);
    PY = new Float32Array(n);
    PROT = new Float32Array(n);
    const real = EST.vista === 'real';
    const fuente = real ? GEO.pos : ESQ.pos;
    for (let p = 0; p < n; p++) {
        const d = fuente[RED.ids[p]];
        if (!d)
            continue;
        PX[p] = d.x;
        PY[p] = d.y;
        PROT[p] = ((d.rot || 0) * Math.PI) / 180;
    }
    MUNDO = real ? { w: GEO.W, h: GEO.H } : { w: ESQ.W, h: ESQ.H };
    UPM = real ? GEO.S : 1.15;
    unificarE15();
    invalidarFija();
}
let dpr = 1;
/* Mientras se arrastra se dibuja a menos densidad y al soltar se devuelve la nitidez.
   En una pantalla del doble de densidad son cuatro veces menos píxeles por cuadro, y
   eso es lo que decide si el movimiento va a 60 o a 30 por segundo.  Nadie nota la
   diferencia con el mapa en movimiento. */
const densidadPlena = () => Math.min(2, window.devicePixelRatio || 1);
const densidadMovil = () => Math.min(1.25, densidadPlena());
function fijarDensidad(moviendoAhora) {
    const d = moviendoAhora ? densidadMovil() : densidadPlena();
    if (Math.abs(d - dpr) < 0.01)
        return;
    dpr = d;
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    lienzo.width = Math.round(w * dpr);
    lienzo.height = Math.round(h * dpr);
    marcarSucio();
}
function ajustarTamano() {
    dpr = densidadPlena();
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    if (lienzo.width !== Math.round(w * dpr) || lienzo.height !== Math.round(h * dpr)) {
        lienzo.width = Math.round(w * dpr);
        lienzo.height = Math.round(h * dpr);
    }
    CAM.vw = w;
    CAM.vh = h;
    invalidarFija();
    marcarSucio();
}
/* ---------- cámara ---------- */
const CAM = { cx: 0, cy: 0, k: 0.5, vw: 1, vh: 1, kMin: 0.05, kMax: 4 };
let sucio = true;
let cuadro = 0;
const marcarSucio = () => {
    sucio = true;
    if (!cuadro)
        cuadro = requestAnimationFrame(pintar);
};
const aPantalla = (wx, wy) => [
    (wx - CAM.cx) * CAM.k + CAM.vw / 2,
    (wy - CAM.cy) * CAM.k + CAM.vh / 2,
];
const aMundo = (sx, sy) => [
    CAM.cx + (sx - CAM.vw / 2) / CAM.k,
    CAM.cy + (sy - CAM.vh / 2) / CAM.k,
];
const visible = (v, x, y, r) => x + r >= v.x0 && x - r <= v.x1 && y + r >= v.y0 && y - r <= v.y1;
/* ---------- el cuadro ----------
   Se dibuja todo de una, en un solo lienzo.  Medido con el procesador frenado ocho
   veces, el mapa entero cuesta 2 a 4 ms: no vale la pena guardar capas aparte, y una
   lámina grande flotando le sale más cara al navegador que volver a trazar. */
const invalidarFija = () => { };
function pintar() {
    cuadro = 0;
    if (!sucio)
        return;
    sucio = false;
    const k = CAM.k;
    const v = {
        x0: CAM.cx - CAM.vw / 2 / k, y0: CAM.cy - CAM.vh / 2 / k,
        x1: CAM.cx + CAM.vw / 2 / k, y1: CAM.cy + CAM.vh / 2 / k,
    };
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (EST.vista === 'real' && EST.capas.fondo)
        ctx.clearRect(0, 0, CAM.vw, CAM.vh);
    else {
        ctx.fillStyle = COLOR.fondo;
        ctx.fillRect(0, 0, CAM.vw, CAM.vh);
    }
    ctx.setTransform(k * dpr, 0, 0, k * dpr, (CAM.vw / 2 - CAM.cx * k) * dpr, (CAM.vh / 2 - CAM.cy * k) * dpr);
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    if (EST.vista === 'real') {
        if (EST.capas.plataformas)
            dibujarPlataformas(v);
        if (EST.capas.edificios)
            dibujarEdificios(v);
        if (EST.capas.pistas)
            dibujarPistas(v);
        if (EST.capas.calles)
            dibujarCalles(v);
    }
    else {
        dibujarZonas(v);
    }
    dibujarEnlaces(v);
    dibujarAviones(v);
    /* mientras se arrastra no se escriben los rótulos: el texto es lo más caro de dibujar */
    if (EST.capas.rotulos && !EST.moviendo)
        dibujarRotulos(v);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function dibujarPlataformas(v) {
    const r = 38 * UPM;
    ctx.globalAlpha = EST.capas.fondo ? 0.3 : 0.9;
    for (let p = 0; p < RED.n; p++) {
        if (!visible(v, PX[p], PY[p], r))
            continue;
        ctx.beginPath();
        ctx.arc(PX[p], PY[p], r, 0, 6.2832);
        ctx.fillStyle = RED.esCarga[p] ? COLOR.plataformaCarga
            : RED.esRemota[p] ? COLOR.plataformaRem : COLOR.plataforma;
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}
function dibujarPistas(v) {
    ctx.globalAlpha = EST.capas.fondo ? 0.62 : 1;
    for (const [a, b] of [['14L', '32R'], ['14R', '32L']]) {
        const A = GEO.rw[a], B = GEO.rw[b];
        if (!A || !B)
            continue;
        ctx.beginPath();
        ctx.moveTo(A[0], A[1]);
        ctx.lineTo(B[0], B[1]);
        ctx.strokeStyle = COLOR.pista;
        ctx.lineWidth = 45 * UPM;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(A[0], A[1]);
        ctx.lineTo(B[0], B[1]);
        ctx.strokeStyle = COLOR.pistaEje;
        ctx.lineWidth = 3 / CAM.k * 1.2;
        ctx.setLineDash([60, 50]);
        ctx.stroke();
        ctx.setLineDash([]);
    }
    ctx.globalAlpha = 1;
}
function dibujarCalles(v) {
    ctx.globalAlpha = EST.capas.fondo ? 0.62 : 1;
    for (const t of GEO.taxi) {
        const pts = t.pts;
        if (!pts || pts.length < 2)
            continue;
        let dentro = false;
        for (const q of pts)
            if (q[0] >= v.x0 - 200 && q[0] <= v.x1 + 200 && q[1] >= v.y0 - 200 && q[1] <= v.y1 + 200) {
                dentro = true;
                break;
            }
        if (!dentro)
            continue;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++)
            ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.strokeStyle = COLOR.calle;
        ctx.lineWidth = (t.w || 23) * UPM;
        ctx.stroke();
        if (CAM.k > 0.25) {
            ctx.strokeStyle = COLOR.calleEje;
            ctx.lineWidth = 3 / CAM.k;
            ctx.setLineDash([22, 16]);
            ctx.stroke();
            ctx.setLineDash([]);
        }
    }
    ctx.globalAlpha = 1;
}
function dibujarEdificios(v) {
    ctx.fillStyle = COLOR.edificio;
    ctx.globalAlpha = EST.capas.fondo ? 0.55 : 0.9;
    for (const b of GEO.blds) {
        const pts = b.pts;
        if (!pts || pts.length < 3)
            continue;
        if (!visible(v, pts[0][0], pts[0][1], 600))
            continue;
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++)
            ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
        ctx.fill();
    }
    ctx.globalAlpha = 1;
}
function dibujarZonas(v) {
    ctx.lineWidth = 2 / CAM.k;
    for (const z of ESQ.zonas) {
        ctx.fillStyle = COLOR.zona;
        ctx.strokeStyle = COLOR.zonaBorde;
        ctx.beginPath();
        ctx.roundRect(z.x, z.y, z.w, z.h, 18);
        ctx.fill();
        ctx.stroke();
    }
    ctx.fillStyle = COLOR.edificio;
    for (const b of ESQ.edificios) {
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 10);
        ctx.fill();
    }
}
/** Líneas de la posición elegida a cada vecina que cierra o limita. */
function dibujarEnlaces(v) {
    if (!AFECTADAS.size)
        return;
    ctx.lineWidth = 5 / CAM.k;
    for (const [psn, a] of AFECTADAS) {
        const ox = PX[a.origen], oy = PY[a.origen], tx = PX[psn], ty = PY[psn];
        if (!visible(v, (ox + tx) / 2, (oy + ty) / 2, Math.abs(ox - tx) / 2 + Math.abs(oy - ty) / 2))
            continue;
        ctx.strokeStyle = a.efecto === 1 /* Efecto.Cerrada */ ? COLOR.avionCerrado : COLOR.avionLimitado;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(tx, ty);
        ctx.stroke();
    }
    ctx.globalAlpha = 1;
}
function colorDe(p) {
    if (EST.seleccion.has(p))
        return COLOR.avionElegido;
    const a = AFECTADAS.get(p);
    if (a)
        return a.efecto === 1 /* Efecto.Cerrada */ || a.efecto === 5 /* Efecto.CerradaCondicional */ ? COLOR.avionCerrado : COLOR.avionLimitado;
    return RED.esContacto[p] ? COLOR.avion : COLOR.avionRemoto;
}
function dibujarAviones(v) {
    const conAvion = hayAvion();
    const radioMax = 80 * UPM; /* ningún avión pasa de eso: sirve para descartar rápido */
    for (let p = 0; p < RED.n; p++) {
        if (OCULTA[p])
            continue;
        if (!visible(v, PX[p], PY[p], radioMax))
            continue;
        const modelo = modeloParaPosicion(p);
        const b = envergaduraDe(p, modelo);
        const s = silueta(modelo);
        const esc = (b / s.b) * UPM;
        const entra = !conAvion || CABEN.has(p);
        const color = colorDe(p);
        if (conAvion && !entra && EST.atenuarNoCaben && !EST.seleccion.has(p) && !AFECTADAS.has(p))
            ctx.globalAlpha = 0.16;
        /* envergadura en pantalla: decide si se pega una estampa o se traza de verdad */
        const pxEnv = b * UPM * CAM.k;
        const escalon = escalonDe(pxEnv);
        ctx.save();
        ctx.translate(PX[p], PY[p]);
        ctx.rotate(PROT[p]);
        if (escalon) {
            const e = estampaDe(modelo, color, escalon, dpr);
            const lado = (e.lado / escalon) * b * UPM; /* del escalón al tamaño real del mundo */
            ctx.drawImage(e.lienzo, -lado / 2, -lado / 2, lado, lado);
        }
        else {
            ctx.scale(esc, esc);
            ctx.fillStyle = color;
            ctx.fill(s.cuerpo);
            ctx.fill(s.piezas);
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha *= 0.4;
            ctx.fill(s.claro);
            ctx.globalAlpha /= 0.4;
        }
        ctx.restore();
        if (conAvion && entra && !EST.seleccion.has(p) && !AFECTADAS.has(p)) {
            ctx.beginPath();
            ctx.arc(PX[p], PY[p], 30 * UPM, 0, 6.2832);
            ctx.strokeStyle = COLOR.cabe;
            ctx.lineWidth = 3 / CAM.k;
            ctx.globalAlpha = 0.85;
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
    }
}
function dibujarRotulos(v) {
    const px = 17 / CAM.k;
    if (px > 120)
        return; /* tan lejos que no se leería */
    ctx.font = `800 ${px}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4.5 / CAM.k;
    ctx.strokeStyle = COLOR.textoHalo;
    ctx.fillStyle = COLOR.texto;
    for (let p = 0; p < RED.n; p++) {
        if (OCULTA[p])
            continue;
        const y = PY[p] + 30 * UPM;
        if (!visible(v, PX[p], y, 40 * UPM))
            continue;
        const t = E15IDX.includes(p) ? 'E15' : RED.ids[p];
        ctx.strokeText(t, PX[p], y);
        ctx.fillText(t, PX[p], y);
    }
}
/** Qué posición hay bajo un punto de la pantalla. */
function posicionEn(sx, sy) {
    const [wx, wy] = aMundo(sx, sy);
    let mejor = -1, mejorD = Infinity;
    for (let p = 0; p < RED.n; p++) {
        if (OCULTA[p])
            continue;
        const dx = wx - PX[p], dy = wy - PY[p];
        const d = dx * dx + dy * dy;
        const r = 26 * UPM;
        if (d < r * r && d < mejorD) {
            mejorD = d;
            mejor = p;
        }
    }
    return mejor;
}
