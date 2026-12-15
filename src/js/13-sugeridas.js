/* ===== v68: posiciones sugeridas (no restrictivas) por prioridad ===== */
const PREFK='psn_v68_pref';
let PREFU=[];
try{const t=JSON.parse(localStorage.getItem(PREFK)||'[]');if(Array.isArray(t))PREFU=t;}catch(e){}
function savePrefU(){try{localStorage.setItem(PREFK,JSON.stringify(PREFU));__touch();}catch(e){}}
const PREF_TXT={aerolinea:'Aerolínea',cat:'Tamaño',modelo:'Modelo',zona:'Tipo de vuelo'};
const PREF_ZONA={nacional:'Nacional',internacional:'Internacional',t2:'Puente aéreo (T2)',carga:'Carga'};
/* puntaje: 30 para alta, 20 media, 10 baja; 0 si no aplica */
function prefUsuario(id,info){
  if(!PREFU.length||!info)return 0;
  let p=0;
  for(const r of PREFU){
    if(!r.psns||!r.psns.includes(id))continue;
    const v=(r.valor||'').toUpperCase();
    let ok=false;
    if(r.tipo==='aerolinea')ok=(info.cd||'').toUpperCase()===v;
    else if(r.tipo==='cat')ok=(info.cat||'').toUpperCase()===v;
    else if(r.tipo==='modelo')ok=(info.modelo||'').toUpperCase()===v;
    else if(r.tipo==='zona')ok=(info.zona||'').toLowerCase()===(r.valor||'').toLowerCase();
    if(ok)p=Math.max(p,40-10*(+r.nivel||1));
  }
  return p;
}
/* la sugerida de mayor prioridad que esté libre manda sobre el orden de muelles */
function psnSugerida(info,cat,taken,blk){
  if(!PREFU.length)return null;
  let mejor=null,pt=0,co=0;
  for(const id of IDS){
    const pu=prefUsuario(id,info);if(!pu)continue;
    const p=P[id];if(!p)continue;
    if(taken&&taken.has(id))continue;
    if(blk&&blk.get&&blk.get(id)>0)continue;
    if(p.gate==='Manto'||p.gate==='Recinto')continue;
    if(CATS.indexOf(cat)<CATS.indexOf(p.min)||CATS.indexOf(cat)>CATS.indexOf(p.max))continue;
    const c=costoPsn(id,cat);
    if(pu>pt||(pu===pt&&c<co)){mejor=id;pt=pu;co=c;}
  }
  return mejor;
}
function prefValores(tipo){
  if(tipo==='aerolinea')return BOG_AIRLINES.map(a=>[a.code,a.code+' · '+a.name]);
  if(tipo==='cat')return CATS.map(c=>[c,c+' · '+(CAT_CORTO[c]||'')]);
  if(tipo==='zona')return Object.entries(PREF_ZONA);
  const ms=[...new Set(Object.values(DATA.models).flat())].sort();
  return ms.map(m=>[m,m+' (cat '+(catOf(m)||'?')+')']);
}
function pfLlenaValores(){
  const t=$('pfTipo').value,sel=$('pfValor');
  sel.replaceChildren();
  for(const [v,txt] of prefValores(t)){const o=document.createElement('option');o.value=v;o.textContent=txt;sel.append(o);}
}
function renderPref(){
  const box=$('pfList');if(!box)return;
  box.replaceChildren();
  if(!PREFU.length){box.innerHTML='<p class="re-help">Todavía no hay posiciones sugeridas. Agrega una arriba o carga el ejemplo.</p>';return;}
  PREFU.forEach((r,i)=>{
    const d=document.createElement('div');d.className='pref-card';
    const nivel=['','Alta','Media','Baja'][+r.nivel||1];
    const etq=r.tipo==='zona'?(PREF_ZONA[r.valor]||r.valor):r.valor;
    d.innerHTML='<span class="pc-n n'+(+r.nivel||1)+'">'+nivel+'</span>'+
      '<span class="pc-t">'+esc(PREF_TXT[r.tipo]||r.tipo)+' <b>'+esc(etq)+'</b> → '+esc((r.psns||[]).join(', '))+
      '<small>'+(r.psns||[]).length+' posiciones sugeridas · no restringe</small></span>';
    const b=document.createElement('button');b.textContent='Quitar';
    b.onclick=()=>{PREFU.splice(i,1);savePrefU();renderPref();render();};
    d.append(b);box.append(d);
  });
}
function pfAgregar(){
  const tipo=$('pfTipo').value,valor=$('pfValor').value;
  const nivel=+((document.querySelector('#pfNivel button.on')||{}).dataset||{}).n||1;
  const txt=$('pfPsns').value||'';
  const ids=txt.split(/[,\s]+/).map(x=>x.trim().toUpperCase()).filter(Boolean);
  const buenas=[],malas=[];
  for(const x of ids){const k=Object.keys(P).find(q=>q.toUpperCase()===x);if(k)buenas.push(k);else malas.push(x);}
  if(!buenas.length){$('pfMsg').textContent='Escribe al menos una posición válida (ej. 73, 71, F2).';return;}
  PREFU.push({tipo,valor,nivel,psns:buenas});
  savePrefU();renderPref();render();
  $('pfPsns').value='';
  $('pfMsg').textContent=malas.length?('Agregada. No se reconocieron: '+malas.join(', ')):'Agregada: '+buenas.length+' posiciones sugeridas.';
  toast('Sugerencia guardada: '+(PREF_TXT[tipo]||tipo)+' '+valor+' → '+buenas.join(', '));
}
function pfEjemplo(){
  PREFU=[
    {tipo:'aerolinea',valor:'AV',nivel:1,psns:['71','72','73','74','75','76','79','80','81','83','84','85','86','87','88','89']},
    {tipo:'aerolinea',valor:'P5',nivel:1,psns:['71','72','73','74','75','76']},
    {tipo:'aerolinea',valor:'LA',nivel:1,psns:['11','12','13','15','17','19','20','22','24']},
    {tipo:'zona',valor:'t2',nivel:1,psns:['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10']},
    {tipo:'zona',valor:'internacional',nivel:1,psns:['34','35','36','37','38','39','40','41','43','45','47','48','49','51','52','53','54','55','56']},
    {tipo:'cat',valor:'E',nivel:2,psns:['29','32','35','38','41','45','49','52','55']},
    {tipo:'zona',valor:'carga',nivel:1,psns:['E18','E19','E20','E21','E22','E23','E24','E25','E26','E27','E28']}
  ];
  savePrefU();renderPref();render();toast('Ejemplo cargado: muelles por aerolínea, puente aéreo, internacional, grandes y carga.');
}
setTimeout(()=>{
  const t=$('pfTipo');if(!t)return;
  t.onchange=pfLlenaValores;pfLlenaValores();
  document.querySelectorAll('#pfNivel button').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('#pfNivel button').forEach(x=>x.classList.toggle('on',x===b));
  });
  $('pfAdd').onclick=pfAgregar;
  $('pfDemo').onclick=pfEjemplo;
  $('pfClear').onclick=()=>{if(!PREFU.length)return;PREFU=[];savePrefU();renderPref();render();toast('Sugerencias borradas.');};
  renderPref();
},0);

