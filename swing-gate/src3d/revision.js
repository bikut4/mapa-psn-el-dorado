/* Esterilización de una sala o de un pasillo: el inspector con seguridad revisa y la guía pasa con el canino, sin pasajeros.
   Cada función devuelve cuánto dura y dónde está cada uno a cada hora; el orden del día lo arma equipo.js. */
import {sitiosDe,lazos,PASILLO} from './sitios.js';
import {rutaSala,camino,SALA,PASO_BANCA} from './geo.js';
const ANDA=70,REVISA=38,PERRO=46;           /* metros por minuto: por el pasillo, mirando la sala y con el canino entre las sillas */
/* recorrido entre las filas de sillas: entra por un pasillito y vuelve por el siguiente */
function filas(b,alReves){const n=Math.round((b.x1-b.x0)/PASO_BANCA),X=[];for(let i=0;i<n;i++)X.push(b.x0+(i+.5)*PASO_BANCA);if(alReves)X.reverse();const lejos=Math.abs(b.z0-b.a)>Math.abs(b.z1-b.a)?b.z0-.5:b.z1+.5,P=[];
  X.forEach((x,i)=>{const ida=i%2===0;P.push([x,ida?b.a:lejos],[x,ida?lejos:b.a])});if(X.length%2)P.push([X[X.length-1],b.a]);return P}
/* actor que recorre una línea con pausas: tramos [t0,t1,s0,s1] */
class Actor{constructor(id,P,o={}){this.id=id;this.N=P.map(p=>p[4]||0);this.c=camino(P.map(p=>[p[0],p[1],p[2]??o.f??1,p[3]||0,0]));this.T=[];this.o=o;this.t=0;this.s=0}
  espera(m,pose){if(m>0){this.T.push([this.t,this.t+m,this.s,this.s,pose||24]);this.t+=m}return this}
  hasta(s,v){s=Math.min(this.c.L,s);if(s>this.s){const d=(s-this.s)/v;this.T.push([this.t,this.t+d,this.s,s,0]);this.t+=d;this.s=s}return this}
  s2(i){return this.c.S[i]}
  punto(s,o){const {P,S,L}=this.c;s=Math.max(0,Math.min(L,s));let a=1,b=P.length-1;while(a<b){const m=a+b>>1;if(S[m]<s)a=m+1;else b=m}const p=P[a-1],q=P[a],k=S[a]>S[a-1]?(s-S[a-1])/(S[a]-S[a-1]):0;o.x=p[0]+(q[0]-p[0])*k;o.z=p[1]+(q[1]-p[1])*k;o.f=p[2]+(q[2]-p[2])*k;o.h=0;o.ang=this.N[a]||this.N[a-1];return o}
  /* dónde está a la hora t; ade: adelanto en metros (el perro va delante de su guía), lat: hacia un lado */
  /* recorre hasta el punto i, con una parada corta en cada baño, cuarto o tienda */
  visita(P,i0,i1,v){for(let i=i0;i<=i1;i++){this.hasta(this.s2(i),v);if(P[i][5])this.espera(.12,25)}return this}
  en(t,o,ade=0,lat=0){const T=this.T;if(!T.length||t<T[0][0]||t>=T[T.length-1][1])return false;let i=0;while(i<T.length-1&&t>=T[i][1])i++;const [a,b,s0,s1,pose]=T[i],s=s0+(s1-s0)*(b>a?(t-a)/(b-a):0)+ade;const u={},w={};this.punto(s-.45,u);this.punto(s+.45,w);this.punto(s,o);const dx=w.x-u.x,dz=w.z-u.z,l=Math.hypot(dx,dz);o.g=l>.05?Math.atan2(dx,dz):0;if(o.ang)lat*=.4;if(lat&&l>.05){o.x+=dz/l*lat;o.z-=dx/l*lat}o.s=s;o.m=s1>s0?1:0;o.pose=pose;o.sent=0;return true}}
