/* El bloque interno de los dos niveles, leído de los planos del 4.70 y del 8.70: baños, ascensores, escaleras, cuartos y locales.
   Las paredes quedan anotadas solas para no atravesarlas al caminar. Supuestos: cuántos sanitarios hay, cuál baño es de hombres o de
   mujeres (el plano no lo dice, por eso el letrero solo dice «Baños») y qué hay en cada local. */
import * as T from 'three';
/* para ir a un baño: [x, z, nivel] adentro, y nombre */
export const BANOS=[[41.4,-3.6,0,'Baños de la sala C7/B7'],[41.6,5.4,0,'Baños de la sala C7/B7'],[136,-3.5,0,'Baños del pasillo a migración'],[141.8,-3.5,0,'Baños del pasillo a migración'],
  [48,-2.5,1,'Baños de la circulación internacional'],[48,1.4,1,'Baños de la circulación nacional'],[68.2,-2.5,1,'Baños de la circulación internacional'],[68.2,1.4,1,'Baños de la circulación nacional']];
/* puertas de servicio del 4.70: cerradas para los pasajeros */
export const SERV={S1:{x:81.5,z:8.3,e:'z',a:1.7,n:'Hall de escaleras'},S2:{x:89.6,z:-6.2,e:'z',a:1.7,n:'Hall de ascensor'}};

const G=.06;
function util(L,M,v){const U={
  z:(x0,x1,z,h=v-.04)=>L.caja(M.muro,x0,x1,0,h,z-G,z+G),x:(x,z0,z1,h=v-.04)=>L.caja(M.muro,x-G,x+G,0,h,z0,z1),
  /* muro con vano: el dintel queda por encima de la cabeza */
  zv:(x0,x1,z,a,b)=>{U.z(x0,a,z);U.z(b,x1,z);L.caja(M.muro,a,b,2.25,v-.04,z-G,z+G)},xv:(x,z0,z1,a,b)=>{U.x(x,z0,a);U.x(x,b,z1);L.caja(M.muro,x-G,x+G,2.25,v-.04,a,b)},
  s:(x0,x1,z0,z1)=>{L.caja(M.muro,x0,x1,0,v-.04,z0,z1);L.losa(M.tapa,x0,x1,z0,z1,v-.02)},
  /* sanitario mirando hacia (dx,dz) */
  wc(x,z,dx,dz){L.caja(M.base,x-.2-Math.abs(dz)*.02,x+.2,0,.42,z-.2,z+.2);L.caja(M.base,x-dx*.3-(dx?.09:.2),x-dx*.3+(dx?.09:.2),.42,.85,z-dz*.3-(dz?.09:.2),z-dz*.3+(dz?.09:.2))},
  /* fila de cubículos: a lo largo de z (eje 'z') o de x; fondo en q0, frente en q1 */
  cub(eje,a,b,q0,q1){const n=Math.round((b-a)/1),d=(b-a)/n,s=Math.sign(q1-q0),c=(p0,p1,q2,q3,y0,y1,m)=>eje==='z'?L.caja(m,Math.min(q2,q3),Math.max(q2,q3),y0,y1,p0,p1):L.caja(m,p0,p1,y0,y1,Math.min(q2,q3),Math.max(q2,q3));
    for(let i=0;i<=n;i++)c(a+i*d-.02,a+i*d+.02,q0,q1,.15,2.05,M.tapa);
    for(let i=0;i<n;i++){const p=a+i*d;c(p,p+.2,q1-.03,q1,.15,2.05,M.tapa);c(p+.2,p+d-.05,q1-.03,q1,.18,1.95,i%3===1?M.puente:M.madera);const m=p+d/2,q=q0+s*.42;eje==='z'?U.wc(q,m,s,0):U.wc(m,q,0,s)}},
  /* mesón con lavamanos y espejo contra la pared q0 */
  lav(eje,a,b,q0,q1){const s=Math.sign(q1-q0),c=(p0,p1,q2,q3,y0,y1,m)=>eje==='z'?L.caja(m,Math.min(q2,q3),Math.max(q2,q3),y0,y1,p0,p1):L.caja(m,p0,p1,y0,y1,Math.min(q2,q3),Math.max(q2,q3));
    c(a,b,q0,q1,.78,.9,M.oscuro);c(a,b,q0,q0+s*.02,1.1,2.05,M.espejo);for(let p=a+.45;p<b-.2;p+=.9){c(p-.2,p+.2,q0+s*.08,q1-s*.06,.9,.94,M.base);c(p-.012,p+.012,q0+s*.09,q0+s*.12,.94,1.06,M.aluminio);c(p-.012,p+.012,q0+s*.09,q0+s*.2,1.05,1.07,M.aluminio)}},
  /* ascensor: caja con puertas de acero hacia la cara indicada */
  asc(x0,x1,z0,z1,cara){U.s(x0,x1,z0,z1);const m=(z0+z1)/2;if(cara==='x-'||cara==='x+'){const x=cara==='x-'?x0-.03:x1+.03;for(const d of [-1,1])L.caja(M.aluminio,x-.02,x+.02,0,2.15,m+(d<0?-.6:.01),m+(d<0?-.01:.6));L.caja(M.oscuro,x-.03,x+.03,2.15,2.4,m-.75,m+.75)}},
  puerta(x,z,eje){eje==='z'?L.caja(M.oscuro,x-.5,x+.5,0,2.1,z-.09,z+.09):L.caja(M.oscuro,x-.09,x+.09,0,2.1,z-.5,z+.5)}};return U}

