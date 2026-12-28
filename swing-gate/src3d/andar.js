/* «Caminar»: la persona que maneja el usuario. Controles (dedo, teclado y ratón), cámara, línea en el piso, tareas del inspector y
   conversación con los pasajeros. Por dónde se puede pisar lo dice caminar.js; la línea, ruta.js; las tareas del inspector, turno.js.
   Lo que se haga caminando es práctica: no toca el plan del día y se olvida al salir. */
import {Caminar,INICIOS,TODAS,ALTA,nomPuerta} from './caminar.js';
import {Y47,DY,EMER8,LIBRES,PPU,PUENTE,SALA} from './geo.js';
import {SERV,BANOS} from './interior.js';
import {EQUIPO} from './revision.js';
import {Red,Linea,largo,recorta} from './ruta.js';
import {Turno} from './turno.js';
import {creaMapa} from './mapa.js';
import {datosMapa} from './mapa_datos.js';
const ROL={nal:['🧳','Pasajero nacional'],int:['🌎','Pasajero internacional'],ins:['🦺','Inspector']};
const VA=1.9,CORRE=4.6,Y8=Y47+DY,AMA='#ffd21f';
const uno=L=>L[Math.floor(Math.random()*L.length)];

/* c: marco, E, G, F, cam, api, estado de la página 3D (hora, vuelos) y qué hacer al entrar y salir */
export function creaAndar(c){const {marco,E,G,F,cam,api}=c,M=new Caminar(E),R=new Red(M),li=new Linea(E.S),caja=document.createElement('div');
  let on=false,rol='nal',sel='nal',ini=0,ojos=false,corre=false,mias={},puerta=null,hudT=0,avT=0,yo=null,tur=null,via=null,bano=false,linea=null,meta=null,firma='',cerr=null,lado=null,charla=null,dem=new Map(),tU=0;
  caja.innerHTML=`<div class="v3que" hidden role="dialog" aria-label="Caminar por la terminal"><b>¿Quién quieres ser?</b><div class="v3rol">${Object.entries(ROL).map(([k,[i,n]])=>`<button type="button" data-rol="${k}"><i>${i}</i>${n}</button>`).join('')}</div>
     <label class="v3vu">Tu vuelo<select></select></label>
     <label class="v3in">Empezar en<select>${INICIOS.map((l,i)=>`<option value="${i}">${l[0]}</option>`).join('')}</select></label>
     <p></p><div class="v3dos"><button type="button" class="v3b" data-a="no">Cancelar</button><button type="button" class="v3b v3si" data-a="si">Empezar a caminar</button></div></div>
   <div class="v3yo" hidden><span></span><button type="button" class="v3b" data-a="ojos"></button><button type="button" class="v3b" data-a="bano" aria-pressed="false" title="Ruta al baño más cercano">🚻 Baño</button><button type="button" class="v3b" data-a="cambia">Cambiar</button><button type="button" class="v3b" data-a="sale">✕ Salir</button>
     <div class="v3tar" hidden><div></div><button type="button" class="v3b" data-a="salta" hidden></button></div><div class="v3avi" hidden role="status"></div></div>
   <div class="v3joy" hidden aria-label="Palanca para caminar"><i></i></div>
   <div class="v3man" hidden><button type="button" class="v3b v3ha" data-a="habla" hidden>💬 Hablar</button><button type="button" class="v3b v3pu" data-a="puerta" hidden></button><button type="button" class="v3b" data-a="corre" aria-pressed="false">🏃 Correr</button></div>
   <div class="v3char" hidden role="dialog" aria-label="Conversación"><b></b><p aria-live="polite"></p><div></div></div>`;
  const $=q=>caja.querySelector(q),que=$('.v3que'),barra=$('.v3yo'),avi=$('.v3avi'),tar=$('.v3tar'),joy=$('.v3joy'),man=$('.v3man'),bPu=$('.v3pu'),bHa=$('.v3ha'),cha=$('.v3char');while(caja.firstChild)c.antes.before(caja.firstChild);
  const MP=creaMapa({marco,antes:que,barra},datosMapa(E));let don=['',''];
  const sVu=que.querySelector('.v3vu select'),sIn=que.querySelector('.v3in select'),bSal=tar.querySelector('button');
  const tactil=matchMedia('(any-pointer:coarse)').matches||navigator.maxTouchPoints>0;
  const hh=t=>api.hhmm(Math.ceil(t-1e-6)),nomP=id=>id==='PA'||id==='PB'?(api.puntaSala(c.t()).tipo==='nal'?'C7':'B7')+id[1]:nomPuerta(id),nomV=v=>v.nom==='sin número'?'vuelo sin número':v.nom;

  /* ---- quién quieres ser ---- */
  /* vuelos de ese tipo que se pueden hacer desde ahora: el momento en que empieza el recorrido */
  function vuelos(rol=sel){const t=c.t(),L=[];for(const v of F.V){if(!v||v.remoto||v.a.tipo!==rol||v.sinCam||v.roto)continue;const h=v.llega?v.a.ini+1:v.pax[0].ta;if(h>1e5)continue;if(v.llega?v.fin-5<t:v.fin-7<t)continue;L.push({v,h:Math.max(t,h)})}
    return L.sort((a,b)=>a.h-b.h).slice(0,14)}
  const pinta=()=>{for(const b of que.querySelectorAll('[data-rol]')){const s=b.dataset.rol===sel;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)}
    que.querySelector('.v3vu').hidden=sel==='ins';if(sel!=='ins'){if(tur){tur=null;F.k='';F.arma()}const L=vuelos();sVu.innerHTML=L.map(({v,h})=>`<option value="${v.i}">${api.hhmm(Math.ceil(h))} · ${v.llega?'Llegas por la':'Sales por la'} ${v.a.psn} · ${api.esc(nomV(v))}${v.llega?'':' · sala '+api.esc(api.sala(v.a))}</option>`).join('')+`<option value="">Sin vuelo: caminar libre</option>`}ajusta()};
  const ajusta=()=>{const libre=sel==='ins'||!sVu.value;que.querySelector('.v3in').hidden=!libre;que.querySelector('p').textContent=(sel==='ins'?'En el piso verás la ruta a la puerta que sigue, y arriba el orden de los cambios. Las puertas esperan a que tú las muevas, y los pasajeros también. Es una práctica: no cambia el plan del día. ':libre?'Solo pasas por las puertas que estén abiertas a esa hora. ':'Sigue la línea del piso. Solo pasas por las puertas que estén abiertas a esa hora. ')+(tactil?'Camina con la palanca y desliza el dedo para mirar.':'Camina con W, A, S y D o las flechas, mira arrastrando con el ratón, corre con Mayús, E para las puertas y H para hablar.')};
  sVu.onchange=ajusta;
  const pideRol=()=>{finCharla();F.arma();sel=rol;pinta();que.hidden=false};
  que.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.rol){sel=b.dataset.rol;pinta()}else{que.hidden=true;if(b.dataset.a==='si'){ini=+sIn.value;rol=sel;entra(rol!=='ins'&&sVu.value!==''?+sVu.value:null)}}};
  const dice=(x,mal,mas=0)=>{avi.textContent=x;avi.hidden=!x;avi.classList.toggle('mal',!!mal);avT=performance.now()+mas};

  /* de dónde sale la persona según su vuelo */
  function partida(v){if(v.llega){const q=E.tele[v.a.psn],f=q.E,b=PUENTE[v.a.psn],a=b.s?[b.x,b.s*16.5]:[1.6,0];return [0,f[0],f[1],f[2],Math.atan2(a[0]-f[0],a[1]-f[2])]}
    const p=v.ing.P[0];return [0,148.5,Y8,p[1],-Math.PI/2]}
  function entra(vu=null){const antes=on;if(tur){F.k='';F.arma();tur=null}c.entra(antes);on=true;via=null;let I=INICIOS[ini];if(vu!==null){const q=vuelos(rol).find(q=>q.v.i===vu);if(q){via={i:vu};if(q.h>c.t()+.05)c.salta(q.h);I=partida(q.v)}}const [n,x,y,z,g]=I;
    /* el punto libre más cercano: puede haber una silla o un mostrador */
    let p=null;for(let r=0;r<4&&!p;r+=.3)for(let a=0;a<6.28&&!p;a+=r?.5:7){const X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r,h=M.suelo(X,Z,y);if(h!==null&&!M.choca(X,Z,h))p=[X,h,Z]}
    p=p||[x,y,z];M.suelo(p[0],p[2],p[1]);yo={x:p[0],y:p[1],z:p[2],n:M.n,cy:p[1],g,mira:g,inc:-.1,s:0,m:false,d:3.1,huella:[]};mias={};puerta=null;corre=false;bano=false;linea=null;firma='';dem.clear();finCharla();tU=c.t();
    if(rol==='ins')tur=new Turno(F,c.t());
    marco.classList.add('pie');barra.hidden=man.hidden=false;joy.hidden=!tactil;mPal.x=mPal.y=0;boton();dice('');hud(true);c.ensucia();marco.focus({preventScroll:true})}
  function sale(){que.hidden=true;if(!on)return false;on=false;marco.classList.remove('pie');barra.hidden=man.hidden=joy.hidden=avi.hidden=tar.hidden=true;finCharla();for(const id in mias)if(EMER8[id]||SERV[id])E.puertas[id].quiere=0;mias={};if(tur){tur=null;F.k=''}via=null;linea=null;MP.quita();li.pinta(null);li.rotulos([]);dem.clear();tec.clear();yo=null;c.sale();return true}
  const boton=()=>{barra.querySelector('[data-a=ojos]').textContent=ojos?'🧍 Desde atrás':'👁 Mis ojos';for(const [q,s] of [[man.querySelector('[data-a=corre]'),corre],[barra.querySelector('[data-a=bano]'),bano]]){q.classList.toggle('on',s);q.setAttribute('aria-pressed',s)}};

  /* ---- puertas ---- */
  /* abierta de verdad según el plan o lo que movió el inspector, sin contar que se abra un momento al pasar */
  const esta=id=>tur&&tur.maneja(id)?tur.esta(id,c.t()):id in mias?mias[id]:EMER8[id]||SERV[id]?false:LIBRES[id]?true:PPU[id]?c.puente(id):c.plan(id);
  function mueveP(){if(!puerta||rol!=='ins')return;const id=puerta,dn=(api.st().danos||{})[id];if(dn){dice(`${mayus(nomP(id))} está dañada: no se puede mover.`,1);return}const ab=!esta(id),v=ab?'Abriste':'Cerraste';
    if(!tur.maneja(id)){mias[id]=ab;c.puertas();dice(`${v} ${nomP(id)}.`)}
    else{const pasan=!ab&&c.pasan(id),r=tur.mueve(id,ab,c.t());c.puertas();
      if(r.hecha)hecha(r.hecha);else if(r.pronto)dice(`${v} ${nomP(id)} antes de tiempo: el plan la pide desde las ${hh(r.pronto.lo)}.`,1);else dice(`${v} ${nomP(id)}, pero el plan no pide ese cambio ahora.`,1);if(pasan)dice(avi.textContent+' Todavía hay pasajeros pasando.',1)}
    firma='';hud(true);c.ensucia()}
  const mayus=x=>x[0].toUpperCase()+x.slice(1);
  function hecha(q){const tarde=q.h-q.hi,s=tur.pend()[0];dice(`✓ ${q.rev?`${q.rev.bloque?'Bloque central revisado':q.rev.nodos?'Pasillo revisado':'Sala '+q.rev.pasa+' revisada'}`:`${q.ab?'Abriste':'Cerraste'} ${nomP(q.id)}`}${tarde>1?`, ${Math.ceil(tarde)} min tarde`:' a tiempo'}.${s?' Sigue: '+tarea(s)+'.':''}`,tarde>1,1500);firma=''}
  const tarea=q=>q.rev?(q.rev.bloque?`revisar el ${q.rev.que}`:q.rev.nodos?'revisar el pasillo':'revisar la sala '+q.rev.pasa):`${q.ab?'abrir':'cerrar'} ${nomP(q.id)}`;
  const accion=a=>{if(a==='sale')c.fuera();if(a==='cambia')pideRol();if(a==='ojos'){ojos=!ojos;boton()}if(a==='corre'){corre=!corre;boton()}if(a==='puerta')mueveP();if(a==='habla')habla();if(a==='bano'){bano=!bano;firma='';boton();hud(true)}if(a==='salta'&&bSal.t){c.salta(bSal.t);if(tur)tur.t=bSal.t;firma='';hud(true)}c.ensucia()};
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
  addEventListener('keydown',e=>{if(!on||!que.hidden||/^(SELECT|TEXTAREA)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(!e.repeat){if(e.code==='KeyE'){mueveP();e.preventDefault()}if(e.code==='KeyH'){habla();e.preventDefault()}if(e.code==='KeyM'){MP.b.onclick();e.preventDefault()}}if(!VALE[e.code])return;tec.add(e.code);e.preventDefault();e.stopPropagation()},true);
  addEventListener('keyup',e=>tec.delete(e.code));addEventListener('blur',()=>tec.clear());

  /* ---- un cuadro ---- */
  function paso(dt){if(!on)return;const T=k=>tec.has(k)?1:0;let ad=T('KeyW')+T('ArrowUp')-T('KeyS')-T('ArrowDown')-mPal.y,la=T('KeyD')-T('KeyA')+mPal.x;
    const giro=T('ArrowRight')-T('ArrowLeft');if(giro){yo.mira-=giro*2*dt;c.ensucia()}
    let l=Math.hypot(ad,la);yo.m=false;
    if(l>.12){if(l>1){ad/=l;la/=l;l=1}yo.mira-=mPal.x*Math.abs(mPal.x)*1.25*dt; /* con un solo dedo también se voltea */
      const s=Math.sin(yo.mira),k=Math.cos(yo.mira),v=(corre||T('ShiftLeft')||T('ShiftRight')?CORRE:VA)*dt,dx=(s*ad-k*la)*v,dz=(k*ad+s*la)*v,h=M.anda(yo,dx,dz);
      const g=Math.atan2(dx,dz),d=Math.atan2(Math.sin(g-yo.g),Math.cos(g-yo.g));yo.g+=d*(1-Math.exp(-dt*11));yo.s+=h;yo.m=h>v*.12;
      if(yo.m){const H=yo.huella;if(!H.length||yo.s-H[H.length-1].s>.15)H.push({x:yo.x,y:yo.y,z:yo.z,s:yo.s});if(H.length>20)H.shift()}
      if(yo.tope&&!abre(yo.tope))dice(rol==='ins'?`${mayus(nomP(yo.tope))} está dañada y no abre.`:`${mayus(nomP(yo.tope))} está cerrada: por aquí no puedes pasar.`,1);if(charla&&Math.hypot(charla.o.x-yo.x,charla.o.z-yo.z)>3.6)finCharla();c.ensucia()}
    if(Math.abs(yo.cy-yo.y)>.002){yo.cy+=(yo.y-yo.cy)*(1-Math.exp(-dt*12));c.ensucia()}
    /* los que se quedaron hablando o esperando aprietan el paso hasta alcanzar a su grupo */
    const t=c.t(),dT=t-tU;tU=t;if(Math.abs(dT)>2)dem.clear();else if(dT>0)for(const [k,d] of dem){if(d.q)d.d+=dT;else if((d.d-=dT*.35)<=0)dem.delete(k)}
    if(rol==='ins'&&(!tur||tur.eq!==F.eq))tur=new Turno(F,t);
    if(tur){const r=tur.revisa(t,yo);if(r){if(r.hecha)hecha(r.hecha);if(r.punto)firma='';c.puertas()}}
    camara(dt);if(performance.now()-avT>4200&&!avi.hidden)dice('');hud();if(linea)recorta(linea,yo);li.pinta(linea,color());
    MP.pinta({x:yo.x,y:yo.y,z:yo.z,mira:yo.mira,linea,meta:linea&&linea.length?linea[linea.length-1]:null,color:color(),lugar:don[0],piso:don[1]})}
  /* desde atrás, la cámara se acerca si hay una pared; con «Mis ojos» va a la altura de los ojos */
  function camara(dt){const s=Math.sin(yo.mira),k=Math.cos(yo.mira),ci=Math.cos(yo.inc),si=Math.sin(yo.inc),y=yo.cy+1.6;let d=0;
    if(!ojos){const tope=3.3;for(d=.3;d<tope;d+=.15){const x=yo.x-s*d*ci,z=yo.z-k*d*ci,yy=Math.max(yo.cy+.35,y+.25-si*d);if(M.choca(x,z,yy-.9,.13)||yy>yo.cy+3.1)break}d=Math.max(0,d-.2);d=d>yo.d?Math.min(d,yo.d+dt*4):d}yo.d=d;
    if(Math.abs((yo.du??-1)-d)>.004){yo.du=d;c.ensucia()}
    cam.position.set(yo.x-s*d*ci+(d?0:s*.12),d?Math.max(yo.cy+.35,y+Math.min(.25,d*.2)-si*d):y,yo.z-k*d*ci+(d?0:k*.12));cam.lookAt(cam.position.x+s*ci,cam.position.y+si,cam.position.z+k*ci)}
  function dibuja(){lado=null;if(!on)return;const o={x:yo.x,z:yo.z,f:0,h:yo.y-Y47,g:yo.g,m:yo.m,s:yo.s,pose:24};
    if(!ojos&&yo.d>.65){if(rol==='ins')G.ponE('ins',o,EQUIPO[0][1]);else{G.ponE(rol==='nal'?'m1':'f1',o,{ar:rol==='nal'?'#f2b632':'#d9486e',ab:'#26364f',col:AMA});const p=G.L[G.L.length-1];p.mal=true;p.mv=yo.m;p.cm='#20466e';if(yo.m){p.a+=12;p.b+=12}}}
    /* el inspector nunca va solo: seguridad lo sigue un paso atrás y a un lado, para no tapar la vista */
    if(rol==='ins'){let q=null;for(const h of yo.huella)if(yo.s-h.s>=1)q=h;if(q){const i=yo.huella.indexOf(q),r=yo.huella[i+1]||q,f=r.s>q.s?Math.min(1,(yo.s-1-q.s)/(r.s-q.s)):0,h=q.y+(r.y-q.y)*f;let x=q.x+(r.x-q.x)*f,z=q.z+(r.z-q.z)*f;const a=Math.atan2(yo.x-x,yo.z-z);
      let w=0;for(const l of [1.15,.9,.65,-1.15,-.9]){const X=x+Math.cos(a)*l,Z=z-Math.sin(a)*l;if(M.suelo(X,Z,h)!==null&&!M.choca(X,Z,h)){w=l;break}}yo.lado=(yo.lado??w)+(w-(yo.lado??w))*.12;x+=Math.cos(a)*yo.lado;z-=Math.sin(a)*yo.lado;G.ponE('seg',{x,z,f:0,h:h-Y47,g:a,m:yo.m,s:yo.s+.5,pose:24},EQUIPO[1][1])}}}

  /* ---- los demás pasajeros: hora propia si se demoraron, y se apartan si uno se les acerca ---- */
  const cl=(v,k)=>v.i*1000+k,hora=(v,k,t)=>{const d=on&&dem.size&&dem.get(cl(v,k));return d?t-d.d:t};
  function trata(v,k,o){if(!on)return;const y=Y47+o.h+o.f*DY,dx=o.x-yo.x,dz=o.z-yo.z,d=Math.hypot(dx,dz);if(d>2.6||Math.abs(y-yo.y)>.9)return;const D=dem.get(cl(v,k));
    if(D&&D.q){o.m=0;if(!o.sent){o.g=Math.atan2(-dx,-dz);if(!o.pose)o.pose=24}}
    else if(!o.sent&&d<.85&&d>.01){const e=(.85-d)/d,X=o.x+dx*e,Z=o.z+dz*e;if(!M.muro(X,Z,y,.2)){o.x=X;o.z=Z}}
    if(!lado||d<lado.d)lado={d,v,k,o:{...o},y}}

  /* ---- conversación ---- */
  const az=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
  /* algunos se acercan con una pregunta: a quién le toca es siempre lo mismo para la misma persona */
  const duda=(v,k)=>az(v.semilla+61,k)<.22?['bano','sala','hora','maleta'][Math.floor(az(v.semilla+62,k)*4)]:null;
  const PREG={bano:'Disculpe, ¿dónde queda el baño?',sala:'Disculpe, ¿voy bien por aquí?',hora:'Disculpe, ¿a qué hora es mi vuelo?',maleta:'Disculpe, ¿tengo que recoger mi maleta aquí?'};
  function dondeVa(v,k,o){const n=nomV(v);if(v.llega){const a=v.a.tipo==='int'?'migración':'llegadas nacionales';return !dem.get(cl(v,k))?.m?`Llegué en el ${n}. Estoy esperando a que abran la puerta para ir a ${a}.`:uno([`Acabo de llegar en el ${n}. Voy para ${a}.`,`Vengo del ${n} y sigo la fila hacia ${a}.`])}
    const s=api.sala(v.a);if(c.t()>=v.iniAb&&!o.sent)return `Estoy abordando el ${n}, por la ${v.a.psn}.`;if(o.sent||c.t()>v.pax[k].ta+v.ing.L/62)return `Espero el ${n} en la sala ${s}. Sale a las ${hh(v.fin)}.`;return `Voy para la sala ${s}, a tomar el ${n}.`}
  function habla(){if(charla){finCharla();return}if(!lado||lado.d>2.5)return;const {v,k,o}=lado,id=cl(v,k),d=dem.get(id)||{d:0};d.m=o.m;d.q=1;dem.set(id,d);charla={v,k,o,id,p:rol==='ins'?duda(v,k):null};yo.mira=Math.atan2(o.x-yo.x,o.z-yo.z);yo.g=yo.mira;yo.ult=id;
    dilo(charla.p?PREG[charla.p]:uno(rol==='ins'?['Buenas, inspector. ¿Pasa algo?','Buenos días. ¿Todo en orden?','Dígame.']:['Hola.','Hola, ¿qué tal?','¿Sí?']))}
  function finCharla(espera){if(charla){const d=dem.get(charla.id);if(d&&!espera)d.q=0}charla=null;cha.hidden=true}
  function cercaBano(){const t=yo;let m=null;for(const b of BANOS){const y=b[2]?Y8:Y47,L=R.busca([t.x,t.y,t.z],[[b[0],y,b[1]]],pasa);if(!L)continue;const d=largo(L);if(!m||d<m.d)m={d,L,b}}return m}
  function dilo(txt){const {v,k,o,p}=charla;cha.hidden=false;cha.querySelector('b').textContent=`${v.a.tipo==='int'?'Pasajero internacional':'Pasajero nacional'} · ${nomV(v)}`;cha.querySelector('p').textContent='«'+txt+'»';
    const B=[];if(rol==='ins'){if(p==='bano')B.push(['Indicarle el baño','rb']);if(p==='sala')B.push(['Indicarle el camino','rs']);if(p==='hora')B.push(['Decirle la hora','rh']);if(p==='maleta')B.push(['Explicarle','rm']);if(!p)B.push(['¿Para dónde va?','va']);B.push(['Espere aquí, por favor','es'],['Siga, por favor','si'])}
      else B.push(['¿Para dónde va?','va'],['¿Voy bien por aquí?','yb'],['¿Dónde hay un baño?','yw'],['Gracias','si']);
    cha.querySelector('div').innerHTML=B.map(([t,a])=>`<button type="button" class="v3b" data-c="${a}">${t}</button>`).join('');c.ensucia()}
  cha.onclick=e=>{const a=e.target.closest('button')?.dataset.c;if(!a||!charla)return;const {v,k,o}=charla;
    if(a==='si'){finCharla();return}if(a==='es'){dice('Se queda esperando. Háblale otra vez y dile que siga.');finCharla(true);return}
    if(a==='va'){dilo(dondeVa(v,k,o));return}
    if(a[0]==='r'){charla.p=null;if(a==='rb'){const b=cercaBano();dilo(b?uno(['¡Ah, ya lo vi! Muchas gracias.','Gracias, muy amable.']):'Uy, entonces espero un poco. Gracias.');if(!b)dice('Con las puertas como están, no hay un baño al que se llegue desde aquí.',1)}
      if(a==='rs')dilo(v.llega?`Entonces sigo derecho a ${v.a.tipo==='int'?'migración':'llegadas nacionales'}. Gracias.`:`Listo, la sala ${api.sala(v.a)}. Gracias.`);if(a==='rh')dilo(v.llega?'Ah, cierto, ya llegué. ¡Gracias!':`A las ${hh(v.fin)}. Alcanzo sin problema, gracias.`);if(a==='rm')dilo(v.a.tipo==='int'&&v.llega?'Ah, primero migración y después las maletas. Gracias.':v.llega?'Listo, la recojo en llegadas. Gracias.':'Ah, la maleta ya va en el avión. Gracias.');return}
    if(a==='yb'){const g=meta&&linea?largo(linea):null;dilo(!via&&!bano?'¿Y para dónde va? Mire los letreros de las salas.':cerr?`Creo que sí, pero ${nomP(cerr)} está cerrada. Toca esperar.`:g===null?'No sabría decirle. Pregúntele al inspector.':g<6?'Sí, ya casi llega.':`Sí, siga derecho por la línea. Le faltan unos ${Math.round(g/5)*5} metros.`)}
    if(a==='yw'){const b=cercaBano();if(b){bano=true;firma='';boton();dilo(`Sí, los ${b.b[3].toLowerCase().replace('c7/b7','C7/B7')}, a unos ${Math.max(5,Math.round(b.d/5)*5)} metros. Siga la línea.`)}else dilo('Por aquí no hay ninguno abierto. Toca esperar a que abran la puerta.')}};

  /* ---- la línea del piso ---- */
  const color=()=>bano?'#38a3ff':rol==='ins'?AMA:c.color(rol+(viaV()?.llega?'D':'E'));
  const viaV=()=>via&&F.V[via.i];
  /* el inspector pasa libremente por todas las puertas (decisión del usuario): se abren a su paso y vuelven a cerrar; solo lo detiene una dañada */
  const abre=id=>on&&rol==='ins'&&(api.st().danos||{})[id]!=='c'&&yo&&(()=>{const d=TODAS[id],e=d.e==='x',u=Math.max(0,Math.abs(e?yo.z-d.z:yo.x-d.x)-d.a/2+.4),v=Math.abs(e?yo.x-d.x:yo.z-d.z);return Math.abs(yo.y-(ALTA(id)?Y8:Y47))<1&&u<.5&&v<(yo.m?corre||tec.has('ShiftLeft')||tec.has('ShiftRight')?3.4:2.2:1.2)})();
  M.libre=abre;
  const pasa=id=>rol==='ins'?(api.st().danos||{})[id]==='c'?Infinity:esta(id)?0:EMER8[id]||SERV[id]?60:3:esta(id)?0:Infinity;
  function adonde(){const t=c.t(),v=viaV();
    if(tur){const q=tur.pend()[0];if(!q)return null;if(q.rev){const i=q.v.findIndex(x=>!x),p=q.P[i<0?0:i];return {P:[[p[0],p[2]?Y8:Y47,p[1]]],n:p[3]?'Revisa: '+p[3]:'Revisa aquí',cl:'r'+q.rev.id+i}}return {P:[[q.m.x,q.m.f?Y8:Y47,q.m.z]],n:'',cl:'p'+q.id+q.h}}
    if(!v)return null;if(v.llega){const x=[...v.tr].reverse().find(x=>x.ok&&x.t<=t+.01)||v.tr.find(x=>x.ok);return {P:[[147.5,Y47,v.a.tipo==='int'?-11:11.4]],n:v.a.tipo==='int'?'Migración':'Llegadas nacionales',g:x?x.c.c.P:v.base.c.P,cl:'l'}}
    const S=v.S;if(t<v.iniAb){const b=S.bl[S.bl.length-1];return {P:[[(b.x0+b.x1)/2,S.f?Y8:Y47,b.a]],n:'Sala '+api.sala(v.a),g:v.ing.P,cl:'s',sala:1}}
    const f=E.tele[v.a.psn],q=f.k>=.9&&f.B&&!v.a.bus;return {P:[[f.E[0],f.E[1],f.E[2]]],mas:q?[f.B[0],f.B[1],f.B[2]]:null,n:v.a.bus?'Bus de la '+v.a.psn:'Avión de la '+v.a.psn,g:Object.values(v.ab)[0].P,cl:'a'}}
  /* solo se busca otra vez si cambió el destino, si se movió una puerta o si uno se salió de la línea */
  function traza(){let a=adonde();if(bano){if(firma!=='b'||!linea||recorta(linea,yo)>1.6){const b=cercaBano();if(!b){bano=false;boton();dice('Con las puertas como están, no hay un baño al que se llegue desde aquí.',1)}else{linea=b.L;meta={P:[b.L[b.L.length-1]],n:'Baños',cl:'b'};firma='b';cerr=null}}if(bano&&linea&&largo(linea)<1.5){bano=false;firma='';boton();dice('Llegaste al baño.')}if(bano)return}
    meta=a;if(!a){linea=null;cerr=null;firma='';return}
    let f=a.cl;for(const id in TODAS)f+=esta(id)?1:0;if(f===firma&&linea&&recorta(linea,yo)<1.6)return;firma=f;cerr=null;const de=[yo.x,yo.y,yo.z];linea=R.busca(de,a.P,pasa,a.g);
    if(!linea&&rol!=='ins'){linea=R.busca(de,a.P,id=>EMER8[id]||SERV[id]?Infinity:esta(id)?0:40,a.g);if(linea)cerr=linea.pu.find(id=>!esta(id))||null}
    if(linea&&a.mas)linea.push(a.mas)}

  /* ---- textos ---- */
  function hud(ya){const n=performance.now();if(!ya&&n-hudT<180)return;hudT=n;traza();const L=M.lugar(yo),niv=yo.y>Y47+3.8?'nivel 8.70':yo.y>Y47+.3?'entre niveles':'nivel 4.70',id=M.cerca(yo),t=c.t();
    don=[L.n,niv];const tx=`${ROL[rol][0]} ${L.n} · ${niv}`,s=barra.firstChild;if(s.textContent!==tx)s.textContent=tx;
    /* tareas o recorrido */
    let h='',sal=null,Q=[];const falta=linea?Math.max(0,Math.round(largo(linea))):0;
    if(tur){const P=tur.pend().slice(0,4);h=P.length?P.map((q,i)=>{const tarde=t>q.hi+.5;return `<div class="${i?'':'ya'}${tarde?' tar':''}"><b>${i+1}</b> ${mayus(tarea(q))} · ${tarde?`${Math.ceil(t-q.hi)} min tarde`:q.lo>t+1&&!i?`desde las ${hh(q.lo)}`:`antes de las ${hh(q.hi)}`}${!i&&falta>2?` · a ${falta} m`:''}</div>`}).join(''):'<div class="ya">No quedan cambios hoy.</div>';const j=tur.sig(t);if(j)sal=[j,`⏩ Ir a las ${hh(j)}`];
      const vis=new Set();P.forEach((q,i)=>{if(q.rev){if(!i&&meta)Q.push(['1 · Revisar',meta.P[0][0],meta.P[0][1]+1.9,meta.P[0][2],'#b45309']);return}if(vis.has(q.id))return;vis.add(q.id);const d=TODAS[q.id];Q.push([`${i+1} · ${q.ab?'Abrir':'Cerrar'} ${nomP(q.id)}`,d.x,(ALTA(q.id)?Y8:Y47)+(i?2.9:3),d.z,i?'#374151':q.ab?'#0b7a4b':'#b3261e'])})}
    else if(via){const v=viaV();if(!v||t>v.fin+(v.llega?30:.2))h=`<div class="ya">${v&&v.llega?'Tu recorrido terminó.':'Tu vuelo ya salió. Toca «Cambiar» para elegir otro.'}</div>`;
      else{const lleg=meta&&!bano&&falta<3&&!cerr;if(lleg&&!meta.sala&&!via.fin){via.fin=1;dice(v.llega?`Llegaste a ${v.a.tipo==='int'?'migración':'llegadas nacionales'}.`:'¡Listo, abordaste!',0,4000)}
        h=`<div class="ya">${v.llega?'🛬':'🛫'} ${api.esc(nomV(v))} · ${via.fin?'recorrido terminado':meta.sala?(lleg?`estás en tu sala; embarcan a las ${hh(v.iniAb)}`:`ve a la sala ${api.esc(api.sala(v.a))}, a ${falta} m`):v.llega?`sigue a ${v.a.tipo==='int'?'migración':'llegadas nacionales'}, a ${falta} m`:`ya embarcan: ve a la ${v.a.psn}, a ${falta} m · sale a las ${hh(v.fin)}`}</div>${cerr&&!via.fin?`<div class="tar">Espera: ${nomP(cerr)} está cerrada.</div>`:''}`;if(meta.sala&&lleg&&v.iniAb>t+1&&v.iniAb<1e5)sal=[v.iniAb+.1,`⏩ Ir al embarque, ${hh(v.iniAb)}`]}}
    if(meta&&!tur&&linea&&!(via&&via.fin&&!bano)){const p=linea[linea.length-1];Q.push([meta.n,p[0],p[1]+2.1,p[2],'#1457b8'])}li.rotulos(Q);if(via&&via.fin&&!bano)linea=null;
    const dv=tar.firstChild;tar.hidden=!h;if(dv._h!==h){dv._h=h;dv.innerHTML=h}bSal.hidden=!sal;if(sal){bSal.t=sal[0];if(bSal.textContent!==sal[1])bSal.textContent=sal[1]}
    puerta=id;const ab=id&&esta(id);bPu.hidden=!id;if(id){const q=rol==='ins'?`${ab?'Cerrar':'Abrir'} ${nomP(id)}`:`${mayus(nomP(id))}: ${ab?'abierta':'cerrada'}`;if(bPu.textContent!==q)bPu.textContent=q;bPu.disabled=rol!=='ins';bPu.classList.toggle('mal',rol!=='ins'&&!ab);bPu.classList.toggle('toca',!!tur&&tur.pend()[0]?.id===id&&t>=tur.pend()[0].lo-.5)}
    const hab=lado&&lado.d<2.5&&!charla;bHa.hidden=!hab;if(hab){const w=rol==='ins'&&duda(lado.v,lado.k)&&yo.ult!==cl(lado.v,lado.k)?'💬 Quiere preguntarte':'💬 Hablar';if(bHa.textContent!==w)bHa.textContent=w}
    if(rol!=='ins'){const u=c.uso(L);if(u&&u!==rol){if(yo.av!==L.n){yo.av=L.n;dice(`A esta hora aquí van pasajeros ${u==='nal'?'nacionales':'internacionales'}. Un pasajero ${rol==='nal'?'nacional':'internacional'} no debería estar en este lugar.`,1,2500)}}else yo.av=null}}
  return {tactil,get on(){return on},get rol(){return rol},get mias(){return mias},pide:pideRol,sale,paso,dibuja,hora,trata,abre,
    /* para las pruebas */ M,R,TODAS,INICIOS,SALA,esta,vuelos,get tur(){return tur},get yo(){return yo},get linea(){return linea},get cerr(){return cerr},get lado(){return lado},get charla(){return charla},pon(r,i,o,v=null){rol=sel=r;ini=i;ojos=!!o;entra(v)},accion,mPal,cha}}
