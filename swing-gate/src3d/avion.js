/* Aviones con las medidas reales de cada tipo; la nariz queda en z = 0 y la cola hacia −z. El nombre y los colores
   ayudan a reconocer la aerolínea; no llevan logos. La forma sale de mundo.js. */
import * as T from 'three';
import {avion3d,geoDe,matMundo,MA} from './mundo.js';
export const AERO={LA:['LATAM','#2a0f87','#e4003b'],'4C':['LATAM','#2a0f87','#e4003b'],AV:['avianca','#d3222a','#d3222a'],JA:['JetSMART','#0e2a5c','#e4002b'],P5:['Wingo','#5a2d91','#5a2d91'],CM:['Copa Airlines','#14509f','#14509f'],DL:['DELTA','#0b1f3f','#a71930'],LH:['Lufthansa','#0b2359','#0b2359'],UX:['AirEuropa','#1f6fb2','#1f6fb2'],DM:['arajet','#5b2a86','#e2527a'],VE:['CLIC','#0c8f6e','#0c8f6e'],'9R':['SATENA','#1a4f8b','#1a4f8b'],AA:['American','#5f6b76','#0d5aa7'],UA:['UNITED','#0b3b8c','#0b3b8c'],IB:['IBERIA','#c8102e','#c8102e'],AF:['AIRFRANCE','#0b2359','#0b2359'],KL:['KLM','#00a1de','#00a1de'],AM:['AEROMEXICO','#0b2343','#0b2343'],TK:['TURKISH','#c70a0c','#c70a0c'],AC:['AIR CANADA','#111','#d22630'],NK:['spirit','#222','#f5d000'],B6:['jetBlue','#003876','#003876']};
const pinta={};
function piel(al,ancho,l,r){const k=(AERO[al]?al:'')+l;if(pinta[k])return pinta[k];const W=2048,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),[nom,ct,cc]=AERO[al]||['','#5a6672','#5a6672'];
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
/* largo, envergadura, flecha del ala y medio ancho del fuselaje */
const TIPO={A319:['319',33.8,35.8,25,.33],A320:['320',37.6,35.8,25,.33],A321:['321',44.5,35.8,25,.33],B737:['73H',39.5,34.3,25,.31],B7M8:['7M8',39.5,35.9,25,.31],B788:['788',56.7,60.1,32,.35],B789:['789',62.8,60.1,32,.35],A332:['332',58.8,60.3,30,.33],A333:['333',63.7,60.3,30,.33],A359:['359',66.8,64.8,31,.34],B763:['763',54.9,47.6,31,.33],B772:['772',63.7,60.9,31,.33]};
/* el tipo sale del texto del vuelo; si no lo dice, un A320 o un 787-8 según el tamaño */
export function tipoDe(v,ancho){const s=(v||'').toUpperCase(),m=/\bA ?(319|320|321|332|333|359)/.exec(s);if(m)return 'A'+m[1];if(/A33\d/.test(s))return 'A332';if(/A35\d/.test(s))return 'A359';if(/787-?(9|10)|B789/.test(s))return 'B789';if(/787|B78/.test(s))return 'B788';if(/B76|767/.test(s))return 'B763';if(/B77|777/.test(s))return 'B772';if(/MAX|7M8/.test(s))return 'B7M8';if(/B73|737/.test(s))return 'B737';return ancho?'B788':'A320'}
const forma={};let mv=null;
function formaDe(k){if(forma[k])return forma[k];const [c,l,b,sw,e]=TIPO[k],ancho=l>50,yc=ancho?5.4:3.95,a=avion3d({l,b,sw,epos:[e],yc},c,1),m=a.g,[nu,nv]=m.fus,mu=(x,y,z,n)=>n?[-x,y,-z]:[-x,y,-z-l/2],es=t=>t===MA.cola;
  return forma[k]={l,b,r:a.r,yc,ancho,fus:geoDe(m,(t,i)=>i<nu*nv,mu,i=>[(m.P[i*3+2]+l/2)/l,1-(i%nv)/(nv-1)]),cola:geoDe(m,(t,i)=>i>=nu*nv&&es(t),mu),res:geoDe(m,(t,i)=>i>=nu*nv&&!es(t),mu)}}
export function hazAvion(tipo){const f=formaDe(tipo),G=new T.Group(),{l,r,ancho}=f;mv=mv||matMundo();
  const mf=new T.MeshStandardMaterial({color:'#fff',roughness:.3,metalness:.06}),mc=new T.MeshStandardMaterial({color:'#5a6672',roughness:.32,side:T.DoubleSide});
  for(const [g,m] of [[f.fus,mf],[f.cola,mc],[f.res,mv]]){const x=new T.Mesh(g,m);x.castShadow=true;x.matrixAutoUpdate=false;G.add(x)}
  G.userData={tipo,r,l,b:f.b,ancho,p:ancho?7:5,ponAero(al){if(G.userData.al===al)return;G.userData.al=al;mf.map=piel(al,ancho,l,r);mf.needsUpdate=true;mc.color.set((AERO[al]||[])[2]||'#5a6672')}};G.userData.ponAero('');return G}
