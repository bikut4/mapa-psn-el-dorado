/* El edificio: pisos, vidrios, puertas, salas, rampas, puentes y aviones. */
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {hazAvion} from './avion.js';
import {creaCascara} from './cascara.js';
import {creaSuelo} from './suelo.js';
import {interior47,interior87,SERV} from './interior.js';
import {LARGO,MED,Y47,DY,PUENTE,RAMPA,PTA,ESCL,LIBRES,EMER8,PORTAL,PSALA,PPU,TRAMO,SALA,PASO_BANCA} from './geo.js';

const lienzo=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
const rep=t=>{t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const az=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})();

function texturas(){
  /* piso de porcelanato claro, cálido y muy pulido */
  const piso=rep(lienzo(512,512,(g,w)=>{g.fillStyle='#b5b0a2';g.fillRect(0,0,w,w);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=212+az()*9|0;g.fillStyle=`rgb(${v},${v-4},${v-15})`;g.fillRect(i*128+1,j*128+1,126,126)}
    for(let i=0;i<5200;i++){const v=az()>.5?245:165;g.fillStyle=`rgba(${v},${v-3},${v-12},.22)`;g.fillRect(az()*w,az()*w,1.6,1.6)}}));
  /* cielo raso: bandejas metálicas gris oscuro de 1,2 m y luces redondas (fotos de Hunter Douglas) */
  const LUCES=[[64,64],[320,192],[192,448]];
  const cielo=rep(lienzo(512,512,(g,w)=>{g.fillStyle='#63625f';g.fillRect(0,0,w,w);for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=92+az()*9|0;g.fillStyle=`rgb(${v},${v-1},${v-4})`;g.fillRect(i*128+3,j*128+3,122,122)}
    g.strokeStyle='#8b8a86';g.lineWidth=2;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,w);g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke()}
    for(const [x,y] of LUCES){g.fillStyle='#d8d6d0';g.beginPath();g.arc(x,y,17,0,7);g.fill()}}));
  const luz=rep(lienzo(512,512,(g,w)=>{g.fillStyle='#2b2a28';g.fillRect(0,0,w,w);for(const [x,y] of LUCES){const q=g.createRadialGradient(x,y,8,x,y,44);q.addColorStop(0,'rgba(255,240,214,.55)');q.addColorStop(1,'rgba(255,240,214,0)');g.fillStyle=q;g.fillRect(x-44,y-44,88,88);g.fillStyle='#fff6e6';g.beginPath();g.arc(x,y,14,0,7);g.fill()}}));
  /* franja de madera clara que une las columnas */
  const veta=rep(lienzo(256,256,(g,w)=>{g.fillStyle='#c9a566';g.fillRect(0,0,w,w);for(let i=0;i<420;i++){g.fillStyle=az()>.5?'rgba(238,208,150,.25)':'rgba(140,102,48,.2)';g.fillRect(az()*w,az()*w,1.5,20+az()*60)}
    g.strokeStyle='#7d5f30';g.lineWidth=4;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,w);g.moveTo(0,i*128);g.lineTo(w,i*128);g.stroke()}}));
  /* tapete de cuadros grises debajo de las sillas */
  const tapete=rep(lienzo(256,256,(g,w)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=((i+j)%2?88:118)+az()*10|0;g.fillStyle=`rgb(${v},${v-1},${v-4})`;g.fillRect(i*64,j*64,64,64)}for(let i=0;i<2600;i++){const v=70+az()*80|0;g.fillStyle=`rgba(${v},${v},${v},.3)`;g.fillRect(az()*w,az()*w,2,2)}}));
  /* columna de concreto de grano fino */
  const grano=rep(lienzo(128,128,(g,w)=>{g.fillStyle='#a3a39e';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){const v=110+az()*110|0;g.fillStyle=`rgba(${v},${v},${v-4},.4)`;g.fillRect(az()*w,az()*w,1.4,1.4)}}));
  const concreto=rep(lienzo(256,256,(g,w)=>{g.fillStyle='#74797e';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){const v=95+az()*50|0;g.fillStyle=`rgba(${v},${v},${v},.35)`;g.fillRect(az()*w,az()*w,2,2)}g.strokeStyle='#666b70';g.lineWidth=2;g.strokeRect(0,0,w,w)}));
  return {piso,cielo,luz,concreto,veta,tapete,grano}}

/* letrero: letra blanca sobre el color de la sala, como la señalización del aeropuerto (B azul, C naranja) */
export function letrero(txt,fondo,color='#fff',w=256,h=128,sub){return lienzo(w,h,(g)=>{g.fillStyle=fondo;g.fillRect(0,0,w,h);g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
  let f=h*(sub?.5:.7);g.font=`800 ${f}px system-ui,sans-serif`;const m=g.measureText(txt).width;if(m>w*.9){f*=w*.9/m;g.font=`800 ${f}px system-ui,sans-serif`}
  g.fillText(txt,w/2,h*(sub?.36:.53));if(sub){let q=h*.22;g.font=`600 ${q}px system-ui,sans-serif`;const n=g.measureText(sub).width;if(n>w*.92){q*=w*.92/n;g.font=`600 ${q}px system-ui,sans-serif`}g.fillText(sub,w/2,h*.76)}})}

