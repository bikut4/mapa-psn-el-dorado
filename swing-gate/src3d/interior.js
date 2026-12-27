/* El bloque central de los dos niveles, leído de los planos del 4.70 y del 8.70: baños, ascensores, escaleras, cuartos y tiendas, con
   lo que tienen adentro. Las paredes y los muebles quedan anotados solos para no atravesarlos al caminar.
   Del plano salen paredes, entradas y tamaños. Del directorio de eldorado.aero salen los nombres de las tiendas del muelle B (cerca de
   la B3) y del muelle C. Supuestos: el local exacto de cada tienda, cuál baño es de hombres o de mujeres, cuántos sanitarios hay y
   para qué se usa cada cuarto. */
import * as T from 'three';
/* para ir a un baño: [x, z, nivel] adentro, y nombre */
export const BANOS=[[41.4,-3.6,0,'Baños de la sala C7/B7'],[41.6,5.4,0,'Baños de la sala C7/B7'],[136,-3.5,0,'Baños del pasillo a migración'],[141.8,-3.5,0,'Baños del pasillo a migración'],
  [48.6,-2.2,1,'Baños de la circulación internacional'],[58.8,-2.2,1,'Baños de la circulación internacional'],[68.7,1,1,'Baños de la circulación nacional'],[78.7,1,1,'Baños de la circulación nacional']];
/* puertas de servicio: cerradas para los pasajeros. f = 1 en el 8.70 */
const pt=(x,z,e,n,f=0,a=1.6)=>({x,z,e,a,n,f});
export const SERV={S1:pt(80.6,8.3,'z','el hall de escaleras'),S2:pt(89.6,-6.2,'z','el hall de ascensor'),S3:pt(48.14,-8.6,'x','el cuarto de aseo'),S4:pt(48.14,7.3,'x','el cuarto técnico'),S5:pt(53.5,-6.4,'x','el depósito'),
  S6:pt(85.7,8.3,'z','la oficina de operaciones'),S7:pt(83,8.3,'z','el cuarto eléctrico'),S8:pt(131,.4,'x','el cuarto de aseo'),S9:pt(131,2.5,'x','las oficinas'),
  A9:pt(83.4,-.6,'z','A9',1,2.2),S10:pt(98,2.9,'z','el cuarto técnico',1),S11:pt(114.4,.3,'z','la bodega',1),S12:pt(127,.3,'z','la bodega',1),S13:pt(133.8,.3,'z','el cuarto de aseo',1),S14:pt(142,.3,'z','el cuarto técnico',1),S15:pt(136.8,9.5,'z','la bodega',1),
  A2:pt(119.85,.3,'z','A2',1,2.2),S16:pt(119.85,9.5,'z','el hall de escaleras eléctricas',1,2.2)};
/* nombre de cada lugar: nivel, x0, x1, z0, z1, nombre */
export const LUGARES=[['4',39.6,44,-9.6,-2.3,'Baño de hombres, sala C7/B7'],['4',39.6,44.4,4.4,10,'Baño de mujeres, sala C7/B7'],['4',45.8,48.2,2.8,5.4,'Baño accesible'],['4',45.3,48.2,-9.6,1.3,'Cuarto de aseo'],['4',45.8,48.2,5.4,10,'Cuarto técnico'],['4',53.5,62,-8,-4.6,'Depósito'],
  ['4',134.6,138.3,-5.6,1.3,'Baño de mujeres'],['4',139.5,143.6,-5.6,1.3,'Baño de hombres'],['4',134.6,143.6,-7.7,-5.6,'Entrada a los baños'],['4',132.5,134.6,-7.7,-4.3,'Baño accesible'],['4',131,134.6,-4.3,1.3,'Cuarto de aseo'],['4',131,143.6,1.4,8.4,'Oficinas'],
  ['4',81.6,84.4,2.4,8.3,'Cuarto eléctrico'],['4',87.4,92,2.4,8.3,'Oficina de operaciones'],['4',84.4,92,2.7,8.3,'Oficina de operaciones'],['4',84.4,87.4,-3.8,2.6,'Escalera de servicio'],['4',75.5,84.4,-8,8.3,'Hall de escaleras (servicio)'],['4',88.2,92,-6.2,2.3,'Hall de ascensor (servicio)'],
  ['8',45.1,53.9,-3.6,1,'Baño de hombres, lado internacional'],['8',53.9,62.3,-3.6,1,'Baño de mujeres, lado internacional'],['8',65.4,73.7,-2.3,2.4,'Baño de hombres, lado nacional'],['8',73.7,82.1,-2.3,2.4,'Baño de mujeres, lado nacional'],['8',62.3,65.4,-3.6,2.4,'Baño accesible'],['8',42.2,45.1,-3.6,2.4,'Hall de ascensor'],
  ['8',82.2,84.6,-3.6,2.4,'Paso de servicio A9'],['8',84.6,88,-3.6,2.4,'Escalera de emergencia'],['8',88,91.8,-3.6,2.4,'Hall de ascensor'],['8',95.7,100.4,.3,2.9,'Cuarto técnico'],['8',118.2,121.5,.3,9.5,'Hall de escaleras eléctricas']];
