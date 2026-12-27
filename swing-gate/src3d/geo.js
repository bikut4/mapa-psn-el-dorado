/* Medidas en metros, leídas de las dos fotos de los planos (4.70 y 8.70).
   x: a lo largo del muelle, 0 = punta, 150 = terminal · z: a lo ancho, negativo = cara 22–27, positivo = cara 19–11.
   Escala: el ancho del muelle se tomó de 28,6 m; las dos fotos dan la misma distancia entre puentes con ella.
   Un punto de recorrido es [x, z, f, h, w]: f = 0 en el 4.70 y 1 en el 8.70, h = altura extra (puentes que bajan al avión)
   y w = medio ancho por el que se reparte la gente. */
export const LARGO=150,MED=14.3,Y47=4.7,DY=4;

/* puentes: x del nodo en la fachada, cara, sentido de la rampa, puntos fijos, puerta del avión, rumbo */
export const PUENTE={
  '22':{x:5.8,s:-1,r:1,fijo:[[6.4,-30.2],[-22,-39.7]],D:[-28,-39],f:[.707,.707],esc:[4,-5.5]},
  '24':{x:44.4,s:-1,r:1,fijo:[[44.4,-37.5]],D:[37,-43],f:[0,1],esc:[7,0]},
  '27':{x:132,s:-1,r:-1,fijo:[[132,-39.5]],D:[124.5,-45],f:[0,1],esc:[7,0]},
  '17':{x:28.5,s:1,r:1,fijo:[[28.5,36]],D:[36,41.5],f:[0,-1],esc:[-7,0]},
  '15':{x:94.4,s:1,r:1,fijo:[[94.4,34]],D:[102,40],f:[0,-1],esc:[-7,0]},
  '19':{x:5.8,s:1,r:0,fijo:[[6.4,33],[-8.5,33]],D:[-14,53],f:[1,0],esc:[0,-7]},
  '20':{x:0,s:0,r:0,fijo:[[-21,0]],D:[-26.5,5],f:[1,0],esc:[0,-7]}
};
export const RAMPA=26; /* largo de cada tramo de rampa, de las franjas junto a la fachada */

/* puertas del 4.70: centro, eje al que mira (x o z) y ancho del tabique que cierran */
export const PTA={
  B6:{x:1.6,z:-6,e:'z',a:3.2},B7:{x:1.6,z:7.6,e:'z',a:3.2},
  B5:{x:40.5,z:-11.95,e:'x',a:4.7},B3:{x:55.4,z:-11.15,e:'x',a:6.3},B1:{x:143.3,z:-11,e:'x',a:6.6},
  B8:{x:23.3,z:12.15,e:'x',a:4.3},B9:{x:55.4,z:11.3,e:'x',a:6},B10:{x:132.5,z:11.4,e:'x',a:5.8},
  B4:{x:50.85,z:-.7,e:'z',a:5.3},B2:{x:127.5,z:6.1,e:'z',a:7},
  A21:{x:36,z:-9.6,e:'z',a:1.8},A18:{x:36,z:10,e:'z',a:1.8}
};
/* esclusas y puertas del 8.70. Las que la app maneja van en ESCL; las otras son las del plano que solo se dibujan. */
export const ESCL={A16:{x:33.8,z:-3.9,e:'x',a:2.2},A17:{x:37,z:-1.6,e:'z',a:2.2},A22:{x:37,z:2.4,e:'z',a:2.2},
  A23:{x:33.8,z:4.1,e:'x',a:2.8},A13:{x:46.8,z:-5.9,e:'z',a:2.4},A10:{x:80.7,z:-5.9,e:'z',a:2.4}};
export const LIBRES={A24:{x:47.3,z:5.8,e:'z',a:2.4},A20:{x:95,z:5.8,e:'z',a:2.4},A1:{x:129.8,z:-6.8,e:'z',a:2.4},
  A12:{x:49.5,z:-4.75,e:'x',a:2.2},A28:{x:82,z:5.8,e:'z',a:2.4},
  /* paso entre las dos circulaciones, al final del bloque central, y las dos del pasillo nacional */
  A3:{x:96.4,z:-1.7,e:'x',a:2.4},A4:{x:96.4,z:-4.8,e:'x',a:2.2},A5:{x:94,z:2.4,e:'z',a:2.4},A27:{x:65.3,z:4.1,e:'x',a:3.3},A29:{x:86.4,z:4.1,e:'x',a:3.3}};
/* de emergencia: siempre cerradas */
export const EMER8={A14:{x:33.8,z:-12.9,e:'x',a:1.8},A15:{x:33.8,z:-7.2,e:'x',a:1.8},A7:{x:88.6,z:-7.6,e:'x',a:1.8},A8:{x:88.6,z:-12.9,e:'x',a:1.8}};
/* sala C7/B7: cada puerta de embarque da a un portal de vidrio dentro de la sala (plano del 4.70). PA va a la 19 y
   PB a la 20. En el
   pasillo de la punta solo hay dos puertas, B6 y B7 (confirmado por el usuario): no poner otras entre ellas. */
