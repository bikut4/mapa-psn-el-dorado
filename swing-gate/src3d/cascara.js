/* El edificio por fuera: muro de servicio con portones, bandas blancas, vidrio, alero, cubierta con lucernarios y equipos
   de aire, puentes cerrados y el resto de la Terminal 1. El aspecto sale del modelo general («Simulación 3D»); el contorno
   del resto de la terminal son datos de © colaboradores de OpenStreetMap. `ponTrans(k)` lo vuelve transparente. */
import * as T from 'three';
import {LARGO,MED,Y47,DY,PUENTE,RAMPA} from './geo.js';
import {EQ,geoDe,matMundo} from './mundo.js';
const TOPE=13.15,CUB=14.05; /* donde termina el vidrio y alto de la cubierta */
/* contorno de la Terminal 1 desde donde termina este muelle, en las mismas coordenadas (ajuste por las puertas de embarque) */
const RESTO=[[LARGO,-MED],[158,-26.8],[672.1,-35.1],[912.2,-35.6],[912.5,-6],[858,-4.4],[858,8.4],[759.3,9],[685.6,-3.5],[600.7,9.5],[589.6,31.1],[589.6,66.4],[406.6,67.1],[396.3,68.1],[387.2,72.9],[377.5,83.3],[372.5,94.9],[373,187.7],[314.9,188.8],[315.5,238.1],[354.8,237.4],[357,329.9],[247.8,332.2],[-6.3,332.9],[-7,293.9],[64.3,291.3],[226.7,289.7],[242.2,286.3],[255.7,279.6],[265.2,272.2],[272.4,265.3],[277.5,257.1],[282.9,245.6],[285.7,234.1],[285.3,159.8],[287.3,82.7],[285.9,64.6],[283.8,54.5],[280.4,47.1],[275.5,39.2],[268.5,31.7],[260.8,25.2],[252.7,19.7],[243.3,15.1],[228.3,MED],[LARGO,MED]];

