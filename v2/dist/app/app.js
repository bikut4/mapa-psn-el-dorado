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
    const puerta = new Array(n).fill(null);
    for (let i = 0; i < n; i++) {
        const p = d.positions[ids[i]];
        min[i] = Math.max(0, catIdx(p.min));
        max[i] = Math.max(0, catIdx(p.max));
        const g = p.gate || '';
        tipo[i] = g === 'Remote' ? 1 : g === 'Cargo' ? 2 : g === 'Manto' ? 3 : g === 'Recinto' ? 4 : 0;
        if (tipo[i] === 0)
            puerta[i] = g || ids[i];
    }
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
        ids, indice, n, min, max, tipo, puerta,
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
    /* índices CSR: por origen y por destino */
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
/** La pregunta al revés: qué posiciones, al ocuparse, dejan a esta sin uso o con límite. */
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
        RED.ids[a.origen].localeCompare(RED.ids[b.origen], 'es', { numeric: true }));
    return salida;
}
/** Todas las posiciones donde cabe un avión de esa categoría. */
function dondeCabe(cat) {
    const out = [];
    for (let p = 0; p < RED.n; p++)
        if (cabe(p, cat))
            out.push(p);
    return out;
}

"use strict";
/* Núcleo · la flota: qué avión suele operar cada vuelo y de qué tamaño es. */
let AEROLINEAS = {};
/** El avión típico de cada aerolínea en El Dorado, cuando el tablero no publica el tipo. */
const MODELO_TIPICO = {
    AV: '320', LA: '320', JA: '32N', P5: '73H', VE: 'AT7', '9R': 'AT4',
    CM: '73H', IB: '359', AA: '73H', UA: '7M8', CO: '320', VB: '32N',
};
function cargarFlota(aerolineas) {
    AEROLINEAS = aerolineas;
}
const codigoDe = (v) => (v || '').split(' ')[0];
/** Modelo de un vuelo: el publicado si el mapa lo conoce; si no, el típico de su aerolínea. */
function modeloDeVuelo(v) {
    if (v.m && RED.catDeModelo.has(v.m))
        return v.m;
    const c = codigoDe(v.v);
    if (MODELO_TIPICO[c] && RED.catDeModelo.has(MODELO_TIPICO[c]))
        return MODELO_TIPICO[c];
    const al = AEROLINEAS[c];
    if (al && al.m && al.m.length) {
        /* el modelo más repetido de su categoría dominante */
        const cuenta = {};
        let mejor = al.m[0], n = 0;
        for (const m of al.m) {
            const k = RED.catDeModelo.get(m) ?? 1;
            cuenta[k] = (cuenta[k] || 0) + 1;
            if (cuenta[k] > n) {
                n = cuenta[k];
                mejor = m;
            }
        }
        return mejor;
    }
    return '320';
}

"use strict";
/* Núcleo · la operación: de una lista de vuelos a la ocupación de la plataforma.

   Todo en arreglos tipados y con las listas de candidatas y los costos precalculados.
   Corre dentro del hilo de cálculo, así que puede simular meses sin tocar la pantalla. */
let TAB;
const PESO_CAT = [1, 1, 3, 5, 8];
const T2_PUERTA = {
    G1: 'F1', G2: 'F2', G3: 'F3', G4: 'F4', G5: 'F5',
    H1: 'F6', H2: 'F7', H3: 'F8', H4: 'F9', H5: 'F10',
};
function enRango(id, a, b) {
    if (!/^\d+$/.test(id))
        return false;
    const v = +id;
    return v >= a && v <= b;
}
function compilarTablas(salaPsn) {
    const n = RED.n, ids = RED.ids;
    const esRemota = new Uint8Array(n);
    const esContacto = new Uint8Array(n);
    const esCargaChica = new Uint8Array(n);
    const usable = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
        const id = ids[i], t = RED.tipo[i];
        const esF = /^F\d+$/.test(id), esE = /^E/.test(id);
        esRemota[i] = esF ? 0 : esE ? 1 : t === 1 ? 1 : 0;
        esContacto[i] = esF ? 1 : esE ? 0 : t === 0 ? 1 : 0;
        esCargaChica[i] = /^E(1[89]|2[0-8])$/.test(id) ? 1 : 0;
        usable[i] = t === 3 || t === 4 ? 0 : 1; /* mantenimiento y recinto no entran al reparto normal */
    }
    const pred = {
        inter: (i) => enRango(ids[i], 26, 61) || esRemota[i] === 1,
        sur: (i) => enRango(ids[i], 71, 89) && esContacto[i] === 1,
        norte: (i) => enRango(ids[i], 11, 24),
        puente: (i) => /^F\d+$/.test(ids[i]) || enRango(ids[i], 62, 68),
        carga: (i) => /^E/.test(ids[i]),
        cargaCD: (i) => esCargaChica[i] === 1,
    };
    const zona = {};
    for (const z in pred) {
        const lista = [];
        for (let i = 0; i < n; i++)
            if (pred[z](i))
                lista.push(i);
        zona[z] = Int32Array.from(lista);
    }
    /* costo de ocupar: cuántas vecinas cierra, pesando más las grandes.
       Antes se recalculaba a cada consulta; ahora son n × 5 enteros. */
    const costo = new Int32Array(n * 5);
    for (let p = 0; p < n; p++) {
        for (let c = 0; c < 5; c++) {
            let total = 0;
            const ini = RED.rDesdeOff[p], fin = RED.rDesdeOff[p + 1];
            const bc = 1 << c;
            for (let j = ini; j < fin; j++) {
                const k = RED.rDesde[j];
                const activa = RED.rAny[k] === 1 || (RED.rCatCond[k] & bc) !== 0 || (RED.rGrpCatCond[k] & bc) !== 0;
                if (!activa)
                    continue;
                const tg = RED.rDestino[k];
                const peso = PESO_CAT[RED.max[tg]] || 1;
                if (RED.rEfecto[k] === 1 /* Efecto.Cerrada */)
                    total += peso;
                else if (RED.rEfecto[k] === 2 /* Efecto.Limitada */ && RED.rMaxCat[k] < RED.max[tg])
                    total += Math.round(peso * 0.6);
            }
            costo[p * 5 + c] = total;
        }
    }
    const sala = new Map();
    const acum = {};
    for (const psn in salaPsn) {
        const p = RED.indice.get(psn);
        if (p === undefined)
            continue;
        for (const tipo in salaPsn[psn]) {
            const s = salaPsn[psn][tipo];
            (acum[s] = acum[s] || []).push(p);
        }
    }
    for (const s in acum)
        sala.set(s, Int32Array.from(acum[s]));
    const t2 = new Map();
    for (const g in T2_PUERTA) {
        const p = RED.indice.get(T2_PUERTA[g]);
        if (p !== undefined)
            t2.set(g, p);
    }
    const porNombre = Array.from({ length: n }, (_, i) => i).sort((a, b) => ids[a].localeCompare(ids[b], undefined, { numeric: true }));
    const rank = new Int32Array(n);
    porNombre.forEach((p, r) => { rank[p] = r; });
    TAB = {
        zona, costo, sala, t2, rank,
        muelle: { AV: 'sur', P5: 'sur', VB: 'sur', LA: 'norte' },
        esContacto, esRemota, esCargaChica, usable,
    };
    return TAB;
}
const SIN_PUESTO = { psn: -1, origen: 0, motivo: '' };
const NOMBRE_ZONA = {
    inter: 'muelle internacional', sur: 'muelle D (sur)', norte: 'muelle C (norte)',
    puente: 'puente aéreo', carga: 'plataforma de carga', cargaCD: 'carga pequeña (E18–E28)',
};
/**
 * Los criterios de la operación, en orden: sala publicada → sugerida del usuario →
 * muelle de la aerolínea → contacto antes que remota → la que cierre menos vecinas.
 * `largo` permite parquear en carga o mantenimiento cuando el avión se queda muchas horas.
 */
