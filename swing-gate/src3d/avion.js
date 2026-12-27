/* Aviones y equipos de plataforma. Las medidas son las de un avión de un pasillo (37,5 m) y de uno de dos (58 m);
   la nariz queda en z = 0 y la cola hacia −z. El nombre y los colores ayudan a reconocer la aerolínea; no llevan logos. */
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const AERO={LA:['LATAM','#2a0f87','#e4003b'],'4C':['LATAM','#2a0f87','#e4003b'],AV:['avianca','#d3222a','#d3222a'],JA:['JetSMART','#0e2a5c','#e4002b'],P5:['Wingo','#5a2d91','#5a2d91'],CM:['Copa Airlines','#14509f','#14509f'],DL:['DELTA','#0b1f3f','#a71930'],LH:['Lufthansa','#0b2359','#0b2359'],UX:['AirEuropa','#1f6fb2','#1f6fb2'],DM:['arajet','#5b2a86','#e2527a'],VE:['CLIC','#0c8f6e','#0c8f6e'],'9R':['SATENA','#1a4f8b','#1a4f8b'],AA:['American','#5f6b76','#0d5aa7'],UA:['UNITED','#0b3b8c','#0b3b8c'],IB:['IBERIA','#c8102e','#c8102e'],AF:['AIRFRANCE','#0b2359','#0b2359'],KL:['KLM','#00a1de','#00a1de'],AM:['AEROMEXICO','#0b2343','#0b2343'],TK:['TURKISH','#c70a0c','#c70a0c'],AC:['AIR CANADA','#111','#d22630'],NK:['spirit','#222','#f5d000'],B6:['jetBlue','#003876','#003876']};
const pinta={};
function piel(al,ancho,l,r){const k=(AERO[al]?al:'')+(ancho?1:0);if(pinta[k])return pinta[k];const W=2048,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),[nom,ct,cc]=AERO[al]||['','#5a6672','#5a6672'];
  g.fillStyle='#f5f6f7';g.fillRect(0,0,W,H);g.fillStyle='#cfd4d8';g.fillRect(0,0,W,H*.1);g.fillRect(0,H*.9,W,H*.1);
  const Y=y=>Math.asin(Math.max(-1,Math.min(1,y/r)))/(2*Math.PI)+.25; /* altura sobre el eje → vuelta desde abajo */
  for(const lado of [0,1]){g.save();if(lado){g.translate(W,0);g.rotate(Math.PI);g.translate(0,-H)}
    /* de este lado se dibuja como se ve: arriba es arriba */
    const X=lado?u=>W-u*W:u=>u*W,yy=v=>H-v*H;
    g.fillStyle=cc;g.beginPath();const p=[[.80,Y(-r*.95)],[.9,.5],[1,.5],[1,0],[.86,0]];p.forEach(([u,v],i)=>g[i?'lineTo':'moveTo'](X(u),yy(v)));g.fill();
    g.fillStyle='#17202b';for(let u=ancho?.11:.15;u<(ancho?.83:.8);u+=.53/l*(ancho?1.05:1)){const x=X(u);g.beginPath();g.roundRect(x-3.4,yy(Y(r*.36)),6.8,(Y(r*.36)-Y(r*.15))*H,3);g.fill()}
    g.strokeStyle='#8b939b';g.lineWidth=2;for(const u of ancho?[7/l,.33,.62,.85]:[5/l,.84]){const w=1/l*W;g.strokeRect(X(u)-w/2,yy(Y(r*.62)),w,(Y(r*.62)-Y(-r*.3))*H)}
    if(nom){g.fillStyle=ct;g.textBaseline='middle';g.textAlign='left';const an=Math.min(.34,nom.length*.034)*W,al2=.115*H;g.font=`700 ${al2}px system-ui,sans-serif`;const m=g.measureText(nom).width,x0=lado?X(ancho?.16:.185)-an:X(ancho?.16:.185);g.save();g.translate(x0,yy(Y(r*.66)));g.scale(an/m,1);g.fillText(nom,0,0);g.restore()}
    /* parabrisas */
    g.fillStyle='#10161e';for(const q of [[[.0165,.493],[.0285,.493],[.0305,.425],[.0205,.42]],[[.0215,.412],[.0315,.417],[.0365,.372],[.028,.362]],[[.0295,.357],[.0375,.366],[.0425,.35],[.0365,.338]]]){g.beginPath();q.forEach(([u,v],k)=>g[k?'lineTo':'moveTo'](X(u),yy(v)));g.closePath();g.fill()}
    g.restore()}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return pinta[k]=t}
