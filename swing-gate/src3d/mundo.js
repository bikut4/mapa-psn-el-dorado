/* Aviones y equipos de plataforma del modelo general (52b-sim-mundo.js de «Simulación 3D», en
   mapa-psn-el-dorado-ocupacion), pasados a three.js. Las formas son las mismas: medidas reales por tipo de avión.
   Unidades en metros; miran hacia −Z y pisan Y = 0. El cuarto dato del color dice de qué material es cada punto. */
import * as T from 'three';
const lim=(x,a,b)=>Math.max(a,Math.min(b,x)),rad=Math.PI/180;
export const MA={mate:0,fus:1,ala:2,cola:3,motor:4,caucho:5,vidrio:6,muro:7,techo:8,luz:9,lamina:10,acero:11,aspa:17};
const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norma=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};
/* brillo, metal y luz propia de cada material */
const ACA={0:[.55,.05,0],1:[.3,.08,0],2:[.42,.2,0],3:[.32,.05,0],4:[.3,.08,0],5:[.92,0,0],6:[.1,.35,0],7:[.8,0,0],8:[.85,0,0],9:[.5,0,1.4],10:[.42,.3,0],11:[.32,.65,0],17:[.5,.1,0]};
function G(){const P=[],N=[],C=[],I=[];
  const g={P,N,C,I,get n(){return P.length/3;},
    v(p,n,c){P.push(p[0],p[1],p[2]);N.push(n[0],n[1],n[2]);C.push(c[0],c[1],c[2],c[3]||0);return P.length/3-1;},
    cara(a,b,c,d,k,h){let n=norma(cruz([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[c[0]-a[0],c[1]-a[1],c[2]-a[2]]));if(n[0]*h[0]+n[1]*h[1]+n[2]*h[2]<0)n=[-n[0],-n[1],-n[2]];
      const i=g.v(a,n,k);g.v(b,n,k);g.v(c,n,k);I.push(i,i+1,i+2);if(d){g.v(d,n,k);I.push(i,i+2,i+3);}},
    /* superficie curva: F(i,j) -> punto; la normal sale de los vecinos y `af(p)` dice hacia dónde es afuera */
    reja(F,nu,nv,k,af,cu,cv){const Q=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++)Q.push(F(i,j));
      const q=(i,j)=>Q[(cu?(i+nu)%nu:lim(i,0,nu))*(nv+1)+(cv?(j+nv)%nv:lim(j,0,nv))],b=g.n;
      for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const p=Q[i*(nv+1)+j],a=q(i-1,j),c=q(i+1,j),d=q(i,j-1),e=q(i,j+1);let n=cruz([c[0]-a[0],c[1]-a[1],c[2]-a[2]],[e[0]-d[0],e[1]-d[1],e[2]-d[2]]);const o=af(p,i,j);
        if(Math.hypot(...n)<1e-7)n=o;n=norma(n);if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0)n=[-n[0],-n[1],-n[2]];g.v(p,n,typeof k==='function'?k(i,j):k);}
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const o=b+i*(nv+1)+j;I.push(o,o+1,o+nv+2,o,o+nv+2,o+nv+1);}},
    caja(x0,x1,y0,y1,z0,z1,k,kt){const q=(x,y,z)=>[x,y,z];g.cara(q(x0,y0,z0),q(x1,y0,z0),q(x1,y1,z0),q(x0,y1,z0),k,[0,0,-1]);g.cara(q(x0,y0,z1),q(x1,y0,z1),q(x1,y1,z1),q(x0,y1,z1),k,[0,0,1]);
      g.cara(q(x0,y0,z0),q(x0,y0,z1),q(x0,y1,z1),q(x0,y1,z0),k,[-1,0,0]);g.cara(q(x1,y0,z0),q(x1,y0,z1),q(x1,y1,z1),q(x1,y1,z0),k,[1,0,0]);
      g.cara(q(x0,y1,z0),q(x1,y1,z0),q(x1,y1,z1),q(x0,y1,z1),kt||k,[0,1,0]);g.cara(q(x0,y0,z0),q(x1,y0,z0),q(x1,y0,z1),q(x0,y0,z1),k,[0,-1,0]);},
    /* rueda con eje en X */
    rueda(x,y,z,r,w,n=14){g.reja((i,j)=>{const a=i/n*2*Math.PI,q=[[.55,-.5],[.93,-.5],[1,-.32],[1,.32],[.93,.5],[.55,.5]][j];return[x+q[1]*w,y+Math.sin(a)*r*q[0],z+Math.cos(a)*r*q[0]];},n,5,[.05,.05,.055,MA.caucho],(p,i,j)=>[(j<2?-1:j>3?1:0),(p[1]-y),(p[2]-z)],1);
      for(const s of [-1,1]){const c=g.v([x+s*w*.3,y,z],[s,0,0],[.6,.62,.65,MA.acero]);for(let i=0;i<=n;i++){const a=i/n*2*Math.PI;g.v([x+s*w*.48,y+Math.sin(a)*r*.56,z+Math.cos(a)*r*.56],[s,0,0],[.5,.52,.55,MA.acero]);if(i)I.push(c,c+i,c+i+1);}}},
    /* tubo entre dos puntos */
    barra(a,b,r0,r1,k,n=8){const d=norma([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),u=norma(cruz(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),w=cruz(d,u);
      g.reja((i,j)=>{const t=i/n*2*Math.PI,c=j?b:a,r=j?r1:r0;return[0,1,2].map(e=>c[e]+(u[e]*Math.cos(t)+w[e]*Math.sin(t))*r);},n,1,k,p=>{const t=(p[0]-a[0])*d[0]+(p[1]-a[1])*d[1]+(p[2]-a[2])*d[2];return[0,1,2].map(e=>p[e]-a[e]-d[e]*t);},1);},
    cinta(L,w,k,y=0){const U=[0,1,0];for(let i=0;i<L.length;i++){const a=L[i],b=L[i+1];
        if(b){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!l)continue;const x=-(b[1]-a[1])/l*w/2,z=(b[0]-a[0])/l*w/2;g.cara([a[0]+x,y,a[1]+z],[b[0]+x,y,b[1]+z],[b[0]-x,y,b[1]-z],[a[0]-x,y,a[1]-z],k,U);}
        if(i&&b){const c=g.v([a[0],y,a[1]],U,k);for(let j=0;j<=8;j++){const p=j*Math.PI/4;g.v([a[0]+Math.cos(p)*w/2,y,a[1]+Math.sin(p)*w/2],U,k);if(j)I.push(c,c+j,c+j+1);}}}},
  };return g;}
