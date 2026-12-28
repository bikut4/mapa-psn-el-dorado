/* Caminar por la terminal: por dónde se puede pisar y con qué se choca. No dibuja nada.
   Suelos = pisos, escaleras, rampas y puentes, cada uno con su altura en cada punto. Paredes = las cajas y columnas que
   `escena.js` va anotando al armar los dos niveles (E.muros), más las puertas cerradas. Todo en metros del mundo. */
import {LARGO,MED,Y47,DY,PUENTE,RAMPA,PTA,ESCL,LIBRES,EMER8,PSALA,PPU,TRAMO,SALA} from './geo.js';
import {SERV,LUGARES} from './interior.js';
const Y8=Y47+DY,R=.27,PASO=.5; /* medio cuerpo y escalón más alto que se sube */
const ZONA={R3:'Pasillo a migración, final',R2:'Pasillo a migración',R1:'Pasillo 22–27, centro',R0:'Pasillo 22–27, punta',T:'Punta, puente 20',P:'Punta, puente 19',L0:'Pasillo 19–11, punta',L1:'Pasillo 19–11, centro',L2:'Pasillo a llegadas nacionales',L3:'Pasillo a llegadas nacionales, final',H:'Sala C7/B7'};
const NOMS={'22':'Sala C8/B6','24':'Sala C9/B5','27':'Sala B3','17':'Sala C6/B8','15':'Sala C5',P:'Sala C7/B7'};
const TODAS={...PTA,...PSALA,...ESCL,...LIBRES,...EMER8,...SERV,...PPU},ALTA=id=>!!(ESCL[id]||LIBRES[id]||EMER8[id]||PPU[id]&&PPU[id].f||SERV[id]&&SERV[id].f);
const LP=Object.keys(TODAS);
const rect=(x0,x1,z0,z1,y,n)=>({map:[y,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]],x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:Math.min(z0,z1),z1:Math.max(z0,z1),n,en(x,z){return x>=this.x0&&x<=this.x1&&z>=this.z0&&z<=this.z1?y:null}});
/* franja entre dos puntos [x, y, z], con medio ancho w y un poco más larga que el tramo */
const franja=(A,B,w,n,mas=.2)=>{const dx=B[0]-A[0],dz=B[2]-A[2],l=Math.hypot(dx,dz)||1,wx=-dz/l*w,wz=dx/l*w;return {n,map:[A[1],[[A[0]+wx,A[2]+wz],[B[0]+wx,B[2]+wz],[B[0]-wx,B[2]-wz],[A[0]-wx,A[2]-wz]],B[1]],en(x,z){const a=x-A[0],b=z-A[2],s=(a*dx+b*dz)/l;if(s<-mas||s>l+mas||Math.abs(a*dz-b*dx)/l>w)return null;return A[1]+(B[1]-A[1])*Math.max(0,Math.min(1,s/l))}}};
const disco=(x0,y,z0,r,n)=>({n,en(x,z){return Math.hypot(x-x0,z-z0)<r?y:null}});

/* dónde se puede empezar: nombre, x, y, z, rumbo */
export const INICIOS=(()=>{const L=[['Entrada a las salas, lado nacional',148.5,Y8,11.6,-Math.PI/2],['Entrada a las salas, lado internacional',148.5,Y8,-3.6,-Math.PI/2]];
  for(const k of ['P','22','24','27','17','15']){const b=SALA[k].bl[0];L.push([NOMS[k],b.x0-1.4,SALA[k].f?Y8:Y47,b.a,Math.PI/2])}
  for(const p in PUENTE){const b=PUENTE[p],F=b.fijo[0],a=b.s?[b.x,b.s*16.5]:[1.6,0];L.push(['Puente de la '+p,F[0],Y47-(b.fijo.length>1?.2:.5),F[1],Math.atan2(a[0]-F[0],a[1]-F[1])])}
  L.push(['Pasillo, junto a migración',146,Y47,-11,-Math.PI/2],['Pasillo, junto a llegadas nacionales',146,Y47,11.4,-Math.PI/2]);return L})();

