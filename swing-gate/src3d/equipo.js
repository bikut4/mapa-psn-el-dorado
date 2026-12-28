/* El equipo de esterilización: un solo inspector, acompañado de seguridad y de la guía con el canino, hace todo el recorrido.
   Él mueve cada puerta (nadie más las abre ni las cierra) y con él se revisa cada sala y cada pasillo que cambia de tipo.
   Aquí se ordena su día: cada tarea tiene desde cuándo se puede hacer y hasta cuándo hay plazo; siempre va primero la de plazo más
   cercano, y de camino hace las que le quedan cerca si no se atrasa. Todo se calcula una vez; luego solo se pregunta por la hora. */
import {PTA,PSALA,ESCL,DY,camino,en} from './geo.js';
import {revisaSala,revisaPasillo} from './revision.js';
import {sitiosDe} from './sitios.js';
const ANDA=78,ACCION=.12;                       /* metros por minuto y minutos que tarda en mover una puerta */
/* por dónde caminan: puntos [x,z,nivel] y tramos. Entre niveles, por la escalera de la sala C7/B7 o por el terminal */
const N={r0:[1.6,-12,0],r1:[50.85,-11.8,0],r2:[127.5,-11,0],r3:[149,-11,0],l0:[1.6,12.15,0],l1:[50.85,12.1,0],l2:[127.5,11.4,0],l3:[149,11.4,0],
  t0:[1.6,0,0],p0:[6.9,0,0],p1:[20.4,.4,0],
  s0:[34.8,4.1,1],s1:[37,4.1,1],s2:[94,4.1,1],h:[37,.4,1],e0:[32.6,.4,1],n0:[34.8,-4,1],n1:[37,-4.5,1],n2:[98.4,-4.8,1],v:[94,-1.7,1],w:[98.4,-1.7,1],c3:[130.5,-3.8,1],e:[149,-3.6,1]};
const A=[['r0','r1'],['r1','r2'],['r2','r3'],['l0','l1'],['l1','l2'],['l2','l3'],['r0','t0'],['t0','l0'],['r1','l1'],['r2','l2'],['t0','p0'],['p0','p1'],['p1','e0'],['e0','h'],
  ['s0','s1'],['s1','s2'],['s1','h'],['h','n1'],['n0','n1'],['n1','n2'],['s2','v'],['v','w'],['w','n2'],['n2','c3'],['c3','e'],['e','r3'],['e','l3']];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],(a[2]-b[2])*DY),largo=P=>{let s=0;for(let i=1;i<P.length;i++)s+=dist(P[i-1],P[i]);return s};
const K=Object.keys(N),D={};for(const a of K){D[a]={};for(const b of K)D[a][b]=a===b?[0,a]:[1e9,null]}
for(const [a,b] of A){const d=dist(N[a],N[b])+(N[a][2]!==N[b][2]&&(a==='e'||b==='e')?20:0);D[a][b]=[d,b];D[b][a]=[d,a]}
for(const k of K)for(const i of K)for(const j of K)if(D[i][k][0]+D[k][j][0]<D[i][j][0])D[i][j]=[D[i][k][0]+D[k][j][0],D[i][k][1]];
const medio=(i,j)=>{const L=[N[i]];while(i!==j){i=D[i][j][1];L.push(N[i])}return L};
/* lugar de parada: se une al tramo más cercano de su nivel */
function lugar(x,z,f,g){let m=null;for(const [a,b] of A){const P=N[a],Q=N[b];if(P[2]!==f||Q[2]!==f)continue;const vx=Q[0]-P[0],vz=Q[1]-P[1],k=Math.max(0,Math.min(1,((x-P[0])*vx+(z-P[1])*vz)/(vx*vx+vz*vz))),q=[P[0]+vx*k,P[1]+vz*k,f],l=Math.hypot(q[0]-x,q[1]-z);if(!m||l<m.l)m={l,a,b,q}}
  return {x,z,f,g,a:m.a,b:m.b,ap:m.l>.05?[m.q,[x,z,f]]:[[x,z,f]]}}
function ruta(X,Y){const sal=[...X.ap].reverse();if(X.a===Y.a&&X.b===Y.b){const P=[...sal,...Y.ap];return {P,l:largo(P)}}
  let m=null;for(const i of [X.a,X.b])for(const j of [Y.a,Y.b]){const l=largo([sal[sal.length-1],N[i]])+D[i][j][0]+largo([N[j],Y.ap[0]]);if(!m||l<m.l)m={l,i,j}}
  const P=[...sal,...medio(m.i,m.j),...Y.ap];return {P,l:largo(P)}}