const juntaN=l=>mergeGeometries(l.map(g=>{g=g.index?g.toNonIndexed():g;for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);return g}));
/* superficie que une varios perfiles de ala: [x, y, z del borde de ataque, cuerda, grosor, giro hacia arriba] */
function ala(S){const n=14,v=[],ix=[],uv=[],perf=[];for(let i=0;i<n;i++){const a=i/n*2*Math.PI,c=(1+Math.cos(a))/2;perf.push([1-c,Math.sin(a)*.5*(1.6*Math.sqrt(1-c+.0001)*(c)+.12)*1.15])}
  for(const [x,y,z,c,g,k] of S)for(const [u,w] of perf){const h=w*g;v.push(x+Math.sin(k)*-h*Math.sign(x),y+Math.cos(k)*h,z-u*c);uv.push(u,0)}
  const cierra=S[0][0]<0;for(let s=0;s<S.length-1;s++)for(let i=0;i<n;i++){const a=s*n+i,b=s*n+(i+1)%n,q=[a,b,b+n,a,b+n,a+n];ix.push(...(cierra?q:q.reverse()))}
  const o=(S.length-1)*n;for(let i=1;i<n-1;i++)ix.push(...(cierra?[o,o+i,o+i+1]:[o,o+i+1,o+i]));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();return g}
