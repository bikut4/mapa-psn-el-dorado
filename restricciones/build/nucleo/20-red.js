"use strict";
/* Núcleo · la red de posiciones y reglas, compilada a tablas numéricas.

   La versión anterior recorría las 150 reglas comparando textos en cada repintado.
   Aquí las reglas se compilan una vez a arreglos de enteros con un índice por posición
   de origen, así que preguntar «qué cierra la 38» es recorrer tres o cuatro enteros.
   Eso es lo que permite simular meses de operación sin que se note. */
/** Los 15 grupos físicos de aeronave que nombran las reglas (B, C1…C6, D1, D2, E1…E4, F1, F2). */
let GRUPOS = [];
const bitGrupo = (g) => {
    const i = GRUPOS.indexOf(g);
    return i < 0 ? 0 : 1 << i;
};
const bitCat = (c) => {
    const i = catIdx(c);
    return i < 0 ? 0 : 1 << i;
};
let RED;
function compilarRed(d) {
    GRUPOS = Object.keys(d.models);
    const ids = Object.keys(d.positions);
    const n = ids.length;
    const indice = new Map();
    ids.forEach((id, i) => indice.set(id, i));
    const min = new Uint8Array(n);
    const max = new Uint8Array(n);
    const tipo = new Uint8Array(n);
    const esContacto = new Uint8Array(n);
    const esRemota = new Uint8Array(n);
    const esCarga = new Uint8Array(n);
    const puerta = new Array(n).fill(null);
    for (let i = 0; i < n; i++) {
        const p = d.positions[ids[i]];
        const id = ids[i];
        min[i] = Math.max(0, catIdx(p.min));
        max[i] = Math.max(0, catIdx(p.max));
        const g = p.gate || '';
        tipo[i] = g === 'Remote' ? 1 : g === 'Cargo' ? 2 : g === 'Manto' ? 3 : g === 'Recinto' ? 4 : 0;
        if (tipo[i] === 0)
            puerta[i] = g || id;
        const enT2 = /^F\d+$/.test(id), enCarga = /^E/.test(id);
        esCarga[i] = enCarga ? 1 : 0;
        esContacto[i] = enT2 ? 1 : enCarga ? 0 : tipo[i] === 0 ? 1 : 0;
        esRemota[i] = enT2 ? 0 : enCarga ? 1 : tipo[i] === 1 ? 1 : 0;
    }
    const porNombre = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => ids[a].localeCompare(ids[b], undefined, { numeric: true }));
    const rank = new Int32Array(n);
    porNombre.forEach((p, r) => { rank[p] = r; });
    /* modelos */
    const grupoDeModelo = new Map();
    const catDeModelo = new Map();
    for (const g of GRUPOS) {
        const bit = bitGrupo(g);
        const c = catIdx(g[0]);
        for (const m of d.models[g]) {
            grupoDeModelo.set(m, (grupoDeModelo.get(m) || 0) | bit);
            if (!catDeModelo.has(m) && c >= 0)
                catDeModelo.set(m, c);
        }
    }
    /* reglas */
    const rs = d.rules.filter((r) => indice.has(r.source) && indice.has(r.target));
    const m = rs.length;
    const red = {
        ids, indice, n, min, max, tipo, puerta, esContacto, esRemota, esCarga, rank,
        m,
        rOrigen: new Uint16Array(m),
        rDestino: new Uint16Array(m),
        rCatCond: new Uint8Array(m),
        rGrpCond: new Uint16Array(m),
        rGrpCatCond: new Uint8Array(m),
        rAny: new Uint8Array(m),
        rEfecto: new Uint8Array(m),
        rMaxCat: new Uint8Array(m),
        rNoGrp: new Uint16Array(m),
        rNoModelos: new Array(m).fill(null),
        rCondTxt: new Array(m).fill(''),
        rEfeTxt: new Array(m).fill(''),
        rDesdeOff: new Int32Array(n + 1),
        rDesde: new Int32Array(m),
        rHaciaOff: new Int32Array(n + 1),
        rHacia: new Int32Array(m),
        grupoDeModelo, catDeModelo,
    };
    for (let k = 0; k < m; k++) {
        const r = rs[k];
        red.rOrigen[k] = indice.get(r.source);
        red.rDestino[k] = indice.get(r.target);
        red.rCondTxt[k] = r.condition;
        red.rEfeTxt[k] = r.effect;
        /* --- condición --- */
        const u = r.condition.toUpperCase().replace(/\s+/g, '');
        if (u === 'ANY') {
            red.rAny[k] = 1;
        }
        else if (!u.startsWith('MAX') && !u.startsWith('NO')) {
            for (const t of u.replace(/REMOTO/g, '').split(',')) {
                if (!t)
                    continue;
                if (/^[BCDEF]$/.test(t))
                    red.rCatCond[k] |= bitCat(t);
                else {
                    red.rGrpCond[k] |= bitGrupo(t);
                    red.rGrpCatCond[k] |= bitCat(t[0]);
                }
            }
        }
        /* una condición que empieza por MAX o NO nunca activa: así era en la versión anterior */
        /* --- efecto --- */
        const e = r.effect.trim();
        const E = e.toUpperCase();
        if (E.startsWith('MOVE:')) {
            red.rEfecto[k] = 4 /* Efecto.Movimiento */;
        }
        else if (E === 'X') {
            red.rEfecto[k] = 1 /* Efecto.Cerrada */;
        }
        else {
            const mx = E.match(/^MAX\s*([B-F])/);
            if (mx) {
                red.rEfecto[k] = 2 /* Efecto.Limitada */;
                red.rMaxCat[k] = catIdx(mx[1]);
            }
            else {
                const no = E.match(/^NO\s*(.+)$/);
                if (no) {
                    red.rEfecto[k] = 3 /* Efecto.SinModelos */;
                    const lista = no[1].replace(/\s+/g, '').split(',').filter(Boolean);
                    const modelos = [];
                    for (const t of lista) {
                        const b = bitGrupo(t);
                        if (b)
                            red.rNoGrp[k] |= b;
                        else
                            modelos.push(t);
                    }
                    red.rNoModelos[k] = modelos.length ? modelos : null;
                }
                else {
                    /* texto libre: se puede usar, pero con una condición escrita a mano */
                    red.rEfecto[k] = 2 /* Efecto.Limitada */;
                    red.rMaxCat[k] = 4;
                }
            }
        }
    }
    /* índice por origen y su inverso por destino (CSR) */
    const csr = (de, off, lista) => {
        const cuenta = new Int32Array(n);
        for (let k = 0; k < m; k++)
            cuenta[de[k]]++;
        let acc = 0;
        for (let i = 0; i < n; i++) {
            off[i] = acc;
            acc += cuenta[i];
        }
        off[n] = acc;
        const cursor = off.slice(0, n);
        for (let k = 0; k < m; k++)
            lista[cursor[de[k]]++] = k;
    };
    csr(red.rOrigen, red.rDesdeOff, red.rDesde);
    csr(red.rDestino, red.rHaciaOff, red.rHacia);
    RED = red;
    return red;
}
/* ===================== consultas ===================== */
/** ¿Cabe un avión de esa categoría en esa posición? */
const cabe = (psn, cat) => cat >= 0 && psn >= 0 && cat >= RED.min[psn] && cat <= RED.max[psn];
/** La mayor categoría que admite la posición: lo que se asume cuando no hay avión elegido. */
const catAsumida = (psn) => RED.max[psn];
/**
 * Qué le hace a sus vecinas una posición ocupada.
 * `mgMask` = grupos del modelo exacto, o 0 si solo se conoce la categoría.
 * Devuelve el número de afectaciones escritas en `salida`.
 */
