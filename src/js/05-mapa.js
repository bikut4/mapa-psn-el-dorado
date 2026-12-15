/* Construcción del Mapa */
const svg=$('map'),zonesG=$('zones'),linesG=$('lines'),nodesG=$('nodes'),nodes={};
function buildMap(){
  const zoneEls=[];
  for(const z of ZONES){
    const g=S('g',{class:'zone'+(z.cargo?' cargo':z.rem?' remzone':''),'data-group':z.key||''},zonesG);
    const rect=S('rect',{x:z.x,y:z.y,width:z.w,height:z.h},g);
    const t=S('text',{x:z.x+16,y:z.y+26},g);
    t.textContent=z.t.toUpperCase();
    zoneEls.push({g,rect,t});
  }
  function placeZone(idx){
    const z=ZONES[idx],ze=zoneEls[idx];
    if(!z||!ze)return;
    ze.rect.setAttribute('x',z.x);
    ze.rect.setAttribute('y',z.y);
    ze.t.setAttribute('x',z.x+16);
    ze.t.setAttribute('y',z.y+26);
  }
  window.__placeZone=placeZone;
  window.__placeAllZones=()=>{for(let i=0;i<ZONES.length;i++)placeZone(i);};
  const bldEls=[];
  // Calles de rodaje como apartado puramente visual para guía de remolques de G4 a G9
  const mantoRoads=S('g',{class:'manto-roads',opacity:'0.65','pointer-events':'none'},zonesG);
  S('path',{d:'M 1500 1208 L 2085 1208 L 2270 1208',fill:'none',stroke:'#cbd5e1','stroke-width':'14','stroke-linecap':'round','stroke-linejoin':'round'},mantoRoads);
  S('path',{d:'M 1665 1645 L 1665 1208',fill:'none',stroke:'#cbd5e1','stroke-width':'14','stroke-linecap':'round'},mantoRoads);

  for(const b of BLDS){
    const g=S('g',{class:'bld'+(b.taxi?' taxi':''),'data-group':b.key||''},zonesG);
    const rect=S('rect',{x:b.x,y:b.y,width:b.w,height:b.h},g);
    let t=null;
    if(b.t){
      t=S('text',{x:b.x+b.w/2,y:b.y+b.h/2+(b.taxi?5:8)},g);
      t.textContent=b.t;
    }
    bldEls.push({g,rect,t});
  }
  function placeBld(idx){
    const b=BLDS[idx],be=bldEls[idx];
    if(!b||!be)return;
    be.rect.setAttribute('x',b.x);
    be.rect.setAttribute('y',b.y);
    if(be.t){
      be.t.setAttribute('x',b.x+b.w/2);
      be.t.setAttribute('y',b.y+b.h/2+(b.taxi?5:8));
    }
  }
  window.__placeAllBlds=()=>{for(let i=0;i<BLDS.length;i++)placeBld(i);};
  for(const id of IDS){
    if(!L[id])continue;
    const s=SIZE[P[id].max]||42,isRem=isRemotePos(id),isCon=isContactPos(id);
    const g=S('g',{class:'pos'+(isRem?' is-rem':'')+(isCon?' is-con':''),'data-id':id},nodesG);
    S('circle',{class:'halo',r:s/2+17},g);
    S('circle',{class:'ring',r:s/2+15},g);
    S('circle',{class:'hit',r:s/2+14},g);
    const ig=S('g',{class:'rot'},g);
    S('use',{href:'#pl-narrow',class:'ic',x:-s/2,y:-s/2,width:s,height:s},ig);
    const lb=S('text',{class:'lb',y:s/2+17},g);lb.textContent=id;
    if(isRem){const sl=S('text',{class:'sublb',y:s/2+29},g);sl.textContent='REM';}
    else if(['G4','G5','G6','G7','G8','G9'].includes(id)){const sl=S('text',{class:'sublb',y:s/2+29},g);sl.setAttribute('fill','#b45309');sl.textContent='SIN TRAB.';}
    else if(id==='G1'){const sl=S('text',{class:'sublb',y:s/2+29},g);sl.setAttribute('fill','#0369a1');sl.textContent='GRE 24H';}
    const bd=S('g',{class:'badge',transform:`translate(${s/2+3},${-s/2-3})`},g);
    S('circle',{r:12},bd);S('text',{},bd);
    const fb=S('g',{class:'fitb',transform:`translate(${-s/2-3},${-s/2-3})`},g);
    S('circle',{r:11},fb);const ft=S('text',{},fb);ft.textContent='✓';
    nodes[id]={g,ig,s,lb,bd,fb,isRem,isCon};placeNode(id);
  }
}
/* v58: tamaño del icono, a escala real sobre el mapa */
function tamNodo(id,modelo){
  const p=P[id];const f=PSZ[id]||1;
  const cat=catDeAvion(id,modelo);
  const av=avDe(modelo,modelo?null:cat);
  const sym=avSymbol(av.k);
  const hx=av.d._hx||av.d.b/2, hy=av.d._hy||av.d.l/2;
  /* por categoría: la silueta conserva su forma pero mide lo estándar de su categoría */
  const porCat=APTAM!=='real';
  const env=porCat?(ENV_STD[cat]||av.d.b):av.d.b;
  const esc=env/av.d.b;
  if(window.__geoOn)return{w:2*hx*esc*SC*f,h:2*hy*esc*SC*f,sym,env:env*SC*f,cat};
  const base=(SIZE[cat]||42)*f;
  const e2=base/av.d.b;
  return{w:2*hx*e2,h:2*hy*e2,sym,env:base,cat};
}
function sizeNode(id,dim){
  const n=nodes[id];if(!n||!dim||!isFinite(dim.w)||dim.w<=4)return;
  const w=dim.w,h=dim.h||dim.w,s=Math.max(w,h);
  n.s=s;n.dim=dim;const g=n.g;
  const at=(sel,a,v)=>{const e=g.querySelector(sel);if(e)e.setAttribute(a,v);};
  at('.halo','r',s/2+17);at('.ring','r',s/2+15);at('.hit','r',s/2+14);at('.mvring','r',s/2+22);
  const u=g.querySelector('use.ic');
  if(u){u.setAttribute('x',-w/2);u.setAttribute('y',-h/2);u.setAttribute('width',w);u.setAttribute('height',h);
        if(dim.sym&&u.getAttribute('href')!=='#'+dim.sym)u.setAttribute('href','#'+dim.sym);}
  at('text.lb','y',s/2+17);at('text.sublb','y',s/2+29);
  /* v61: el círculo de la plataforma se amplía para que quepa la aeronave */
  const _ap=window.__apr,_as=window.__aps;
  if(_ap&&_ap[id]){
    const r=Math.max(38*SC,s/2+7*SC);
    _ap[id].setAttribute('r',r);
    if(_as&&_as[id])_as[id].setAttribute('r',r+6*SC);
  }
  const bd=g.querySelector('g.badge');if(bd)bd.setAttribute('transform','translate('+(s/2+3)+','+(-s/2-3)+')');
  const fb=g.querySelector('g.fitb');if(fb)fb.setAttribute('transform','translate('+(-s/2-3)+','+(-s/2-3)+')');
}
function placeNode(id){const n=nodes[id],p=L[id];n.g.setAttribute('transform',`translate(${p.x},${p.y})`);n.ig.setAttribute('transform',`rotate(${p.rot})`);}

