/* Minimapa de quien camina: los pisos, muros y puertas de verdad del modelo (los mismos con los que se choca), alrededor de la persona.
   Pequeño, gira con ella: arriba es para donde mira. Al tocarlo se abre el piso completo de esa terminal, quieto y con nombres.
   Lleva la línea del piso, el destino, las salas, las puertas de la calle y los baños.
   Copia idéntica en swing-gate/src3d (bikut4/mapa-psn-el-dorado) y src/terminal/3d (bikut4/mapa-psn-el-dorado-ocupacion): lo propio de
   cada edificio llega en `D`:
   niveles = alturas de los pisos; pisos = [{y, P, H, r, a, b, x0, x1, z0, z1}] (r = rampa entre a y b); muros = E.muros;
   puertas = [[tabla, y]]; rot = [[texto, x, z, y, importancia, color, texto corto]] (0 salas, 2 puertas de la calle, 3 y 4 otros);
   bano = [[x, z, y]]; cuadro(o) = [x0, x1, z0, z1] de lo que se ve al ampliar. */
const ESC=5,LADO=150; /* pixeles por metro y metros por lado de la imagen guardada */
const C={fondo:'#0d1624',piso:'#e9edf2',rampa:'#cfd8e3',muro:'#475569',puerta:'#f59e0b',tex:'#0f172a'};
const CSS=`.v3map{position:absolute;right:12px;top:62px;z-index:3;width:176px;height:176px;padding:0;border:2px solid rgba(255,255,255,.9);border-radius:16px;overflow:hidden;background:${C.fondo};box-shadow:0 3px 14px rgba(0,0,0,.35);cursor:pointer;touch-action:manipulation}
.v3map[hidden]{display:none}.v3map canvas{display:block;width:100%;height:100%;pointer-events:none}.v3map:focus-visible{outline:3px solid #ffd21f}
.v3map.g{inset:8px!important;width:auto;height:auto;z-index:6}
@media(max-width:700px){.v3map{width:124px;height:124px;right:8px}}@media(max-height:500px){.v3map{width:116px;height:116px;right:8px}}
html body .pie .v3tar>div,html body .pie .v3avi{max-width:min(430px,calc(100% - 196px))}@media(max-width:700px),(max-height:500px){html body .pie .v3tar>div,html body .pie .v3avi{max-width:min(430px,calc(100% - 136px))}}`;
export function creaMapa({marco,antes,barra},D){{const s=document.createElement('style');s.textContent=CSS;document.head.append(s)}
  const cv=document.createElement('canvas'),b=document.createElement('button');b.type='button';b.className='v3map';b.hidden=true;b.append(cv);b.setAttribute('aria-label','Mapa: dónde estás. Toca para ver el piso completo');b.title='Toca para ver el piso completo';antes.before(b);
  const g=cv.getContext('2d'),img=document.createElement('canvas'),k=img.getContext('2d');let gr=false,cl='',ult=0,W=0,H=0,fondo='',cen=[0,0],fi=null;
  const nivel=y=>D.niveles.reduce((m,p)=>Math.abs(p-y)<Math.abs(m-y)?p:m);
  /* pisos y muros de un nivel dentro de un cuadro [x0,x1,z0,z1] */
  const ROJ=new Map();function capas(Y){let r=ROJ.get(Y);if(r)return r;r={p:[],m:[]};for(const s of D.pisos)if(s.r?s.a<Y+2&&s.b>Y-2:Math.abs(s.y-Y)<1.3)r.p.push(s);r.p.sort((a,b)=>(a.r||0)-(b.r||0));
    for(const m of D.muros)if(m[4]<Y+1.1&&m[5]>Y+1)r.m.push(m);
    for(const [T,y] of D.puertas)for(const id in T){const d=T[id];if(Math.abs(y-Y)<.6)r.m.push([d.e==='x'?d.x-.15:d.x-d.a/2,d.e==='x'?d.x+.15:d.x+d.a/2,d.e==='x'?d.z-d.a/2:d.z-.15,d.e==='x'?d.z+d.a/2:d.z+.15,0,0,null,1])}
    ROJ.set(Y,r);return r}
  function planta(c,Y,q,min){const {p,m}=capas(Y),fu=(a,b,d,e)=>b<q[0]||a>q[1]||e<q[2]||d>q[3];
    for(const s of p){if(fu(s.x0,s.x1,s.z0,s.z1))continue;c.beginPath();s.P.forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.closePath();for(const h of s.H||[]){c.rect(h[0],h[2],h[1]-h[0],h[3]-h[2])}c.fillStyle=s.r?C.rampa:C.piso;c.fill('evenodd')}
    c.fillStyle=C.muro;const pa=[];for(const a of m){if(fu(a[0],a[1],a[2],a[3]))continue;if(a[7]){pa.push(a);continue}const f=a[6];if(f){const ux=f.c*f.hl,uz=f.s*f.hl,h=Math.max(f.hg,min),vx=-f.s*h,vz=f.c*h;c.beginPath();c.moveTo(f.x-ux-vx,f.z-uz-vz);c.lineTo(f.x+ux-vx,f.z+uz-vz);c.lineTo(f.x+ux+vx,f.z+uz+vz);c.lineTo(f.x-ux+vx,f.z-uz+vz);c.fill()}
      else{const x=(a[0]+a[1])/2,z=(a[2]+a[3])/2,w=Math.max(a[1]-a[0],2*min),h=Math.max(a[3]-a[2],2*min);c.fillRect(x-w/2,z-h/2,w,h)}}
    c.fillStyle=C.puerta;for(const a of pa)c.fillRect(a[0]-min/2,a[2]-min/2,a[1]-a[0]+min,a[3]-a[2]+min)}
  function letra(t,x,y,h,col,fo){g.font=`700 ${h}px system-ui,sans-serif`;const w=g.measureText(t).width+h*.7;if(fo){g.fillStyle=fo;g.beginPath();g.roundRect(x-w/2,y-h*.72,w,h*1.44,h*.4);g.fill()}g.fillStyle=col;g.fillText(t,x,y+h*.05);return w}
  function yoSoy(x,y,a,r){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.arc(0,0,r*3.6,-Math.PI/2-.55,-Math.PI/2+.55);g.closePath();const q=g.createRadialGradient(0,0,r,0,0,r*3.6);q.addColorStop(0,'rgba(20,87,184,.45)');q.addColorStop(1,'rgba(20,87,184,0)');g.fillStyle=q;g.fill();g.beginPath();g.moveTo(0,-r*1.35);g.lineTo(r*.95,r);g.lineTo(0,r*.5);g.lineTo(-r*.95,r);g.closePath();g.fillStyle='#1457b8';g.strokeStyle='#fff';g.lineWidth=r*.34;g.lineJoin='round';g.stroke();g.fill();g.restore()}
  function meta(x,y,r,col){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=col;g.strokeStyle='#fff';g.lineWidth=r*.4;g.fill();g.stroke()}
  function ruta(L,Y,P,w,col){if(!L||L.length<2)return;g.lineJoin=g.lineCap='round';for(const [c,a] of [['#fff',w+3],[col,w]])for(const mio of [0,1]){g.strokeStyle=c;g.lineWidth=a;g.globalAlpha=mio?1:.35;g.beginPath();for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],si=Math.abs(p[1]-Y)<2.2&&Math.abs(q[1]-Y)<2.2;if(!!mio!==si)continue;g.moveTo(...P(p[0],p[2]));g.lineTo(...P(q[0],q[2]))}g.stroke()}g.globalAlpha=1}
  function mide(){const r=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r);fondo=''}W=w;H=h;g.setTransform(r,0,0,r,0,0);g.textAlign='center';g.textBaseline='middle';return true}
  /* debajo de los botones de arriba; las tareas le dejan el lado derecho libre */
  function sitio(){let y=0;for(const e of barra.children)if(!e.hidden&&!/v3(tar|avi)/.test(e.className)&&e.offsetHeight)y=Math.max(y,e.offsetTop+e.offsetHeight);y+=barra.offsetTop+8;if(b._y!==y){b._y=y;b.style.top=y+'px'}}
  function chico(o,Y){const R=Math.min(W,H)/2,m=R/34,cx=W/2,cy=H*.6; /* 34 m a cada lado; la persona va un poco abajo para ver más hacia adelante */
    const K=Y+'|'+Math.round(o.x/25)+'|'+Math.round(o.z/25);if(fondo!==K){fondo=K;cen=[Math.round(o.x/25)*25,Math.round(o.z/25)*25];img.width=img.height=LADO*ESC;k.setTransform(ESC,0,0,ESC,(LADO/2-cen[0])*ESC,(LADO/2-cen[1])*ESC);planta(k,Y,[cen[0]-LADO/2,cen[0]+LADO/2,cen[1]-LADO/2,cen[1]+LADO/2],.16)}
    const a=o.mira-Math.PI,c=Math.cos(a),s=Math.sin(a),P=(x,z)=>{const dx=(x-o.x)*m,dz=(z-o.z)*m;return [cx+dx*c-dz*s,cy+dx*s+dz*c]};
    g.fillStyle=C.fondo;g.fillRect(0,0,W,H);g.save();g.translate(cx,cy);g.rotate(a);g.scale(m,m);g.drawImage(img,cen[0]-LADO/2-o.x,cen[1]-LADO/2-o.z,LADO,LADO);g.restore();
    ruta(o.linea,Y,P,3.4,o.color);const pu=[];const cabe=(x,y,w,h)=>{if(x-w/2<2||x+w/2>W-2||y-h/2<2||y+h/2>H-16||Math.hypot(x-cx,y-cy)<16||pu.some(p=>Math.abs(p[0]-x)<(p[2]+w)/2&&Math.abs(p[1]-y)<(p[3]+h)/2))return false;pu.push([x,y,w,h]);return true};
    for(const q of D.bano)if(Math.abs(q[2]-Y)<1.3){const [x,y]=P(q[0],q[1]);if(cabe(x,y,14,14)){g.font='11px system-ui,sans-serif';g.fillText('🚻',x,y)}}
    for(const r of D.rot){if(r[4]>2||Math.abs(r[3]-Y)>1.3)continue;const [x,y]=P(r[1],r[2]),t=r[6]||r[0];if(x<0||y<0||x>W||y>H)continue;g.font='700 10px system-ui,sans-serif';if(cabe(x,y,g.measureText(t).width+7,14))letra(t,x,y,10,'#fff',r[5])}
    if(o.meta){let [x,y]=P(o.meta[0],o.meta[2]);const q=11,fu=x<q||y<q||x>W-q||y>H-q-14;if(fu){const dx=x-cx,dy=y-cy,f=Math.min(...[dx>0?(W-q-cx)/dx:(q-cx)/dx,dy>0?(H-q-14-cy)/dy:(q-cy)/dy].filter(isFinite));x=cx+dx*f;y=cy+dy*f}meta(x,y,5,o.color)}
    yoSoy(cx,cy,0,7);g.fillStyle='rgba(13,22,36,.82)';g.fillRect(0,H-15,W,15);letra(o.piso,W/2,H-7,10,'#fff')}
  function grande(o,Y){const q=D.cuadro(o),den=(x,z)=>x>q[0]&&x<q[1]&&z>q[2]&&z<q[3],al=H>W!==q[3]-q[2]>q[1]-q[0],w=q[1]-q[0],h=q[3]-q[2],ar=34,m=al?Math.min((W-16)/h,(H-ar-50)/w):Math.min((W-16)/w,(H-ar-50)/h),cx=(q[0]+q[1])/2,cz=(q[2]+q[3])/2,ox=W/2,oy=ar+(H-ar-42)/2;
    /* de pie, el piso va acostado a lo largo de la pantalla */
    const P=al?(x,z)=>[ox-(z-cz)*m,oy+(x-cx)*m]:(x,z)=>[ox+(x-cx)*m,oy+(z-cz)*m],r=cv.width/W,K='G'+Y+q[0]+W+'x'+H;
    if(fondo!==K){fondo=K;img.width=cv.width;img.height=cv.height;k.fillStyle=C.fondo;k.fillRect(0,0,img.width,img.height);al?k.setTransform(0,m*r,-m*r,0,(ox+cz*m)*r,(oy-cx*m)*r):k.setTransform(m*r,0,0,m*r,(ox-cx*m)*r,(oy-cz*m)*r);planta(k,Y,[q[0]-60,q[1]+60,q[2]-60,q[3]+60],.55/m)}
    g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(img,0,0);g.restore();ruta(o.linea,Y,P,3.6,o.color);
    const [mx,my]=P(o.x,o.z),pu=[[mx,my,26,26]],A=Math.min(13,Math.max(10.5,W/70));
    const cabe=(x,y,w,h)=>{if(x-w/2<3||x+w/2>W-3||pu.some(p=>Math.abs(p[0]-x)<(p[2]+w)/2+1&&Math.abs(p[1]-y)<(p[3]+h)/2+1))return false;pu.push([x,y,w,h]);return true};
    for(const n of [0,2,3,4])for(const r of D.rot){if(r[4]!==n||Math.abs(r[3]-Y)>1.3||!den(r[1],r[2]))continue;const [x,y]=P(r[1],r[2]),h=n>2?A-1:A;g.font=`700 ${h}px system-ui,sans-serif`;const w=g.measureText(r[0]).width+h*.7;for(const d of n>2?[0,h*1.6,-h*1.6]:[0])if(cabe(x,y+d,w,h*1.5)){letra(r[0],x,y+d,h,n>2?C.tex:'#fff',n>2?'rgba(255,255,255,.86)':r[5]);break}}
    if(m>1.2)for(const q of D.bano)if(Math.abs(q[2]-Y)<1.3&&den(q[0],q[1])){const [x,y]=P(q[0],q[1]);if(cabe(x,y,16,16)){g.font='13px system-ui,sans-serif';g.fillText('🚻',x,y)}}
    if(o.meta)meta(...P(o.meta[0],o.meta[2]),6.5,o.color);yoSoy(mx,my,al?-o.mira-Math.PI/2:Math.PI-o.mira,8.5);
    g.fillStyle=C.fondo;g.fillRect(0,0,W,ar);letra(`Estás en: ${o.lugar} · ${o.piso}`,W/2,ar/2,Math.min(14,W/26),'#fff');letra('Toca para cerrar',W/2,H-20,13,'#cbd5e1')}
  b.onclick=()=>{gr=!gr;b.classList.toggle('g',gr);b.setAttribute('aria-expanded',gr);fondo='';fi=null;marco.focus({preventScroll:true})};
  return {
    /* o: x, y, z, mira (hacia dónde mira), linea, meta, color, piso y lugar en palabras */
    pinta(o){if(b.hidden){b.hidden=false}const n=performance.now();if(n-ult<(gr?160:60))return;const f=[o.x.toFixed(2),o.z.toFixed(2),o.y.toFixed(1),o.mira.toFixed(2),o.linea&&o.linea.length,o.meta&&o.meta[0],o.piso,cv.clientWidth,cv.clientHeight].join();if(!gr)sitio();if(f===fi)return;ult=n;if(!mide())return;fi=f;(gr?grande:chico)(o,nivel(o.y))},
    quita(){b.hidden=true;gr=false;b.classList.remove('g');fi=null},cierra(){if(!gr)return false;b.onclick();return true},get grande(){return gr},b}}