/* tiendas del 8.70: x0, x1, frente, fondo, qué venden, nombre */
export const TIENDAS=[[100.5,102.8,.3,5.6,'joyas','Green Fire Jewelry'],[102.8,105.2,.3,5.6,'arte','Precolombinos La Ermita'],[105.2,110.5,.3,2.8,'arte','Cocosanta'],[121.5,125.2,.3,6.1,'grande','Attenza Duty Free'],[128.9,132.3,.3,6.1,'arte','Almacén Bacatá'],
  [135.3,138.1,.3,4.4,'farma','Droguería PURA'],[138.1,140.6,.3,4.4,'arte','Emprende 57'],[100.5,118.2,9.5,5.9,'grande','Travel Market'],[121.5,125.2,9.5,6.1,'cafe','Café Don Pedro'],[128.9,132.3,9.5,6.1,'cafe','The Cookie Company'],[132.3,135.3,9.5,7.4,'cafe','Mundo Delicias']];
for(const [a,b,f,g,,n] of TIENDAS)LUGARES.push(['8',a,b,Math.min(f,g),Math.max(f,g),n]);

const G=.06;
function util(L,M,v){const U={
  z:(x0,x1,z,h=v-.04)=>L.caja(M.muro,x0,x1,0,h,z-G,z+G),x:(x,z0,z1,h=v-.04)=>L.caja(M.muro,x-G,x+G,0,h,z0,z1),
  /* muro con vano: el dintel queda por encima de la cabeza */
  zv:(x0,x1,z,a,b,y=2.25)=>{U.z(x0,a,z);U.z(b,x1,z);L.caja(M.muro,a,b,y,v-.04,z-G,z+G)},xv:(x,z0,z1,a,b,y=2.25)=>{U.x(x,z0,a);U.x(x,b,z1);L.caja(M.muro,x-G,x+G,y,v-.04,a,b)},
  /* muro con una puerta de servicio */
  zp:(x0,x1,z,id)=>U.zv(x0,x1,z,SERV[id].x-SERV[id].a/2,SERV[id].x+SERV[id].a/2,SERV[id].f?2.65:2.25),xp:(x,z0,z1,id)=>U.xv(x,z0,z1,SERV[id].z-SERV[id].a/2,SERV[id].z+SERV[id].a/2),
  s:(x0,x1,z0,z1)=>{L.caja(M.muro,x0,x1,0,v-.04,z0,z1);L.losa(M.tapa,x0,x1,z0,z1,v-.02)},
  /* c(m, p0,p1, q0,q1, y0,y1): caja a lo largo del eje dado */
  k:eje=>(m,p0,p1,q0,q1,y0,y1)=>{const a=Math.min(q0,q1),b=Math.max(q0,q1);eje==='z'?L.caja(m,a,b,y0,y1,p0,p1):L.caja(m,p0,p1,y0,y1,a,b)},
  /* sanitario mirando hacia (dx,dz) */
  wc(x,z,dx,dz){L.caja(M.base,x-.2-Math.abs(dz)*.02,x+.2,0,.42,z-.2,z+.2);L.caja(M.base,x-dx*.3-(dx?.09:.2),x-dx*.3+(dx?.09:.2),.42,.85,z-dz*.3-(dz?.09:.2),z-dz*.3+(dz?.09:.2))},
  /* fila de cubículos: a lo largo de z (eje 'z') o de x; fondo en q0, frente en q1. Algunas puertas quedan abiertas */
  cub(eje,a,b,q0,q1){const n=Math.round((b-a)/1),d=(b-a)/n,s=Math.sign(q1-q0),c=U.k(eje);
    for(let i=0;i<=n;i++)c(M.tapa,a+i*d-.02,a+i*d+.02,q0,q1,.15,2.05);
    for(let i=0;i<n;i++){const p=a+i*d;c(M.tapa,p,p+.2,q1-.03*s,q1,.15,2.05);if(i%4===1)c(M.madera,p+.2,p+.24,q1,q1-s*(d-.3),.18,1.95);else{c(M.madera,p+.2,p+d-.05,q1-.03*s,q1,.18,1.95);c(M.aluminio,p+d-.17,p+d-.11,q1,q1+s*.03,1,1.12)}
      const m=p+d/2,q=q0+s*.42;eje==='z'?U.wc(q,m,s,0):U.wc(m,q,0,s);c(M.base,p+.06,p+.16,q0+s*.5,q0+s*.62,.65,.77)}},
  /* orinales con división, contra la pared q0 */
  ori(eje,a,b,q0,s){const c=U.k(eje),n=Math.max(1,Math.round((b-a)/.85)),d=(b-a)/n;for(let i=0;i<n;i++){const m=a+(i+.5)*d;c(M.base,m-.18,m+.18,q0,q0+s*.3,.45,1.1);c(M.oscuro,m-.11,m+.11,q0+s*.29,q0+s*.305,.62,.95);c(M.aluminio,m-.05,m+.05,q0,q0+s*.05,1.25,1.35);if(i)c(M.tapa,a+i*d-.015,a+i*d+.015,q0,q0+s*.45,.5,1.4)}},
  /* mesón con lavamanos, grifos, jabón y espejo con luz contra la pared q0 */
  lav(eje,a,b,q0,q1){const s=Math.sign(q1-q0),c=U.k(eje);c(M.oscuro,a,b,q0,q1,.78,.9);c(M.tapa,a,b,q0,q1-s*.14,.45,.78);c(M.espejo,a,b,q0,q0+s*.02,1.1,2.05);c(M.lampara,a,b,q0,q0+s*.05,2.08,2.13);
    for(let p=a+.45;p<b-.2;p+=.9){c(M.base,p-.2,p+.2,q0+s*.08,q1-s*.06,.9,.94);c(M.aluminio,p-.012,p+.012,q0+s*.09,q0+s*.12,.94,1.06);c(M.aluminio,p-.012,p+.012,q0+s*.09,q0+s*.2,1.05,1.07);c(M.oscuro,p+.3,p+.38,q0,q0+s*.1,1.12,1.32)}},
  /* secador de manos y caneca */
  seca(eje,p,q0,s){const c=U.k(eje);c(M.aluminio,p-.15,p+.15,q0,q0+s*.2,1.05,1.4);c(M.aluminio,p-.17,p+.17,q0,q0+s*.3,0,.62);c(M.oscuro,p-.12,p+.12,q0+s*.05,q0+s*.25,.62,.64)},
  /* cambiador de bebés plegable */
  bebe(eje,p,q0,s){const c=U.k(eje);c(M.base,p-.42,p+.42,q0,q0+s*.12,.95,1.4);c(M.base,p-.4,p+.4,q0+s*.12,q0+s*.5,.93,.97)},
  /* cielo del baño con luces: solo se ve desde adentro */
  techo(x0,x1,z0,z1,y=2.75){L.losa(M.azul,x0,x1,z0,z1,y,1.2,true);const zm=(z0+z1)/2;for(let x=x0+.5;x<x1-.9;x+=1.8)L.losa(M.lampara,x,x+1.1,zm-.08,zm+.08,y-.01,1,true)},
  /* piso oscuro y enchape claro del baño */
  piso:(x0,x1,z0,z1)=>L.losa(M.pisob,x0,x1,z0,z1,.012,1.2),
  ench(x0,x1,z0,z1){for(const [a,b,c,d] of [[x0,x1,z0,z0+.01],[x0,x1,z1-.01,z1],[x0,x0+.01,z0,z1],[x1-.01,x1,z0,z1]])L.caja(M.azul,a,b,1.71,2.2,c,d)},
  /* ascensor: caja con puertas de acero en las caras indicadas */
  asc(x0,x1,z0,z1,...caras){U.s(x0,x1,z0,z1);const mz=(z0+z1)/2,mx=(x0+x1)/2;for(const cara of caras){const e=cara[0]==='x',s=cara[1]==='-'?-1:1,q=e?(s<0?x0:x1):(s<0?z0:z1),m=e?mz:mx,c=U.k(e?'z':'x');for(const d of [-1,1])c(M.aluminio,m+(d<0?-.6:.01),m+(d<0?-.01:.6),q+s*.01,q+s*.05,0,2.15);c(M.oscuro,m-.75,m+.75,q,q+s*.06,2.15,2.4);c(M.lampara,m+.72,m+.8,q,q+s*.03,1.05,1.2)}},
  /* muebles de los cuartos */
  est(eje,a,b,q0,s,i0=0){const c=U.k(eje);for(const p of [a,b])c(M.aluminio,p-.02,p+.02,q0,q0+s*.45,0,2);let i=i0;for(const y of [.15,.65,1.15,1.65]){c(M.aluminio,a,b,q0,q0+s*.45,y,y+.03);for(let p=a+.08;p<b-.4;p+=.5)if((++i*7)%5)c([M.caja,M.caja,M.base,M.pc][i%4],p,p+.4,q0+s*.05,q0+s*.4,y+.03,y+.2+(i%3)*.08)}},
  gab(eje,a,b,q0,s){const c=U.k(eje);for(let p=a;p<b-.5;p+=.8){c(M.tapa,p,p+.76,q0,q0+s*.4,.05,2);c(M.oscuro,p+.08,p+.68,q0+s*.4,q0+s*.41,1.35,1.85);c(M.raya,p+.3,p+.46,q0+s*.4,q0+s*.41,1.05,1.2);c(M.aluminio,p+.66,p+.7,q0+s*.4,q0+s*.44,.9,1.05)}},
  aseo(x,z){L.caja(M.pc,x-.25,x+.25,.15,.55,z-.4,z+.1);L.caja(M.raya,x-.22,x+.22,.15,.9,z+.12,z+.4);L.caja(M.aluminio,x-.02,x+.02,.5,1.4,z-.2,z-.16);for(const a of [-.2,.2])for(const b of [-.35,.35])L.caja(M.goma,x+a-.04,x+a+.04,0,.12,z+b-.04,z+b+.04)},
  /* escritorio con pantalla y silla; s = de qué lado se sienta */
  mesa(x,z,s){L.caja(M.veta,x-.7,x+.7,.72,.76,z-.35,z+.35);for(const a of [-.66,.62])L.caja(M.aluminio,x+a,x+a+.04,0,.72,z-.3,z+.3);L.caja(M.oscuro,x-.28,x+.28,.86,1.2,z-s*.16-.015,z-s*.16+.015);L.caja(M.oscuro,x-.04,x+.04,.76,.88,z-s*.16-.03,z-s*.16+.03);L.caja(M.silla,x-.24,x+.24,.42,.48,z+s*.75-.24,z+s*.75+.24);L.caja(M.silla,x-.24,x+.24,.48,1,z+s*.99-.03,z+s*.99+.03);L.caja(M.aluminio,x-.03,x+.03,0,.42,z+s*.75-.03,z+s*.75+.03)},
  /* escalones que bajan o suben por dentro de la caja de la escalera */
  gradas(x0,x1,z0,z1,y0,y1){const n=14;for(let i=0;i<n;i++)L.caja(M.tapa,x0,x1,Math.max(0,y0+(y1-y0)*i/n-.12),y0+(y1-y0)*(i+1)/n,z0+(z1-z0)*i/n,z0+(z1-z0)*(i+1)/n);L.caja(M.aluminio,x1,x1+.05,.9,.96,Math.min(z0,z1),Math.max(z0,z1))}};return U}

