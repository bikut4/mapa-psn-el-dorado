/* Cajón acoplado al borde derecho (Desplegable) */
const toolsDock=$('toolsDock'),toggleTools=$('toggleTools');
toggleTools.onclick=()=>{
  toolsDock.classList.toggle('open');
};
const cxy=()=>[vw()/2,(vh()-(state.dockVisible?$('sheet').offsetHeight:0))/2+30];
$('zin').onclick=()=>zoomAt(1.5,...cxy());$('zout').onclick=()=>zoomAt(1/1.5,...cxy());$('zfit').onclick=fitAll;$('zsel').onclick=focusSel;
const TKEY='psn_theme_eldorado_v27';
function setDark(v){
  state.dark=!!v;
  document.body.classList.toggle('dark-mode',state.dark);
  const btn=$('ztheme');
  if(btn){
    btn.classList.toggle('on',state.dark);
    btn.textContent=state.dark?'☀️':'🌙';
    btn.title=state.dark?'Cambiar a versión clara':'Cambiar a versión oscura';
    btn.setAttribute('aria-label',state.dark?'Versión clara':'Versión oscura');
  }
  try{localStorage.setItem(TKEY,state.dark?'1':'0');}catch(e){}
}
try{if(localStorage.getItem(TKEY)==='1')setDark(true);else setDark(false);}catch(e){setDark(false);}
$('ztheme').onclick=()=>setDark(!state.dark);
$('zedit').onclick=()=>setEdit(!state.edit);$('doneL').onclick=()=>setEdit(false);
$('resetL').onclick=()=>{try{localStorage.removeItem(LKEY);}catch(e){}L=baseLayout();for(let i=0;i<ZONES.length;i++)Object.assign(ZONES[i],BASE_ZONES[i]);
for(let i=0;i<BLDS.length;i++)Object.assign(BLDS[i],BASE_BLDS[i]);
for(const id in nodes)placeNode(id);
if(window.__placeAllZones)window.__placeAllZones();
if(window.__placeAllBlds)window.__placeAllBlds();renderMap();};
function setEdit(v){
  state.edit=v;
  svg.classList.toggle('edit',v);
  document.body.classList.toggle('edit-on',v);
  $('zedit').classList.toggle('on',v);
  syncEditGroupHighlight();
}
$('modeSingle').onclick=()=>{
  state.editMode='single';
  $('modeSingle').classList.add('on');
  $('modeGroup').classList.remove('on');
  $('editGroupSelect').style.display='none';
  syncEditGroupHighlight();
};
$('modeGroup').onclick=()=>{
  state.editMode='group';
  $('modeGroup').classList.add('on');
  $('modeSingle').classList.remove('on');
  $('editGroupSelect').style.display='inline-block';
  syncEditGroupHighlight();
};
$('editGroupSelect').onchange=e=>{
  state.editGroup=e.target.value;
  syncEditGroupHighlight();
  const members=groupMembersFor(null);
  if(members.length)goTo(camBox(boxOf(members),70),300);
};

/* Control de visibilidad completa de la barra inferior (Dock) */
const sheet=$('sheet'),showDockBtn=$('showDockBtn');
function setDockVisible(v){
  state.dockVisible=v;
  sheet.classList.toggle('visible',v);
  showDockBtn.classList.toggle('hidden',v);
  if(!v)setOpen(false);
  renderFab();
}
showDockBtn.onclick=()=>setDockVisible(true);
$('hideDockBtn').onclick=()=>setDockVisible(false);

function renderFab(){
  const cnt=$('fabCount');
  if(state.selected.length){
    cnt.style.display='inline-block';
    cnt.textContent=`${state.selected.length} PSN`;
  }else{
    cnt.style.display='none';
  }
}

function setOpen(v){state.open=v;sheet.classList.toggle('open',v);renderPeek();}
function setTab(t,open=true){state.tab=t;document.querySelectorAll('.tab').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.tab===t)));document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+t));if(open)setOpen(true);}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{if(state.open&&state.tab===b.dataset.tab)setOpen(false);else setTab(b.dataset.tab,true);}));
$('peek').addEventListener('click',()=>setOpen(!state.open));
let gy=null;$('grab').addEventListener('pointerdown',e=>{gy=e.clientY;$('grab').setPointerCapture(e.pointerId);});
$('grab').addEventListener('pointerup',e=>{const d=e.clientY-gy;if(d<-20)setOpen(true);else if(d>20)setOpen(false);else setOpen(!state.open);gy=null;});

