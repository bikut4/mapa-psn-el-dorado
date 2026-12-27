/* La plataforma: losas de concreto, líneas de guía, barra de parada, zona de seguridad, número de cada posición,
   vía de servicio, puestos de espera de los equipos y mástiles de luz. */
import * as T from 'three';
import {LARGO,MED,Y47,PUENTE} from './geo.js';
import {ESPERA} from './plataforma.js';
export function creaSuelo(Lote,lienzo,M,G0){
  const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t},az=(()=>{let s=77;return()=>(s=(s*16807)%2147483647)/2147483647})();
  const losas=rep(lienzo(1024,1024,(g,w)=>{g.fillStyle='#96989a';g.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=142+az()*18|0;g.fillStyle=`rgb(${v},${v+1},${v})`;g.fillRect(i*256,j*256,256,256)}
    for(let i=0;i<26000;i++){const v=110+az()*80|0;g.fillStyle=`rgba(${v},${v},${v},.16)`;g.fillRect(az()*w,az()*w,2.4,2.4)}
    for(let i=0;i<26;i++){const x=az()*w,y=az()*w,r=20+az()*90,q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,`rgba(60,58,54,${.05+az()*.09})`);q.addColorStop(1,'rgba(60,58,54,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
    g.strokeStyle='rgba(58,60,62,.75)';g.lineWidth=2.4;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,w);g.moveTo(0,i*256);g.lineTo(w,i*256);g.stroke()}}));losas.anisotropy=8;
  const mk=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...o});
  const X={piso:new T.MeshStandardMaterial({map:losas,roughness:.93}),am:mk('#e9b90c'),ne:mk('#17191b',{polygonOffsetFactor:-1}),bl:mk('#eef0f0'),ro:mk('#c4261d'),via:mk('#63676b',{polygonOffsetFactor:-1})};
  const L=new Lote(),A0=-190,A1=420,B0=-210,B1=292;
  L.losa(X.piso,A0,A1,B0,B1,0,30);
  /* franja pintada entre dos puntos */
  const raya=(m,a,b,w,y=.012)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1,nx=-dz/l*w/2,nz=dx/l*w/2,p=[[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],g=new T.BufferGeometry(),v=[0,1,2,0,2,3].flatMap(i=>[p[i][0],y,p[i][1]]);g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(12),2));L.pon(m,g)};
  const poli=(m,P,w,cerr,y)=>{for(let i=0;i<P.length-(cerr?0:1);i++)raya(m,P[i],P[(i+1)%P.length],w,y)},trazos=(m,a,b,w,l,h)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<d;s+=l+h){const e=Math.min(d,s+l),q=k=>[a[0]+(b[0]-a[0])*k/d,a[1]+(b[1]-a[1])*k/d];raya(m,q(s),q(e),w)}};
  for(const p in PUENTE){const b=PUENTE[p],f=b.f,l=[f[1],-f[0]],r=2.15,o=[b.D[0]-l[0]*r+f[0]*5,b.D[1]-l[1]*r+f[1]*5],W=(a,d)=>[o[0]+f[0]*a+l[0]*d,o[1]+f[1]*a+l[1]*d];
    /* guía amarilla con borde negro, barras de parada y zona de seguridad roja */
    raya(X.ne,W(1,0),W(-105,0),.55,.008);raya(X.am,W(1,0),W(-105,0),.22,.014);for(const [q,n] of [[-5.1,1.7],[-7.1,1.7]]){raya(X.ne,W(q,-n-.1),W(q,n+.1),.62,.009);raya(X.bl,W(q,-n),W(q,n),.36,.015)}
    const E=[[6,-5],[6,5],[-3,8.5],[-13,20.5],[-31,33],[-44,33],[-44,13],[-66,11],[-66,-11],[-44,-13],[-44,-33],[-31,-33],[-13,-20.5],[-3,-8.5]].map(q=>W(...q));for(let i=0;i<E.length;i++){raya(X.bl,E[i],E[(i+1)%E.length],.34,.009);raya(X.ro,E[i],E[(i+1)%E.length],.18,.014)}
    /* número de la posición, para leerlo desde la cabina */
    const t=lienzo(256,160,(g,w,h)=>{g.fillStyle='#17191b';g.fillRect(0,0,w,h);g.fillStyle='#f2c118';g.font='800 128px system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(p,w/2,h/2+6)}),m=new T.Mesh(new T.PlaneGeometry(4.6,2.9),new T.MeshStandardMaterial({map:t,roughness:.85,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));m.rotation.set(-Math.PI/2,0,Math.atan2(f[0],f[1])+Math.PI,'YXZ');m.rotation.set(-Math.PI/2,Math.atan2(-f[0],-f[1])+Math.PI,0,'YXZ');const c=W(-68,4.2);m.position.set(c[0],.016,c[1]);m.receiveShadow=true;G0.add(m);
    /* puestos de espera */
    const e=ESPERA[p],Q=(d,a)=>[e[0]+e[2]*d+e[4]*a,e[1]+e[3]*d+e[5]*a];poli(X.bl,[Q(-2.4,6),Q(20.6,6),Q(20.6,-9.6),Q(-2.4,-9.6)],.14,1);for(const d of [2,5.6,9.2,12.9,16.5])raya(X.bl,Q(d,6),Q(d,-9.6),.1)}
  /* vía de servicio pegada al edificio, por debajo de las rampas */
  for(const s of [-1,1]){const z=s*17.4;raya(X.via,[3,z],[LARGO+75,z],4.6,.006);for(const d of [-2.3,2.3])raya(X.bl,[3,z+d],[LARGO+75,z+d],.14);trazos(X.bl,[3,z],[LARGO+75,z],.12,2,3)}
  /* calles de rodaje detrás de las posiciones */
  for(const z of [-128,132]){raya(X.ne,[A0,z],[A1,z],.6,.008);raya(X.am,[A0,z],[A1,z],.24,.014)}
  L.a(G0);for(const m of G0.children)m.receiveShadow=true;
  /* ---- planta de servicio: muros, portones, puertas y tubería ---- */
  {const B=new Lote(),mu=new T.MeshStandardMaterial({roughness:.85,map:rep(lienzo(256,128,(g,w,h)=>{g.fillStyle='#a5a8a9';g.fillRect(0,0,w,h);for(let i=0;i<1800;i++){const v=140+az()*50|0;g.fillStyle=`rgba(${v},${v},${v},.25)`;g.fillRect(az()*w,az()*h,2,2)}g.fillStyle='rgba(70,74,77,.5)';for(let x=0;x<w;x+=64)g.fillRect(x,0,1.6,h);g.fillRect(0,h*.5,w,1.6)}))}),
      por=new T.MeshStandardMaterial({roughness:.55,metalness:.3,map:rep(lienzo(64,128,(g,w,h)=>{for(let y=0;y<h;y+=8){g.fillStyle='#c3c8cb';g.fillRect(0,y,w,8);g.fillStyle='#8e9598';g.fillRect(0,y+6,w,2)}}))}),am=mk('#e2a90f'),tub=new T.MeshStandardMaterial({color:'#7e8689',metalness:.5,roughness:.45});
    const caja=(m,x0,x1,y0,y1,z0,z1,e)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(Math.abs(n.getX(i))>.5?p.getZ(i):p.getX(i))/e,p.getY(i)/e);B.pon(m,g)};
    caja(mu,1,LARGO,0,Y47-.5,-12.6,12.6,8);
    for(const s of [-1,1])for(let i=0,x=5;x<LARGO-6;x+=9.2,i++){const z=(a,b)=>s<0?[-b,-a]:[a,b];
      if(i%3!==2){caja(por,x,x+4.2,0,3.5,...z(12.6,12.68),2);caja(tub,x-.12,x,0,3.62,...z(12.6,12.75),2);caja(tub,x+4.2,x+4.32,0,3.62,...z(12.6,12.75),2);caja(tub,x-.12,x+4.32,3.5,3.64,...z(12.6,12.75),2);for(const d of [-.5,4.7]){const g=new T.CylinderGeometry(.09,.09,1.05,8);g.translate(x+d,.52,s*13.5);B.pon(am,g)}}
      else{caja(M.oscuro,x,x+1,0,2.15,...z(12.6,12.66),2);caja(M.vidrio,x+1.8,x+4.4,1.2,2.3,...z(12.6,12.66),2);caja(M.oscuro,x+1.75,x+4.45,1.15,2.35,...z(12.58,12.62),2)}
      caja(M.lampara,x+1.2,x+2.8,3.86,3.94,...z(12.6,12.95),2)}
    for(const s of [-1,1])for(const y of [3.98,4.1]){const g=new T.CylinderGeometry(.05,.05,LARGO-4,6);g.rotateZ(Math.PI/2);g.translate(LARGO/2,y,s*12.8);B.pon(tub,g)}
    /* columnas que sostienen el piso de las salas */
    for(let x=4;x<LARGO;x+=9.2)for(const s of [-1,1])B.cil(M.col,x-1.9,s*13.9,.3,0,Y47-.5,12);
    B.a(G0)}
  /* ---- mástiles de luz ---- */
  const foco=new T.MeshBasicMaterial({color:'#fff6df',toneMapped:false}),J=new Lote(),acero=new T.MeshStandardMaterial({color:'#9aa1a5',metalness:.5,roughness:.5});
  for(const [x,z] of [[18,-32],[72,-33],[62,31],[-14,-14.5],[160,-34],[160,34]]){const g=new T.CylinderGeometry(.16,.34,24,10);g.translate(x,12,z);J.pon(acero,g);J.caja(acero,x-1.7,x+1.7,23.6,23.9,z-.25,z+.25);for(let i=-1;i<=1;i++)for(const s of [-1,1])J.caja(foco,x+i*1.1-.35,x+i*1.1+.35,23.9,24.4,z+s*.3-.08,z+s*.3+.08);J.cil(X.am,x,z,.62,0,.9,12)}
  J.a(G0);
  return {foco}}