/* medio ancho real del fuselaje; los demás salen de su longitud */
const ANCHO=[[/^(31|32)[0-9NQ]|^CS2/,1.98],[/^73|^7M|^75|^72/,1.88],[/^76/,2.52],[/^77/,3.1],[/^78/,2.88],[/^3[34]/,2.82],[/^35/,2.98],[/^74/,3.25],[/^388/,3.6],[/^M1F/,3.0],[/^M8|^100|^70M/,1.66],[/^E[79]0/,1.5],[/^CR/,1.35],[/^ER|^EM2/,1.14],[/^AT|^DH[47T]/,1.42]];
/* q = detalle (1 de cerca, 0 de lejos) */
function avion3d(d,k0,q){
  const m=G(),L=d.l,B=d.b,an=ANCHO.find(a=>a[0].test(k0)),r=d.w||(an?an[1]:Math.max(.75,L*.05)),alto=d.high,chico=L<18,yc=d.yc||(alto?r+(chico?.8:1.05):r*1.62+(chico?.25:.5)),N=q?32:14,BL=[.86,.87,.88,MA.fus],GR=[.56,.58,.61,MA.ala],MO=[.86,.87,.88,MA.motor],AC=[.55,.57,.60,MA.acero],OS=[.04,.045,.05,MA.mate];
  /* fuselaje: nariz redondeada con el parabrisas inclinado y cola que sube */
  const nz=Math.min(3.3*r,L*.2),co=Math.min(6.4*r,L*.36),Z=[];
  const fr=q?[0,.004,.018,.045,.085,.14,.21,.3,.4,.52,.66,.82,1]:[0,.02,.09,.22,.45,1],tr=q?[.12,.26,.4,.54,.68,.8,.9,.97,1]:[.3,.6,.85,1];
  for(const f of fr)Z.push([-L/2+f*nz,f,0]);for(const f of [.33,.66])Z.push([-L/2+nz+(L-nz-co)*f,1,0]);Z.push([L/2-co,1,0]);for(const f of tr)Z.push([L/2-co+f*co,1,f]);
  const sec=([z,f,t])=>{if(f<1){const w=Math.sqrt(1-(1-f)**2),c=-.24*r,s=Math.min(1,f*1.02),tp=c+(r-c)*(.62*Math.pow(w,1.05)+.38*s*s*(3-2*s)),bo=c-(r+c)*Math.pow(w,.92);return[z,r*Math.pow(w,1.06),tp,bo];}
    return[z,r*(1-.94*Math.pow(t,1.75)),r*(1-.10*t*t),-r+Math.pow(t,1.45)*r*1.78];};
  const S=Z.map(sec);
  m.reja((i,j)=>{const [z,w,tp,bo]=S[i],a=j/N*2*Math.PI-Math.PI/2,c=(tp+bo)/2,h=(tp-bo)/2;return[Math.cos(a)*w,yc+c+Math.sin(a)*h,z];},S.length-1,N,BL,(p,i,j)=>{const a=j/N*2*Math.PI-Math.PI/2;return[Math.cos(a),Math.sin(a),i<2?-3+i*2:0];},0,1);m.fus=[S.length,N+1];
  if(q){m.barra([0,yc+r*.78,L/2-.05],[0,yc+r*.80,L/2+.25],r*.10,r*.08,OS,8);
    /* carenado entre las alas */if(!alto)m.reja((i,j)=>{const f=i/8,a=Math.PI+j/10*Math.PI,s=Math.sin(f*Math.PI);return[Math.cos(a)*r*(.98+.12*Math.sqrt(s)),yc-r*.30+Math.sin(a)*r*(.70+.16*Math.sqrt(s))*Math.min(1,.55+s),-L*.17+f*L*.27];},8,10,GR,p=>[p[0],p[1]-yc,0]);}
  /* superficie con perfil de ala: E = [distancia, altura, borde de ataque, cuerda, grueso] */
  const NP=q?18:8;
  const perfil=(E,k,vert,s)=>{m.reja((i,j)=>{const [x,y,z,c,g]=E[i],a=j/NP*2*Math.PI,t=.5*(1+Math.cos(a)),e=5*g*c*(.2969*Math.sqrt(t)-.126*t-.3516*t*t+.2843*t*t*t-.1036*t**4)*(Math.sin(a)>=0?1:-1)+(vert?0:c*.02*4*t*(1-t));return vert?[e,x,z+t*c]:[s*x-(y.n||0)*e*s,(y.y??y)+e*(1-(y.n||0)*.6),z+t*c];},E.length-1,NP,k,(p,i,j)=>{const a=j/NP*2*Math.PI,f=Math.sin(a)>=0?1:-1,t=Math.cos(a);return vert?[f,0,t*.1]:[0,f,t*.1];},0,1);
    const u=E[E.length-1];if(u[3]>.3&&!vert){const b=m.n;/* punta cerrada */}};
  const sw=Math.tan((d.sw||27)*rad),b2=B/2,z0=alto?-L*.075:-L*.215,yw=alto?yc+r*.86:yc-r*.60,dih=alto?.02:.095,c0=alto?B*.092:B*.185,c1=alto?B*.09:B*.108,c2=alto?B*.052:B*.040,k1=alto?.45:.37;
  const zl=f=>alto?z0+(f>k1?(f-k1)*b2*.06:0):z0+f*b2*sw,cu=f=>f<k1?c0+(c1-c0)*f/k1:c1+(c2-c1)*(f-k1)/(1-k1),ya=f=>yw+f*b2*dih+(alto?0:f*f*b2*.03);
  const FS=q?[0,.12,k1,.55,.75,.9,.965]:[0,k1,.965],al=FS.map(f=>[f*b2,ya(f),zl(f),cu(f),alto?.15:.135-.035*f]),W=!alto&&!d.nose&&L>17&&!/^(73[2-9F]|72|M8|100|70M|ER|CR19)/.test(k0);
  /* punta de ala doblada hacia arriba */
  const hw=W?Math.min(2.6,B*.062):0,y1=ya(.965),zw=zl(.965),cw=cu(.965);
  if(W)al.push([b2*.985,{y:y1+hw*.12,n:.4},zw+hw*.25,cw*.86,.09],[b2*.996,{y:y1+hw*.45,n:.95},zw+hw*.55,cw*.62,.08],[b2,{y:y1+hw,n:1},zw+hw*.98,cw*.34,.07]);else al.push([b2*.99,ya(.99),zl(.99)+cw*.12,cw*.7,.08],[b2,ya(1),zl(1)+cw*.3,cw*.3,.05]);
  for(const s of [1,-1])perfil(al,(i)=>W&&i>=al.length-2?[1,1,1,MA.cola]:GR,0,s);
  /* carenados de los flaps */
  if(q&&!alto&&!d.nose&&L>25)for(const s of [1,-1])for(const f of [.2,.44,.62]){const x=s*f*b2,y=ya(f)-cu(f)*.045,z=zl(f)+cu(f)*.62,l=cu(f)*.62;m.reja((i,j)=>{const t=i/6,a=j/8*2*Math.PI,w=Math.sin(t*Math.PI)**.6*B*.0062;return[x+Math.cos(a)*w,y-w*.6+Math.sin(a)*w*1.5,z+t*l];},6,8,GR,p=>[p[0]-x,p[1]-y,0],0,1);}
  /* cola vertical */
  const te=d.rear||alto,hf=alto?B*.145:L>60?L*.142:L*.158,yf=yc+r*.72,cf=alto?B*.15:L*.158,zf=alto?L*.30:L*.485-cf*1.28,sf=te?.62:.80,TI=[1,1,1,MA.cola];
  perfil([[yf-r*.3,0,zf-cf*.12,cf*1.15,.10],[yf+hf*.12,0,zf+hf*.12*sf,cf*.98,.10],[yf+hf*.55,0,zf+hf*.55*sf,cf*.70,.095],[yf+hf*.96,0,zf+hf*.96*sf,cf*.42,.09],[yf+hf,0,zf+hf*sf+cf*.05,cf*.30,.03]],TI,1);
  /* aleta delante de la cola */if(q)m.cara([.06,yc+r*.93,zf-cf*.75],[.06,yc+r*.9,zf+cf*.1],[.03,yf+hf*.14,zf+hf*.14*sf+cf*.02],null,TI,[1,0,0]);
  const eb=alto?B*.15:te?B*.17:B*.178,ec=alto?B*.062:L*.098,ez=te?zf+hf*sf-ec*.05:L*.5-ec*1.75,ey=te?yf+hf*.97:yc+r*.42;
  for(const s of [1,-1])perfil([[0,ey,ez,ec,.10],[eb*.5,ey+eb*.045,ez+eb*.5*(te?.35:.62),ec*.72,.10],[eb*.96,ey+eb*.09,ez+eb*.96*(te?.35:.62),ec*.42,.09],[eb,ey+eb*.095,ez+eb*(te?.35:.62)+ec*.08,ec*.28,.04]],te?GR:[.80,.81,.82,MA.ala],0,s);
  /* motores */
  const vuelta=(x,y,z,Q,k,n=q?24:10)=>m.reja((i,j)=>{const a=j/n*2*Math.PI;return[x+Math.cos(a)*Q[i][1],y+Math.sin(a)*Q[i][1],z+Q[i][0]];},Q.length-1,n,k,(p,i)=>{const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],dz=b[0]-a[0],dr=b[1]-a[1],l=Math.hypot(p[0]-x,p[1]-y)||1,g=dz<0?-1:1;return[(p[0]-x)/l*Math.abs(dz)*g,(p[1]-y)/l*Math.abs(dz)*g,-dr*g];},0,1);
  const mot=(x,y,z,R,l)=>{/* capota, labio metálico, ventilador y tobera */
    vuelta(x,y,z,[[l*.30,R*.80],[l*.06,R*.80],[0,R*.86]],[.32,.33,.35,MA.mate]);vuelta(x,y,z,[[0,R*.86],[-l*.012,R*.91],[l*.015,R*.965]],[.80,.81,.83,MA.acero]);
    vuelta(x,y,z,[[l*.015,R*.965],[l*.16,R],[l*.40,R*.99],[l*.66,R*.86],[l*.74,R*.80]],MO);vuelta(x,y,z,[[l*.66,R*.62],[l*.80,R*.52],[l*.92,R*.42]],AC);vuelta(x,y,z,[[l*.86,R*.30],[l*1.02,R*.04]],[.3,.29,.28,MA.acero]);
    const f=m.v([x,y,z+l*.22],[0,0,-1],OS),n=q?24:10;for(let j=0;j<=n;j++){const a=j/n*2*Math.PI;m.v([x+Math.cos(a)*R*.80,y+Math.sin(a)*R*.80,z+l*.22],[0,0,-1],OS);if(j)m.I.push(f,f+j,f+j+1);}
    if(q){for(let j=0;j<20;j++){const a=j/20*2*Math.PI,b=a+.2;m.cara([x+Math.cos(a)*R*.24,y+Math.sin(a)*R*.24,z+l*.17],[x+Math.cos(a)*R*.79,y+Math.sin(a)*R*.79,z+l*.17],[x+Math.cos(b)*R*.79,y+Math.sin(b)*R*.79,z+l*.21],[x+Math.cos(b)*R*.24,y+Math.sin(b)*R*.24,z+l*.21],[.26,.27,.29,MA.acero],[-Math.sin(a)*.5,Math.cos(a)*.5,-1]);}vuelta(x,y,z,[[l*.07,.02],[l*.12,R*.15],[l*.18,R*.25]],[.10,.10,.11,MA.mate],12);}
    vuelta(x,y,z,[[l*.72,R*.80],[l*.72,R*.55]],OS);};
  const aspas=(x,y,z,R)=>{for(let j=0;j<6;j++){const a=j*Math.PI/3,c=Math.cos(a),s=Math.sin(a),w=R*.075;m.cara([x+c*R*.12-s*w,y+s*R*.12+c*w,z-.06],[x+c*R*.12+s*w,y+s*R*.12-c*w,z+.06],[x+c*R+s*w,y+s*R-c*w,z+.03],[x+c*R-s*w,y+s*R+c*w,z-.03],[.10,.10,.11,MA.aspa],[0,0,-1]);}vuelta(x,y,z,[[-R*.22,.01],[-R*.10,R*.10],[R*.06,R*.13]],[.7,.71,.73,MA.acero],10);};
  if(d.rear){const R=Math.max(.45,L*.021),l=L*.125,y=yc+r*.42,x=r+R*1.22,z=L*.5-co*.86;for(const s of [1,-1]){mot(s*x,y,z,R,l);m.caja(Math.min(s*r*.6,s*(x-R*.8)),Math.max(s*r*.6,s*(x-R*.8)),y-.1,y+.1,z+l*.25,z+l*.75,GR);}}
  else if(!d.nose)for(const f of d.epos||[.33])for(const s of [1,-1]){const x=s*f*b2;
    if(d.prop){const R=Math.max(.42,B*.021),y=alto?ya(f)-R*.55:ya(f)+.05,z=zl(f)-B*.085,Rp=B*.072;vuelta(x,y,z,[[0,R*.5],[.25,R*.82],[B*.05,R],[B*.13,R*.95],[B*.185,R*.35]],MO,14);aspas(x,y,z,Rp);}
    else{const R=B*.0325*(d.epos&&d.epos.length>1?.80:1),l=R*3.9,y=Math.max(R+.5,ya(f)-R*1.28),z=zl(f)-l*.56;mot(x,y,z,R,l);
      /* pilón */const w=.14,ys=ya(f)+cu(f)*.02;for(const g of [w,-w])m.cara([x+g,y+R*.92,z+l*.16],[x+g,y+R*.7,z+l*.72],[x+g,ys-cu(f)*.05,zl(f)+cu(f)*.55],[x+g,ys,zl(f)+cu(f)*.03],GR,[g,0,0]);m.cara([x+w,y+R*.92,z+l*.16],[x-w,y+R*.92,z+l*.16],[x-w,ys,zl(f)+cu(f)*.03],[x+w,ys,zl(f)+cu(f)*.03],GR,[0,1,-.3]);}}
  if(d.nose)aspas(0,yc,-L/2-.1,B*.085);
  if(d.rear3)mot(0,yf+hf*.30,L*.27,L*.026,L*.15);
  const ala_=m.I.length;
  /* tren de aterrizaje: no se dibuja en vuelo alto */
  const gr=B>45,rw=chico?.28:gr?.62:.52,zn=-L/2+Math.min(5.2,L*.135),zm=-L*.005,xm=alto?r*1.35:Math.max(r*1.25,B*.105);
  m.barra([0,yc-r*.6,zn+.1],[0,rw*.8,zn],.13,.09,AC,8);for(const s of [1,-1])m.rueda(s*rw*.55,rw*.72,zn,rw*.72,rw*.42,q?14:8);
    for(const s of [1,-1]){const x=s*xm;m.barra([s*(alto?r*.8:xm*.98),alto?yc-r*.5:ya(xm/b2)-.1,zm-.1],[x,rw,zm],.17,.13,AC,8);if(q)m.barra([s*r*.5,alto?yc-r*.7:yw,zm],[x,rw*1.9,zm],.08,.08,AC,6);
    const ej=gr?(L>70&&/^77|^74|^388/.test(k0)?[-1.45,0,1.45]:[-.75,.75]):[0];if(gr)m.barra([x,rw,zm+ej[0]],[x,rw,zm+ej[ej.length-1]],.13,.13,AC,6);for(const e of ej)for(const g of [1,-1])m.rueda(x+g*rw*.75,rw,zm+e,rw,rw*.72,q?16:8);}
  /* puerta delantera izquierda: ahí llega el puente */
  return{g:m,n0:ala_,ojo:[yc+r*.40,L/2-r*1.15],yc,r,L,B,pta:[-r*.98,yc-r*.42,-L/2+(chico?r*2.6:Math.min(r*2.5,6.6))],ala:[zl(.33),ya(.33)],nz:nz/r,co:co};}