/* Vista Resumida (Peek) */
function renderPeek(){
  const el=$('peek');
  if(!state.psn){
    el.innerHTML=`
      <div class="pbadge">✈</div>
      <div class="pinfo">
        <div class="pinfo-top"><strong>Toca una posición del mapa</strong></div>
        <small>Aquí verás qué bloquea, la sala y si cabe tu avión</small>
      </div>`;
    return;
  }
  const p=P[state.psn],sInfo=getSalaInfo(state.psn),allAff=computeAllAffected();
  const nb=[...allAff.values()].filter(r=>r.kind==='blocked').length,nl=allAff.size-nb,w=worstOf(verdictLines());
  const scCat=state.scenarioAssign[state.psn];
  const ctx=scCat?`Escenario: tamaño ${scCat}`:state.model?`Tu avión: ${state.model}`:state.cat?`Tu avión: tamaño ${state.cat}`:`Asumido: tamaño ${p.max} (el mayor que admite)`;
  const multiTxt=state.selected.length>1?` (${state.selected.length} ocupadas)`:'';
  el.innerHTML=`
    <div class="pbadge ${w}">${state.psn}</div>
    <div class="pinfo">
      <div class="pinfo-top">
        <strong>PSN ${state.psn}${multiTxt}</strong>
        <span class="ptag ${sInfo.type}">${sInfo.shortTag}</span>
      </div>
      <small>${sInfo.sala} · ${ctx}</small>
    </div>
    <div class="pstatus">
      ${nb?`<span class="spill b">✕ ${nb} cerrada${nb>1?'s':''}</span>`:''}
      ${nl?`<span class="spill l">! ${nl} con límite</span>`:''}
      ${!allAff.size?'<span class="spill ok">✓ No cierra vecinas</span>':''}
      <span class="expand-hint">${state.open?'▼ Cerrar':'▲ Ver detalle'}</span>
    </div>`;
}

/* Pestaña 1: Restricciones */
function renderRes(){
  const box=$('p-res');
  if(!state.psn){
    box.innerHTML='<div class="empty-box">👆 Toca una posición en el mapa (o varias) para ver qué vecinas se cierran y cuál es su sala.</div>';
    return;
  }
  const sInfo=getSalaInfo(state.psn),lines=verdictLines(),w=worstOf(lines),allAff=computeAllAffected();
  const selResMap=getSelectedRestrictionMap();
  const activeSelWarnings=state.selected.length>1?selResMap.get(state.psn):null;
  const heroTone=(activeSelWarnings&&w==='ok')?'warn':w;

  let h=`
    <div class="alert-hero ${heroTone}">
      <div class="alert-hero-head">${w==='bad'?`✕ Tu avión NO cabe en la PSN ${state.psn}`:(w==='warn'||activeSelWarnings)?`⚠ PSN ${state.psn}: revisa estas condiciones`:`✓ PSN ${state.psn}: sí cabe`}</div>
      <ul class="rule-list">${
        (activeSelWarnings||[]).map(r=>`<li class="warn"><b>Aviso por tener varias ocupadas (por la PSN ${r.source}):</b> ${r.text}</li>`).join('')
      }${lines.map(l=>`<li class="${l[0]}">${l[1]}</li>`).join('')}</ul>
    </div>`;

  if(!allAff.size){
    h+=`<div class="empty-box" style="margin-bottom:12px"><b>✓ No cierra a ninguna vecina:</b> ocupar ${state.selected.join(', ')} no bloquea posiciones cercanas.</div>`;
  }else{
    for(const k of ['blocked','limited']){
      const it=[...allAff].filter(([,info])=>info.kind===k);
      if(!it.length)continue;
      h+=`<div class="sec-title">${k==='blocked'?'Vecinas que NO se pueden usar':'Vecinas que quedan con límite'} (${it.length})</div>`+
        it.map(([t,info])=>`
          <button class="aff-card ${k}" data-t="${t}">
            <div class="aff-num">${t}</div>
            <div class="aff-txt">
              <strong>${info.reasons.map(r=>fh(r.head)).join(' · ')}</strong>
              <span>${info.reasons.map(r=>`<b>[Por la ${r.source}]</b> ${r.text}`).join(' ')}</span>
            </div>
            <div class="aff-go">›</div>
          </button>`).join('');
    }
  }

  h+=`<div class="sec-title">${sInfo.isGre?'Recinto y Horarios de Funcionamiento':(P[state.psn].gate==='Manto'?'Condición Operativa de Posición':'Sala de embarque de la PSN '+state.psn)}</div>
    <div class="sala-card ${sInfo.type==='remote'?'remote':sInfo.type==='swing'?'swing':''}">
      <div class="sala-row">
        <div class="sala-ico">${sInfo.isGre?'🔊':sInfo.noWorkNote?'🚫':sInfo.type==='remote'?'🚌':sInfo.type==='car'?'🔧':'🚪'}</div>
        <div class="sala-main">
          <strong>${sInfo.sala}</strong>
          <p>${sInfo.desc}</p>
        </div>
      </div>
      ${sInfo.isRemote?`
        <div class="rem-split">
          <div class="rem-box"><b>🌎 Vuelo Remoto Internacional:</b>${sInfo.intlSalas}</div>
          <div class="rem-box"><b>🇨🇴 Vuelo Remoto Nacional:</b>${sInfo.nalSalas}</div>
        </div>`:''}
      ${sInfo.isGre?`
        <div class="rem-split">
          ${sInfo.greSchedule.map(item=>`<div class="rem-box"><b style="color:#0369a1">🕒 ${item.label}:</b>${item.hours}</div>`).join('')}
        </div>`:''}
    </div>`;

  box.innerHTML=h;
  box.querySelectorAll('.aff-card').forEach(b=>b.onclick=()=>{
    const t=b.dataset.t;
    setOpen(false);
    if(nodes[t]){goTo(camBox(boxOf([...state.selected,t]),110));flash(t);}
  });
}

