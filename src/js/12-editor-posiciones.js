/* ===================== v30: UBICAR POSICIONES, LISTA DE REGLAS, GUARDAR ===================== */
const toast=(m,bad)=>{const e=$('toast');e.textContent=m;e.classList.toggle('bad',!!bad);e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),3200);};
const GEO0=JSON.parse(JSON.stringify(GEO.pos)),ESQ0=baseLayout();
const POSK='psn_v30_pos';
let POS={geo:{},esq:{},sz:{}};
try{const s=JSON.parse(localStorage.getItem(POSK)||'{}');if(s.geo)POS.geo=s.geo;if(s.esq)POS.esq=s.esq;if(s.sz)POS.sz=s.sz;}catch(e){}
POS.sz=POS.sz||{};PSZ=POS.sz;
for(const id in POS.geo)if(GEO.pos[id])Object.assign(GEO.pos[id],POS.geo[id]);
for(const id in POS.esq)if(L[id])Object.assign(L[id],POS.esq[id]);
const savePos=()=>{try{localStorage.setItem(POSK,JSON.stringify(POS));__touch();}catch(e){}};

const mv={on:false,sel:new Set(),stepM:5,undo:[],prevDock:false};
for(const id of IDS){if(!nodes[id])continue;S('circle',{class:'mvring',r:nodes[id].s/2+22},nodes[id].g);}
function paintSel(){for(const id of IDS)if(nodes[id])nodes[id].g.classList.toggle('mv-sel',mv.on&&mv.sel.has(id));}
const _sync30=window.__v28Sync;window.__v28Sync=function(){if(_sync30)_sync30();paintSel();};
const snapOf=ids=>{const o={};for(const i of ids)o[i]={x:L[i].x,y:L[i].y,rot:L[i].rot};return o;};
setTimeout(()=>{
  const r=$('mvSize');if(!r)return;
  r.oninput=()=>{$('mvSizeV').textContent=r.value+' %';};
  r.onchange=()=>mvSizeAplica(+r.value);
  const rb=$('mvSizeR');if(rb)rb.onclick=()=>{const q=$('mvSize');q.value=100;mvSizeAplica(100);};
},0);
/* v58: escala de las aeronaves elegidas */
function mvSizeLee(){
  const ids=[...mv.sel];
  const f=ids.length?((POS.sz&&POS.sz[ids[0]])||1):1;
  const v=Math.round(f*100);
  const r=$('mvSize');if(r)r.value=Math.max(40,Math.min(220,v));
  const b=$('mvSizeV');if(b)b.textContent=v+' %';
}
function mvSizeAplica(v){
  const ids=[...mv.sel];
  if(!ids.length){toast('Elige primero una o varias posiciones.',true);mvSizeLee();return;}
  POS.sz=POS.sz||{};
  for(const id of ids){if(v===100)delete POS.sz[id];else POS.sz[id]=v/100;}
  $('mvSizeV').textContent=v+' %';
  for(const id of ids)if(nodes[id])sizeNode(id,tamNodo(id,null));
  savePos();render();
}
function mvInfo(){
  const n=mv.sel.size;$('mvCount').textContent=n+(n===1?' elegida':' elegidas')+(n&&n<=4?': '+[...mv.sel].join(', '):'');
  mvSizeLee();
  $('mvLL').style.display=(window.__geoOn&&n===1)?'':'none';
  if(window.__geoOn&&n===1){const i=[...mv.sel][0],ll=w2ll(L[i].x,L[i].y);$('mvLat').value=ll.lat.toFixed(6);$('mvLon').value=ll.lon.toFixed(6);}
  $('mvUndo').disabled=!mv.undo.length;
}
function commitMove(ids,before){
  mv.undo.push({ids,before,geo:!!window.__geoOn});if(mv.undo.length>60)mv.undo.shift();
  const st=window.__geoOn?POS.geo:POS.esq;
  for(const i of ids){L[i].x=Math.round(L[i].x);L[i].y=Math.round(L[i].y);L[i].rot=((Math.round(L[i].rot)%360)+360)%360;placeNode(i);
    st[i]={x:L[i].x,y:L[i].y,rot:L[i].rot};
    if(window.__geoOn)Object.assign(GEO.pos[i],st[i]);}
  savePos();renderMap();paintSel();mvInfo();
}
function nudgeSel(dx,dy){
  const ids=[...mv.sel];if(!ids.length)return toast('Primero elige una o más posiciones.',true);
  const u=window.__geoOn?mv.stepM*SC:mv.stepM*2,before=snapOf(ids);
  for(const i of ids){L[i].x+=dx*u;L[i].y+=dy*u;placeNode(i);}commitMove(ids,before);
}
function rotateSel(d){
  const ids=[...mv.sel];if(!ids.length)return toast('Primero elige una o más posiciones.',true);
  const before=snapOf(ids);for(const i of ids){L[i].rot+=d;placeNode(i);}commitMove(ids,before);
}
document.querySelectorAll('.mv-pad button').forEach(b=>b.onclick=()=>{
  const d=b.dataset.d;if(d==='o'){mv.sel.clear();paintSel();mvInfo();return;}
  nudgeSel(d==='l'?-1:d==='r'?1:0,d==='u'?-1:d==='d'?1:0);
});
document.querySelectorAll('.mv-rot button').forEach(b=>b.onclick=()=>rotateSel(+b.dataset.r));
document.querySelectorAll('#mvStep button').forEach(b=>b.onclick=()=>{mv.stepM=+b.dataset.s;document.querySelectorAll('#mvStep button').forEach(x=>x.classList.toggle('on',x===b));});
$('mvApply').onclick=()=>{
  const i=[...mv.sel][0];if(!i)return;const la=parseFloat($('mvLat').value),lo=parseFloat($('mvLon').value);
  if(!isFinite(la)||!isFinite(lo)||Math.abs(la-GEO.lat0)>0.2||Math.abs(lo-GEO.lon0)>0.2)return toast('Coordenadas fuera del aeropuerto.',true);
  const w=ll2w(la,lo),before=snapOf([i]);L[i].x=w.x;L[i].y=w.y;placeNode(i);commitMove([i],before);toast('Posición '+i+' actualizada.');
};
$('mvUndo').onclick=()=>{
  const u=mv.undo.pop();if(!u)return;
  if(u.geo!==!!window.__geoOn){mv.undo=[];return mvInfo();}
  const st=window.__geoOn?POS.geo:POS.esq;
  for(const i of u.ids){Object.assign(L[i],u.before[i]);placeNode(i);st[i]={x:L[i].x,y:L[i].y,rot:L[i].rot};if(window.__geoOn)Object.assign(GEO.pos[i],st[i]);
    const def=window.__geoOn?GEO0[i]:ESQ0[i];if(def&&st[i].x===def.x&&st[i].y===def.y&&st[i].rot===def.rot)delete st[i];}
  savePos();renderMap();paintSel();mvInfo();
};
function resetIds(ids){
  const st=window.__geoOn?POS.geo:POS.esq,before=snapOf(ids);let n=0;
  for(const i of ids){const d=window.__geoOn?GEO0[i]:ESQ0[i];if(!d)continue;Object.assign(L[i],{x:d.x,y:d.y,rot:d.rot});placeNode(i);delete st[i];if(window.__geoOn)Object.assign(GEO.pos[i],{x:d.x,y:d.y,rot:d.rot});n++;}
  mv.undo.push({ids,before,geo:!!window.__geoOn});savePos();renderMap();paintSel();mvInfo();return n;
}
$('mvReset').onclick=()=>{const ids=[...mv.sel];if(!ids.length)return toast('Primero elige posiciones.',true);resetIds(ids);toast('Vuelven a su ubicación original.');};
$('mvResetAll').onclick=()=>{if(!confirm('¿Devolver TODAS las posiciones a su ubicación original en esta vista?'))return;resetIds(IDS.filter(i=>L[i]));toast('Todas las posiciones restablecidas.');};
$('mvClear').onclick=()=>{mv.sel.clear();paintSel();mvInfo();};
const secSel=$('mvSector');
for(const k of['norte','espin_norte','rem_norte','sur','rem_sur','t2','carga','manto','recinto']){const o=document.createElement('option');o.value=k;o.textContent=SECTOR_NAMES[k];secSel.append(o);}
secSel.onchange=()=>{const k=secSel.value;if(!k)return;for(const id of IDS)if(L[id]&&GZ[k](id))mv.sel.add(id);secSel.value='';paintSel();mvInfo();};
$('mvMore').onclick=()=>$('mvPanel').classList.toggle('more');
$('mvSave').onclick=()=>saveAndDownload();
function setMove(on){
  if(on===mv.on)return;
  if(on){
    if(state.edit){try{$('zedit').click();}catch(e){}}
    openLayers(false);fDrawer.classList.remove('open');toggleF.classList.remove('active');occDrawer.classList.remove('open');toggleOcc.classList.remove('active');
    mv.prevDock=state.dockVisible;mv.on=true;document.body.classList.add('mv-on');
    $('zmove').classList.add('on');mv.undo=[];
    toast('Toca posiciones para elegirlas y arrástralas.');
  }else{
    mv.on=false;document.body.classList.remove('mv-on');$('zmove').classList.remove('on');mv.sel.clear();
    if(state.selected.length)setDockVisible(true);
  }
  paintSel();mvInfo();window.__v28Sync();
}
$('zmove').onclick=()=>setMove(!mv.on);
$('mvDone').onclick=()=>setMove(false);
/* cambiar de vista con el modo activo: limpiar deshacer / elección */
const _setGeo30=setGeo;setGeo=function(on,opt){mv.undo=[];mv.sel.clear();const r=_setGeo30(on,opt);paintSel();mvInfo();return r;};
/* arrastre de posiciones (captura antes que el paneo del mapa) */
svg.addEventListener('pointerdown',e=>{
  if(!mv.on||ptrs.size)return;
  const g=e.target.closest&&e.target.closest('.pos');if(!g)return;
  e.stopPropagation();e.preventDefault();
  const id=g.dataset.id,sx=e.clientX,sy=e.clientY,wasSel=mv.sel.has(id);let moved=false,ids=null,before=null;
  const mm=ev=>{
    if(!moved){if(Math.hypot(ev.clientX-sx,ev.clientY-sy)<6)return;moved=true;if(!wasSel){mv.sel.clear();mv.sel.add(id);}ids=[...mv.sel];before=snapOf(ids);paintSel();}
    const dx=(ev.clientX-sx)/cam.k,dy=(ev.clientY-sy)/cam.k;
    for(const i of ids){L[i].x=before[i].x+dx;L[i].y=before[i].y+dy;placeNode(i);}
  };
  const up=()=>{removeEventListener('pointermove',mm);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
    if(!moved){mv.sel.has(id)?mv.sel.delete(id):mv.sel.add(id);paintSel();mvInfo();}else commitMove(ids,before);};
  addEventListener('pointermove',mm);addEventListener('pointerup',up);addEventListener('pointercancel',up);
},true);

