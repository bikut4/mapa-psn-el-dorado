/* Pasajeros de cada vuelo en función de la hora. No guarda estado: a la misma hora, siempre la misma escena.
   Por eso se puede mover la barra de la hora hacia atrás y hacia adelante. */
import {Equipo} from './equipo.js';
import {rutaDes,rutaSala,rutaAbordo,camino,en,SALA,lugares,ESCL,PTA,PSALA,cruza} from './geo.js';
const VEL=72;               /* metros por minuto: paso normal con maleta */
const LUG={};for(const k in SALA)LUG[k]=lugares(SALA[k]);
export {LUG};
export const ANCHO=/A33\d|A34\d|A35\d|B7[5678]\d|B78/;
/* quienes viajan juntos caminan al lado y a la misma hora */
const junto=(s,k)=>k>0&&azar(s+21,k)<.33&&!(k>1&&azar(s+21,k-1)<.33)?k-1:k;
const azar=(i,j)=>{const x=Math.sin(i*127.1+j*311.7)*43758.5453;return x-Math.floor(x)};

export class Flujos{
  constructor(api){this.api=api;this.k='';this.V=[];this.R=[];this.lista={}}
  /* arma los vuelos cuando cambian los datos, las puertas a mano o los daños */
  arma(){const {api}=this,st=api.st(),k=api.firma();if(k===this.k)return false;this.k=k;
    /* el inspector ordena sus cambios de puerta y las revisiones; los pasajeros esperan a que él habilite su camino */
    this.eq=new Equipo(this.cambios(),api.procesos(),[]);this.R=this.eq.R;this.lista={};for(const r of this.R)if(!r.nodos)this.lista[r.b.i]=r.listo;
    this.V=st.acc.map((a,i)=>this.vuelo(a,i)).filter(Boolean);return true}
  /* todos los cambios de puerta del día: cuándo se necesita cada uno y entre qué horas se puede hacer */
  cambios(){const {api}=this,[t0,t1]=api.dia(),out=[],emb=api.st().acc.filter(a=>a.acc==='emb');
    /* mientras se revisa una sala, su puerta queda cerrada, si ningún otro embarque la necesita a esa hora */
    const cerr=api.procesos().filter(c=>!c.nodos).map(c=>({id:api.PRSALA[c.k],t0:c.t0,t1:c.t1})).filter(c=>!emb.some(a=>a.ini<c.t1&&a.ini+a.dur>c.t0&&api.reglaEsc(a).ab.includes(c.id)));
    const esta=t=>{const R=api.rutear(t),A=new Set();if(t>=t0&&t<t1){for(const id of R.abiertas)if(PTA[id])A.add(id);for(const id of R.esc)if(ESCL[id])A.add(id);const pu=api.puntaSala(t);if(pu.abre.A)A.add('PA');if(pu.abre.B)A.add('PB');for(const c of cerr)if(t>=c.t0&&t+4.9<c.t1)A.delete(c.id)}return A};
    let A=new Set(),Ra=null;const uso={};for(let t=t0;t<=t1;t+=5){const B=esta(t),R=api.rutear(t);
      for(const id of A)if(!B.has(id))out.push({id,ab:0,t,lo:t,lo0:uso[id],hi:t+3});
      for(const id of B)if(!A.has(id)){const d=api.PUERTA[id],choca=PSALA[id]||Ra&&((Ra.cierre||{})[id]||d&&[d.a,d.b].some(n=>Ra.dueno[n]&&R.dueno[n]&&Ra.dueno[n]!==R.dueno[n])||ESCL[id]&&api.st().acc.some(a=>a.acc==='emb'&&a.ini<t&&a.ini+a.dur>=t&&(api.reglaEsc(a).ce||[]).includes(id)));out.push({id,ab:1,t,lo:choca?t:t-4,hi:t})}
      /* hasta cuándo la usa de verdad algún vuelo: desde ahí ya se puede cerrar */
      for(const x of R.rutas)if(x.ok)for(const id of x.puertas)uso[id]=t+5;for(const a of emb)if(a.ini<=t&&a.ini+a.dur>t)for(const id of api.reglaEsc(a).ab)uso[id]=t+5;
      A=B;Ra=R}
    return out}
  /* desde cuándo está habilitado un camino: abiertas sus puertas y cerradas las que dan a sus pasillos */
  habil(puertas,nodos,t){let h=-1e9;for(const id of puertas){const j=this.ult(id,t);if(j&&j.ab)h=Math.max(h,j.h)}
    if(nodos)for(const j of this.eq.J)if(!j.ab&&j.t<=t&&j.t>t-5){const d=this.api.PUERTA[j.id];if(d&&(nodos.includes(d.a)||nodos.includes(d.b)))h=Math.max(h,j.h)}return h}
  ult(id,t){let u=null;for(const j of this.eq.J)if(j.id===id&&j.t<=t)u=j;return u}
  revisiones(t){return this.R.filter(r=>t>=r.desde&&t<r.hasta+.4)}
  vuelo(a,i){const {api}=this,m=(a.v||'').match(/^([A-Z0-9?]{1,3}) ?([\d?]*)/),ancho=ANCHO.test(a.v||''),N=ancho?240:150,fin=a.ini+a.dur,llega=a.acc==='des';
    const v={a,i,ancho,N,fin,llega,c:a.tipo+(llega?'D':'E'),nom:(a.v||'').split(' · ')[0].replace('?','').trim()||'sin número',al:m?m[1]:'',semilla:i*37%997};
    if(llega&&a.bus){v.N=0;v.remoto=true;return v} /* llega remoto: no pasa por los pasillos del 4.70 */
    const pasos=[];for(let t=Math.floor(a.ini/5)*5;t<fin;t+=5)pasos.push(t);
    if(llega){
      const mem={};v.tr=pasos.map(t=>{const r=api.rutear(t).rutas.find(x=>x.a.i===i);if(!r||!r.ok)return {t,ok:false,aun:!r};const kk=r.pasos.join();return {t,ok:true,hab:this.habil(r.puertas,r.nodos,t),puertas:r.puertas,pasos:r.pasos,c:mem[kk]=mem[kk]||this.des(a,ancho,r)}});
      const base=v.tr.find(x=>x.ok);v.base=base?base.c:this.des(a,ancho,{nodos:['R3'],pasos:[]});
      const walk=v.base.c.L/VEL,vent=Math.max(2,Math.min(N/14,a.dur-walk-1.5));v.T0=q=>{const k=junto(v.semilla,q);return a.ini+.6+vent*(k+azar(v.semilla,k)*.6)/N+(q-k)*.006};
      /* si no hay camino, la gente espera en el puente hasta que lo haya */
      let bloq=0;v.cola=0;v.pax=[];
      for(let k=0;k<N;k++){const t0=v.T0(k),j=Math.max(0,Math.min(v.tr.length-1,Math.floor((t0-pasos[0])/5)));
        if(v.tr[j]?.ok){const x=v.tr[j],al=Math.max(1,x.c.tope-1-v.cola*.55);
          /* el inspector todavía no ha habilitado el camino: esperan al final del puente */
          if(x.hab>t0+al/(VEL*(.86+.3*azar(v.semilla+3,k)))){v.pax.push({t0,c:x.c.c,alto:al,sale:x.hab+v.cola++*.04});v.hab=Math.max(v.hab||0,x.hab)}else {const p={t0,c:x.c.c},r=azar(v.semilla+31,k),d=.25+r*2.2;
            /* unos pocos se detienen a un lado a mirar el celular o a acomodar la maleta */
            if(r<.13&&junto(v.semilla,k)===k&&junto(v.semilla,k+1)===k+1&&t0+p.c.L/(VEL*.84)+d<fin-.6)p.pau={s:x.c.tope+(p.c.L-x.c.tope)*(.15+azar(v.semilla+32,k)*.6),d};v.pax.push(p)}continue}
        const sig=v.tr.slice(j).find(x=>x.ok),q=bloq++;v.pax.push({t0,c:(sig?sig.c:v.base).c,alto:Math.max(1,(sig?sig.c:v.base).tope-1-q*.55),sale:sig?sig.t+q*.05:Infinity})}
      v.espera=bloq;
    }else{
      const p=a.psn,punta=p==='19'||p==='20',S=SALA[punta?'P':p];v.S=S;v.L=LUG[punta?'P':p];v.ing=camino(rutaSala(p,a.tipo));v.cruza=cruza(v.ing.P);
      v.ab={};for(const b of S.bl)v.ab[b.a]=camino(rutaAbordo(p,ancho,a.bus,b.a));
      const D=a.dur,w=Object.values(v.ab)[0].L/VEL;
      /* entran a la sala en la primera parte y abordan en la última; el último entra al avión 2 min antes de salir */
      let iniAb=api.abordaIni(a),ab0=iniAb;if(punta){const q=Math.floor(iniAb/5)*5,h=Math.max(...[q,q+5].map(t=>this.habil([p==='19'?'PA':'PB',...(p==='19'?['B7']:[])],['H','T','P','L0'],t)));if(h>iniAb&&(h<iniAb+30||h>1e5))iniAb=h+.1;ab0=h>1e5?ab0:iniAb}
      const finAb=Math.max(fin-2-w,iniAb+1.5),libre=this.lista[i],iA=Math.max(a.ini-Math.min(v.ing.L/VEL,6),libre===undefined?-Infinity:libre+.3-(v.ing.L-14)/(VEL*1.16),...api.reglaEsc(a).ab.map(id=>{const j=this.ult(id,Math.floor(a.ini/5)*5),d=ESCL[id],i2=d&&j&&j.ab?v.ing.P.findIndex(q=>Math.hypot(q[0]-d.x,q[1]-d.z)<.4):-1;return i2>0?j.h+.1-v.ing.S[i2]/(VEL*1.16):-Infinity})),fA=Math.max(iA+2,ab0+(Math.max(fin-2-w,ab0+1.5)-ab0)*.35-v.ing.L/VEL*.6);
      v.iniAb=iniAb;
      /* esclusa que necesita y está cerrada por daño: se hace fila frente a ella */
      const R=api.reglaEsc(a).ab,roto=R.find(id=>(api.st().danos||{})[id]==='c');let alto=Infinity;
      if(roto){const d=ESCL[roto],i2=v.ing.P.findIndex(q=>Math.hypot(q[0]-d.x,q[1]-d.z)<.4);if(i2>0)alto=v.ing.S[i2]-1}
      v.roto=alto<Infinity?roto:null;
      const sinCam=punta&&!a.bus&&pasos.every(t=>{const r=api.rutear(t).rutas.find(x=>x.a.i===i);return r&&!r.ok});v.sinCam=sinCam;
      const off=(i*53)%v.L.sillas;v.pax=[];
      for(let k=0;k<N;k++){const l=v.L[k<v.L.sillas?(k+off)%v.L.sillas:Math.min(v.L.length-1,k)],kj=junto(v.semilla,k),ta=iA+(fA-iA)*(kj+azar(v.semilla,kj))/N+(k-kj)*.006,ab=v.ab[l[4]],g=ab.P[0];
        const u=v.ing.P[v.ing.P.length-1],d1=Math.hypot(l[0]-u[0],l[4]-u[1]),d2=Math.abs(l[1]-l[4]),d3=Math.abs(l[2]-l[0]);
        const e1=Math.hypot(l[0]-g[0],l[4]-g[1]);
        const orden=azar(v.semilla+5,kj);v.entro=Math.max(v.entro||0,ta+v.ing.L/(VEL*.86)+.2);let tb=iniAb+(finAb-iniAb)*orden-(d3+d2+e1)/VEL;tb=Math.max(tb,ta+(v.ing.L+d1+d2+d3)/VEL+.3);
        v.pax.push({ta,tb:sinCam?Infinity:tb,l,ab,g,u,d1,d2,d3,e1,alto:alto-k*.45});if(!sinCam&&alto===Infinity&&l[5])this.paseo(v,v.pax[k],k,punta)}
    }
    return v}
  /* mientras esperan, algunos se paran: van al baño (en la sala C7/B7 queda al lado) o dan una vuelta por la sala */
  paseo(v,p,k,punta){const r=azar(v.semilla+41,k);if(r>.2)return;const l=p.l,f=v.S.f,b=v.S.bl.find(b=>b.a===l[4])||v.S.bl[0],P=[[l[0],l[1]],[l[0],l[4]]];
    if(punta)P.push(...(l[4]<0?[[38.4,l[4]],[38.6,-1.75],[43,-1.75],[43.1,-3],[41.4,-3.5],[41.4,-4.6-r*18]]:[[38.4,l[4]],[38.6,2.4],[43.3,2.4],[43.3,3.75],[41.7,3.8],[41.6,5.2],[41.4,6-(r-.2)*17]]));
    else{const x=b.x0+(b.x1-b.x0)*azar(v.semilla+42,k);P.push([Math.abs(x-l[0])<4?l[0]+(x<l[0]?-5:5):x,l[4]])}
    const c=camino(P.map(q=>[q[0],q[1],f,0,.15])),d=punta?1+r*4:.4+r*3,tot=2*c.L/(VEL*.8)+d,t0=p.ta+(v.ing.L+p.d1+p.d2+p.d3)/(VEL*.8)+1,hol=p.tb-1-tot-t0;if(hol<=0||p.tb>1e5)return;p.ps={t:t0+hol*azar(v.semilla+43,k),d,c,b:punta}}
  des(a,ancho,r){const {P,tope}=rutaDes(a.psn,ancho,r.nodos,r.pasos),c=camino(P);return {c,tope:c.S[tope]}}
  /* dónde va el pasajero k a la hora t. Devuelve false si no está en escena. o: x,z,f,h,g (giro), s (camino andado), m (se mueve), sent */
  pos(v,k,t,o){const p=v.pax[k];if(!p)return false;const kj=junto(v.semilla,k),l0=azar(v.semilla+9,kj)*1.7-.85,fi=azar(v.semilla+11,k)*6.28,vel=VEL*(.86+.3*azar(v.semilla+3,kj));
    /* nadie camina derecho ni siempre al mismo paso: se corren un poco a los lados y aflojan o aprietan */
    const la=s=>Math.max(-1,Math.min(1,l0+(k-kj)*(l0>0?-.7:.7)+.24*Math.sin(s*.16+fi))),paso=u=>u*vel+2*Math.sin(u*5.5*(.8+.4*azar(v.semilla+12,kj)));o.pose=0;o.sent=0;o.m=1;o.banca=p.l?p.l[5]:0;
    if(v.llega){if(t<p.t0||t>v.fin+4)return false;let s=paso(t-p.t0);if(p.pau&&s>p.pau.s){const u=t-p.t0-p.pau.d,w=paso(Math.max(0,u));if(w<=p.pau.s){en(p.c,p.pau.s,la(p.pau.s)<0?-1:1,o);o.s=p.pau.s;o.m=0;return true}s=w}
      if(p.alto!==undefined){if(t<p.sale){if(s>=p.alto){s=p.alto;o.m=0}if(t>v.fin)return false}else s=p.alto+paso(t-p.sale)}
      if(s>=p.c.L){o.fin=1;return false}en(p.c,s,la(s),o);o.s=s;return true}
    if(t<p.ta||t>v.fin)return false;let s=paso(t-p.ta);const l=p.l;
    if(p.alto<Infinity){const q=Math.max(1,p.alto);if(s>=q){s=q;o.m=0}en(v.ing,s,la(s),o);o.s=s;return true}
    if(s<v.ing.L){en(v.ing,s,la(s),o);o.s=s;return true}
    const f=v.S.f;o.f=f;o.h=0;
    if(t<p.tb){let r=s-v.ing.L;o.s=s;
      if(r<p.d1){const q=r/p.d1;o.x=p.u[0]+(l[0]-p.u[0])*q;o.z=p.u[1]+(l[4]-p.u[1])*q+l0*.35*Math.sin(q*3.1416);o.g=Math.atan2(l[0]-p.u[0],l[4]-p.u[1]);return true}
      r-=p.d1;if(r<p.d2){o.x=l[0];o.z=l[4]+(l[1]-l[4])*r/p.d2;o.g=l[1]>l[4]?0:Math.PI;return true}
      if(p.ps&&t>p.ps.t){const q=p.ps,L=q.c.L,w=(t-q.t)*VEL*.8,e=q.d*VEL*.8;if(w<2*L+e){const i=w<L,x=i?w:w<L+e?L:2*L+e-w;en(q.c,x,0,o);if(w>=L+e)o.g+=Math.PI;else if(!i){o.m=0;if(!q.b)o.g=v.S.bl[0].z0<0?Math.PI:0}o.s=w;return true}}
      o.m=0;o.x=l[2];o.z=l[1];o.sent=l[5];o.g=l[5]?(l[3]>0?Math.PI/2:-Math.PI/2):l[3];return true}
    let r=paso(t-p.tb);o.s=r;
    if(r<p.d3+p.d2){r=Math.max(0,r-p.d3);o.x=l[0];o.z=l[1]+(l[4]-l[1])*(p.d2?r/p.d2:1);o.g=l[1]>l[4]?Math.PI:0;return true}
    r-=p.d3+p.d2;if(r<p.e1){const q=r/p.e1;o.x=l[0]+(p.g[0]-l[0])*q;o.z=l[4]+(p.g[1]-l[4])*q;o.g=Math.atan2(p.g[0]-l[0],p.g[1]-l[4]);return true}
    r-=p.e1;if(r>=p.ab.L){o.fin=1;return false}en(p.ab,r,la(r),o);o.s=r;return true}
  /* cuántos ya terminaron y cuántos van en camino */
  cuenta(v,t){if(t<v.a.ini-8)return {ya:0,va:0};if(t>=v.fin+4)return {ya:v.pax?v.N-(v.llega?this.sinSalir(v):v.roto||v.sinCam?v.N:0):0,va:0};
    let ya=0,va=0;const o={};for(let k=0;k<v.N;k++){o.fin=0;if(this.pos(v,k,t,o))va++;else if(o.fin)ya++}return {ya,va}}
  sinSalir(v){return v.pax.filter(p=>p.sale===Infinity).length}
  enEscena(t){return this.V.filter(v=>t>=v.a.ini-6&&t<v.fin+4)}
}
