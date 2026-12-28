/* Las personas y el canino. Los cuerpos vienen de sg3d-gente.js (window.SG3DG) y se arman con gente_arma.py.
   Cada personaje es una sola malla repetida; la tarjeta gráfica dobla brazos y piernas con las poses guardadas, así un
   teléfono aguanta cientos. De cerca va el cuerpo completo y de lejos uno liviano. */
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {Y47,DY} from './geo.js';
/* cerca, la ropa es corriente y el color del flujo va en el piso, bajo cada persona */
const CAMISA=['#e4e1da','#2f4a6d','#7a2e34','#3f5f4a','#8f989f','#24282e','#b98f57','#5c7fa3','#6b5876','#a9503a','#cfd4d9','#394b3a','#7c8792','#8a664a'],TRAJE=['#262b35','#3a3f47','#2d3648','#4a4640','#5a2a35'],
  PANT=['#2c3e57','#1f2937','#4b4a45','#33415c','#5b6470','#6d6456','#22262c'],MALETA=['#15181c','#7c2230','#20466e','#5d6368','#2f5a49','#b98330'];
const dec=(s,C)=>{const b=atob(s),n=b.length,u=new Uint8Array(n);for(let i=0;i<n;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
/* orden de los puntos de la mano: maleta, de pie, celular de pie y celular sentado; derecha e izquierda */
const CEL={25:4,27:6};
const GLSL=`uniform highp sampler2D uG;attribute vec3 hueso;attribute vec3 peso;attribute float parte;attribute vec3 iPose;attribute vec3 iAr;attribute vec3 iAb;varying vec3 vTinte;
mat3x4 filas(int b,int p){return mat3x4(texelFetch(uG,ivec2(b*3,p),0),texelFetch(uG,ivec2(b*3+1,p),0),texelFetch(uG,ivec2(b*3+2,p),0));}
mat3x4 pose(int p){return filas(int(hueso.x+.5),p)*peso.x+filas(int(hueso.y+.5),p)*peso.y+filas(int(hueso.z+.5),p)*peso.z;}`;
const TAC=matchMedia('(pointer:coarse)').matches;
export class Gente{
  constructor(escena,max=1800,cerca=60){const D=window.SG3DG;this.max=max;this.cerca=cerca;this.S=escena;this.c=new T.Color();this.per={};this.todas=[];
    for(const g of D.g){const G=dec(g.G,Float32Array),nb=g.nb,x=new T.DataTexture(G,nb*3,G.length/(nb*12),T.RGBAFormat,T.FloatType);x.needsUpdate=true;
      const p=this.per[g.id]={id:g.id,mano:g.mano,alto:g.alto},ind=g.id==='can'?4:g.id==='sen'?36:g.id.length>2?6:0,n1=ind||Math.min(cerca,40);p.pal=g.pal;p.h=this.malla(g.h,x,g.t,g.id==='sen'?14:n1);if(g.l)p.l=this.malla(g.l,x,null,ind||max>>1)}
    this.pas=D.g.filter(g=>g.id.length===2).map(g=>g.id);
    const I=(g,m,n)=>{const x=new T.InstancedMesh(g,m,n);x.frustumCulled=false;x.count=0;x.instanceMatrix.setUsage(T.DynamicDrawUsage);x.setColorAt(0,new T.Color('#fff'));escena.add(x);this.todas.push(x);return x};
    const mt=(o={})=>new T.MeshStandardMaterial({roughness:.55,...o});
    /* maleta de cabina: cuerpo redondeado con canales, ruedas y manija; el origen queda en las ruedas */
    const q=[],caja=(w,h,d,x,y,z,r=.03,s=2)=>{const g=new RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2.01,h/2.01,d/2.01));g.translate(x,y,z);q.push(g)};
    caja(.36,.54,.22,0,.35,0,.05,3);for(const x of [-.11,-.037,.037,.11])caja(.026,.46,.236,x,.35,0,.012,1);
    this.maleta=I(mergeGeometries(q),mt({roughness:.42}),max>>1);{const g=new T.BoxGeometry(.36,.54,.22);g.translate(0,.35,0);this.maletaL=I(g,mt({roughness:.42}),max>>1)}q.length=0;
    for(const x of [-.13,.13])for(const z of [-.07,.07]){const g=new T.CylinderGeometry(.035,.035,.03,8).toNonIndexed();g.rotateZ(Math.PI/2);g.translate(x,.035,z);q.push(g)}
    for(const x of [-.09,.09])caja(.016,.4,.016,x,.82,-.08,.004,1);caja(.21,.03,.03,0,1.02,-.08,.012,1);
    this.manija=I(mergeGeometries(q.map(g=>g.index?g.toNonIndexed():g)),mt({color:'#2b2f35',metalness:.4}),max>>1);q.length=0;
    caja(.29,.44,.15,0,0,0,.06,3);caja(.22,.2,.06,0,-.08,-.09,.03,2);this.morral=I(mergeGeometries(q),mt({roughness:.9}),max>>1);q.length=0;
    caja(.075,.15,.012,0,0,0,.006,1);this.cel=I(mergeGeometries(q),mt({color:'#101215',roughness:.2,emissive:'#5b7fa8',emissiveIntensity:.25}),max>>2);
    const pl=new T.CylinderGeometry(.036,.024,.46,8);pl.translate(0,.2,0);this.paleta=I(pl,new T.MeshStandardMaterial({color:'#ff5a14',emissive:'#ff4a08',emissiveIntensity:1.1,roughness:.4}),40);
    const som=new T.CircleGeometry(.36,16);som.rotateX(-Math.PI/2);som.translate(0,.03,0);this.sombra=I(som,this.ms=new T.MeshBasicMaterial({transparent:true,opacity:.25,depthWrite:false,toneMapped:false}),max+12);this.sombra.renderOrder=1;
    this.quien=[];this.px=new Float32Array(max*3);this.fr=new T.Frustum();this.mm=new T.Matrix4();this.es=new T.Sphere(new T.Vector3(),1.1)}
  malla(m,tex,foto,max){const g=new T.InstancedBufferGeometry(),A=(n,a,k,nm)=>g.setAttribute(n,new T.BufferAttribute(a,k,nm)),P=dec(m.p,Int16Array),N=dec(m.nn,Int8Array),f=new Float32Array(P.length),w=dec(m.w,Uint8Array);for(let i=0;i<f.length;i++)f[i]=P[i]/8000;
    A('position',f,3);const nn=new Float32Array(N.length);for(let i=0;i<nn.length;i++)nn[i]=N[i]/127;A('normal',nn,3);A('hueso',new Float32Array(dec(m.b,Uint8Array)),3);A('peso',new Float32Array(w).map(x=>x/255),3);A('parte',new Float32Array(dec(m.m,Uint8Array)),1);g.setIndex(new T.BufferAttribute(dec(m.f,Uint16Array),1));
    const mt=new T.MeshStandardMaterial({roughness:.78,side:T.DoubleSide,alphaTest:foto?.45:0});
    if(m.uv){A('uv',dec(m.uv,Uint16Array),2,true);const t=new T.Texture();t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true;this.listo&&this.listo()};im.src='data:image/webp;base64,'+foto;mt.map=t}
    else{const c=dec(m.c,Uint8Array);A('color',new Float32Array(c).map(x=>Math.pow(x/255,2.2)),3);mt.vertexColors=true}
    mt.onBeforeCompile=s=>{s.uniforms.uG={value:tex};s.vertexShader=GLSL+"\n"+s.vertexShader.replace('#include <beginnormal_vertex>','mat3x4 G0=pose(int(iPose.x+.5));if(iPose.z>.01)G0=G0*(1.-iPose.z)+pose(int(iPose.y+.5))*iPose.z;vec3 objectNormal=vec4(normal,0.)*G0;vTinte=parte>.5&&parte<1.5?iAr:parte>1.5&&parte<2.5?iAb:vec3(1.);').replace('#include <begin_vertex>','vec3 transformed=vec4(position,1.)*G0;');
      s.fragmentShader='varying vec3 vTinte;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vTinte;')};
    const x=new T.InstancedMesh(g,mt,max);x.frustumCulled=false;x.count=0;x.instanceMatrix.setUsage(T.DynamicDrawUsage);x.at=['iPose','iAr','iAb'].map(n=>{const a=new T.InstancedBufferAttribute(new Float32Array(max*3),3);a.setUsage(T.DynamicDrawUsage);g.setAttribute(n,a);return a});x.tope=max;this.S.add(x);this.todas.push(x);return x}
  /* off: separación de los niveles; filtro: qué nivel se ve; cam: para saber quién está cerca */
  empieza(off,filtro,cam,tr={}){this.n=0;this.off=off;this.filtro=filtro;this.L=[];this.cam=cam;this.tr=tr;cam.updateMatrixWorld();this.fr.setFromProjectionMatrix(this.mm.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));for(const x of this.todas)x.count=0}
  static m(A,i,x,y,z,s,c,e,a=0){const j=i*16,sa=Math.sin(a),ca=Math.cos(a);A[j]=c*e;A[j+1]=0;A[j+2]=-s*e;A[j+3]=0;A[j+4]=s*sa*e;A[j+5]=ca*e;A[j+6]=c*sa*e;A[j+7]=0;A[j+8]=s*ca*e;A[j+9]=-sa*e;A[j+10]=c*ca*e;A[j+11]=0;A[j+12]=x;A[j+13]=y;A[j+14]=z;A[j+15]=1}
  cosa(M,x,y,z,g,col,a=0,e=1){const i=M.count;if(i>=M.instanceMatrix.count)return;Gente.m(M.instanceMatrix.array,i,x,y,z,Math.sin(g),Math.cos(g),e,a);if(col)M.setColorAt(i,this.c.set(col));M.count=i+1}
  /* un pasajero */
  pon(o,sem,k,color,vu,natural){if(!this.filtro(o.f))return;const y=Y47+o.h+o.f*(DY+this.off);this.es.center.set(o.x,y+.9,o.z);if(!this.fr.intersectsSphere(this.es))return;
    const q=Math.sin(sem*13.7+k*7.31)*43758.5,r=q-Math.floor(q),r2=(r*97.3)%1,r3=(r*31.7)%1,r4=(r*53.9)%1,pas=this.pas;let id=pas[r2*pas.length|0];if(o.banca&&(id==='f2'||id==='f3'))id=r4>.5?'f1':'f4'; /* con falda no se sientan */
    const mal=r3>.45,cel=!mal||r4>.6?r4>.45:false;let a,b=0,mz=0;
    if(o.sent)a=cel?27:26;else if(!o.m)a=cel?25:24;else{const u=((o.s/1.42+r)%1+1)%1*12;a=Math.floor(u);mz=u-a;b=(a+1)%12;if(mal){a+=12;b+=12}}
    let ar,ab;if(id==='m2'||id==='f2'){ar=TRAJE[r*89%5|0];ab=r4>.5?ar:TRAJE[r3*5|0]}else{ar=CAMISA[(r*89|0)%14];ab=PANT[(r*61|0)%7]}
    if(!natural)ar=color;this.L.push({id,x:o.x,y,z:o.z,g:o.g,e:.96+r*.07,a,b,mz,ar,ab,d:this.cam.position.distanceToSquared(this.es.center),col:color,nat:natural,mal,cm:MALETA[r2*47%6|0],mo:!mal&&r4>.3||mal&&r4>.85,sent:o.sent,mv:o.m,q:vu*1000+k})}
  /* personal: inspector, seguridad, guía y canino. pose: 0–11 camina, 24 de pie, 25 con la tableta */
  ponE(id,o,{ar='#fff',ab='#fff',baja=0,col='#111827',q=-1,pal=0}={}){if(!this.filtro(o.f))return;const y=Y47+o.h+o.f*(DY+this.off),can=id==='can';let a,b=0,mz=0;const u=((o.s/(can?.62:1.42))%1+1)%1*12;if(o.m){a=Math.floor(u);mz=u-a;b=(a+1)%12;if(can&&baja){a+=12;b+=12}}else{a=o.pose||(can&&baja?25:24);if(o.pose2){b=o.pose2;mz=o.mz}}
    this.es.center.set(o.x,y+.9,o.z);this.L.push({id,x:o.x,y,z:o.z,g:o.g,e:1,a,b,mz,ar,ab,d:this.cam.position.distanceToSquared(this.es.center)*.2,col,nat:true,q,per:id!=='sen',pal})}
  termina(){const L=this.L,lim=TAC?19*19:26*26;/* los más cercanos llevan el cuerpo completo */
    const C=L.filter(p=>p.d<lim);if(C.length>this.cerca)C.sort((a,b)=>a.d-b.d);const top=Math.min(C.length,this.cerca);for(let i=0;i<top;i++)C[i].h=1;
    const c=this.c;for(const p of L){const P=this.per[p.id];let M=p.h||!P.l?P.h:P.l;if(M.count>=M.tope){M=P.l||M;if(M.count>=M.tope)continue}const i=M.count++,s=Math.sin(p.g),k=Math.cos(p.g),e=p.e;Gente.m(M.instanceMatrix.array,i,p.x,p.y,p.z,s,k,e);
      const [x,ar,ab]=M.at;x.array[i*3]=p.a;x.array[i*3+1]=p.b;x.array[i*3+2]=p.mz;c.set(p.ar);ar.array[i*3]=c.r;ar.array[i*3+1]=c.g;ar.array[i*3+2]=c.b;c.set(p.ab);ab.array[i*3]=c.r;ab.array[i*3+1]=c.g;ab.array[i*3+2]=c.b;
      this.cosa(this.sombra,p.x,p.y,p.z,0,p.nat?p.col:'#000000',0,p.id==='can'?.8:1);
      const loc=(lx,lz)=>[p.x+k*lx*e+s*lz*e,p.z-s*lx*e+k*lz*e];
      const ll=p.d>4900;/* a más de 70 m, sin manijas ni morrales */if(p.mal){const [X,Z]=p.sent?loc(-.33,.42):p.mv?loc(-.3,-.72):loc(-.46,.02),an=p.mv&&!p.sent?.52:0,g=p.g+(p.sent?1.57:0);this.cosa(ll?this.maletaL:this.maleta,X,p.y,Z,g,p.cm,an);ll||this.cosa(this.manija,X,p.y,Z,g,null,an)}
      if(p.mo&&!p.sent&&!ll){const [X,Z]=loc(0,-.235);this.cosa(this.morral,X,p.y+P.alto*.715*e,Z,p.g,p.cm)}
      /* paletas del señalero: siguen la mano */
      if(p.pal&&P.pal)for(const h of [0,1]){const A=P.pal[p.a*2+h],B=P.pal[p.b*2+h],z=p.mz,v=n=>[0,1,2].map(i=>A[n][i]*(1-z)+B[n][i]*z),w=v(0),d=v(1),[X,Z]=loc(w[0],w[2]),M=this.paleta,i=M.count;if(i>=40)break;const D=this.vd||(this.vd=[new T.Vector3(),new T.Vector3(0,1,0),new T.Quaternion(),new T.Vector3(1,1,1),new T.Matrix4(),new T.Vector3()]);D[0].set(k*d[0]+s*d[2],d[1],-s*d[0]+k*d[2]).normalize();D[2].setFromUnitVectors(D[1],D[0]);D[5].set(X,p.y+w[1]*e,Z);D[4].compose(D[5],D[2],D[3]);D[4].toArray(M.instanceMatrix.array,i*16);M.setColorAt(i,this.c.set('#ffffff'));M.count=i+1}
      const j=CEL[p.a];if(j!==undefined&&p.h&&P.mano.length&&p.id!=='sen'){const A=P.mano[j],B=P.mano[j+1],[X,Z]=loc((A[0]+B[0])/2,(A[2]+B[2])/2+.06);this.cosa(this.cel,X,p.y+(A[1]+B[1])/2*e+.07,Z,p.g,p.per?'#e8eaed':'#101215',-.75,p.per?1.7:1)}
      if(p.q>=0&&this.n<this.max){const n=this.n++;this.px[n*3]=p.x;this.px[n*3+1]=p.y;this.px[n*3+2]=p.z;this.quien[n]=p.q}}
    for(const x of this.todas){x.visible=x.count>0;if(!x.count)continue;const u=(a,n)=>{a.clearUpdateRanges();a.addUpdateRange(0,n);a.needsUpdate=true};u(x.instanceMatrix,x.count*16);if(x.at)for(const a of x.at)u(a,x.count*3);else u(x.instanceColor,x.count*3)}}
}