const EQ={};
{const Y=[.86,.60,.05,MA.mate],B=[.86,.87,.88,MA.mate],N=[.06,.065,.07,MA.mate],V=[.10,.16,.20,MA.vidrio],G1=[.42,.44,.47,MA.mate],A=[.10,.28,.55,MA.mate],PL=[.66,.68,.70,MA.lamina],R=[.65,.10,.08,MA.mate];
  const nuevo=(n,f)=>{const m=G();f(m);EQ[n]=m;},rs=(m,x,z,r=.45,w=.3)=>{for(const s of [x,-x])for(const e of z)m.rueda(s,r,e,r,w,10);};
  const cab=(m,w,y0,y1,z0,z1,k)=>{m.caja(-w,w,y0,y0+(y1-y0)*.45,z0,z1,k);m.caja(-w*.96,w*.96,y0+(y1-y0)*.45,y1-.08,z0+.12,z1-.05,V);m.caja(-w,w,y1-.08,y1,z0+.05,z1,k);};
  nuevo('tractor',m=>{m.caja(-1.35,1.35,.35,1.15,-2.9,2.9,Y);m.caja(-1.2,1.2,1.15,1.35,-2.7,.6,G1);cab(m,1,1.15,2.15,.8,2.3,Y);rs(m,1.2,[-1.9,1.9],.55,.4);m.caja(-.9,.9,.7,.9,2.9,2.98,N);m.caja(-.12,.12,2.15,2.35,1.4,1.6,[1,.5,0,MA.luz]);});
  nuevo('barra',m=>{m.barra([0,.55,-2.1],[0,.5,2.1],.09,.09,R,6);m.caja(-.35,.35,.4,.65,-2.3,-2.05,Y);rs(m,.3,[.4],.18,.12);});
  nuevo('banda',m=>{m.caja(-1,1,.4,1.1,-3.2,2.6,B);cab(m,.5,1.1,1.9,1.4,2.5,B);rs(m,.9,[-2.1,1.7],.42,.3);m.cara([-.5,3.1,-4.6],[.5,3.1,-4.6],[.5,1,3.6],[-.5,1,3.6],N,[0,1,.3]);for(const s of [.52,-.52])m.barra([s,3.2,-4.6],[s,1.1,3.6],.08,.08,Y,6);});
  nuevo('carros',m=>{m.caja(-.75,.75,.35,1,-6.6,-4.4,Y);cab(m,.65,1,1.8,-5.3,-4.4,Y);rs(m,.65,[-6,-4.9],.36,.25);for(let i=0;i<3;i++){const z=-3.6+i*3.3;m.caja(-.8,.8,.45,.6,z,z+2.7,G1);m.caja(-.78,.78,.6,1.85,z+.1,z+2.6,[.50,.53,.57,MA.lamina]);m.caja(-.82,.82,1.85,1.95,z,z+2.7,A);rs(m,.68,[z+.4,z+2.2],.25,.16);m.barra([0,.45,z-.7],[0,.45,z],.05,.05,N,5);}});
  nuevo('mula',m=>{m.caja(-.75,.75,.35,1,-1.35,1.15,Y);cab(m,.65,1,1.85,-.2,1.1,Y);rs(m,.65,[-.85,.65],.36,.25);});
  nuevo('carreta',m=>{m.caja(-.8,.8,.45,.6,-1.35,1.35,G1);m.caja(-.78,.78,.6,1.85,-1.25,1.25,[.50,.53,.57,MA.lamina]);m.caja(-.82,.82,1.85,1.95,-1.35,1.35,A);rs(m,.68,[-.95,.95],.25,.16);m.barra([0,.45,-2],[0,.45,-1.35],.05,.05,N,5);});
  nuevo('dolly',m=>{m.caja(-1.3,1.3,.35,.55,-1.7,1.7,G1);m.caja(-1.2,1.2,.55,2.55,-1.55,1.5,[.70,.72,.75,MA.lamina]);rs(m,1.1,[-1.2,1.2],.26,.18);m.barra([0,.45,-2.4],[0,.45,-1.7],.05,.05,N,5);});
  nuevo('gasolina',m=>{cab(m,1.2,.75,2.75,-4.6,-2.7,B);m.reja((i,j)=>{const a=j/14*2*Math.PI;return[Math.cos(a)*1.22,2+Math.sin(a)*.95,-2.4+i*6.6];},1,14,B,p=>[p[0],p[1]-2,0],0,1);for(const z of [-2.4,4.2]){m.caja(-1.05,1.05,1.3,2.7,z-.03,z+.03,B);}m.caja(-1.23,1.23,1.75,2.0,-1.5,3.4,R);m.caja(-1.1,1.1,.7,1.05,-4.4,4.2,N);rs(m,1.05,[-3.8,1.6,2.9],.5,.35);});
  nuevo('comida',m=>{cab(m,1.15,.7,2.5,-4.2,-2.5,B);m.caja(-1.1,1.1,.65,.9,-4,3.2,N);rs(m,1,[-3.3,1.9],.48,.32);for(const s of [.8,-.8]){m.barra([s,1,-1.4],[s,2.9,2.4],.09,.09,G1,5);m.barra([s,1,2.4],[s,2.9,-1.4],.09,.09,G1,5);}m.caja(-1.2,1.2,2.9,5.0,-2.2,3.1,[.80,.82,.84,MA.lamina]);m.caja(-1.1,1.1,2.8,2.95,-3.6,-2.2,G1);});
  nuevo('planta',m=>{m.caja(-.8,.8,.5,1.7,-1.5,1.4,Y);m.caja(-.81,.81,.8,1.4,-1.2,.2,G1);rs(m,.7,[-1,.9],.32,.2);m.barra([0,.5,-1.5],[0,.4,-2.6],.05,.05,N,5);});
  nuevo('escalera',m=>{m.caja(-1,1,.45,1,-2.6,3.6,B);cab(m,.95,1,2,2.5,3.6,B);rs(m,.9,[-1.6,2.8],.42,.3);for(let i=0;i<14;i++)m.caja(-.75,.75,1+i*.18,1.12+i*.18,2.2-i*.32,2.55-i*.32,G1);for(const s of [.8,-.8]){m.cara([s,1.05,2.5],[s,2,2.5],[s,4.55,-2.2],[s,3.6,-2.2],PL,[s,0,0]);}m.caja(-.85,.85,3.4,3.55,-3.6,-2.1,G1);for(const s of [.85,-.85])m.caja(s-.03,s+.03,3.55,4.6,-3.6,-2.1,PL);});
  nuevo('bus',m=>{m.caja(-1.45,1.45,.35,1.15,-6.8,6.8,A);m.caja(-1.43,1.43,1.15,2.55,-6.78,6.78,V);m.caja(-1.45,1.45,2.55,3.05,-6.8,6.8,B);for(let z=-6.8;z<6.9;z+=2.26)for(const s of [1.44,-1.44])m.caja(s-.03,s+.03,1.15,2.55,z-.09,z+.09,B);rs(m,1.25,[-4.2,4.1],.5,.35);});
  nuevo('cargador',m=>{m.caja(-1.7,1.7,.4,.95,-4.4,4.6,Y);m.caja(-1.75,1.75,3.0,3.25,-4.7,-2.4,G1);m.caja(-1.7,1.7,2.95,3.15,-1.9,4.4,G1);for(const s of [1.45,-1.45]){m.barra([s,.95,-1.6],[s,2.95,3.6],.12,.12,Y,5);m.barra([s,.95,3.6],[s,2.95,-1.6],.12,.12,Y,5);m.barra([s,.95,-3.5],[s,3,-3.5],.14,.14,Y,5);}cab(m,.5,3.25,4.7,-4.4,-3.4,B);rs(m,1.5,[-3.2,3.2],.5,.4);m.caja(-1.35,1.35,3.15,5.1,-1.2,1.9,[.72,.74,.76,MA.lamina]);});
  nuevo('contenedor',m=>{for(let i=0;i<2;i++){const z=-3.6+i*3.8;m.caja(-1.3,1.3,.35,.55,z,z+3.4,G1);m.caja(-1.2,1.2,.55,2.55,z+.15,z+3.2,[.70,.72,.75,MA.lamina]);rs(m,1.1,[z+.5,z+2.9],.26,.18);}});
  nuevo('persona',m=>{for(const s of [.1,-.1])m.caja(s-.075,s+.075,0,.82,-.08,.08,[.06,.08,.14,MA.mate]);m.caja(-.22,.22,.8,1.42,-.13,.13,[.75,.95,.10,MA.mate]);m.caja(-.225,.225,1.02,1.1,-.135,.135,[.9,.9,.9,MA.mate]);for(const s of [.27,-.27])m.caja(s-.05,s+.05,.8,1.4,-.07,.07,[.95,.42,.04,MA.mate]);m.reja((i,j)=>{const a=i/8*2*Math.PI,b=(j/4-.5)*Math.PI;return[Math.cos(a)*Math.cos(b)*.12,1.58+Math.sin(b)*.14,Math.sin(a)*Math.cos(b)*.12];},8,4,[.92,.92,.90,MA.mate],p=>[p[0],p[1]-1.58,p[2]],1);});
  nuevo('cono',m=>{m.caja(-.18,.18,0,.04,-.18,.18,N);m.barra([0,.04,0],[0,.7,0],.13,.03,[.95,.25,.03,MA.mate],8);m.barra([0,.36,0],[0,.5,0],.092,.065,[.92,.92,.92,MA.mate],8);});
  /* puente de abordaje: túnel de 1 m de largo que se estira, cabina y columnas */
  nuevo('tunel',m=>{const k=[.74,.76,.78,MA.lamina];m.caja(-1.5,1.5,-.25,.05,-1,0,G1);for(const s of [1.5,-1.5]){m.cara([s,.05,-1],[s,.05,0],[s,.95,0],[s,.95,-1],k,[s,0,0]);m.cara([s*.97,.95,-1],[s*.97,.95,0],[s*.97,2.15,0],[s*.97,2.15,-1],V,[s,0,0]);m.cara([s,2.15,-1],[s,2.15,0],[s,2.7,0],[s,2.7,-1],k,[s,0,0]);}m.cara([-1.55,2.7,-1],[1.55,2.7,-1],[1.55,2.7,0],[-1.55,2.7,0],[.80,.82,.84,MA.lamina],[0,1,0]);m.cara([-1.5,-.25,-1],[1.5,-.25,-1],[1.5,-.25,0],[-1.5,-.25,0],G1,[0,-1,0]);});
  nuevo('cabina',m=>{const k=[.78,.80,.82,MA.lamina];m.reja((i,j)=>{const a=i/12*2*Math.PI;return[Math.cos(a)*1.95,j?2.85:-.25,Math.sin(a)*1.95];},12,1,k,p=>[p[0],0,p[2]],1);const c=m.v([0,3.05,0],[0,1,0],k);for(let i=0;i<=12;i++){const a=i/12*2*Math.PI;m.v([Math.cos(a)*1.95,2.85,Math.sin(a)*1.95],[0,1,0],k);if(i)m.I.push(c,c+i,c+i+1);}
    /* fuelle negro contra el avión */m.caja(-1.55,1.55,-.2,2.65,-2.6,-1.4,N);m.caja(-1.35,1.35,0,2.5,-2.66,-2.55,[.85,.70,.45,MA.luz]);});
  nuevo('pata',m=>{/* columna de 1 m que se estira hasta la altura del puente */m.caja(-1.2,-.95,0,1,-.15,.15,G1);m.caja(.95,1.2,0,1,-.15,.15,G1);});
  nuevo('bogie',m=>{m.caja(-1.3,1.3,.45,.75,-.3,.3,Y);for(const s of [.95,-.95])m.rueda(s,.45,0,.45,.35,12);});
  nuevo('rotonda',m=>{m.reja((i,j)=>{const a=i/14*2*Math.PI;return[Math.cos(a)*2.3,j?7.9:4.0,Math.sin(a)*2.3];},14,1,[.80,.82,.84,MA.lamina],p=>[p[0],0,p[2]],1);const c=m.v([0,8.2,0],[0,1,0],PL);for(let i=0;i<=14;i++){const a=i/14*2*Math.PI;m.v([Math.cos(a)*2.3,7.9,Math.sin(a)*2.3],[0,1,0],PL);if(i)m.I.push(c,c+i,c+i+1);}m.barra([0,0,0],[0,4.1,0],.75,.75,[.6,.61,.62,MA.muro],10);});}

