/* Ventana 3D del swing gate. La página le pasa sus datos y reglas (window.__sg) y aquí solo se dibujan:
   mismos vuelos, misma hora, mismas puertas. */
import * as T from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {creaEscena} from './escena.js';
import {EQUIPO} from './revision.js';
import {Gente} from './gente.js';
import {Flujos} from './flujo.js';
import {PUESTO} from './equipo.js';
import {Equipos,matMundo} from './mundo.js';
import {Plataforma} from './plataforma.js';
import {tipoDe} from './avion.js';
import {creaAndar} from './andar.js';
import {SERV} from './interior.js';
import {LARGO,Y47,DY,PTA,ESCL,LIBRES,EMER8,PPU,PSALA,PUENTE,SALA} from './geo.js';

const VISTAS=[['real','Edificio'],['todo','Dos niveles'],['470','4.70'],['870','8.70']];
const CAMS=[['gen','Vista general'],['planta','Desde arriba'],['punta','Punta: puentes 19, 20 y 22'],['migra','Pasillo a migración'],['nal','Pasillo nacional'],['salaP','Dentro de la sala C7/B7'],['s22','Dentro de la sala C8/B6'],['s24','Dentro de la sala C9/B5'],['s27','Dentro de la sala B3'],['s17','Dentro de la sala C6/B8'],['s15','Dentro de la sala C5'],['esc','Esclusas A16, A17, A22 y A23'],['plat','Plataforma: 19 y 20'],['plat2','Plataforma: 22, 24 y 27'],['plat3','Plataforma: 17 y 15']];
const VELS=[[1,'Tiempo real'],[5,'×5'],[15,'×15'],[60,'×60'],[300,'×300']];