/* ---- lista desplegable de restricciones ---- */
const natKey=s=>{const m=String(s).match(/^([A-Za-z]*)(\d+)(.*)$/);return m?[m[1],+m[2],m[3]]:[s,0,''];};
const natCmp=(a,b)=>{const x=natKey(a),y=natKey(b);return x[0]<y[0]?-1:x[0]>y[0]?1:x[1]-y[1]||(x[2]<y[2]?-1:x[2]>y[2]?1:0);};
const rgOpen=new Set();
const EFF_OPTS=[['X','No se puede usar'],['max B','Solo hasta tamaño B'],['max C','Solo hasta tamaño C'],['max D','Solo hasta tamaño D'],['max E','Solo hasta tamaño E'],['max F','Solo hasta tamaño F']];
function renderGrouped(){
  const box=$('rgList'),q=$('rgQ').value.trim().toUpperCase(),f=$('rgF').value;box.replaceChildren();
  const by=new Map();
  RULES.forEach((r,i)=>{if(f!=='all'&&effKind(r.effect)!==f)return;if(!by.has(r.source))by.set(r.source,[]);by.get(r.source).push(i);});
  const orig=new Set(ORIG.rules.map(ruleKey));let n=0;
  for(const src of [...by.keys()].sort(natCmp)){
    const idx=by.get(src);
    if(q&&!(src.toUpperCase().startsWith(q)||idx.some(i=>RULES[i].target.toUpperCase().startsWith(q))))continue;n++;
    const d=document.createElement('details');d.className='rg';d.open=rgOpen.has(src)||(q&&src.toUpperCase()===q);
    d.addEventListener('toggle',()=>{d.open?rgOpen.add(src):rgOpen.delete(src);});
    const nx=idx.filter(i=>effKind(RULES[i].effect)==='x').length,nl=idx.length-nx;
    d.innerHTML=`<summary>PSN ${esc(src)}<span class="cnt">${nx?`<span class="tg x">✕ ${nx}</span>`:''}${nl?`<span class="tg m">! ${nl}</span>`:''}</span></summary><div class="rg-body"></div>`;
    const body=d.querySelector('.rg-body');
    for(const i of idx){
      const r=RULES[i],k=effKind(r.effect),row=document.createElement('div');row.className='rg-row'+(orig.has(ruleKey(r))?'':' mod');
      const eff=r.effect.trim(),cur=EFF_OPTS.some(o=>o[0].toUpperCase()===eff.toUpperCase().replace(/\s+/g,' '))?eff.replace(/^max/i,'max').replace(/^x$/i,'X'):'cur';
      const p=ruleParts(r);
      row.innerHTML=`<div class="tgt">${r.target===r.source?'ella misma':esc(r.target)}</div><div><select>${cur==='cur'?`<option value="cur" selected>${esc(k==='n'?'Sin: '+eff.replace(/^no\s*/i,''):k==='v'?'Movimiento (texto)':eff)}</option>`:''}${EFF_OPTS.map(o=>`<option value="${o[0]}"${o[0].toLowerCase()===cur.toLowerCase()?' selected':''}>${o[1]}</option>`).join('')}</select><div class="cd">Si hay ${esc(p.cond)}</div></div><div class="ac"><button data-a="e">✎</button><button data-a="d" class="del">🗑</button></div>`;
      row.querySelector('select').onchange=ev=>{const v=ev.target.value;if(v==='cur')return;RULES[i].effect=v;persistRules();render();renderGrouped();renderRulesList();updStat();};
      row.querySelector('[data-a=e]').onclick=()=>openRuleForm(i);
      row.querySelector('[data-a=d]').onclick=()=>{if(confirm(`¿Borrar la regla de la ${r.source} hacia la ${r.target}?`)){RULES.splice(i,1);persistRules();render();renderGrouped();renderRulesList();updStat();}};
      body.append(row);
    }
    const add=document.createElement('button');add.className='rg-add';add.textContent='+ Añadir regla a la PSN '+src;add.onclick=()=>{openRuleForm(null);$('rfS').value=src;};body.append(add);
    box.append(d);
  }
  if(!n)box.innerHTML='<div class="empty-box">No hay reglas para esa búsqueda.</div>';
}
$('rgQ').oninput=renderGrouped;$('rgF').onchange=renderGrouped;$('rgNew').onclick=()=>openRuleForm(null);
$('rgOpen').onclick=()=>{document.querySelectorAll('#rgList details').forEach(d=>d.open=true);};
$('rgClose').onclick=()=>{rgOpen.clear();document.querySelectorAll('#rgList details').forEach(d=>d.open=false);};
/* las acciones de las demás pestañas refrescan también esta lista */
const _rr=renderRulesList;renderRulesList=function(){_rr();if($('rt-grp')&&!$('rt-grp').hidden)renderGrouped();};
const _openRules=openRules;openRules=function(o){_openRules(o);if(o){renderGrouped();$('reUseEmb').hidden=!(EMB&&EMB.ts);}};
document.querySelectorAll('.re-tabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.re-tabs button').forEach(x=>x.classList.toggle('on',x===b));
  for(const k of['grp','rules','pos','pref','bak'])$('rt-'+k).hidden=(k!==b.dataset.rt);
  if(b.dataset.rt==='pref')renderPref();
  if(b.dataset.rt==='grp')renderGrouped();
});
$('openRules').onclick=()=>{openLayers(false);setMove(false);openRules(true);};
$('zrules').onclick=()=>{openLayers(false);setMove(false);openRules(true);};

