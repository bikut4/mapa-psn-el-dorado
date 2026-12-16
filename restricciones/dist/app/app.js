"use strict";
/* Núcleo · tipos y constantes.
   Sin DOM: este archivo también se compila dentro del hilo de cálculo. */
/** Las cinco categorías OACI que usa El Dorado, en orden de tamaño. */
const CATS = ['B', 'C', 'D', 'E', 'F'];
/** Índice numérico de la categoría: B=0 … F=4.  −1 si no es una categoría. */
const catIdx = (c) => c === 'B' ? 0 : c === 'C' ? 1 : c === 'D' ? 2 : c === 'E' ? 3 : c === 'F' ? 4 : -1;
/** Cuántas palabras de 32 bits hace falta para un conjunto de n posiciones. */
const palabras = (n) => (n + 31) >> 5;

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

"use strict";
/* Interfaz · las siluetas de aeronave, dibujadas una vez y reutilizadas.

   En la versión anterior cada avión era un grupo de elementos SVG dentro del documento:
   137 grupos con sus trazos, textos y círculos, casi 7.000 elementos que el navegador
   tenía que volver a medir y dibujar en cada movimiento.  Aquí cada tipo de avión se
   convierte UNA vez en un Path2D en metros, y dibujarlo es una operación del lienzo. */
