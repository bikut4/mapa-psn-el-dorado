/* ===== v28: navegación por sectores, aviso inicial y guía ===== */
const SECTOR_NAMES={espin_norte:'Espigón norte',norte:'Muelle norte',sur:'Espigón sur',rem_norte:'Remotas norte',rem_sur:'Remotas sur',t2:'Puente aéreo',carga:'Carga',manto:'Mantenimiento',recinto:'Prueba de motores'};
const SECTOR_ORDER=['espin_norte','norte','sur','rem_norte','rem_sur','t2','carga','manto'];
/* v50: qué PSN pertenece a cada sector del mapa */
const SECTOR_PSN={
  norte:id=>inR(id,11,24),
  espin_norte:id=>inR(id,25,61),
  rem_norte:id=>inR(id,62,68),
  sur:id=>inR(id,71,89),
  rem_sur:id=>inR(id,101,107),
  carga:id=>/^E/.test(id),
  t2:id=>/^F\d+$/.test(id),
  manto:id=>!!P[id]&&P[id].gate==='Manto',
  recinto:id=>!!P[id]&&P[id].gate==='Recinto'
};
let SECFOCUS=null;const APROFF=new Set();   /* v56: lista de sectores elegidos, o null */
function enSector(id,k){
  if(!k)return true;
  const ks=Array.isArray(k)?k:[k];
  if(!ks.length)return true;
  return ks.some(x=>{const f=SECTOR_PSN[x];return f?f(id):false;});
}
function nSector(k){let n=0;for(const id in P)if(enSector(id,k))n++;return n;}
function idsSector(k){return Object.keys(P).filter(id=>L[id]&&nodes[id]&&enSector(id,k));}
function applySectorFocus(){
  const k=SECFOCUS;
  document.body.classList.toggle('sec-focus',!!k);
  const s=$('secSel');if(s)s.classList.toggle('solo',!!k);
  zonesG.querySelectorAll('g.zone').forEach(g=>{
    g.classList.toggle('sec-out',!!k&&!k.includes(g.getAttribute('data-group')));
  });
  const aff=k?computeAllAffected():null;
  for(const id in nodes){
    const fuera=!!k&&!enSector(id,k)&&!state.selected.includes(id)&&!(aff&&aff.has(id));
    nodes[id].g.classList.toggle('sec-off',fuera);
    if(APR[id]){
      if(fuera){APR[id].style.display='none';APROFF.add(id);}
      else if(APROFF.has(id)){APR[id].style.display='';APROFF.delete(id);}
    }
  }
}
function zoneBoxOf(key){const z=zrect(key);return z?{x1:z.x,y1:z.y,x2:z.x+z.w,y2:z.y+z.h}:null;}
const quickRow=$('quickRow'),secChips={};
function markSector(key){
  const s=$('secSel');if(!s)return;
  const k=SECFOCUS;
  s.classList.toggle('solo',!!(k&&k.length));
  const corto=document.body.classList.contains('dens-compacta');
  const CORTOS={espin_norte:'Esp. norte',norte:'M. norte',sur:'Esp. sur',rem_norte:'Rem. norte',rem_sur:'Rem. sur',t2:'T2',carga:'Carga',manto:'Manto',recinto:'GRE'};
  s.textContent=!k||!k.length?(corto?'🗺':'🗺 Todo el aeropuerto')
    :(k.length===1?(corto?CORTOS[k[0]]||SECTOR_NAMES[k[0]]:SECTOR_NAMES[k[0]]):k.length+(corto?'':' sectores'));
  s.title=!k||!k.length?'Todo el aeropuerto':(k.length===1?SECTOR_NAMES[k[0]]:k.length+' sectores elegidos');
  const m=$('secMenu');
  if(m)m.querySelectorAll('input[type=checkbox]').forEach(c=>{c.checked=!!(k&&k.includes(c.value));});
}
/* v56: enfoca uno o varios sectores a la vez */
function setSectores(keys,quieto){
  const ks=(keys||[]).filter(x=>SECTOR_PSN[x]);
  SECFOCUS=ks.length?ks:null;
  render();markSector();
  if(!SECFOCUS){fitAll();return;}
  const ids=idsSector(SECFOCUS);
  let t=ids.length?camBox(boxOf(ids),60):null;
  if(!t){const b=zoneBoxOf(ks[0]);if(b)t=camBox(b,40);}
  if(t){
    if(t.k<.3&&ks.length===1){
      const b=zoneBoxOf(ks[0]);
      if(b){const k=.42,w=(vw()-30)/k,cx=(b.x1+b.x2)/2;t=camBox({x1:cx-w/2,x2:cx+w/2,y1:b.y1,y2:b.y2},0);}
    }
    goTo(t,450);
  }
  if(!quieto)toast(ks.length===1?SECTOR_NAMES[ks[0]]+' · solo sus '+nSector(SECFOCUS)+' posiciones':
    ks.length+' sectores · '+nSector(SECFOCUS)+' posiciones a la vista');
}
function gotoSector(key){
  if(key==='todo'||!SECTOR_PSN[key]){setSectores([]);return;}
  setSectores([key]);
}
function toggleSector(key,on){
  const ks=(SECFOCUS||[]).slice();
  const i=ks.indexOf(key);
  if(on&&i<0)ks.push(key);
  if(!on&&i>=0)ks.splice(i,1);
  setSectores(ks,true);
}
(function buildSectorUI(){
  const sel=document.createElement('button');sel.type='button';sel.className='sec-sel';sel.id='secSel';
  sel.setAttribute('aria-label','Elegir uno o varios sectores del aeropuerto');
  sel.setAttribute('aria-haspopup','true');sel.setAttribute('aria-expanded','false');
  sel.textContent='🗺 Todo el aeropuerto';
  const menu=document.createElement('div');menu.className='sec-menu';menu.id='secMenu';menu.hidden=true;
  const all=document.createElement('button');all.type='button';all.className='sm-all';all.textContent='🗺 Todo el aeropuerto';
  all.onclick=()=>{setSectores([]);cerrarMenu();};
  menu.append(all);
  const sep=document.createElement('div');sep.className='sm-sep';menu.append(sep);
  for(const key of SECTOR_ORDER.concat(['recinto'])){
    const l=document.createElement('label');
    const c=document.createElement('input');c.type='checkbox';c.value=key;
    c.onchange=()=>toggleSector(key,c.checked);
    const t=document.createElement('span');t.textContent=SECTOR_NAMES[key];
    const sm=document.createElement('small');sm.textContent=nSector([key])+' posiciones';t.append(sm);
    l.append(c,t);menu.append(l);
  }
  function colocarMenu(){
    const r=sel.getBoundingClientRect();
    menu.style.left=Math.max(8,Math.min(innerWidth-menu.offsetWidth-8,r.left))+'px';
    const abajo=r.bottom+6;
    menu.style.top=(abajo+menu.offsetHeight>innerHeight-8?Math.max(8,r.top-menu.offsetHeight-6):abajo)+'px';
  }
  function cerrarMenu(){menu.hidden=true;sel.setAttribute('aria-expanded','false');}
  function abrirMenu(){menu.hidden=false;sel.setAttribute('aria-expanded','true');colocarMenu();markSector();}
  sel.onclick=e=>{e.stopPropagation();menu.hidden?abrirMenu():cerrarMenu();};
  menu.onclick=e=>e.stopPropagation();
  addEventListener('pointerdown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==sel)cerrarMenu();},true);
  addEventListener('resize',()=>{if(!menu.hidden)colocarMenu();});
  document.body.append(menu);
  quickRow.prepend(sel);secChips.todo=sel;
  const pills=$('zonePills'),els={};
  for(const key of SECTOR_ORDER.concat(['recinto'])){
    const b=document.createElement('button');b.type='button';b.className='zpill'+(/^rem/.test(key)||key==='t2'?' rem':key==='carga'?' cargo':'');b.textContent=SECTOR_NAMES[key];b.onclick=()=>gotoSector(key);
    pills.append(b);els[key]=b;
  }
  /* v75: los rectángulos de zona y el tamaño de cada etiqueta se calculaban en cada cuadro
     (10 recorridos de las 137 posiciones y 10 lecturas de ancho, que fuerzan recálculo). */
  let _zrCache=null,_zrVer=-1,_zrGeo=null;
  window.__zrVer=0;
  const zrectCache=key=>{
    if(_zrCache===null||_zrVer!==window.__zrVer||_zrGeo!==!!window.__geoOn){_zrCache={};_zrVer=window.__zrVer;_zrGeo=!!window.__geoOn;}
    if(!(key in _zrCache))_zrCache[key]=zrect(key)||null;
    return _zrCache[key];
  };
  const medida=el=>{if(!el.__w)el.__w=el.offsetWidth;if(!el.__h)el.__h=el.offsetHeight||30;return el;};
  window.__pillsRemide=()=>{for(const k in els){els[k].__w=0;els[k].__h=0;}};
  addEventListener('resize',window.__pillsRemide);
  window.__updatePills=function(){
    const show=cam.k<.3&&!state.edit&&!(window.__lay&&window.__lay.pills===false);pills.style.display=show?'block':'none';if(!show)return;
    const placed=[];
    for(const key in els){
      const z=zrectCache(key),el=els[key];
      if(!z){if(el.style.display!=='none')el.style.display='none';continue;}
      if(el.style.display!=='block')el.style.display='block';
      medida(el);const w=el.__w,h=el.__h;
      let x=(z.x+z.w/2-cam.cx)*cam.k+vw()/2-w/2,y=(z.y+z.h/2-cam.cy)*cam.k+vh()/2-h/2;
      x=Math.max(6,Math.min(vw()-w-34,x));let guard=0;
      while(guard++<12&&placed.some(r=>x<r.x+r.w+4&&x+w+4>r.x&&y<r.y+r.h+4&&y+h+4>r.y))y+=h+4;
      placed.push({x,y,w,h});
      el.style.transform=`translate(${x}px,${y}px)`;
    }
  };
  /* el chip activo se apaga cuando el usuario mueve el mapa a mano */
  svg.addEventListener('pointerdown',()=>{if(!ptrs.size)markSector();});
})();

/* Aviso inicial y leyenda solo cuando hace falta */
let hintDismissed=false;
window.__v28Sync=function(){
  let f=false;try{f=filterOn();}catch(e){}
  const sel=state.selected.length>0;
  if(sel)hintDismissed=true;
  document.body.classList.toggle('show-legend',sel||f||!!state.activeScenario);
  $('hint').classList.toggle('show',!hintDismissed&&!f&&!$('helpModal').classList.contains('open'));
  /* si hay un cajón abierto, el panel inferior se oculta para no taparlo */
  if(drawersOpen()&&state.dockVisible)setDockVisible(false);
};
const drawersOpen=()=>fDrawer.classList.contains('open')||occDrawer.classList.contains('open')||$('layersPanel').classList.contains('open')||$('psnPanel').classList.contains('open')||$('ocuPanel').classList.contains('open');
function syncDock(){if(drawersOpen())setDockVisible(false);else if(state.selected.length)setDockVisible(true);window.__v28Sync();}
const _tf=toggleF.onclick,_to=toggleOcc.onclick,_co=$('clearOcc').onclick;
toggleF.onclick=()=>{_tf();syncDock();};
toggleOcc.onclick=()=>{_to();syncDock();};
$('clearOcc').onclick=()=>{_co();syncDock();};

/* Guía: se muestra sola la primera vez */
const HELP_KEY='psn_v28_guia_vista';
function openHelp(){$('helpModal').classList.add('open');window.__v28Sync();}
function closeHelp(){$('helpModal').classList.remove('open');try{localStorage.setItem(HELP_KEY,'1');}catch(e){}window.__v28Sync();}
$('openHelp').onclick=openHelp;$('closeHelp').onclick=closeHelp;
$('helpModal').onclick=e=>{if(e.target===$('helpModal'))closeHelp();};