/* letreros colgados: texto, x, y, z, hacia dónde miran */
function letras(G0,letrero,L){const mem={};for(const [t,x,y,z,g,w=1.7] of L){const m=mem[t]=mem[t]||new T.MeshBasicMaterial({map:letrero(t,t==='Baños'?'#1457b8':t==='Comercio'?'#7c5a1e':'#374151','#fff',256,64),toneMapped:false,side:T.DoubleSide});const p=new T.Mesh(new T.PlaneGeometry(w,w/4),m);p.position.set(x,y,z);p.rotation.y=g;G0.add(p)}}

export function interior47(L,M,v,letrero,G0){const U=util(L,M,v);
  /* ---- junto a la sala C7/B7: 39,6 a 48,2 ---- */
  for(const z of [-9.6,10])U.z(36.95,48.2,z);U.x(48.14,-9.6,10);U.x(39.6,-9.6,-2.3);U.x(39.6,3.1,10);
  U.s(44,48.08,-9.54,1.3);U.asc(39.8,42.5,-1.2,1.65,'x-');U.puerta(48.2,-8.7,'x');U.puerta(48.2,7.2,'x');
  U.zv(39.6,44,-2.3,42.45,43.75);U.lav('z',-9.2,-4.6,39.66,40.2);U.cub('z',-9.5,-3.9,43.95,42.5);
  U.z(39.6,42.7,3.1);U.zv(39.6,44.4,4.4,41,42.5);U.lav('z',5.9,9.8,39.66,40.2);U.cub('z',5.2,9.9,44.35,42.9);
  U.s(44.4,45.8,2.8,9.94);U.s(45.8,48.08,5.4,9.94);U.zv(45.8,48.1,2.8,46.6,47.8);U.wc(46.4,4.9,0,-1);U.lav('x',47.2,47.9,5.34,4.95);
  /* ---- núcleo: 53,5 a 92 ---- */
  U.s(53.5,75.5,-8,8.3);U.puerta(53.5,-7,'x');
  U.z(75.5,84.4,-8);U.zv(75.5,84.4,8.3,SERV.S1.x-.85,SERV.S1.x+.85);U.s(82.9,84.4,2,8.24);for(const z of [-3.9,4.3])L.cil(M.col,78.6,z,.3,0,v,14);
  U.s(84.4,88.2,-8,8.3);U.zv(88.2,92,-6.2,SERV.S2.x-.85,SERV.S2.x+.85);U.x(91.94,-6.2,2);U.asc(89.3,91.6,-2,1,'x-');U.s(88.2,92,2,8.3);
  /* ---- junto a migración: 131 a 150 ---- */
  U.zv(131,143.6,-7.7,138.1,139.9);U.s(131,132.5,-7.64,1.3);U.s(132.5,134.6,-4.3,1.3);U.xv(134.6,-7.7,-4.3,-7.3,-6);U.wc(133.1,-5,0,-1);U.lav('x',133.6,134.4,-4.36,-4.75);
  U.zv(134.6,138.2,-5.6,135.2,136.6);U.x(134.66,-5.6,1.3);U.lav('z',-3.8,1.1,134.72,135.2);U.cub('z',-4.6,1.2,138.2,136.85);
  U.s(138.2,139.6,-5.6,1.3);U.zv(139.6,143.6,-5.6,141.2,142.6);U.cub('z',-4.6,1.2,139.6,140.95);U.lav('z',-3.8,1.1,143.5,143.05);
  U.s(131,150,1.3,8.5);U.s(143.6,150,-7.7,1.3);
  letras(G0,letrero,[['Baños',39.5,2.45,-1.75,-Math.PI/2,1.05],['Baños',39.5,2.45,2.4,-Math.PI/2,1.3],['Ascensor',39.72,2.62,.22,-Math.PI/2,1.4],['Baños',139,2.55,-7.8,Math.PI,1.7],['Servicio',48.3,2.35,-8.7,Math.PI/2,1],['Servicio',48.3,2.35,7.2,Math.PI/2,1],['Escaleras',SERV.S1.x,2.75,8.42,0,1.5],['Ascensor',SERV.S2.x,2.75,-6.32,Math.PI,1.5]])}

