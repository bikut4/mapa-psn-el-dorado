/* Cambio de sala: cuando una sala pasa de nacional a internacional (o al revés), un inspector con seguridad y una guía con
   canino la recorren vacía antes de recibir al siguiente vuelo. Como los pasajeros, todo sale de la hora: no guarda estado. */
import {rutaSala,cruza,camino,SALA,PASO_BANCA,Y47} from './geo.js';
const ANDA=70,REVISA=38,PERRO=46;           /* metros por minuto: por el pasillo, mirando la sala y con el canino entre las sillas */
/* recorrido entre las filas de sillas: entra por un pasillito y vuelve por el siguiente */
function filas(b,alReves){const n=Math.round((b.x1-b.x0)/PASO_BANCA),X=[];for(let i=0;i<n;i++)X.push(b.x0+(i+.5)*PASO_BANCA);if(alReves)X.reverse();const lejos=Math.abs(b.z0-b.a)>Math.abs(b.z1-b.a)?b.z0-.5:b.z1+.5,P=[];
  X.forEach((x,i)=>{const ida=i%2===0;P.push([x,ida?b.a:lejos],[x,ida?lejos:b.a])});if(X.length%2)P.push([X[X.length-1],b.a]);return P}
/* actor que recorre una línea con pausas: tramos [t0,t1,s0,s1] */
class Actor{constructor(id,P,o={}){this.id=id;this.c=camino(P.map(p=>[p[0],p[1],p[2]??o.f??1,p[3]||0,0]));this.T=[];this.o=o;this.t=0;this.s=0}
  espera(m,pose){if(m>0){this.T.push([this.t,this.t+m,this.s,this.s,pose||24]);this.t+=m}return this}
  hasta(s,v){s=Math.min(this.c.L,s);if(s>this.s){const d=(s-this.s)/v;this.T.push([this.t,this.t+d,this.s,s,0]);this.t+=d;this.s=s}return this}
  s2(i){return this.c.S[i]}
  punto(s,o){const {P,S,L}=this.c;s=Math.max(0,Math.min(L,s));let a=1,b=P.length-1;while(a<b){const m=a+b>>1;if(S[m]<s)a=m+1;else b=m}const p=P[a-1],q=P[a],k=S[a]>S[a-1]?(s-S[a-1])/(S[a]-S[a-1]):0;o.x=p[0]+(q[0]-p[0])*k;o.z=p[1]+(q[1]-p[1])*k;o.f=p[2]+(q[2]-p[2])*k;o.h=0;return o}
  /* dónde está a la hora t; ade: adelanto en metros (el perro va delante de su guía), lat: hacia un lado */
  en(t,o,ade=0,lat=0){const T=this.T;if(!T.length||t<T[0][0]||t>=T[T.length-1][1])return false;let i=0;while(i<T.length-1&&t>=T[i][1])i++;const [a,b,s0,s1,pose]=T[i],s=s0+(s1-s0)*(b>a?(t-a)/(b-a):0)+ade;const u={},w={};this.punto(s-.45,u);this.punto(s+.45,w);this.punto(s,o);const dx=w.x-u.x,dz=w.z-u.z,l=Math.hypot(dx,dz);o.g=l>.05?Math.atan2(dx,dz):0;if(lat&&l>.05){o.x+=dz/l*lat;o.z-=dx/l*lat}o.s=s;o.m=s1>s0?1:0;o.pose=pose;o.sent=0;return true}}
export function revision(c){
  const k=c.k,S=SALA[k],punta=k==='P',f=S.f,acc=rutaSala(punta?'20':k,'nal').map(p=>[p[0],p[1],p[2],0]),n=acc.length,[ex,ez]=acc[n-1];
  /* punto donde la guía espera, fuera de la sala, a que salga el último pasajero */
  let dentro;
  if(punta){const [b1,b2]=S.bl;dentro=[[20.4,b1.a],[b1.x1,b1.a],...filas(b1,true),[6.8,b1.a],[6.8,b2.a],...filas(b2,false),[b2.x1,b2.a],[20.4,b2.a]]}
  else{const b=S.bl[0],rev=ex>(b.x0+b.x1)/2;dentro=[[rev?b.x1:b.x0,b.a],...filas(b,rev),[S.g,b.a]]}
  const vuelta=[...acc].reverse(),P=L=>[...acc,...L.map(p=>[p[0],p[1],f]),...vuelta];
  const gu=new Actor('guia',P(dentro));
  const pas=punta?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{const b=S.bl[0],q=[];const rev=ex>(b.x0+b.x1)/2,a=rev?b.x1:b.x0,z=rev?b.x0:b.x1;for(let i=0;i<=4;i++)q.push([a+(z-a)*i/4,b.a]);q.push([S.g,b.a],[S.g,b.a+Math.sign(b.z0-b.a||1)*1.2],[S.g,b.a],[(S.g+ex)/2,b.a]);return q})();
  const ins=new Actor('ins',P(pas)),Lacc=gu.s2(n-1);
  /* el equipo sale para llegar a la puerta cuando ya abordó el último pasajero */
  const t0=c.t0;gu.t=t0+.15-Lacc/ANDA;ins.t=gu.t+.12;
  gu.hasta(Lacc,ANDA).hasta(gu.s2(n-1+dentro.length),PERRO);ins.hasta(Lacc,ANDA);
  pas.forEach((p,i)=>{ins.hasta(ins.s2(n+i),REVISA);ins.espera(i===pas.length-1?0:i===pas.length-3?.5:.28,i===pas.length-3?25:24)});
  /* de vuelta en la entrada, con todo revisado, el inspector registra la sala como lista */
  ins.hasta(ins.s2(n+pas.length),REVISA);const sg=gu.s2(n+dentro.length)-2.6,junta=Math.max(gu.t+(sg-gu.s)/ANDA,ins.t); /* la guía espera un paso atrás */
  gu.hasta(sg,ANDA);ins.espera(junta-ins.t+.55,25);const listo=ins.t;gu.espera(listo-gu.t-.1);
  gu.hasta(gu.c.L,ANDA);ins.hasta(ins.c.L,ANDA);
  return {...c,cruza:cruza(acc),S,gu,ins,listo,ini:ins.T[0][0],fin:Math.max(gu.t,ins.t),entra:[ex,ez,f],tarde:Math.max(0,listo-c.t1),
    pos(q,t,o){return q===0?ins.en(t,o):q===1?ins.en(t,o,-1.5,.55):q===2?gu.en(t,o,0,.0):gu.en(t,o,1.35,-.12)},
    /* fase: 0 viene, 1 revisa, 2 lista */
    fase:t=>t<t0+.1?0:t<listo?1:2}}
export const EQUIPO=[['ins',{ar:'#e9edf2',ab:'#1f2a3d'},'Inspector'],['seg',{ar:'#1d2b4a',ab:'#1d2b4a'},'Seguridad'],['seg',{ar:'#4a5138',ab:'#4a5138'},'Guía canino'],['can',{},'Canino']];