export class Caminar{
  constructor(E){this.E=E;
    /* paredes repartidas en cuadros de 2 m, para revisar solo las que están al lado */
    this.C=new Map();for(const m of E.muros)for(let i=Math.floor((m[0]-.7)/2);i<=Math.floor((m[1]+.7)/2);i++)for(let j=Math.floor((m[2]-.7)/2);j<=Math.floor((m[3]+.7)/2);j++){const k=i*1000+j;let l=this.C.get(k);if(!l)this.C.set(k,l=[]);l.push(m)}
    const S=this.S=[];
    S.push(rect(0,LARGO,-MED,MED,Y47,'4'),rect(31.8,LARGO,-MED,MED,Y8,'8'),rect(22,31.8,-MED,-.3,Y8,'8'),rect(22,31.8,2.4,MED,Y8,'8'),rect(0,22,-MED,-1.2,Y8,'8'));
    for(const z of [.4,1.7])S.push(franja([31.6,Y8,z],[22.6,Y47,z],.42,'Escalera de la sala C7/B7',.25));
    for(const p in PUENTE){const b=PUENTE[p],s=b.s,d=b.r,P=[b.s?[b.x,Y47,s*(b.r?18.7:MED)]:[0,Y47,0]],n='Puente de la '+p;b.fijo.forEach((q,i)=>P.push([q[0],Y47-(i===b.fijo.length-1?.5:.2),q[1]]));
      for(let i=1;i<P.length;i++)S.push(franja(P[i-1],P[i],.95,n,.3),disco(P[i][0],P[i][1],P[i][2],i===P.length-1?1.6:1,n));
      if(!d)continue;const r='Rampa de la '+p,md=(Y47+Y8)/2,x0=b.x+d*2.2,x1=x0+d*RAMPA,x2=x1+d*2;
      for(const y of [Y47,Y8])S.push(rect(b.x-(d>0?1.8:2.2),b.x+(d>0?2.2:1.8),s*(MED-.1),s*18.4,y,y===Y47?n:r));S.push(rect(b.x-1,b.x+1,s*18.3,s*18.9,Y47,n));
      for(const [z,y] of [[17.6,Y8],[15.5,Y47]])S.push(franja([x0,y,s*z],[x1,md,s*z],.72,r,.2));S.push(rect(x1-d*.1,x1+d*1.7,s*14.8,s*18.3,md,r))}
    /* al minimapa: los pisos del swing gate */
    const PI=E.pisosM=E.pisosM||[];for(const {map:q} of S)if(q){const x=q[1].map(p=>p[0]),z=q[1].map(p=>p[1]);PI.push({y:q[0],P:q[1],x0:Math.min(...x),x1:Math.max(...x),z0:Math.min(...z),z1:Math.max(...z),...(q[2]!==undefined&&Math.abs(q[2]-q[0])>.6?{r:1,a:Math.min(q[0],q[2]),b:Math.max(q[0],q[2])}:{})})}}
  /* suelo más alto al que se llega con un escalón (así se sube a la escalera en vez de meterse debajo); null si ahí no hay por dónde pisar */
  suelo(x,z,y,sinTunel){let m=null,n;for(const s of this.S){const h=s.en(x,z);if(h!==null&&Math.abs(h-y)<=PASO&&(m===null||h>m+.001)){m=h;n=s.n}}
    /* túnel hasta la puerta del avión, cuando hay uno parqueado */
    if(!sinTunel)for(const p in this.E.tele){const q=this.E.tele[p];if(q.k<.9||!q.B)continue;const h=franja(q.E,q.B,.95,'',.1).en(x,z);if(h!==null&&Math.abs(h-y)<=PASO&&(m===null||h>m+.001)){m=h;n='Puerta del avión de la '+p}}
    if(m!==null)this.n=n;return m}
  cerrada(id){return this.E.puertas[id].ab<.55}
  /* ¿algo ocupa ese lugar a la altura del cuerpo? Devuelve la puerta si es una puerta cerrada */
  choca(x,z,y,r=R){if(this.muro(x,z,y,r))return 1;const q=this.fijo(x,z,y,r,true);return q&&q!==1&&(!this.cerrada(q)||this.libre&&this.libre(q))?0:q}
  muro(x,z,y,r){const L=this.C.get(Math.floor(x/2)*1000+Math.floor(z/2));if(L)for(const m of L)if(x>m[0]-r&&x<m[1]+r&&z>m[2]-r&&z<m[3]+r&&y+.32<m[5]&&y+1.6>m[4])return true;return false}
  /* 1 = pared o tabique; el nombre de la puerta si el punto queda en su paso; 0 = libre */
  fijo(x,z,y,r=R,ya){if(!ya&&this.muro(x,z,y,r))return 1;
    for(const id of LP){const d=TODAS[id],Y=ALTA(id)?Y8:Y47;if(Math.abs(y-Y)>1.2)continue;const u=d.e==='x'?z-d.z:x-d.x,v=d.e==='x'?x-d.x:z-d.z;if(Math.abs(v)>.09+r||Math.abs(u)>d.a/2+r)continue;const w=Math.min(1.05,d.a/2-.15);if(d.a/2-w>.2&&Math.abs(u)>w-r)return 1;return id}
    return 0}
  /* da un paso; si no se puede derecho, resbala por la pared */
  anda(o,dx,dz){const ya=this.choca(o.x,o.z,o.y),prueba=(x,z)=>{const y=this.suelo(x,z,o.y);if(y===null)return false;const c=this.choca(x,z,y);if(c&&!ya){if(c!==1)o.tope=c;return false}o.x=x;o.z=z;o.y=y;o.n=this.n;return true};
    o.tope=null;const l=Math.hypot(dx,dz),k=Math.max(1,Math.ceil(l/.12));let hecho=0;for(let i=0;i<k;i++){const a=dx/k,b=dz/k,x=o.x,z=o.z;if(!(prueba(x+a,z+b)||Math.abs(a)>1e-5&&prueba(x+a,z)||Math.abs(b)>1e-5&&prueba(x,z+b)))break;hecho+=Math.hypot(o.x-x,o.z-z)}return hecho}
  /* puerta que se tiene a la mano */
  cerca(o){let m=null;for(const id in TODAS){const d=TODAS[id],Y=ALTA(id)?Y8:Y47;if(Math.abs(o.y-Y)>1.2)continue;const e=d.e==='x',u=Math.max(0,Math.abs(e?o.z-d.z:o.x-d.x)-d.a/2),v=Math.abs(e?o.x-d.x:o.z-d.z),q=Math.hypot(u,v);if(q<2&&(!m||q<m.q))m={id,q}}return m&&m.id}
  /* nombre del lugar y a qué pasillo o sala corresponde */
  lugar(o){if(o.n!=='4'&&o.n!=='8')return {n:o.n||'',k:null};const den=r=>o.x>=r[0]&&o.x<=r[1]&&o.z>=r[2]&&o.z<=r[3];
    if(o.n==='4'){for(const k of ['H','T','P','R0','R1','R2','R3','L0','L1','L2','L3'])if(TRAMO[k].some(den))return {n:ZONA[k],k,s:k==='H'?'P':null};return {n:BA(o)||'Nivel 4.70',k:null}}
    for(const k in SALA)if(k!=='P'&&den(SALA[k].r))return {n:NOMS[k],k:null,s:k};return {n:BA(o)||(o.z<-3.6?'Circulación internacional del 8.70':o.z>2.4?'Circulación nacional del 8.70':'Circulación del 8.70'),k:null}}
}
const BA=o=>LUGARES.find(b=>b[0]===o.n&&o.x>b[1]&&o.x<b[2]&&o.z>b[3]&&o.z<b[4])?.[5];
export const nomPuerta=id=>PPU[id]?`la puerta del puente ${PPU[id].p}`+(PUENTE[PPU[id].p].r?PPU[id].f?' (embarque)':' (desembarque)':''):SERV[id]?SERV[id].n[0]==='A'?SERV[id].n:'la puerta de servicio':id;
export {TODAS,ALTA};