export function interior87(L,M,v,letrero,G0){const U=util(L,M,v),N=-3.6,S=2.4,C=-.6;
  /* ascensor de la punta, con su hall hacia el lado nacional */
  U.s(39.7,42.3,N,S);for(const d of [0,.61])L.caja(M.aluminio,42.32,42.36,0,2.15,-.9+d,-.3+d);L.caja(M.oscuro,42.3,42.38,2.15,2.4,-1.05,.45);U.z(42.3,45.1,N);U.x(45.1,N,S);U.zv(42.3,45.1,S,42.9,44.6);U.puerta(43.7,N,'z');
  /* dos bloques de baños: cada uno tiene un lado hacia cada circulación, sin paso entre los dos */
  const banos=(e,a,b)=>{U.z(e,b,C);U.zv(e,b,N,e+.2,a-.2);U.zv(e,b,S,e+.2,a-.2);U.xv(a,N,C,-3.1,-1.9);U.xv(a,C,S,.75,1.85);U.x(b,N,S);U.x(e,N,S);
    U.lav('x',a+1.4,b-.4,N+.07,N+.45);U.cub('x',a+2,b-.1,C-.06,C-1.3);U.lav('x',a+1.4,b-.4,S-.07,S-.45);U.cub('x',a+2,b-.1,C+.06,C+1.3)};
  banos(45.1,46.8,60.8);banos(65.4,67,82.2);
  /* baños accesibles entre los dos bloques */
  U.s(60.8,62.3,N,S);U.zv(62.3,65.4,N,63.9,65.1);U.zv(62.3,65.4,S,63.9,65.1);U.z(62.3,65.4,C);for(const [z,d] of [[-1.1,-1],[-.1,1]]){U.wc(62.9,z,0,d);U.lav('x',63.8,64.7,C+d*.07,C+d*.45)}
  /* escalera de emergencia y segundo ascensor */
  U.s(82.2,91.8,N,S);for(const z of [N,S]){U.puerta(86.5,z,'z');L.caja(M.oscuro,89.9,91.3,2.15,2.4,z-.09,z+.09);L.caja(M.aluminio,90,91.2,0,2.15,z-.08,z+.08)}
  /* ---- locales: 100,5 a 121 y 123 a 144 ---- */
  const local=(x0,x1,s)=>{const f=s<0?-.6:8.6,b=s<0?2.6:5.4,z=(p,q)=>[Math.min(f-s*p,f-s*q),Math.max(f-s*p,f-s*q)],c=(m,a,d,y0,y1,p,q)=>L.caja(m,a,d,y0,y1,...z(p,q));
    for(const x of [x0,x1])U.x(x,Math.min(f,b),Math.max(f,b),3);c(M.madera,x0,x1,2.45,3,0,.12);c(M.lampara,x0+.2,x1-.2,2.4,2.45,.3,.42);
    /* estantes al fondo, una góndola y la caja */
    for(let y=.25;y<2;y+=.45){c(M.veta,x0+.15,x1-.15,y,y+.04,2.8,3.15);let i=0;for(let x=x0+.3;x<x1-.35;x+=.42)c([M.pa,M.pb,M.pc,M.base][(i+++Math.round(y*7))%4],x,x+.28,y+.04,y+.3,2.86,3.08)}
    if(x1-x0>4)for(let x=x0+1.6;x<x1-2.6;x+=3.6){c(M.veta,x,x+1.5,.1,.95,1.35,1.85);c(M.pb,x+.1,x+1.4,.95,1.15,1.42,1.78)}c(M.madera,x1-.95,x1-.1,0,1.05,.5,1.1);c(M.oscuro,x1-.65,x1-.35,1.05,1.35,.72,.78);
    rot.push(['Comercio',(x0+x1)/2,2.74,f+s*.08,s<0?Math.PI:0,Math.min(2.4,x1-x0-.4)])};
  const cerr=(x0,x1,s)=>{const [a,b]=s<0?[-.6,2.6]:[5.4,8.6];L.caja(M.muro,x0,x1,0,2.98,a,b);U.puerta((x0+x1)/2,s<0?-.6:8.6,'z')};const rot=[];
  for(const [x0,x1] of [[100.5,121],[123,144]]){L.caja(M.muro,x0,x1,0,2.98,2.6,5.4);L.losa(M.tapa,x0,x1,-.6,8.6,3.02)}
  local(100.5,103.4,-1);local(103.4,106.3,-1);local(106.3,112.4,-1);cerr(112.4,121,-1);local(100.5,110.8,1);local(110.8,121,1);
  local(123,127.2,-1);cerr(127.2,131.6,-1);local(131.6,135.6,-1);cerr(135.6,138.8,-1);local(138.8,144,-1);local(123,127.2,1);cerr(127.2,131.6,1);local(131.6,138,1);cerr(138,144,1);
  for(const [e,a] of [[45.1,46.8],[65.4,67]]){const x=(e+a)/2;rot.push(['Baños',x,2.6,N-.1,Math.PI,1.3],['Baños',x,2.6,S+.1,0,1.3])}
  rot.push(['Accesible',64.5,2.6,N-.1,Math.PI,1.1],['Accesible',64.5,2.6,S+.1,0,1.1],['Ascensor',43.75,2.6,S+.1,0,1.4],['Escaleras',86.5,2.45,N-.12,Math.PI,1.1],['Escaleras',86.5,2.45,S+.12,0,1.1],['Ascensor',90.6,2.6,N-.12,Math.PI,1.2],['Ascensor',90.6,2.6,S+.12,0,1.2]);
  letras(G0,letrero,rot)}