export function creaCascara(Lote,lienzo,M,G0,S){
  const C=new T.Group(),L=new Lote();S.add(C);const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o}),rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t};
  /* lámina con canales y cubierta metálica con juntas */
  const canal=rep(lienzo(64,64,(g,w)=>{const q=g.createLinearGradient(0,0,w,0);q.addColorStop(0,'#c9ccce');q.addColorStop(.12,'#f3f4f4');q.addColorStop(.5,'#eceeee');q.addColorStop(.88,'#f3f4f4');q.addColorStop(1,'#b9bdc0');g.fillStyle=q;g.fillRect(0,0,w,w)}));
  const junta=rep(lienzo(256,256,(g,w)=>{g.fillStyle='#d3d5d5';g.fillRect(0,0,w,w);for(let i=0;i<900;i++){const v=180+Math.random()*50|0;g.fillStyle=`rgba(${v},${v},${v},.18)`;g.fillRect(Math.random()*w,Math.random()*w,3,14)}g.fillStyle='#a9adaf';for(let i=0;i<8;i++)g.fillRect(i*32,0,2,w);g.fillRect(0,0,w,2)}));
  const X={blanco:std('#eef0f0',{roughness:.42,metalness:.12}),lamina:std('#ffffff',{map:canal,roughness:.42,metalness:.2}),techo:std('#ffffff',{map:junta,roughness:.75}),alero:std('#dfe1e1',{roughness:.8}),vid:std('#24435a',{roughness:.07,metalness:.55,emissive:'#ffdca6',emissiveIntensity:0}),aire:std('#b4b9bb',{roughness:.6,metalness:.25}),rej:std('#4b5155',{roughness:.8}),puenteV:matMundo()};
  const R={vid:X.vid.clone(),blanco:X.blanco.clone(),techo:X.techo.clone(),muro:std('#a9acad',{roughness:.85})}; /* resto de la terminal: siempre sólido */
  /* geometría con textura a escala: caja con uv en metros */
  const caja=(m,x0,x1,y0,y1,z0,z1,e=1)=>{const g=new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=Math.abs(n.getX(i))>.5?p.getZ(i):p.getX(i),b=Math.abs(n.getY(i))>.5?p.getZ(i):p.getY(i);u.setXY(i,a/e,b/e)}L.pon(m,g)};
  /* ---- muelle ---- */
  const y1=Y47,y2=Y47+DY;
  for(const s of [-1,1]){const z=(a,b)=>s<0?[-b,-a]:[a,b];
    for(const [a,b] of [[y1-.62,y1+.12],[y2-1,y2+.12]])caja(X.blanco,-.35,LARGO,a,b,...z(MED,MED+.38));
    for(const [a,b] of [[y1+.12,y2-1],[y2+.12,TOPE]])caja(X.vid,0,LARGO,a,b,...z(MED+.07,MED+.13));
    for(let x=0;x<=LARGO;x+=3.8)if(!Object.values(PUENTE).some(b=>b.s===s&&Math.abs(b.x-x)<1.9))for(const [a,b] of [[y1+.12,y2-1],[y2+.12,TOPE]])caja(X.blanco,x-.05,x+.05,a,b,...z(MED+.13,MED+.3));
    caja(X.blanco,-2,LARGO,TOPE,CUB,...z(MED+1.5,MED+2));caja(X.alero,-2,LARGO,TOPE,TOPE+.08,...z(MED-.2,MED+1.9))}
  for(const [a,b] of [[y1-.62,y1+.12],[y2-1,y2+.12]])caja(X.blanco,-.4,0,a,b,-MED-.38,MED+.38);
  for(const [a,b] of [[y1+.12,y2-1],[y2+.12,TOPE]]){caja(X.vid,-.13,-.07,a,b,-MED,a<y2?-1.35:MED);if(a<y2)caja(X.vid,-.13,-.07,a,b,1.35,MED);for(let z=-MED;z<=MED;z+=3.575)if(Math.abs(z)>1.5||a>y2)caja(X.blanco,-.3,-.13,a,b,z-.05,z+.05)}
  caja(X.blanco,-2,-1.5,TOPE,CUB,-MED-2,MED+2);caja(X.alero,-2,.2,TOPE,TOPE+.08,-MED,MED);
  /* cubierta, lucernarios y equipos de aire */
  caja(X.techo,-1.6,LARGO,CUB-.25,CUB-.12,-MED-1.6,MED+1.6,6);
  for(let x=9;x<LARGO-14;x+=18){caja(X.blanco,x,x+13,CUB-.12,CUB+.55,-1.5,1.5);caja(X.vid,x+.25,x+12.75,CUB+.55,CUB+.72,-1.25,1.25)}
  [[14,-8,5],[33,8.5,4],[41,8.5,3],[58,-9,6],[76,8,5],[87,-8.5,3.4],[104,8.6,6],[121,-8.4,5],[134,8.2,3.6]].forEach(([x,z,w])=>{caja(X.aire,x,x+w,CUB-.1,CUB+1.5,z-1.3,z+1.3);caja(X.rej,x+.3,x+w-.3,CUB+.3,CUB+1.2,z-1.33,z+1.33);for(let a=x+1;a<x+w-.6;a+=1.7){const g=new T.CylinderGeometry(.6,.6,.18,14);g.translate(a,CUB+1.58,z);L.pon(X.rej,g)}});
  for(const z of [-5.2,5.2])caja(X.aire,6,LARGO-8,CUB-.1,CUB+.22,z-.3,z+.3);
  /* ---- rampas entre niveles, cerradas ---- */
  for(const p in PUENTE){const b=PUENTE[p];if(!b.r)continue;const s=b.s,x0=b.r>0?b.x-2.3:b.x-RAMPA-4.5,x1=b.r>0?b.x+RAMPA+4.5:b.x+2.3,z=(a,c)=>s<0?[-c,-a]:[a,c],zf=19;
    for(const [m,a,c] of [[X.lamina,y1-.9,y1+.75],[X.vid,y1+.75,y1+2.1],[X.lamina,y1+2.1,y2+.75],[X.vid,y2+.75,y2+2.1],[X.lamina,y2+2.1,y2+3]]){caja(m,x0,x1,a,c,...z(zf-.12,zf));for(const x of [x0,x1])caja(m,x-(x===x1?.12:0),x+(x===x0?.12:0),a,c,...z(MED+.4,zf))}
    caja(X.blanco,x0-.2,x1+.2,y2+3,y2+3.2,...z(MED+.35,zf+.25));caja(X.alero,x0,x1,y1-.95,y1-.88,...z(MED+.35,zf))}
  /* ---- puentes fijos: cubierta y costados de lámina con una franja de vidrio ---- */
  const tramo=(m,A,B,w0,w1,h0,h1)=>{const dx=B[0]-A[0],dz=B[2]-A[2],l=Math.hypot(dx,dz)||1,g=new T.BoxGeometry(w1-w0,h1-h0,l),u=g.attributes.uv,q=g.attributes.position,n=g.attributes.normal;for(let i=0;i<q.count;i++)u.setXY(i,q.getZ(i)*1.4,q.getY(i));g.translate((w0+w1)/2,(h0+h1)/2,0);g.rotateX(-Math.atan2(B[1]-A[1],l));g.rotateY(Math.atan2(dx,dz));g.translate((A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2);L.pon(m,g)};
  const cap=(k,x,y,z)=>{const g=geoDe(EQ[k]),m=new T.Mesh(g,X.puenteV);m.position.set(x,y,z);m.castShadow=true;C.add(m);return m};
  for(const p in PUENTE){const b=PUENTE[p],P=[b.s?[b.x,Y47,b.s*(b.r?18.9:MED+.3)]:[-.3,Y47,0]];b.fijo.forEach((q,i)=>P.push([q[0],Y47-(i===b.fijo.length-1?.5:.2),q[1]]));
    for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i];for(const s of [-1,1]){const w=s<0?[-1.5,-1.4]:[1.4,1.5];tramo(X.lamina,A,B,...w,-.4,.85);tramo(X.vid,A,B,...w,.85,2.05);tramo(X.lamina,A,B,...w,2.05,2.8)}tramo(X.blanco,A,B,-1.62,1.62,2.8,2.95);tramo(X.alero,A,B,-1.5,1.5,-.55,-.4)}
    const E=P[P.length-1];cap('rotonda',E[0],E[1]-4.25,E[2]);if(P.length>2)cap('rotonda',P[1][0],P[1][1]-4.25,P[1][2]).scale.set(.86,.985,.86)}
  L.a(C);for(const m of C.children){m.castShadow=false;m.renderOrder=3}
  /* ---- túnel que se estira y cabina, uno por posición ---- */
  const tu={},gt=geoDe(EQ.tunel,undefined,(x,y,z)=>[-x,y,-z]),gc=geoDe(EQ.cabina),gb=geoDe(EQ.bogie);
  for(const p in PUENTE){const t=new T.Mesh(gt,X.puenteV),t2=new T.Mesh(gt,X.puenteV),c=new T.Mesh(gc,X.puenteV),r=new T.Mesh(gb,matB());t.renderOrder=t2.renderOrder=c.renderOrder=3;for(const x of [t,t2,c,r])x.castShadow=true;C.add(t,t2,c);G0.add(r);tu[p]={t,t2,c,r}}
  function matB(){return matB.m=matB.m||matMundo()}
  /* E = rotonda, B = puerta de la cabina, f = rumbo del avión */
  function ponTunel(p,E,B,f){const q=tu[p],l=[f[1],-f[0]],K=[B[0]+l[0]*2.62,B[1],B[2]+l[1]*2.62],dx=K[0]-E[0],dy=K[1]-E[1],dz=K[2]-E[2],d=Math.hypot(dx,dz),h=Math.hypot(d,dy),ry=Math.atan2(dx,dz),rx=-Math.atan2(dy,d);
    const m=.52;q.t.position.set(...E);q.t.rotation.set(rx,ry,0,'YXZ');q.t.scale.set(1.04,1.05,h*(m+.06));q.t2.position.set(E[0]+dx*m,E[1]+dy*m,E[2]+dz*m);q.t2.rotation.set(rx,ry,0,'YXZ');q.t2.scale.set(.92,.96,h*(1-m));
    q.c.position.set(...K);q.c.rotation.y=Math.atan2(l[0],l[1]);q.r.position.set(E[0]+dx*.74,0,E[2]+dz*.74);q.r.rotation.y=ry}
  /* ---- sombra del edificio sobre la plataforma ---- */
  const som=new T.Mesh(new T.BoxGeometry(LARGO+2,CUB,MED*2+3.6),new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));som.position.set(LARGO/2-1,CUB/2,0);som.castShadow=true;S.add(som);
  /* ---- resto de la terminal ---- */
  const Q=new T.Group();S.add(Q);{const P=RESTO,sh=new T.Shape(P.map(p=>new T.Vector2(p[0],-p[1]))),J=new Lote();
    const muro=(m,e,a,b)=>P.forEach((p,i)=>{if(i===P.length-1)return;const q=P[(i+1)%P.length],dx=q[0]-p[0],dz=q[1]-p[1],l=Math.hypot(dx,dz),nx=dz/l*e,nz=-dx/l*e,A=[p[0]+nx,p[1]+nz],B=[q[0]+nx,q[1]+nz],g=new T.BufferGeometry(),v=[A[0],a,A[1],B[0],a,B[1],B[0],b,B[1],A[0],a,A[1],B[0],b,B[1],A[0],b,A[1]];g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,l/6,0,l/6,1,0,0,l/6,1,0,1],2));g.computeVertexNormals();J.pon(m,g)});
    for(const k in R)R[k].side=T.DoubleSide;muro(R.muro,0,0,y1-.6);muro(R.blanco,.35,y1-.6,y1+.12);muro(R.vid,.1,y1+.12,y2-1);muro(R.blanco,.35,y2-1,y2+.12);muro(R.vid,.1,y2+.12,TOPE);muro(R.blanco,1.9,TOPE,CUB);
    const g=new T.ShapeGeometry(sh);g.rotateX(-Math.PI/2);g.translate(0,CUB-.1,0);const u=g.attributes.uv,q=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,q.getX(i)/6,q.getZ(i)/6);J.pon(R.techo,g);
    /* salón principal, más alto */
    const sal=[[300,20],[366,20],[366,300],[300,300]];const c=(m,x0,x1,a,b,z0,z1)=>J.caja(m,x0,x1,a,b,z0,z1);c(R.vid,300,366,CUB,20.4,-22,308);c(R.blanco,297,369,20.4,21.8,-25,311);c(R.vid,420,900,CUB,17.6,-26,-4);c(R.blanco,418,902,17.6,18.8,-28,-2);
    for(let x=165;x<290;x+=18)c(R.vid,x,x+13,CUB,CUB+.7,-8,-5);for(let z=30;z<290;z+=24){c(R.vid,308,358,21.8,22.8,z,z+3)}for(let x=20;x<240;x+=18)c(R.vid,x,x+13,CUB,CUB+.7,309,312);
    J.a(Q)}
  /* k: 0 = sólido, 1 = casi invisible */
  const FIN={blanco:.1,lamina:.05,techo:.035,alero:0,vid:.03,aire:.05,rej:.03,puenteV:.1};
  let kk=-1;function ponTrans(k){if(k===kk)return;kk=k;for(const n in FIN){const m=X[n],o=Math.pow(1-k,1.35)*(1-FIN[n])+FIN[n],t=k>.01;if(m.transparent!==t){m.transparent=t;m.needsUpdate=true}m.opacity=n==='vid'?o*.86+.0:o;if(n==='vid'&&!m.transparent){m.transparent=true;m.needsUpdate=true}m.depthWrite=!t;m.visible=m.opacity>.004}}
  ponTrans(0);
  return {C,Q,ponTrans,ponTunel,noche(n){X.vid.emissiveIntensity=.55*n;R.vid.emissiveIntensity=.6*n},som}}