export function hazAvion(ancho,M){const G=new T.Group(),r=ancho?2.9:2,l=ancho?58:37.5,env=ancho?30:17,cy=ancho?5.4:3.95;
  /* fuselaje */
  const n=56,m=36,v=[],uv=[],ix=[];for(let i=0;i<=n;i++){const q=i/n,u=q<.3?Math.pow(q/.3,1.7)*.14:.14+(q-.3)/.7*.86;let R=1,dy=0;if(u<.14){const k=1-u/.14;R=Math.pow(1-Math.pow(k,2.1),.56);dy=-.26*k*k*r}else if(u>.68){const k=(u-.68)/.32;R=Math.max(.05,1-Math.pow(k,1.65)*.95);dy=Math.pow(k,1.6)*r*.66}
    for(let j=0;j<=m;j++){const a=j/m*2*Math.PI;v.push(Math.sin(a)*R*r,cy+dy-Math.cos(a)*R*r,-u*l);uv.push(u,j/m)}}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;ix.push(a,a+1,b,a+1,b+1,b)}
  const f=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(v,3));f.setAttribute('uv',new T.Float32BufferAttribute(uv,2));f.setIndex(ix);f.computeVertexNormals();
  const mf=new T.MeshStandardMaterial({color:'#fff',roughness:.28,metalness:.08,side:T.DoubleSide}),cu=new T.Mesh(f,mf);G.add(cu);
  const bl=[],mo=[],go=[],os=[],co=[];const cj=(L,x0,x1,y0,y1,z0,z1)=>{const g=new T.BoxGeometry(Math.abs(x1-x0),y1-y0,Math.abs(z1-z0));g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);L.push(g)},cil=(L,x,y,z,ra,h,eje='x',s=18)=>{const g=new T.CylinderGeometry(ra,ra,h,s);if(eje==='x')g.rotateZ(Math.PI/2);if(eje==='z')g.rotateX(Math.PI/2);g.translate(x,y,z);L.push(g)};
  const y0=cy-r*.52,zr=-l*.33,cr=ancho?11.5:6.9;
  for(const s of [-1,1]){const p=(k,dy=0)=>[s*(r*.55+(env-r*.55)*k),y0+(env*k)*.09+dy,zr-env*.5*k];
    const a=p(0),b=p(.36),c=p(.96),d=p(1);bl.push(ala([[...a,cr,1.35,0],[b[0],b[1],b[2],cr*.62,.72,0],[c[0],c[1],c[2],cr*.27,.3,0]]));
    co.push(ala([[c[0],c[1],c[2],cr*.27,.3,0],[d[0]+s*.25,d[1]+.3,d[2]-.5,cr*.22,.22,.7],[d[0]+s*.75,d[1]+(ancho?2.5:2.3),d[2]-2,cr*.1,.1,1.35]]));
    const hz=-l*.865,he=env*.37;bl.push(ala([[s*.3,cy+r*.52,hz,ancho?6:3.9,.45,0],[s*he,cy+r*.52+he*.1,hz-he*.55,ancho?2:1.4,.16,0]]));
    /* motor: carcasa, toma de aire oscura, ventilador y cono */
    const ex=s*env*.345,rr=ancho?1.62:1.08,le=ancho?6:4,ey=y0-rr*.55,ez=zr-env*.17+le*.52,q=[[.82,0],[.95,.02],[1,.1],[1.02,.3],[.96,.62],[.72,1]].map(([a,b])=>new T.Vector2(a*rr,-b*le)),nac=new T.LatheGeometry(q,28);nac.rotateX(Math.PI/2);nac.translate(ex,ey,ez);nac.scale(1,1,1);bl.push(nac);
    const la=new T.TorusGeometry(rr*.89,rr*.085,10,28);la.translate(ex,ey,ez-.05);mo.push(la);const fa=new T.CircleGeometry(rr*.85,28);fa.translate(ex,ey,ez-le*.13);os.push(fa);const dn=new T.CylinderGeometry(rr*.83,rr*.83,le*.14,28,1,true);dn.rotateX(Math.PI/2);dn.translate(ex,ey,ez-le*.07);os.push(dn);
    for(let k=0;k<20;k++){const h=new T.PlaneGeometry(rr*.075,rr*.62);h.translate(0,rr*.5,0);h.rotateY(.5);h.rotateZ(k/20*2*Math.PI);h.translate(ex,ey,ez-le*.12);mo.push(h)}
    const sp=new T.ConeGeometry(rr*.24,rr*.5,16);sp.rotateX(Math.PI/2);sp.translate(ex,ey,ez-le*.06);mo.push(sp);const es=new T.CylinderGeometry(rr*.42,rr*.6,le*.32,18);es.rotateX(-Math.PI/2);es.translate(ex,ey,ez-le*1.05);mo.push(es);
    cj(bl,ex-.14,ex+.14,ey+rr*.8,y0+.35+Math.abs(ex)*.09,ez-le*.3,ez-le*1.05);
    /* tren principal */
    const tx=s*(ancho?4.6:3.1),tz=-l*.475,rw=ancho?.68:.55;for(const dz of ancho?[-.8,.8]:[0])for(const dx of [-.32,.32]){cil(go,tx+dx,rw,tz+dz,rw,.34);cil(mo,tx+dx,rw,tz+dz,rw*.5,.36)}cil(mo,tx,(rw+y0)/2,tz,.14,y0-rw+.4,'y',10);cj(bl,tx+s*.35,tx+s*.42,rw+.5,y0+.1,tz-.6,tz+.6)}
  const nz=-l*.13;for(const dx of [-.24,.24]){cil(go,dx,.4,nz,.4,.24);cil(mo,dx,.4,nz,.2,.26)}cil(mo,0,1.4,nz,.1,2.2,'y',10);
  { /* puerta delantera izquierda, abierta hacia el puente */const pz=ancho?7:5;cj(os,r*.955,r+.012,cy-.6,cy+1.3,-pz-.46,-pz+.46);cj(bl,r+.02,r+.14,cy-.6,cy+1.3,-pz-1.5,-pz-.52)}
  const add=(L,mt)=>L.length&&G.add(new T.Mesh(juntaN(L),mt));add(bl,M.avion);add(mo,M.motor);add(go,M.goma);add(os,M.oscuro);
  const mc=new T.MeshStandardMaterial({color:'#5a6672',roughness:.32});
  const at=ancho?9.6:6.3,td=ala([[.0001,0,0,ancho?9.5:6.1,.62,0],[at,0,-(ancho?7.4:4.9),ancho?3.6:2.3,.24,0]]);td.rotateZ(Math.PI/2);td.translate(0,cy+r*.72,-l*.785);co.push(td);G.add(new T.Mesh(juntaN(co),mc));
  G.traverse(x=>{x.matrixAutoUpdate=x===G});
  G.userData={r,p:ancho?7:5,ponAero(al){if(G.userData.al===al)return;G.userData.al=al;mf.map=piel(al,ancho,l,r);mf.needsUpdate=true;mc.color.set((AERO[al]||[])[2]||'#5a6672')}};G.userData.ponAero('');
  /* equipos en tierra, al costado derecho; se ven cuando el avión ya está en la posición */
  const E=new T.Group(),am=[],bn=[],gm=[],og=[],mt=[],az=[];const rued=(x,z,ra=.35)=>cil(gm,x,ra,z,ra,.24);
  const X=-(r+2.9),zb=-l*.27; /* banda de equipaje */
  cj(bn,X-1.1,X+.2,.45,1.15,zb-3.4,zb+1.6);{const g=new T.BoxGeometry(7.2,.22,1);g.rotateZ(.26);g.translate(X+.5,2.05,zb);gm.push(g);for(const d of [-.55,.55]){const q=new T.BoxGeometry(7.2,.34,.08);q.rotateZ(.26);q.translate(X+.5,2.1,zb+d);am.push(q)}}for(const [a,b] of [[-1,-2.6],[-1,1],[.1,-2.6],[.1,1]])rued(X+a,zb+b);
  const cb=['#23303f','#6d2a2f','#40586e','#2d2d30','#7b6a45'];
  /* tractor y tres carros con maletas */
  const Xc=-(r+7.6);cj(am,Xc-.75,Xc+.75,.4,1.05,zb+5.2,zb+7.8);cj(os,0,0,0,0,0,0);cj(mt,Xc-.7,Xc+.7,1.9,2,zb+5.2,zb+6.9);for(const a of [-.62,.62])for(const b of [5.3,6.8])cil(mt,Xc+a,1.45,zb+b,.04,.9,'y',6);for(const a of [-.7,.7])for(const b of [5.7,7.3])rued(Xc+a,zb+b);
  for(let k=0;k<3;k++){const z=zb+2.6-k*3.6;cj(mt,Xc-.8,Xc+.8,.5,.62,z-1.4,z+1.4);for(const a of [-.76,.76])for(const b of [-1.35,1.35])cil(mt,Xc+a,1.35,z+b,.03,1.5,'y',6);cj(bn,Xc-.85,Xc+.85,2.08,2.14,z-1.5,z+1.5);for(const a of [-.7,.7])for(const b of [-1,1])rued(Xc+a,z+b,.24);
    for(let i=0;i<14;i++){const q=(i*37+k*11)%5;const g=new T.BoxGeometry(.42,.3,.62);g.translate(Xc-.5+(i%3)*.5,.78+(i/6|0)*.32,z-1+((i*2)%5)*.48);(q<2?gm:q<4?az:am).push(g)}}
  /* camión de comidas en la puerta de atrás y carrotanque junto al ala */
  const zc=-l*(ancho?.85:.84);cj(bn,-(r+7.4),-(r+1.6),cy-1.1,cy+1.5,zc-1.2,zc+1.2);cj(mt,-(r+9),-(r+1.8),.7,1,zc-1.1,zc+1.1);for(const q of [-(r+6.4),-(r+3)]){const h=cy-2;for(const d of [-1,1]){const g=new T.BoxGeometry(3.6,.14,.1);g.rotateZ(d*Math.atan2(h,3.2));g.translate(q-.2,1+h/2,zc+1);mt.push(g)}}cj(az,-(r+9.4),-(r+7.6),.7,2.6,zc-1.15,zc+1.15);cj(gm,-(r+9.43),-(r+8.4),1.7,2.4,zc-1.18,zc+1.18);for(const a of [-(r+8.4),-(r+4.4),-(r+2.8)])for(const b of [-1,1])cil(gm,a,.48,zc+b,.48,.3,'z');
  for(const [a,b] of [[0,3],[-3,1.5],[3,1.5],[env*.36,zr-env*.1+4],[-env*.36,zr-env*.1+4],[env+.5,zr-env*.5],[-env-.5,zr-env*.5],[-2,-l-1.5],[2,-l-1.5]]){const g=new T.ConeGeometry(.17,.62,10);g.translate(a,.36,b);og.push(g);cj(gm,a-.2,a+.2,.02,.07,b-.2,b+.2)}
  for(const dx of [-3.1,3.1])for(const d of [-.75,.75])cj(am,(ancho?dx*1.48:dx)-.4,(ancho?dx*1.48:dx)+.4,.02,.22,-l*.475+d*(ancho?2.1:1)-.1,-l*.475+d*(ancho?2.1:1)+.1);
  const mk=(L,c,o={})=>L.length&&E.add(new T.Mesh(juntaN(L),new T.MeshStandardMaterial({color:c,roughness:.6,...o})));mk(am,'#e7b416');mk(bn,'#eef0f2',{roughness:.4});mk(gm,'#17191c',{roughness:.9});mk(og,'#f2601d');mk(mt,'#8d959c',{metalness:.5,roughness:.45});mk(az,'#2c5f94');
  E.traverse(x=>{x.matrixAutoUpdate=false});G.add(E);G.userData.equipo=E;return G}