/* letreros colgados: texto, x, y, z, hacia dónde miran */
const AZUL=/^(Baños|Hombres|Mujeres|Accesible)$/;
function letras(G0,letrero,L){const mem={};for(const [t,x,y,z,g,w=1.7,col] of L){const m=mem[t]=mem[t]||new T.MeshBasicMaterial({map:letrero(t,col||(AZUL.test(t)?'#1457b8':'#374151'),'#fff',256,64),toneMapped:false,side:T.DoubleSide});const p=new T.Mesh(new T.PlaneGeometry(w,w/4),m);p.position.set(x,y,z);p.rotation.y=g;G0.add(p)}}
const rotServ=(R,f)=>{for(const id in SERV){const d=SERV[id];if(d.f!==f||id==='A9'||id==='A2'||id==='S16')continue;const t=/ascensor/.test(d.n)?'Ascensor':/escaleras/.test(d.n)?'Escaleras':'Solo personal',o=.12,y=f?2.92:2.62;if(d.e==='z'){const s=d.z>5?1:id==='S10'?1:-1;R.push([t,d.x,y,d.z+s*o,s>0?0:Math.PI,1.1])}else{const s=d.x<50?1:-1;R.push([t,d.x+s*o,y,d.z,s*Math.PI/2,1.1])}}};