function afectadasDe(psn, cat, modelo, salida) {
    let cuantas = 0;
    if (psn < 0)
        return 0;
    /* un modelo que el mapa no conoce no tiene grupos: se trata como si solo se supiera
       la categoría, igual que hacía la versión anterior */
    const mgMask = modelo ? RED.grupoDeModelo.get(modelo) || 0 : 0;
    const bc = cat >= 0 ? 1 << cat : 0;
    const ini = RED.rDesdeOff[psn], fin = RED.rDesdeOff[psn + 1];
    for (let j = ini; j < fin; j++) {
        const k = RED.rDesde[j];
        /* ¿se activa? */
        let activa = RED.rAny[k] === 1;
        let quiza = false;
        if (!activa) {
            if (RED.rCatCond[k] & bc)
                activa = true;
            if (mgMask) {
                if (RED.rGrpCond[k] & mgMask)
                    activa = true;
            }
            else if (RED.rGrpCatCond[k] & bc) {
                activa = true;
                quiza = true;
            }
        }
        if (!activa)
            continue;
        /* ¿qué efecto? */
        let efecto = RED.rEfecto[k];
        if (efecto === 1 /* Efecto.Cerrada */ && quiza)
            efecto = 5 /* Efecto.CerradaCondicional */;
        if (efecto === 3 /* Efecto.SinModelos */ && modelo) {
            const lista = RED.rNoModelos[k];
            const prohibido = (RED.rNoGrp[k] & mgMask) !== 0 || (lista !== null && lista.indexOf(modelo) >= 0);
            if (!prohibido)
                continue; /* ese avión sí puede: la regla no aplica */
            efecto = 1 /* Efecto.Cerrada */;
        }
        const destino = RED.rDestino[k];
        /* si dos reglas tocan la misma vecina, manda la más severa */
        let ya = -1;
        for (let q = 0; q < cuantas; q++)
            if (salida[q].psn === destino) {
                ya = q;
                break;
            }
        if (ya >= 0) {
            const a = salida[ya];
            if (a.efecto !== 1 /* Efecto.Cerrada */ && efecto === 1 /* Efecto.Cerrada */) {
                a.efecto = efecto;
                a.maxCat = RED.rMaxCat[k];
                a.origen = psn;
                a.regla = k;
            }
            continue;
        }
        if (!salida[cuantas])
            salida[cuantas] = { psn: 0, efecto: 0, maxCat: 0, origen: 0, regla: 0 };
        const a = salida[cuantas];
        a.psn = destino;
        a.efecto = efecto;
        a.maxCat = RED.rMaxCat[k];
        a.origen = psn;
        a.regla = k;
        cuantas++;
    }
    return cuantas;
}
/**
 * Versión rápida para la simulación: marca en un conjunto de bits las posiciones que
 * quedan CERRADAS, sin construir objetos ni explicaciones.  `delta` suma o resta,
 * para poder ocupar y liberar sin recalcular todo.
 */