function buscarPuesto(v, cat, ocupadas, bloqueo, sugeridas, largo) {
    const libre = (p) => ocupadas[p] === 0 && bloqueo[p] <= 0 && cat >= RED.min[p] && cat <= RED.max[p];
    /* 1 · la sala que publica el tablero */
    const g = (v.p || '').toUpperCase();
    if (g) {
        const t2 = TAB.t2.get(g);
        if (t2 !== undefined) {
            if (libre(t2))
                return { psn: t2, origen: 0, motivo: 'sala ' + g };
            for (const [, p] of TAB.t2)
                if (libre(p))
                    return { psn: p, origen: 1, motivo: 'puente aéreo (sala ' + g + ' ocupada)' };
        }
        const lista = TAB.sala.get(g);
        if (lista) {
            for (let i = 0; i < lista.length; i++)
                if (libre(lista[i]))
                    return { psn: lista[i], origen: i === 0 ? 0 : 1, motivo: 'sala ' + g };
        }
    }
    /* 2 · las sugeridas que configuró el usuario */
    if (sugeridas) {
        for (const p of sugeridas(v, cat))
            if (libre(p))
                return { psn: p, origen: 2, motivo: 'sugerida por configuración' };
    }
    /* 3 · el muelle habitual, y de ahí en adelante por costo */
    const cod = (v.v || '').split(' ')[0];
    const carga = v.z === 'carga';
    const mn = TAB.muelle[cod];
    const zonas = carga
        ? (cat <= 1 ? ['cargaCD', 'carga'] : ['carga'])
        : v.z === 't2' ? ['puente', 'sur']
            : v.z === 'int' ? ['inter', 'norte', 'sur']
                : mn ? [mn, mn === 'sur' ? 'norte' : 'sur', 'inter']
                    : ['sur', 'norte', 'inter'];
    for (const z of zonas) {
        const lista = TAB.zona[z];
        let mejor = -1, mejorClave = Infinity;
        for (let i = 0; i < lista.length; i++) {
            const p = lista[i];
            if (!libre(p) || !TAB.usable[p])
                continue;
            if (!carga && RED.ids[p].charCodeAt(0) === 69)
                continue; /* la E es de carga */
            /* contacto antes que remota, y entre iguales la que cierre menos */
            const clave = (carga ? 0 : TAB.esContacto[p] ? 0 : 1000000) + TAB.costo[p * 5 + cat] * 1000 + TAB.rank[p];
            if (clave < mejorClave) {
                mejorClave = clave;
                mejor = p;
            }
        }
        if (mejor >= 0)
            return { psn: mejor, origen: 1, motivo: NOMBRE_ZONA[z] || z };
    }
    /* 4 · se queda muchas horas: se parquea donde quepa, incluidas carga y mantenimiento */
    if (largo) {
        let mejor = -1, mejorClave = Infinity;
        for (let p = 0; p < RED.n; p++) {
            if (!libre(p))
                continue;
            const clave = (TAB.esContacto[p] ? 1000000 : 0) + TAB.costo[p * 5 + cat] * 1000 + TAB.rank[p];
            if (clave < mejorClave) {
                mejorClave = clave;
                mejor = p;
            }
        }
        if (mejor >= 0)
            return { psn: mejor, origen: 3, motivo: 'parqueo prolongado' };
    }
    return SIN_PUESTO;
}
/* ---------- armar la ocupación de un periodo ---------- */
const minutos = (h) => {
    if (!h)
        return null;
    const m = /^(\d{1,2}):(\d{2})$/.exec(h);
    return m ? +m[1] * 60 + +m[2] : null;
};
const azar = (s) => () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const DIAS_SEM = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const CORTO_SEM = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'];
const FACTOR_SEM = [1.0, 0.95, 0.97, 0.98, 1.05, 0.92, 1.03];
const fechaISO = (ts) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date(ts * 1000));
const diaSemana = (ts) => ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'].indexOf(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', weekday: 'short' }).format(new Date(ts * 1000)).toLowerCase());
const fechaCorta = (ts) => new Intl.DateTimeFormat('es-CO', { timeZone: 'America/Bogota', day: '2-digit', month: 'short' }).format(new Date(ts * 1000));
function armarPeriodo(o) {
    const propios = o.vuelos && o.vuelos.length ? o.vuelos : null;
    const banco = o.banco || null;
    if (!propios && (!banco || !banco.length))
        return null;
    /* un día antes y otro después, que se descartan: así la curva no arranca con todos
       los aviones entrando a la vez ni se vacía sola al final */
    const nDias = o.nDias + 2;
    const t0 = o.t0 - 86400;
    const paso = o.nDias <= 1 && !propios ? 900 : 1800;
    const porDia = Math.round(86400 / paso);
    const n = nDias * porDia;
    const minPaso = paso / 60;
    const rnd = azar(912 + o.nDias);
    const piezas = [];
    const dias = [];
    const porFecha = new Map();
    if (propios)
        for (const v of propios) {
            const f = v.fecha || '';
            const l = porFecha.get(f);
            if (l)
                l.push(v);
            else
                porFecha.set(f, [v]);
        }
    for (let d = 0; d < nDias; d++) {
        const ts = t0 + d * 86400;
        const base = d * porDia;
        let salidas = 0, carga = 0;
        const lista = propios ? porFecha.get(fechaISO(ts)) || [] : banco;
        const idxSem = propios ? -1 : (diaSemana(ts) + 6) % 7;
        const f = idxSem >= 0 ? FACTOR_SEM[idxSem] : 1;
        for (const v of lista) {
            if (!propios && !v.real && f < 1 && rnd() > f)
                continue;
            const dep = minutos(v.h);
            if (dep === null)
                continue;
            const jit = !propios && !v.real ? Math.round((rnd() - 0.5) * 12) : 0;
            const modelo = o.modeloDe(v);
            const cat = RED.catDeModelo.get(modelo) ?? 1;
            const llg = minutos(v.in);
            const dMin = Math.max(0, Math.min(1439, dep + jit));
            let i1 = base + Math.round(dMin / minPaso);
            let i0 = llg !== null && llg < dep
                ? base + Math.max(0, Math.round((llg + 10) / minPaso))
                : Math.max(0, base - Math.round((v.z === 'carga' ? 240 : 300) / minPaso));
            if (i1 <= i0)
                i1 = i0 + 1; /* una estancia dura al menos un paso */
            piezas.push({ v, modelo, cat, i0, i1, d, psn: -1 });
            salidas++;
            if (v.z === 'carga')
                carga++;
            if (!propios && !v.real && f > 1 && rnd() < f - 1) {
                const dep2 = Math.max(0, Math.min(1439, dep + Math.round((rnd() - 0.5) * 40)));
                const j0 = base + Math.max(0, Math.round((dep2 - (v.z === 'carga' ? 200 : 70)) / minPaso));
                piezas.push({ v, modelo, cat, i0: j0, i1: Math.max(j0 + 1, base + Math.round(dep2 / minPaso)), d, psn: -1 });
                salidas++;
                if (v.z === 'carga')
                    carga++;
            }
        }
        dias.push({
            ts,
            nombre: propios ? fechaCorta(ts) : DIAS_SEM[idxSem] + ' ' + fechaCorta(ts),
            corto: propios ? fechaCorta(ts) : CORTO_SEM[idxSem],
            salidas, carga, pico: 0, horaPico: '',
        });
    }
    /* barrido de eventos: liberar antes de ocupar en el mismo paso */
    const ev = new Int32Array(piezas.length * 2);
    const evK = new Int32Array(piezas.length * 2);
    for (let k = 0; k < piezas.length; k++) {
        ev[k * 2] = piezas[k].i0 * 2 + 1; /* +1 = llegada, va después de las salidas */
        evK[k * 2] = k;
        ev[k * 2 + 1] = piezas[k].i1 * 2; /* salida */
        evK[k * 2 + 1] = ~k;
    }
    const orden = Array.from({ length: ev.length }, (_, i) => i).sort((a, b) => ev[a] - ev[b]);
    const ocupadas = new Uint8Array(RED.n);
    const bloqueo = new Int16Array(RED.n);
    const estancias = [];
    const sinCat = new Int32Array(5);
    let sinPsn = 0;
    for (const oi of orden) {
        const k = evK[oi];
        if (k < 0) {
            const p = piezas[~k];
            if (p.psn < 0)
                continue;
            ocupadas[p.psn] = 0;
            cerradasDe(p.psn, p.cat, bloqueo, -1);
            continue;
        }
        const p = piezas[k];
        const largo = (p.i1 - p.i0) * paso >= 4 * 3600;
        const r = buscarPuesto(p.v, p.cat, ocupadas, bloqueo, o.sugeridas || null, largo);
        if (r.psn < 0) {
            if (p.i1 > porDia) {
                sinPsn++;
                sinCat[p.cat]++;
            }
            continue;
        }
        p.psn = r.psn;
        ocupadas[r.psn] = 1;
        cerradasDe(r.psn, p.cat, bloqueo, 1);
        estancias.push({
            psn: r.psn, cat: p.cat, i0: p.i0, i1: p.i1,
            vuelo: p.v.v, modelo: p.modelo, dia: p.d,
            carga: p.v.z === 'carga', real: !!p.v.real,
            origen: r.origen,
            motivo: (p.v.z === 'carga' ? 'carga · ' : '') + r.motivo + ' · sale ' + p.v.h + (p.v.d ? ' a ' + p.v.d : ''),
        });
    }
    /* curvas */
    const nivExt = new Int32Array(n + 1);
    const demExt = new Int32Array(n + 1);
    for (const e of estancias) {
        nivExt[Math.max(0, e.i0)]++;
        nivExt[Math.min(n, e.i1)]--;
    }
    for (const p of piezas) {
        demExt[Math.max(0, p.i0)]++;
        demExt[Math.min(n, p.i1)]--;
    }
    let a1 = 0, a2 = 0;
    for (let i = 0; i < n; i++) {
        a1 += nivExt[i];
        nivExt[i] = a1;
        a2 += demExt[i];
        demExt[i] = a2;
    }
    /* se recorta el día de calentamiento y el de cierre */
    const nR = o.nDias * porDia, t0R = t0 + 86400;
    const niveles = nivExt.slice(porDia, porDia + nR);
    const demanda = demExt.slice(porDia, porDia + nR);
    const recortadas = [];
    for (const e of estancias) {
        const i0 = e.i0 - porDia, i1 = e.i1 - porDia;
        if (i1 <= 0 || i0 >= nR)
            continue;
        recortadas.push({ ...e, i0: Math.max(0, i0), i1: Math.min(nR, i1), dia: Math.max(0, e.dia - 1) });
    }
    const diasR = dias.slice(1, 1 + o.nDias);
    for (let d = 0; d < diasR.length; d++) {
        let mx = 0, mi = d * porDia;
        for (let i = d * porDia; i < (d + 1) * porDia && i < nR; i++)
            if (niveles[i] > mx) {
                mx = niveles[i];
                mi = i;
            }
        const min = ((mi - d * porDia) * paso / 60) | 0;
        diasR[d].pico = mx;
        diasR[d].horaPico = ('0' + Math.floor(min / 60)).slice(-2) + ':' + ('0' + (min % 60)).slice(-2);
    }
    return {
        estancias: recortadas, niveles, demanda, n: nR, paso, t0: t0R, dias: diasR,
        sinPsn, sinCat, porDia, nDias: o.nDias, fuente: propios ? 'propios' : 'banco',
    };
}