function crea(caja,api){
  const $=q=>caja.querySelector(q),esc=api.esc;
  caja.innerHTML=`<div class="v3m" tabindex="-1"><canvas aria-label="Modelo 3D del swing gate con los pasajeros a la hora elegida"></canvas>
   <div class="v3t"><div class="seg v3vis" role="group" aria-label="Qué se ve">${VISTAS.map(([k,t])=>`<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
    <select class="v3cam" aria-label="Cámara">${CAMS.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')}<option value="libre" hidden>Cámara libre</option></select>
    <button type="button" class="v3b v3cam2">🚶 Caminar</button><button type="button" class="v3b v3full" aria-label="Pantalla completa" title="Pantalla completa">⛶</button></div>
   <div class="v3al" hidden role="status"></div>
   <div class="v3seg" hidden><span></span><button type="button" class="v3b" data-a="ojo">👁 Sus ojos</button><button type="button" class="v3b" data-a="fuera">🏢 Desde afuera</button><button type="button" class="v3b" data-a="otro">Otro pasajero</button><button type="button" class="v3b" data-a="sale">✕ Salir</button></div>
   <div class="v3p"><label class="v3tr" hidden><span>Sólido</span><input type="range" min="0" max="100" step="1" aria-label="Transparencia del edificio"><span>Transparente</span></label><div class="v3ley">${[['nalD','Desemb. nal'],['nalE','Emb. nal'],['intD','Desemb. int'],['intE','Emb. int']].map(([k,n])=>`<span><i style="background:var(--${k})"></i>${n}</span>`).join('')}</div><div class="v3f" aria-label="Vuelos a esta hora"></div>
    <div class="v3r"><button type="button" class="btn v3play" aria-label="Mover a los pasajeros">▶</button><b class="v3h">00:00</b><input type="range" class="v3ra" min="0" max="1440" step="1" aria-label="Hora"><select class="v3vel" aria-label="Velocidad">${VELS.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div></div></div>
   <div class="v3inf"></div>`;
  const cv=$('canvas'),marco=$('.v3m'),movil=matchMedia('(pointer:coarse)').matches;
  const render=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  render.toneMapping=T.NeutralToneMapping;render.toneMappingExposure=.92;let pr=Math.min(devicePixelRatio||1,movil?1.6:2);render.setPixelRatio(pr);
  const E=creaEscena(render),G=new Gente(E.S,2000,movil?26:70),F=new Flujos(api),cam=new T.PerspectiveCamera(48,1,.12,700),ctl=new OrbitControls(cam,cv);
  ctl.screenSpacePanning=false;ctl.enableDamping=true;ctl.dampingFactor=.12;ctl.maxPolarAngle=1.566;ctl.minDistance=1.5;ctl.maxDistance=260;ctl.zoomToCursor=!movil;ctl.touches={ONE:T.TOUCH.PAN,TWO:T.TOUCH.DOLLY_ROTATE};ctl.mouseButtons={LEFT:T.MOUSE.PAN,MIDDLE:T.MOUSE.DOLLY,RIGHT:T.MOUSE.ROTATE};
  let t=api.st().t,vel=15,anda=false,vista='real',off=0,sucio=true,W=1,H=1,sigue=null,ojo=0,trans=70,colores={},visible=true,ult=0,pasoU=-1,camK='gen',vuelo=null,hud=0,modo='todo';
  const EQ=new Equipos(E.S,matMundo()),PL=new Plataforma(E,EQ,G);
  /* sombras en la plataforma; en el teléfono, más livianas y con menos repeticiones */
  render.shadowMap.enabled=true;render.shadowMap.type=T.PCFShadowMap;render.shadowMap.autoUpdate=false;{const s=E.sol;s.castShadow=true;s.shadow.mapSize.set(movil?1024:2048,movil?1024:2048);const c=s.shadow.camera;c.left=-115;c.right=125;c.top=105;c.bottom=-105;c.near=5;c.far=420;s.shadow.bias=-.0006;s.shadow.normalBias=.06;s.target.position.set(65,0,0)}
  try{const g=JSON.parse(localStorage.getItem('swing3D')||'null');if(g){if(g.v===2&&VISTAS.some(v=>v[0]===g.vista))vista=g.vista;if(g.trans>=0&&g.trans<=100)trans=+g.trans;if(VELS.some(v=>v[0]===g.vel))vel=g.vel}}catch(_){}
  const guarda=()=>{try{localStorage.setItem('swing3D',JSON.stringify({v:2,vista,vel,trans}))}catch(_){}};

  /* los colores de los flujos salen de la página: así siguen la paleta elegida */
  const sonda=document.createElement('i');sonda.style.display='none';caja.append(sonda);const c2=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  function leeColores(){for(const k of ['nalD','nalE','intD','intE','ok','bad','warn']){sonda.style.color=`var(--${k})`;c2.clearRect(0,0,1,1);c2.fillStyle=getComputedStyle(sonda).color;c2.fillRect(0,0,1,1);const d=c2.getImageData(0,0,1,1).data;colores[k]='#'+[d[0],d[1],d[2]].map(x=>x.toString(16).padStart(2,'0')).join('')}}
  leeColores();
  const deVar=v=>{const m=/--(\w+)/.exec(v||'');return m?colores[m[1]]:null};

  /* ---- cámara ---- */
  const y8=()=>Y47+DY+off,pon=(p,m,suave=true)=>{vuelo={p0:cam.position.clone(),m0:ctl.target.clone(),p1:new T.Vector3(...p),m1:new T.Vector3(...m),k:suave?0:1};sucio=true};
  const alto=()=>H>W*1.05;
  function camara(k,suave){camK=k;$('.v3cam').value=k;dejar(true);const dentro=k[0]==='s'&&k!=='salaP'||k==='esc';
    if(['migra','nal','salaP'].includes(k)||dentro||k.startsWith('plat'))ponVista('real',true);
    if(k==='planta'&&vista==='todo')ponVista('470',true);const v=vista,y=v==='870'?y8():Y47,a=alto();
    if(k==='gen'&&v==='real')a?pon([-74,64,78],[56,2,4],suave):pon([-34,46,88],[44,1,4],suave);
    else if(k==='gen')a?pon([v==='todo'?-62:-48,v==='todo'?78:62,8],[62,v==='todo'?6:y,0],suave):pon([56,v==='todo'?86:74,v==='todo'?104:88],[60,v==='todo'?7:y,v==='todo'?4:6],suave);
    else if(k==='planta')a?pon([72.5,218,0],[73,y,0],suave):pon([73,W/H>1.6?128:170,.5],[73,y,0],suave);
    else if(k==='punta')pon([-34,36,38],[10,Y47,0],suave);
    else if(k==='migra')pon([57,Y47+2.2,-9.2],[74,Y47+1.4,-11.6],suave);
    else if(k==='nal')pon([25,Y47+2.2,11],[42,Y47+1.4,12.4],suave);
    else if(k==='salaP')pon([34.6,Y47+2.4,8.6],[8,Y47+.6,-2],suave);
    else if(k==='esc')pon([44.5,y8()+7.5,9.5],[35.5,y8(),0],suave);
    else if(k==='plat')a?pon([12,13,98],[-24,2,42],suave):pon([6,7.5,72],[-26,3,22],suave);
    else if(k==='plat2')pon([4,13,-86],[62,3,-34],suave);else if(k==='plat3')pon([-4,12,84],[56,3,38],suave);
    else{const S=SALA[k.slice(1)],s=PUENTE[k.slice(1)].s,m=(S.bl[0].x0+S.bl[0].x1)/2,l=S.g<m?1:-1;pon([S.g+l*20,y8()+2.7,s*7.6],[S.g,y8()+1,s*13],suave)}}
  function ponVista(v,callada){vista=v;const n=v==='todo'?13:0;if(n!==off){off=n;E.G87.position.y=Y47+DY+off;E.rampas(off)}
    E.G47.visible=v!=='870';E.G87.visible=v!=='470';E.GP.visible=true;E.letras.visible=true;E.CA.C.visible=E.CA.Q.visible=v==='real';for(const b of $('.v3vis').children)b.classList.toggle('on',b.dataset.k===v);
    for(const k in E.rot){const s=E.rot[k],u=s.userData;s.visible=v==='real'?k[0]==='P'&&!PSALA[k]:v==='todo'&&k!=='A18'&&k!=='A21'||v!=='todo'&&(k[0]==='P'?true:v==='870'?u.f===1:u.f===0);s.position.set(u.x,Y47+u.h+u.f*(DY+off),u.z)}
    sucio=true;pasoU=-1;if(!callada){guarda();camara(['gen','planta'].includes(camK)?camK:'gen',true)}}
  const ctrl=$('.v3tr'),ctr=$('.v3tr input');ctr.value=trans;ctr.oninput=()=>{trans=+ctr.value;sucio=true};ctr.onchange=guarda;
  $('.v3vis').onclick=e=>{const b=e.target.closest('button');if(b){dejar();ponVista(b.dataset.k)}};
  $('.v3cam').onchange=e=>camara(e.target.value,true);
  ctl.addEventListener('start',()=>{vuelo=null;if(!sigue){camK='libre';$('.v3cam').value='libre'}});ctl.addEventListener('change',()=>{sucio=true});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&(sigue||AN.on))dejar()});

  /* ---- acompañar a un pasajero ---- */
  const o={};
  /* acompañar al inspector: en un proceso o en todo su recorrido */
  function seguirEq(q=0){AN.sale();sigue={eq:1,i:'eq',q,p:null};vuelo=null;ojo=0;ponVista('real',true);ctl.enabled=false;$('.v3cam').value='libre';if(vel>5)ponVel(5);if(!anda)ponAnda(true);$('.v3seg').hidden=false;botOjo();sucio=true;pintaHud(true)}
  function seguirRev(j){const r=F.R[j];if(!r)return;if(t<r.desde||t>=r.hasta){t=r.desde;api.ponT(t,true)}seguirEq()}
  function seguir(i,k){const v=F.V.find(x=>x.i===i);if(!v||!v.N)return;AN.sale();if(k===undefined){k=-1;const mejor=[];for(let j=0;j<v.N;j++)if(F.pos(v,j,t,o))mejor.push([o.m?0:1,o.s||0,j]);if(!mejor.length)return;mejor.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);k=mejor[Math.floor(Math.random()*Math.min(mejor.length,25))][2]}
    sigue={i,k,p:null};vuelo=null;ponVista('real',true);ctl.enabled=false;$('.v3cam').value='libre';if(vel>5)ponVel(5);if(!anda)ponAnda(true);$('.v3seg').hidden=false;botOjo();sucio=true;pintaHud(true)}
  /* caminar: entra y sale una persona que maneja el usuario (andar.js) */
  let velA=null,llena=false; /* con el dedo se camina en pantalla completa: en la página, el botón del menú tapa los controles */
  /* puertas de los puentes: se abren con el vuelo (las abre la aerolínea, confirmado por el usuario) */
  const puente=id=>{const {p,f}=PPU[id];return F.V.some(v=>v&&v.a.psn===p&&!v.remoto&&(v.llega?!f&&t>=v.a.ini+.5&&t<v.fin+2&&(()=>{const x=v.tr[Math.max(0,Math.min(v.tr.length-1,Math.floor((t-v.tr[0].t)/5)))];return x.ok&&!(x.hab>t)})():(f||!PUENTE[p].r)&&!v.sinCam&&t>=v.iniAb-.2&&t<v.fin+.3))};
  const AN=creaAndar({marco,cv,E,G,F,cam,api,antes:$('.v3p'),t:()=>t,ensucia(){sucio=true},puertas(){pasoU=-1},fuera(){dejar()},
    entra(ya){if(ya)return;dejar(true);llena=AN.tactil&&!full();if(llena)$('.v3full').click();vuelo=null;ponVista('real',true);ctl.enabled=false;$('.v3cam').value='libre';velA=vel;ponVel(1);if(!anda)ponAnda(true);sucio=true;pasoU=-1},
    sale(){ctl.enabled=true;if(llena&&full())$('.v3full').click();llena=false;if(velA)ponVel(velA);velA=null;sucio=true;pasoU=-1},
    plan:id=>F.eq.abierta(id,t),puente,color:k=>colores[k],salta(x){t=x;api.ponT(t,false);sucio=true;pasoU=-1;const ra=$('.v3ra');ra.value=t},
    /* ¿hay pasajeros cruzando esa puerta? */
    pasan(id){const d=PTA[id]||ESCL[id]||PSALA[id],f=ESCL[id]?1:0;return !!d&&F.enEscena(t).some(v=>{for(let k=0;k<v.N;k++)if(F.pos(v,k,t,o)&&o.m&&Math.abs(o.f-f)<.1&&Math.hypot(o.x-d.x,o.z-d.z)<3)return true;return false})},
    /* qué pasajeros usan ese lugar a esta hora: 'nal', 'int' o nada */
    uso(l){if(l.s==='P'){const v=F.enEscena(t).find(v=>!v.llega&&t<v.fin&&['19','20'].includes(v.a.psn));return v?api.puntaSala(t).tipo:null}if(l.s){const v=F.enEscena(t).find(v=>!v.llega&&t<v.fin&&v.a.psn===l.s);return v?v.a.tipo:null}const m=l.k&&/--(nal|int)/.exec(api.rutear(t).color[l.k]||'');return m?m[1]:null}});
  $('.v3cam2').onclick=()=>AN.pide();
  const pie=()=>AN.on||!!sigue&&ojo!==2;
  function dejar(callada){if(AN.sale()&&!callada){ponVista(modo==='est'?'todo':'real',true);camara('gen',true);pintaHud(true);return}if(!sigue)return;sigue=null;ctl.enabled=true;$('.v3seg').hidden=true;pin.visible=false;if(!callada){ponVista(modo==='est'?'todo':'real',true);camara('gen',true)}pintaHud(true)}
  $('.v3seg').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(a==='sale')dejar();if(a==='otro'){if(sigue.eq){sigue.q=((sigue.q||0)+1)%4;sigue.p=null;sucio=true;pintaHud(true)}else seguir(sigue.i)}if(a==='ojo'||a==='fuera'){const n=a==='ojo'?1:2;ojo=ojo===n?0:n;sigue.p=null;botOjo();sucio=true}};
  function botOjo(){$('.v3seg [data-a=ojo]').textContent=ojo===1?'🧍 Desde atrás':'👁 Sus ojos';$('.v3seg [data-a=fuera]').textContent=ojo===2?'🧍 Desde adentro':'🏢 Desde afuera'}
  /* señal sobre la persona que se acompaña desde afuera */
  const pin=new T.Sprite(new T.SpriteMaterial({depthTest:false,transparent:true,sizeAttenuation:false,toneMapped:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=96;const g=c.getContext('2d');g.fillStyle='#ffd21f';g.strokeStyle='#111827';g.lineWidth=7;g.beginPath();g.moveTo(48,90);g.lineTo(14,44);g.arc(48,38,34,Math.PI*.95,Math.PI*2.05);g.closePath();g.fill();g.stroke();g.fillStyle='#111827';g.beginPath();g.arc(48,38,12,0,7);g.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t})()}));pin.center.set(.5,.05);pin.scale.set(.052,.052,1);pin.renderOrder=12;pin.visible=false;E.S.add(pin);
  const pv=new T.Vector3(),mv=new T.Vector3();
  function camSigue(dt){const rv=sigue.eq,v=rv?null:F.V.find(x=>x.i===sigue.i),ok=rv?F.eq.pos(sigue.q||0,t,o):v&&F.pos(v,sigue.k,t,o);
    if(!ok){const vivos=v&&t<v.fin&&t>v.a.ini-6;if(vivos){let j=-1;for(let k=0;k<v.N;k++)if(F.pos(v,(k+sigue.k)%v.N,t,o)){j=(k+sigue.k)%v.N;break}if(j>=0){sigue.k=j;sigue.p=null;return}}dejar();return}
    const y=Y47+o.h+o.f*(DY+off),rap=anda?Math.max(1,vel*.8):1;
    if(!sigue.p)sigue.g=o.g;else{const d=Math.atan2(Math.sin(o.g-sigue.g),Math.cos(o.g-sigue.g));sigue.g+=d*(1-Math.exp(-dt*2.4*rap))}
    const g=sigue.g,s=Math.sin(g),c=Math.cos(g);
    if(ojo===2){const l=o.z<0?-1:1;if(!sigue.l||Math.abs(o.z)>4)sigue.l=l;pv.set(o.x-15,y+23,o.z+sigue.l*31);mv.set(o.x,y+1,o.z);pin.position.set(o.x,y+2,o.z)}else if(ojo){pv.set(o.x+s*.15,y+(o.sent?1.2:1.62),o.z+c*.15);mv.set(o.x+s*8,y+(o.sent?1:1.35),o.z+c*8)}else{const r=o.sent?-2.7:rv?3.9:3.1;pv.set(o.x-s*r+c*.7,y+2.25,o.z-c*r-s*.7);if(o.sent){pv.y=y+1.75;mv.set(o.x,y+.85,o.z)}else mv.set(o.x+s*2.5,y+1.25,o.z+c*2.5)}
    pin.visible=ojo===2;const q=sigue.p?1-Math.exp(-dt*(ojo===2?5:14)*rap):1;cam.position.lerp(pv,q);ctl.target.lerp(mv,q);sigue.p=1;cam.lookAt(ctl.target);sucio=true}

  /* ---- hora ---- */
  function ponVel(v){vel=v;$('.v3vel').value=v;guarda()}
  function ponAnda(a){const L=api.st().acc;if(a&&!L.length)a=false;const r=api.rango();if(a&&t>=r[1])t=r[0];anda=a;$('.v3play').textContent=a?'⏸':'▶';$('.v3play').setAttribute('aria-label',a?'Pausar':'Mover a los pasajeros');api.boton(a);if(!a)api.ponT(t,true);sucio=true}
  $('.v3play').onclick=()=>ponAnda(!anda);$('.v3vel').onchange=e=>ponVel(+e.target.value);
  $('.v3ra').oninput=e=>{t=+e.target.value;api.ponT(t,false);sucio=true;pintaHud()};$('.v3ra').onchange=()=>api.ponT(t,true);
  ponVel(vel);

  /* ---- puertas, tramos y salas según la app ---- */
  function estado(){const R=api.rutear(t),st=api.st(),dn=st.danos||{},paso=Math.floor(t/5)*5;
    const luz=(id,ab,col)=>{const p=E.puertas[id];if(id in AN.mias)ab=AN.mias[id];p.quiere=ab||AN.abre(id)?1:0;p.tira.material.color.set(dn[id]?colores.warn:ab?(col||colores.ok):'#c0392b')};
    const OP=F.eq,rv=F.revisiones(t),act=F.enEscena(t).filter(v=>!v.llega&&t<v.fin),est=modo==='est';
    /* solo el inspector cambia las puertas; una cerrada se abre un momento cuando él pasa con su equipo */
    const pasan=[];if(!(AN.on&&AN.rol==='ins'))for(let q=0;q<4;q++)if(OP.pos(q,t,o)&&o.m)pasan.push([o.x,o.z,o.f]);
    const dano=id=>dn[id]==='c'||dn[id]==='a',ver=(id,d,f)=>OP.abierta(id,t)||!dano(id)&&pasan.some(p=>Math.abs(p[2]-f)<.1&&Math.hypot(p[0]-d.x,p[1]-d.z)<1.5);
    for(const id in PTA){const em=id==='A18'||id==='A21',ab=OP.abierta(id,t);luz(id,ver(id,PTA[id],0));E.ponRot(id,id+(dn[id]?' ✕':st.man[id]?' ✋':''),dn[id]?colores.bad:ab?colores.ok:'#ffffff',dn[id]||ab?'#fff':em?'#b91c1c':'#1f2937')}
    for(const id in ESCL){const ab=OP.abierta(id,t),mal=R.escMal.includes(id),us=act.find(v=>v.cruza.includes(id)),c=deVar(R.escPor[id])||(us?colores[us.c]:colores.ok);luz(id,ver(id,ESCL[id],1),c);E.ponRot(id,id+(dn[id]?' ✕':''),mal||dn[id]?colores.bad:ab?c:'#ffffff',ab||mal||dn[id]?'#fff':'#1f2937')}
    for(const id in PPU)luz(id,puente(id),colores.ok);for(const id in SERV)luz(id,false);for(const id in EMER8)E.puertas[id].quiere=AN.mias[id]||AN.abre(id)?1:0;
    for(const id in LIBRES)luz(id,true); /* puertas de paso que la app no maneja */
    for(const r of rv)if(!r.nodos&&r.fase(t)<2){const id=api.PRSALA[r.k];luz(id,ver(id,ESCL[id],1),colores.warn);E.ponRot(id,id,colores.warn,'#fff')}
    /* sala C7/B7: puertas de embarque A (19) y B (20), con el nombre según la configuración, y costados de los portales */
    const pu=api.puntaSala(t),enRev=F.R.find(r=>r.k==='P'&&t>=r.t0&&t<r.listo),cE=colores[pu.tipo+'E'];
    for(const [id,l] of [['PA','A'],['PB','B']]){const ab=OP.abierta(id,t),n=(pu.tipo==='nal'?'C7':'B7')+l;luz(id,ver(id,PSALA[id],0),cE);E.ponSala(id,enRev?'EN REVISIÓN':n,enRev?'#b45309':null);E.ponRot(id,n,ab?cE:'#ffffff',ab?'#fff':'#1f2937')}
    for(const k in E.zonas){const z=E.zonas[k];let c=null;if(k[0]==='S'){const v=act.find(v=>v.a.psn===k.slice(1));if(v)c=colores[v.c]}else c=deVar(R.color[k]);if(est){const q=rv.find(q=>q.nodos?q.nodos.includes(k):k===(q.k==='P'?'H':'S'+q.k));c=q?q.fase(t)<2?colores.warn:colores.ok:null}z.visible=!!c&&vista!=='real';if(c)z.material.color.set(c)}
    for(const k in SALA){const L=est?[]:act.filter(v=>k==='P'?['19','20'].includes(v.a.psn):v.a.psn===k),n=[...new Set(L.map(v=>api.sala(v.a)))],P=api.PSN[k],libre=k==='P'?'Sala C7 / B7':[P.nal,P.int].filter(Boolean).join(' / '),txt=n.length?k==='P'?'Sala '+n[0].slice(0,2):(n.length>1?n.map(x=>x.slice(0,3)).join(' '):n[0]):libre;
      const rk=F.R.find(r=>r.k===k&&t>=r.t0&&t<Math.max(r.listo+2,r.t1));if(rk){const ya=t>=rk.listo;E.ponSala(k,ya?rk.pasa:'EN REVISIÓN',ya?null:'#b45309');E.ponRot('S'+k,ya?rk.pasa+' ✓ lista':'En revisión',ya?colores.ok:'#b45309','#fff',undefined,1)}
      else E.ponSala(k,k==='P'?(pu.tipo==='nal'?'C7A · C7B':'B7A · B7B'):n.length?n[0]:libre);if(!rk)E.ponRot('S'+k,txt,n.length?colores[L[0].c]:'#ffffff',n.length?'#fff':'#475569',undefined,n.length?1.1:.72)}
    /* avión en cada posición */
    for(const p in PUENTE){const v=api.avion(p,t);const x=v&&F.V.find(q=>q.i===v.i);E.ponRot('P'+p,p,x&&!est?'#0f172a':'#ffffff',x&&!est?'#fff':'#64748b',est?undefined:x?x.nom:'libre')}
    pasoU=paso}

  /* ---- aviones, equipos y personal de plataforma ---- */
  function plataforma(){EQ.empieza();for(const p in PUENTE){const v=modo==='est'?null:api.avion(p,t),x=v&&F.V.find(q=>q.i===v.i);const g=E.ponAvion(p,x?{ancho:x.ancho,al:x.al,tipo:tipoDe(x.a.v,x.ancho)}:null,v?v.entra:0);PL.pinta(p,x?v:null,g,t);
      const b=modo!=='est'&&F.enEscena(t).some(q=>!q.llega&&t<q.fin&&q.a.bus&&q.a.psn===p);if(b){const q=PUENTE[p],e=q.fijo[q.fijo.length-1];EQ.pon('bus',e[0]+q.esc[0]*2.35,e[1]+q.esc[1]*2.35,q.esc[1],-q.esc[0])}}EQ.termina()}
  /* ---- gente ---- */
  let natural=true,dentroE=false;
  /* adentro del edificio todo es sólido; desde afuera manda la transparencia elegida */
  function transparencia(){const p=cam.position,d=p.y<Y47+DY+4.3&&p.y>Y47-1&&p.x>-1&&p.x<LARGO+4&&Math.abs(p.z)<19.2;dentroE=d;E.CA.C.visible=vista==='real'&&!(d&&!(sigue&&ojo===2));const oc=vista!=='real'||d&&!(sigue&&ojo===2)||pie();if(ctrl.hidden!==oc)ctrl.hidden=oc;const k=vista!=='real'?0:sigue&&ojo===2?Math.max(.85,trans/100):trans/100;E.CA.ponTrans(vista==='real'&&(d||pie())?1:k);E.ponPisos(vista==='real'&&!d&&!pie()?k:0);natural=vista==='real'&&(d||k<.3||pie());for(const k in E.rot)if(vista==='real'&&k[0]==='P'&&!PSALA[k])E.rot[k].material.opacity=1;E.letras.visible=vista!=='real'||!d&&!sigue&&!AN.on}
  let somT=-1,somN=0;
  function sombras(){if(!render.shadowMap.enabled)return;somN++;if(Math.abs(t-somT)<1e-4&&!sucioS)return;if(dentroE&&somN%30)return;if(movil&&anda&&somN%3)return;somT=t;sucioS=false;render.shadowMap.needsUpdate=true}
  let sucioS=true;
  function gente(){const rvs=F.revisiones(t),lim=vista==='470'?.55:vista==='870'?.45:-1;G.empieza(off,vista==='470'?f=>f<lim:vista==='870'?f=>f>lim:()=>true,cam);
    plataforma();AN.dibuja();let g=null;for(let q=0;q<4;q++)if(!(AN.on&&AN.rol==='ins')&&F.eq.pos(q,t,o)&&!(ojo===1&&sigue&&sigue.eq&&(sigue.q||0)===q)){G.ponE(EQUIPO[q][0],o,{...EQUIPO[q][1],baja:q===3&&rvs.some(r=>r.fase(t)===1),q:1e7+q});if(q===2)g=[o.x,o.z,o.f,o.g];if(q===3&&g)E.ponCorrea(0,g,[o.x,o.z,o.f,o.g],off)}
    if(modo!=='est')for(const v of F.enEscena(t)){const col=colores[v.c];for(let k=0;k<v.N;k++)if(F.pos(v,k,AN.hora(v,k,t),o)&&!(ojo===1&&sigue&&sigue.i===v.i&&sigue.k===k)){AN.trata(v,k,o);G.pon(o,v.semilla,k,col,v.i,natural)}}E.correas(1);G.ms.opacity=vista==='real'?.6:.25;G.termina()}

  /* ---- textos ---- */
  function pintaHud(ya){if(!F.eq)F.arma();$('.v3h').textContent=api.hhmm(Math.floor(t));const ra=$('.v3ra');if(document.activeElement!==ra||anda)ra.value=t;const n=performance.now();if(!ya&&n-hud<400)return;hud=n;
    const r=api.rango();ra.min=r[0];ra.max=r[1];const R=api.rutear(t),L=F.enEscena(t).filter(v=>v.remoto?t<v.fin:true);
    const RV=F.revisiones(t),S=modo==='est'?[]:L.map(v=>({v,...(v.remoto?{ya:0,va:0}:F.cuenta(v,t))})).filter(x=>x.v.remoto||x.va||t<x.v.fin);
    const quepasa=x=>{const v=x.v;if(v.remoto)return 'llega remoto, en bus';if(v.llega){const q=v.tr[Math.max(0,Math.min(v.tr.length-1,Math.floor(t/5)-Math.floor(v.a.ini/5)))];if(q&&!q.ok&&t<v.fin)return q.aun?'esperan a que abran las puertas':'sin camino: esperan en el puente';return `${x.ya} de ${v.N} ya salieron`}
      if(v.roto)return `detenidos en ${v.roto} dañada`;if(v.sinCam)return 'sin camino al puente';return t<v.iniAb?`${x.va} de ${v.N} en la sala`:`${x.ya} de ${v.N} a bordo${v.a.bus?' del bus':''}`};
    const f=$('.v3f');
    /* los botones se conservan entre un cuadro y otro: si se rehicieran, el toque del dedo se perdería */
    const hay=new Set([...S.map(x=>String(x.v.i)),'eq',...RV.map(r=>'r'+F.R.indexOf(r))]);for(const b of [...f.children])if(!hay.has(b.dataset.i))b.remove();
    for(const e of [...f.querySelectorAll('.v3n')])e.remove();
    const hz=F.eq.hace(t),nomP=id=>id==='PA'?api.puntaSala(t).tipo==='nal'?'C7A':'B7A':id==='PB'?api.puntaSala(t).tipo==='nal'?'C7B':'B7B':id,que=!hz?'espera el próximo cambio':hz.id?hz.va?`va a ${hz.ab?'abrir':'cerrar'} ${nomP(hz.id)}`:`${hz.ab?'abre':'cierra'} ${nomP(hz.id)}`:`${hz.va?'va a revisar':'revisa'} ${hz.proc.bloque?'el bloque central':hz.proc.nodos?'el pasillo':'la sala '+hz.proc.pasa}`;
    const chip=(id,cab,tx,al,k)=>{let b=[...f.children].find(e=>e.dataset.i===id);if(!b){b=document.createElement('button');b.type='button';b.dataset.i=id;b.title=al;b.style.setProperty('--c','var(--warn)');b.innerHTML=`${cab}<small></small>`}if(f.children[k]!==b)f.insertBefore(b,f.children[k]||null);if(b.lastChild.textContent!==tx)b.lastChild.textContent=tx;return b};
    chip('eq','<b>🦮 Inspector y seguridad</b>',que,'Acompañar al inspector',0).classList.toggle('on',!!sigue?.eq);
    RV.forEach((r,k)=>{const q=r.fase(t),mio=hz&&(hz.proc===r||hz.id&&[...r.cierra,...r.abre].some(x=>x.id===hz.id));chip('r'+F.R.indexOf(r),r.bloque?`<b>Bloque central</b> ${esc(r.pasa)}`:`<b>${r.nodos?'Pasillo':'Cambio de sala'}</b> ${esc(r.de)} → ${esc(r.pasa)}`,q===0?mio?'cierra las puertas anteriores':'espera al inspector':q===1?`en revisión · termina a las ${api.hhmm(Math.ceil(r.listo))}`:q===2?'revisado; faltan puertas por abrir':'listo, con el camino habilitado','Acompañar al inspector',k+1)});
    if(!S.length&&!RV.length){const n=modo==='est'&&F.R.filter(r=>r.desde>t).sort((a,b)=>a.desde-b.desde)[0];f.insertAdjacentHTML('beforeend',`<span class="v3n">${modo!=='est'?'No hay vuelos a esta hora':n?`Nada en esterilización. Sigue ${esc(n.de)} ${n.bloque?'·':'→'} ${esc(n.pasa)}, a las ${api.hhmm(n.t0)}`:F.R.length?'No quedan procesos de esterilización hoy':'Este día no tiene procesos de esterilización'}</span>`)};
    S.forEach((x,k)=>{const a=x.v.a,q=quepasa(x),id=[x.v.i,x.v.c,a.psn,x.v.nom].join('|');let b=[...f.children].find(e=>e.dataset.i===String(x.v.i));
      if(!b||b._id!==id){const n=document.createElement('button');n.type='button';n.dataset.i=x.v.i;n._id=id;n.title='Acompañar a un pasajero';n.style.setProperty('--c',`var(--${x.v.c})`);n.innerHTML=`<b>${x.v.llega?'🛬':'🛫'} ${esc(a.psn)}${x.v.llega?'':' · '+esc(api.sala(a))}</b> ${esc(x.v.nom)}<small></small>`;if(b)b.replaceWith(n);b=n}
      const kk=k+RV.length+1;if(f.children[kk]!==b)f.insertBefore(b,f.children[kk]||null);const m=b.lastChild;if(m.textContent!==q)m.textContent=q;b.classList.toggle('mal',/sin camino|detenidos/.test(q));b.classList.toggle('on',!!sigue&&sigue.i===x.v.i)});
    $('.v3seg [data-a=otro]').textContent=sigue?.eq?'Otro del equipo':'Otro pasajero';
    if(sigue?.eq)$('.v3seg span').textContent=sigue.q?`${EQUIPO[sigue.q][2]} · el inspector ${que}`:`Inspector · ${que}`;
    else if(sigue){const x=S.find(q=>q.v.i===sigue.i);if(x)$('.v3seg span').textContent=`${x.v.llega?'Desembarca':'Embarca'} · ${x.v.nom} · ${x.v.a.tipo==='int'?'internacional':'nacional'}`}
    /* avisos */
    const tardes=RV.filter(r=>r.tarde>.5&&t>=r.t1&&t<r.hasta).map(r=>r.bloque?`El ${r.que} todavía está en revisión y ya empezó el ${r.tras?'siguiente':'primer'} vuelo.`:r.nodos?`El pasillo (${r.que}) todavía está en revisión y ya hay un vuelo que lo usa.`:`La sala ${r.pasa} todavía está en revisión: los pasajeros entran desde las ${api.hhmm(Math.ceil(r.hasta))}.`),al=modo==='est'?tardes:[...tardes,...R.mezcla,...R.rutas.filter(x=>!x.ok).map(x=>`La ${x.a.psn} no tiene camino sin cruzarse: ${x.a.acc==='des'?'los pasajeros esperan en el puente':'el embarque no puede salir'}.`),...R.escMal.map(e=>(api.st().danos||{})[e]?`Esclusa ${e} dañada: un embarque la necesita.`:`Esclusa ${e} en conflicto: un embarque la pide abierta y otro cerrada.`)];
    const ca=$('.v3al');ca.hidden=!al.length;const ha=al.map(x=>`<div>⚠ ${esc(x)}</div>`).join('');if(ca._h!==ha){ca._h=ha;ca.innerHTML=ha}
    /* seguimiento debajo del modelo */
    const tot={nalD:0,nalE:0,intD:0,intE:0};for(const v of F.V){if(v.remoto||t<v.a.ini-8)continue;const x=S.find(q=>q.v===v);tot[v.c]+=x?x.ya:F.cuenta(v,t).ya}
    const prox=api.proximo(t),va={nal:0,int:0};for(const x of S)va[x.v.a.tipo]+=x.va;const P=(t1,n,c)=>`<div class="v3k" style="--c:var(--${c})"><b>${n.toLocaleString('es-CO')}</b><span>${t1}</span></div>`;
    const hi=[`<div class="v3ks">${P('nacionales que ya desembarcaron',tot.nalD,'nalD')}${P('nacionales que ya embarcaron',tot.nalE,'nalE')}${P('internacionales que ya llegaron a migración',tot.intD,'intD')}${P('internacionales que ya embarcaron',tot.intE,'intE')}</div>`,`<p><b>Ahora en los pasillos y salas:</b> ${va.nal} nacionales y ${va.int} internacionales.</p>`,`<p><b>Próximo cambio de puertas:</b> ${prox?`${api.hhmm(prox.t)} · ${[prox.abre.length?'abrir '+prox.abre.join(', '):'',prox.cierra.length?'cerrar '+prox.cierra.join(', '):''].filter(Boolean).join(' · ')} <button type="button" class="btn suave v3ir" data-t="${prox.t}">Ver ese momento</button>`:'no hay más cambios en el día.'}</p>`,F.R.length?`<details class="v3cs"><summary><b>Procesos de esterilización del día: ${F.R.length}</b></summary><ul>${F.R.map((r,j)=>`<li><button type="button" class="btn suave v3rv" data-r="${j}">Ver</button><span><b>${api.hhmm(r.t0)} · ${esc(r.de)} → ${esc(r.pasa)}</b> ${r.nodos?'Listo':'Lista'} a las ${api.hhmm(Math.ceil(r.hasta))}${r.tarde>.5?`, <b class="tar">${Math.ceil(r.tarde)} min después de la hora de ingreso</b>`:`; el ingreso es a las ${api.hhmm(r.t1)}`}</span></li>`).join('')}</ul></details>`:'<p>No hay cambios de sala entre nacional e internacional en estos vuelos.</p>'];
    const inf=$('.v3inf');if(!inf.children.length)inf.innerHTML='<div></div>'.repeat(4);hi.forEach((q,k)=>{const e=inf.children[k];if(e._h!==q){const ab=e.querySelector('details')?.open;e._h=q;e.innerHTML=q;if(ab)e.querySelector('details').open=true}})}
  $('.v3f').onclick=e=>{const b=e.target.closest('button');if(b)b.dataset.i==='eq'?seguirEq():b.dataset.i[0]==='r'?seguirRev(+b.dataset.i.slice(1)):seguir(+b.dataset.i)};
  $('.v3inf').onclick=e=>{const rb=e.target.closest('.v3rv');if(rb){t=F.R[+rb.dataset.r].desde;api.ponT(t,true);seguirRev(+rb.dataset.r);marco.scrollIntoView({block:'center',behavior:'smooth'});return}const b=e.target.closest('.v3ir');if(b){t=+b.dataset.t-.4;api.ponT(t,true);if(!anda)ponAnda(true);sucio=true;pintaHud(true)}};

  /* ---- tocar una puerta o un pasajero ---- */
  const ray=new T.Raycaster(),pt=new T.Vector2();let bajo=null;
  cv.addEventListener('pointerdown',e=>{bajo=[e.clientX,e.clientY,performance.now(),e.isPrimary]});
  cv.addEventListener('pointerup',e=>{if(!bajo||!bajo[3]||sigue||AN.on||Math.hypot(e.clientX-bajo[0],e.clientY-bajo[1])>7||performance.now()-bajo[2]>500)return;const r=cv.getBoundingClientRect();pt.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);
    /* rótulos y pasajeros se buscan por cercanía en la pantalla, que con el dedo es más fácil de acertar */
    const p=new T.Vector3();let mejor=null;
    if(E.letras.visible)for(const k in E.rot){const s=E.rot[k];if(!s.visible||!PTA[k]||s.userData.tapa)continue;p.copy(s.position).project(cam);const dx=(p.x-pt.x)*r.width/2+s.userData.dx,dy=(p.y-pt.y)*r.height/2+s.userData.dy,d=Math.hypot(dx,dy);if(p.z<1&&Math.abs(dx)<30&&Math.abs(dy)<20&&(!mejor||d<mejor.d))mejor={d,k}}
    if(mejor){toca(mejor.k);return}
    let g=null;const A=G.px;for(let n=0;n<G.n;n++){p.set(A[n*3],A[n*3+1]+1.1,A[n*3+2]).project(cam);const d=Math.hypot((p.x-pt.x)*r.width/2,(p.y-pt.y)*r.height/2);if(p.z<1&&d<20&&(!g||p.z<g.z-.0005||d<g.d&&p.z<g.z+.0005))g={d,z:p.z,q:G.quien[n]}}
    if(g&&g.q>=1e7){seguirEq(g.q-1e7);return}
    if(g){seguir(Math.floor(g.q/1000),g.q%1000);return}
    ray.setFromCamera(pt,cam);const cj=Object.values(E.puertas).filter(q=>q.G.visible).map(q=>q.caja),x=ray.intersectObjects(cj)[0];if(x&&PTA[x.object.userData.puerta])toca(x.object.userData.puerta)});

  /* el aviso de la página no se ve en pantalla completa: si sale uno, se vuelve a la página */
  function toca(id){api.ciclar(id);if(full()&&!document.getElementById('aviso').hidden)$('.v3full').click()}

  /* ---- pantalla completa ---- */
  const full=()=>document.fullscreenElement===marco||marco.classList.contains('v3todo');
  $('.v3full').onclick=()=>{if(full()){if(document.fullscreenElement)document.exitFullscreen();marco.classList.remove('v3todo')}else if(marco.requestFullscreen)marco.requestFullscreen().catch(()=>marco.classList.add('v3todo'));else marco.classList.add('v3todo');setTimeout(mide,60)};
  document.addEventListener('fullscreenchange',()=>setTimeout(mide,60));
  function mide(){const w=marco.clientWidth,h=marco.clientHeight;if(!w||!h||w===W&&h===H)return;const antes=alto();W=w;H=h;render.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();sucio=true;if(antes!==alto()&&['gen','planta'].includes(camK))camara(camK,false)}
  new ResizeObserver(mide).observe(marco);let enPant=true;new IntersectionObserver(x=>{enPant=x[0].isIntersecting;sucio=true}).observe(marco);

  /* ---- rótulos: si dos se montan en la pantalla, el segundo se corre; si no hay lugar cerca, se esconde ---- */
  const pr3=new T.Vector3();
  function acomoda(){const f=H/(2*Math.tan(cam.fov*Math.PI/360)),L=[],P=[];
    const peso=k=>PSALA[k]?0:PTA[k]||ESCL[k]?1:k[0]==='P'?2:k[0]==='S'?3:4;
    for(const k in E.rot){const s=E.rot[k];if(!s.visible)continue;pr3.copy(s.position).project(cam);if(pr3.z>1)continue;L.push({k,s,x:pr3.x*W/2,y:pr3.y*H/2,w:s.scale.x*f,h:s.scale.y*f,p:peso(k),z:pr3.z})}
    L.sort((a,b)=>a.p-b.p||a.z-b.z);
    for(const q of L){const {w,h}=q;let ok=null;for(const [i,j] of [[0,0],[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1],[0,2],[0,-2]]){const dx=i*(w*.75+4),dy=j*(h*.8+3),x=q.x+dx,y=q.y+dy;if(!P.some(r=>Math.abs(r.x-x)<(r.w+w)/2-1&&Math.abs(r.y-y)<(r.h+h)/2-1)){ok=[dx,dy,x,y];break}}
      q.s.userData.tapa=!ok;const [dx,dy,x,y]=ok||[1e5,0,0,0];q.s.userData.dx=dx;q.s.userData.dy=dy;q.s.center.set(.5-dx/w,.5-dy/h);if(ok)P.push({x,y,w,h})}}

  /* ---- cuadro a cuadro: solo se dibuja si algo cambió ---- */
  let lentos=0;
  function cuadro(ms){requestAnimationFrame(cuadro);const dt=Math.min(.1,(ms-ult)/1000);ult=ms;if(!visible||!enPant||document.hidden||!caja.offsetParent)return;paso(dt);
    if(anda){if(dt>.05)lentos++;else lentos=Math.max(0,lentos-.5);if(lentos>40&&pr>.8){pr=Math.max(.8,pr*.8);render.setPixelRatio(pr);render.setSize(W,H,false);lentos=0;if(pr<1&&render.shadowMap.enabled){render.shadowMap.enabled=false;E.sol.castShadow=false}}}}
  function paso(dt){let nuevo=sucio;
    if(anda){t+=dt*vel/60;const r=api.rango();if(t>=r[1]){t=r[1];ponAnda(false)}
      /* en esterilización se salta de un proceso al siguiente */
if(modo==='est'&&anda){const n=F.eq.salta(t);if(n===null)ponAnda(false);else if(n>t){t=n;pasoU=-1;if(sigue)sigue.p=null}}nuevo=true}
    if(F.arma()){pasoU=-1;nuevo=true}
    if(vuelo){vuelo.k=Math.min(1,vuelo.k+dt/.9);const k=vuelo.k*vuelo.k*(3-2*vuelo.k);cam.position.lerpVectors(vuelo.p0,vuelo.p1,k);ctl.target.lerpVectors(vuelo.m0,vuelo.m1,k);cam.lookAt(ctl.target);if(vuelo.k>=1)vuelo=null;nuevo=true}
    if(AN.on)AN.paso(dt);else if(sigue)camSigue(dt);else if(!vuelo)ctl.update();
    if(E.mueve(dt*(anda?Math.max(1,Math.min(6,vel/4)):1)))nuevo=true;
    if(!nuevo&&!sucio)return;sucio=false;
    const p=Math.floor(t/5)*5;if(p!==pasoU||anda){if(p!==pasoU)api.ponT(t,false);if(p!==pasoU||performance.now()-(estado.u||0)>250){estado.u=performance.now();estado()}}else estado();
    E.hora(t);transparencia();gente();sombras();if(E.letras.visible){cam.updateMatrixWorld();acomoda()}render.render(E.S,cam);pintaHud()}
  mide();ponVista(vista,true);camara('gen',false);cam.position.copy(vuelo.p1);ctl.target.copy(vuelo.m1);vuelo=null;G.listo=()=>{sucio=true};requestAnimationFrame(cuadro);

  return {sync(){const s=api.st().t;if(Math.floor(s)!==Math.floor(t)&&!anda)t=s;else if(anda&&Math.abs(s-t)>1)t=s;sucio=true;pasoU=-1;pintaHud(true)},tema(){leeColores();sucio=true;pasoU=-1},modo(m){if(m===modo)return;F.arma();modo=m;dejar(true);$('.v3inf').hidden=m==='est';$('.v3ley').hidden=m==='est';if(m==='est'&&vel>5)ponVel(5);sucio=true;pasoU=-1;$('.v3f').innerHTML='';ponVista(m==='est'?'todo':'real',true);camara('gen',false);pintaHud(true);mide()},
    /* proceso n del día: lo muestra desde que el equipo va llegando */
    proceso(k){F.arma();const j=F.R.findIndex(r=>r.id===k);if(j<0)return;t=F.R[j].desde;api.ponT(t,true);seguirRev(j)},
    orden(){F.arma();return F.eq},ver(v){visible=v;if(!v&&anda)ponAnda(false);sucio=true;if(v)setTimeout(mide,30)},play(){ponAnda(!anda)},anda:()=>anda,
    /* para las pruebas */ prueba:{AN,EQ,PL,set trans(x){trans=x;sucio=true},set ojo(x){ojo=x;if(sigue)sigue.p=null;sucio=true},SALA,api,PUESTO,F,E,G,cam,ctl,render,camara,ponVista,seguir,seguirEq,seguirRev,paso,ponT(x){t=x;sucio=true;pasoU=-1},get t(){return t},o}}
}
window.SG3D={crea};