/* Pestaña 2: Simular Avión */
function renderAir(){
  const p=state.psn?P[state.psn]:null,cx=$('ctx');
  if(state.model){
    cx.innerHTML=`<div class="sim-bar active"><span>✈ Tu avión: <b>${state.model}</b> (tamaño ${catOf(state.model)})</span><button id="clr" aria-label="Quitar">✕</button></div>`;
  }else if(state.cat){
    cx.innerHTML=`<div class="sim-bar active"><span>Tu avión: <b>tamaño ${state.cat}</b></span><button id="clr" aria-label="Quitar">✕</button></div>`;
  }else{
    cx.innerHTML=`<div class="sim-bar"><span>Elige el <b>tamaño</b> o el <b>modelo</b> de tu avión para ver qué se bloquea:</span></div>`;
  }
  const clr=$('clr');if(clr)clr.onclick=()=>{state.model=null;state.cat=null;render();};

  const cb=$('cbtns');cb.replaceChildren();
  for(const c of CATS){
    const b=document.createElement('button');
    b.className='cpill'+(!state.model&&state.cat===c?' on':'');
    b.textContent=`${c} · ${CAT_INFO[c].name.replace(/^Cat\. \w \(|\)$/g,'')} (${CAT_INFO[c].span})`;
    if(p&&!(c>=p.min&&c<=p.max&&p.groups.some(g=>g[0]===c)))b.disabled=true;
    b.onclick=()=>{state.model=null;state.cat=(state.cat===c&&!state.model)?null:c;render();avisoSelNoCabe();};
    cb.append(b);
  }

  const ml=$('mlist');
  if(!p){ml.innerHTML='<div class="empty-box">👆 Primero toca una posición en el mapa; después elige aquí tu avión.</div>';return;}
  const q=state.q.trim().toUpperCase();let html='',total=0;
  for(const g of p.groups){
    const codes=(DATA.models[g]||[]).filter(c=>!q||c.includes(q));
    if(!codes.length)continue;
    total+=codes.length;
    html+=`<div class="gh">${GROUP_DESC[g]||g}</div><div class="chips">`+
      codes.map(c=>`<button class="mchip${state.model===c?' on':''}${physBanned(state.psn,c)?' off':''}" data-m="${c}">${c}</button>`).join('')+'</div>';
  }
  ml.innerHTML=(q&&!total?'<div class="empty-box">No hay modelos que coincidan con “'+q+'” en esta posición.</div>':html);
  ml.querySelectorAll('.mchip').forEach(b=>b.onclick=()=>{state.model=b.dataset.m;state.cat=null;setTab('res',true);render();});
}

/* Pestaña 3: Datos Técnicos */
function renderDat(){
  const box=$('p-dat');
  if(!state.psn){box.innerHTML='<div class="empty-box">👆 Toca una posición en el mapa para ver su sala y sus datos.</div>';return;}
  const p=P[state.psn],sInfo=getSalaInfo(state.psn),ph=humanPhysical(p.physical);
  box.innerHTML=`
    <div class="kv-grid">
      <div class="kv full"><small>Tipo de posición y sala</small><strong>PSN ${state.psn} · ${sInfo.shortTag} (${sInfo.sala})</strong></div>
      <div class="kv"><small>Avión más pequeño permitido</small><strong>${CAT_INFO[p.min].name}</strong></div>
      <div class="kv"><small>Avión más grande permitido</small><strong>${CAT_INFO[p.max].name}</strong></div>
      <div class="kv full"><small>Límite físico del lugar</small><strong>${ph||'Ninguno en especial'}</strong></div>
      ${sInfo.noWorkNote?`<div class="kv full" style="background:#fffbeb;border-color:#fcd34d"><small style="color:#92400e">Restricción de Trabajos (G4–G9)</small><strong style="color:#78350f">${sInfo.noWorkNote}</strong></div>`:''}
      ${sInfo.isGre?`<div class="kv full" style="background:#f0f9ff;border-color:#bae6fd"><small style="color:#0369a1">Horarios de Funcionamiento GRE (G1)</small><strong style="color:#0c4a6e">24 horas (00:00 – 23:59 LT) · Mínima y alta potencia dentro del recinto acústico, previa autorización de OPAIN / Torre.</strong></div>`:''}
      <div class="kv full"><small>Modelos permitidos (por grupo)</small><strong>${p.groups.join(', ')}</strong></div>
    </div>`;
}

function render(){renderMap();renderSelBar();renderFab();renderOccMenu();renderPeek();renderRes();renderAir();renderDat();if(window.__v28Sync)window.__v28Sync();}