"use strict";
/* Núcleo · el análisis de un periodo.  Todo sobre los arreglos que dejó la simulación. */
const SECTORES = [];
function compilarSectores() {
    const ids = RED.ids;
    SECTORES.length = 0;
    SECTORES.push({ clave: 'norte', nombre: 'Muelle norte (11–24)', f: (i) => enRango(ids[i], 11, 24) }, { clave: 'espin', nombre: 'Espigón norte (26–61)', f: (i) => enRango(ids[i], 26, 61) }, { clave: 'remnorte', nombre: 'Remotas norte (62–68)', f: (i) => enRango(ids[i], 62, 68) }, { clave: 'sur', nombre: 'Muelle sur (71–89)', f: (i) => enRango(ids[i], 71, 89) }, { clave: 'remsur', nombre: 'Remotas sur (101–107)', f: (i) => enRango(ids[i], 101, 107) }, { clave: 't2', nombre: 'Terminal 2 (F)', f: (i) => /^F\d+$/.test(ids[i]) }, { clave: 'carga', nombre: 'Carga (E)', f: (i) => /^E/.test(ids[i]) }, { clave: 'manto', nombre: 'Mantenimiento (G)', f: (i) => RED.tipo[i] === 3 || RED.tipo[i] === 4 });
}
const sectorDe = (p) => {
    for (let s = 0; s < SECTORES.length; s++)
        if (SECTORES[s].f(p))
            return s;
    return -1;
};
/** Pico y su paso sobre una curva acumulada por diferencias. */
function picoDe(c) {
    let valor = 0, i = 0;
    for (let j = 0; j < c.length; j++)
        if (c[j] > valor) {
            valor = c[j];
            i = j;
        }
    return { valor, i };
}
/** Curva de ocupación por clave, usando diferencias (una pasada por estancia). */
function curvasPorClave(per, clave, cuantas) {
    const n = per.n;
    const dif = Array.from({ length: cuantas }, () => new Int32Array(n + 1));
    for (const e of per.estancias) {
        const k = clave(e);
        if (k < 0 || k >= cuantas)
            continue;
        const i0 = Math.max(0, e.i0), i1 = Math.min(n, e.i1);
        if (i1 <= i0)
            continue;
        dif[k][i0]++;
        dif[k][i1]--;
    }
    return dif.map((d) => {
        const c = new Int32Array(n);
        let a = 0;
        for (let i = 0; i < n; i++) {
            a += d[i];
            c[i] = a;
        }
        return c;
    });
}
function analizar(per, muestras = 16) {
    const n = per.n, niv = per.niveles, dem = per.demanda;
    const orden = Int32Array.from(niv).sort();
    const pico = picoDe(niv);
    let valle = { valor: Infinity, i: 0 };
    for (let i = 0; i < n; i++)
        if (niv[i] < valle.valor)
            valle = { valor: niv[i], i };
    let suma = 0;
    for (let i = 0; i < n; i++)
        suma += niv[i];
    const picoDemanda = picoDe(dem);
    let pasosConFalta = 0, faltaMax = 0;
    for (let i = 0; i < n; i++) {
        const f = dem[i] - niv[i];
        if (f > 0) {
            pasosConFalta++;
            if (f > faltaMax)
                faltaMax = f;
        }
    }
    if (!SECTORES.length)
        compilarSectores();
    const porCat = curvasPorClave(per, (e) => e.cat, 5).map(picoDe);
    const porSector = curvasPorClave(per, (e) => sectorDe(e.psn), SECTORES.length).map(picoDe);
    const tipoC = curvasPorClave(per, (e) => (TAB.esContacto[e.psn] ? 0 : 1), 2).map(picoDe);
    /* uso por posición */
    const pasos = new Int32Array(RED.n), vuelos = new Int32Array(RED.n);
    for (const e of per.estancias) {
        const d = Math.min(n, e.i1) - Math.max(0, e.i0);
        if (d <= 0)
            continue;
        pasos[e.psn] += d;
        vuelos[e.psn]++;
    }
    const uso = [];
    const nunca = [];
    let aptas = 0, utilPax = 0, utilCarga = 0;
    for (let p = 0; p < RED.n; p++) {
        if (RED.tipo[p] !== 3 && RED.tipo[p] !== 4)
            aptas++;
        if (/^E/.test(RED.ids[p]))
            utilCarga++;
        else if (RED.tipo[p] !== 3 && RED.tipo[p] !== 4)
            utilPax++;
        if (pasos[p] > 0)
            uso.push({ psn: p, pasos: pasos[p], vuelos: vuelos[p] });
        else if (RED.tipo[p] !== 3 && RED.tipo[p] !== 4)
            nunca.push(p);
    }
    uso.sort((a, b) => b.pasos - a.pasos);
    /* cuánta plataforma cierran las restricciones, muestreada a lo largo del periodo */
    const bloqueo = new Int16Array(RED.n);
    const ocup = new Uint8Array(RED.n);
    let sumaBloq = 0;
    let bloqueoMax = { valor: 0, i: 0 };
    const paso = Math.max(1, Math.floor(n / Math.max(1, muestras)));
    let tomadas = 0;
    for (let i = 0; i < n; i += paso) {
        bloqueo.fill(0);
        ocup.fill(0);
        for (const e of per.estancias)
            if (e.i0 <= i && i < e.i1) {
                ocup[e.psn] = 1;
            }
        for (const e of per.estancias)
            if (e.i0 <= i && i < e.i1)
                cerradasDe(e.psn, e.cat, bloqueo, 1);
        let c = 0;
        for (let p = 0; p < RED.n; p++)
            if (bloqueo[p] > 0 && !ocup[p])
                c++;
        sumaBloq += c;
        tomadas++;
        if (c > bloqueoMax.valor)
            bloqueoMax = { valor: c, i };
    }
    /* capacidad práctica: cuántas posiciones de pasajeros se pueden usar a la vez con C */
    const capacidadPractica = capacidadSimultanea(1);
    let pasosSobre80 = 0;
    for (let i = 0; i < n; i++)
        if (niv[i] >= capacidadPractica * 0.8)
            pasosSobre80++;
    /* promedio por hora local */
    const porHora = new Float64Array(24), cuenta = new Int32Array(24);
    for (let i = 0; i < n; i++) {
        const h = new Date((per.t0 + i * per.paso) * 1000).getUTCHours();
        const hb = (h + 19) % 24; /* Bogotá es UTC−5 */
        porHora[hb] += niv[i];
        cuenta[hb]++;
    }
    for (let h = 0; h < 24; h++)
        if (cuenta[h])
            porHora[h] /= cuenta[h];
    return {
        pico, valle, promedio: suma / Math.max(1, n), mediana: orden[n >> 1] || 0,
        picoDemanda, pasosConFalta, pctFalta: Math.round((pasosConFalta / Math.max(1, n)) * 100), faltaMax,
        porCat, porSector, picoContacto: tipoC[0].valor, picoRemota: tipoC[1].valor,
        uso, usadas: uso.length, nunca, aptas, utilPax, utilCarga,
        bloqueoProm: sumaBloq / Math.max(1, tomadas), bloqueoMax,
        porHora, capacidadPractica, pasosSobre80,
        pctSobre80: Math.round((pasosSobre80 / Math.max(1, n)) * 100),
    };
}
/**
 * Cuántas posiciones de pasajeros se pueden ocupar a la vez con aviones de una
 * categoría, repartiendo bien: se van tomando por orden de menor cierre, respetando
 * las restricciones que cada una genera.
 */