/* dónde se para el inspector para mover cada puerta: a un lado del paso */
const P8={A16:[34.8,-2.4],A17:[38.4,-2.4],A22:[38.4,3.2],A23:[34.8,5.2],A13:[48.1,-5.2],A10:[82,-5.2]};
export const PUESTO={};
{const pone=(id,f,d,x,z)=>{PUESTO[id]=lugar(x,z,f,Math.atan2(d.x-x,d.z-z))};
  for(const id in PTA){const d=PTA[id],c=Math.min(d.a/2-.45,2.2);if(d.e==='x')pone(id,0,d,d.x+1,d.z+(d.z<0?c:-c));else pone(id,0,d,d.x+c,d.z+(d.z<0?-1:1))}
  for(const id in P8)pone(id,1,ESCL[id],...P8[id]);
  pone('PA',0,PSALA.PA,6.5,4.7);pone('PB',0,PSALA.PB,6.5,1.6)}
/* lugar de cada uno detrás del inspector: [atrás, a un lado] */
const FILA=[[0,0],[-1.2,.6],[-3,0],[-1.7,-.25]];
export class Equipo{
  /* mov: cambios de puerta {id,ab,t,lo,hi} · proc: procesos {id,k|nodos,t0,t1,puertas} · ini: puertas abiertas al empezar el día */
  constructor(mov,proc,ini){this.S=[];this.E={};this.R=[];this.J=mov;for(const id of ini)this.E[id]=[{h:-1e9,ab:1}];
    const T=mov.map(j=>({...j,j,p:1,pre:[]})),V=proc.map(c=>{const m=c.nodos?revisaPasillo(c,0,false):revisaSala(c,0),r={r:1,c,dur:m.dur,lo:c.t0+.1,hi:c.t1-m.dur-.3,pre:[]};if(!c.nodos)r.B=lugar(...m.puerta,1);return r});
    for(const r of V)if(r.c.tras){const s=V.find(y=>y.c.id===r.c.tras);if(s)r.pre.push(s)}
    /* cerrar, revisar, abrir: en ese orden dentro de cada proceso, y cada puerta en el orden de sus cambios */
    for(const r of V){r.pt=[];for(const x of T){if(!r.c.puertas.includes(x.id))continue;if(!x.ab&&x.t>=r.c.t0-5.01&&x.t<=r.c.t1+.01){r.pre.push(x);if(x.lo0!==undefined)x.lo=Math.min(x.lo,Math.max(x.lo0,r.c.t0));x.hi=Math.min(x.hi,Math.max(x.lo,r.hi-.5));r.pt.push(x);x.pr=1}else if(x.ab&&x.t>=r.c.t0&&x.t<=r.c.t1+5){x.pre.push(r);r.hi=Math.min(r.hi,x.hi-r.dur-.3);r.pt.push(x);x.pr=1}}}
    const ult={};for(const x of [...T].sort((a,b)=>a.t-b.t||a.ab-b.ab)){if(ult[x.id])x.pre.push(ult[x.id]);ult[x.id]=x}
    let P=[...T,...V],tau=-60,en_=lugar(147,-3.7,1,-Math.PI/2);this.S.push({t0:-1e9,t1:-60,c:camino([[148,-3.6,1,0,0],[147,-3.7,1,0,0]]),q:1});
    const meta=x=>{if(x.p)return PUESTO[x.id];if(x.B)return x.B;const m=revisaPasillo(x.c,0,false).cabos.map(q=>lugar(q[0],q[1],x.c.bloque?1:0,0));const a=ruta(en_,m[0]).l,b=ruta(en_,m[1]).l;x.inv=b<a;return m[x.inv?1:0]};
    while(P.length){
      let C=P.filter(x=>x.pre.every(y=>y.h!==undefined));if(!C.length)C=P;
      for(const x of C){x.m=meta(x);x.v=x.m===en_?{l:0}:ruta(en_,x.m);x.d=x.v.l/ANDA}
      /* la ronda de tiendas no detiene a los pasajeros: si por hacerla se atrasa una puerta, una sala o un pasillo, va después */
      const ini_=x=>Math.max(tau+x.d,x.lo),cede=x=>{const f=ini_(x)+x.dur;return C.some(y=>!(y.r&&y.c.tras)&&y.lo<f&&Math.max(f+ruta(x.m,y.m).l/ANDA,y.lo)>y.hi&&ini_(y)<=y.hi+3)};
      const Z=C.filter(x=>!(x.r&&x.c.tras&&cede(x)));if(Z.length)C=Z;
      const antes=Math.min(...C.map(x=>x.lo-x.d));if(antes>tau)tau=antes;
      const L=C.filter(x=>x.lo-x.d<=tau+1e-6),u=L.reduce((a,b)=>b.hi<a.hi?b:a);let x=u;const L3=tau+u.d>u.hi?L.filter(y=>y.hi<=u.hi+3):0;
      /* si ya no alcanza, primero lo más cercano de lo que urge */
      if(L3)x=L3.reduce((a,b)=>b.d<a.d?b:a);else
      for(const y of [...L].sort((a,b)=>a.d-b.d)){if(y===u||y.d>=x.d&&x!==u)break;const f=Math.max(tau+y.d,y.lo)+(y.dur||ACCION);if(f+(y.m===u.m?0:ruta(y.m,u.m).l/ANDA)<=u.hi){x=y;break}}
      const g=tau+x.d;if(x.v.P&&x.v.l>.05)this.S.push({t0:tau,t1:g,c:camino(x.v.P.map(q=>[q[0],q[1],q[2],0,0])),B:x.m,x});
      const s=Math.max(g,x.lo);x.sale=tau;
      if(x.p){this.S.push({t0:g,t1:s+ACCION,B:x.m,x,desde:s});x.h=s+ACCION;x.j.h=s+ACCION/2;(this.E[x.id]=this.E[x.id]||[]).push({h:x.j.h,ab:x.ab});tau=x.h;en_=x.m}
      else{const r=x.c.nodos?revisaPasillo(x.c,s,x.inv):revisaSala(x.c,s);this.S.push({t0:g,t1:s,B:x.m,x});this.S.push({t0:s,t1:s+r.dur,r,x});x.h=s+r.dur;x.rev=r;tau=x.h;en_=x.c.nodos?lugar(r.sale[0],r.sale[1],x.c.bloque?1:0,0):x.m}
      P=P.filter(y=>y!==x)}
    for(const id in this.E)this.E[id].sort((a,b)=>a.h-b.h);
    for(const r of V){const c=r.c,cie=r.pt.filter(x=>!x.ab),abr=r.pt.filter(x=>x.ab),ini=r.rev.ini,listo=ini+r.dur,todo=Math.max(listo,...abr.map(x=>x.h));
      this.R.push({...c,sitios:sitiosDe(c).map(s=>s.n),ini,listo,dur:r.dur,desde:Math.min(r.sale,...cie.map(x=>x.sale)),hasta:todo,cierra:cie.map(x=>({id:x.id,h:x.h})).sort((a,b)=>a.h-b.h),abre:abr.map(x=>({id:x.id,h:x.h})).sort((a,b)=>a.h-b.h),
        tarde:Math.max(0,todo-c.t1),fase:t=>t<ini?0:t<listo?1:t<todo?2:3})}
    this.R.sort((a,b)=>a.t0-b.t0)}
  abierta(id,t){let a=0;for(const j of this.E[id]||[]){if(j.h>t)break;a=j.ab}return !!a}
  seg(t){const S=this.S;let a=0,b=S.length-1;while(a<b){const m=a+b+1>>1;if(S[m].t0<=t)a=m;else b=m-1}return a}
  /* dónde está cada uno (0 inspector, 1 seguridad, 2 guía, 3 canino). Al pasar de una tarea a otra se acomodan caminando */
  pos(q,t,o){const i=this.seg(t),s=this.S[i],d=.07;this.en(i,q,t,o);if(q&&i&&t<s.t0+d){const w={};this.en(i-1,q,s.t0-1e-6,w);const k=(t-s.t0)/d,D=Math.hypot(o.x-w.x,o.z-w.z);if(D>.15){o.x=w.x+(o.x-w.x)*k;o.z=w.z+(o.z-w.z)*k;o.f=w.f+(o.f-w.f)*k;if(!o.m){o.m=1;o.s=D*k}}}return true}
  en(i,q,t,o){const s=this.S[i];o.sent=0;o.h=0;
    if(s.r){s.r.pos(q,Math.min(t,s.t1-1e-6),o);if(t>=s.t1)o.m=0;return}
    let c=s,j=i;while(!c.c&&!c.r&&j)c=this.S[--j];
    if(c.r){c.r.pos(q,c.t1-1e-6,o);o.m=0;o.pose=24}else{const L=c.c.L,x=c===s?Math.min(L,(t-s.t0)*ANDA):L,[ad,la]=FILA[q],y=Math.max(0,x+ad);en(c.c,y,0,o);if(la){o.x+=Math.cos(o.g)*la;o.z-=Math.sin(o.g)*la}o.s=y;o.m=x<L&&t<s.t1&&y>0?1:0;o.pose=24}
    if(!q&&s.B&&!s.c&&s.B.g!==undefined){o.g=s.B.g;if(s.desde!==undefined&&t>=s.desde&&t<s.t1)o.pose=25}
    if(!q&&s.c&&t>=s.t1&&s.B)o.g=s.B.g||o.g}
  /* si a esa hora no trabaja en un proceso, cuándo empieza el siguiente trabajo que sí es de uno; null = no hay más */
  salta(t){const i=this.seg(t),de=s=>s.x&&(s.x.r||s.x.pr);if(de(this.S[i])&&t<this.S[i].t1+.05)return t;const n=this.S.slice(i+1).find(de);return n?n.t0:null}
  /* qué está haciendo, en palabras */
  hace(t){const i=this.seg(t),s=this.S[i],x=s.x;if(!x||t>=s.t1)return null;if(x.p)return {va:!!s.c,id:x.id,ab:x.ab};return {va:!s.r,proc:x.c}}}