var __gsrmK=null,__gsrmV=null;
function getSelectedRestrictionMap(){
  const f=state.selected.join(',')+'|'+(state.model||'')+'|'+(state.cat||'')+'|'+RULES_VER;
  if(f===__gsrmK&&__gsrmV)return __gsrmV;
  __gsrmK=f;__gsrmV=getSelectedRestrictionMap0();
  return __gsrmV;
}
function getSelectedRestrictionMap0(){
  const resMap = new Map();
  if(state.selected.length < 2) return resMap;

  const checkPair = (src, tgt) => {
    if(src === tgt) return;
    const srcCat = catAsumida(src);
    const srcModel = state.scenarioAssign[src] ? null : state.model;
    const m = computeAffectedFor(src, srcModel, srcCat);
    if(m.has(tgt)){
      const ef = m.get(tgt);
      if(!resMap.has(tgt)) resMap.set(tgt, []);
      resMap.get(tgt).push({...ef, source: src});
    }
  };

  for(const src of state.selected){
    for(const tgt of state.selected){
      checkPair(src, tgt);
    }
  }

  // Reglas operativas / de movimiento específicas entre posiciones seleccionadas
  const addSelAlert = (tgt, reason) => {
    if(!resMap.has(tgt)) resMap.set(tgt, []);
    resMap.get(tgt).push(reason);
  };

  if(state.selected.includes('G6')){
    for(const gid of ['G2','G3','G4','G5','G7','G8','G9']){
      if(state.selected.includes(gid)){
        addSelAlert(gid, {
          kind: 'limited',
          isMove: true,
          source: 'G6',
          head: 'Restricción operativa por G6',
          text: gid === 'G2'
            ? 'Con G6 ocupada, G2 tiene restringido el remolque/salida hacia la derecha por G6.'
            : `Con G6 ocupada, ${gid} tiene restricción de movimiento/salida sobre rodaje.`
        });
      }
    }
  }

  if(state.selected.includes('G5') && state.selected.includes('G3')){
    addSelAlert('G3', {
      kind: 'limited',
      isMove: true,
      source: 'G5',
      head: 'Restricción de movimiento por G5',
      text: 'Con G5 ocupada, G3 tiene restringido el movimiento/remolque.'
    });
  }

  if(state.selected.includes('G7') && state.selected.includes('G9') && state.selected.includes('G8')){
    addSelAlert('G8', {
      kind: 'limited',
      isMove: true,
      source: 'G7 + G9',
      head: 'Restricción de movimiento por G7 y G9',
      text: 'Con G7 y G9 ocupadas, G8 tiene restringido el movimiento/remolque.'
    });
  }

  if(state.selected.includes('G4') && state.selected.includes('G6')){
    for(const gid of ['G2','G3','G5','G7','G8','G9']){
      if(state.selected.includes(gid)){
        addSelAlert(gid, {
          kind: 'limited',
          isMove: true,
          source: 'G4 + G6',
          head: 'Restricción de movimiento por G4 y G6',
          text: `Con G4 y G6 ocupadas, ${gid} no puede moverse ni remolcarse por G4 ni por G6.`
        });
      }
    }
  }

  return resMap;
}

