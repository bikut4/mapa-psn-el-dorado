/* ===================== v29: MAPA REAL ===================== */
const GEO=/*@geo_mapa@*/;
const SC=GEO.S,CIRC=40075016.686;
window.__lay={};
const LAY={rw:true,twy:true,ap:true,bld:true,ocu:true,spot:false,pos:true,lbl:true,lines:true,pills:true,fluido:true};
window.__lay=LAY;
const PKEY='psn_v29_prefs',TWKEY='psn_v29_twy';
const PR={geo:true,bg:'sat',op:100,dx:0,dy:0};
try{const s=JSON.parse(localStorage.getItem(PKEY)||'{}');Object.assign(PR,s);if(s.lay)Object.assign(LAY,s.lay);}catch(e){}
const savePR=()=>{try{localStorage.setItem(PKEY,JSON.stringify({geo:!!window.__geoOn,bg:PR.bg,op:PR.op,dx:PR.dx,dy:PR.dy,lay:LAY}));}catch(e){}};
const DEFV=GEO.netv||1;
let TAXI=JSON.parse(JSON.stringify(GEO.taxi)),BLDG=JSON.parse(JSON.stringify(GEO.blds||[]));
window.__netUpd=0;
function loadShapes(key,def){
  try{
    const raw=localStorage.getItem(key);if(!raw)return JSON.parse(JSON.stringify(def));
    const s=JSON.parse(raw);
    const items=Array.isArray(s)?s:(s&&Array.isArray(s.items)?s.items:null);
    const v=Array.isArray(s)?0:(s&&s.v)||0;
    if(!items||!items.length)return JSON.parse(JSON.stringify(def));
    if(v!==DEFV){
      try{localStorage.setItem(key+'_prev',raw);}catch(e){}
      window.__netUpd++;
      return JSON.parse(JSON.stringify(def));
    }
    return items.filter(x=>x&&Array.isArray(x.pts));
  }catch(e){return JSON.parse(JSON.stringify(def));}
}
TAXI=loadShapes('psn_v31_twy',GEO.taxi);
BLDG=loadShapes('psn_v31_blds',GEO.blds||[]);
const saveShapes=(key,arr)=>{try{localStorage.setItem(key,JSON.stringify({v:DEFV,items:arr}));__touch();}catch(e){toast('No se pudo guardar en este navegador.',true);}};
const saveTwy=()=>saveShapes('psn_v31_twy',TAXI);
const saveBld=()=>saveShapes('psn_v31_blds',BLDG);
const ll2w=(lat,lon)=>({x:((lon-GEO.lon0)*GEO.KX-GEO.EMIN)*SC,y:(GEO.NMAX-(lat-GEO.lat0)*GEO.KY)*SC});
const w2ll=(x,y)=>({lat:GEO.lat0+(GEO.NMAX-y/SC)/GEO.KY,lon:GEO.lon0+(x/SC+GEO.EMIN)/GEO.KX});

const GZ={
  norte:id=>/^\d+$/.test(id)&&+id>=11&&+id<=24,
  espin_norte:id=>/^\d+$/.test(id)&&+id>=26&&+id<=61,
  rem_norte:id=>/^\d+$/.test(id)&&+id>=62&&+id<=68,
  sur:id=>/^\d+$/.test(id)&&+id>=71&&+id<=89,
  rem_sur:id=>/^\d+$/.test(id)&&+id>=101&&+id<=107,
  t2:id=>/^F\d+$/.test(id),
  carga:id=>/^E/.test(id),
  manto:id=>/^G[2-9]$/.test(id),
  recinto:id=>id==='G1'
};
function geoZoneRect(key){
  const f=GZ[key];if(!f)return null;
  let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;
  for(const id of IDS){if(!L[id]||!f(id))continue;x1=Math.min(x1,L[id].x);x2=Math.max(x2,L[id].x);y1=Math.min(y1,L[id].y);y2=Math.max(y2,L[id].y);}
  if(x1>x2)return null;const pad=110;
  return{x:x1-pad,y:y1-pad,w:x2-x1+2*pad,h:y2-y1+2*pad};
}
function zrect(key){return window.__geoOn?geoZoneRect(key):ZONES.find(z=>z.key===key);}

