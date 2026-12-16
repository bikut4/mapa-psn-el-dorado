"use strict";
/* Interfaz · gestos: arrastrar, pellizcar, rueda y toque.

   Todo lo que el gesto hace es mover tres números de la cámara y pedir un repintado.
   El repintado ocurre una sola vez por cuadro, aunque el dedo mande 120 eventos. */
const punteros = new Map();
let abajo = null;
let pellizco = null;
let soltarTimer = 0;
function moviendo(on) {
    clearTimeout(soltarTimer);
    if (on) {
        if (!EST.moviendo) {
            EST.moviendo = true;
            fijarDensidad(true);
            marcarSucio();
        }
    }
    else {
        soltarTimer = window.setTimeout(() => {
            EST.moviendo = false;
            fijarDensidad(false);
            marcarSucio();
        }, 80);
    }
}
const limitarK = (k) => Math.max(CAM.kMin, Math.min(CAM.kMax, k));
function zoomEn(f, sx, sy) {
    const [wx, wy] = aMundo(sx, sy);
    CAM.k = limitarK(CAM.k * f);
    CAM.cx = wx - (sx - CAM.vw / 2) / CAM.k;
    CAM.cy = wy - (sy - CAM.vh / 2) / CAM.k;
    moviendo(true);
    marcarSucio();
    moviendo(false);
    if (window.__fondoCam)
        window.__fondoCam();
}
function encuadrar(x0, y0, x1, y1, margen = 60, ms = 420) {
    const w = x1 - x0 + 2 * margen, h = y1 - y0 + 2 * margen;
    const k = limitarK(Math.min(CAM.vw / w, CAM.vh / h));
    irA((x0 + x1) / 2, (y0 + y1) / 2, k, ms);
}
let animacion = 0;
function irA(cx, cy, k, ms = 420) {
    cancelAnimationFrame(animacion);
    if (!isFinite(cx) || !isFinite(cy) || !(k > 0))
        return;
    const s = { cx: CAM.cx, cy: CAM.cy, k: CAM.k }, t0 = performance.now();
    moviendo(true);
    const paso = (ahora) => {
        const u = Math.min(1, (ahora - t0) / ms);
        const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        CAM.cx = s.cx + (cx - s.cx) * e;
        CAM.cy = s.cy + (cy - s.cy) * e;
        CAM.k = s.k * Math.pow(k / s.k, e);
        marcarSucio();
        if (window.__fondoCam)
            window.__fondoCam();
        if (u < 1)
            animacion = requestAnimationFrame(paso);
        else
            moviendo(false);
    };
    animacion = requestAnimationFrame(paso);
}
function conectarGestos(el, alTocar) {
    el.addEventListener('pointerdown', (e) => {
        el.setPointerCapture(e.pointerId);
        punteros.set(e.pointerId, { x: e.clientX, y: e.clientY });
        cancelAnimationFrame(animacion);
        if (punteros.size === 1) {
            abajo = { x: e.clientX, y: e.clientY, psn: posicionEn(e.clientX, e.clientY), movido: false };
        }
        else if (punteros.size === 2) {
            if (abajo)
                abajo.movido = true;
            const [a, b] = [...punteros.values()];
            const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
            const [wx, wy] = aMundo(mx, my);
            pellizco = { d: Math.hypot(a.x - b.x, a.y - b.y), k: CAM.k, wx, wy };
        }
    });
    el.addEventListener('pointermove', (e) => {
        const pr = punteros.get(e.pointerId);
        if (!pr)
            return;
        const dx = e.clientX - pr.x, dy = e.clientY - pr.y;
        pr.x = e.clientX;
        pr.y = e.clientY;
        if (punteros.size === 1 && abajo) {
            if (!abajo.movido && Math.hypot(e.clientX - abajo.x, e.clientY - abajo.y) > 7)
                abajo.movido = true;
            if (!abajo.movido)
                return;
            CAM.cx -= dx / CAM.k;
            CAM.cy -= dy / CAM.k;
            moviendo(true);
            marcarSucio();
            if (window.__fondoCam)
                window.__fondoCam();
        }
        else if (punteros.size === 2 && pellizco) {
            const [a, b] = [...punteros.values()];
            const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
            CAM.k = limitarK((pellizco.k * Math.hypot(a.x - b.x, a.y - b.y)) / pellizco.d);
            CAM.cx = pellizco.wx - (mx - CAM.vw / 2) / CAM.k;
            CAM.cy = pellizco.wy - (my - CAM.vh / 2) / CAM.k;
            moviendo(true);
            marcarSucio();
            if (window.__fondoCam)
                window.__fondoCam();
        }
    });
    const fin = (e, cancelado) => {
        if (punteros.size === 1 && abajo && !abajo.movido && !cancelado && abajo.psn >= 0)
            alTocar(abajo.psn);
        punteros.delete(e.pointerId);
        if (punteros.size < 2)
            pellizco = null;
        if (!punteros.size) {
            abajo = null;
            moviendo(false);
        }
    };
    el.addEventListener('pointerup', (e) => fin(e, false));
    el.addEventListener('pointercancel', (e) => fin(e, true));
    el.addEventListener('wheel', (e) => {
        e.preventDefault();
        zoomEn(Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
    }, { passive: false });
}