export function interior47(L,M,v,letrero,G0){const U=util(L,M,v),R=[];
  /* ---- junto a la sala C7/B7: 39,6 a 48,2 ---- */
  for(const z of [-9.6,10])U.z(36.95,48.2,z);U.xv(48.14,-9.6,2.8,SERV.S3.z-.8,SERV.S3.z+.8);U.xp(48.14,2.8,10,'S4');U.x(39.6,-9.6,-2.3);U.x(39.6,3.1,10);U.asc(39.8,42.5,-1.2,1.65,'x-');
  /* hombres */
  U.piso(39.66,43.95,-9.54,-2.36);U.techo(39.6,44,-9.6,-2.3);U.zv(39.6,44,-2.3,42.45,43.75);U.lav('z',-9.2,-5.2,39.66,40.2);U.seca('z',-4.6,39.66,1);U.cub('z',-9.5,-6.5,43.95,42.5);U.ori('z',-6.3,-3.8,43.95,-1);U.ench(39.66,43.95,-9.54,-2.36);
  /* mujeres */
  U.piso(39.66,44.35,3.16,9.94);U.techo(39.6,44.4,3.1,10);U.z(39.6,42.7,3.1);U.zv(39.6,44.4,4.4,41,42.5);U.lav('z',5.9,8.7,39.66,40.2);U.bebe('z',9.3,39.66,1);U.seca('z',5.3,39.66,1);U.cub('z',5.2,9.9,44.35,42.9);U.ench(39.66,44.35,4.46,9.94);
  U.s(44,45.3,-9.54,1.3);U.z(45.3,48.1,1.27); /* ducto y cuarto de aseo */
  U.est('z',-7,-4.6,45.36,1);U.est('z',-4.4,-2,45.36,1,3);U.aseo(46.1,-.2);U.aseo(47.3,.5);U.gab('x',45.5,47.2,-9.54,1);L.caja(M.base,47.5,48.05,.3,.85,-1.9,-1.2);
  U.s(44.4,45.8,2.8,9.94);U.zv(45.8,48.1,2.8,46.6,47.8);U.z(45.8,48.1,5.42);U.piso(45.8,48.08,2.8,5.36);U.wc(46.4,4.9,0,-1);U.lav('x',47.2,47.9,5.34,4.95);for(const x of [46,46.9])L.caja(M.aluminio,x-.02,x+.02,.75,.8,4.5,5.3);
  U.gab('x',45.9,48,9.94,-1);U.gab('z',5.55,6.4,45.86,1);
  /* ---- núcleo: 53,5 a 92 ---- */
  U.xp(53.5,-8,-4.6,'S5');U.z(53.5,62,-8);U.z(53.5,62,-4.6);U.x(62,-8,-4.6);U.est('x',55.2,58.2,-7.94,1);U.est('x',58.6,61.6,-7.94,1,2);U.est('x',55.4,58.4,-4.66,-1,4);for(const x of [59.4,60.6])L.caja(M.caja,x,x+.9,0,.8,-5.6,-4.8);
  U.s(53.5,75.5,-4.54,8.3);U.s(62.06,75.5,-8,-4.54);
  U.z(75.5,84.4,-8);U.zp(75.5,81.6,8.3,'S1');U.zp(81.6,84.4,8.3,'S7');for(const z of [-3.9,4.3])L.cil(M.col,78.6,z,.3,0,v,14);
  U.x(81.6,2.4,8.3);U.z(81.6,84.4,2.4);U.gab('z',2.6,7,84.3,-1);U.est('z',2.6,4.4,81.66,1);
  /* caja de la escalera, con entrada desde el hall */
  U.x(84.4,-8,.9);U.x(84.4,2.4,8.3);L.caja(M.muro,84.34,84.46,2.25,v-.04,.9,2.4);U.s(84.4,88.2,-8,-3.8);U.x(87.4,-3.8,2.6);U.z(84.4,92,2.6);U.gradas(84.5,85.85,.8,-3.7,0,3);U.gradas(86,87.3,-3.7,.8,3,4.6);U.s(87.46,88.2,-3.8,2.5);
  U.zp(88.2,92,-6.2,'S2');U.x(91.94,-6.2,8.3);U.asc(89.3,91.6,-2,1,'z-');U.z(88.2,91.9,1.6);
  U.zp(84.4,92,8.3,'S6');U.mesa(88.6,4,1);U.mesa(90.4,4,1);U.gab('z',5.6,8,91.88,-1);U.est('x',87.6,89.4,8.24,-1);L.caja(M.oscuro,86.6,89,1.4,2.15,2.68,2.72);
  /* ---- junto a migración: 131 a 143,6 ---- */
  U.zv(131,143.6,-7.7,138.1,139.9);U.xv(134.6,-7.7,-4.3,-7.3,-6);U.piso(132.5,134.54,-7.64,-4.36);U.wc(133.1,-5,0,-1);U.lav('x',133.6,134.4,-4.36,-4.75);U.s(131,132.5,-7.64,-4.24);U.z(132.5,134.6,-4.3);
  U.piso(134.66,143.54,-7.64,1.24);U.techo(134.66,143.6,-7.7,1.3);U.zv(134.6,138.2,-5.6,135.2,136.6);U.x(134.66,-5.6,1.3);U.lav('z',-3.8,-.6,134.72,135.2);U.bebe('z',.4,134.72,1);U.cub('z',-4.6,1.2,138.2,136.85);U.ench(134.72,138.14,-5.54,1.24);U.seca('z',-4.6,134.72,1);
  U.s(138.2,139.6,-5.6,1.3);U.zv(139.6,143.6,-5.6,141.2,142.6);U.ori('z',-4.6,-2.1,139.6,1);U.cub('z',-1.9,1.2,139.6,140.95);U.lav('z',-3.8,.2,143.5,143.05);U.seca('z',-4.5,143.5,-1);U.ench(139.66,143.54,-5.54,1.24);
  U.xp(131,-4.3,1.3,'S8');U.est('x',131.4,134.2,-4.24,1);U.aseo(133.9,-2.6);U.aseo(133.9,-1.2);L.caja(M.base,133.9,134.5,.3,.85,.2,.8);
  U.z(131,143.6,1.36);U.xp(131,1.4,3.5,'S9');U.z(131,133,3.5);U.x(133,3.5,6.1);U.z(133,138.2,6.1);U.s(131,133,3.56,8.5);U.s(133,138.2,6.16,8.5);U.xv(138.2,1.4,6.1,1.6,3.1);U.x(138.2,6.1,8.5);
  U.mesa(135,5.3,-1);U.mesa(136.9,5.3,-1);U.gab('x',133.6,136.8,1.42,1);U.z(138.2,143.6,8.44);U.mesa(140.4,6.4,-1);U.mesa(142.3,6.4,-1);U.est('x',138.6,143.2,8.38,-1);L.caja(M.veta,140,142.4,.7,.75,2.2,3.2);for(const x of [140.4,141.2,142])for(const z of [1.85,3.55])L.caja(M.silla,x-.22,x+.22,0,.46,z-.2,z+.2);
  U.x(143.6,-7.7,8.5);U.s(143.66,150,-7.7,8.5);
  R.push(['Hombres',43.1,2.5,-2.18,0,1.15],['Mujeres',41.75,2.5,4.3,Math.PI,1.15],['Baños',39.5,2.45,-1.75,-Math.PI/2,1.05],['Baños',39.5,2.45,2.4,-Math.PI/2,1.3],['Accesible',47.2,2.5,2.7,Math.PI,1],['Ascensor',39.72,2.62,.22,-Math.PI/2,1.4],['Baños',139,2.55,-7.8,Math.PI,1.7],['Mujeres',135.9,2.5,-5.7,Math.PI,1.15],['Hombres',141.9,2.5,-5.7,Math.PI,1.15],['Accesible',134.72,2.5,-6.65,Math.PI/2,1]);
  rotServ(R,0);letras(G0,letrero,R)}