function cerradasDe(psn, cat, cuenta, delta) {
    if (psn < 0)
        return;
    const bc = cat >= 0 ? 1 << cat : 0;
    const ini = RED.rDesdeOff[psn], fin = RED.rDesdeOff[psn + 1];
    for (let j = ini; j < fin; j++) {
        const k = RED.rDesde[j];
        if (RED.rEfecto[k] !== 1 /* Efecto.Cerrada */)
            continue;
        let activa = RED.rAny[k] === 1;
        if (!activa) {
            if (RED.rCatCond[k] & bc)
                activa = true;
            else if (RED.rGrpCatCond[k] & bc)
                activa = true;
        }
        if (activa)
            cuenta[RED.rDestino[k]] += delta;
    }
}
/**
 * La pregunta al revés: qué posiciones, al ocuparse, cierran o limitan a ésta.
 * Es lo que uno quiere saber parado en la posición: «¿quién me deja sin puesto?».
 */
function quienAfectaA(psn) {
    const salida = [];
    if (psn < 0)
        return salida;
    const ini = RED.rHaciaOff[psn], fin = RED.rHaciaOff[psn + 1];
    for (let j = ini; j < fin; j++) {
        const k = RED.rHacia[j];
        salida.push({
            origen: RED.rOrigen[k], regla: k,
            efecto: RED.rEfecto[k], maxCat: RED.rMaxCat[k],
        });
    }
    salida.sort((a, b) => (a.efecto === 1 /* Efecto.Cerrada */ ? 0 : 1) - (b.efecto === 1 /* Efecto.Cerrada */ ? 0 : 1) ||
        RED.rank[a.origen] - RED.rank[b.origen]);
    return salida;
}
/** En cuántas posiciones cabe un avión de esa categoría. */
function dondeCabe(cat) {
    const out = [];
    for (let p = 0; p < RED.n; p++)
        if (cabe(p, cat))
            out.push(p);
    return out;
}