/* ---- capas vectoriales ---- */
const APR={},APS={};window.__apr=APR;window.__aps=APS;
let geoBuilt=false;
function buildGeo(){
  if(geoBuilt)return;geoBuilt=true;
  const ga=$('g-apron');
  for(const id of IDS){const p=GEO.pos[id];if(!p||/^E15[A-D]$/.test(id))continue;
    APR[id]=S('circle',{cx:p.x,cy:p.y,r:38*SC,class:/^E/.test(id)?'ap-c':isRemotePos(id)?'ap-r':'ap-t'},ga);
    APS[id]=S('circle',{cx:p.x,cy:p.y,r:44*SC,class:'ap-sel',style:'display:none'},$('g-apsel'));}
  const gr=$('g-rw');
  for(const [a,b,nm] of [['14L','32R','PISTA 14L / 32R'],['14R','32L','PISTA 14R / 32L']]){
    const A=GEO.rw[a],B=GEO.rw[b];
    S('line',{x1:A[0],y1:A[1],x2:B[0],y2:B[1],class:'rw-body','stroke-width':45*SC},gr);
    S('line',{x1:A[0],y1:A[1],x2:B[0],y2:B[1],class:'rw-cl'},gr);
    const ang=Math.atan2(B[1]-A[1],B[0]-A[0]),ux=Math.cos(ang),uy=Math.sin(ang),deg=ang*180/Math.PI;
    const lab=(P,txt,sgn)=>{const x=P[0]+ux*sgn*190,y=P[1]+uy*sgn*190;
      const tt=S('text',{x,y,class:'rw-num',transform:`rotate(${deg+(sgn<0?180:0)} ${x} ${y})`},gr);tt.textContent=txt;};
    lab(A,a,1);lab(B,b,-1);
    const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
    const nt=S('text',{x:mx,y:my-70,class:'rw-name',transform:`rotate(${deg} ${mx} ${my-70})`},gr);nt.textContent=nm+' · 3.800 m';
  }
  const gs=$('g-spot');
  for(const s of GEO.spots){
    S('path',{d:'M0 -12 L12 0 L0 12 L-12 0 Z',transform:`translate(${s.x} ${s.y})`,class:'spot-d'},gs);
    const tt=S('text',{x:s.x,y:s.y-20,class:'spot-t'},gs);tt.textContent='SPOT '+s.id;
  }
  const nl=document.createElementNS(NS,'g');
  for(const id of IDS){if(!nodes[id]||!GEO.pos[id]||!GEO.pos[id].est)continue;
    const tt=S('text',{class:'estlb',y:nodes[id].s/2+(nodes[id].isRem?41:29)},nodes[id].g);tt.textContent='ubic. aprox.';}
  drawTwy();drawBld();
}
function drawTwy(){
  const g=$('g-twy');g.replaceChildren();
  for(const tw of TAXI){
    if(!tw.pts||tw.pts.length<2)continue;
    const d=tw.pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ');
    const sel=FE.kind==='twy'&&TAXI[FE.idx]===tw;
    S('path',{d,class:'twy-body'+(sel?' tsel':''),'stroke-width':(tw.w||23)*SC},g);
    S('path',{d,class:'twy-cl'},g);
    if(tw.pts.length>=2&&tw.name&&!/^Plataforma \d+$/.test(tw.name)){
      const a=tw.pts[0],b=tw.pts[tw.pts.length-1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,ang=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
      const tt=S('text',{x:mx,y:my-((tw.w||23)*SC)/2-14,class:'twy-name',transform:`rotate(${ang} ${mx} ${my-((tw.w||23)*SC)/2-14})`},g);tt.textContent=tw.name||'';
    }
  }
}
let twyEdit=null;
function renderTwyEdit(){
  const g=$('g-twyedit');g.replaceChildren();
  if(twyEdit==null||!TAXI[twyEdit]||!window.__geoOn)return;
  const tw=TAXI[twyEdit],r=15/cam.k;
  const startDrag=(i,ev)=>{
    const mv=e=>{tw.pts[i]=[Math.round(cam.cx+(e.clientX-vw()/2)/cam.k),Math.round(cam.cy+(e.clientY-vh()/2)/cam.k)];drawTwy();renderTwyEdit();};
    const up=()=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);saveTwy();};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);
  };
  for(let i=0;i<tw.pts.length-1;i++){
    const mx=(tw.pts[i][0]+tw.pts[i+1][0])/2,my=(tw.pts[i][1]+tw.pts[i+1][1])/2;
    const m=S('circle',{cx:mx,cy:my,r:r*.65,class:'th-mid'},g);
    m.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();tw.pts.splice(i+1,0,[Math.round(mx),Math.round(my)]);startDrag(i+1,e);});
  }
  tw.pts.forEach((p,i)=>{
    const c=S('circle',{cx:p[0],cy:p[1],r,class:'th-pt'},g);
    c.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();startDrag(i,e);});
    c.addEventListener('dblclick',()=>{if(tw.pts.length>2){tw.pts.splice(i,1);saveTwy();drawTwy();renderTwyEdit();}});
  });
}
function renderTwyList(){
  const box=$('twyList');box.replaceChildren();
  TAXI.forEach((tw,i)=>{
    const row=document.createElement('div');row.className='twy-row';
    const nm=document.createElement('input');nm.value=tw.name||'';nm.placeholder='Nombre (ej. A, B…)';nm.oninput=()=>{tw.name=nm.value;saveTwy();drawTwy();};
    const w=document.createElement('input');w.type='number';w.value=tw.w||23;w.title='Ancho en metros';w.oninput=()=>{tw.w=Math.max(5,+w.value||23);saveTwy();drawTwy();};
    const ed=document.createElement('button');ed.textContent='✎ puntos';ed.className=twyEdit===i?'on':'';
    ed.onclick=()=>{twyEdit=twyEdit===i?null:i;renderTwyList();renderTwyEdit();};
    const del=document.createElement('button');del.textContent='🗑';del.title='Borrar calle';
    del.onclick=()=>{if(!confirm('¿Borrar la calle «'+(tw.name||'sin nombre')+'»?'))return;TAXI.splice(i,1);if(twyEdit===i)twyEdit=null;else if(twyEdit>i)twyEdit--;saveTwy();drawTwy();renderTwyList();renderTwyEdit();};
    row.append(nm,w,ed,del);box.append(row);
  });
  if(!TAXI.length)box.innerHTML='<small class="lp-note">No hay calles dibujadas. Pulsa «+ Nueva calle».</small>';
}
$('twyAdd').onclick=()=>{
  const c=cam,d=250;TAXI.push({id:'TWY-'+Date.now(),name:'Nueva calle',w:23,pts:[[Math.round(c.cx-d),Math.round(c.cy)],[Math.round(c.cx+d),Math.round(c.cy)]]});
  twyEdit=TAXI.length-1;saveTwy();drawTwy();renderTwyList();renderTwyEdit();
};
$('twyReset').onclick=()=>{if(!confirm('¿Volver al trazado de referencia de las calles de rodaje?'))return;TAXI=JSON.parse(JSON.stringify(GEO.taxi));twyEdit=null;saveTwy();drawTwy();renderTwyList();renderTwyEdit();};