const Z_PRI=[['has-cat',2],['limited',3],['move',4],['blocked',5],['sel',6]];
function ordenarNodos(){
  const ord=[];
  for(const id of IDS){
    const n=nodes[id];if(!n||n.g.style.display==='none')continue;
    const cl=' '+(n.g.getAttribute('class')||'')+' ';
    let p=0;for(const [k,v] of Z_PRI)if(cl.includes(' '+k+' ')||cl.includes(k))p=Math.max(p,v);
    if(p)ord.push([p,id]);
  }
  ord.sort((a,b)=>a[0]-b[0]);
  for(const [,id] of ord)nodesG.append(nodes[id].g);
}
function renderMap(){
  const allAff=computeAllAffected();
  linesG.replaceChildren();
  for(const [tgt,info] of allAff){
    if(!L[tgt])continue;
    for(const r of info.reasons){
      if(!L[r.source] || r.isMove)continue;
      S('line',{x1:L[r.source].x,y1:L[r.source].y,x2:L[tgt].x,y2:L[tgt].y,class:'conn '+r.kind},linesG);
    }
  }
  // Guías visuales de remolque para PSN G2–G9 sobre las calles de rodaje (sin interferir con otros botones/PSN)
  const gSel=window.__geoOn?[]:state.selected.filter(id=>/^G[2-9]$/.test(id));
  if(gSel.length){
    const yTop=1208, xG4=1665, xExitRight=2270, yExitBot=1645;
    const hasG6=state.selected.includes('G6');
    const drawGuide=(pts,cls,label,lblPt)=>{
      if(!pts||pts.length<2)return;
      const d=pts.map((p,i)=>(i===0?'M ':'L ')+Math.round(p[0])+' '+Math.round(p[1])).join(' ');
      S('path',{d,class:'conn '+cls,'stroke-linejoin':'round','pointer-events':'none'},linesG);
      if(label&&lblPt){
        const t=S('text',{x:lblPt[0],y:lblPt[1]-7,class:'tow-lbl','pointer-events':'none'},linesG);
        t.textContent=label;
      }
    };
    if(hasG6){
      drawGuide([[xG4,yTop],[xG4,yExitBot]],'tow-dir','↓ Salida en dirección de G4',[xG4-15,1625]);
    }
    for(const gid of gSel){
      if(!L[gid])continue;
      if(gid==='G3'||gid==='G2'){
        const startY=L[gid].y-(nodes[gid]?nodes[gid].s/2+6:28);
        if(hasG6){
          drawGuide([[L[gid].x,startY],[L[gid].x,yTop],[xG4,yTop],[xG4,yExitBot]],'tow-dir',`↑ Rodaje → ↓ G4 (${gid})`,[L[gid].x,yTop-6]);
        }else{
          drawGuide([[L[gid].x,startY],[L[gid].x,yTop],[xExitRight,yTop]],'tow-dir',`↑ Rodaje → G6 (${gid})`,[L[gid].x,yTop-6]);
        }
      }else if(gid==='G6'){
        drawGuide([[L.G6.x,L.G6.y-28],[L.G6.x,yTop],[xExitRight,yTop]],'tow-dir','→ Derecha por G6',[2765,yTop]);
      }else if(gid==='G4'){
        drawGuide([[xG4,L.G4.y+28],[xG4,yExitBot]],'tow-dir','↓ Abajo por G4',[xG4-52,1625]);
      }else if(gid==='G5'||gid==='G8'||gid==='G9'){
        if(hasG6){
          drawGuide([[L[gid].x,L[gid].y-28],[L[gid].x,yTop],[xG4,yTop],[xG4,yExitBot]],'tow-dir',`↓ Hacia G4 (${gid})`,[xG4-15,1595]);
        }else{
          drawGuide([[L[gid].x,L[gid].y-28],[L[gid].x,yTop],[xExitRight,yTop]],'tow-dir','→ Derecha por G6',[2765,yTop]);
        }
      }else if(gid==='G7'){
        drawGuide([[xG4,L.G7.y],[xG4,yExitBot]],'tow-dir','↓ Abajo por G4',[xG4-52,1625]);
      }
    }
  }
  const selResMap=getSelectedRestrictionMap();
  /* v58: qué aeronave hay en cada posición, si se sabe */
  const modMap=new Map();
  try{
    if(typeof LIN!=='undefined'&&LIN.on){for(const [pid,s] of linEn(LIN.i))if(s.modelo)modMap.set(pid,s.modelo);}
    else if(typeof ocuByPsn==='function'&&LAY.ocu&&OCU){for(const [pid,a] of ocuByPsn())if(a.modelo)modMap.set(pid,a.modelo);}
    if(typeof ASG!=='undefined'&&ASG)for(const r of ASG)if(r.psn&&r.a&&r.a.modelo)modMap.set(r.psn,r.a.modelo);
  }catch(e){}
  for(const id in nodes){
    const n=nodes[id],af=allAff.get(id),isSel=state.selected.includes(id),scCat=state.scenarioAssign[id];
    const remNow=isRemotePos(id);
    const subEl=n.g.querySelector('text.sublb');
    if(subEl&&subEl.textContent==='REM')subEl.style.display=remNow?'':'none';
    const hasSelRes=isSel&&state.selected.length>1&&selResMap.has(id);
    let c='';
    const hasNoTow=af&&af.reasons.some(r=>r.noTow);
    const isOnlyMove=af&&af.reasons.every(r=>r.isMove);
    if(isSel)c='sel'+(hasSelRes?' sel-warn':'')+(id===state.psn&&state.selected.length>1?' active-focus':'')+(scCat?' has-cat':'');
    else if(af)c=(af.kind==='blocked' || (hasNoTow && /^G[1-9]$/.test(id)))?'blocked':(isOnlyMove?'move':af.kind);
    else if(filterOn()){c=inFilter(id)?'hl':'dim';}
    else if(fits(id)===false)c='dim';
    const was=n.g.classList.contains('flash');
    const conNow=isContactPos(id);
    const cabe=(state.model||state.cat)&&!isSel&&!af&&fits(id)===true;
    const cls='pos'+(remNow?' is-rem':'')+(conNow?' is-con':'')+(cabe?' cabe':'')+' '+c+(was?' flash':'');
    if(n.g.getAttribute('class')!==cls)n.g.setAttribute('class',cls);
    const mod=modMap.get(id)||(isSel&&state.model?state.model:null);
    n.mod=mod||null;
    const sz=tamNodo(id,mod);
    if(!n.dim||Math.abs(sz.w-n.dim.w)>0.4||Math.abs(sz.h-n.dim.h)>0.4||n.dim.sym!==sz.sym)sizeNode(id,sz);
    const bTxt=n.bd.querySelector('text');
    if(isSel&&hasSelRes)bTxt.textContent='!';
    else if(isSel&&scCat)bTxt.textContent=scCat;
    else if(!isSel&&af){
      if(hasNoTow && /^G[1-9]$/.test(id))bTxt.textContent='🚫';
      else{
        const onlyMove=af.reasons.every(r=>r.isMove);
        bTxt.textContent=onlyMove?'⇄':(af.kind==='blocked'?'✕':'!');
      }
    }
    else bTxt.textContent='';
  }
  for(const id of state.selected)if(nodes[id])nodesG.append(nodes[id].g);
  for(const [t] of allAff)if(nodes[t])nodesG.append(nodes[t].g);
  ordenarNodos();
}