let FLOTA;
const SILUETAS = new Map();
function cargarGeometriaFlota(f) { FLOTA = f; }
const avFus = (d) => {
    const L = d.l, hw = d.w || L * 0.052;
    return `M0 ${-L / 2}Q${hw} ${-L * 0.455} ${hw} ${-L * 0.3}L${hw} ${L * 0.16}Q${hw * 0.92} ${L * 0.38} ${hw * 0.22} ${L * 0.49}L${-hw * 0.22} ${L * 0.49}Q${-hw * 0.92} ${L * 0.38} ${-hw} ${L * 0.16}L${-hw} ${-L * 0.3}Q${-hw} ${-L * 0.455} 0 ${-L / 2}Z`;
};
const avAla = (d) => {
    const L = d.l, B = d.b, y0 = d.high ? -L * 0.1 : -L * 0.03;
    const s = (B / 2) * Math.tan(((d.sw || 27) * Math.PI) / 180), c0 = L * 0.23, c1 = L * 0.075;
    return `M0 ${y0}L${B / 2} ${y0 + s}L${B / 2} ${y0 + s + c1}L0 ${y0 + c0}L${-B / 2} ${y0 + s + c1}L${-B / 2} ${y0 + s}Z`;
};
const avEstab = (d) => {
    const L = d.l, B = d.b, tb = B * 0.36, ty = L * 0.39, ts = (tb / 2) * 0.55, tc0 = L * 0.095, tc1 = L * 0.04;
    return `M0 ${ty}L${tb / 2} ${ty + ts}L${tb / 2} ${ty + ts + tc1}L0 ${ty + tc0}L${-tb / 2} ${ty + ts + tc1}L${-tb / 2} ${ty + ts}Z`;
};
const avDeriva = (d) => {
    const L = d.l;
    return `M0 ${L * 0.3}L${L * 0.028} ${L * 0.47}L${-L * 0.028} ${L * 0.47}Z`;
};
function avWinglets(d) {
    const L = d.l, B = d.b, o = [];
    if (d.prop || d.nose)
        return o;
    const y0 = d.high ? -L * 0.1 : -L * 0.03;
    const s = (B / 2) * Math.tan(((d.sw || 27) * Math.PI) / 180), c1 = L * 0.075, t = L * 0.018;
    for (const sg of [1, -1]) {
        const x = (sg * B) / 2, y = y0 + s;
        o.push(`M${x} ${y}L${x - sg * t * 1.2} ${y - L * 0.035}L${x - sg * t * 1.2} ${y + c1 * 0.8}L${x} ${y + c1}Z`);
    }
    return o;
}
function avMotores(d) {
    const L = d.l, B = d.b, o = [];
    if (d.rear) {
        const ex = (d.w || L * 0.052) * 2.2, ey = L * 0.17, el = L * 0.15, ew = L * 0.05;
        o.push([ex, ey, ew, el], [-ex, ey, ew, el]);
    }
    else if (!d.nose) {
        const sw = ((d.sw || 27) * Math.PI) / 180, y0 = d.high ? -L * 0.1 : -L * 0.03;
        for (const k of d.epos || [0.33]) {
            const x = (k * B) / 2, yle = y0 + x * Math.tan(sw);
            const el = d.turbo ? L * 0.2 : L * 0.15, ew = d.turbo ? L * 0.055 : L * 0.065;
            o.push([x, yle - el * 0.45, ew, el], [-x, yle - el * 0.45, ew, el]);
        }
    }
    if (d.rear3)
        o.push([0, L * 0.3, L * 0.06, L * 0.14]);
    return o;
}
function avHelices(d) {
    const L = d.l, B = d.b, o = [];
    if (!d.prop)
        return o;
    if (d.nose) {
        o.push([0, -L * 0.44, B * 0.17, L * 0.04]);
        return o;
    }
    const sw = ((d.sw || 3) * Math.PI) / 180, y0 = d.high ? -L * 0.1 : -L * 0.03;
    for (const k of d.epos || [0.33]) {
        const x = (k * B) / 2, yle = y0 + x * Math.tan(sw);
        o.push([x, yle - L * 0.205, B * 0.145, L * 0.032], [-x, yle - L * 0.205, B * 0.145, L * 0.032]);
    }
    return o;
}
const rectRedondo = (p, x, y, w, h, r) => {
    p.roundRect(x - w / 2, y, w, h, Math.min(r, w / 2, h / 2));
};
/** La silueta de un tipo de avión; si no se conoce, la del tipo más parecido por tamaño. */
function silueta(modelo) {
    const hecha = SILUETAS.get(modelo);
    if (hecha)
        return hecha;
    const d = FLOTA.acft[modelo] || FLOTA.acft['320'];
    const cuerpo = new Path2D();
    cuerpo.addPath(new Path2D(avAla(d)));
    for (const w of avWinglets(d))
        cuerpo.addPath(new Path2D(w));
    cuerpo.addPath(new Path2D(avEstab(d)));
    cuerpo.addPath(new Path2D(avFus(d)));
    cuerpo.addPath(new Path2D(avDeriva(d)));
    const piezas = new Path2D();
    for (const [x, y, w, h] of avMotores(d))
        rectRedondo(piezas, x, y, w, h, w / 2);
    for (const [x, y, w, h] of avHelices(d))
        rectRedondo(piezas, x, y, w, h, h / 2);
    const claro = new Path2D();
    const L = d.l, hw = d.w || L * 0.052;
    claro.addPath(new Path2D(`M0 ${-L * 0.47}Q${hw * 0.8} ${-L * 0.44} ${hw * 0.62} ${-L * 0.37}L${-hw * 0.62} ${-L * 0.37}Q${-hw * 0.8} ${-L * 0.44} 0 ${-L * 0.47}Z`));
    if (!d.nose)
        rectRedondo(claro, 0, -L * 0.33, hw * 0.68, L * 0.52, hw * 0.34);
    const s = { cuerpo, piezas, claro, b: d.b, l: d.l };
    SILUETAS.set(modelo, s);
    return s;
}
/** Qué modelo dibujar en una posición, según lo que se sepa. */
function modeloParaPosicion(p) {
    if (EST.modelo && FLOTA.acft[EST.modelo] && cabe(p, RED.catDeModelo.get(EST.modelo) ?? -1))
        return EST.modelo;
    const cat = EST.cat >= 0 && cabe(p, EST.cat) ? EST.cat : catAsumida(p);
    return MODELO_POR_CAT[cat] || '320';
}
const MODELO_POR_CAT = ['AT7', '320', '752', '788', '744'];
/** Envergadura con la que se dibuja: estandarizada por categoría, o la real del tipo. */
function envergaduraDe(p, modelo) {
    if (EST.tamano === 'real')
        return FLOTA.enverg[modelo] || FLOTA.acft[modelo]?.b || 35;
    const cat = EST.modelo && cabe(p, RED.catDeModelo.get(EST.modelo) ?? -1)
        ? RED.catDeModelo.get(EST.modelo)
        : EST.cat >= 0 && cabe(p, EST.cat) ? EST.cat : catAsumida(p);
    return FLOTA.env_std[CATS[cat]] || 35;
}
const ESTAMPAS = new Map();
/** Tamaños a los que se guarda la estampa; se pega escalada al tamaño exacto. */
const ESCALONES = [12, 18, 26, 38, 54, 76, 108, 152, 214, 300];
const escalonDe = (px) => {
    for (const e of ESCALONES)
        if (px <= e)
            return e;
    return 0; /* más grande que el último: se dibuja el trazo real */
};
function estampaDe(modelo, color, escalon, dpr) {
    const clave = modelo + '|' + color + '|' + escalon + '|' + dpr;
    const ya = ESTAMPAS.get(clave);
    if (ya)
        return ya;
    const s = silueta(modelo);
    const largo = Math.max(s.b, s.l);
    /* el lienzo es cuadrado para poder girarlo sin recortar */
    const lado = Math.ceil(escalon * (largo / s.b) * 1.08);
    const c = document.createElement('canvas');
    c.width = Math.ceil(lado * dpr);
    c.height = Math.ceil(lado * dpr);
    const g = c.getContext('2d');
    const esc = (escalon / s.b) * dpr;
    g.setTransform(esc, 0, 0, esc, (lado * dpr) / 2, (lado * dpr) / 2);
    g.fillStyle = color;
    g.fill(s.cuerpo);
    g.fill(s.piezas);
    if (escalon >= 38) {
        g.fillStyle = '#ffffff';
        g.globalAlpha = 0.4;
        g.fill(s.claro);
    }
    const e = { lienzo: c, lado };
    ESTAMPAS.set(clave, e);
    return e;
}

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

