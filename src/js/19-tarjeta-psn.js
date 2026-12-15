/* ===== tarjeta flotante al elegir una PSN (computador) ===== */
const ESCRITORIO=(()=>{try{return matchMedia('(pointer:fine)').matches&&innerWidth>=820;}catch(e){return false;}})();
function aeronavesComunes(id){
  const p=P[id];if(!p)return[];
  const ok=[];
  for(const g of (p.groups||[]))for(const m of (DATA.models[g]||[])){
    const c=catOf(m);
    if(CATS.indexOf(c)<CATS.indexOf(p.min)||CATS.indexOf(c)>CATS.indexOf(p.max))continue;
    if(physBanned(id,m))continue;
    ok.push(m);
  }
  const vistos={};
  for(const a of (OCU.aeronaves||[]).concat(OCU.aterrizajes||[]))
    if(a.modelo)vistos[a.modelo]=(vistos[a.modelo]||0)+1;
  const zonas=[];
  for(const z in FZONES)if(z!=='todas'&&FZONES[z].f(id))zonas.push(z);
  const puntaje={};
  BOG_AIRLINES.forEach((al,i)=>{
    if(!al.zones||!al.zones.some(z=>zonas.includes(z)))return;
    const peso=Math.max(1,40-i);
    for(const m of (al.models||[]))puntaje[m]=(puntaje[m]||0)+peso;
  });
  const uniq=[...new Set(ok)];
  uniq.sort((a,b)=>((vistos[b]||0)*60+(puntaje[b]||0))-((vistos[a]||0)*60+(puntaje[a]||0))||a.localeCompare(b));
  return uniq.slice(0,8).map(m=>({m,cat:catOf(m),visto:!!vistos[m]}));
}
let popId=null;
function hidePop(){popId=null;$('psnPop').classList.remove('on');}
const CAT_CORTO={B:'pequeño',C:'mediano',D:'med-grande',E:'grande',F:'súper'};
function sugeridas(id,cat,n){
  return aeronavesComunes(id).filter(x=>x.cat===cat).slice(0,n||3);
}
function showPop(id){
  if(!ESCRITORIO||HUDV.__pop===false||!P[id]){hidePop();return;}
  popId=id;
  const p=P[id],si=getSalaInfo(id),el=$('psnPop');
  const aff=computeAffectedFor(id,state.model,state.cat);
  let nb=0,nl=0;for(const [,e2] of aff)e2.kind==='blocked'?nb++:nl++;
  const rem=isRemotePos(id),car=/^E/.test(id);
  const cats=CATS.filter(c=>CATS.indexOf(c)>=CATS.indexOf(p.min)&&CATS.indexOf(c)<=CATS.indexOf(p.max));
  const sel=catAsumida(id);
  const sug=sel?sugeridas(id,sel,3):[];
  const asum=!state.model&&!state.cat&&!state.scenarioAssign[id];
  el.innerHTML=`<div class="pp-h"><span class="pp-n${rem?' rem':car?' car':''}">${esc(id)}</span>
      <span class="pp-t"><b>${esc(si.shortTag||'')}</b><small>${esc((si.sala||'').split(' · ')[0])}</small></span>
      <button class="pp-x" id="ppX" aria-label="Cerrar">✕</button></div>
    <div class="pp-cats" id="ppCats">${cats.map(c=>`<button data-c="${c}" class="${sel===c?'on':''}" title="Tamaño ${c}">${c}<small>${CAT_CORTO[c]}</small></button>`).join('')}</div>
    ${sug.length?`<div class="pp-ms" id="ppMs">${sug.map(x=>`<button data-m="${esc(x.m)}" class="${state.model===x.m?'on':''}">${esc(x.m)}${x.visto?'<small>✓ hoy</small>':''}</button>`).join('')}</div>`:''}
    <div class="pp-kv">${nb?`<span class="bad">cierra ${nb}</span>`:''}${nl?`<span class="warn">limita ${nl}</span>`:''}${!nb&&!nl?'<span class="ok">libre</span>':''}${asum?'<span>asumido</span>':''}<span class="go" id="ppDet">detalle ›</span></div>`;
  el.classList.add('on');
  $('ppX').onclick=hidePop;
  $('ppDet').onclick=()=>{hidePop();setDockVisible(true);setTab('res',false);setOpen(true);};
  el.querySelectorAll('#ppCats button').forEach(b=>b.onclick=()=>{
    state.cat=b.dataset.c;state.model=null;render();
  });
  el.querySelectorAll('#ppMs button').forEach(b=>b.onclick=()=>{
    if(state.model===b.dataset.m){state.model=null;state.cat=sel;}
    else{state.model=b.dataset.m;state.cat=null;}
    render();
  });
  placePop();
}
function placePop(){
  if(!popId)return;
  const el=$('psnPop'),p=L[popId],n=nodes[popId];
  if(!p){hidePop();return;}
  const x=(p.x-cam.cx)*cam.k+vw()/2, y=(p.y-cam.cy)*cam.k+vh()/2;
  const r=((n?n.s/2:22)+16)*cam.k;
  const w=el.offsetWidth||252,h=el.offsetHeight||190;
  let left=x-w/2, top=y-r-h, abajo=false;
  if(top<8){top=y+r;abajo=true;}
  if(top+h>innerHeight-8)top=Math.max(8,innerHeight-h-8);
  left=Math.max(8,Math.min(innerWidth-w-8,left));
  el.classList.toggle('abajo',abajo);
  el.style.setProperty('--ax',Math.max(14,Math.min(w-14,x-left))+'px');
  el.style.left=left+'px';el.style.top=top+'px';
}
const _ac46=applyCam;applyCam=function(){_ac46();placePop();};
/* v49: un clic fuera de la tarjeta la cierra */
addEventListener('pointerdown',e=>{
  if(!popId)return;
  const el=$('psnPop');
  if(el&&(el===e.target||el.contains(e.target)))return;
  hidePop();
},true);
/* v72: panel propio de la línea del tiempo */
function openLinPanel(open){
  const p=$('linPanel');if(!p)return;
  if(open){p.style.top=hudTop();LAY.ocu=true;applyLayers();}
  p.classList.toggle('open',open);
  if(open&&typeof LIN!=='undefined'&&!LIN.on)linAbrir(true,true);
  linDock();
  if(open&&LIN_PC()){
    setTimeout(()=>{
      const ids=LIN.on?[...linEn(LIN.i).keys()].filter(id=>L[id]):[];
      if(ids.length)goTo(camBox(boxOf(ids),90),420);else fitAll();
    },60);
  }
}
function openOcuPanel(open){
  const p=$('ocuPanel');
  if(open){p.style.top=hudTop();LAY.ocu=true;applyLayers();renderOcu();render();}
  p.classList.toggle('open',open);syncDock();
  linDock();
  if(LIN_PC()){
    setTimeout(()=>{
      const ids=LIN.on?[...linEn(LIN.i).keys()].filter(id=>L[id]):state.selected.filter(id=>L[id]);
      if(ids.length)goTo(camBox(boxOf(ids),90),420);else fitAll();
    },60);
  }
}
$('openOcu').onclick=()=>openOcuPanel(!$('ocuPanel').classList.contains('open'));
$('openLin').onclick=()=>openLinPanel(!$('linPanel').classList.contains('open'));
$('linPanelClose').onclick=()=>openLinPanel(false);
$('ocuClose').onclick=()=>openOcuPanel(false);
$('ocuRef').onclick=async()=>{
  const b=$('ocuRef');b.disabled=true;b.textContent='Buscando…';
  try{
    const r=await fetch(OCU_URL+'?t='+Date.now(),{cache:'no-store'});
    if(!r.ok)throw new Error('HTTP '+r.status);
    const j=await r.json();
    if(!j||!Array.isArray(j.aeronaves))throw new Error('archivo inesperado');
    const nuevo=(j.adsb_epoch||0)>(OCU.adsb_epoch||0);
    OCU=j;
    try{const rh=await fetch(OCU_URL.replace('ocupacion.json','historico.json')+'?t='+Date.now(),{cache:'no-store'});
      if(rh.ok){const jh=await rh.json();if(jh&&jh.horas){HIST=jh;histSel=null;LIN.stays=null;LIN.blkCache=new Map();if(LIN.on){linArma();linPintaStrip();linTicks();$('linRange').max=LIN.n-1;linIr(Math.min(LIN.i,LIN.n-1));}}}}catch(e){}
    renderOcu();render();
    toast(nuevo?'Datos actualizados: '+(j.adsb_hora_local||''):'Ya tenías la versión más reciente.');
  }catch(e){toast('No se pudo actualizar ('+e.message+'). Se mantiene la última foto.',true);}
  b.disabled=false;b.textContent='↻ Buscar datos más recientes';
};

