/* Baños, cuartos y tiendas que el inspector revisa, además de la sala o del pasillo (pedido del usuario).
   n = nombre · f = nivel · ida = cómo se entra, desde el pasillo; se sale por el mismo camino · v = punto donde queda revisado. */
const S=(n,f,...ida)=>({n,f,ida,v:ida[ida.length-1]});
/* 4.70, en el orden del recorrido por cada pasillo (de `ANILLO` en revision.js) */
export const PASILLO={
  R2:[S('Baños del pasillo a migración',0,[139,-11.1],[139,-6.7],[142,-6.6],[141.9,-5.2],[142,-1.6]),S('Baño de mujeres del pasillo a migración',0,[138.9,-11.1],[138.9,-6.7],[135.9,-6.7],[135.9,-5.2],[136,-1.6]),
    S('Cuarto de aseo junto a migración',0,[127.5,-11.2],[127.5,.4],[131,.4],[132.6,.2]),S('Oficinas junto a migración',0,[127.4,-11.2],[127.4,2.4],[131,2.4],[135.6,2.6],[138.2,2.4],[139.6,4.4]),S('Hall de ascensor',0,[89.6,-11.2],[89.6,-6.2],[90,-3.4])],
  R1:[S('Depósito',0,[50.9,-11.5],[50.9,-6.4],[53.5,-6.4],[59,-6.3]),S('Cuarto de aseo de la punta',0,[50.8,-11.5],[50.8,-8.6],[48.14,-8.6],[46.9,-8.4],[46.8,-3])],
  L1:[S('Cuarto técnico de la punta',0,[50.85,11.9],[50.85,7.3],[48.14,7.3],[47.2,7.4])],
  L2:[S('Hall de escaleras',0,[80.6,11.3],[80.6,8.3],[80.4,1.7],[83.4,1.6]),S('Cuarto eléctrico',0,[83,11.3],[83,8.3],[82.8,5.4]),S('Oficina de operaciones',0,[85.7,11.3],[85.7,8.3],[86,5.9],[90,5.9])]};
/* al lado de cada sala */
const I=[S('Baño de hombres, lado internacional',1,[45.95,-4.7],[45.95,-2.5],[47.5,-2.4],[52,-2.2]),S('Baño de mujeres, lado internacional',1,[61.45,-4.7],[61.45,-2.5],[59.9,-2.4],[55.5,-2.2]),S('Baño accesible',1,[64.5,-4.7],[64.5,-2.6])];
const N=[S('Baño accesible',1,[64.5,4.1],[64.5,1.4]),S('Baño de hombres, lado nacional',1,[66.25,4.1],[66.25,1.3],[67.8,1.2],[72,1]),S('Baño de mujeres, lado nacional',1,[81.35,4.1],[81.35,1.3],[79.8,1.2],[75.6,1])];
export const SALAS={P:[S('Baño de mujeres de la sala',0,[38.5,2.7],[43.4,2.3],[43.4,3.75],[41.8,3.8],[41.6,5.2],[41.5,8.6]),S('Baño accesible de la sala',0,[38.5,2.6],[43.3,2.2],[47.2,2.1],[47.2,3.8]),S('Baño de hombres de la sala',0,[38.4,2.6],[38.5,-1.75],[43.1,-1.75],[43.1,-3],[41.4,-3.6],[41.3,-8])],22:I,24:I,17:N};
const T=(n,x,z,f,...m)=>S(n,1,[x,f],[x,z],...m);
export const BLOQUE={int:[...I,T('Green Fire Jewelry',101.7,2.6,-2.6),T('Precolombinos La Ermita',104,2.6,-2.6),T('Cocosanta',108.4,1.5,-2.6),T('Bodega',114.4,1.4,-2.6),T('Attenza Duty Free',124.2,3.2,-2.6),T('Bodega',127,4.5,-2.6),T('Almacén Bacatá',131.3,3.4,-2.6),T('Cuarto de aseo',133.8,2.4,-2.6),T('Droguería PURA',136.7,1.8,-2.6),T('Emprende 57',139.35,2.4,-2.6),T('Cuarto técnico',142,2.4,-2.6)],
  nal:[...N,S('Cuarto técnico',1,[98,4.4],[98,2.9],[98,1.7]),T('Travel Market',115.2,7.4,11.6),T('Café Don Pedro',124.7,8.9,11.6),T('The Cookie Company',131.8,8.9,11.6),T('Mundo Delicias',134.8,9,11.6),T('Bodega',136.8,8.6,11.6)]};
const lazo=s=>{const v=s.ida.slice(0,-1).reverse();return [...s.ida.map((p,i)=>[p[0],p[1],s.f,0,i?1:0,i===s.ida.length-1?1:0]),...v.map((p,i)=>[p[0],p[1],s.f,0,i<v.length-1?1:0,0])]};
/* un sitio tras otro: puntos [x,z,nivel,0,angosto,parada] */
export const lazos=L=>L.flatMap(lazo);
/* la ronda que sigue a una sala (`tras`) no repite los baños: ya se revisaron con la sala */
export const sitiosDe=c=>c.bloque?BLOQUE[c.bloque].filter(s=>!c.tras||!/^Baño/.test(s.n)):c.nodos?c.nodos.flatMap(n=>PASILLO[n]||[]):SALAS[c.k]||[];