/* Barra superior de selección múltiple */
function renderSelBar(){
  const bar=$('selBar'),chips=$('selChips');
  if(!state.selected.length){bar.classList.remove('show');return;}
  bar.classList.add('show');
  const sc=SCENARIOS.find(s=>s.id===state.activeScenario);
  const prefix=sc?`<span style="font-size:.73rem;font-weight:900;color:#86efac;white-space:nowrap;padding:0 4px">★ ${sc.name} (${state.selected.length}):</span>`:'';
  const selResMap=getSelectedRestrictionMap();
  chips.innerHTML=prefix+state.selected.map(id=>{
    const catTag=state.scenarioAssign[id]?` [${state.scenarioAssign[id]}]`:'';
    const isWarn=state.selected.length>1&&selResMap.has(id);
    const warnStyle=isWarn?'style="background:#eab308;color:#422006;border:1.5px solid #ca8a04"':'';
    const warnBadge=isWarn?'<b style="background:#dc2626;color:#fff;border-radius:99px;padding:0 5px;font-size:.68rem">! Restricción</b>':'';
    return `<button class="schip${id===state.psn?' act':''}" ${warnStyle} data-id="${id}">
      PSN ${id}${catTag}${warnBadge} <span data-rm="${id}">✕</span>
    </button>`;
  }).join('');
  chips.querySelectorAll('.schip').forEach(b=>{
    b.onclick=e=>{
      const rm=e.target.dataset.rm;
      if(rm)removeSelected(rm);
      else{state.psn=b.dataset.id;render();}
    };
  });
}
$('clearAllSel').onclick=()=>{
  state.selected=[];state.psn=null;state.activeScenario=null;state.scenarioAssign={};
  if(window.clearFocus)clearFocus(true);
  setOpen(false);render();
};

