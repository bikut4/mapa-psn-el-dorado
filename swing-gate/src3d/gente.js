/* Las personas: cada parte del cuerpo es una sola malla repetida, para que un teléfono aguante cientos. */
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {Y47,DY} from './geo.js';
const PIEL=['#f1c9a5','#d9a066','#c58c5c','#a56b43','#7d4f30','#e6b58a'],PELO=['#1d1713','#2d2019','#4a3323','#101010','#6d5a48','#8c8c8c'],ROPA=['#27303d','#3b4657','#1f2937','#4b4a45','#5b6470','#33415c'];
/* en las vistas de cerca la ropa es corriente y el color del flujo va en el piso, bajo cada persona */
const CAMISA=['#e8e6e1','#2f4a6d','#7a2e34','#3f5f4a','#9aa3ab','#1f2226','#c9a36a','#5c7fa3','#6b5876','#b9553c','#d8dde2','#394b3a','#86919c','#a07c5b'];
const lim=g=>{g=g.index?g.toNonIndexed():g;return g};
export class Gente{
  constructor(escena,max=1800){this.max=max;const mt=(o={})=>new T.MeshStandardMaterial({roughness:.8,...o});
    const cil=(r0,r1,h,x,y,z,rz=0,n=7)=>{const g=new T.CylinderGeometry(r0,r1,h,n);g.rotateZ(rz);g.translate(x,y,z);return lim(g)};
    const tor=new T.CylinderGeometry(.2,.155,.56,9);tor.scale(1,1,.66);tor.translate(0,1.17,0);const hom=new T.SphereGeometry(.2,9,5,0,6.3,0,1.57);hom.scale(1,.35,.66);hom.translate(0,1.44,0);
    const torso=mergeGeometries([lim(tor),lim(hom),cil(.052,.045,.54,-.235,1.16,0,-.1),cil(.052,.045,.54,.235,1.16,0,.1)]);
    const cab=new T.SphereGeometry(.112,10,8);cab.scale(.9,1.12,1);cab.translate(0,1.62,0);const cu=cil(.05,.055,.12,0,1.48,0);const man=[-.265,.265].map(x=>{const g=new T.SphereGeometry(.045,6,5);g.translate(x,.87,0);return lim(g)});
    const cabeza=mergeGeometries([lim(cab),cu,...man]);const pelo=new T.SphereGeometry(.12,10,6,0,6.3,0,1.75);pelo.scale(.94,1.1,1.04);pelo.rotateX(-.35);pelo.translate(0,1.645,-.012);
    const pierna=mergeGeometries([cil(.082,.055,.84,0,-.42,0),(()=>{const g=new T.BoxGeometry(.09,.07,.24);g.translate(0,-.85,.05);return lim(g)})()]);
    const mal=mergeGeometries([(()=>{const g=new T.BoxGeometry(.36,.54,.23);g.translate(.36,.33,-.32);return lim(g)})(),(()=>{const g=new T.BoxGeometry(.2,.44,.02);g.translate(.36,.78,-.42);return lim(g)})()]);
    const som=new T.CircleGeometry(.34,12);som.rotateX(-Math.PI/2);som.translate(0,.03,0);
    const I=(g,m)=>{const x=new T.InstancedMesh(g,m,max);x.frustumCulled=false;x.count=0;x.instanceMatrix.setUsage(T.DynamicDrawUsage);x.setColorAt(0,new T.Color('#fff'));escena.add(x);return x};
    this.torso=I(torso,mt());this.cabeza=I(cabeza,mt({roughness:.65}));this.pelo=I(pelo,mt());this.p1=I(pierna,mt());this.p2=I(pierna,mt());this.maleta=I(mal,mt({roughness:.5}));this.sombra=I(som,this.ms=new T.MeshBasicMaterial({transparent:true,opacity:.25,depthWrite:false,toneMapped:false}));this.sombra.renderOrder=1;
    this.todas=[this.torso,this.cabeza,this.pelo,this.p1,this.p2,this.maleta,this.sombra];this.c=new T.Color();this.quien=[]}
  empieza(off,filtro){this.n=0;this.nm=0;this.off=off;this.filtro=filtro}
  /* matriz: giro en y, escala e inclinación de la pierna */
  static m(A,i,x,y,z,s,c,e,a,lx){const j=i*16,sa=Math.sin(a),ca=Math.cos(a);A[j]=c*e;A[j+1]=0;A[j+2]=-s*e;A[j+3]=0;A[j+4]=s*sa*e;A[j+5]=ca*e;A[j+6]=c*sa*e;A[j+7]=0;A[j+8]=s*ca*e;A[j+9]=-sa*e;A[j+10]=c*ca*e;A[j+11]=0;A[j+12]=x+c*lx;A[j+13]=y;A[j+14]=z-s*lx;A[j+15]=1}
  pon(o,sem,k,color,vu,natural){const n=this.n;if(n>=this.max||!this.filtro(o.f))return;const y=Y47+o.h+o.f*(DY+this.off),q=Math.sin(sem*13.7+k*7.31)*43758.5,r=q-Math.floor(q),r2=(r*97.3)%1,r3=(r*31.7)%1,e=.9+r*.16,s=Math.sin(o.g),c=Math.cos(o.g),m=Gente.m,b=o.sent?-.42*e:0,an=o.sent?-1:o.m?Math.sin(o.s*4.1+r*6.28)*.52:0,yb=y+b+(o.m&&!o.sent?Math.abs(Math.cos(o.s*4.1+r*6.28))*.03:0);
    m(this.torso.instanceMatrix.array,n,o.x,yb,o.z,s,c,e,0,0);m(this.cabeza.instanceMatrix.array,n,o.x,yb,o.z,s,c,e,0,0);m(this.pelo.instanceMatrix.array,n,o.x,yb,o.z,s,c,e,0,0);
    m(this.p1.instanceMatrix.array,n,o.x,yb+.89*e,o.z,s,c,e,an,-.085);m(this.p2.instanceMatrix.array,n,o.x,yb+.89*e,o.z,s,c,e,o.sent?-1.08:-an,.085);m(this.sombra.instanceMatrix.array,n,o.x,y,o.z,s,c,1,0,0);
    const C=this.c;C.set(color);if(natural){this.sombra.setColorAt(n,C);C.set(CAMISA[(r*89|0)%CAMISA.length])}else{this.sombra.setColorAt(n,C.set('#000'));C.set(color).offsetHSL((r2-.5)*.02,0,(r3-.5)*.16)}this.torso.setColorAt(n,C);this.cabeza.setColorAt(n,C.set(PIEL[r2*6|0]));this.pelo.setColorAt(n,C.set(PELO[r3*6|0]));C.set(ROPA[(r*61|0)%6]);this.p1.setColorAt(n,C);this.p2.setColorAt(n,C);
    if(r3>.45&&!o.sent){const w=this.nm++;m(this.maleta.instanceMatrix.array,w,o.x,y,o.z,s,c,1,0,0);this.maleta.setColorAt(w,C.set(['#15181c','#7c2230','#20466e','#5d6368','#2f5a49','#c08a2e'][r2*6|0]))}
    this.quien[n]=vu*1000+k;this.n++}
  termina(){for(const x of this.todas){const c=x===this.maleta?this.nm:this.n;x.count=c;x.instanceMatrix.clearUpdateRanges();x.instanceMatrix.addUpdateRange(0,c*16);x.instanceMatrix.needsUpdate=true;{x.instanceColor.clearUpdateRanges();x.instanceColor.addUpdateRange(0,c*3);x.instanceColor.needsUpdate=true}}this.torso.boundingSphere=null}
}