/* un solo material para todo: el color y el acabado van en cada punto */
export function matMundo(o={}){const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,...o});m.onBeforeCompile=s=>{s.vertexShader='attribute vec3 aca;varying vec3 vAca;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvAca=aca;');
    s.fragmentShader='varying vec3 vAca;\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vAca.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vAca.y;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=diffuseColor.rgb*vAca.z;')};m.customProgramCacheKey=()=>'mundo';return m}
/* arma la geometría con los triángulos cuyo material cumple `si`; `mueve` cambia cada punto de lugar */
export function geoDe(m,si=()=>true,mueve,uv){const P=[],N=[],C=[],A=[],U=[],I=[],M=new Map(),mp=mueve||((x,y,z)=>[x,y,z]);
  const v=i=>{let k=M.get(i);if(k!==undefined)return k;k=P.length/3;M.set(i,k);P.push(...mp(m.P[i*3],m.P[i*3+1],m.P[i*3+2]));N.push(...mp(m.N[i*3],m.N[i*3+1],m.N[i*3+2],1));C.push(m.C[i*4],m.C[i*4+1],m.C[i*4+2]);A.push(...(ACA[m.C[i*4+3]]||ACA[0]));if(uv)U.push(...uv(i));return k};
  for(let i=0;i<m.I.length;i+=3){let a=m.I[i],b=m.I[i+1],c=m.I[i+2];if(!si(m.C[a*4+3],a))continue;a=v(a);b=v(b);c=v(c);
    const e=[P[b*3]-P[a*3],P[b*3+1]-P[a*3+1],P[b*3+2]-P[a*3+2]],f=[P[c*3]-P[a*3],P[c*3+1]-P[a*3+1],P[c*3+2]-P[a*3+2]],n=cruz(e,f),s=n[0]*(N[a*3]+N[b*3]+N[c*3])+n[1]*(N[a*3+1]+N[b*3+1]+N[c*3+1])+n[2]*(N[a*3+2]+N[b*3+2]+N[c*3+2]);if(s<0)I.push(a,c,b);else I.push(a,b,c)}
  const g=new T.BufferGeometry(),F=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));F('position',P,3);F('normal',N,3);F('color',C,3);F('aca',A,3);if(uv)F('uv',U,2);g.setIndex(I);return g}