"use strict";
/* Interfaz · el fondo satelital.

   Vive fuera del lienzo, en su propia capa, y se mueve con una sola transformación que el
   navegador resuelve en la tarjeta gráfica.  Las imágenes se bajan TODAS al principio, en
   la pantalla de carga, y se quedan en memoria: moverse por el mapa no vuelve a pedir nada. */
const CIRCUNF = 40075016.686;
const Z_MIN = 13;
const Z_MAX = 17;
let capaFondo;
/** Un grupo por nivel de acercamiento; se guardan todos, no se destruyen. */
const grupos = new Map();
/** Todas las teselas ya pedidas, de cualquier nivel. */
const teselas = new Map();
const fallidas = new Set();
/** Las que están colgadas en la página ahora mismo; el resto vive en memoria. */
const colgadas = new Set();
let zActual = -1;
let temporizador = 0;
/* Arranca APAGADO: esta aplicación responde con el mapa de vectores, que ya va dentro
   del archivo.  La foto satelital es un gusto, no un requisito, y se pide solo si el
   usuario la enciende. */
let FONDO = 'none';
let opacidadFondo = 100;
const urlTesela = (z, x, y) => FONDO === 'sat'
    ? `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`
    : `https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const lonDeTx = (x, z) => (x / Math.pow(2, z)) * 360 - 180;
const latDeTy = (y, z) => {
    const n = Math.PI - (2 * Math.PI * y) / Math.pow(2, z);
    return (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
};
const txDeLon = (lon, z) => ((lon + 180) / 360) * Math.pow(2, z);
const tyDeLat = (lat, z) => {
    const r = (lat * Math.PI) / 180;
    return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * Math.pow(2, z);
};
const aLatLon = (x, y) => ({
    lat: GEO.lat0 + (GEO.NMAX - y / GEO.S) / GEO.KY,
    lon: GEO.lon0 + (x / GEO.S + GEO.EMIN) / GEO.KX,
});
const aMundoLL = (lat, lon) => ({
    x: ((lon - GEO.lon0) * GEO.KX - GEO.EMIN) * GEO.S,
    y: (GEO.NMAX - (lat - GEO.lat0) * GEO.KY) * GEO.S,
});
function iniciarFondo(el) {
    capaFondo = el;
    window.__fondoCam = () => {
        if (EST.vista !== 'real' || FONDO === 'none')
            return;
        capaFondo.style.transform =
            `translate3d(${CAM.vw / 2 - CAM.cx * CAM.k}px,${CAM.vh / 2 - CAM.cy * CAM.k}px,0) scale(${CAM.k})`;
        clearTimeout(temporizador);
        temporizador = window.setTimeout(ponerTeselas, 60);
    };
}
function grupoDe(z) {
    let g = grupos.get(z);
    if (!g) {
        g = document.createElement('div');
        g.style.cssText = 'position:absolute;left:0;top:0;display:none';
        capaFondo.append(g);
        grupos.set(z, g);
    }
    return g;
}
/** Crea la imagen de una tesela si todavía no existe.  Devuelve null si ya falló antes. */
function asegurarTesela(z, tx, ty) {
    const clave = `${z}/${tx}/${ty}`;
    const ya = teselas.get(clave);
    if (ya)
        return ya;
    if (fallidas.has(clave))
        return null;
    const A = aMundoLL(latDeTy(ty, z), lonDeTx(tx, z));
    const B = aMundoLL(latDeTy(ty + 1, z), lonDeTx(tx + 1, z));
    const im = document.createElement('img');
    im.decoding = 'async';
    im.alt = '';
    im.style.cssText = `position:absolute;left:${A.x - 0.5}px;top:${A.y - 0.5}px;width:${B.x - A.x + 1}px;height:${B.y - A.y + 1}px`;
    im.addEventListener('error', () => { im.remove(); teselas.delete(clave); fallidas.add(clave); });
    im.src = urlTesela(z, tx, ty);
    /* se queda en memoria, pero fuera de la página: solo se cuelgan las que se ven.
       Tener 200 imágenes colgadas obliga al navegador a mantener una capa enorme. */
    teselas.set(clave, im);
    return im;
}
/** Nivel de acercamiento que corresponde a la cámara actual. */
function nivelPara(k) {
    const z = Math.round(Math.log2((CIRCUNF * Math.cos((GEO.lat0 * Math.PI) / 180) * GEO.S * k) / 256) + 0.4);
    return Math.max(Z_MIN, Math.min(Z_MAX, z));
}
function ponerTeselas() {
    if (EST.vista !== 'real' || FONDO === 'none' || !EST.capas.fondo) {
        for (const g of grupos.values())
            g.style.display = 'none';
        return;
    }
    const z = nivelPara(CAM.k);
    if (z !== zActual) {
        for (const [zz, g] of grupos)
            g.style.display = zz === z ? '' : 'none';
        zActual = z;
    }
    const nw = aLatLon(CAM.cx - CAM.vw / 2 / CAM.k, CAM.cy - CAM.vh / 2 / CAM.k);
    const se = aLatLon(CAM.cx + CAM.vw / 2 / CAM.k, CAM.cy + CAM.vh / 2 / CAM.k);
    const x0 = Math.floor(txDeLon(nw.lon, z)) - 1, x1 = Math.floor(txDeLon(se.lon, z)) + 1;
    const y0 = Math.floor(tyDeLat(nw.lat, z)) - 1, y1 = Math.floor(tyDeLat(se.lat, z)) + 1;
    const quieren = new Set();
    if ((x1 - x0 + 1) * (y1 - y0 + 1) <= 160)
        for (let ty = y0; ty <= y1; ty++)
            for (let tx = x0; tx <= x1; tx++) {
                const im = asegurarTesela(z, tx, ty);
                if (!im)
                    continue;
                const clave = z + '/' + tx + '/' + ty;
                quieren.add(clave);
                if (!colgadas.has(clave)) {
                    grupoDe(z).append(im);
                    colgadas.add(clave);
                }
            }
    for (const clave of colgadas)
        if (!quieren.has(clave)) {
            teselas.get(clave)?.remove();
            colgadas.delete(clave);
        }
    capaFondo.style.opacity = String(opacidadFondo / 100);
    grupoDe(z).style.display = '';
}
function rangoAeropuerto(z) {
    const nw = aLatLon(-200, -200);
    const se = aLatLon(GEO.W + 200, GEO.H + 200);
    return {
        x0: Math.floor(txDeLon(nw.lon, z)), x1: Math.floor(txDeLon(se.lon, z)),
        y0: Math.floor(tyDeLat(nw.lat, z)), y1: Math.floor(tyDeLat(se.lat, z)),
    };
}
/**
 * En el máximo detalle no hace falta la foto de los potreros: solo la de donde hay
 * posiciones.  Esto baja la descarga a la mitad sin que se note al usarla.
 */
function cercaDeAlgunaPosicion(z, tx, ty, metros) {
    const A = aMundoLL(latDeTy(ty, z), lonDeTx(tx, z));
    const B = aMundoLL(latDeTy(ty + 1, z), lonDeTx(tx + 1, z));
    const cx = (A.x + B.x) / 2, cy = (A.y + B.y) / 2;
    const r = (metros * GEO.S) + Math.abs(B.x - A.x) / 2 + Math.abs(B.y - A.y) / 2;
    for (const id in GEO.pos) {
        const q = GEO.pos[id];
        if (Math.abs(q.x - cx) <= r && Math.abs(q.y - cy) <= r)
            return true;
    }
    return false;
}
const vale = (z, tx, ty) => z < 16 ? true : cercaDeAlgunaPosicion(z, tx, ty, z >= 17 ? 400 : 700);
/** Cuántas teselas hacen falta para cubrir todo el aeropuerto entre dos niveles. */
function cuentaPrecarga(zMin = Z_MIN, zMax = Z_MAX) {
    let n = 0;
    for (let z = zMin; z <= zMax; z++) {
        const r = rangoAeropuerto(z);
        for (let ty = r.y0; ty <= r.y1; ty++)
            for (let tx = r.x0; tx <= r.x1; tx++)
                if (vale(z, tx, ty))
                    n++;
    }
    return n;
}
/**
 * Baja la foto satelital de TODO el aeropuerto, de los niveles más lejanos a los más
 * cercanos, con unas pocas descargas a la vez.  Lo que se baja se queda en memoria.
 */
/** Se rinde si el servidor de la foto no responde: no deja la aplicación esperando. */
let avisoFallo = null;
function encenderSatelite(on) {
    FONDO = on ? 'sat' : 'none';
    if (!on) {
        for (const g of grupos.values())
            g.style.display = 'none';
        return;
    }
    if (window.__fondoCam)
        window.__fondoCam();
    ponerTeselas();
}
async function precargarTeselas(avisar, cancelado, zMin = Z_MIN, zMax = Z_MAX) {
    const total = cuentaPrecarga(zMin, zMax);
    let hechas = 0;
    const cola = [];
    for (let z = zMin; z <= zMax; z++) {
        const r = rangoAeropuerto(z);
        for (let ty = r.y0; ty <= r.y1; ty++)
            for (let tx = r.x0; tx <= r.x1; tx++)
                if (vale(z, tx, ty))
                    cola.push([z, tx, ty]);
    }
    let siguiente = 0;
    const obrero = async () => {
        while (siguiente < cola.length) {
            if (cancelado())
                return;
            const [z, tx, ty] = cola[siguiente++];
            const im = asegurarTesela(z, tx, ty);
            if (im && !im.complete) {
                await new Promise((res) => {
                    const fin = () => res();
                    im.addEventListener('load', fin, { once: true });
                    im.addEventListener('error', fin, { once: true });
                    setTimeout(fin, 4000); /* no esperar eternamente a un servidor que no responde */
                });
            }
            hechas++;
            if (hechas % 3 === 0 || hechas === total)
                avisar(hechas, total);
            if (fallidas.size >= 12 && teselas.size === 0) {
                if (avisoFallo)
                    avisoFallo('No se pudo traer la foto satelital. El mapa funciona igual sin ella.');
                return;
            }
        }
    };
    await Promise.all(Array.from({ length: 6 }, obrero));
    avisar(total, total);
}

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
