"use strict";
/* Interfaz · el estado de lo que se está mirando. */
const EST = {
    /** Posiciones elegidas, por índice. */
    seleccion: new Set(),
    /** Avión elegido, si lo hay. */
    modelo: null,
    /** Categoría elegida, si no hay modelo. */
    cat: -1,
    vista: 'real',
    tamano: 'cat',
    capas: { plataformas: true, pistas: true, calles: true, edificios: true, rotulos: true, fondo: false },
    /** Atenuar las posiciones donde el avión elegido no cabe. */
    atenuarNoCaben: true,
    /** De a una por defecto; con esto encendido se pueden elegir varias a la vez. */
    multiple: false,
    moviendo: false,
};
/** Resultado del motor para la selección actual, recalculado solo cuando cambia. */
const AFECTADAS = new Map();
/** Posiciones donde cabe el avión elegido. */
const CABEN = new Set();
let afectadasFirma = '';
/** La categoría con la que se evalúa una posición ahora mismo. */
function catDeTrabajo(p) {
    if (EST.modelo) {
        const c = RED.catDeModelo.get(EST.modelo);
        if (c !== undefined)
            return c;
    }
    if (EST.cat >= 0)
        return EST.cat;
    return catAsumida(p);
}
/** ¿Hay un avión elegido (modelo o categoría)? */
const hayAvion = () => !!EST.modelo || EST.cat >= 0;
function recalcular() {
    const firma = [...EST.seleccion].join(',') + '|' + (EST.modelo || '') + '|' + EST.cat;
    if (firma === afectadasFirma)
        return;
    afectadasFirma = firma;
    CABEN.clear();
    if (hayAvion()) {
        const c = EST.modelo ? RED.catDeModelo.get(EST.modelo) ?? -1 : EST.cat;
        for (const p of dondeCabe(c))
            CABEN.add(p);
    }
    if (typeof marcarE15 === 'function')
        marcarE15();
    AFECTADAS.clear();
    const salida = [];
    for (const p of EST.seleccion) {
        const cat = hayAvion() && cabe(p, catDeTrabajo(p)) ? catDeTrabajo(p) : catAsumida(p);
        if (hayAvion() && !cabe(p, cat))
            continue; /* ese avión no entra ahí: no cierra nada */
        const n = afectadasDe(p, cat, EST.modelo, salida);
        for (let i = 0; i < n; i++) {
            const a = salida[i];
            if (EST.seleccion.has(a.psn))
                continue;
            const ya = AFECTADAS.get(a.psn);
            if (!ya || (ya.efecto !== 1 /* Efecto.Cerrada */ && a.efecto === 1 /* Efecto.Cerrada */))
                AFECTADAS.set(a.psn, { ...a });
        }
    }
}