const junto=(gu,ins)=>(q,t,o)=>q===0?ins.en(t,o):q===1?ins.en(t,o,-1.2,.6):q===2?gu.en(t,o,-1.6,0):gu.en(t,o,-.3,-.25);
export function revisaSala(c,t0){
  const k=c.k,S=SALA[k],punta=k==='P',f=S.f;let acc=rutaSala(punta?'20':k,'nal').slice(-3).map(p=>[p[0],p[1],p[2],0]);if(k==='17')acc.unshift([35,4.1,1,0]);const n=acc.length,[ex,ez]=acc[n-1];
  let dentro;
  if(punta){const [b1,b2]=S.bl;dentro=[[20.4,b1.a],[b1.x1,b1.a],...filas(b1,true),[6.8,b1.a],[6.8,b2.a],...filas(b2,false),[b2.x1,b2.a],[20.4,b2.a]]}
  else{const b=S.bl[0],rev=ex>(b.x0+b.x1)/2;dentro=[[rev?b.x1:b.x0,b.a],...filas(b,rev),[S.g,b.a]]}
  const lz=lazos(sitiosDe(c)),vuelta=[...acc].reverse(),P=L=>[...acc,...L.map(p=>[p[0],p[1],f]),...(punta?[[20.4,3,0],...lz,[20.4,3,0]]:[]),...vuelta,...(punta?[]:[...lz,[acc[0][0],acc[0][1],1]])],gu=new Actor('guia',P(dentro));
  const pas=punta?[[20.4,-2.3],[27,-2.3],[10,-2.3],[6.8,-2.3],[6.8,.7],[6.8,3],[14,3],[27,3],[20.4,3]]:(()=>{const b=S.bl[0],q=[];const rev=ex>(b.x0+b.x1)/2,a=rev?b.x1:b.x0,z=rev?b.x0:b.x1;for(let i=0;i<=4;i++)q.push([a+(z-a)*i/4,b.a]);q.push([S.g,b.a],[S.g,b.a+Math.sign(b.z0-b.a||1)*1.2],[S.g,b.a],[(S.g+ex)/2,b.a]);return q})();
  const ins=new Actor('ins',P(pas)),La=gu.s2(n-1);gu.t=ins.t=t0;
  gu.hasta(La,ANDA).hasta(gu.s2(n-1+dentro.length),PERRO);ins.hasta(La,ANDA);
  pas.forEach((p,i)=>{ins.hasta(ins.s2(n+i),REVISA);ins.espera(i===pas.length-1?0:i===pas.length-3?.5:.28,i===pas.length-3?25:24)});
  /* con todo revisado se juntan en la entrada, el inspector registra la sala como lista y salen */
  ins.hasta(ins.s2(n+pas.length),REVISA);const sg=gu.s2(n+dentro.length)-1.4,junta=Math.max(gu.t+(sg-gu.s)/ANDA,ins.t);
  gu.hasta(sg,ANDA);ins.espera(junta-ins.t+.4,25);gu.espera(ins.t-gu.t+.03);
  /* juntos por los baños que quedan al lado: el canino va detrás del inspector */
  const nl=lz.length+(punta?1:0),salen=(a,Q,i)=>{if(punta){a.visita(Q,i,i+nl,PERRO);a.hasta(a.c.L,ANDA)}else{a.hasta(a.s2(i+vuelta.length-1),ANDA);a.visita(Q,i+vuelta.length,Q.length-1,PERRO)}};
  salen(gu,P(dentro),n+dentro.length);salen(ins,P(pas),n+pas.length);
  const fin=Math.max(gu.t,ins.t);ins.espera(fin-ins.t,24);gu.espera(fin-gu.t,24);
  return {ini:t0,dur:fin-t0,puerta:[acc[0][0],acc[0][1]],pos:junto(gu,ins)}}
/* pasillos en el orden en que se unen, del terminal por la cara 22–27 a la punta y de vuelta por la cara 19–11 */
const ANILLO=[['R2',[[142,-11.2],[126,-11],[122,-12.4],[93,-12.4],[89,-11.2],[56.8,-11.2]]],['R1',[[54.4,-11.4],[42,-12]]],['R0',[[39,-12],[3.4,-12],[1.6,-10.5],[1.6,-7.4]]],['T',[[1.6,-4.6],[1.6,1.5]]],['P',[[1.6,2.8],[1.6,6.2]]],
  ['L0',[[1.6,9],[3.4,12],[22,12.1]]],['L1',[[24.6,12.1],[54,11.8]]],['L2',[[56.8,11.3],[89,11.3],[93,12.1],[122,12.1],[126,11.4],[131,11.4]]]];
/* la línea de un pasillo con la entrada a cada baño y cuarto que tiene al lado, en el orden en que se pasa por ellos */
const conSitios=(k,L)=>{const S=(PASILLO[k]||[]).map(s=>({s,x:s.ida[0][0]})),d=Math.sign(L[L.length-1][0]-L[0][0])||1,O=[];S.sort((a,b)=>(a.x-b.x)*d);let q=0;
  L.forEach((p,i)=>{while(i&&q<S.length&&(S[q].x-p[0])*d<=0)O.push(...lazos([S[q++].s]));O.push([p[0],p[1],0])});return O};
/* el bloque central del 8.70, de un lado: tiendas, baños y cuartos, del terminal hacia la punta */
const porBloque=c=>{const S=[...sitiosDe(c)].sort((a,b)=>b.ida[0][0]-a.ida[0][0]),z=c.bloque==='int'?-2.6:11.6,L=[[143,z,1]];let lejos=1;for(const s of S){if(lejos&&s.ida[0][0]<99){lejos=0;L.push(...(c.bloque==='int'?[[99,-2.6,1],[97.8,-4.8,1]]:[[98.9,11.6,1],[98.9,4.4,1]]))}L.push(...lazos([s]))}return L};
export function revisaPasillo(c,t0,inv){let P;if(c.bloque)P=porBloque(c);else{const I=ANILLO.map((a,i)=>c.nodos.includes(a[0])?i:-1).filter(i=>i>=0);P=ANILLO.slice(Math.min(...I),Math.max(...I)+1).flatMap(x=>conSitios(...x))}
  const cabos=[P[0],P[P.length-1]],R=inv?[...P].reverse():P,gu=new Actor('guia',R),ins=new Actor('ins',R),L=ins.c.L,m=Math.max(1,Math.round(L/16));gu.t=ins.t=t0;gu.espera(.03);
  /* se detienen a mirar cada 16 m de pasillo y en cada sitio */
  const va=a=>{let u=0;for(let i=1;i<R.length;i++){while(!R[i][4]&&!R[i-1][4]&&a.s2(i)-u>16){u+=16;a.hasta(u,PERRO);a.espera(.05,24)}a.visita(R,i,i,PERRO);if(R[i][4])u=a.s2(i)}};va(gu);va(ins);
  ins.espera(Math.max(0,gu.t-ins.t)+.35,25);gu.espera(ins.t-gu.t);
  return {ini:t0,dur:ins.t-t0,cabos,sale:R[R.length-1],pos:junto(gu,ins)}}
export const EQUIPO=[['ins',{ar:'#e9edf2',ab:'#1f2a3d'},'Inspector'],['seg',{ar:'#1d2b4a',ab:'#1d2b4a'},'Seguridad'],['seg',{ar:'#4a5138',ab:'#4a5138'},'Guía canino'],['can',{},'Canino']];