/* ---- guardar y descargar ---- */
function saveAndDownload(){
  try{
    persistRules();saveTwy();savePR();savePos();
    const keys=CKEYS.concat(['psn_v29_prefs']);
    const o={ts:Date.now(),date:new Date().toISOString(),keys:{}};
    for(const k of keys){const v=localStorage.getItem(k);if(v!=null)o.keys[k]=v;}
    try{localStorage.setItem('psn_v30_ts',String(o.ts));}catch(e){}
    const json=JSON.stringify(o).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
    const A='/*EM'+'B*/',Z='/*EMB_'+'END*/';
    const re=/\/\*EMB\*\/[\s\S]*?\/\*EMB_END\*\//;
    if(!re.test(PRISTINE.body))throw new Error('No se encontró el espacio para guardar los datos.');
    const body=PRISTINE.body.replace(re,()=>A+json+Z);
    const html='<!DOCTYPE html>\n<html lang="'+PRISTINE.lang+'">\n<head>'+PRISTINE.head+'</head>\n<body>'+body+'</body>\n</html>';
    const d=new Date(),p2=n=>String(n).padStart(2,'0');
    const name='Mapa_El_Dorado_editado_'+d.getFullYear()+p2(d.getMonth()+1)+p2(d.getDate())+'_'+p2(d.getHours())+p2(d.getMinutes())+'.html';
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html'}));a.download=name;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    toast('✓ Guardado. Se descargó '+name);
  }catch(err){toast('No se pudo descargar: '+err.message,true);}
}
$('zsave').onclick=saveAndDownload;$('reSave').onclick=saveAndDownload;
$('reUseEmb').onclick=()=>{
  if(!EMB||!confirm('¿Reemplazar lo que tienes en este navegador por la versión guardada dentro de este archivo?'))return;
  try{for(const k in EMB.keys)localStorage.setItem(k,EMB.keys[k]);localStorage.setItem('psn_v30_ts',String(Date.now()));location.reload();}catch(e){toast('No se pudo aplicar.',true);}
};
/* copia JSON ahora incluye calles y ubicaciones */
$('reExport').onclick=()=>{
  try{
    const blob=new Blob([JSON.stringify({version:2,exportado:new Date().toISOString(),rules:RULES,pos:P,taxi:TAXI,blds:BLDG,ubicaciones:POS},null,1)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='restricciones_psn_el_dorado.json';document.body.append(a);a.click();a.remove();reMsg('Copia descargada.');
  }catch(e){reMsg('No se pudo descargar: '+e.message,true);}
};
$('reImport').onchange=e=>{
  const f=e.target.files[0];if(!f)return;const fr=new FileReader();
  fr.onload=()=>{try{
    const d=JSON.parse(fr.result);applyRulesData(d);persistRules();
    if(Array.isArray(d.taxi)&&d.taxi.length){TAXI=d.taxi.filter(x=>x&&Array.isArray(x.pts));saveTwy();drawTwy();}
    if(Array.isArray(d.blds)){BLDG=d.blds.filter(x=>x&&Array.isArray(x.pts));saveBld();drawBld();}
    renderEdLists();
    if(d.ubicaciones&&typeof d.ubicaciones==='object'){POS={geo:d.ubicaciones.geo||{},esq:d.ubicaciones.esq||{}};savePos();
      for(const id in POS.geo)if(GEO.pos[id]){Object.assign(GEO.pos[id],POS.geo[id]);if(window.__geoOn)Object.assign(L[id],POS.geo[id]);}
      if(!window.__geoOn)for(const id in POS.esq)if(L[id])Object.assign(L[id],POS.esq[id]);
      for(const id of IDS)if(nodes[id]&&L[id])placeNode(id);}
    render();renderRulesList();renderPosList();renderGrouped();updStat();reMsg('Copia cargada: '+RULES.length+' reglas.');
  }catch(err){reMsg('No se pudo cargar: '+err.message,true);}};
  fr.readAsText(f);e.target.value='';
};
if(EMB&&EMB.date){try{const dd=new Date(EMB.date);$('reStat').dataset.saved=dd.toLocaleString('es-CO');}catch(e){}}


