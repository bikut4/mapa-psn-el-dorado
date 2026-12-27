/* El turno del inspector cuando lo hace el usuario: las mismas tareas del plan (equipo.js), en su orden, pero cada puerta cambia solo
   cuando él la mueve. Para eso se cambian las horas de `F.eq` en memoria: lo que falta queda «para nunca» y los pasajeros esperan;
   al hacerlo se le pone la hora real. Al salir se vuelve a armar el plan (F.k=''). */
import {PUESTO} from './equipo.js';
import {revisaPasillo} from './revision.js';
import {sitiosDe} from './sitios.js';
import {PTA,PSALA,ESCL,SALA} from './geo.js';
const NUNCA=1e6;
export class Turno{
  constructor(F,t){this.F=F;this.F.k='';F.arma();this.empieza(t)}
  empieza(t){const eq=this.eq=this.F.eq,ya=new Set();this.extra=[];this.L=[];
    for(const s of eq.S){const x=s.x;if(!x||ya.has(x))continue;ya.add(x);if(x.p)this.L.push({id:x.id,ab:x.ab,j:x.j,h:x.j.h,lo:x.lo,hi:x.hi,m:PUESTO[x.id]});
      else{const r=eq.R.find(r=>r.id===x.c.id),c=x.c,S=c.nodos?null:SALA[c.k],P=c.bloque?[]:c.nodos?revisaPasillo(c,0,x.inv).cabos.map(q=>[q[0],q[1],0]):S.bl.flatMap(b=>[[b.x0+1,b.a,S.f],[b.x1-1,b.a,S.f]]);if(c.nodos&&x.inv)P.reverse();
        /* y cada baño, cuarto o tienda que le toca: se entra hasta el fondo */
        const Q=sitiosDe(c).map(s=>[s.v[0],s.v[1],s.f,s.n]);if(c.bloque)Q.sort((a,b)=>b[0]-a[0]);if(c.nodos&&P.length)P.splice(1,0,...(P[0][0]>P[1][0]?Q.sort((a,b)=>b[0]-a[0]):Q.sort((a,b)=>a[0]-b[0])));else P.push(...Q);this.L.push({rev:r,h:r.listo,lo:x.lo,hi:r.t1,P,v:P.map(()=>0)})}}
    this.L.sort((a,b)=>a.h-b.h);for(const q of this.L)q.ok=q.h<=t;this.t=t;this.aplica(t)}
  aplica(t){const eq=this.eq,F=this.F;for(const k in eq.E)eq.E[k]=[];
    for(const q of this.L){if(q.rev){const r=q.rev,i=eq.R.indexOf(r),h=q.ok?q.h:NUNCA,n={...r,listo:h,hasta:h,tarde:q.ok?Math.max(0,h-r.t1):0,fase:t=>q.ok&&t>=h?3:1};if(i>=0)eq.R[i]=n;q.rev=n;if(!r.nodos)F.lista[r.b.i]=h}else{q.j.h=q.ok?q.h:NUNCA;(eq.E[q.id]=eq.E[q.id]||[]).push({h:q.j.h,ab:q.ab})}}
    for(const e of this.extra)(eq.E[e.id]=eq.E[e.id]||[]).push(e);for(const k in eq.E)eq.E[k].sort((a,b)=>a.h-b.h);
    F.R=eq.R;this.vuelos(t)}
  vuelos(t){this.tv=t;const F=this.F,A=F.api.st().acc;A.forEach((a,i)=>{if(a.ini<t+40&&a.ini+a.dur>t-5)F.V[i]=F.vuelo(a,i)})}
  pend(){return this.L.filter(q=>!q.ok)}
  esta(id,t){return this.eq.abierta(id,t)}
  maneja(id){return !!(PTA[id]||PSALA[id]||ESCL[id])}
  /* mueve una puerta. Devuelve qué tarea cumplió, o cuál quedó antes de tiempo */
  mueve(id,ab,t){const q=this.L.find(q=>!q.ok&&q.id===id);if(q&&!!q.ab===ab&&t>=q.lo-.5){q.ok=1;q.h=t;q.real=1;this.aplica(t);return {hecha:q}}this.extra.push({id,ab:ab?1:0,h:t});this.aplica(t);return {pronto:q&&!!q.ab===ab?q:null}}
  /* cada tanto: lo que ya quedó como lo pide el plan se da por hecho; y la revisión, al recorrerla de lado a lado */
  revisa(t,o){let r=null;if(Math.abs(t-this.t)>3||t<this.t-.2){this.F.k='';this.F.arma();this.empieza(t);return {salto:1}}this.t=t;
    const q=this.pend()[0];if(q&&q.rev&&t>=q.lo-.5){q.P.forEach((p,i)=>{if(!q.v[i]&&Math.hypot(p[0]-o.x,p[1]-o.z)<(p[3]?1.5:2.6)&&Math.abs((p[2]?8.7:4.7)-o.y)<.8){q.v[i]=1;r={punto:q}}});if(q.v.every(x=>x)){q.ok=1;q.h=t;this.aplica(t);return {hecha:q}}}
    if(q&&q.id&&t>=q.lo&&this.esta(q.id,t)===!!q.ab){q.ok=1;q.h=t;this.aplica(t);return {hecha:q}}
    if(t-this.tv>5)this.vuelos(t);return r}
  /* hora a la que conviene adelantar cuando no hay nada que hacer */
  sig(t){const P=this.pend();if(!P.length)return null;const h=Math.min(P[0].lo,...P.slice(0,12).map(q=>q.hi-3))-.6;return h>t+2?h:null}
}
