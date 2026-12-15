/* Paridad del motor nuevo contra el de la aplicación actual.
   Corre los dos sobre los mismos datos y compara TODAS las combinaciones:
   137 posiciones × (5 categorías + ningún avión) + 137 × 149 modelos.
   Uso: node herramientas/paridad.mjs                                     */
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const R = new URL('..', import.meta.url).pathname;
const V1 = new URL('../../src/js/', import.meta.url).pathname;
const datos = JSON.parse(readFileSync(R + 'datos/reglas.json', 'utf8'));

/* ---------- motor viejo: se le prestan las funciones puras ---------- */
const v1src = readFileSync(V1 + '04-reglas.js', 'utf8');
const corte = v1src.indexOf('/* Estado global */');
const modelGroups = {};
for (const g in datos.models)
  for (const m of datos.models[g]) {
    (modelGroups[m] = modelGroups[m] || []);
    if (!modelGroups[m].includes(g)) modelGroups[m].push(g);
  }
const catOf = (m) => { const g = m && modelGroups[m]; return g && g[0] ? g[0][0] : null; };
const ctx = vm.createContext({
  P: datos.positions, RULES: datos.rules, modelGroups, catOf,
  CATS: ['B', 'C', 'D', 'E', 'F'],
});
vm.runInContext(v1src.slice(0, corte), ctx);

/* ---------- motor nuevo ---------- */
const nucleo = ['10-tipos', '20-red'].map((f) => readFileSync(R + 'build/nucleo/' + f + '.js', 'utf8')).join('\n');
const ctx2 = vm.createContext({});
vm.runInContext(nucleo + '\nvar __red = compilarRed(__datos);', Object.assign(ctx2, { __datos: datos }));

/* ---------- firma comparable ---------- */
function firmaV1(ef) {
  if (ef.isMove) return 'move';
  const h = ef.head || '';
  if (h.startsWith('Bloqueo condicional')) return 'cond';
  if (ef.kind === 'blocked') return 'cerrada';
  const mx = h.match(/^Máximo Cat\. ([B-F])/);
  if (mx) return 'max' + mx[1];
  if (h.startsWith('Restringida')) return 'sinmod';
  if (h === 'Condicionada') return 'libre';
  return 'otro:' + h;
}
const LETRA = ['B', 'C', 'D', 'E', 'F'];
function firmaV2(a) {
  switch (a.efecto) {
    case 1: return 'cerrada';
    case 2: return a.maxCat === 4 ? 'libre' : 'max' + LETRA[a.maxCat];
    case 3: return 'sinmod';
    case 4: return 'move';
    case 5: return 'cond';
    default: return 'ninguno';
  }
}

const ids = Object.keys(datos.positions);
const modelos = [...new Set(Object.values(datos.models).flat())];
let casos = 0, fallos = 0;
const ejemplos = [];

function comparar(id, modelo, cat) {
  casos++;
  const m1 = ctx.computeAffectedFor(id, modelo, cat);
  const esperado = new Map();
  for (const [t, ef] of m1) esperado.set(t, firmaV1(ef));

  const psn = ctx2.__red.indice.get(id);
  const ci = modelo ? (catOf(modelo) ? LETRA.indexOf(catOf(modelo)) : -1)
    : (cat ? LETRA.indexOf(cat) : ctx2.__red.max[psn]);
  const salida = [];
  const n = ctx2.afectadasDe(psn, ci, modelo || null, salida);
  const obtenido = new Map();
  for (let i = 0; i < n; i++) obtenido.set(ctx2.__red.ids[salida[i].psn], firmaV2(salida[i]));

  let igual = esperado.size === obtenido.size;
  if (igual) for (const [t, f] of esperado) if (obtenido.get(t) !== f) { igual = false; break; }
  if (!igual) {
    fallos++;
    if (ejemplos.length < 6)
      ejemplos.push({ psn: id, modelo, cat, viejo: [...esperado], nuevo: [...obtenido] });
  }
}

for (const id of ids) {
  comparar(id, null, null);                       /* sin avión: la mayor categoría que admite */
  for (const c of LETRA) comparar(id, null, c);   /* solo categoría */
}
for (const id of ids) for (const m of modelos) comparar(id, m, null);

console.log('casos comparados:', casos, ' diferencias:', fallos);
for (const e of ejemplos) console.log(JSON.stringify(e));
process.exit(fallos ? 1 : 0);
