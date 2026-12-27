/* Pasajeros de cada vuelo en función de la hora. No guarda estado: a la misma hora, siempre la misma escena.
   Por eso se puede mover la barra de la hora hacia atrás y hacia adelante. */
import {revision} from './revision.js';
import {rutaDes,rutaSala,rutaAbordo,camino,en,SALA,lugares,ESCL,cruza} from './geo.js';
const VEL=72;               /* metros por minuto: paso normal con maleta */
const LUG={};for(const k in SALA)LUG[k]=lugares(SALA[k]);
export {LUG};
export const ANCHO=/A33\d|A34\d|A35\d|B7[5678]\d|B78/;
const azar=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)};

export class Flujos{
  constructor(api){this.api=api;this.k='';this.V=[];this.R=[];this.lista={}}
  /* arma los vuelos cuando cambian los datos, las puertas a mano o los daños */
  arma(){const {api}=this,st=api.st(),k=api.firma();if(k===this.k)return false;this.k=k;
    /* cambios de sala: la revisión termina antes de que entren los pasajeros del vuelo siguiente */
    this.R=api.cambios().map(revision);this.lista={};for(const r of this.R)this.lista[r.b.i]=r.listo;
    this.V=st.acc.map((a,i)=>this.vuelo(a,i)).filter(Boolean);return true}
  revisiones(t){return this.R.filter(r=>t>=r.ini&&t<r.fin)}
  vuelo(a,i){const {api}=this,m=(a.v||'').match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),ancho=ANCHO.test(a.v||''),N=ancho?240:150,fin=a.ini+a.dur,llega=a.acc==='des';
    const v={a,i,ancho,N,fin,llega,c:a.tipo+(llega?'D':'E'),nom:(a.v||'').split(' · ')[0].replace('?','').trim()||'sin número',al:m?m[1]:'',semilla:i*37%997};
    if(llega&&a.bus){v.N=0;v.remoto=true;return v} /* llega remoto: no pasa por los pasillos del 4.70 */
    const pasos=[];for(let t=Math.floor(a.ini/5)*5;t<fin;t+=5)pasos.push(t);
    if(llega){
      const mem={};v.tr=pasos.map(t=>{const r=api.rutear(t).rutas.find(x=>x.a.i===i);if(!r||!r.ok)return {t,ok:false,aun:!r};const kk=r.pasos.join();return {t,ok:true,puertas:r.puertas,pasos:r.pasos,c:mem[kk]=mem[kk]||this.des(a,ancho,r)}});
      const base=v.tr.find(x=>x.ok);v.base=base?base.c:this.des(a,ancho,{nodos:['R3'],pasos:[]});
      const walk=v.base.c.L/VEL,vent=Math.max(2,Math.min(N/14,a.dur-walk-1.5));v.T0=k=>a.ini+.6+vent*(k+azar(v.semilla,k)*.6)/N;
      /* si no hay camino, la gente espera en el puente hasta que lo haya */
      let bloq=0;v.pax=[];
      for(let k=0;k<N;k++){const t0=v.T0(k),j=Math.max(0,Math.min(v.tr.length-1,Math.floor((t0-pasos[0])/5)));
        if(v.tr[j]?.ok){v.pax.push({t0,c:v.tr[j].c.c});continue}
        const sig=v.tr.slice(j).find(x=>x.ok),q=bloq++;v.pax.push({t0,c:(sig?sig.c:v.base).c,alto:Math.max(1,(sig?sig.c:v.base).tope-1-q*.55),sale:sig?sig.t+q*.05:Infinity})}
      v.espera=bloq;
    }else{
      const p=a.psn,punta=p==='19'||p==='20',S=SALA[punta?'P':p];v.S=S;v.L=LUG[punta?'P':p];v.ing=camino(rutaSala(p,a.tipo));v.cruza=cruza(v.ing.P);
      v.ab={};for(const b of S.bl)v.ab[b.a]=camino(rutaAbordo(p,ancho,a.bus,b.a));
      const D=a.dur,w=Object.values(v.ab)[0].L/VEL;
      /* entran a la sala en la primera parte y abordan en la última; el último entra al avión 2 min antes de salir */
      const iniAb=api.abordaIni(a),finAb=Math.max(fin-2-w,iniAb+1.5),libre=this.lista[i],iA=Math.max(a.ini-Math.min(v.ing.L/VEL,6),libre===undefined?-Infinity:libre+.3-(v.ing.L-14)/(VEL*1.16)),fA=Math.max(iA+2,iniAb+(finAb-iniAb)*.35-v.ing.L/VEL*.6);
      v.iniAb=iniAb;
      /* esclusa que necesita y está cerrada por daño: se hace fila frente a ella */
      const R=api.reglaEsc(a).ab,roto=R.find(id=>(api.st().danos||{})[id]==='c');let alto=Infinity;
      if(roto){const d=ESCL[roto],i2=v.ing.P.findIndex(q=>Math.hypot(q[0]-d.x,q[1]-d.z)<.4);if(i2>0)alto=v.ing.S[i2]-1}
      v.roto=alto<Infinity?roto:null;
      const sinCam=punta&&!a.bus&&pasos.every(t=>{const r=api.rutear(t).rutas.find(x=>x.a.i===i);return r&&!r.ok});v.sinCam=sinCam;
      const off=(i*53)%v.L.sillas;v.pax=[];
      for(let k=0;k<N;k++){const l=v.L[k<v.L.sillas?(k+off)%v.L.sillas:Math.min(v.L.length-1,k)],ta=iA+(fA-iA)*(k+azar(v.semilla,k))/N,ab=v.ab[l[4]],g=ab.P[0];
        const u=v.ing.P[v.ing.P.length-1],d1=Math.hypot(l[0]-u[0],l[4]-u[1]),d2=Math.abs(l[1]-l[4]),d3=Math.abs(l[2]-l[0]);
        const e1=Math.hypot(l[0]-g[0],l[4]-g[1]);
        const orden=azar(v.semilla+5,k);v.entro=Math.max(v.entro||0,ta+v.ing.L/(VEL*.86)+.2);let tb=iniAb+(finAb-iniAb)*orden-(d3+d2+e1)/VEL;tb=Math.max(tb,ta+(v.ing.L+d1+d2+d3)/VEL+.3);
        v.pax.push({ta,tb:sinCam?Infinity:tb,l,ab,g,u,d1,d2,d3,e1,alto:alto-k*.45})}
    }
    return v}
  des(a,ancho,r){const {P,tope}=rutaDes(a.psn,ancho,r.nodos,r.pasos),c=camino(P);return {c,tope:c.S[tope]}}
  /* dónde va el pasajero k a la hora t. Devuelve false si no está en escena. o: x,z,f,h,g (giro), s (camino andado), m (se mueve), sent */
  pos(v,k,t,o){const p=v.pax[k];if(!p)return false;const lado=azar(v.semilla+9,k)*2-1,vel=VEL*(.86+.3*azar(v.semilla+3,k));o.sent=0;o.m=1;o.banca=p.l?p.l[5]:0;
    if(v.llega){if(t<p.t0||t>v.fin+4)return false;let s=(t-p.t0)*vel;
      if(p.alto!==undefined){if(t<p.sale){if(s>=p.alto){s=p.alto;o.m=0}if(t>v.fin)return false}else s=p.alto+(t-p.sale)*vel}
      if(s>=p.c.L){o.fin=1;return false}en(p.c,s,lado,o);o.s=s;return true}
    if(t<p.ta||t>v.fin)return false;let s=(t-p.ta)*vel;const l=p.l;
    if(p.alto<Infinity){const q=Math.max(1,p.alto);if(s>=q){s=q;o.m=0}en(v.ing,s,lado,o);o.s=s;return true}
    if(s<v.ing.L){en(v.ing,s,lado,o);o.s=s;return true}
    const f=v.S.f;o.f=f;o.h=0;
    if(t<p.tb){let r=s-v.ing.L;o.s=s;
      if(r<p.d1){const q=r/p.d1;o.x=p.u[0]+(l[0]-p.u[0])*q;o.z=p.u[1]+(l[4]-p.u[1])*q+lado*.35*Math.sin(q*3.1416);o.g=Math.atan2(l[0]-p.u[0],l[4]-p.u[1]);return true}
      r-=p.d1;if(r<p.d2){o.x=l[0];o.z=l[4]+(l[1]-l[4])*r/p.d2;o.g=l[1]>l[4]?0:Math.PI;return true}
      o.m=0;o.x=l[2];o.z=l[1];o.sent=l[5];o.g=l[5]?(l[3]>0?Math.PI/2:-Math.PI/2):l[3];return true}
    let r=(t-p.tb)*vel;o.s=r;
    if(r<p.d3+p.d2){r=Math.max(0,r-p.d3);o.x=l[0];o.z=l[1]+(l[4]-l[1])*(p.d2?r/p.d2:1);o.g=l[1]>l[4]?Math.PI:0;return true}
    r-=p.d3+p.d2;if(r<p.e1){const q=r/p.e1;o.x=l[0]+(p.g[0]-l[0])*q;o.z=l[4]+(p.g[1]-l[4])*q;o.g=Math.atan2(p.g[0]-l[0],p.g[1]-l[4]);return true}
    r-=p.e1;if(r>=p.ab.L){o.fin=1;return false}en(p.ab,r,lado,o);o.s=r;return true}
  /* cuántos ya terminaron y cuántos van en camino */
  cuenta(v,t){if(t<v.a.ini-8)return {ya:0,va:0};if(t>=v.fin+4)return {ya:v.pax?v.N-(v.llega?this.sinSalir(v):v.roto||v.sinCam?v.N:0):0,va:0};
    let ya=0,va=0;const o={};for(let k=0;k<v.N;k++){o.fin=0;if(this.pos(v,k,t,o))va++;else if(o.fin)ya++}return {ya,va}}
  sinSalir(v){return v.pax.filter(p=>p.sale===Infinity).length}
  enEscena(t){return this.V.filter(v=>t>=v.a.ini-6&&t<v.fin+4)}
}