export {G,avion3d,EQ};

/* equipos repetidos: una malla por clase, con todos los que haya en la plataforma */
export class Equipos{constructor(S,mat,max=16){this.m={};for(const k in EQ){const x=new T.InstancedMesh(geoDe(EQ[k]),mat,k==='cono'?90:max);x.frustumCulled=false;x.count=0;x.castShadow=k!=='cono';x.instanceMatrix.setUsage(T.DynamicDrawUsage);S.add(x);this.m[k]=x}}
  empieza(){for(const k in this.m)this.m[k].count=0}
  /* (dx, dz) es hacia dónde mira */
  pon(k,x,z,dx,dz,y=0){const M=this.m[k],i=M.count;if(i>=M.instanceMatrix.count)return;const l=Math.hypot(dx,dz)||1,s=-dx/l,c=-dz/l,A=M.instanceMatrix.array,j=i*16;A[j]=c;A[j+1]=0;A[j+2]=-s;A[j+3]=0;A[j+4]=0;A[j+5]=1;A[j+6]=0;A[j+7]=0;A[j+8]=s;A[j+9]=0;A[j+10]=c;A[j+11]=0;A[j+12]=x;A[j+13]=y;A[j+14]=z;A[j+15]=1;M.count=i+1}
  termina(){for(const k in this.m){const M=this.m[k];M.visible=M.count>0;M.instanceMatrix.needsUpdate=true}}}