function capacidadSimultanea(cat) {
    const bloqueo = new Int16Array(RED.n);
    const orden = [];
    for (let p = 0; p < RED.n; p++) {
        if (RED.tipo[p] === 3 || RED.tipo[p] === 4)
            continue;
        if (cat < RED.min[p] || cat > RED.max[p])
            continue;
        orden.push(p);
    }
    orden.sort((a, b) => TAB.costo[a * 5 + cat] - TAB.costo[b * 5 + cat] || TAB.rank[a] - TAB.rank[b]);
    let total = 0;
    for (const p of orden) {
        if (bloqueo[p] > 0)
            continue;
        total++;
        cerradasDe(p, cat, bloqueo, 1);
    }
    return total;
}

"use strict";
/* Interfaz · el estado de lo que se está mirando. */
/** Lo que el usuario está mirando ahora mismo. */
const EST = {
    /** Posiciones elegidas, por índice. */
    seleccion: new Set(),
    /** Si está apagado se elige de a una; el usuario lo prende en el menú. */
    multiple: false,
    /** Avión elegido, si lo hay. */
    modelo: null,
    /** Categoría elegida, si no hay modelo. */
    cat: -1,
    /** 'real' = mapa real con satélite; 'esquema' = el diagrama ordenado. */
    vista: 'real',
    /** Tamaño de los iconos: por categoría o por envergadura real. */
    tamano: 'cat',
    capas: { plataformas: true, pistas: true, calles: true, edificios: true, rotulos: true, fondo: true },
    /** Atenuar las posiciones donde el avión elegido no cabe. */
    atenuarNoCaben: true,
    /** Variante de la E15 que el usuario eligió a mano, si eligió alguna. */
    e15: null,
    /** Paso de la línea del tiempo que se está mirando, o −1 si está apagada. */
    pasoLinea: -1,
    /** Posiciones ocupadas en ese paso, y las que quedan cerradas. */
    ocupadas: new Set(),
    cerradasLinea: new Set(),
    /** Mientras se arrastra, el dibujo suelta los adornos caros. */
    moviendo: false,
};
/** Resultado del motor para la selección actual, recalculado solo cuando cambia. */
const AFECTADAS = new Map();
/** Posiciones donde cabe el avión elegido. */
const CABEN = new Set();
let afectadasFirma = '';
/** ¿Hay un avión elegido, por modelo o por categoría? */
const hayAvion = () => !!EST.modelo || EST.cat >= 0;
/** La categoría del avión elegido, o null si no hay ninguno. */
function catElegida() {
    if (EST.modelo)
        return RED.catDeModelo.get(EST.modelo) ?? null;
    return EST.cat >= 0 ? EST.cat : null;
}
function recalcularAfectadas() {
    const firma = [...EST.seleccion].join(',') + '|' + (EST.modelo || '') + '|' + EST.cat + '|' + (EST.e15 || '');
    if (firma === afectadasFirma)
        return;
    afectadasFirma = firma;
    CABEN.clear();
    const ce = catElegida();
    if (ce !== null)
        for (const p of dondeCabe(ce))
            CABEN.add(p);
    if (typeof marcarE15 === 'function')
        marcarE15();
    AFECTADAS.clear();
    const salida = [];
    for (const p of EST.seleccion) {
        const cat = EST.modelo
            ? RED.catDeModelo.get(EST.modelo) ?? catAsumida(p)
            : EST.cat >= 0 && cabe(p, EST.cat) ? EST.cat : catAsumida(p);
        if ((EST.modelo || EST.cat >= 0) && !cabe(p, cat))
            continue;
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
    avionElegido: '#16a34a', avionLimitado: '#f59e0b', avionOcupado: '#0d9488', cabe: '#16a34a',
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
   mapa se dibuja UNA, como en la versión original. */
const E15 = ['E15', 'E15A', 'E15B', 'E15C', 'E15D'];
let E15IDX = [];
let OCULTA = new Uint8Array(0);
function unificarE15() {
    E15IDX = E15.map((id) => RED.indice.get(id) ?? -1).filter((p) => p >= 0);
    if (OCULTA.length !== RED.n)
        OCULTA = new Uint8Array(RED.n);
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
function marcarE15() {
    if (OCULTA.length !== RED.n)
        OCULTA = new Uint8Array(RED.n);
    if (E15IDX.length < 2)
        return;
    let elegida = E15IDX[0];
    const c = EST.modelo ? RED.catDeModelo.get(EST.modelo) ?? -1 : EST.cat;
    if (c >= 0) {
        const q = E15IDX.filter((p) => cabe(p, c));
        if (q.length)
            elegida = q[0];
    }
    /* manda la que el usuario eligió a mano en el cuadro de la E15 */
    if (EST.e15) {
        const m = RED.indice.get(EST.e15);
        if (m !== undefined)
            elegida = m;
    }
    const ocu = E15IDX.find((p) => EST.ocupadas.has(p));
    const sel = E15IDX.find((p) => EST.seleccion.has(p));
    if (ocu !== undefined)
        elegida = ocu;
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
}
let dpr = 1;
/* Mientras se arrastra se dibuja a menos densidad y al soltar se devuelve la nitidez.
   En una pantalla del doble de densidad son cuatro veces menos píxeles por cuadro, y eso
   es lo que decide si el movimiento va a 60 o a 30 por segundo. */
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
   Se dibuja todo de una.  Medido con el procesador frenado ocho veces, el mapa entero
   cuesta 2 a 4 ms: guardar las capas quietas en una lámina aparte y pegarla corrida
   costaba 83 ms por cuadro, mucho más que volver a trazar. */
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
        ctx.fillStyle = TAB.esCargaChica[p] || RED.ids[p][0] === 'E' ? COLOR.plataformaCarga
            : TAB.esRemota[p] ? COLOR.plataformaRem : COLOR.plataforma;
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
    if (EST.ocupadas.has(p))
        return COLOR.avionOcupado;
    if (EST.cerradasLinea.has(p))
        return COLOR.avionCerrado;
    return TAB.esContacto[p] ? COLOR.avion : COLOR.avionRemoto;
}
function dibujarAviones(v) {
    const linea = EST.pasoLinea >= 0;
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
        const suelta = !EST.seleccion.has(p) && !AFECTADAS.has(p);
        /* con avión elegido: donde no cabe se apaga, y donde cabe lleva su aro verde */
        if (conAvion && !linea && !entra && EST.atenuarNoCaben && suelta)
            ctx.globalAlpha = 0.16;
        if (conAvion && !linea && entra && suelta) {
            ctx.beginPath();
            ctx.arc(PX[p], PY[p], 30 * UPM, 0, 6.2832);
            ctx.strokeStyle = COLOR.cabe;
            ctx.lineWidth = 3 / CAM.k;
            ctx.globalAlpha = 0.85;
            ctx.stroke();
            ctx.globalAlpha = 1;
        }
        if (linea && !EST.seleccion.has(p) && !AFECTADAS.has(p)) {
            if (EST.cerradasLinea.has(p)) {
                /* cerrada por restricción no es un avión: no hay nadie ahí.  Se marca el puesto. */
                const rr = 30 * UPM;
                ctx.beginPath();
                ctx.arc(PX[p], PY[p], rr, 0, 6.2832);
                ctx.globalAlpha = 0.2;
                ctx.fillStyle = COLOR.avionCerrado;
                ctx.fill();
                ctx.globalAlpha = 0.55;
                ctx.lineWidth = 2.5 / CAM.k;
                ctx.strokeStyle = COLOR.avionCerrado;
                ctx.stroke();
                ctx.globalAlpha = 1;
                continue;
            }
            /* y lo que está libre solo se insinúa */
            if (!EST.ocupadas.has(p))
                ctx.globalAlpha = 0.16;
        }
        ctx.save();
        ctx.translate(PX[p], PY[p]);
        ctx.rotate(PROT[p]);
        ctx.scale(esc, esc);
        ctx.fillStyle = colorDe(p);
        ctx.fill(s.cuerpo);
        ctx.fill(s.piezas);
        if (CAM.k * esc > 0.25) {
            ctx.fillStyle = '#ffffff';
            ctx.globalAlpha *= 0.4;
            ctx.fill(s.claro);
            ctx.globalAlpha /= 0.4;
        }
        ctx.restore();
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
        soltarTimer = window.setTimeout(() => { EST.moviendo = false; fijarDensidad(false); marcarSucio(); }, 80);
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
let FONDO = 'sat';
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
                    setTimeout(fin, 8000);
                });
            }
            hechas++;
            if (hechas % 3 === 0 || hechas === total)
                avisar(hechas, total);
        }
    };
    await Promise.all(Array.from({ length: 6 }, obrero));
    avisar(total, total);
}

