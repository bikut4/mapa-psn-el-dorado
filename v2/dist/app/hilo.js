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
/* El hilo de cálculo.

   Aquí dentro no hay pantalla: solo los datos y el núcleo.  La interfaz le pide
   «ármame estos días» y sigue respondiendo mientras tanto; cuando termina, le manda
   la ocupación y el análisis ya resueltos. */
let BANCO = [];
let ultimo = null;
function atender(p) {
    if (p.tipo === 'paso')
        return { tipo: 'paso', id: p.id, i: p.i, ...estadoEnPaso(p.i) };
    if (p.tipo === 'init') {
        const t = Date.now();
        compilarRed(p.reglas);
        compilarTablas(p.sala);
        cargarFlota(p.aerolineas);
        compilarSectores();
        BANCO = p.banco || [];
        return { tipo: 'listo', ms: Date.now() - t, posiciones: RED.n, reglas: RED.m }; /* el id lo pone quien responde */
    }
    if (p.tipo === 'periodo') {
        const t = Date.now();
        const per = armarPeriodo({
            t0: p.t0, nDias: p.nDias,
            vuelos: p.vuelos || null, banco: BANCO,
            modeloDe: modeloDeVuelo,
        });
        if (!per)
            return { tipo: 'periodo', id: p.id, error: 'no hay vuelos para ese periodo' };
        const ta = Date.now();
        const an = analizar(per);
        ultimo = per;
        return {
            tipo: 'periodo', id: p.id,
            per: {
                estancias: per.estancias, niveles: per.niveles, demanda: per.demanda,
                n: per.n, paso: per.paso, t0: per.t0, dias: per.dias,
                sinPsn: per.sinPsn, sinCat: per.sinCat, porDia: per.porDia,
                nDias: per.nDias, fuente: per.fuente,
            },
            an: {
                pico: an.pico, valle: an.valle, promedio: an.promedio,
                picoDemanda: an.picoDemanda, pctFalta: an.pctFalta, faltaMax: an.faltaMax,
                porCat: an.porCat, porSector: an.porSector,
                sectores: SECTORES.map((s) => s.nombre),
                picoContacto: an.picoContacto, picoRemota: an.picoRemota,
                uso: an.uso.slice(0, 14).map((u) => ({ id: RED.ids[u.psn], pasos: u.pasos, vuelos: u.vuelos })),
                usadas: an.usadas, nunca: an.nunca.map((p2) => RED.ids[p2]), aptas: an.aptas,
                utilPax: an.utilPax, utilCarga: an.utilCarga,
                bloqueoProm: an.bloqueoProm, bloqueoMax: an.bloqueoMax,
                capacidadPractica: an.capacidadPractica, pctSobre80: an.pctSobre80,
                aptasPorCat: [0, 1, 2, 3, 4].map((c) => {
                    let n = 0;
                    for (let q = 0; q < RED.n; q++)
                        if (cabe(q, c))
                            n++;
                    return n;
                }),
            },
            /* todos los pasos resueltos de una vez: mover la barra del tiempo no vuelve a calcular */
            pasos: pasosDelPeriodo(per),
            msArmar: ta - t, msAnalizar: Date.now() - ta,
        };
    }
    return { tipo: 'nada' };
}
/**
 * Deja resueltos TODOS los pasos del periodo de una sola pasada: qué está ocupado y qué
 * queda cerrado en cada instante, como mapas de bits.  Así recorrer la línea del tiempo
 * no vuelve a calcular nada, por largo que sea el periodo.
 */
function pasosDelPeriodo(per) {
    const n = RED.n, w = palabras(n), pasos = per.n;
    const ocupadas = new Uint32Array(pasos * w);
    const cerradas = new Uint32Array(pasos * w);
    /* eventos ordenados por paso */
    const entra = Array.from({ length: pasos + 1 }, () => []);
    const sale = Array.from({ length: pasos + 1 }, () => []);
    for (const e of per.estancias) {
        const i0 = Math.max(0, e.i0), i1 = Math.min(pasos, e.i1);
        if (i1 <= i0)
            continue;
        entra[i0].push(e);
        sale[i1].push(e);
    }
    const vivo = new Uint8Array(n);
    const bloqueo = new Int16Array(n);
    for (let i = 0; i < pasos; i++) {
        for (const e of sale[i]) {
            vivo[e.psn] = 0;
            cerradasDe(e.psn, e.cat, bloqueo, -1);
        }
        for (const e of entra[i]) {
            vivo[e.psn] = 1;
            cerradasDe(e.psn, e.cat, bloqueo, 1);
        }
        const base = i * w;
        for (let p = 0; p < n; p++) {
            if (vivo[p])
                ocupadas[base + (p >> 5)] |= 1 << (p & 31);
            else if (bloqueo[p] > 0)
                cerradas[base + (p >> 5)] |= 1 << (p & 31);
        }
    }
    return { palabras: w, ocupadas, cerradas };
}
/** Qué posiciones están ocupadas y cuáles quedan cerradas en un paso. */
function estadoEnPaso(i) {
    if (!ultimo)
        return { ocupadas: [], cerradas: [] };
    const bloqueo = new Int16Array(RED.n);
    const ocupadas = [];
    const dentro = new Uint8Array(RED.n);
    for (const e of ultimo.estancias)
        if (e.i0 <= i && i < e.i1) {
            ocupadas.push(e.psn);
            dentro[e.psn] = 1;
            cerradasDe(e.psn, e.cat, bloqueo, 1);
        }
    const cerradas = [];
    for (let p = 0; p < RED.n; p++)
        if (bloqueo[p] > 0 && !dentro[p])
            cerradas.push(p);
    return { ocupadas, cerradas };
}
/* solo dentro del hilo: en la página no hay que escuchar nada */
if (typeof document === 'undefined' && typeof self !== 'undefined') {
    self.addEventListener('message', (ev) => {
        const p = ev.data;
        if (p.tipo === 'paso') {
            self.postMessage({ tipo: 'paso', id: p.id, i: p.i, ...estadoEnPaso(p.i) });
            return;
        }
        /* la respuesta lleva siempre el número de la petición: la página resuelve por ahí */
        const r = atender(p);
        self.postMessage({ ...r, id: p.id });
    });
}
