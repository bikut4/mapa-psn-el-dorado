/* ===================== v33: LISTA DE PSN Y VISTA AISLADA ===================== */
const visOf=id=>E15V.includes(id)?'E15':id;
let focusId=null;
function focusSet(){
  const keep=new Set([visOf(focusId)]);
  for(const [tg] of computeAllAffected())keep.add(visOf(tg));
  return keep;
}
function applyFocus(){
  const soloAsg=(typeof asgOnly!=='undefined')&&asgOnly&&ASG;
  const on=!!focusId||soloAsg;
  document.body.classList.toggle('focus-on',!!focusId);
  const keep=focusId?focusSet():(soloAsg?asgKeep():null);
  for(const id of IDS){
    const n=nodes[id];if(!n||E15V.includes(id)&&id!=='E15')continue;
    n.g.style.display=(!on||keep.has(id))?'':'none';
    if(APR[id])APR[id].style.display=(!on||keep.has(id))?'':'none';
  }
  if(!focusId)return;
  const aff=computeAllAffected();
  let nb=0,nl=0;const ids=[];
  for(const [tg,info] of aff){ids.push(tg);info.kind==='blocked'?nb++:nl++;}
  $('fbTitle').textContent='Solo la PSN '+focusId+(ids.length?' y '+ids.length+(ids.length===1?' que restringe':' que restringe'):'');
  $('fbSub').textContent=ids.length?(nb?nb+' sin poder usarse':'')+(nb&&nl?' · ':'')+(nl?nl+' con límite':'')+' → '+ids.slice(0,9).join(', ')+(ids.length>9?'…':''):'Esta posición no restringe ninguna otra.';
}
const _rm33=renderMap;renderMap=function(){_rm33();applyFocus();};
function focusPsn(id){
  if(!P[id])return;
  openPsnPanel(false);openLayers(false);setMove(false);
  fDrawer.classList.remove('open');toggleF.classList.remove('active');
  occDrawer.classList.remove('open');toggleOcc.classList.remove('active');
  for(const o of state.selected.slice())removeSelected(o);
  focusId=id;
  state.selected=[id];state.psn=id;
  if(!state.dockVisible)setDockVisible(true);
  setTab('res',false);
  render();
  const keep=[...focusSet()].filter(x=>L[x]);
  if(keep.length)goTo(camBox(boxOf(keep),130),480);
  renderPsnList();
}
function clearFocus(quiet){
  if(!focusId)return;
  focusId=null;document.body.classList.remove('focus-on');
  for(const id of IDS){const n=nodes[id];if(n&&!(E15V.includes(id)&&id!=='E15'))n.g.style.display='';if(APR[id])APR[id].style.display='';}
  if(!quiet)render();
  renderPsnList();
}
window.clearFocus=clearFocus;
$('fbAll').onclick=()=>{clearFocus();fitAll();};
$('fbChange').onclick=()=>{clearFocus();openPsnPanel(true);};

/* lista */
let psnQ='',psnF='all';
function psnCounts(id){
  const m=computeAffectedFor(id,null,null);let b=0,l=0;
  for(const [,ef] of m)ef.kind==='blocked'?b++:l++;
  return{b,l,n:m.size};
}
function openPsnPanel(open){
  const p=$('psnPanel');
  if(open){p.style.top=hudTop();renderPsnList();}
  p.classList.toggle('open',open);
  syncDock();
}
$('openPsn').onclick=()=>openPsnPanel(!$('psnPanel').classList.contains('open'));
$('psnClose').onclick=()=>openPsnPanel(false);
$('psnQ').oninput=e=>{psnQ=e.target.value;renderPsnList(true);};
document.querySelectorAll('#psnChips button').forEach(b=>b.onclick=()=>{
  psnF=b.dataset.f;document.querySelectorAll('#psnChips button').forEach(x=>x.classList.toggle('on',x===b));renderPsnList();
});
function renderPsnList(keepFocusInput){
  const box=$('psnList');if(!box)return;
  const q=psnQ.trim().toUpperCase();
  const open=new Set([...box.querySelectorAll('details')].filter(d=>d.open).map(d=>d.dataset.k));
  box.replaceChildren();
  let total=0;
  for(const key of SECTOR_ORDER.concat(['recinto'])){
    const f=GZ[key];if(!f)continue;
    const ids=IDS.filter(id=>f(id));
    const rows=[];
    for(const id of ids){
      if(q&&!id.toUpperCase().startsWith(q))continue;
      const c=psnCounts(id),rem=isRemotePos(id),car=/^E/.test(id);
      if(psnF==='blk'&&!c.n)continue;
      if(psnF==='con'&&rem)continue;
      if(psnF==='rem'&&!rem)continue;
      const si=getSalaInfo(id),p=P[id];
      const r=document.createElement('button');
      r.className='psn-row'+(rem?' rem':'')+(car?' car':'')+(focusId===id?' on':'');
      const slx=salaDe(id);
      r.innerHTML=`<span class="pr-id">${esc(id)}</span><span class="pr-txt"><b>${esc((si.shortTag||'')+(slx?' · Sala '+slx:''))}</b><small>Aviones tamaño ${esc(p.min)}–${esc(p.max)}</small></span>
        <span class="pr-c">${c.b?`<i class="x">✕ ${c.b}</i>`:''}${c.l?`<i class="l">! ${c.l}</i>`:''}${!c.n?'<i class="o">✓</i>':''}</span>`;
      r.onclick=()=>focusPsn(id);
      rows.push(r);
    }
    if(!rows.length)continue;
    total+=rows.length;
    const d=document.createElement('details');d.className='psn-sec';d.dataset.k=key;
    d.open=open.has(key)||!!q;
    d.innerHTML=`<summary>${SECTOR_NAMES[key]} (${rows.length})</summary>`;
    const wrap=document.createElement('div');rows.forEach(r=>wrap.append(r));d.append(wrap);
    box.append(d);
  }
  if(!total)box.innerHTML='<div class="empty-box">No hay posiciones para esa búsqueda.</div>';
  if(keepFocusInput){const i=$('psnQ');if(i&&document.activeElement!==i)i.focus();}
}
const _syncPop=window.__v28Sync;window.__v28Sync=function(){if(_syncPop)_syncPop();
  if(!state.selected.length||state.selected.length>3){hidePop();}
  else if(ESCRITORIO&&HUDV.__pop!==false&&state.psn&&state.psn!==popId)showPop(state.psn);
  else if(popId&&state.psn===popId)showPop(popId);};
const _sync33=window.__v28Sync;window.__v28Sync=function(){if(_sync33)_sync33();if(focusId&&!state.selected.includes(focusId))clearFocus(true);if($('ocuPanel').classList.contains('open')&&typeof ocuAllSelected==='function'){const b=$('ocuAll'),on=ocuAllSelected(),n=ocuIds().length;b.textContent=on?'✕ Quitar las '+n+' del mapa':'📍 Poner las '+n+' en el mapa';b.classList.toggle('off',on);}};