/* Menú de Escenarios de Máxima Ocupación */
function renderOccMenu(){
  const list=$('occList');
  list.innerHTML=SCENARIOS.map(sc=>{
    const counts=CATS.map(c=>({c,n:Object.values(sc.assign).filter(v=>v===c).length}));
    const total=Object.keys(sc.assign).length;
    const isAct=state.activeScenario===sc.id;
    return `
      <button class="occ-card${isAct?' active':''}" data-sc="${sc.id}">
        <div class="occ-top">
          <strong>${sc.name}</strong>
          <span class="occ-badge">${total} aeronaves · ${sc.badge}</span>
        </div>
        <p class="occ-desc">${sc.desc}</p>
        <div class="occ-cats">
          ${counts.map(x=>`<span class="ocat${x.n===0?' zero':''}">Cat. ${x.c}: <b>${x.n}</b></span>`).join('')}
        </div>
      </button>`;
  }).join('');

  list.querySelectorAll('.occ-card').forEach(btn=>{
    btn.onclick=()=>{
      const id=btn.dataset.sc;
      if(state.activeScenario===id){
        clearScenario();
      }else{
        applyScenario(id);
      }
      $('occDrawer').classList.remove('open');
      $('toggleOcc').classList.remove('active');
    };
  });
}

function applyScenario(scId){
  const sc=SCENARIOS.find(s=>s.id===scId);
  if(!sc)return;
  state.activeScenario=sc.id;
  state.scenarioAssign={...sc.assign};
  state.selected=Object.keys(sc.assign);
  state.psn=state.selected[0]||null;
  state.model=null;
  state.cat=null;
  $('toggleOcc').classList.add('occ-on');
  render();
  setTimeout(focusSel,50);
}

function clearScenario(){
  state.activeScenario=null;
  state.scenarioAssign={};
  state.selected=[];
  state.psn=null;
  $('toggleOcc').classList.remove('occ-on');
  render();
}

const toggleOcc=$('toggleOcc'),occDrawer=$('occDrawer');
toggleOcc.onclick=()=>{
  fDrawer.classList.remove('open');toggleF.classList.remove('active');
  occDrawer.classList.toggle('open');
  toggleOcc.classList.toggle('active',occDrawer.classList.contains('open'));
};
$('clearOcc').onclick=()=>{
  clearScenario();
  occDrawer.classList.remove('open');
  toggleOcc.classList.remove('active');
};