/* junta piezas del mismo material en una sola malla */
class Lote{constructor(){this.m=new Map()}
  pon(mat,geo){if(geo.index)geo=geo.toNonIndexed();for(const k of Object.keys(geo.attributes))if(!['position','normal','uv'].includes(k))geo.deleteAttribute(k);if(!this.m.has(mat))this.m.set(mat,[]);this.m.get(mat).push(geo)}
  caja(mat,x0,x1,y0,y1,z0,z1){if(this.muros&&y1>.32&&y0<1.7)this.muros.push([Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1),y0+this.y,y1+this.y]);const g=new T.BoxGeometry(Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);this.pon(mat,g)}
  losa(mat,x0,x1,z0,z1,y,esc=3.6,abajo){const g=new T.BufferGeometry(),n=abajo?-1:1,p=[[x0,z0],[x0,z1],[x1,z1],[x0,z0],[x1,z1],[x1,z0]];if(abajo)p.reverse();
    g.setAttribute('position',new T.Float32BufferAttribute(p.flatMap(q=>[q[0],y,q[1]]),3));g.setAttribute('normal',new T.Float32BufferAttribute(p.flatMap(()=>[0,n,0]),3));g.setAttribute('uv',new T.Float32BufferAttribute(p.flatMap(q=>[q[0]/esc,q[1]/esc]),2));this.pon(mat,g)}
  cil(mat,x,z,r,y0,y1,n=14){if(this.muros)this.muros.push([x-r,x+r,z-r,z+r,y0+this.y,y1+this.y]);const g=new T.CylinderGeometry(r,r,y1-y0,n);g.translate(x,(y0+y1)/2,z);this.pon(mat,g)}
  a(grupo){for(const [mat,l] of this.m){const m=new T.Mesh(mergeGeometries(l),mat);m.matrixAutoUpdate=false;if(mat.transparent)m.renderOrder=2;grupo.add(m)}return grupo}}