export const PORTAL={x:5.1,A:[4.9,7.6],B:[-1.35,1.35]};
export const PSALA={PA:{x:5.1,z:6.25,e:'x',a:2.6},PB:{x:5.1,z:0,e:'x',a:2.6}};

/* puertas de los puentes de abordaje, en la fachada (planos del 4.70 y del 8.70): D = la del pasillo del 4.70, por donde se
   desembarca, y E = la de la sala del 8.70, por donde se aborda. La 19 y la 20 tienen una sola, en el 4.70. */
export const PPU={};for(const p in PUENTE){const b=PUENTE[p];PPU['D'+p]=b.s?{x:b.x,z:b.s*MED,e:'z',a:2.6,f:0,p}:{x:0,z:0,e:'x',a:2.6,f:0,p};if(b.r)PPU['E'+p]={x:b.x,z:b.s*MED,e:'z',a:2.6,f:1,p}}

/* piso de cada tramo del 4.70, con los mismos nombres del grafo de la app */
export const TRAMO={
  T:[[0,3.2,-6,2.2]],P:[[0,3.2,2.2,7.6]],
  R0:[[0,3.2,-14.3,-6],[3.2,40.5,-14.3,-9.6]],R1:[[40.5,55.4,-14.3,-9.6],[48.2,53.5,-9.6,-.7]],
  R2:[[55.4,92,-14.3,-8],[92,124,-14.3,-5.3],[124,143.3,-14.3,-7.7],[124,131,-7.7,6.1]],R3:[[143.3,150,-14.3,-7.7]],
  L0:[[0,3.2,7.6,14.3],[3.2,23.3,10,14.3]],L1:[[23.3,55.4,10,14.3],[48.2,53.5,-.7,10]],
  L2:[[55.4,92,8.3,14.3],[92,124,7.1,14.3],[124,132.5,8.5,14.3],[124,131,6.1,8.5]],L3:[[132.5,150,8.5,14.3]],
  H:[[3.2,39.6,-9.6,10]]
};
/* línea por la que se camina en cada pasillo */
const EJE={R:[[0,-12],[38,-12],[56,-11.2],[89,-11.2],[93,-12.4],[122,-12.4],[126,-11],[150,-11]],
  L:[[0,12.15],[52,12.15],[57,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[150,11.4]]};
const zEje=(s,x)=>{const E=EJE[s];for(let i=1;i<E.length;i++)if(x<=E[i][0]){const a=E[i-1],b=E[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return E[E.length-1][1]};
/* tramo de pasillo entre dos x, con los quiebres del medio */
function pasillo(s,x0,x1){const out=[[x0,zEje(s,x0),0,0,1.3]],v=EJE[s].filter(p=>p[0]>Math.min(x0,x1)+.5&&p[0]<Math.max(x0,x1)-.5);if(x1<x0)v.reverse();
  for(const p of v)out.push([p[0],p[1],0,0,1.3]);out.push([x1,zEje(s,x1),0,0,1.3]);return out}

/* del avión (o hacia él) hasta la fachada, por el 4.70 */
export function puente(psn,ancho){const b=PUENTE[psn],h=ancho?-.1:-1.25,F=b.fijo,z=b.s*16.5,P=[];
  P.push([b.D[0],b.D[1],0,h,.25]);
  for(let i=F.length-1;i>=0;i--)P.push([F[i][0],F[i][1],0,i===F.length-1?h*.45:h*.2,.7]);
  if(b.s){P.push([b.x,z,0,0,.7],[b.x,b.s*MED,0,0,.6])}else P.push([0,0,0,0,.6]);
  return P}

/* desembarque: sigue los nodos y pasos que calculó la app. Devuelve los puntos y dónde queda la fachada. */
export function rutaDes(psn,ancho,nodos,pasos){
  const P=puente(psn,ancho),nb=P.length;let cur;
  const b=PUENTE[psn];
  if(b.s){cur={s:b.s<0?'R':'L',x:b.x};P.push([b.x,zEje(cur.s,b.x),0,0,1])}else{cur={s:'T',x:1.6};P.push([1.6,0,0,0,.5])}
  const une=x=>{const q=pasillo(cur.s,cur.x,x);q.shift();P.push(...q);cur.x=x};
  for(const id of pasos){const d=PTA[id];if(!d)continue;
    if(id==='B6'||id==='B7'){const s=id==='B6'?'R':'L';
      if(cur.s==='T'){P.push([d.x,d.z,0,0,.8],[1.6,zEje(s,1.6),0,0,1]);cur={s,x:1.6}}
      else{une(1.6);P.push([d.x,d.z,0,0,.8]);cur={s:'T',x:1.6}}}
    else if(d.e==='z'){une(d.x);const o=cur.s==='R'?'L':'R';P.push([d.x,d.z,0,0,.85],[d.x,zEje(o,d.x),0,0,1.2]);cur={s:o,x:d.x}}
    else{une(d.x);P[P.length-1][1]=d.z;P[P.length-1][4]=.85}}
  if(cur.s==='T'){cur={s:nodos[nodos.length-1]==='R3'?'R':'L',x:1.6};P.push([1.6,zEje(cur.s,1.6),0,0,1])}
  une(150);
  return {P,tope:nb-1}}

/* ---------- salas de embarque ---------- */
/* aisle: pasillo interior por el que se llega a las sillas · bancas entre x0 y x1, de z0 a z1 · g: x de la puerta de embarque */
export const SALA={
  '22':{f:1,r:[.3,33.6,-14,-1.7],bl:[{a:-3.4,x0:10.5,x1:31.5,z0:-12.6,z1:-5.2}],g:5.8},
  '24':{f:1,r:[34.1,88.4,-14,-6.1],bl:[{a:-7.1,x0:50,x1:87,z0:-12.9,z1:-8.6}],g:44.4},
  '27':{f:1,r:[88.8,143,-14,-7],bl:[{a:-8,x0:92,x1:126,z0:-12.9,z1:-9.4}],g:132},
  '17':{f:1,r:[22.1,61.8,6,14],bl:[{a:7,x0:35,x1:60,z0:8.5,z1:12.9}],g:28.5},
  '15':{f:1,r:[62.2,97,6,14],bl:[{a:7,x0:64.5,x1:88,z0:8.5,z1:12.9}],g:94.4},
  'P':{f:0,r:[3.3,35.9,-9.5,9.9],bl:[{a:-2.3,x0:8,x1:34.5,z0:-8.7,z1:-3.8},{a:3,x0:8,x1:34.5,z0:4.5,z1:9.2}],g:5}
};
export const PASO_BANCA=3.3;
/* lugares de una sala: [x del pasillito, z, x de la silla, giro, z del pasillo, sentado] */
export function lugares(S){const L=[];
  for(const b of S.bl)for(let x=b.x0;x<=b.x1+.01;x+=PASO_BANCA)for(const l of [-1,1])for(let z=b.z0;z<=b.z1+.01;z+=.62)L.push([x+l*1.15,z,x+l*.42,l,b.a,1]);
  /* se llenan en desorden, siempre igual */
  let s=7;const az=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=L.length-1;i>0;i--){const j=Math.floor(az()*(i+1));[L[i],L[j]]=[L[j],L[i]]}
  const nS=L.length;
  for(let k=0;k<160;k++){const b=S.bl[k%S.bl.length],x=b.x0-1.4+az()*(b.x1-b.x0),dz=(az()-.5)*1.3;L.push([x,b.a+dz,x,az()*6.28,b.a,0])}
  L.sillas=nS;return L}

/* camino desde el filtro del terminal hasta el pasillo interior de la sala. Es un supuesto: el plano no lo dice. Las puertas que
   se cruzan sí salen del plano del 8.70: por el pasillo de abajo (A22) se llega al hall de la escalera, y de ahí por A17 al
   pasillo corto de A16 y A13; por el de arriba se entra a ese pasillo corto por A12. */
const W=(x,z,w=1)=>[x,z,1,0,w];
export function rutaSala(psn,tipo){
  const nal=[W(150,11.6,1.6),W(99,11.6,1.4),W(99,4.1,.75)],arriba=[W(150,-3.6,1.8),W(103,-3.6,1.4),W(98,-4.8,.7),W(96.4,-4.8,.7)];
  if(psn==='27')return [W(150,-3.6,1.8),W(129.8,-3.6,1),W(129.8,-6.8,.7),W(129.8,-8,.4)];
  if(psn==='15')return [...nal,W(95,4.1,.8),W(95,5.8,.7),W(95,7,.4)];
  const abajo=tipo==='nal'?nal:[W(150,-3.6,1.8),W(100,-3.4,1.2),W(98,-1.7,.7),W(94,-1.7,.6),W(94,2.4,.7),W(94,4.1,.7)],hall=[...abajo,W(37,4.1,.7),W(37,2.4,.6)];
  if(psn==='17')return tipo==='nal'?[...nal,W(33.8,4.1,.8),W(31.5,4.1,.5),W(31.5,7,.4)]:[...abajo,W(47.3,4.1,.7),W(47.3,5.8,.7),W(47.3,7,.4)];
  const corto=tipo==='nal'?[...hall,W(37,-1.6,.6)]:[...arriba,W(49.5,-4.75,.6)];
  if(psn==='22')return [...corto,W(37,tipo==='nal'?-3.9:-4.3,.6),W(33.8,-3.9,.6),W(32.6,-3.9,.4)];
  if(psn==='24')return tipo==='nal'?[...corto,W(37,-4.6,.6),W(46.8,-4.6,.6),W(46.8,-5.9,.7),W(46.8,-7.1,.4)]:[...arriba,W(80.7,-4.8,.7),W(80.7,-5.9,.7),W(80.7,-7.1,.4)];
  /* 19 y 20: por A22 y la escalera eléctrica a la sala C7/B7 del 4.70 */
  return [...hall,W(37,.4,.4),W(32.6,.4,.3),[22.6,.4,0,0,.3],[20.4,.4,0,0,.4]];
}
/* puertas del 8.70 por las que pasa un recorrido */
export const cruza=P=>{const D={...ESCL,...LIBRES};return Object.keys(D).filter(k=>P.some(q=>q[2]>.9&&Math.hypot(q[0]-D[k].x,q[1]-D[k].z)<.3))};
/* del pasillo interior de la sala al avión: puerta de la fachada, nodo, rampa de ida y vuelta y puente */
export function rutaAbordo(psn,ancho,bus,a){const b=PUENTE[psn],P=[];
  if(psn==='20')P.push([6.9,a,0,0,.4],[6.9,0,0,0,.4],[5.1,0,0,0,.5],[1.6,0,0,0,.6]);
  else if(psn==='19')P.push([6.9,a,0,0,.4],[6.9,6.25,0,0,.4],[5.1,6.25,0,0,.5],[1.6,6.25,0,0,.6],[1.6,7.6,0,0,.8],[1.6,12.15,0,0,1],[5.8,12.15,0,0,.8]);
  else{const x=b.x,s=b.s,d=b.r,z=v=>s*v;
    P.push([x,a+s*.6,1,0,.3],[x,z(12),1,0,.35],[x,z(MED),1,0,.5],[x,z(17.6),1,0,.6],[x+d*2.2,z(17.6),1,0,.6],[x+d*(2.2+RAMPA),z(17.6),.5,0,.6],[x+d*(3.6+RAMPA),z(17.6),.5,0,.4],[x+d*(3.6+RAMPA),z(15.5),.5,0,.4],[x+d*(2.2+RAMPA),z(15.5),.5,0,.6],[x+d*2.2,z(15.5),0,0,.6])}
  const q=puente(psn,ancho).reverse();
  if(b.r)q.splice(0,1);
  if(bus){const F=b.fijo[b.fijo.length-1],[ex,ez]=b.esc;q.pop();q.push([F[0]+ex*.25,F[1]+ez*.25,0,-.6,.4],[F[0]+ex*1.5,F[1]+ez*1.5,0,-4.7,.4],[F[0]+ex*2,F[1]+ez*2,0,-4.7,.4])}
  P.push(...q);return P}

/* ---------- recorrido con longitud: se reparte la gente a lo ancho sin saltos en las esquinas ---------- */
export function camino(P){const n=P.length,S=new Float32Array(n),O=[];
  const dir=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z)||1;return [x/l,z/l]};
  for(let i=1;i<n;i++)S[i]=S[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1],(P[i][2]-P[i-1][2])*DY+P[i][3]-P[i-1][3]);
  for(let i=0;i<n;i++){const u=i?dir(P[i-1],P[i]):dir(P[0],P[1]),v=i<n-1?dir(P[i],P[i+1]):u;let nx=-(u[1]+v[1]),nz=u[0]+v[0];const l=Math.hypot(nx,nz);
    if(l<.3){nx=-u[1];nz=u[0]}else{const c=Math.max(.6,l/2);nx=nx/l/c;nz=nz/l/c}O.push([nx*P[i][4],nz*P[i][4]])}
  return {P,S,O,L:S[n-1]}}
export function en(c,s,lado,o){const {P,S,O}=c;let i=1;const n=P.length;s=Math.max(0,Math.min(c.L,s));while(i<n-1&&S[i]<s)i++;
  const a=P[i-1],b=P[i],k=S[i]>S[i-1]?(s-S[i-1])/(S[i]-S[i-1]):0,oa=O[i-1],ob=O[i];
  const x0=a[0]+oa[0]*lado,z0=a[1]+oa[1]*lado,x1=b[0]+ob[0]*lado,z1=b[1]+ob[1]*lado;
  o.x=x0+(x1-x0)*k;o.z=z0+(z1-z0)*k;o.f=a[2]+(b[2]-a[2])*k;o.h=a[3]+(b[3]-a[3])*k;o.g=Math.atan2(x1-x0,z1-z0);return o}