/* ---- fondo (teselas) ----
   v75: las teselas son imágenes HTML en #tileLayer, fuera del SVG.  La capa se mueve
   con una sola transformación, que el navegador resuelve en la tarjeta gráfica; antes
   cada movimiento del mapa obligaba a reescalar las 35 imágenes dentro del SVG. */
const tileG=$('tileLayer');
window.__tileCam=function(cw,ch){
  if(!window.__geoOn||PR.bg==='none')return;
  const k=cam.k;
  tileG.style.transform='translate3d('+(cw/2-cam.cx*k)+'px,'+(ch/2-cam.cy*k)+'px,0) scale('+k+')';
};
let tileCur=null,tileCurZ=null,tileMap=new Map(),tileFail=new Set(),tileTimer=0;
const tileURL=(z,x,y)=>PR.bg==='sat'?`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`:`https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const lonOfTx=(x,z)=>x/Math.pow(2,z)*360-180;
const latOfTy=(y,z)=>{const n=Math.PI-2*Math.PI*y/Math.pow(2,z);return 180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)));};
const txOf=(lon,z)=>(lon+180)/360*Math.pow(2,z);
const tyOf=(lat,z)=>{const r=lat*Math.PI/180;return(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*Math.pow(2,z);};
function resetTiles(){tileG.replaceChildren();tileCur=null;tileCurZ=null;tileMap=new Map();tileFail=new Set();}
function updateTiles(){clearTimeout(tileTimer);tileTimer=setTimeout(doTiles,100);}
function doTiles(){
  if(!window.__geoOn||PR.bg==='none'){if(tileG.firstChild)resetTiles();return;}
  const cw=vw(),ch=vh(),k=cam.k,ox=PR.dx*SC,oy=-PR.dy*SC;
  const nw=w2ll(cam.cx-cw/2/k-ox,cam.cy-ch/2/k-oy),se=w2ll(cam.cx+cw/2/k-ox,cam.cy+ch/2/k-oy);
  let z=Math.round(Math.log2(CIRC*Math.cos(GEO.lat0*Math.PI/180)*SC*k/256)+.4);z=Math.max(11,Math.min(18,z));
  let x0,x1,y0,y1;
  for(;;){x0=Math.floor(txOf(nw.lon,z))-0;x1=Math.floor(txOf(se.lon,z));y0=Math.floor(tyOf(nw.lat,z));y1=Math.floor(tyOf(se.lat,z));
    if((x1-x0+1)*(y1-y0+1)<=64||z<=11)break;z--;}
  if(z!==tileCurZ){
    const old=tileCur;if(old)setTimeout(()=>old.remove(),900);
    tileCur=document.createElement('div');tileCur.style.cssText='position:absolute;left:0;top:0';
    tileG.append(tileCur);tileCurZ=z;tileMap=new Map();
  }
  const keep=new Set();
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){
    const key=z+'/'+tx+'/'+ty;keep.add(key);
    if(tileMap.has(key)||tileFail.has(key))continue;
    const A=ll2w(latOfTy(ty,z),lonOfTx(tx,z)),B=ll2w(latOfTy(ty+1,z),lonOfTx(tx+1,z));
    const im=document.createElement('img');
    im.decoding='async';im.loading='eager';im.alt='';
    im.style.cssText='position:absolute;left:'+(A.x+ox-.5)+'px;top:'+(A.y+oy-.5)+'px;width:'+(B.x-A.x+1)+'px;height:'+(B.y-A.y+1)+'px';
    im.addEventListener('error',()=>{im.remove();tileMap.delete(key);tileFail.add(key);});
    im.src=tileURL(z,tx,ty);
    tileCur.append(im);
    tileMap.set(key,im);
  }
  for(const [key,im] of tileMap)if(!keep.has(key)){const [,a,b]=key.split('/').map(Number);if(a<x0-1||a>x1+1||b<y0-1||b>y1+1){im.remove();tileMap.delete(key);}}
  tileG.style.opacity=PR.op/100;
  window.__tileCam(vw(),vh());
}
function applyBgUI(){
  const on=PR.bg!=='none';
  $('geo').classList.toggle('has-bg',on&&!!window.__geoOn);
  document.body.classList.toggle('has-bg-on',on);
  $('attrib').textContent=PR.bg==='sat'?'Imágenes © Esri, Maxar, Earthstar Geographics':'© colaboradores de OpenStreetMap';
  document.querySelectorAll('#bgSeg button').forEach(b=>b.classList.toggle('on',b.dataset.bg===PR.bg));
  $('bgOp').value=PR.op;$('bgDx').value=PR.dx;$('bgDy').value=PR.dy;
}
function applyLayers(){
  const D=(id,on)=>$(id).style.display=on?'':'none';
  D('g-rw',LAY.rw);D('g-twy',LAY.twy);D('g-apron',LAY.ap);D('g-spot',LAY.spot);
  D('nodes',LAY.pos);D('lines',LAY.lines&&LAY.pos);
  nodesG.classList.toggle('hide-lb',!LAY.lbl);
  document.body.classList.toggle('fluido',LAY.fluido!==false);
  document.querySelectorAll('[data-lay]').forEach(c=>c.checked=!!LAY[c.dataset.lay]);
  if(window.__updatePills)window.__updatePills();
}
function niceLen(m){const a=[1,2,5,10,20,50,100,200,500,1000,2000];for(const v of a)if(v>=m)return v;return 5000;}
window.__geoCam=function(){
  if(!window.__geoOn)return;
  updateTiles();
  if(window.__edActive&&window.__edActive())renderTwyEdit();
  const mpp=1/(SC*cam.k),target=mpp*110,len=Math.max(1,niceLen(target/2)),px=len/mpp;
  $('sbLine').style.width=px+'px';$('sbTxt').textContent=len>=1000?(len/1000)+' km':len+' m';
};

/* ---- cambio de vista ---- */
let ESQ=null;
function setGeo(on,opt={}){
  const was=!!window.__geoOn;
  if(on&&!was){ESQ={};for(const id in L)ESQ[id]={x:L[id].x,y:L[id].y,rot:L[id].rot};}
  if(!on&&was&&state.edit){try{$('zedit').click();}catch(e){}}
  window.__geoOn=on;
  if(on){
    buildGeo();
    for(const id in GEO.pos)if(L[id])Object.assign(L[id],{x:GEO.pos[id].x,y:GEO.pos[id].y,rot:GEO.pos[id].rot});
    W=GEO.W;H=GEO.H;
  }else if(ESQ){
    for(const id in ESQ)if(L[id])Object.assign(L[id],ESQ[id]);
    W=3660;H=1680;
  }
  document.body.classList.toggle('geo-mode',on);
  $('geo').style.display=on?'':'none';
  $('zones').style.display=on?'none':'';
  for(const id of IDS)if(nodes[id]&&L[id]){sizeNode(id,tamNodo(id,null));placeNode(id);}
  kMin=Math.min(vw()/W,(vh()-120)/H)*.8;
  const g=$('toggleGeo');g.classList.toggle('active',on);g.setAttribute('aria-pressed',on);
  g.querySelector('.plbl').textContent=on?'Mapa real':'Esquema';g.firstElementChild.textContent=on?'🛰':'▦';
  document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',(b.dataset.geo==='1')===on));
  $('lpGeo').style.display=on?'':'none';
  applyBgUI();applyLayers();
  if(on)doTiles();else resetTiles();
  render();
  if(!opt.noFit){const t=camBox({x1:0,y1:0,x2:W,y2:H},10);if(opt.instant){Object.assign(cam,t);applyCam();}else goTo(t,500);}
  savePR();
}
$('toggleGeo').onclick=()=>setGeo(!window.__geoOn);
document.querySelectorAll('#modeSeg button').forEach(b=>b.onclick=()=>setGeo(b.dataset.geo==='1'));
document.querySelectorAll('#bgSeg button').forEach(b=>b.onclick=()=>{PR.bg=b.dataset.bg;resetTiles();applyBgUI();doTiles();savePR();});
$('bgOp').oninput=e=>{PR.op=+e.target.value;tileG.style.opacity=PR.op/100;savePR();};
const nudge=()=>{PR.dx=+$('bgDx').value||0;PR.dy=+$('bgDy').value||0;resetTiles();doTiles();savePR();};
$('bgDx').onchange=nudge;$('bgDy').onchange=nudge;
document.querySelectorAll('[data-lay]').forEach(c=>c.onchange=()=>{LAY[c.dataset.lay]=c.checked;applyLayers();savePR();});
/* ===== visibilidad de los controles ===== */
const hudTop=()=>{const lsc=matchMedia('(orientation:landscape) and (min-width:560px)').matches;if(lsc||document.body.classList.contains('hud-off'))return 'max(10px,env(safe-area-inset-top))';return((document.querySelector('.hud')||{offsetHeight:120}).offsetHeight+8)+'px';};
const MODOS={
  restr:{ver:['searchWrap','openHelp','__sec','__leg','openPsn','toggleFilters','openRules','toggleGeo','openLayers','__pop']},
  ocu:{ver:['searchWrap','openHelp','__sec','__leg','openOcu','toggleOcc','toggleFilters','toggleGeo','openLayers','__pop']},
  /* v72: pestaña dedicada a la línea del tiempo */
  linea:{ver:['searchWrap','openHelp','__sec','__leg','openLin','toggleGeo','openLayers']}
};
let MODO='restr';
try{MODO=localStorage.getItem('psn_v48_modo')||'restr';}catch(e){}
if(!MODOS[MODO])MODO='restr';
const HUDK='psn_v41_hud';
const HUD_ITEMS=[['__pop','Tarjeta al elegir una PSN (computador)'],['searchWrap','Buscador'],['openOcu','Ocupación'],['openLin','Línea del tiempo'],['openPsn','Lista de PSN'],['toggleFilters','Filtros'],['toggleOcc','Máx. ocupación'],['toggleGeo','Mapa real / Esquema'],['openLayers','Capas'],['openRules','Editar restricciones'],['openHelp','Ayuda (?)'],['__sec','Lista de sectores'],['__leg','Leyenda de colores']];
let HUDV={};
try{HUDV=JSON.parse(localStorage.getItem(HUDK)||'{}');}catch(e){}
function applyHud(){
  const perm=(MODOS[MODO]||MODOS.restr).ver;
  document.querySelectorAll('#modoRow button').forEach(b=>b.classList.toggle('on',b.dataset.m===MODO));
  document.body.classList.toggle('modo-ocu',MODO==='ocu');
  document.body.classList.toggle('modo-restr',MODO==='restr');
  document.body.classList.toggle('modo-linea',MODO==='linea');
  for(const [id] of HUD_ITEMS){
    const on=HUDV[id]!==false&&perm.includes(id);
    if(id==='__pop'){if(!on)hidePop();continue;}
    if(id==='__sec'){document.querySelectorAll('.sec-chip,.sec-sel').forEach(e=>e.style.display=on?'':'none');continue;}
    if(id==='__leg'){const e=document.querySelector('.legend-strip');if(e)e.style.visibility=on?'':'hidden';continue;}
    const e=$(id);if(e)e.style.display=on?'':'none';
  }
  const sr=document.querySelector('.search-row');
  if(sr)sr.style.display=(HUDV.searchWrap===false&&HUDV.openHelp===false)?'none':'';
  document.body.classList.add('hud-fab-on');
  try{localStorage.setItem(HUDK,JSON.stringify(HUDV));}catch(e){}
}
function renderHudList(){
  const box=$('hudList');if(!box)return;box.replaceChildren();
  for(const [id,lbl] of HUD_ITEMS){
    const l=document.createElement('label');
    const c=document.createElement('input');c.type='checkbox';c.checked=HUDV[id]!==false;
    c.onchange=()=>{HUDV[id]=c.checked;applyHud();};
    l.append(c,document.createTextNode(lbl));box.append(l);
  }
}
function setModo(m,manual){
  if(!MODOS[m])return;
  MODO=m;try{localStorage.setItem('psn_v48_modo',m);}catch(e){}
  if(m==='restr'){
    if(typeof openOcuPanel==='function')openOcuPanel(false);
    if(typeof openLinPanel==='function')openLinPanel(false);
    if(typeof LIN!=='undefined'&&LIN.on&&typeof linAbrir==='function')linAbrir(false);
    occDrawer.classList.remove('open');toggleOcc.classList.remove('active');
  }else{
    if(typeof openRules==='function')openRules(false);
    if(typeof openPsnPanel==='function')openPsnPanel(false);
    if(typeof closeFE==='function'&&window.__edActive&&window.__edActive())closeFE();
    if(m==='ocu'){
      if(typeof openLinPanel==='function')openLinPanel(false);
      if(typeof LIN!=='undefined'&&LIN.on&&typeof linAbrir==='function')linAbrir(false);
    }else{
      if(typeof openOcuPanel==='function')openOcuPanel(false);
      occDrawer.classList.remove('open');toggleOcc.classList.remove('active');
    }
  }
  applyHud();
  if(manual&&m==='ocu'&&typeof openOcuPanel==='function')openOcuPanel(true);
  if(manual&&m==='linea'&&typeof openLinPanel==='function')openLinPanel(true);
  if(manual)toast(m==='ocu'?'Pestaña de análisis: ocupación con datos reales, asignación y escenarios.'
    :m==='linea'?'Pestaña de la línea del tiempo: recorre el día y mira avanzar la ocupación en el mapa.'
    :'Pestaña de restricciones: elige posiciones en el mapa y mira qué bloquean.');
}
document.querySelectorAll('#modoRow button').forEach(b=>b.onclick=()=>setModo(b.dataset.m,true));
applyHud();renderHudList();
applyHud();renderHudList();
$('hudFab').onclick=()=>{
  const off=document.body.classList.toggle('hud-off');
  $('hudFab').textContent=off?'◎':'◉';
  $('hudFab').title=off?'Mostrar los controles':'Ocultar los controles';
  if(off){openLayers(false);openOcuPanel(false);if(typeof openPsnPanel==='function')openPsnPanel(false);}
};
function openLayers(open){
  const p=$('layersPanel');
  if(open){p.style.top=hudTop();renderTwyList();renderHudList();}
  p.classList.toggle('open',open);
  if(!open){twyEdit=null;renderTwyEdit();}
  syncDock();
}
$('openLayers').onclick=()=>openLayers(!$('layersPanel').classList.contains('open'));
$('lpClose').onclick=()=>openLayers(false);
$('openLayers').classList.remove('active');