"use strict";
/* Interfaz · el armado de la aplicación: datos, lienzo, hilo de cálculo y paneles. */
const $ = (id) => document.getElementById(id);
const oculto = (id) => $(id).hidden === true;
const txt = (id, s) => { const e = document.getElementById(id); if (e)
    e.textContent = s; };
/* ---------- el hilo de cálculo, con respaldo en el hilo principal ---------- */
let hilo = null;
let pendientes = new Map();
let siguienteId = 1;
function pedir(msg) {
    return new Promise((resolve) => {
        const id = siguienteId++;
        pendientes.set(id, resolve);
        if (hilo)
            hilo.postMessage({ ...msg, id });
        else {
            /* sin hilo disponible (algunos navegadores con archivo local): se hace aquí mismo */
            const r = msg.tipo === 'paso'
                ? { tipo: 'paso', id, i: msg.i, ...estadoEnPaso(msg.i) }
                : atender({ ...msg, id });
            setTimeout(() => resolve(r), 0);
        }
    });
}
function conectarHilo(fuente) {
    if (!fuente)
        return;
    try {
        const url = fuente.startsWith('blob:') || fuente.endsWith('.js')
            ? fuente
            : URL.createObjectURL(new Blob([fuente], { type: 'text/javascript' }));
        hilo = new Worker(url);
        hilo.addEventListener('message', (ev) => {
            const d = ev.data;
            if (d.id && pendientes.has(d.id)) {
                pendientes.get(d.id)(d);
                pendientes.delete(d.id);
            }
        });
        hilo.addEventListener('error', () => { hilo = null; });
    }
    catch {
        hilo = null;
    }
}
/* ---------- arranque ---------- */
const medianocheBogota = () => {
    const f = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    const [Y, M, D] = f.split('-').map(Number);
    return Date.UTC(Y, M - 1, D, 5, 0, 0) / 1000;
};
const aISO = (ts) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ts * 1000));
const deISO = (s) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s || '');
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], 5, 0, 0) / 1000 : medianocheBogota();
};
/* ---------- pantalla de carga ---------- */
let saltarPrecarga = false;
function paso(texto, pct, detalle = '') {
    txt('cargaPaso', texto);
    txt('cargaDetalle', detalle);
    const r = document.getElementById('cargaRelleno');
    if (r)
        r.style.width = Math.max(0, Math.min(100, pct)) + '%';
}
const respirar = () => new Promise((r) => requestAnimationFrame(() => r()));
async function arrancar(p, fuenteHilo) {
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
    for (const modelo in p.flota.acft)
        silueta(modelo);
    paso('Armando el mapa…', 16);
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
    paso('Encendiendo el hilo de cálculo…', 20);
    await respirar();
    conectarHilo(fuenteHilo);
    await pedir({ tipo: 'init', reglas: p.reglas, sala: p.sala, aerolineas: p.aerolineas, banco: p.operacion.salidas });
    const hoy = medianocheBogota();
    $('fIni').value = aISO(hoy - 6 * 86400);
    $('fFin').value = aISO(hoy);
    conectarPaneles();
    /* la parte larga: la foto satelital de todo el aeropuerto, de una vez */
    $('cargaSaltar').hidden = false;
    const tTeselas = performance.now();
    await precargarTeselas((hechas, total) => paso('Bajando la foto satelital del aeropuerto…', 20 + (hechas / total) * 60, hechas + ' de ' + total + ' imágenes'), () => saltarPrecarga);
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
        precargarTeselas(() => { }, () => false).then(() => {
            txt('estado', RED.n + ' posiciones · ' + RED.m + ' reglas · ' + teselas.size + ' imágenes · satélite completo');
        });
    }
    console.log('[arranque] total', total, 'ms · satélite', msTeselas, 'ms');
}
/* ---------- selección y hoja inferior ---------- */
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
    const cat = EST.modelo ? RED.catDeModelo.get(EST.modelo) ?? null : (EST.cat >= 0 ? EST.cat : null);
    if (a.efecto === 2 /* Efecto.Limitada */ && a.maxCat < 4 && cat !== null && cat > a.maxCat)
        return 'La ' + yo + ' está restringida: con la ' + otra + ' en uso solo admite hasta tamaño ' + CATS[a.maxCat] +
            ', y ' + (EST.modelo ? 'el ' + EST.modelo + ' es' : 'buscas') + ' tamaño ' + CATS[cat] + '.';
    return null;
}
/* ---------- la E15: un solo espacio con cinco variantes ---------- */
let e15Directo = false;
/** Qué cierra y qué limita cada variante de la E15, para poder compararlas. */
function e15Efectos(p) {
    const salida = [];
    const n = afectadasDe(p, catAsumida(p), null, salida);
    const cierra = [], limita = [];
    for (let i = 0; i < n; i++) {
        const a = salida[i];
        (esCierre(a.efecto) ? cierra : limita).push(RED.ids[a.psn]);
    }
    return { cierra, limita };
}
function abrirE15() {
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
            if (p === enUso)
                return;
            for (const o of E15IDX)
                EST.seleccion.delete(o);
            e15Directo = true;
            try {
                tocarPosicion(p);
            }
            finally {
                e15Directo = false;
            }
        };
        lista.append(b);
    }
    $('e15Fondo').hidden = false;
}
function tocarPosicion(psn) {
    /* la E15 pregunta cuál de las cinco antes de elegirla */
    if (!e15Directo && E15IDX.includes(psn) && !EST.seleccion.has(psn)) {
        abrirE15();
        return;
    }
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
        /* como en la v1: si el avión elegido no cabe ahí, se avisa */
        if (hayAvion() && !CABEN.has(psn))
            avisar('⚠ La ' + RED.ids[psn] + ' no admite ' +
                (EST.modelo ? 'el ' + EST.modelo : 'categoría ' + CATS[EST.cat]) +
                ': ' + rangoDe(psn) + '. Se elige igual, pero no cierra nada.');
    }
    recalcularAfectadas();
    marcarSucio();
    pintarHoja();
    if (typeof pintarAvion === 'function')
        pintarAvion();
}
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
    const soloUna = [...EST.seleccion];
    const elegidas = soloUna.map((p) => RED.ids[p]).join(', ');
    let cerradas = 0, limitadas = 0;
    for (const [, a] of AFECTADAS)
        esCierre(a.efecto) ? cerradas++ : limitadas++;
    txt('hojaTitulo', (EST.seleccion.size === 1 ? 'Posición ' : 'Posiciones ') + elegidas);
    /* ficha: qué es esa posición y si el avión elegido cabe */
    const ficha = $('hojaFicha');
    if (soloUna.length === 1) {
        const p = soloUna[0];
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
    else
        ficha.hidden = true;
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
        : (a[1].efecto === 1 /* Efecto.Cerrada */ ? -1 : 1));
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
                    : q.efecto === 2 /* Efecto.Limitada */ && q.maxCat < 4 ? 'limita la ' + yo + ' a tamaño ' + CATS[q.maxCat]
                        : 'afecta la ' + yo;
            const porque = mov ? efe.slice(5).trim()
                : 'cuando la ' + RED.ids[q.origen] + ' se ocupa ' + fraseCondicion(q.regla);
            b.innerHTML = `<b>${RED.ids[q.origen]}</b><span>${dice}</span><small>${porque}</small>`;
            b.onclick = () => irA(PX[q.origen], PY[q.origen], Math.max(CAM.k, 1), 420);
            inv.append(b);
        }
    }
    else
        txt('hojaInversoTitulo', '');
}
const TIPO_PUESTO = ['Puesto con puente', 'Puesto remoto', 'Puesto de carga', 'Puesto de mantenimiento', 'Recinto'];
/* ---------- elegir avión ---------- */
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
        const env = FLOTA.enverg[m] || FLOTA.acft[m]?.b;
        b.innerHTML = `<b>${m}</b><small>cat. ${CATS[c]}${env ? ' · ' + env + ' m' : ''}</small>`;
        b.onclick = () => elegirAvion(m, -1);
        cont.append(b);
    }
    for (const b of Array.from(document.querySelectorAll('#catChips button')))
        if (b.dataset.cat)
            b.classList.toggle('on', !EST.modelo && EST.cat === CATS.indexOf(b.dataset.cat));
    txt('avionResumen', hayAvion()
        ? (EST.modelo ? 'El ' + EST.modelo : 'Categoría ' + CATS[EST.cat]) + ' cabe en ' + CABEN.size + ' de ' + RED.n + ' posiciones'
        : 'Elige un avión para ver dónde cabe');
    $('btnAvion').classList.toggle('on', hayAvion());
}
function elegirAvion(modelo, cat) {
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
                ? '⚠ La ' + malas[0] + ' no admite ' + que + ': ' + rangoDe(RED.indice.get(malas[0])) + '.'
                : '⚠ ' + malas.length + ' de las elegidas no admiten ' + que + ': ' + malas.slice(0, 6).join(', ') +
                    (malas.length > 6 ? '…' : '') + '.');
        }
    }
}
/** «admite aviones de tamaño B a D», para los avisos. */
function rangoDe(p) {
    return RED.min[p] === RED.max[p] ? 'admite solo tamaño ' + CATS[RED.max[p]]
        : 'admite de ' + CATS[RED.min[p]] + ' a ' + CATS[RED.max[p]];
}
/* ---------- paneles ---------- */
let periodoActual = null;
function abrirMenu(abrir) {
    $('menu').hidden = !abrir;
    $('btnMenu').classList.toggle('on', abrir);
}
function abrirPanel(abrir) {
    $('panel').hidden = !abrir;
    document.body.classList.toggle('conPanel', abrir);
    document.body.classList.toggle('sinPanel', !abrir);
    if (abrir && periodoActual)
        dibujarCurva(periodoActual);
}
function abrirLinea(abrir) {
    if (abrir && !periodoActual) {
        abrirPanel(true);
        return;
    }
    $('linBar').hidden = !abrir;
    document.body.classList.toggle('conLinea', abrir);
    $('btnLinea').classList.toggle('on', abrir);
    if (!abrir) {
        reproducir(false);
        EST.pasoLinea = -1;
        EST.ocupadas.clear();
        EST.cerradasLinea.clear();
        marcarSucio();
    }
    else
        mostrarPaso(+$('linea').value);
}
/* reproducción de la línea del tiempo */
let reloj = 0;
function reproducir(on) {
    if (reloj) {
        clearInterval(reloj);
        reloj = 0;
    }
    $('linPlay').textContent = on ? '❙❙' : '▶';
    if (!on || !periodoActual)
        return;
    reloj = window.setInterval(() => {
        const b = $('linea');
        let i = +b.value + 1;
        if (i > +b.max)
            i = 0;
        b.value = String(i);
        mostrarPaso(i);
    }, 110);
}
function conectarPaneles() {
    $('btnMenu').onclick = () => abrirMenu(oculto('menu'));
    $('menu').onclick = (e) => { if (e.target === $('menu'))
        abrirMenu(false); };
    $('miPeriodo').onclick = () => { abrirMenu(false); abrirPanel(true); };
    $('miLinea').onclick = () => { abrirMenu(false); abrirLinea(oculto('linBar')); };
    $('miLimpiar').onclick = () => { abrirMenu(false); limpiarSeleccion(); };
    /* elegir avión */
    const abrirAvion = (si) => {
        $('avion').hidden = !si;
        if (si) {
            abrirMenu(false);
            pintarAvion();
        }
    };
    $('btnAvion').onclick = () => abrirAvion(oculto('avion'));
    $('miAvion').onclick = () => abrirAvion(true);
    $('cerrarAvion').onclick = () => abrirAvion(false);
    $('avionBuscar').oninput = () => pintarAvion();
    for (const b of Array.from(document.querySelectorAll('#catChips button')))
        if (b.dataset.cat) {
            const c = CATS.indexOf(b.dataset.cat);
            b.onclick = () => elegirAvion(null, !EST.modelo && EST.cat === c ? -1 : c);
        }
    $('avionNinguno').onclick = () => elegirAvion(null, -1);
    /* ayuda y cuadro de la E15 */
    $('miAyuda').onclick = () => { abrirMenu(false); $('ayudaFondo').hidden = false; };
    $('ayudaCerrar').onclick = () => { $('ayudaFondo').hidden = true; };
    $('ayudaFondo').onclick = (e) => { if (e.target === $('ayudaFondo'))
        $('ayudaFondo').hidden = true; };
    $('e15Cerrar').onclick = () => { $('e15Fondo').hidden = true; };
    $('e15Fondo').onclick = (e) => { if (e.target === $('e15Fondo'))
        $('e15Fondo').hidden = true; };
    /* ver el mapa: acercar, alejar, todo, centrar lo elegido */
    const zoom = (f) => zoomEn(f, innerWidth / 2, innerHeight / 2);
    $('miMas').onclick = () => zoom(1.5);
    $('miMenos').onclick = () => zoom(1 / 1.5);
    $('miTodo').onclick = () => { abrirMenu(false); encuadrar(0, 0, MUNDO.w, MUNDO.h, 40); };
    $('miCentrar').onclick = () => {
        abrirMenu(false);
        const ps = [...EST.seleccion, ...AFECTADAS.keys()];
        if (!ps.length) {
            avisar('Primero elige una posición.');
            return;
        }
        let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
        for (const p of ps) {
            x0 = Math.min(x0, PX[p]);
            x1 = Math.max(x1, PX[p]);
            y0 = Math.min(y0, PY[p]);
            y1 = Math.max(y1, PY[p]);
        }
        encuadrar(x0, y0, x1, y1, 160);
    };
    const atenuar = $('chkAtenuar');
    atenuar.checked = EST.atenuarNoCaben;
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
        if (window.__fondoCam)
            window.__fondoCam();
        marcarSucio();
    };
    $('hojaCerrar').onclick = limpiarSeleccion;
    for (const c of Array.from(document.querySelectorAll('[data-capa]'))) {
        c.onchange = () => {
            EST.capas[c.dataset.capa] = c.checked;
            invalidarFija();
            if (c.dataset.capa === 'fondo') {
                if (window.__fondoCam)
                    window.__fondoCam();
                else
                    ponerTeselas();
            }
            marcarSucio();
        };
    }
    for (const b of Array.from(document.querySelectorAll('#segTamano button'))) {
        b.onclick = () => {
            EST.tamano = b.dataset.tam;
            document.querySelectorAll('#segTamano button').forEach((x) => x.classList.toggle('on', x === b));
            marcarSucio();
        };
    }
    const buscar = $('buscar');
    const irAlTexto = () => {
        const q = buscar.value.trim().toUpperCase();
        const p = RED.indice.get(q);
        if (p === undefined)
            return;
        EST.seleccion.clear();
        EST.seleccion.add(p);
        recalcularAfectadas();
        pintarHoja();
        marcarSucio();
        irA(PX[p], PY[p], Math.max(CAM.k, 1.2), 450);
        buscar.blur();
    };
    buscar.oninput = irAlTexto;
    buscar.onkeydown = (e) => { if (e.key === 'Enter')
        irAlTexto(); };
    $('cerrarPanel').onclick = () => abrirPanel(false);
    $('btnArmar').onclick = () => { void armarPeriodoUI(); };
    $('verEnLinea').onclick = () => { abrirPanel(false); abrirLinea(true); };
    const barra = $('linea');
    barra.oninput = () => { reproducir(false); mostrarPaso(+barra.value); };
    $('linPrev').onclick = () => { reproducir(false); pasoRelativo(-1); };
    $('linNext').onclick = () => { reproducir(false); pasoRelativo(1); };
    $('linPlay').onclick = () => reproducir(!reloj);
    $('linCerrar').onclick = () => abrirLinea(false);
    $('linPico').onclick = () => {
        if (!periodoActual)
            return;
        reproducir(false);
        const i = periodoActual.an.pico.i;
        barra.value = String(i);
        mostrarPaso(i);
    };
    addEventListener('keydown', (ev) => {
        const e = ev;
        if (oculto('linBar') || /input|textarea|select/i.test(e.target.tagName || ''))
            return;
        if (e.key === 'ArrowLeft') {
            reproducir(false);
            pasoRelativo(-1);
            e.preventDefault();
        }
        else if (e.key === 'ArrowRight') {
            reproducir(false);
            pasoRelativo(1);
            e.preventDefault();
        }
        else if (e.key === ' ') {
            reproducir(!reloj);
            e.preventDefault();
        }
    });
    abrirPanel(false);
}
function limpiarSeleccion() {
    EST.seleccion.clear();
    recalcularAfectadas();
    pintarHoja();
    marcarSucio();
}
function pasoRelativo(d) {
    const b = $('linea');
    const i = Math.max(0, Math.min(+b.max, +b.value + d));
    b.value = String(i);
    mostrarPaso(i);
}
async function armarPeriodoUI(silencioso = false) {
    const ini = deISO($('fIni').value);
    const fin = deISO($('fFin').value);
    const nDias = Math.max(1, Math.min(31, Math.round((fin - ini) / 86400) + 1));
    if (!silencioso)
        txt('panelEstado', `Armando ${nDias} ${nDias === 1 ? 'día' : 'días'}…`);
    const t = performance.now();
    const r = await pedir({ tipo: 'periodo', t0: ini, nDias });
    if (r.error) {
        txt('panelEstado', r.error);
        return;
    }
    periodoActual = r;
    const total = Math.round(performance.now() - t);
    txt('panelEstado', `${nDias} ${nDias === 1 ? 'día' : 'días'} · ${r.per.estancias.length} estancias · ` +
        `armado en ${r.msArmar} ms, analizado en ${r.msAnalizar} ms (${total} ms en total)`);
    const barra = $('linea');
    barra.max = String(r.per.n - 1);
    barra.value = String(Math.round(r.per.n / 2));
    if (!oculto('panel'))
        dibujarCurva(r);
    escribirConclusiones(r);
    if (!oculto('linBar'))
        mostrarPaso(+barra.value);
}
function dibujarCurva(r) {
    const c = $('curva');
    const g = c.getContext('2d');
    const dp = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(c.clientWidth * dp);
    c.height = Math.round(c.clientHeight * dp);
    g.setTransform(dp, 0, 0, dp, 0, 0);
    const W = c.clientWidth, H = c.clientHeight;
    g.clearRect(0, 0, W, H);
    const niv = r.per.niveles, dem = r.per.demanda, n = r.per.n;
    const mx = Math.max(1, r.an.picoDemanda.valor, r.an.pico.valor);
    const X = (i) => (i / Math.max(1, n - 1)) * W;
    const Y = (v) => H - (v / mx) * (H - 10);
    g.fillStyle = '#f1f5f9';
    g.fillRect(0, 0, W, H);
    if (r.per.nDias > 1 && r.per.nDias <= 16) {
        g.strokeStyle = '#cbd5e1';
        g.lineWidth = 1;
        g.setLineDash([3, 4]);
        for (let d = 1; d < r.per.nDias; d++) {
            g.beginPath();
            g.moveTo(X(d * r.per.porDia), 0);
            g.lineTo(X(d * r.per.porDia), H);
            g.stroke();
        }
        g.setLineDash([]);
    }
    g.beginPath();
    g.moveTo(0, H);
    for (let i = 0; i < n; i++)
        g.lineTo(X(i), Y(niv[i]));
    g.lineTo(W, H);
    g.closePath();
    g.fillStyle = 'rgba(56,189,248,.45)';
    g.fill();
    g.strokeStyle = '#0284c7';
    g.lineWidth = 1.5;
    g.stroke();
    g.beginPath();
    for (let i = 0; i < n; i++)
        i ? g.lineTo(X(i), Y(dem[i])) : g.moveTo(X(i), Y(dem[i]));
    g.strokeStyle = '#dc2626';
    g.setLineDash([5, 4]);
    g.stroke();
    g.setLineDash([]);
    g.beginPath();
    g.moveTo(0, Y(r.an.utilPax));
    g.lineTo(W, Y(r.an.utilPax));
    g.strokeStyle = '#f59e0b';
    g.setLineDash([6, 5]);
    g.stroke();
    g.setLineDash([]);
    c.onclick = (e) => {
        const rect = c.getBoundingClientRect();
        const i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - rect.left) / rect.width) * (n - 1))));
        $('linea').value = String(i);
        mostrarPaso(i);
    };
}
const horaDe = (r, i) => new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota', weekday: 'short', day: '2-digit', month: 'short',
    hour: '2-digit', minute: '2-digit', hour12: false,
}).format(new Date((r.per.t0 + i * r.per.paso) * 1000));
function escribirConclusiones(r) {
    const an = r.an, per = r.per;
    const f = [];
    f.push(`El máximo del periodo fue de <b>${an.pico.valor} aeronaves en tierra a la vez</b>, el ${horaDe(r, an.pico.i)}: el <b>${Math.round((an.pico.valor / an.aptas) * 100)}%</b> de las ${an.aptas} posiciones utilizables. El mínimo fue ${an.valle.valor} y el promedio ${an.promedio.toFixed(1)}. Con una flota toda tamaño C caben ${an.capacidadPractica} a la vez sin que las restricciones se crucen.`);
    const e = an.porCat[3], ff = an.porCat[4];
    f.push(`Aviones grandes: en el pico hubo <b>${e.valor} tamaño E</b> y <b>${ff.valor} tamaño F</b> a la vez, de ${an.aptasPorCat[3]} y ${an.aptasPorCat[4]} posiciones que los admiten.`);
    if (per.sinPsn)
        f.push(`La demanda llegó a <b>${an.picoDemanda.valor}</b> y la plataforma solo pudo atender <b>${an.pico.valor}</b>: <b>${per.sinPsn} vuelos se quedaron sin posición</b> y faltaron puestos el ${an.pctFalta}% del tiempo, hasta ${an.faltaMax} a la vez.`);
    else
        f.push(`Todos los vuelos encontraron posición: la demanda tocó ${an.picoDemanda.valor} y alcanzó en todo momento.`);
    f.push(`Las restricciones dejan fuera de uso <b>${an.bloqueoProm.toFixed(1)} posiciones en promedio</b> y hasta <b>${an.bloqueoMax.valor}</b> en el momento más apretado: capacidad perdida sin que haya un avión encima.`);
    f.push(`Se usaron <b>${an.usadas}</b> posiciones distintas de ${an.aptas} aptas; ${an.nunca.length} no se usaron nunca. Contacto llegó a ${an.picoContacto} y remotas a ${an.picoRemota}.`);
    $('conclusiones').innerHTML = f.map((t, i) => `<div class="conc"><i>${i + 1}</i><span>${t}</span></div>`).join('');
    const sec = an.porSector.map((s, i) => `<tr><td>${an.sectores[i]}</td><td>${s.valor}</td></tr>`).join('');
    const cat = [0, 1, 2, 3, 4].map((c) => `<tr><td>${CATS[c]}</td><td>${an.porCat[c].valor}</td><td>${an.aptasPorCat[c]}</td></tr>`).join('');
    $('tablas').innerHTML =
        `<table><caption>Pico simultáneo por sector</caption><tbody>${sec}</tbody></table>` +
            `<table><caption>Por tamaño de avión</caption><thead><tr><th>Tamaño</th><th>Pico</th><th>Aptas</th></tr></thead><tbody>${cat}</tbody></table>`;
}
/** Mover la barra del tiempo no calcula nada: los pasos vienen resueltos del hilo. */
function mostrarPaso(i) {
    if (!periodoActual)
        return;
    EST.pasoLinea = i;
    txt('lineaHora', horaDe(periodoActual, i) + ' · ' + periodoActual.per.niveles[i] + ' en tierra');
    const ps = periodoActual.pasos;
    if (!ps)
        return;
    const w = ps.palabras, base = i * w;
    const ocu = new Set(), cer = new Set();
    for (let q = 0; q < RED.n; q++) {
        const bit = 1 << (q & 31), pal = base + (q >> 5);
        if (ps.ocupadas[pal] & bit)
            ocu.add(q);
        else if (ps.cerradas[pal] & bit)
            cer.add(q);
    }
    EST.ocupadas = ocu;
    EST.cerradasLinea = cer;
    marcarE15();
    marcarSucio();
}