export function interior87(L,M,v,letrero,G0){const U=util(L,M,v),N=-3.6,S=2.4,C=-.6,R=[];
  /* hall de ascensor de cada extremo: el plano lo parte en dos, uno para cada circulación */
  const hall=(x0,x1,a,b,va,vb)=>{U.x(x0,N,S);U.x(x1,N,S);U.asc(a,b,-1.9,.7,'z-','z+');U.zv(x0,x1,N,va,vb);U.zv(x0,x1,S,va,vb);if(a-x0>.1)U.z(x0,a,C);if(x1-b>.1)U.z(b,x1,C);R.push(['Ascensor',(va+vb)/2,2.6,N-.1,Math.PI,1.2],['Ascensor',(va+vb)/2,2.6,S+.1,0,1.2])};
  hall(39.7,45.1,39.8,42.2,43.2,44.7);hall(88,91.8,89.3,91.7,88.3,89.8);
  /* baños: el bloque de 45 a 62 da solo a la circulación internacional y el de 65 a 82 solo a la nacional. Cada uno tiene un baño en
     cada extremo, con su entrada, y el ducto por detrás */
  const banos=(e0,e1,s)=>{const f=s<0?N:S,o=s<0?S:N,q=C+s*.1,b=C-s*1.4,m=(e0+e1)/2,A=(x0,x1)=>[x0,x1,Math.min(f,b),Math.max(f,b)];
    U.z(e0,e1,o);U.x(e0,N,S);U.x(e1,N,S);L.caja(M.muro,e0,e1,0,v-.04,Math.min(o,b),Math.max(o,b));U.x(m,Math.min(f,b),Math.max(f,b));U.piso(...A(e0,e1));U.techo(...A(e0,e1));
    for(const [d,x0,ti] of [[1,e0,'Hombres'],[-1,e1,'Mujeres']]){const c=x0+d*1.7,X=(p,r)=>[Math.min(p,r),Math.max(p,r)],fin=m-d*.06,z=(p,r)=>X(f-s*p,f-s*r);
      U.zv(...X(x0,c),f,...X(x0+d*.2,x0+d*1.5));U.z(...X(c,m),f);U.xv(c,Math.min(f,b),Math.max(f,b),...z(.45,1.75));L.caja(M.muro,...X(x0,c),0,v-.04,...X(q-s*.2,b)); /* antesala: desde afuera no se ve el baño */
      U.lav('x',...X(c+d*1.9,fin-d*1.1),f-s*.07,f-s*.5);U.seca('x',c+d*1.45,f-s*.07,-s);
      if(ti==='Hombres'){U.ori('x',...X(c+d*.3,c+d*2.9),b+s*.02,s);U.cub('x',...X(c+d*3.1,fin),b,q)}else{U.cub('x',...X(c+d*.1,fin),b,q);U.bebe('x',fin-d*.55,f-s*.07,-s)}
      U.ench(...X(c+d*.06,fin),Math.min(f-s*.06,b),Math.max(f-s*.06,b));R.push([ti,x0+d*.85,2.6,f+s*.1,s<0?Math.PI:0,1.3])}};
  banos(45.1,62.3,-1);banos(65.4,82.2,1);
  /* baños accesibles, uno para cada lado */
  U.zv(62.3,65.4,N,63.9,65.1);U.zv(62.3,65.4,S,63.9,65.1);U.z(62.3,65.4,C);U.piso(62.36,65.34,N,S);U.techo(62.3,65.4,N,S);for(const [z,d] of [[-1.1,-1],[-.1,1]]){U.wc(62.9,z,0,d);U.lav('x',63.8,64.7,C+d*.07,C+d*.45);for(const x of [62.45,63.4])L.caja(M.aluminio,x-.02,x+.02,.75,.8,C+d*.1,C+d*.9)}
  /* paso A9 y escalera de emergencia */
  U.x(84.6,N,S);U.x(82.26,N,S);U.zv(82.2,84.6,C,82.3,84.5,2.65);for(const z of [N,S])U.zv(84.6,88,z,85.5,87.1);U.gradas(84.7,86.2,-2.2,1,0,2.7);L.caja(M.muro,86.26,88,0,v-.04,-2.2,1);R.push(['Escaleras',86.3,2.6,N-.1,Math.PI,1.2],['Escaleras',86.3,2.6,S+.1,0,1.2]);
  /* ---- zona comercial: 95,7 a 143,5 ---- */
  const F0=.3,F1=9.5;
  U.zp(95.7,100.4,2.9,'S10');U.z(95.7,100.4,F0);U.x(95.7,F0,2.9);U.gab('x',95.9,97,F0+.06,1);U.gab('x',98.8,100.3,F0+.06,1);
  for(const [a,b,c,d] of [[95.7,118.2,F0,2.9],[100.5,118.2,2.9,F1],[121.5,132.3,F0,F1],[132.3,143.5,F0,4.5],[132.3,138.3,4.5,F1]])L.losa(M.base,a,b,c,d,2.99,3.6,true); /* solo se ve desde adentro: desde arriba se ven las tiendas */
  /* escaleras eléctricas, con entrada por el hall de A2 */
  U.z(105.2,118.2,2.88);U.z(100.5,118.2,5.78);U.x(105.2,2.8,5.8);U.zv(118.2,121.5,F0,118.75,120.95,2.65);U.zv(118.2,121.5,F1,118.75,120.95,2.65);U.x(118.2,F0,2.9);U.x(118.2,5.8,F1);
  for(const z of [3.6,5]){L.caja(M.goma,105.4,117.4,.02,.07,z-.5,z+.5);for(let x=105.5;x<117.3;x+=.4)L.caja(M.aluminio,x,x+.03,.07,.09,z-.5,z+.5);for(const d of [-.58,.58]){L.caja(M.aluminio,105.4,117.4,0,.9,z+d-.05,z+d+.05);L.caja(M.goma,105.4,117.5,.9,.98,z+d-.07,z+d+.07)}L.caja(M.raya,117.4,117.7,.01,.03,z-.5,z+.5)}
  /* bodegas y cuartos entre las tiendas */
  const bod=(id,x0,x1,b,s)=>{const f=SERV[id].z;U.zp(x0,x1,f,id);U.z(x0,x1,b);U.x(x0,Math.min(f,b),Math.max(f,b));U.x(x1,Math.min(f,b),Math.max(f,b));if(s==='aseo'){U.aseo(x0+.5,b-Math.sign(b-f)*.7);U.est('x',x0+1.1,x1-.2,b-Math.sign(b-f)*.06,-Math.sign(b-f))}else if(s==='gab')U.gab('x',x0+.15,x1-.1,b-Math.sign(b-f)*.06,-Math.sign(b-f));else{U.est('x',x0+.2,x1-.2,b-Math.sign(b-f)*.06,-Math.sign(b-f));if(Math.abs(b-f)>5){U.est('z',Math.min(f,b)+2,Math.max(f,b)-.6,x0+.06,1,2);U.est('z',Math.min(f,b)+2,Math.max(f,b)-.6,x1-.06,-1,5)}}};
  bod('S11',110.5,118.2,2.8);bod('S12',125.2,128.9,F1-.06);U.z(125.2,128.9,F1);bod('S13',132.3,135.3,4.4,'aseo');bod('S14',140.6,143.5,4.4,'gab');bod('S15',135.3,138.3,7.4);U.s(132.3,138.3,4.5,7.34);
  for(const t of TIENDAS)tienda(...t);
  function tienda(x0,x1,f,b,tipo,nom){const s=Math.sign(b-f),h=Math.abs(b-f),w=x1-x0,z=p=>f+s*p,c=(m,a,d,y0,y1,p,q)=>L.caja(m,a,d,y0,y1,Math.min(z(p),z(q)),Math.max(z(p),z(q)));
    for(const x of [x0,x1])U.x(x,Math.min(f,b),Math.max(f,b),3);U.z(x0,x1,b-s*.06,3);c(M.oscuro,x0+.06,x1-.06,2.4,3,-.02,.12);c(M.lampara,x0+.2,x1-.2,2.36,2.4,0,.06);L.losa(tipo==='cafe'?M.pisob:M.veta,x0+.06,x1-.06,Math.min(f,b),Math.max(f,b),.011,1.6);
    for(let p=1;p<h-.4;p+=1.5)L.losa(M.lampara,x0+.5,x1-.5,Math.min(z(p),z(p+.25)),Math.max(z(p),z(p+.25)),2.96,1,true);
    const COL={joyas:'#0f6b4a',arte:'#8a3f1d',grande:'#1b2a4a',farma:'#13795b',cafe:'#5b2f1a'};R.push([nom,(x0+x1)/2,2.7,f-s*.05,s>0?Math.PI:0,Math.min(2.4,w-.2),COL[tipo]]);
    const P=[M.pa,M.pb,M.pc,M.base,M.caja],prod=(a,d,p,q,y,al,i)=>{for(let x=a+.06;x<d-.2;x+=.3)if((++i*5)%7)c(P[(i*3+Math.round(y*5))%5],x,x+.2,y,y+al*(.7+(i%3)*.15),p,q);return i};
    const pared=(a,d)=>{for(let y=.2;y<2.1;y+=.45){c(M.veta,a,d,y,y+.03,h-.42,h-.08);prod(a,d,h-.36,h-.14,y+.03,.3,Math.round(y*9))}};
    const lado=(x,d,p0,p1)=>{for(let y=.2;y<2.1;y+=.45){const a=Math.min(x,x+d*.3),e=Math.max(x,x+d*.3);c(M.veta,a,e,y,y+.03,p0,p1);let i=Math.round(y*7);for(let p=p0+.08;p<p1-.2;p+=.34)if((++i*5)%6)c(P[(i*2)%5],a+.05,e-.05,y+.03,y+.2+(i%3)*.06,p,p+.22)}};
    const vit=(a,d,p,q)=>{c(M.oscuro,a,d,0,.8,p,q);c(M.vsala,a,d,.8,1.1,p,q);prod(a,d,p+.1,q-.1,.81,.1,3)};
    const caja=(a,p)=>{c(M.madera,a,a+1.1,0,1.02,p,p+.5);c(M.base,a-.03,a+1.13,1.02,1.06,p-.03,p+.53);c(M.oscuro,a+.4,a+.75,1.06,1.36,p+.3,p+.34)};
    if(tipo==='cafe'){const B=Math.min(h-1.15,1.25);c(M.madera,x0+.1,x1-.9,0,1.05,B,B+.5);c(M.base,x0+.1,x1-.86,1.05,1.1,B-.04,B+.54);c(M.vsala,x0+.3,x0+1.6,1.1,1.45,B+.05,B+.45);prod(x0+.35,x0+1.55,B+.1,B+.4,1.11,.14,2);c(M.oscuro,x1-1.75,x1-1.4,1.1,1.42,B+.1,B+.14);
      c(M.tapa,x0+.1,x1-.1,0,.92,h-.55,h-.08);c(M.aluminio,x0+.4,x0+1.1,.92,1.4,h-.5,h-.12);c(M.oscuro,x0+1.4,x0+1.75,.92,1.35,h-.45,h-.12);c(M.pizarra,x0+.2,x1-.2,1.65,2.3,h-.1,h-.07);for(let q=0;q<4;q++)c(M.lampara,x0+.35+q*.75,x0+.8+q*.75,1.95,1.98,h-.11,h-.1);
      if(h>3){for(const x of [x0+.6,x0+1.4])if(B>1.1&&x1-x0>3.1){L.cil(M.aluminio,x,z(.6),.03,0,.68,8);L.cil(M.aluminio,x,z(.6),.16,0,.03,10);L.cil(M.oscuro,x,z(.6),.17,.68,.74,12)}}}
    else if(tipo==='joyas'){lado(x0+.08,1,1.4,h-.5);vit(x1-.6,x1-.1,.7,h-1.2);pared(x0+.45,x1-.15)}
    else if(tipo==='farma'){pared(x0+.15,x1-.15);lado(x0+.08,1,.5,h-1.6);lado(x1-.08,-1,.5,h-1.6);caja(x0+.5,h-1.35);c(M.lampara,x1-.5,x1-.42,1.95,2.25,-.05,-.03);c(M.lampara,x1-.61,x1-.31,2.06,2.14,-.05,-.03)}
    else if(tipo==='grande'){pared(x0+.15,x1-.15);lado(x0+.08,1,.5,h-.6);if(w>8){lado(x1-.08,-1,.5,h-.6);for(let x=x0+1.6;x<x1-4;x+=3.2)for(const p of [.7,1.9]){c(M.veta,x,x+1.9,.1,.95,p,p+.55);c(M.veta,x+.1,x+1.8,1.25,1.28,p+.1,p+.45);prod(x+.1,x+1.8,p+.08,p+.47,.95,.24,x|0);prod(x+.15,x+1.75,p+.12,p+.43,1.28,.2,(x|0)+2)}caja(x1-2.6,.6);caja(x1-2.6,1.9)}
      else{vit(x0+1.5,x0+2.1,1.2,h-1.6);caja(x1-1.25,h-1.2);lado(x1-.08,-1,.5,h-1.6)}}
    else{pared(x0+.15,x1-.15);if(h>3){lado(x0+.08,1,.5,h-.6);if(w>3)vit(x0+1.4,x0+1.95,1.3,h-1.8);else lado(x1-.08,-1,.5,h-1.8);if(w>3)caja(x1-1.2,h-1.3)}else{vit(x0+1,x0+2.3,.55,.95);caja(x1-1.25,.7)}}}
  R.push(['Accesible',64.5,2.6,N-.1,Math.PI,1.1],['Accesible',64.5,2.6,S+.1,0,1.1]);rotServ(R,1);letras(G0,letrero,R)}
