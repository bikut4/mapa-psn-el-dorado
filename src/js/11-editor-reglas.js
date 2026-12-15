/* ===================== v29: EDITOR DE RESTRICCIONES ===================== */
const RKEY='psn_v29_rules';
const ORIG=JSON.parse(JSON.stringify({rules:RULES,pos:P}));
const GROUPS=Object.keys(DATA.models);
const CATLBL={B:'B · pequeño',C:'C · mediano (A320, B737)',D:'D · med-grande (B757/767)',E:'E · grande (B787/777/A330)',F:'F · súper (A380/B747-8)'};
function persistRules(){
  RULES_VER++;try{localStorage.setItem(RKEY,JSON.stringify({rules:RULES,pos:P}));__touch();}catch(e){}}
function applyRulesData(d){
  RULES_VER++;   /* v73: olvida lo guardado del cálculo de restricciones */
  if(!d||!Array.isArray(d.rules))throw new Error('El archivo no tiene una lista de reglas válida.');
  for(const r of d.rules)if(!r||typeof r.source!=='string'||typeof r.target!=='string'||typeof r.condition!=='string'||typeof r.effect!=='string')throw new Error('Hay reglas con formato inválido.');
  RULES.splice(0,RULES.length,...d.rules.map(r=>({source:r.source,target:r.target,condition:r.condition,effect:r.effect})));
  if(d.pos&&typeof d.pos==='object')for(const id in d.pos)if(P[id])Object.assign(P[id],d.pos[id]);
}
try{const s=JSON.parse(localStorage.getItem(RKEY)||'null');if(s)applyRulesData(s);}catch(e){}
const jsonEq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function ruleKey(r){return r.source+'|'+r.target+'|'+r.condition+'|'+r.effect;}
function effKind(e){const U=e.trim().toUpperCase();return U==='X'?'x':U.startsWith('MAX')?'m':U.startsWith('MOVE')?'v':'n';}
function ruleParts(r){
  const c=r.condition.trim(),cond=/^any$/i.test(c)?'cualquier avión':'avión '+c.replace(/\s+/g,'').replace(/,/g,' o ');
  const e=r.effect.trim(),U=e.toUpperCase();let tg,tx;
  if(U==='X'){tg='<span class="tg x">NO se puede usar</span>';tx='';}
  else if(U.startsWith('MAX')){tg='<span class="tg m">Con límite</span>';tx='solo aviones hasta tamaño '+(U.match(/^MAX\s*([B-F])/)||[0,'?'])[1];}
  else if(U.startsWith('MOVE:')){tg='<span class="tg v">Movimiento</span>';tx=e.slice(5).trim();}
  else{tg='<span class="tg n">Sin estos modelos</span>';tx=e.replace(/^no\s*/i,'');}
  return{cond,tg,tx};
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function renderRulesList(){
  const q=$('reQ').value.trim().toUpperCase(),box=$('reList');box.replaceChildren();
  const orig=new Set(ORIG.rules.map(ruleKey));let n=0;
  RULES.forEach((r,i)=>{
    if(q&&!(r.source.toUpperCase()===q||r.target.toUpperCase()===q||r.source.toUpperCase().startsWith(q)||r.target.toUpperCase().startsWith(q)))return;
    n++;const p=ruleParts(r),card=document.createElement('div');card.className='re-card'+(orig.has(ruleKey(r))?'':' mod');
    card.innerHTML=`<div class="tx">Si en la <b>${esc(r.source)}</b> hay ${esc(p.cond)} → <b>${r.target===r.source?'ella misma':'PSN '+esc(r.target)}</b><br>${p.tg} ${esc(p.tx)}</div><div class="ac"><button data-a="e">Editar</button><button data-a="d" class="del">Borrar</button></div>`;
    card.querySelector('[data-a=e]').onclick=()=>openRuleForm(i);
    card.querySelector('[data-a=d]').onclick=()=>{if(confirm(`¿Borrar la regla de la ${r.source} hacia la ${r.target}?`)){RULES.splice(i,1);persistRules();render();renderRulesList();updStat();}};
    box.append(card);
  });
  if(!n)box.innerHTML='<div class="empty-box">No hay reglas para esa búsqueda.</div>';
}
function updStat(){
  const orig=new Set(ORIG.rules.map(ruleKey)),cur=new Set(RULES.map(ruleKey));
  let add=0,rem=0;for(const k of cur)if(!orig.has(k))add++;for(const k of orig)if(!cur.has(k))rem++;
  let pc=0;for(const id in P)if(!jsonEq(P[id],ORIG.pos[id]))pc++;
  $('reStat').textContent=`${RULES.length} reglas · ${add||rem||pc?`${add} nuevas/modificadas, ${rem} quitadas, ${pc} posiciones cambiadas`:'sin cambios sobre las originales'}`;
}
function chipSet(el,items,selected,labelFn,onChange){
  el.replaceChildren();
  for(const it of items){const b=document.createElement('button');b.type='button';b.textContent=labelFn?labelFn(it):it;b.className=selected.has(it)?'on':'';
    b.onclick=()=>{selected.has(it)?selected.delete(it):selected.add(it);b.classList.toggle('on');onChange&&onChange();};el.append(b);}
}
function openForm(html){$('reForm').innerHTML=html;$('reFormBg').classList.add('open');}
function closeForm(){$('reFormBg').classList.remove('open');}
$('reFormBg').onclick=e=>{if(e.target===$('reFormBg'))closeForm();};
function openRuleForm(idx){
  const isNew=idx==null,r=isNew?{source:'',target:'',condition:'Any',effect:'X'}:RULES[idx];
  const cset=new Set(),isAny=/^any$/i.test(r.condition.trim());
  if(!isAny)for(const tk of condTokens(r.condition))cset.add(tk);
  let eT='x',mx='C',noList=new Set(),mv='';
  const U=r.effect.trim().toUpperCase();
  if(U.startsWith('MAX')){eT='max';mx=(U.match(/^MAX\s*([B-F])/)||[0,'C'])[1];}
  else if(U.startsWith('MOVE:')){eT='move';mv=r.effect.trim().slice(5).trim();}
  else if(U.startsWith('NO')){eT='no';r.effect.replace(/^no\s*/i,'').split(',').map(s=>s.trim()).filter(Boolean).forEach(s=>noList.add(s));}
  openForm(`<h3>${isNew?'Nueva regla':'Editar regla'}</h3>
   <label class="f">Posición que está ocupada</label><input type="text" id="rfS" list="reIds" value="${esc(r.source)}" placeholder="ej. 29" autocomplete="off">
   <label class="f">Posición que se ve afectada</label><input type="text" id="rfT" list="reIds" value="${esc(r.target)}" placeholder="ej. 30" autocomplete="off">
   <label class="f">¿Qué avión hay en la posición ocupada?</label>
   <select id="rfC"><option value="any">Cualquier avión</option><option value="sel">Solo estos tamaños / grupos…</option></select>
   <div id="rfCsel"><div class="chips" id="rfCats"></div><div class="chips" id="rfGrps"></div></div>
   <label class="f">¿Qué pasa con la posición afectada?</label>
   <select id="rfE"><option value="x">NO se puede usar (queda cerrada)</option><option value="max">Se puede usar, pero solo aviones hasta un tamaño</option><option value="no">Se puede usar, pero sin ciertos modelos o grupos</option><option value="move">Restricción de movimiento / remolque (texto)</option></select>
   <div id="rfEmax"><div class="chips" id="rfMax"></div></div>
   <div id="rfEno"><div class="chips" id="rfNoG"></div><label class="f">Modelos extra (códigos separados por coma)</label><input type="text" id="rfNoX" placeholder="ej. 77W, 744"></div>
   <div id="rfEmv"><textarea id="rfMv" placeholder="Describe la restricción de movimiento…">${esc(mv)}</textarea></div>
   <div class="warn" id="rfW"></div>
   <div class="btns"><button id="rfCancel">Cancelar</button><button class="ok" id="rfSave">Guardar regla</button></div>`);
  $('rfC').value=isAny?'any':'sel';$('rfE').value=eT;
  const cats=new Set([...cset].filter(x=>/^[B-F]$/.test(x))),grps=new Set([...cset].filter(x=>!/^[B-F]$/.test(x)));
  chipSet($('rfCats'),CATS,cats,c=>'Tamaño '+c);chipSet($('rfGrps'),GROUPS,grps,g=>'Grupo '+g);
  const mxs=new Set([mx]);const mxEl=$('rfMax');
  const drawMax=()=>{mxEl.replaceChildren();for(const c of CATS){const b=document.createElement('button');b.type='button';b.textContent=CATLBL[c];b.className=mxs.has(c)?'on':'';b.onclick=()=>{mxs.clear();mxs.add(c);drawMax();};mxEl.append(b);}};drawMax();
  const known=new Set(GROUPS);const extra=[...noList].filter(x=>!known.has(x));
  const noG=new Set([...noList].filter(x=>known.has(x)));chipSet($('rfNoG'),GROUPS,noG,g=>g);$('rfNoX').value=extra.join(', ');
  const vis=()=>{$('rfCsel').style.display=$('rfC').value==='sel'?'':'none';const e=$('rfE').value;$('rfEmax').style.display=e==='max'?'':'none';$('rfEno').style.display=e==='no'?'':'none';$('rfEmv').style.display=e==='move'?'':'none';};
  $('rfC').onchange=vis;$('rfE').onchange=vis;vis();
  $('rfCancel').onclick=closeForm;
  $('rfSave').onclick=()=>{
    const s=$('rfS').value.trim().toUpperCase(),tg=$('rfT').value.trim().toUpperCase(),W_=$('rfW');
    if(!P[s]||!P[tg]){W_.textContent='La posición ocupada y la afectada deben existir (ej. 29, 30, E6, F1, G2).';return;}
    let cond='Any';
    if($('rfC').value==='sel'){const tk=[...cats,...grps];if(!tk.length){W_.textContent='Elige al menos un tamaño o grupo, o usa «Cualquier avión».';return;}cond=tk.join(', ');}
    let eff;const e=$('rfE').value;
    if(e==='x')eff='X';
    else if(e==='max')eff='max '+[...mxs][0];
    else if(e==='no'){const l=[...noG,...$('rfNoX').value.split(',').map(x=>x.trim().toUpperCase()).filter(Boolean)];if(!l.length){W_.textContent='Elige al menos un grupo o modelo.';return;}eff='no '+l.join(',');}
    else{const v=$('rfMv').value.trim();if(!v){W_.textContent='Escribe la restricción de movimiento.';return;}eff='MOVE:'+v;}
    const nr={source:s,target:tg,condition:cond,effect:eff};
    if(isNew)RULES.unshift(nr);else RULES[idx]=nr;
    persistRules();closeForm();render();renderRulesList();updStat();
  };
}
function renderPosList(){
  const q=$('rpQ').value.trim().toUpperCase(),box=$('rpList');box.replaceChildren();let n=0;
  for(const id of IDS){
    if(q&&!id.toUpperCase().startsWith(q))continue;n++;
    const p=P[id],card=document.createElement('div');card.className='re-card'+(jsonEq(p,ORIG.pos[id])?'':' mod');
    card.innerHTML=`<div class="tx"><b>PSN ${esc(id)}</b> · tamaños <b>${esc(p.min)}–${esc(p.max)}</b><br><small>${esc((p.groups||[]).join(', '))}${p.physical&&p.physical!=='N/A'?' · '+esc(p.physical):''}</small></div><div class="ac"><button>Editar</button></div>`;
    card.querySelector('button').onclick=()=>openPosForm(id);box.append(card);
  }
  if(!n)box.innerHTML='<div class="empty-box">No hay posiciones para esa búsqueda.</div>';
}
function openPosForm(id){
  const p=P[id],gs=new Set(p.groups||[]);
  openForm(`<h3>Límites de la PSN ${esc(id)}</h3>
   <div class="row2"><div><label class="f">Avión más pequeño</label><select id="pfMin">${CATS.map(c=>`<option ${c===p.min?'selected':''}>${c}</option>`).join('')}</select></div>
   <div><label class="f">Avión más grande</label><select id="pfMax">${CATS.map(c=>`<option ${c===p.max?'selected':''}>${c}</option>`).join('')}</select></div></div>
   <label class="f">Grupos de aviones admitidos</label><div class="chips" id="pfG"></div>
   <label class="f">Nota física del lugar</label><input type="text" id="pfPh" value="${esc(p.physical||'')}" placeholder="N/A si no hay límite">
   <label class="f">Sala / puerta asociada</label><input type="text" id="pfGate" value="${esc(p.gate||'')}">
   <div class="warn" id="pfW"></div>
   <div class="btns"><button id="pfCancel">Cancelar</button><button id="pfOrig">Restaurar</button><button class="ok" id="pfSave">Guardar</button></div>`);
  chipSet($('pfG'),GROUPS,gs,g=>g);
  $('pfCancel').onclick=closeForm;
  $('pfOrig').onclick=()=>{if(ORIG.pos[id])Object.assign(P[id],JSON.parse(JSON.stringify(ORIG.pos[id])));persistRules();closeForm();render();renderPosList();updStat();};
  $('pfSave').onclick=()=>{
    const mn=$('pfMin').value,mx=$('pfMax').value;
    if(CATS.indexOf(mn)>CATS.indexOf(mx)){$('pfW').textContent='El avión más pequeño no puede ser mayor que el más grande.';return;}
    Object.assign(p,{min:mn,max:mx,groups:[...gs],physical:$('pfPh').value.trim()||'N/A',gate:$('pfGate').value.trim()});
    persistRules();closeForm();render();renderPosList();updStat();
  };
}
function openRules(open){
  $('rulesEd').classList.toggle('open',open);
  if(open){
    $('reIds').innerHTML=IDS.map(i=>`<option value="${i}">`).join('');
    renderRulesList();renderPosList();updStat();
  }
}
$('openRules').onclick=()=>{openLayers(false);openRules(true);};
$('reClose').onclick=()=>openRules(false);
$('reQ').oninput=renderRulesList;$('rpQ').oninput=renderPosList;
$('reNew').onclick=()=>openRuleForm(null);
document.querySelectorAll('.re-tabs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('.re-tabs button').forEach(x=>x.classList.toggle('on',x===b));
  for(const k of['rules','pos','bak'])$('rt-'+k).hidden=(k!==b.dataset.rt);
});
const reMsg=(m,bad)=>{$('reMsg').textContent=m;$('reMsg').style.color=bad?'#b91c1c':'#166534';};
$('reExport').onclick=()=>{
  try{
    const blob=new Blob([JSON.stringify({version:1,exportado:new Date().toISOString(),rules:RULES,pos:P},null,1)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='restricciones_psn_el_dorado.json';document.body.append(a);a.click();a.remove();
    reMsg('Copia descargada.');
  }catch(e){reMsg('No se pudo descargar: '+e.message,true);}
};
$('reImport').onchange=e=>{
  const f=e.target.files[0];if(!f)return;const fr=new FileReader();
  fr.onload=()=>{try{applyRulesData(JSON.parse(fr.result));persistRules();render();renderRulesList();renderPosList();updStat();reMsg('Copia cargada: '+RULES.length+' reglas.');}catch(err){reMsg('No se pudo cargar: '+err.message,true);}};
  fr.readAsText(f);e.target.value='';
};
$('reReset').onclick=()=>{
  if(!confirm('¿Descartar todos tus cambios y volver a las reglas originales?'))return;
  RULES.splice(0,RULES.length,...JSON.parse(JSON.stringify(ORIG.rules)));
  for(const id in ORIG.pos)Object.assign(P[id],JSON.parse(JSON.stringify(ORIG.pos[id])));
  try{localStorage.removeItem(RKEY);}catch(e){}
  render();renderRulesList();renderPosList();updStat();reMsg('Reglas originales restauradas.');
};