export function creaEscena(render){
  const S=new T.Scene(),tx=texturas(),std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.7,metalness:0,...o});
  const pm=new T.PMREMGenerator(render);S.environment=pm.fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.45;pm.dispose();
  const M={piso:std('#c4c2ba',{map:tx.piso,roughness:.16,metalness:.05}),cielo:std('#ffffff',{map:tx.cielo,emissive:'#ffffff',emissiveMap:tx.luz,emissiveIntensity:.9,roughness:.5}),
    losa:std('#79828b'),muro:std('#d2d0c8'),tapa:std('#7f8b97'),aluminio:std('#8e99a3',{metalness:.7,roughness:.35}),oscuro:std('#30363c',{metalness:.4,roughness:.5}),
    col:std('#ffffff',{map:tx.grano,roughness:.7}),base:std('#e4e3de',{roughness:.4}),veta:std('#ffffff',{map:tx.veta,emissive:'#c9a566',emissiveIntensity:.16,roughness:.55}),lampara:new T.MeshBasicMaterial({color:'#fff3dc',toneMapped:false}),tapete:std('#ffffff',{map:tx.tapete,roughness:.95}),silla:std('#23282e',{roughness:.55}),madera:std('#33465f',{roughness:.4}),
    vidrio:new T.MeshStandardMaterial({color:'#b9d8e6',transparent:true,opacity:.17,roughness:.06,metalness:.1,depthWrite:false,side:T.DoubleSide}),
    vsala:new T.MeshStandardMaterial({color:'#d7eaf2',transparent:true,opacity:.26,roughness:.08,depthWrite:false,side:T.DoubleSide}),
    concreto:std('#ffffff',{map:tx.concreto,roughness:.95}),raya:std('#e8c21b',{roughness:.8}),puente:std('#d5dade',{metalness:.25,roughness:.5}),alfombra:std('#46525e',{roughness:.95}),
    local:std('#5a5048',{emissive:'#ffd9a0',emissiveIntensity:.22}),goma:std('#1c1f23',{roughness:.9}),espejo:std('#c9dbe4',{metalness:.95,roughness:.06}),pa:std('#b4483c',{roughness:.5}),pb:std('#d9b45a',{roughness:.5}),pc:std('#3f6f8c',{roughness:.5}),azul:std('#dfe6e6',{roughness:.25}),pisob:std('#8b8a85',{roughness:.35}),caja:std('#b08d62',{roughness:.9}),pizarra:std('#20242a',{emissive:'#ffb45e',emissiveIntensity:.05}),avion:std('#f4f6f8',{roughness:.3,metalness:.1}),motor:std('#c9ced3',{metalness:.6,roughness:.3}),bus:std('#f2f4f6',{roughness:.35})};
  const sol=new T.DirectionalLight('#fff4e2',2);sol.position.set(40,90,60);S.add(sol,sol.target);sol.target.position.set(75,0,0);
  const hemi=new T.HemisphereLight('#dfeefb','#8d8a85',1.1);S.add(hemi);
  const G0=new T.Group(),G47=new T.Group(),G87=new T.Group(),GR=new T.Group(),letras=new T.Group();S.add(G0,G47,G87,GR,letras);G47.position.y=Y47;G87.position.y=Y47+DY;

  const SU=creaSuelo(Lote,lienzo,M,G0),CA=creaCascara(Lote,lienzo,M,G0,S);

  /* ---- 4.70 ---- */
  const H4=3.1;
  /* lo que estorba al caminar (caminar.js) */
  const muros=[],conMuros=y=>Object.assign(new Lote(),{muros,y});
  {const L=conMuros(Y47),v=H4;
    L.caja(M.losa,0,LARGO,-.5,-.02,-MED,MED);L.losa(M.piso,0,LARGO,-MED,MED,0);L.losa(M.cielo,0,LARGO,-MED,MED,v,4.8,true);franjas(L,M,v);
    interior47(L,M,v,letrero,G47); /* baños, ascensores, cuartos y ductos */
    /* hall con escaleras, entre las dos bandas */
    for(const [x0,z0,x1,z1] of [[92,-5.3,124,-5.3],[92,7.1,124,7.1],[124,-5.3,124,7.1]])L.caja(M.vsala,x0-.05,x1+.05,0,v,z0-.05,z1+.05);
    L.losa(M.alfombra,92.2,123.8,-5.1,6.9,.02);escalera(L,97,117,4.8,0,-3.2,1.3);
    /* bandas transportadoras a los dos lados del hall */
    for(const z of [-9.4,9.1]){L.caja(M.goma,93,121,.0,.05,z-.6,z+.6);for(const d of [-.75,.75]){L.caja(M.vsala,93,121,.05,.95,z+d-.02,z+d+.02);L.caja(M.oscuro,92.6,121.4,.93,1.02,z+d-.05,z+d+.05)}}
    /* sala C7/B7: vidrio alrededor, con el paso a la punta */
    const vid=(x0,x1,z0,z1)=>{L.caja(M.vsala,x0,x1,.05,v-.05,z0,z1);L.caja(M.aluminio,x0,x1,0,.12,z0-.03,z1+.03);L.caja(M.aluminio,x0,x1,v-.15,v,z0-.03,z1+.03)};
    vid(3.2,35,-9.65,-9.55);vid(3.2,35,9.95,10.05);
    /* portales de las dos puertas de embarque: entran 1,9 m en la sala */
    const [a0,a1]=PORTAL.A,[b0,b1]=PORTAL.B,xp=PORTAL.x;
    for(const [a,b] of [[-9.6,b0],[b1,a0],[a1,10]])vid(3.15,3.25,a,b);
    for(const z of [b0,b1,a0,a1])vid(3.2,xp,z-.05,z+.05);
    for(const [a,b] of [PORTAL.A,PORTAL.B])L.caja(M.oscuro,3.2,xp+.12,2.42,2.5,a,b);
    for(let x=6;x<35;x+=3.2)for(const z of [-9.6,10])L.caja(M.aluminio,x-.04,x+.04,0,v,z-.05,z+.05);
    fachada(L,M,v,1);columnas(L,M,v);bancas(L,M,SALA.P);
    /* mostrador de la sala */
    for(const z of [-2.9,3.1])L.caja(M.madera,5.4,6.1,0,1.05,z-.75,z+.75);
    escalera(L,31.6,22.6,.4,DY,0,1.1);escalera(L,31.6,22.6,1.7,DY,0,1.1,1);
    L.a(G47)}

  /* ---- 8.70 ---- */
  const H8=4.4,M8={...M};for(const k of ['losa','piso','muro','tapa','local','alfombra','tapete'])M8[k]=M[k].clone();
  {const M=M8,L=conMuros(Y47+DY),v=H8,p=3;
    const losas=[[22,LARGO,-MED,MED],[0,22,-MED,-1.2]]; /* la punta tiene un vacío sobre la sala C7/B7 */
    for(const [a,b,c,d] of losas){if(a===22){L.caja(M.losa,31.8,b,-.5,-.02,c,d);L.losa(M.piso,31.8,b,c,d,0);for(const q of [[c,-.3],[2.4,d]]){L.caja(M.losa,22,31.8,-.5,-.02,q[0],q[1]);L.losa(M.piso,22,31.8,q[0],q[1],0)}}
      else{L.caja(M.losa,a,b,-.5,-.02,c,d);L.losa(M.piso,a,b,c,d,0)}}
    L.losa(M.cielo,0,LARGO,-MED,MED,v,4.8,true);franjas(L,M,v);
    const vid=(x0,x1,z0,z1,alto=p)=>{L.caja(M.vsala,x0,x1,.05,alto,z0,z1);L.caja(M.aluminio,x0,x1,0,.1,z0-.03,z1+.03);L.caja(M.aluminio,x0,x1,alto-.08,alto+.04,z0-.03,z1+.03)};
    const zz=(x0,x1,z,huecos=[])=>{let a=x0;for(const [h,w] of [...huecos].sort((m,n)=>m[0]-n[0])){vid(a,h-w/2,z-.05,z+.05);a=h+w/2}vid(a,x1,z-.05,z+.05)};
    const xx=(x,z0,z1,huecos=[])=>{let a=z0;for(const [h,w] of [...huecos].sort((m,n)=>m[0]-n[0])){vid(x-.05,x+.05,a,h-w/2);a=h+w/2}vid(x-.05,x+.05,a,z1)};
    /* barandas del vacío y de la escalera */
    vid(0,22,-1.25,-1.15,1.1);vid(21.95,22.05,2.4,MED,1.1);vid(22,31.8,-.35,-.25,1.1);vid(22,33.8,2.35,2.45);vid(21.95,22.05,-1.2,2.4,1.1);
    /* sala C8/B6 */
    zz(0,39.7,-1.6,[[ESCL.A17.x,2.2]]);xx(33.8,-MED,-1.6,[[ESCL.A16.z,2.2],[EMER8.A15.z,1.8],[EMER8.A14.z,1.8]]);
    /* hall de la escalera, entre A17 y A22 */
    zz(33.8,39.7,2.4,[[ESCL.A22.x,2.2]]);
    xx(33.8,2.4,5.8,[[ESCL.A23.z,2.8]]);
    /* C9/B5, B3 */
    zz(33.8,88.6,-5.9,[[ESCL.A13.x,2.4],[ESCL.A10.x,2.4]]);xx(88.6,-MED,-5.9,[[EMER8.A7.z,1.8],[EMER8.A8.z,1.8]]);zz(88.6,143,-6.8,[[LIBRES.A1.x,2.4]]);xx(143,-MED,-6.8);
    /* C6/B8, C5 */
    xx(96.4,-6.8,.3,[[LIBRES.A4.z,2.2],[LIBRES.A3.z,2.4]]);zz(91.8,96.4,-3.6);zz(91.8,95.7,2.4,[[LIBRES.A5.x,2.4]]);
    zz(33.8,97,5.8,[[LIBRES.A24.x,2.4],[LIBRES.A20.x,2.4],[LIBRES.A28.x,2.4]]);xx(62,5.8,MED);xx(97,5.8,MED);
    interior87(L,M,p,letrero,G87); /* baños, ascensores, escaleras y locales */
    fachada(L,M,v,0);columnas(L,M,v);
    for(const k in SALA)if(k!=='P'){bancas(L,M,SALA[k]);const S=SALA[k],s=PUENTE[k].s;for(const d of [-1.9,1.9]){L.caja(M.madera,S.g+d-.6,S.g+d+.6,0,1.04,s*11.6-.3,s*11.6+.3);L.caja(M.muro,S.g+d-.66,S.g+d+.66,1.04,1.1,s*11.6-.36,s*11.6+.36);L.caja(M.oscuro,S.g+d-.22,S.g+d+.22,1.12,1.42,s*11.6-.02,s*11.6+.02)};L.caja(M.oscuro,S.g-1.2,S.g+1.2,2.55,2.62,s*11.6-.05,s*11.6+.05)}
    L.a(G87)}

  function escalera(L,x0,x1,z,y0,y1,w,fija){const n=Math.round(Math.abs(y1-y0)/.18),mat=fija?M.tapa:M.goma;for(let i=0;i<n;i++){const a=x0+(x1-x0)*i/n,b=x0+(x1-x0)*(i+1)/n,y=y0+(y1-y0)*(i+.5)/n;L.caja(mat,a,b,y-.3,y,z-w/2,z+w/2)}
    const lg=Math.hypot(x1-x0,y1-y0),an=Math.atan2(y1-y0,x1-x0);for(const d of [-1,1]){const g=new T.BoxGeometry(lg,.9,.05);g.rotateZ(an);g.translate((x0+x1)/2,(y0+y1)/2+.4,z+d*(w/2+.04));L.pon(fija?M.vsala:M.aluminio,g)}}
  function fachada(L,M,v,n47){
    const hu=Object.values(PUENTE).filter(b=>n47||b.r);
    for(const s of [-1,1]){let a=0;for(const b of hu.filter(b=>b.s===s).sort((p,q)=>p.x-q.x)){pan(a,b.x-1.3,s);a=b.x+1.3;L.caja(M.aluminio,b.x-1.35,b.x+1.35,2.5,2.62,s*MED-.08,s*MED+.08)}pan(a,LARGO,s)}
    function pan(x0,x1,s){L.caja(M.vidrio,x0,x1,.1,v,s*MED-.03,s*MED+.03);for(let x=Math.ceil(x0/1.9)*1.9;x<x1;x+=1.9)L.caja(M.aluminio,x-.035,x+.035,0,v,s*MED-.06,s*MED+.06);for(const y of [.08,1.1,...(v>4?[1.95,2.8,3.65]:[2.1]),v-.06])L.caja(M.aluminio,x0,x1,y-.035,y+.035,s*MED-.05,s*MED+.05)}
    const z=n47?[[-MED,-1.3],[1.3,MED]]:[[-MED,MED]];for(const [a,b] of z){L.caja(M.vidrio,-.03,.03,.1,v,a,b);for(let q=a;q<=b;q+=1.9)L.caja(M.aluminio,-.06,.06,0,v,q-.035,q+.035);L.caja(M.aluminio,-.05,.05,1.07,1.13,a,b)}}
  /* franjas de madera con luces, de lado a lado, sobre cada par de columnas */
  function franjas(L,M,v){for(let x=8.9;x<LARGO;x+=8.9){L.losa(M.veta,x-.6,x+.6,-MED,MED,v-.015,1.2,true);for(let z=-MED+1.6;z<MED-1.6;z+=2.6)L.losa(M.lampara,x+.18,x+.42,z,z+1.25,v-.03,1,true)}}
  /* columnas gruesas de concreto con base blanca, cada 8,9 m, y los tensores en V que sostienen el vidrio */
  function columnas(L,M,v){const z0=MED-.65;for(let x=8.9;x<LARGO;x+=8.9)for(const s of [-1,1]){if(Object.values(PUENTE).some(b=>b.s===s&&Math.abs(b.x-x)<1.75))continue; /* no tapa la puerta de un puente */
    L.cil(M.col,x,s*z0,.36,1.1,v,16);L.cil(M.base,x,s*z0,.39,0,1.1,16);
    for(let y=1.75;y<v-.3;y+=1.15)for(const d of [-1,1]){const dx=1.5,dz=.6,g=new T.CylinderGeometry(.03,.03,Math.hypot(dx,dz),6);g.rotateZ(Math.PI/2);g.rotateY(-Math.atan2(s*dz,d*dx));g.translate(x+d*dx/2,y,s*(z0+dz/2));L.pon(M.aluminio,g)}}}
  function bancas(L,M,S){for(const b of S.bl)L.losa(M.tapete,b.x0-1.1,b.x1+1.1,b.z0-.7,b.z1+.7,.012,2.4);for(const b of S.bl)for(let x=b.x0;x<=b.x1+.01;x+=PASO_BANCA){L.caja(M.aluminio,x-.04,x+.04,.3,.38,b.z0-.3,b.z1+.3);
    for(let z=b.z0;z<=b.z1+.01;z+=.62)for(const l of [-1,1]){L.caja(M.silla,x+l*.17,x+l*.63,.4,.46,z-.26,z+.26);const g=new T.BoxGeometry(.05,.5,.52);g.rotateZ(l*.16);g.translate(x+l*.12,.7,z);L.pon(M.silla,g)}
    for(const z of [b.z0,(b.z0+b.z1)/2,b.z1])L.caja(M.aluminio,x-.35,x+.35,0,.05,z-.04,z+.04),L.caja(M.aluminio,x-.03,x+.03,0,.35,z-.03,z+.03)}}

  /* ---- rampas y puentes: se rehacen al separar los niveles ---- */
  const GP=new T.Group();S.add(GP);const tele={};
  function franja(L,mat,A,B,w,g=.12,dy=0){ /* tablero entre dos puntos en 3D */
    const dx=B[0]-A[0],dz=B[2]-A[2],l=Math.hypot(dx,dz)||1,nx=-dz/l*w,nz=dx/l*w,q=[[A,1],[A,-1],[B,-1],[B,1]].map(([p,s])=>[p[0]+nx*s,p[1]+dy,p[2]+nz*s]);prisma(L,mat,q,g)}
  function prisma(L,mat,q,g){const v=[],cara=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d),b=q.map(p=>[p[0],p[1]-g,p[2]]);cara(q[3],q[2],q[1],q[0]);cara(b[0],b[1],b[2],b[3]);for(let i=0;i<4;i++){const j=(i+1)%4;cara(q[i],q[j],b[j],b[i])}
    const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(v,3));G.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2));G.computeVertexNormals();L.pon(mat,G)}
  function costado(L,A,B,w,h){const dx=B[0]-A[0],dz=B[2]-A[2],l=Math.hypot(dx,dz)||1,nx=-dz/l*w,nz=dx/l*w;for(const s of [-1,1]){const a=[A[0]+nx*s,A[1],A[2]+nz*s],b=[B[0]+nx*s,B[1],B[2]+nz*s];
      const g=new T.BufferGeometry(),p=[a,b,[b[0],b[1]+h,b[2]],a,[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]]];g.setAttribute('position',new T.Float32BufferAttribute(p.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(12),2));g.computeVertexNormals();L.pon(M.vidrio,g);
      const n=Math.max(1,Math.round(l/2.4));for(let i=0;i<=n;i++){const k=i/n,x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k,z=a[2]+(b[2]-a[2])*k;L.caja(M.aluminio,x-.04,x+.04,y,y+h,z-.04,z+.04)}
      for(const q of [1,h]){const c=new T.BoxGeometry(.05,.05,Math.hypot(l,B[1]-A[1]));c.rotateX(-Math.atan2(B[1]-A[1],l));c.rotateY(Math.atan2(dx,dz));c.translate((a[0]+b[0])/2,(a[1]+b[1])/2+q,(a[2]+b[2])/2);L.pon(M.aluminio,c)}}}
  function rampas(off){for(const m of [...GR.children]){m.geometry.dispose();GR.remove(m)}const L=new Lote(),alto=Y47+DY+off,med=Y47+(DY+off)/2;
    for(const p in PUENTE){const b=PUENTE[p];if(!b.r)continue;const d=b.r,s=b.s,x0=b.x+d*2.2,x1=x0+d*RAMPA,x2=x1+d*2;
      for(const [y] of [[Y47],[alto]]){L.caja(M.alfombra,b.x-2.1,b.x+2.1,y-.2,y+.01,s*MED,s*18.7);L.caja(M.vidrio,b.x-d*2.1,b.x-d*2.05,y,y+2.6,s*MED,s*18.7);if(y!==Y47)L.caja(M.vidrio,b.x-2.1,b.x+2.1,y,y+2.6,s*18.65,s*18.7);for(const q of [[-2.1,18.7],[2.1,18.7]])L.caja(M.aluminio,b.x+q[0]-.06,b.x+q[0]+.06,y,y+2.6,s*q[1]-.06,s*q[1]+.06)}
      for(const [z,ya,yb] of [[17.6,alto,med],[15.5,Y47,med]]){const A=[x0-d*.1,ya,s*z],B=[x1,yb,s*z];franja(L,M.alfombra,A,B,.98,.18);costado(L,A,B,.98,2.3)}
      L.caja(M.alfombra,x1,x2,med-.18,med,s*14.5,s*18.6);L.caja(M.vidrio,x2-.05,x2,med,med+2.3,s*14.5,s*18.6);
      for(const x of [x1,(x0+x1)/2])L.cil(M.aluminio,x,s*16.55,.16,0,x===x1?med-.18:Y47+(med-Y47)/2-.2,8)}
    L.a(GR)}
  {const L=new Lote();
    for(const p in PUENTE){const b=PUENTE[p];const pts=[b.s?[b.x,Y47,b.s*(b.r?18.7:MED)]:[0,Y47,0]];b.fijo.forEach((q,i)=>pts.push([q[0],Y47-(i===b.fijo.length-1?.5:.2),q[1]]));
      for(let i=1;i<pts.length;i++){franja(L,M.alfombra,pts[i-1],pts[i],1.25,.35);costado(L,pts[i-1],pts[i],1.25,2.5);const q=pts[i];L.cil(M.aluminio,q[0],q[2],.28,0,q[1]-.3,10)}
      const E=pts[pts.length-1];L.cil(M.puente,E[0],E[2],1.9,E[1]-.35,E[1],20);
      /* escalera de servicio a la plataforma */
      const [ex,ez]=b.esc,n=22;for(let i=0;i<n;i++){const k=.25+1.25*(i+.5)/n,y=(Y47-.6)*(1-(i+.5)/n);const g=new T.BoxGeometry(1.3,.06,.34);g.rotateY(Math.atan2(ex,ez));g.translate(E[0]+ex*k,y,E[2]+ez*k);L.pon(M.aluminio,g)}
      /* túnel telescópico: se estira cuando hay avión */
      const t=new T.Group(),K=new Lote();K.caja(M.puente,-1.35,1.35,-.3,0,0,1);K.caja(M.vidrio,-1.35,-1.3,0,2.3,0,1);K.caja(M.vidrio,1.3,1.35,0,2.3,0,1);for(const z of [0,.33,.66,1])for(const x of [-1.32,1.32])K.caja(M.aluminio,x-.05,x+.05,0,2.35,z-.012,z+.012);K.a(t);
      const cab=new T.Mesh(new T.CylinderGeometry(1.9,1.9,.3,18),M.puente),pata=new T.Mesh(new T.CylinderGeometry(.22,.3,1,8),M.aluminio),rue=new T.Object3D();GP.add(t,cab,pata,rue);tele[p]={t,cab,pata,rue,E,k:-1}}
    L.a(GP)}
  function ponTele(p,k,ancho){const q=tele[p],b=PUENTE[p],key=k+(ancho?10:0);if(q.key===key)return;q.key=key;const h=Y47+(ancho?-.1:-1.25),E=q.E,f=.35+.65*k,B=[E[0]+(b.D[0]-E[0])*f,E[1]+(h-E[1])*k,E[2]+(b.D[1]-E[2])*f],dx=B[0]-E[0],dz=B[2]-E[2],l=Math.hypot(dx,dz);
    q.B=B;q.k=k;q.t.position.set(...E);q.t.rotation.set(-Math.atan2(B[1]-E[1],l),Math.atan2(dx,dz),0,'YXZ');q.t.scale.z=Math.hypot(l,B[1]-E[1]);const lz=[b.f[1],-b.f[0]];q.cab.position.set(B[0]+lz[0]*2.62,B[1]-.17,B[2]+lz[1]*2.62);CA.ponTunel(p,E,B,b.f);q.cab.rotation.y=Math.atan2(dx,dz);
    const m=[E[0]+dx*.72,E[2]+dz*.72],y=E[1]+(B[1]-E[1])*.72;q.pata.position.set(m[0],y/2,m[1]);q.pata.scale.y=y-.4;q.rue.position.set(m[0],.45,m[1]);q.rue.rotation.y=Math.atan2(dx,dz)}

  /* ---- colores por tramo y sala ---- */
  const zonas={};const zona=(G,k,rs,y=.025)=>{const gs=rs.map(([a,b,c,d])=>{const g=new T.PlaneGeometry(b-a,d-c);g.rotateX(-Math.PI/2);g.translate((a+b)/2,y,(c+d)/2);return g});const m=new T.Mesh(mergeGeometries(gs),new T.MeshBasicMaterial({toneMapped:false,color:'#fff',transparent:true,opacity:.42,depthWrite:false}));m.visible=false;m.renderOrder=1;G.add(m);zonas[k]=m};
  for(const k in TRAMO)zona(G47,k,TRAMO[k]);for(const k in SALA)if(k!=='P')zona(G87,'S'+k,[SALA[k].r]);

  /* ---- puertas ---- */
  const puertas={},gTira=new T.BoxGeometry(1,.12,.2),mNada=new T.MeshBasicMaterial({visible:false});
  function puerta(G,id,d,pequena,mudo){const g=new T.Group(),alto=G===G47?2.2:2.6,w=Math.min(1.05,d.a/2-.15),libre=d.a/2-w;
    const L=new Lote();for(const s of [-1,1]){if(libre>.2&&!pequena){L.caja(M.vsala,s*w,s*d.a/2,.05,alto,-.04,.04)}L.caja(M.aluminio,s*w-.06,s*w+.06,0,alto,-.08,.08)}
    L.caja(M.aluminio,-d.a/2,d.a/2,alto,alto+.1,-.08,.08);L.a(g);
    const tira=new T.Mesh(new T.BoxGeometry(w*2+.1,.12,.2),new T.MeshBasicMaterial({toneMapped:false,color:'#888'}));tira.position.y=alto+.16;g.add(tira);
    const hojas=[-1,1].map(s=>{const e=new T.Group();e.position.x=s*w;const h=new T.Mesh(new T.BoxGeometry(w-.03,alto-.1,.05),new T.MeshStandardMaterial({color:'#cfe6ee',transparent:true,opacity:.42,roughness:.08,depthWrite:false}));h.position.set(-s*(w-.03)/2,alto/2,0);h.renderOrder=2;
      const b=new T.Mesh(new T.BoxGeometry(.05,.9,.14),M.oscuro);b.position.set(-s*(w-.18),1.1,0);const m1=new T.Mesh(new T.BoxGeometry(w-.03,.12,.07),M.aluminio);m1.position.set(-s*(w-.03)/2,.08,0);e.add(h,b,m1);g.add(e);return {e,s,h}});
    if(!mudo){const h=G===G47?.44:.55,tx=letrero(id,'#1b2430');const lt=new T.Mesh(new T.PlaneGeometry(h*2,h),new T.MeshBasicMaterial({toneMapped:false,map:tx}));lt.position.set(0,alto+.27+h/2,.03);const lt2=lt.clone();lt2.rotation.y=Math.PI;lt2.position.z=-.03;g.add(lt,lt2)}
    g.position.set(d.x,0,d.z);if(d.e==='x')g.rotation.y=Math.PI/2;G.add(g);
    const caja=new T.Mesh(new T.BoxGeometry(d.a,3.4,1.4),new T.MeshBasicMaterial({toneMapped:false,visible:false}));caja.position.y=1.7;caja.userData.puerta=id;g.add(caja);
    puertas[id]={g,hojas,tira,caja,ab:0,quiere:0,G}}
  for(const id in PTA)puerta(G47,id,PTA[id]);for(const id in ESCL)puerta(G87,id,ESCL[id],1);for(const id in LIBRES)puerta(G87,id,LIBRES[id],1);for(const id in EMER8)puerta(G87,id,EMER8[id],1);
  for(const id in PSALA)puerta(G47,id,PSALA[id],1,1);
  for(const id in SERV)SERV[id].n[0]==='A'?puerta(G87,id,SERV[id],1):servicio(SERV[id].f?G87:G47,id,SERV[id]);for(const id in PPU)puerta(PPU[id].f?G87:G47,id,PPU[id],1,1);
  /* puerta de personal: dos hojas grises, sin vidrio */
  function servicio(G,id,d){const g=new T.Group(),alto=2.12,w=d.a/2,L=new Lote();for(const s of [-1,1])L.caja(M.aluminio,s*w-.05,s*w+.05,0,alto,-.08,.08);L.caja(M.aluminio,-w,w,alto,alto+.1,-.08,.08);L.a(g);
    const tira=new T.Mesh(gTira,new T.MeshBasicMaterial({toneMapped:false,color:'#888'}));tira.scale.x=d.a;tira.position.y=alto+.13;g.add(tira);
    const hojas=[-1,1].map(s=>{const e=new T.Group();e.position.x=s*(w-.05);const K=new Lote();K.caja(M.tapa,s>0?-(w-.07):0,s>0?0:w-.07,.02,alto-.02,-.025,.025);K.caja(M.oscuro,s>0?-(w-.12):w-.2,s>0?-(w-.2):w-.12,.95,1.08,-.07,.07);K.a(e);for(const h of e.children)h.matrixAutoUpdate=true;g.add(e);return {e,s}});
    g.position.set(d.x,0,d.z);if(d.e==='x')g.rotation.y=Math.PI/2;G.add(g);const caja=new T.Mesh(gTira,mNada);caja.scale.set(d.a,14,4);caja.position.y=1.2;caja.userData.puerta=id;g.add(caja);puertas[id]={g,hojas,tira,caja,ab:0,quiere:0,G}}
  function mueve(dt){let vivo=false;for(const id in puertas){const p=puertas[id];if(p.ab!==p.quiere){const d=p.quiere-p.ab;p.ab=Math.abs(d)<.02?p.quiere:p.ab+Math.sign(d)*Math.min(Math.abs(d),dt*1.6);vivo=true;for(const h of p.hojas)h.e.rotation.y=h.s*-1.45*p.ab}}return vivo}

  /* ---- letreros de sala: cambian de C a B según cómo esté la sala ---- */
  const tls={};const cSala=n=>n[0]==='B'?'#1457b8':'#e8710a';
  function letSala(k,G,x,y,z,ry,w=2.4,h=1.2){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({toneMapped:false}));m.position.set(x,y,z);m.rotation.y=ry;G.add(m);const n=new T.Mesh(m.geometry,m.material);n.position.set(x-Math.sin(ry)*.03,y,z-Math.cos(ry)*.03);n.rotation.y=ry+Math.PI;G.add(n);/* se lee por los dos lados */(tls[k]=tls[k]||{l:[],t:null}).l.push(m)}
  for(const k in SALA)if(k!=='P'){const s=PUENTE[k].s;letSala(k,G87,SALA[k].g,3.25,s*11.6,s<0?0:Math.PI)}
  letSala('PA',G47,5.2,2.74,PSALA.PA.z,Math.PI/2,1.5,.5);letSala('PB',G47,5.2,2.74,PSALA.PB.z,Math.PI/2,1.5,.5);letSala('P',G47,20.5,2.6,.4,Math.PI/2,2,.8);
  function ponSala(k,txt,col){const q=tls[k];if(!q||q.t===txt)return;q.t=txt;const t=letrero(txt||'—',col||(txt?(txt.includes('/')?'#4b5563':cSala(txt)):'#4b5563'),'#fff',256,128);for(const m of q.l){m.material.map?.dispose();m.material.map=t;m.material.needsUpdate=true}}
  /* salidas del 4.70 */
  for(const [z,t,c,s] of [[-11,'Migración','#1457b8','Llegadas internacionales'],[11.4,'Llegadas nacionales','#e8710a','Salida y equipaje']]){const m=new T.Mesh(new T.PlaneGeometry(5.4,1.1),new T.MeshBasicMaterial({toneMapped:false,map:letrero(t,c,'#fff',640,130,s),side:T.DoubleSide}));m.position.set(149.6,2.5,z);m.rotation.y=-Math.PI/2;G47.add(m)}

  /* ---- rótulos que siempre miran a la cámara (vistas generales) ---- */
  const rot={};
  function rotulo(k,x,z,f,h,tam=1){const s=new T.Sprite(new T.SpriteMaterial({toneMapped:false,sizeAttenuation:false,depthTest:false,transparent:true}));s.userData={k,f,h,x,z,tam};s.renderOrder=9;letras.add(s);rot[k]=s;return s}
  function ponRot(k,txt,fondo,color,sub,tam){const s=rot[k],kk=[txt,fondo,color,sub,tam].join('|');if(tam)s.userData.tam=tam;if(s.userData.kk===kk)return;s.userData.kk=kk;s.material.map?.dispose();const w=Math.max(150,txt.length*46+44,(sub||'').length*17+30),h=sub?120:84;
    s.material.map=lienzo(w,h,g=>{g.fillStyle=fondo;g.beginPath();g.roundRect(2,2,w-4,h-4,22);g.fill();g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.85)';g.stroke();g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font='800 56px system-ui,sans-serif';g.fillText(txt,w/2,sub?42:h/2+3);if(sub){g.font='600 28px system-ui,sans-serif';g.fillText(sub,w/2,92)}});s.material.needsUpdate=true;s.userData.w=w;s.userData.h2=h;s.scale.set(w*.00034*s.userData.tam,h*.00034*s.userData.tam,1)}
  for(const id in PTA)rotulo(id,PTA[id].x,PTA[id].z,0,4.1);for(const id in ESCL)rotulo(id,ESCL[id].x,ESCL[id].z,1,3.9);for(const id in PSALA)rotulo(id,PSALA[id].x,PSALA[id].z,0,3.6,.9);
  for(const p in PUENTE){const b=PUENTE[p];rotulo('P'+p,b.D[0]-b.f[0]*3,b.D[1]-b.f[1]*3,0,7,1.15)}
  for(const k in SALA){const r=SALA[k].r;rotulo('S'+k,k==='P'?14:(r[0]+r[1])/2,k==='P'?-6:(r[2]+r[3])/2,SALA[k].f,k==='P'?2.6:2.6,1.1)}
  rotulo('mig',146,-11,0,3.8,.9);rotulo('lln',146,11.4,0,3.8,.9);ponRot('mig','Migración','#1457b8','#fff');ponRot('lln','Llegadas nal.','#b45309','#fff');

  /* ---- aviones ---- */
  const aviones={};
  function ponAvion(p,v,entra){const A=aviones[p]=aviones[p]||{},b=PUENTE[p];let sale=null;for(const k in A)A[k].visible=false;
    if(v){let g=A[v.tipo];if(!g){g=A[v.tipo]=hazAvion(v.tipo);G0.add(g);g.rotation.y=Math.atan2(b.f[0],b.f[1]);const r=g.userData.r+.15,lx=b.f[1],lz=-b.f[0];g.userData.o=[b.D[0]-lx*r+b.f[0]*g.userData.p,b.D[1]-lz*r+b.f[1]*g.userData.p]}
      const d=(1-entra)*70;g.visible=true;g.position.set(g.userData.o[0]-b.f[0]*d,0,g.userData.o[1]-b.f[1]*d);g.userData.ponAero(v.al);sale=g}
    ponTele(p,v?Math.max(0,(entra-.98)/.02):0,v&&v.ancho);return sale}
  rampas(0);
  /* correa entre la guía y el canino */
  const cor=[0,1].map(()=>{const m=new T.Mesh(new T.CylinderGeometry(.012,.012,1,5),M.goma);m.visible=false;S.add(m);return m}),va=new T.Vector3(),vb=new T.Vector3(),arr=new T.Vector3(0,1,0);
  function ponCorrea(i,g,c,off){const y=f=>Y47+f*(DY+off);va.set(g[0]-Math.cos(g[3])*.22,y(g[2])+.86,g[1]+Math.sin(g[3])*.22);vb.set(c[0]+Math.sin(c[3])*.06,y(c[2])+.47,c[1]+Math.cos(c[3])*.06);const m=cor[i];m.visible=va.distanceTo(vb)<3;m.position.lerpVectors(va,vb,.5);m.scale.y=va.distanceTo(vb);m.quaternion.setFromUnitVectors(arr,vb.sub(va).normalize())}
  const correas=n=>{for(let i=n;i<2;i++)cor[i].visible=false};

  /* ---- luz según la hora: en Bogotá amanece y anochece cerca de las 6 ---- */
  const cD=new T.Color('#bcd7ea'),cN=new T.Color('#0c1522'),cT=new T.Color('#e9a877');S.background=new T.Color();
  /* cielo: claro en el horizonte y más azul arriba */
  const cie=new T.Mesh(new T.SphereGeometry(600,24,12),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{h:{value:new T.Color()},c:{value:new T.Color()}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:'varying vec3 d;uniform vec3 h,c;void main(){float y=clamp(normalize(d).y,0.,1.);gl_FragColor=vec4(mix(h,c,pow(y,.6)),1.);\n#include <colorspace_fragment>\n}'}));cie.frustumCulled=false;cie.renderOrder=-10;S.add(cie);const zD=new T.Color('#3f86c6'),zN=new T.Color('#04070e');
 S.fog=new T.Fog('#fff',190,420);
  function hora(t){const h=((t/60)%24+24)%24,d=T.MathUtils.smoothstep(h,5.4,6.6)*(1-T.MathUtils.smoothstep(h,17.5,18.7)),c=4*d*(1-d);S.background.copy(cN).lerp(cD,d).lerp(cT,c*.5);S.fog.color.copy(S.background);cie.material.uniforms.h.value.copy(S.background);cie.material.uniforms.c.value.copy(zN).lerp(zD,d);sol.intensity=.2+1.9*d;hemi.intensity=.55+.35*d;S.environmentIntensity=.4+.2*d;M.cielo.emissiveIntensity=1.25-.45*d;sol.position.set(75+Math.cos((h-6)/12*Math.PI)*110,40+80*d,62);CA.noche(1-d);SU.foco.color.set(d>.6?'#8d9296':'#fff6df')}
  /* interior del 8.70: k = cuánto se deja ver el 4.70 a través */
  let kp=-1;function ponPisos(k){if(k===kp)return;kp=k;const op={piso:.1,losa:.04,muro:.22,tapa:.1,local:.2,alfombra:.3,tapete:.35};for(const n in op){const m=M8[n],t=k>.01;if(m.transparent!==t){m.transparent=t;m.needsUpdate=true}m.opacity=1-k*(1-op[n]);m.depthWrite=!t}}
  return {S,G0,G47,G87,GR,GP,letras,zonas,puertas,mueve,ponSala,ponRot,rot,ponAvion,ponCorrea,correas,rampas,CA,ponPisos,sol,muros,tele,hora,M,H4,H8}
}
