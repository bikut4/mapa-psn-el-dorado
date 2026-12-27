/* «Caminar»: la persona que maneja el usuario. Controles (dedo, teclado y ratón), cámara y puertas a la mano.
   Por dónde se puede pisar lo dice caminar.js. Las puertas que el usuario cambie como inspector son de práctica: viven en
   `mias`, no tocan el plan del día y se olvidan al salir. */
import {Caminar,INICIOS,TODAS} from './caminar.js';
import {Y47,EMER8,LIBRES} from './geo.js';
import {EQUIPO} from './revision.js';
const ROL={nal:['🧳','Pasajero nacional'],int:['🌎','Pasajero internacional'],ins:['🦺','Inspector']};
const VA=1.9,CORRE=4.6;

/* c: marco, E, G, cam, api, estado de la página 3D (hora, vuelos) y qué hacer al entrar y salir */
export function creaAndar(c){const {marco,E,G,cam,api}=c,M=new Caminar(E),caja=document.createElement('div');let on=false,rol='nal',ini=0,ojos=false,corre=false,mias={},puerta=null,hudT=0,avT=0,yo=null;
  caja.innerHTML=`<div class="v3que" hidden role="dialog" aria-label="Caminar por la terminal"><b>¿Quién quieres ser?</b><div class="v3rol">${Object.entries(ROL).map(([k,[i,n]])=>`<button type="button" data-rol="${k}"><i>${i}</i>${n}</button>`).join('')}</div>
     <label>Empezar en<select>${INICIOS.map((l,i)=>`<option value="${i}">${l[0]}</option>`).join('')}</select></label>
     <p></p><div class="v3dos"><button type="button" class="v3b" data-a="no">Cancelar</button><button type="button" class="v3b v3si" data-a="si">Empezar a caminar</button></div></div>
   <div class="v3yo" hidden><span aria-live="polite"></span><button type="button" class="v3b" data-a="ojos"></button><button type="button" class="v3b" data-a="cambia">Cambiar</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3avi" hidden role="status"></div>
   <div class="v3joy" hidden aria-label="Palanca para caminar"><i></i></div>
   <div class="v3man" hidden><button type="button" class="v3b v3pu" data-a="puerta" hidden></button><button type="button" class="v3b" data-a="corre" aria-pressed="false">🏃 Correr</button></div>`;
  const $=q=>caja.querySelector(q),que=$('.v3que'),barra=$('.v3yo'),avi=$('.v3avi'),joy=$('.v3joy'),man=$('.v3man'),bPu=$('.v3pu');while(caja.firstChild)c.antes.before(caja.firstChild);
  const tactil=matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0;
  const pinta=()=>{for(const b of que.querySelectorAll('[data-rol]')){const s=b.dataset.rol===rol;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)}que.querySelector('p').textContent=(rol==='ins'?'Puedes abrir y cerrar las puertas que tengas cerca. Es una práctica: no cambia el plan del día y se olvida al salir. ':'Solo pasas por las puertas que estén abiertas a esa hora. ')+(tactil?'Camina con la palanca y desliza el dedo para mirar.':'Camina con W, A, S y D o las flechas, mira arrastrando con el ratón, corre con Mayús y usa la E para las puertas.')};
  const pideRol=()=>{pinta();que.hidden=false};
  que.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rol){rol=b.dataset.rol;pinta()}else{que.hidden=true;if(b.dataset.a==='si'){ini=+que.querySelector('select').value;entra()}}};
  const nomP=id=>id==='PA'||id==='PB'?(api.puntaSala(c.t()).tipo==='nal'?'C7':'B7')+id[1]:id;
  const dice=(x,mal)=>{avi.textContent=x;avi.hidden=!x;avi.classList.toggle('mal',!!mal);avT=performance.now()};

  function entra(){const antes=on;c.entra(antes);on=true;const [n,x,y,z,g]=INICIOS[ini];
    /* el punto libre más cercano: puede haber una silla o un mostrador */
    let p=null;for(let r=0;r<4&&!p;r+=.3)for(let a=0;a<6.28&&!p;a+=r?.5:7){const X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r,h=M.suelo(X,Z,y);if(h!==null&&!M.choca(X,Z,h))p=[X,h,Z]}
    p=p||[x,y,z];M.suelo(p[0],p[2],p[1]);yo={x:p[0],y:p[1],z:p[2],n:M.n,cy:p[1],g,mira:g,inc:-.1,s:0,m:false,d:3.1,huella:[]};mias={};puerta=null;corre=false;
    marco.classList.add('pie');barra.hidden=man.hidden=false;joy.hidden=!tactil;mPal.x=mPal.y=0;boton();dice('');hud(true);c.ensucia();marco.focus({preventScroll:true})}
  function sale(){que.hidden=true;if(!on)return false;on=false;marco.classList.remove('pie');barra.hidden=man.hidden=joy.hidden=avi.hidden=true;for(const id in mias)if(EMER8[id])E.puertas[id].quiere=0;mias={};tec.clear();yo=null;c.sale();return true}
  const boton=()=>{barra.querySelector('[data-a=ojos]').textContent=ojos?'🧍 Desde atrás':'👁 Mis ojos';const b=man.querySelector('[data-a=corre]');b.classList.toggle('on',corre);b.setAttribute('aria-pressed',corre)};
  function mueveP(){if(!puerta||rol!=='ins')return;const id=puerta,dn=(api.st().danos||{})[id];if(dn){dice(`${nomP(id)} está dañada: no se puede mover.`,1);return}const ab=!E.puertas[id].quiere;mias[id]=ab;E.puertas[id].quiere=ab?1:0;c.puertas();dice(LIBRES[id]||EMER8[id]?`${ab?'Abriste':'Cerraste'} ${nomP(id)}.`:`${ab?'Abriste':'Cerraste'} ${nomP(id)}. ${c.plan(id)===ab?'Así la pide el plan a esta hora.':`A esta hora el plan la pide ${ab?'cerrada':'abierta'}.`}`,!(LIBRES[id]||EMER8[id])&&c.plan(id)!==ab);hud(true);c.ensucia()}
  const accion=a=>{if(a==='sale')c.fuera();if(a==='cambia')pideRol();if(a==='ojos'){ojos=!ojos;boton()}if(a==='corre'){corre=!corre;boton()}if(a==='puerta')mueveP();c.ensucia()};
  barra.onclick=man.onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a)accion(a)};

  /* ---- palanca, mirar y teclado ---- */
  const mPal={x:0,y:0,id:null},perilla=joy.firstChild;
  const pal=e=>{const r=joy.getBoundingClientRect(),R=r.width*.36;let x=(e.clientX-r.left-r.width/2)/R,y=(e.clientY-r.top-r.height/2)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}mPal.x=x;mPal.y=y;perilla.style.transform=`translate(${x*R}px,${y*R}px)`};
  const suelta=e=>{if(e.pointerId!==mPal.id)return;mPal.x=mPal.y=0;mPal.id=null;perilla.style.transform=''};
  joy.addEventListener('pointerdown',e=>{e.preventDefault();mPal.id=e.pointerId;joy.setPointerCapture(e.pointerId);pal(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===mPal.id)pal(e)});joy.addEventListener('pointerup',suelta);joy.addEventListener('pointercancel',suelta);joy.addEventListener('contextmenu',e=>e.preventDefault());
  let mir=null;const cv=c.cv;
  cv.addEventListener('pointerdown',e=>{if(on&&!mir){mir={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)}});
  cv.addEventListener('pointermove',e=>{if(!on||!mir||e.pointerId!==mir.id)return;const k=e.pointerType==='mouse'?.0042:.0062;yo.mira-=(e.clientX-mir.x)*k;yo.inc=Math.max(-1,Math.min(.75,yo.inc-(e.clientY-mir.y)*k*.7));mir.x=e.clientX;mir.y=e.clientY;c.ensucia()});
  for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(mir&&e.pointerId===mir.id)mir=null});
  const tec=new Set(),VALE={KeyW:1,KeyA:1,KeyS:1,KeyD:1,ArrowUp:1,ArrowDown:1,ArrowLeft:1,ArrowRight:1,ShiftLeft:1,ShiftRight:1};
  addEventListener('keydown',e=>{if(!on||!que.hidden||/^(SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='KeyE'&&!e.repeat){mueveP();e.preventDefault()}if(!VALE[e.code])return;tec.add(e.code);e.preventDefault();e.stopPropagation()},true);
  addEventListener('keyup',e=>tec.delete(e.code));addEventListener('blur',()=>tec.clear());

  /* ---- un cuadro ---- */
  function paso(dt){if(!on)return;const T=k=>tec.has(k)?1:0;let ad=T('KeyW')+T('ArrowUp')-T('KeyS')-T('ArrowDown')-mPal.y,la=T('KeyD')-T('KeyA')+mPal.x;
    const giro=T('ArrowRight')-T('ArrowLeft');if(giro){yo.mira-=giro*2*dt;c.ensucia()}
    let l=Math.hypot(ad,la);yo.m=false;
    if(l>.12){if(l>1){ad/=l;la/=l;l=1}yo.mira-=mPal.x*Math.abs(mPal.x)*1.25*dt; /* con un solo dedo también se voltea */
      const s=Math.sin(yo.mira),k=Math.cos(yo.mira),v=(corre||T('ShiftLeft')||T('ShiftRight')?CORRE:VA)*dt,dx=(s*ad-k*la)*v,dz=(k*ad+s*la)*v,h=M.anda(yo,dx,dz);
      const g=Math.atan2(dx,dz),d=Math.atan2(Math.sin(g-yo.g),Math.cos(g-yo.g));yo.g+=d*(1-Math.exp(-dt*11));yo.s+=h;yo.m=h>v*.12;
      if(yo.m){const H=yo.huella;if(!H.length||yo.s-H[H.length-1].s>.15)H.push({x:yo.x,y:yo.y,z:yo.z,s:yo.s});if(H.length>20)H.shift()}
      if(yo.tope)dice(rol==='ins'?`${nomP(yo.tope)} está cerrada. Puedes abrirla.`:`${nomP(yo.tope)} está cerrada: por aquí no puedes pasar.`,1);c.ensucia()}
    if(Math.abs(yo.cy-yo.y)>.002){yo.cy+=(yo.y-yo.cy)*(1-Math.exp(-dt*12));c.ensucia()}
    camara(dt);if(performance.now()-avT>3500&&!avi.hidden)dice('');hud()}
  /* desde atrás, la cámara se acerca si hay una pared; con «Mis ojos» va a la altura de los ojos */
  function camara(dt){const s=Math.sin(yo.mira),k=Math.cos(yo.mira),ci=Math.cos(yo.inc),si=Math.sin(yo.inc),y=yo.cy+1.6;let d=0;
    if(!ojos){const tope=3.3;for(d=.3;d<tope;d+=.15){const x=yo.x-s*d*ci,z=yo.z-k*d*ci,yy=Math.max(yo.cy+.35,y+.25-si*d);if(M.choca(x,z,yy-.9,.13)||yy>yo.cy+3.1)break}d=Math.max(0,d-.2);d=d>yo.d?Math.min(d,yo.d+dt*4):d}yo.d=d;
    if(Math.abs((yo.du??-1)-d)>.004){yo.du=d;c.ensucia()}
    cam.position.set(yo.x-s*d*ci+(d?0:s*.12),d?Math.max(yo.cy+.35,y+Math.min(.25,d*.2)-si*d):y,yo.z-k*d*ci+(d?0:k*.12));cam.lookAt(cam.position.x+s*ci,cam.position.y+si,cam.position.z+k*ci)}
  function dibuja(){if(!on)return;const o={x:yo.x,z:yo.z,f:0,h:yo.y-Y47,g:yo.g,m:yo.m,s:yo.s,pose:24};
    if(!ojos&&yo.d>.65){if(rol==='ins')G.ponE('ins',o,EQUIPO[0][1]);else{G.ponE(rol==='nal'?'m1':'f1',o,{ar:rol==='nal'?'#f2b632':'#d9486e',ab:'#26364f',col:'#ffd21f'});const p=G.L[G.L.length-1];p.mal=true;p.mv=yo.m;p.cm='#20466e';if(yo.m){p.a+=12;p.b+=12}}}
    /* el inspector nunca va solo: seguridad lo sigue un paso atrás y a un lado, para no tapar la vista */
    if(rol==='ins'){let q=null;for(const h of yo.huella)if(yo.s-h.s>=1)q=h;if(q){const i=yo.huella.indexOf(q),r=yo.huella[i+1]||q,f=r.s>q.s?Math.min(1,(yo.s-1-q.s)/(r.s-q.s)):0,h=q.y+(r.y-q.y)*f;let x=q.x+(r.x-q.x)*f,z=q.z+(r.z-q.z)*f;const a=Math.atan2(yo.x-x,yo.z-z);
      let w=0;for(const l of [1.15,.9,.65,-1.15,-.9]){const X=x+Math.cos(a)*l,Z=z-Math.sin(a)*l;if(M.suelo(X,Z,h)!==null&&!M.choca(X,Z,h)){w=l;break}}yo.lado=(yo.lado??w)+(w-(yo.lado??w))*.12;x+=Math.cos(a)*yo.lado;z-=Math.sin(a)*yo.lado;G.ponE('seg',{x,z,f:0,h:h-Y47,g:a,m:yo.m,s:yo.s+.5,pose:24},EQUIPO[1][1])}}}

  /* ---- textos: dónde está, qué puerta tiene al lado y si ese lugar es de otro flujo ---- */
  function hud(ya){const n=performance.now();if(!ya&&n-hudT<180)return;hudT=n;const L=M.lugar(yo),niv=yo.y>Y47+3.8?'nivel 8.70':yo.y>Y47+.3?'entre niveles':'nivel 4.70',id=M.cerca(yo);
    let tx=`${ROL[rol][0]} ${L.n} · ${niv}`;if(rol==='ins'){const h=c.toca();if(h)tx+=` · Ahora el plan pide: ${h}`}const s=barra.firstChild;if(s.textContent!==tx)s.textContent=tx;
    puerta=id;const ab=id&&E.puertas[id].quiere;bPu.hidden=!id;if(id){const t=rol==='ins'?`${ab?'Cerrar':'Abrir'} ${nomP(id)}`:`${nomP(id)}: ${ab?'abierta':'cerrada'}`;if(bPu.textContent!==t)bPu.textContent=t;bPu.disabled=rol!=='ins';bPu.classList.toggle('mal',rol!=='ins'&&!ab)}
    if(rol!=='ins'){const u=c.uso(L);if(u&&u!==rol){if(yo.av!==L.n){yo.av=L.n;dice(`A esta hora aquí van pasajeros ${u==='nal'?'nacionales':'internacionales'}. Un pasajero ${rol==='nal'?'nacional':'internacional'} no debería estar en este lugar.`,1);avT+=2500}}else yo.av=null}}
  return {tactil,get on(){return on},get rol(){return rol},get mias(){return mias},pide:pideRol,sale,paso,dibuja,pideOn:()=>!que.hidden,
    /* para las pruebas */ M,TODAS,INICIOS,get yo(){return yo},pon(r,i,o){rol=r;ini=i;ojos=!!o;entra()},accion,mPal}}
