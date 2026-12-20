/* ===================== v35: OCUPACIÓN ESTIMADA (datos públicos) ===================== */
const OCU_EMB=/*@ocupacion_emb@*/;
const OCU_URL='https://raw.githubusercontent.com/bikut4/mapa-psn-el-dorado/main/data/ocupacion.json';
let OCU=OCU_EMB;
const ocuByPsn=()=>{const m=new Map();for(const a of (OCU.aeronaves||[]))if(a.psn&&a.estado!=='rodando')m.set(a.psn,a);return m;};
const ASG_COL={adsb:'#14b8a6',sala:'#7dd3fc',criterio:'#a16207'};
function paintAsg(g){
  const vistos=new Set();
  for(const r of (ASG||[])){
    if(!r.psn)continue;
    const n=nodes[r.psn],p=L[r.psn];
    if(!n||!p||n.g.style.display==='none'||vistos.has(r.psn))continue;
    vistos.add(r.psn);
    const c=ASG_COL[r.origen]||'#a16207';
    S('circle',{cx:p.x,cy:p.y,r:(n.s/2+30),class:'ocu-ring',style:'stroke:'+c},g);
    const alt=(vistos.size%2)?18:0;
    const tt=S('text',{x:p.x,y:p.y-(n.s/2+38+alt),class:'ocu-lb',style:'fill:'+c},g);
    tt.textContent=(r.a.vuelo||r.a.cs||'');
  }
}
function paintOcu(){
  const g=$('g-ocu');g.replaceChildren();
  if(!LAY.ocu||!OCU)return;
  if(ASG&&ASG.some(r=>r.psn)){paintAsg(g);return;}
  const m=ocuByPsn();
  for(const [pid,a] of m){
    const n=nodes[pid],p=L[pid];if(!n||!p||n.g.style.display==='none')continue;
    if(SECFOCUS&&!enSector(pid,SECFOCUS)&&!state.selected.includes(pid))continue;
    S('circle',{cx:p.x,cy:p.y,r:(n.s/2+30),class:'ocu-ring'},g);
    const tt=S('text',{x:p.x,y:p.y-(n.s/2+40),class:'ocu-lb'},g);tt.textContent=a.cs;
  }
  if(window.__geoOn&&!SECFOCUS)for(const a of (OCU.aeronaves||[])){
    if(a.estado!=='rodando'&&a.estado!=='fuera')continue;
    const w=ll2w(a.lat,a.lon);
    S('circle',{cx:w.x,cy:w.y,r:11,class:'ocu-dot'},g);
    const tt=S('text',{x:w.x,y:w.y-18,class:'ocu-lb'},g);tt.textContent=a.cs;
  }
}
const _rm35=renderMap;renderMap=function(){_rm35();paintOcu();};
const _rm50=renderMap;renderMap=function(){_rm50();applySectorFocus();};
const _al35=applyLayers;applyLayers=function(){_al35();$('g-ocu').style.display=LAY.ocu?'':'none';};
function renderOcu(){
  if(!OCU)return;
  $('ocuStamp').textContent='ADS-B: '+(OCU.adsb_hora_local||'?')+' · Tablero: '+(OCU.tablero_hora_local||'—')+' (hora de Bogotá)';
  const m=ocuByPsn(),mov=(OCU.aeronaves||[]).filter(a=>a.estado==='rodando'||a.estado==='fuera');
  const gates=Object.entries(OCU.uso_muelle||{});
  $('ocuSum').innerHTML=`<i class="on"><b>${m.size}</b>posiciones con avión</i><i><b>${mov.length}</b>en movimiento</i><i><b>${(OCU.aterrizajes||[]).length}</b>aterrizajes en 2 h</i>`;
  const on=ocuAllSelected(),nIds=ocuIds().length;
  const bAll=$('ocuAll');
  bAll.textContent=on?'✕ Quitar las '+nIds+' del mapa':'📍 Poner las '+nIds+' en el mapa';
  bAll.classList.toggle('off',on);
  bAll.disabled=!nIds;
  renderOcuLand();renderHist();renderAn();renderAsg();
  const L1=$('ocuList');L1.replaceChildren();
  if(!m.size)L1.innerHTML='<div class="empty-box">Ninguna aeronave coincide con una posición.</div>';
  for(const [pid,a] of [...m].sort((x,y)=>x[0].localeCompare(y[0],undefined,{numeric:true}))){
    const r=document.createElement('button');r.className='ocu-row';
    r.innerHTML=`<span class="oc-p">${esc(pid)}</span><span class="oc-t"><b>${esc(a.cs||'sin id')}</b><small>${esc(acDesc(a)||'tipo no publicado')} · a ${a.dist} m del centro</small></span>`;
    r.onclick=()=>{openOcuPanel(false);if(typeof focusPsn==='function')focusPsn(pid);};
    L1.append(r);
  }
  const L2=$('ocuMov');L2.replaceChildren();
  if(!mov.length)L2.innerHTML='<small class="lp-note">Ninguna.</small>';
  for(const a of mov){
    const r=document.createElement('button');r.className='ocu-row mov';
    r.innerHTML=`<span class="oc-p">${a.vel>=2?'↗':'·'}</span><span class="oc-t"><b>${esc(a.cs||'sin id')}</b><small>${esc(acDesc(a)||'tipo no publicado')} · ${a.vel>=2?Math.round(a.vel*3.6)+' km/h, rodando':'detenida fuera del área de posiciones'}</small></span>`;
    r.onclick=()=>{openOcuPanel(false);if(window.__geoOn){const w=ll2w(a.lat,a.lon);goTo({cx:w.x,cy:w.y,k:Math.max(cam.k,.9)},450);}};
    L2.append(r);
  }
  const G=$('ocuGates');G.replaceChildren();
  if(!gates.length)G.innerHTML='<small class="lp-note">Sin datos de puertas en esta muestra.</small>';
  for(const [p,info] of gates){
    const d=document.createElement('div');
    d.innerHTML=`<div class="ocu-stamp">Muelle ${esc(p)} · ${esc(info.zona)}</div><div class="ocu-g">${info.vuelos.map(v=>`<span>${esc(v)}</span>`).join('')}</div>`;
    G.append(d);
  }
  const pares=Object.entries(OCU.puertas_psn||{});
  $('ocuSrc').innerHTML='Fuentes: '+(OCU.fuentes||[]).map(f=>esc(f.nombre)).join(' · ')+
    (pares.length?'<br>Pares puerta↔PSN confirmados al cruzar las dos fuentes: '+pares.map(([g,p])=>`<b>${esc(g)} = PSN ${esc(p)}</b>`).join(', ')+'.':'')+
    '<br>Las aeronaves sin transpondedor encendido no aparecen, así que el conteo es un mínimo.'+
    '<br>El tipo de aeronave y la matrícula vienen de ADSBdb; no de Flightradar24, que no permite extracción automática.'+
    (OCU.bandas_psn&&Object.keys(OCU.bandas_psn).length?'<br>Bandas de equipaje ya vistas sobre una PSN: '+Object.entries(OCU.bandas_psn).map(([b,v])=>`<b>${esc(b)} → ${esc(v.map(x=>x.psn).join('/'))}</b>`).join(', ')+'. Esa tabla crece con cada foto.':'')+
    '<br>El tablero de llegadas publica la <b>banda de equipaje</b>, no la sala, así que por sí solo acota el sector y no la posición.';
}
const hhmm=ts=>new Date(ts*1000).toLocaleTimeString('es-CO',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Bogota'});
const acDesc=a=>[a.tipo?a.tipo+(a.cat?' · tamaño '+a.cat:''):null,a.matricula,a.operador].filter(Boolean).join(' · ');
let ocuWin=60;
function ocuLanded(){return (OCU.aterrizajes||[]).concat(radarLlegadas()).filter(a=>a.min<=ocuWin);}
function ocuLandedIds(){const s=new Set();for(const a of ocuLanded())if(a.psn&&P[a.psn])s.add(a.psn);return [...s];}
function ocuIds(){return [...ocuByPsn().keys()].filter(id=>P[id]);}
function ocuAssign(ids){
  const m=ocuByPsn(),as={};
  for(const id of ids){
    let cat=(m.get(id)||{}).cat;
    if(!cat)for(const a of (OCU.aterrizajes||[]))if(a.psn===id&&a.cat){cat=a.cat;break;}
    if(cat&&CATS.includes(cat))as[id]=cat;
  }
  return as;
}
function ocuSelect(ids,msg){
  if(!ids.length){toast('No hay posiciones que poner en el mapa.',true);return;}
  if(typeof clearFocus==='function')clearFocus(true);
  state.activeScenario=null;
  state.scenarioAssign=ocuAssign(ids);
  $('toggleOcc').classList.remove('occ-on');
  state.selected=ids.slice();state.psn=ids[0];state.model=null;state.cat=null;
  openOcuPanel(false);setDockVisible(true);setTab('res',false);render();
  goTo(camBox(boxOf(ids),120),460);
  const aff=computeAllAffected();let nb=0,nl=0;
  for(const [,i] of aff)i.kind==='blocked'?nb++:nl++;
  toast(msg.replace('{n}',ids.length)+' · '+(nb?nb+' vecinas se cierran':'ninguna vecina se cierra')+(nl?' · '+nl+' con límite':''));
}
function ocuAllSelected(){const ids=ocuIds();return ids.length>0&&ids.every(id=>state.selected.includes(id))&&state.selected.length===ids.length;}
function ocuPutAll(){
  const ids=ocuIds();
  if(!ids.length){toast('Ahora mismo no hay aeronaves sobre una posición.',true);return;}
  ocuSelect(ids,'{n} posiciones en el mapa');
}
function ocuClearAll(){state.selected=[];state.psn=null;setOpen(false);render();renderOcu();}
$('ocuAll').onclick=()=>{ocuAllSelected()?ocuClearAll():ocuPutAll();};
document.querySelectorAll('#ocuWin button').forEach(b=>b.onclick=()=>{
  ocuWin=+b.dataset.m;document.querySelectorAll('#ocuWin button').forEach(x=>x.classList.toggle('on',x===b));ASG=null;asgOnly=false;$('asgSolo').textContent='👁 Ver solo asignadas';renderAsg();render();renderOcuLand();
});
function renderOcuLand(){
  const l=ocuLanded(),ids=ocuLandedIds();
  const prob=l.filter(a=>!a.psn&&a.psn_probable&&a.psn_probable.length).length;
  const zon=l.filter(a=>!a.psn&&!(a.psn_probable&&a.psn_probable.length)&&a.zona).length;
  $('ocuLandSum').textContent=l.length+' aterrizajes en '+(ocuWin<60?ocuWin+' min':(ocuWin/60)+(ocuWin===60?' hora':' horas'))+' · '+ids.length+' con PSN confirmada'+(prob?' · '+prob+' probable'+(prob>1?'s':''):'')+(zon?' · '+zon+' solo con zona':'');
  const b=$('ocuLandAll');
  b.textContent=ids.length?'📍 Poner en el mapa '+(ids.length===1?'el ubicado':'los '+ids.length+' ubicados'):'Ninguno tiene posición conocida';
  b.disabled=!ids.length;
  const box=$('ocuLand');box.replaceChildren();
  if(!l.length){box.innerHTML='<small class="lp-note">Sin aterrizajes en esta ventana.</small>';return;}
  for(const a of l){
    const r=document.createElement('button');r.className='ocu-row'+(a.psn?'':' sinpos');
    const org=a.origen_tab||a.origen_nom;
    const det=[esc(acDesc(a)||'tipo no publicado'),org?'desde '+esc(org):null,a.banda?'banda '+esc(a.banda):null,'hace '+a.min+' min'].filter(Boolean).join(' · ');
    let badge;
    if(a.psn)badge=`<span class="oc-psn">PSN ${esc(a.psn)}</span>`;
    else if(a.psn_probable&&a.psn_probable.length)badge=`<span class="oc-ban">≈ PSN ${a.psn_probable.map(esc).join('/')}</span>`;
    else if(a.zona)badge=`<span class="oc-zon">${a.zona==='t2'?'Terminal 2':a.zona==='internacional'?'Zona intl':'Zona nal'}<br>${(OCU.zonas&&OCU.zonas[a.zona]?OCU.zonas[a.zona].n:'?')} posibles</span>`;
    else badge='<span class="oc-no">sin datos</span>';
    r.innerHTML=`<span class="oc-h">${hhmm(a.ts)}</span><span class="oc-t"><b>${esc(a.vuelo||a.cs||a.icao)}</b><small>${det}</small></span>`+badge;
    r.onclick=()=>landTap(a);
    box.append(r);
  }
}
$('ocuLandAll').onclick=()=>ocuSelect(ocuLandedIds(),'{n} posiciones de aterrizajes recientes');
const ZONA_IDS={nacional:id=>/^\d+$/.test(id)&&((+id>=11&&+id<=25)||(+id>=71&&+id<=89)),
 internacional:id=>/^\d+$/.test(id)&&+id>=17&&+id<=61,
 t2:id=>/^F\d+$/.test(id)};
function landTap(a){
  openOcuPanel(false);
  if(a.psn){if(typeof focusPsn==='function')focusPsn(a.psn);return;}
  if(a.psn_probable&&a.psn_probable.length){
    const ids=a.psn_probable.filter(p=>L[p]);
    if(ids.length){goTo(camBox(boxOf(ids),140),460);
      toast('No está confirmado: la banda '+a.banda+' ya se vio en la PSN '+a.psn_probable.join(' o ')+'.');return;}
  }
  if(a.zona&&ZONA_IDS[a.zona]){
    const ids=IDS.filter(id=>ZONA_IDS[a.zona](id)&&L[id]);
    if(ids.length)goTo(camBox(boxOf(ids),120),500);
    toast('La banda '+(a.banda||'')+' solo dice que fue '+(a.zona==='t2'?'por Terminal 2':'llegada '+a.zona)+': '+ids.length+' posiciones posibles.');
    return;
  }
  toast('Esta aeronave dejó de transmitir y no aparece en el tablero, así que no hay pista de su posición.');
}
const HIST_EMB=/*@historico_emb@*/;
let HIST=HIST_EMB, histSel=null;
const hLbl=x=>('0'+x.h).slice(-2)+':00';
function renderHist(){
  if(!HIST||!HIST.horas)return;
  $('histWin').textContent='Desde '+HIST.ventana.desde_txt+' hasta '+HIST.ventana.hasta_txt+' (hora de Bogotá) · '+HIST.horas.length+' horas';
  const mx=Math.max(1,HIST.max_nivel||1);
  const pk=new Set((HIST.pico_ocupacion||[]).map(x=>x.dia+' '+x.h));
  const tc=$('histTop');tc.replaceChildren();
  for(const p of (HIST.pico_ocupacion||[])){
    const b=document.createElement('button');
    b.textContent=('0'+p.h).slice(-2)+':00 · '+p.nivel;
    b.onclick=()=>selHour(HIST.horas.findIndex(h=>h.dia===p.dia&&h.h===p.h));
    tc.append(b);
  }
  const box=$('histBars');box.replaceChildren();
  HIST.horas.forEach((h,i)=>{
    const b=document.createElement('button');
    b.className=(pk.has(h.dia+' '+h.h)?'pico ':'')+(h.parcial?'par ':'')+(histSel===i?'sel':'');
    b.innerHTML=`<span class="vl">${h.nivel}</span><span class="bar" style="height:${Math.max(3,Math.round(h.nivel/mx*86))}px"></span><span class="lb">${('0'+h.h).slice(-2)}</span>`;
    b.onclick=()=>selHour(i);
    box.append(b);
  });
  if(histSel==null)histSel=HIST.horas.reduce((a,h,i,arr)=>h.parcial?a:(arr[a].nivel>=h.nivel&&!arr[a].parcial?a:i),0);
  selHour(histSel,true);
  $('histNote').textContent=(HIST.metrica||'')+' '+(HIST.limite||'');
}
function selHour(i,quiet){
  if(i==null||i<0||!HIST.horas[i])return;
  histSel=i;const h=HIST.horas[i];
  document.querySelectorAll('#histBars button').forEach((b,j)=>{b.classList.toggle('sel',j===i);if(j===i)try{b.scrollIntoView({block:'nearest',inline:'center',behavior:quiet?'auto':'smooth'});}catch(e){}});
  const rank=[...HIST.horas].filter(x=>!x.parcial).sort((a,b)=>b.nivel-a.nivel).findIndex(x=>x.dia===h.dia&&x.h===h.h)+1;
  const tot=IDS.length;
  $('histDet').innerHTML=`<b>${esc(h.dia)} · ${hLbl(h)}</b>${h.parcial?' <span style="opacity:.7">(hora incompleta)</span>':''}
   <div class="kv"><span>↓ ${h.llegadas} llegadas</span><span>↑ ${h.salidas} salidas</span><span>neto ${h.neto>0?'+':''}${h.neto}</span></div>
   <div class="kv"><span><b>${h.nivel}</b> aeronaves en tierra sobre el mínimo de la ventana</span></div>
   <div class="kv"><span>Puesto ${rank||'—'} de ${HIST.horas.filter(x=>!x.parcial).length} horas</span><span>≈ ${Math.round(h.nivel/tot*100)}% de las ${tot} posiciones</span></div>`;
  if(!quiet)toast(hLbl(h)+': '+h.llegadas+' llegadas, '+h.salidas+' salidas, nivel '+h.nivel);
}
const AN=/*@analisis_emb@*/;
const CATNOM={B:'B · pequeño',C:'C · mediano (A320, B737)',D:'D · med-grande (B757/767)',E:'E · grande (B787/777/A330)',F:'F · súper (A380/B747-8)'};
function renderAn(){
  if(!AN)return;
  const cp=AN.capacidad_practica,pc=AN.pico,co=AN.costo_ocupacion;
  const mez=AN.mezcla_categorias||{},totMez=Object.values(mez).reduce((a,b)=>a+b,0);
  const domin=Object.entries(mez).sort((a,b)=>b[1]-a[1])[0];
  const usoPico=Math.round(pc.nivel/cp.C_total*100);
  const cs=[];
  cs.push(['ok','1',`El máximo de hoy fue a las <b>${('0'+pc.h).slice(-2)}:00</b> con <b>${pc.nivel} aeronaves en tierra</b>: alrededor del <b>${usoPico}%</b> de las ${cp.C_total} posiciones que se pueden usar a la vez con aviones tamaño C.`]);
  if(domin)cs.push(['ok','2',`La flota observada es casi toda tamaño <b>${domin[0]}</b> (${domin[1]} de ${totMez} con tipo conocido). Con ese tamaño las restricciones apenas muerden: de ${AN.capacidad[domin[0]].total} posiciones aptas se pueden ocupar ${cp.C_total} a la vez.`]);
  cs.push(['w','3',`El cuello de botella son los aviones grandes: solo <b>${AN.capacidad.E.total} posiciones admiten tamaño E</b> y <b>${AN.capacidad.F.total} admiten F</b>. Al pico de hoy, una flota toda tamaño E no habría cabido.`]);
  cs.push(['g','4',`<b>${co.sin_impacto} de ${co.total_psn}</b> posiciones no cierran ninguna vecina al ocuparlas con un tamaño C. En promedio cada posición ocupada cierra <b>${co.promedio_bloquea}</b> vecinas.`]);
  const pm=AN.pico_mov,ci=AN.ciclo||{};
  const hh=x=>('0'+x.h).slice(-2)+':00';
  if(ci.noche_alta&&ci.manana_baja)
    cs.push(['g','5',`El ciclo del día: la plataforma se llena de noche (máximo <b>${ci.noche_alta.nivel}</b> a las <b>${hh(ci.noche_alta)}</b>), el banco de salidas de la mañana la vacía (mínimo <b>${ci.manana_baja.nivel}</b> a las <b>${hh(ci.manana_baja)}</b>) y las llegadas de media mañana la vuelven a llenar hasta <b>${pc.nivel}</b>. La hora de más movimiento fue las <b>${hh(pm)}</b> con ${pm.mov} operaciones.`]);
  else cs.push(['g','5',`La hora de más movimiento fue las <b>${hh(pm)}</b> con ${pm.mov} operaciones.`]);
  $('anConc').innerHTML=cs.map(([k,n,txt])=>`<div class="an-c ${k==='ok'?'':k}"><i>${n}</i><span>${txt}</span></div>`).join('');
  const mxc=Math.max(...Object.values(AN.capacidad).map(x=>x.total));
  let h='<div class="h">Tamaño</div><div class="h">Admiten</div><div class="h">A la vez</div><div class="h">Con puente</div>';
  for(const c of ['B','C','D','E','F']){
    const x=AN.capacidad[c],pr=(AN.capacidad_por_tamano||{})[c];
    h+=`<div class="c" title="${esc(CATNOM[c])}">${c}</div>`+
       `<div><div class="an-bar" style="width:${Math.round(x.total/mxc*100)}%"></div><small>${x.total}</small></div>`+
       `<div>${pr?pr.practica:'—'}</div><div>${x.contacto}</div>`;
  }
  $('anCap').innerHTML=h;
  $('anCaras').innerHTML=(AN.mas_costosas||[]).slice(0,6).map(x=>
    `<div class="an-car"><b>${esc(x.psn)}</b><span>cierra ${x.bloquea.map(esc).join(', ')}${x.limita.length?' · limita '+x.limita.map(esc).join(', '):''}</span></div>`).join('')
    ||'<small class="lp-note">Ninguna.</small>';
  const Z={nacional:'Nacional',internacional:'Internacional',t2:'Terminal 2'};
  $('anZonas').innerHTML=Object.entries(AN.zonas_llegada||{}).map(([k,v])=>`<span>${esc(Z[k]||k)}: ${v}</span>`).join('')||'<small class="lp-note">Sin datos.</small>';
  $('anNota').textContent='Las cifras de capacidad salen de las reglas de restricción cargadas en este mapa; las de ocupación, del histórico ADS-B, que cuenta solo las aeronaves que emiten. «A la vez» es cuántas posiciones de ese tamaño podrían usarse simultáneamente repartiendo bien, sin que las reglas se crucen.';
}