/* Pop-up cuando intenta tocar una posición restringida por otra ya seleccionada */
const HEAD_FR={'NO USAR · Bloqueada':'NO SE PUEDE USAR','Restricción de movimiento':'Movimiento restringido','Bloqueo condicional':'Puede cerrarse','Condicionada':'Con límite'};
const fh=h=>HEAD_FR[h]||String(h).replace(/^Máximo Cat\. ([B-F])/,'Solo aviones hasta tamaño $1').replace(/^Prohibido /,'No admite ').replace(/^Restringida \(/,'Con límite (');
function showRestrictionPopup(targetId,info){
  const box=$('restrictBox');
  const isBlocked=info.kind==='blocked';
  const reasonsHtml=info.reasons.map(r=>`
    <div class="pop-reason ${r.kind}">
      <b>Por la PSN ${r.source} ocupada (${fh(r.head)}):</b>
      ${r.text}
    </div>`).join('');

  box.innerHTML=`
    <div class="pop-head">
      <div class="pop-ico ${info.kind}">${isBlocked?'✕':'!'}</div>
      <div class="pop-title">
        <strong>PSN ${targetId}: ${isBlocked?'no se puede usar':'se puede usar con límite'}</strong>
        <span>Por las posiciones que ya marcaste como ocupadas</span>
      </div>
    </div>
    <div class="pop-reasons">${reasonsHtml}</div>
    <div class="pop-btns ${isBlocked?'':'two'}">
      ${!isBlocked?`<button class="pop-btn warn" id="popForce">Ocupar de todos modos</button>`:''}
      <button class="pop-btn primary" id="popOk">Entendido</button>
    </div>`;

  $('restrictModal').classList.add('open');
  $('popOk').onclick=()=>$('restrictModal').classList.remove('open');
  const forceBtn=$('popForce');
  if(forceBtn){
    forceBtn.onclick=()=>{
      $('restrictModal').classList.remove('open');
      addSelected(targetId);
    };
  }
}
$('restrictModal').onclick=e=>{if(e.target===$('restrictModal'))$('restrictModal').classList.remove('open');};

function addSelected(id){
  if(!state.selected.includes(id))state.selected.push(id);
  state.psn=id;
  if(!state.dockVisible)setDockVisible(true);
  render();
}
function removeSelected(id){
  state.selected=state.selected.filter(x=>x!==id);
  if(state.scenarioAssign[id])delete state.scenarioAssign[id];
  if(!state.selected.length){
    state.activeScenario=null;
    $('toggleOcc').classList.remove('occ-on');
  }
  if(state.psn===id){
    state.psn=state.selected.length?state.selected[state.selected.length-1]:null;
  }
  if(!state.selected.length){setOpen(false);setDockVisible(false);}
  render();
}

/* Manejo de toque en una posición del mapa */
/* v71: avisa cuando lo elegido no cabe en esa posición (y el icono no cambia de tamaño) */
function avisoNoCabe(id){
  if(!state.model&&!state.cat)return false;
  if(fits(id)!==false)return false;
  const p=P[id];
  const rango=p.min===p.max?('solo categoría '+p.min):('solo de '+p.min+' a '+p.max);
  if(state.model){
    const c=catOf(state.model)||'';
    toast('⚠ La '+id+' no admite el '+state.model+(c?' (categoría '+c+')':'')+': '+rango+'. Mira la hoja de abajo para el detalle.',true);
  }else{
    toast('⚠ No puedes asignar categoría '+state.cat+' en la '+id+': '+rango+'.',true);
  }
  return true;
}
/* v71: al cambiar de avión o de tamaño, avisa de las posiciones elegidas que no lo admiten */
function avisoSelNoCabe(){
  if(!state.model&&!state.cat)return;
  const malas=state.selected.filter(id=>P[id]&&fits(id)===false);
  if(!malas.length)return;
  const que=state.model?('el '+state.model):('categoría '+state.cat);
  toast('⚠ '+(malas.length===1?('La '+malas[0]+' no admite '+que+'.'):(malas.length+' de las elegidas no admiten '+que+': '+malas.slice(0,6).join(', ')+(malas.length>6?'…':'')))+' Siguen con su tamaño máximo.',true);
}
function handleNodeTap(id){
  if(state.selected.includes(id)){
    removeSelected(id);
    return;
  }
  const allAff=computeAllAffected();
  if(allAff.has(id)){
    const afInfo=allAff.get(id);
    const isOnlyMove=afInfo.reasons.every(r=>r.isMove);
    if(!isOnlyMove){
      showRestrictionPopup(id,afInfo);
      return;
    }
  }
  avisoNoCabe(id);
  addSelected(id);
}

