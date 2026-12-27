/* La operación en plataforma: señalero, guías de ala, calzos, conos, banda, carros de equipaje, planta, combustible,
   comidas y el tractor que empuja el avión a la salida. Todo sale de la hora: a la misma hora, la misma escena.
   Las tareas y los lugares se tomaron del modelo general (52d-sim-servicio.js); los tiempos son supuestos. */
import {PUENTE} from './geo.js';
const VEL=280; /* metros por minuto: 17 km/h */
/* dónde esperan los equipos de cada posición: primer puesto, hacia dónde sigue la fila y hacia dónde miran */
const ESPERA={'22':[-8,-7,0,-1,-1,0],'24':[14,-25,1,0,0,-1],'27':[84,-25,1,0,0,-1],'17':[48,25,1,0,0,1],'15':[113,25,1,0,0,1],'19':[11,41,0,1,-1,0],'20':[-8,9,0,1,-1,0]};
const FILA=[['tractor',0],['banda',4],['planta',7.4],['comida',11],['gasolina',14.8],['carros',18.2]];
const hip=Math.hypot,lim=(x,a,b)=>Math.max(a,Math.min(b,x));
/* camino con las esquinas redondeadas */
function camino(P){for(let k=0;k<3;k++){const o=[P[0]];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],l=hip(b[0]-a[0],b[1]-a[1]),q=Math.min(.25,5/(l||1));if(i)o.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]);if(i<P.length-2)o.push([b[0]-(b[0]-a[0])*q,b[1]-(b[1]-a[1])*q])}o.push(P[P.length-1]);P=o}
  const S=[0];for(let i=1;i<P.length;i++)S.push(S[i-1]+hip(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return {P,S,L:S[S.length-1]}}
function en(c,s){s=lim(s,0,c.L);let i=1;while(i<c.S.length-1&&c.S[i]<s)i++;const a=c.P[i-1],b=c.P[i],k=(s-c.S[i-1])/(c.S[i]-c.S[i-1]||1),l=hip(b[0]-a[0],b[1]-a[1])||1;return [a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,(b[0]-a[0])/l,(b[1]-a[1])/l]}

export class Plataforma{
  constructor(E,EQ,G){this.E=E;this.EQ=EQ;this.G=G;this.c={};this.o={}}
  /* puesto de espera de cada equipo */
  puesto(p,k){const e=ESPERA[p],d=FILA.find(f=>f[0]===k)[1],at=k==='carros'?2:k==='gasolina'?-.5:0;return [e[0]+e[2]*d-e[4]*at,e[1]+e[3]*d-e[5]*at,e[4],e[5]]}
  /* lugar de servicio y camino de ida, según el tipo de avión */
  tarea(p,g,k){const u=g.userData,id=p+u.tipo+k;if(this.c[id])return this.c[id];const b=PUENTE[p],f=b.f,l=[f[1],-f[0]],o=u.o,W=(a,d)=>[o[0]+f[0]*a+l[0]*d,o[1]+f[1]*a+l[1]*d],r=u.r,b2=u.b/2,S=this.puesto(p,k[0]==='b'&&k!=='banda'?'banda':k.replace('2',''));
    let P,via=[],ap;const A=u.ancho;
    if(k==='tractor'){P=[...W(2.6,0),-f[0],-f[1]];ap=W(15,0)}
    else if(k==='planta'){P=[...W(3,-5.4),-f[0],-f[1]];ap=W(11,-7)}
    else if(k==='comida'){P=[...W(-u.p,-(r+4.4)),l[0],l[1]];ap=W(-u.p+1.5,-(r+15))}
    else if(k==='banda'){P=[...W(-u.l*.31,-(r+4.7)),l[0],l[1]];ap=W(-u.l*.31+3,-(r+15))}
    else if(k==='carros'){P=[...W(-u.l*.31-1.5,-(r+10)),-f[0],-f[1]];ap=W(-u.l*.31+17,-(r+11))}
    else{const q=Math.max(r+13.2,.6*b2),at=-(u.l*.285+q*.55);P=[...W(at,-q),-f[0],-f[1]];ap=W(at+17,-q-1)}
    const c=camino([[S[0],S[1]],[S[0]+S[2]*8,S[1]+S[3]*8],...via,ap,[P[0],P[1]]]);return this.c[id]={P,c,S}}
  /* lugar de un equipo: esperando, llegando, trabajando o de vuelta */
  mueve(T,t,t0,t1,mult=1){const d=T.c.L/(VEL*mult);if(t<=t0-d||t>=t1+d)return [...T.S,0];if(t<t0){const q=en(T.c,(1-(t0-t)/d)*T.c.L);return [...q,1]}if(t<=t1)return [...T.P,2];
    /* sale en reversa, gira y vuelve a su puesto */
    const s=T.c.L-(t-t1)/d*T.c.L,q=en(T.c,s),h=T.c.L-s,k=lim((h-7)/6,0,1),a0=Math.atan2(q[2],q[3]),a=a0+Math.PI*k*k*(3-2*k);return [q[0],q[1],Math.sin(a),Math.cos(a),1]}
  pinta(p,v,g,t){const {EQ,G}=this,pon=(k,q)=>EQ.pon(k,q[0],q[1],q[2],q[3]);
    if(!v||!g){for(const [k] of FILA)pon(k,this.puesto(p,k));return}
    const u=g.userData,b=PUENTE[p],f=b.f,l=[f[1],-f[0]],d=(1-v.entra)*70,o=u.o,W=(a,e)=>[o[0]+f[0]*a+l[0]*e,o[1]+f[1]*a+l[1]*e],r=u.r,b2=u.b/2;
    const a=v.llega===null?-1e9:v.llega+2.6,s=v.sale,larga=s-a>95,turno=(x,y,m)=>{ /* entrada y salida de un equipo: una visita, o dos si el avión se queda mucho */
      const A=a+x,B=Math.min(s-y,1e8);if(!larga)return B-A>3?[A,B]:[A,A+Math.max(2,s-A-3)];if(t<a+m+8)return [A,a+m];return v.emb?[s-y-m+4,B]:[1e8,1e9]};
    const pone=(k,w,mult)=>{const T=this.tarea(p,g,k),q=this.mueve(T,t,w[0],w[1],mult);pon(k.replace('2',''),q);return q};
    const wb=turno(1.3,6,24),wc=turno(1.8,6.5,22),wp=turno(1,4.6,25),wk=turno(3.5,14,18),wg=!v.emb?[1e8,1e9]:larga?[s-34,s-17]:[Math.max(a+5,s-34),Math.max(a+12,s-15)];
    const qb=pone('banda',wb),qc=pone('carros',wc);pone('planta',wp);pone('comida',wk);const qg=pone('gasolina',wg);
    /* tractor: llega antes de la salida, empuja el avión hacia atrás y vuelve */
    const T=this.tarea(p,g,'tractor');if(v.emb&&t>s-9&&t<s+3){const fin=s+2.55;if(t<s)pon('tractor',this.mueve(T,t,s-6,1e9));else if(t<fin){const w=W(2.6-d,0);EQ.pon('tractor',w[0],w[1],-f[0],-f[1])}else{const w=W(2.6-d,0),q=en(T.c,T.c.L*(1-(t-fin)/.45)),k=lim((t-fin)/.45,0,1);EQ.pon('tractor',w[0]*(1-k)+q[0]*k,w[1]*(1-k)+q[1]*k,q[2]*-1*(1-k)-q[2]*k,-q[3])}
      if(t>s-6&&t<fin){const w=W(-2.4-d,0);EQ.pon('barra',w[0],w[1],f[0],f[1])}}else pon('tractor',T.S);
    /* conos y calzos mientras está parqueado */
    if(t>a+.9&&t<s-2){for(const [x,z] of [[2.2,0],[-u.l*.5,b2+1.4],[-u.l*.5,-b2-1.4],[-u.l*.3,b2*.36],[-u.l*.3,-b2*.36],[-u.l-1.5,1.6],[-u.l-1.5,-1.6]]){const w=W(x,z);EQ.pon('cono',w[0],w[1],1,0)}}
    /* ---- personal ---- */
    const H=o=>Math.atan2(o[0],o[1]),per=(w,di,x={})=>{const q=this.o;q.x=w[0];q.z=w[1];q.f=0;q.h=-4.68;q.g=H(di);q.m=0;q.s=0;q.pose=24;q.pose2=0;q.mz=0;Object.assign(q,x);G.ponE('sen',q,{ar:x.ar||'#24364f',ab:'#24364f',col:'#111827',pal:x.pal})},nf=[-f[0],-f[1]];
    const llegando=t<a+1.5&&t>a-5,yendo=v.emb&&t>s-3&&t<s+3;
    if(llegando){const ya=v.entra>.985,k=(Math.sin(t*60*2.4)+1)/2,w=W(8.5,0);per(w,nf,ya?t<a+.5?{pose:30,pal:1}:{pose:24,pal:1}:{pose:28,pose2:29,mz:k,pal:1})}
    for(const e of [-1,1])if(t<a+.8&&t>a-5||yendo){const w=W(-u.l*.46-d,e*(b2+2.2)),mv=d>.3&&d<69.7;per(w,yendo&&!mv?[-l[0]*e,-l[1]*e]:yendo?nf:f,mv?{m:1,s:d*1.0}:{pose:31,pal:1})}
    if(yendo){const mv=d>.3&&d<69.7,w=W(4.5-d,2.6);per(w,nf,mv?{m:1,s:d}:{})}
    if(qb[4]===2){const w=W(-u.l*.31+1.9,-(r+7.6));per(w,[-l[0],-l[1]]);const n=(t*60%14)/14,x=n<.5?n*2:2-n*2,w2=W(-u.l*.31-1.9,-(r+7+x*1.9));per(w2,n<.5?[-l[0],-l[1]]:l,{m:1,s:x*1.9})}
    if(qg[4]===2){const w=[qg[0]+l[0]*2.1,qg[1]+l[1]*2.1];per(w,[-l[0],-l[1]],{ar:'#7a2e1f'})}
  }}
export {ESPERA};
