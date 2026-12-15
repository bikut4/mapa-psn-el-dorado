/* ===== v65: ejemplo de banco de salidas ===== */
const SAL_EMB=/*@salidas_emb@*/;
let SAL=SAL_EMB, salRef=null;
/* puertas de Terminal 2 a posiciones del puente aéreo (asignación por orden, no oficial) */
const T2_PSN={G1:'F1',G2:'F2',G3:'F3',G4:'F4',G5:'F5',H1:'F6',H2:'F7',H3:'F8',H4:'F9',H5:'F10'};
const SAL_MODELO={AV:'320',LA:'320',JA:'32N',P5:'73H',VE:'AT7','9R':'AT4',CM:'73H',IB:'359',AA:'73H',UA:'7M8',CO:'320',VB:'32N'};
function salCod(v){return (v||'').split(' ')[0];}
function salModelo(s){
  const c=salCod(s.v);
  if(SAL_MODELO[c])return SAL_MODELO[c];
  const al=AL[c];
  if(al&&al.models&&al.models.length){
    const cuenta={};let mejor=al.models[0],n=0;
    for(const m of al.models){const k=catOf(m)||'C';cuenta[k]=(cuenta[k]||0)+1;if(cuenta[k]>n){n=cuenta[k];mejor=m;}}
    return mejor;
  }
  return '320';
}
function salPsnDe(s,ocupadas){
  const g=(s.p||'').toUpperCase();
  if(T2_PSN[g]){
    if(!ocupadas.has(T2_PSN[g]))return{psn:T2_PSN[g],via:'sala'};
    /* si esa puerta ya tiene avión, el siguiente usa otra posición del puente aéreo */
    for(const k in T2_PSN)if(!ocupadas.has(T2_PSN[k])&&P[T2_PSN[k]])return{psn:T2_PSN[k],via:'criterio'};
    return{psn:T2_PSN[g],via:'sala'};
  }
  const ofi=(SALA_PSN[g]||[]).filter(x=>P[x]);
  for(const x of ofi)if(!ocupadas.has(x))return{psn:x,via:'sala'};
  if(ofi.length)return{psn:ofi[0],via:'sala'};
  return{psn:null,via:'criterio'};
}
function salVentana(s){
  const m=(s.h||'').match(/^(\d{1,2}):(\d{2})$/);
  const mod=salModelo(s),cat=catOf(mod)||'C';
  const antic=CATS.indexOf(cat)>=CATS.indexOf('D')?ANTIC_GRANDE:ANTIC_C;
  if(!m)return{cat,mod,antic,desde:null,std:null};
  const std=(+m[1])*60+(+m[2]);
  return{cat,mod,antic,std,desde:std-antic};
}
function salHoras(){
  const hs=[];
  for(const s of (SAL.salidas||[])){const v=salVentana(s);if(v.std!=null)hs.push(v.std);}
  hs.sort((a,b)=>a-b);
  const out=[];
  for(const h of hs){const q=Math.floor(h/30)*30;if(!out.includes(q))out.push(q);}
  return out;
}
const salTxt=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+(m%60)).slice(-2);
function salEnMomento(t){
  const ocupadas=new Set(),res=[];
  for(const s of (SAL.salidas||[])){
    const v=salVentana(s);
    if(v.std==null)continue;
    if(t!=null&&!(t>=v.desde&&t<=v.std))continue;
    let{psn,via}=salPsnDe(s,ocupadas);
    if(!psn){
      const cod=salCod(s.v),mn=MUELLE_NAL[cod];
      const zs=s.z==='t2'?['puente']:s.z==='internacional'?['inter']:(mn?[mn,mn==='sur'?'norte':'sur']:['sur','norte']);
      for(const z of zs){
        const cand=IDS.filter(id=>!ocupadas.has(id)&&P[id]&&zonaPsn(z,id)&&isContactPos(id)&&
          CATS.indexOf(v.cat)>=CATS.indexOf(P[id].min)&&CATS.indexOf(v.cat)<=CATS.indexOf(P[id].max));
        if(cand.length){
          const inf={cd:salCod(s.v),cat:v.cat,modelo:v.mod,zona:s.z};
          cand.sort((x,y)=>prefUsuario(y,inf)-prefUsuario(x,inf)||costoPsn(x,v.cat)-costoPsn(y,v.cat)||x.localeCompare(y,undefined,{numeric:true}));
          psn=cand[0];break;}
      }
    }
    if(psn)ocupadas.add(psn);
    res.push({s,v,psn,via});
  }
  return res;
}
function renderSal(){
  const box=$('salList');if(!box)return;
  const hs=salHoras();
  if(salRef==null&&hs.length)salRef=hs[Math.floor(hs.length*0.75)];
  const ch=$('salHoras');ch.replaceChildren();
  for(const h of hs){
    const b=document.createElement('button');b.textContent=salTxt(h);b.className=(h===salRef?'on':'');
    b.onclick=()=>{salRef=h;renderSal();};
    ch.append(b);
  }
  const todos=document.createElement('button');todos.textContent='Todo el día';todos.className=(salRef==null?'on':'');
  todos.onclick=()=>{salRef=null;renderSal();};ch.append(todos);
  const l=salEnMomento(salRef);
  const con=l.filter(x=>x.psn),sala=con.filter(x=>x.via==='sala');
  $('salSum').innerHTML='<b>'+con.length+'</b> posiciones ocupadas'+(salRef!=null?' a las '+salTxt(salRef):' en todo el día')+
    ' · '+sala.length+' por sala · '+(con.length-sala.length)+' por criterio';
  box.replaceChildren();
  for(const x of l){
    const r=document.createElement('div');r.className='ocu-row'+(x.psn?'':' sinpos');
    r.innerHTML='<b style="background:'+(x.via==='sala'?'#7dd3fc':'#a16207')+';color:'+(x.via==='sala'?'#0f172a':'#fff')+'">'+esc(x.psn||'—')+'</b>'+
      '<span>'+esc(x.s.v)+' → '+esc(x.s.d)+'<small>'+esc(x.s.h)+' · sala '+esc(x.s.p)+' · '+esc(x.v.mod)+' cat '+esc(x.v.cat)+' · ocupa desde '+salTxt(Math.max(0,x.v.desde))+'</small></span>';
    box.append(r);
  }
  $('salNota').textContent=(SAL.fuente||'')+' '+(SAL.nota||'');
}
function salPutMap(){
  const l=salEnMomento(salRef).filter(x=>x.psn);
  if(!l.length){toast('No hay salidas ocupando posición en ese momento.',true);return;}
  const ids=[...new Set(l.map(x=>x.psn))];
  const as={};for(const x of l)as[x.psn]=x.v.cat;
  if(typeof clearFocus==='function')clearFocus(true);
  state.activeScenario=null;state.scenarioAssign=as;
  state.selected=ids.slice();state.psn=ids[0];state.model=null;state.cat=null;
  $('toggleOcc').classList.remove('occ-on');
  if(LIN.on)linAbrir(false);
  openOcuPanel(false);setDockVisible(true);setTab('res',false);render();
  goTo(camBox(boxOf(ids),110),460);
  const aff=computeAllAffected();let nb=0,nl=0;for(const [,i] of aff)i.kind==='blocked'?nb++:nl++;
  toast('Banco de salidas'+(salRef!=null?' de las '+salTxt(salRef):'')+': '+ids.length+' posiciones ocupadas · '+(nb?nb+' vecinas se cierran':'ninguna se cierra')+(nl?' · '+nl+' con límite':''));
}
setTimeout(()=>{const b=$('salPut');if(b)b.onclick=salPutMap;renderSal();},0);
let ASG=null;
function renderAsg(){
  const box=$('asgList');box.replaceChildren();
  if(!ASG){$('asgSum').textContent='';$('asgPutWrap').hidden=true;return;}
  const con=ASG.filter(r=>r.psn),cont=con.filter(r=>isContactPos(r.psn)),cg=con.filter(r=>r.carga);
  const nsa=con.filter(r=>r.origen==='sala').length,ncr=con.filter(r=>r.origen==='criterio').length,nad=con.filter(r=>r.origen==='adsb').length;
  $('asgSum').innerHTML=`${con.length} de ${ASG.length} asignados · ${cont.length} contacto · ${con.length-cont.length} remota${cg.length?' · '+cg.length+' carga':''}`+
   `<div class="asg-leg"><span class="l-ad">${nad} ADS-B</span><span class="l-sa">${nsa} por sala</span><span class="l-cr">${ncr} por criterio</span></div>`;
  for(const r of ASG){
    const d=document.createElement('button');
    d.className='asg-row'+(r.origen==='adsb'?' fijo':r.origen==='sala'?' sala':r.origen==='criterio'?' crit':' sin');
    d.innerHTML=`<span class="a-p">${r.psn?esc(r.psn):'—'}</span><span class="a-t"><b>${esc(r.a.vuelo||r.a.cs||r.a.icao)}</b><small>${esc([r.a.tipo?r.a.tipo+' ('+r.cat+')':'tamaño '+r.cat,r.a.operador,r.motivo].filter(Boolean).join(' · '))}</small></span>`;
    d.onclick=()=>{if(r.psn){openOcuPanel(false);if(typeof focusPsn==='function')focusPsn(r.psn);}else toast(r.motivo);};
    box.append(d);
  }
  $('asgPutWrap').hidden=!con.length;renderAsgRestr();
}
$('asgRun').onclick=()=>{
  ASG=asignar();renderAsg();renderAsgRestr();render();
  const n=ASG.filter(r=>r.psn).length;
  toast(n?n+' vuelos asignados':'No hubo vuelos que asignar en esta ventana.',!n);
};
let asgOnly=false;
function asgKeep(){
  const keep=new Set();
  for(const r of (ASG||[])){
    if(!r.psn)continue;
    keep.add(visOf(r.psn));
    for(const [tg] of computeAffectedFor(r.psn,null,r.cat))keep.add(visOf(tg));
  }
  return keep;
}
function renderAsgRestr(){
  const box=$('asgRestr');box.replaceChildren();
  if(!ASG)return;
  const rows=[];
  for(const r of ASG){
    if(!r.psn)continue;
    const b=[],l=[];
    for(const [tg,ef] of computeAffectedFor(r.psn,null,r.cat))(ef.kind==='blocked'?b:l).push(tg);
    if(b.length||l.length)rows.push({r,b,l});
  }
  if(!rows.length){box.innerHTML='<small class="lp-note">Con esta asignación ninguna posición cierra a otra.</small>';return;}
  const h=document.createElement('div');h.className='an-t';h.textContent='Asignadas que restringen a otras ('+rows.length+')';
  box.append(h);
  for(const x of rows){
    const d=document.createElement('button');d.className='an-car';
    d.innerHTML=`<b style="background:${ASG_COL[x.r.origen]||'#a16207'};color:#fff">${esc(x.r.psn)}</b><span>${esc(x.r.a.vuelo||x.r.a.cs||'')}${x.b.length?' · cierra <b style="background:none;color:#991b1b;padding:0">'+x.b.map(esc).join(', ')+'</b>':''}${x.l.length?' · limita '+x.l.map(esc).join(', '):''}</span>`;
    d.onclick=()=>{openOcuPanel(false);if(typeof focusPsn==='function')focusPsn(x.r.psn);};
    box.append(d);
  }
}
$('asgSolo').onclick=()=>{
  if(!ASG)return;
  asgOnly=!asgOnly;
  if(asgOnly){
    if(typeof clearFocus==='function')clearFocus(true);
    const ids=[...asgKeep()].filter(i=>L[i]);
    openOcuPanel(false);render();
    if(ids.length)goTo(camBox(boxOf(ids),120),460);
    toast(ids.length+' posiciones a la vista: las asignadas y las que restringen.');
  }else{render();toast('Mapa completo.');}
  $('asgSolo').textContent=asgOnly?'👁 Ver todo el mapa':'👁 Ver solo asignadas';
};
$('asgPut').onclick=()=>{
  if(!ASG)return;
  const ids=[...new Set(ASG.filter(r=>r.psn).map(r=>r.psn))];
  if(typeof clearFocus==='function')clearFocus(true);
  state.activeScenario=null;
  const as={};for(const r of ASG)if(r.psn&&CATS.includes(r.cat))as[r.psn]=r.cat;
  state.scenarioAssign=as;
  $('toggleOcc').classList.remove('occ-on');
  state.selected=ids.slice();state.psn=ids[0];state.model=null;state.cat=null;
  openOcuPanel(false);setDockVisible(true);setTab('res',false);render();
  goTo(camBox(boxOf(ids),120),460);
  const aff=computeAllAffected();let nb=0,nl=0;for(const [,i] of aff)i.kind==='blocked'?nb++:nl++;
  toast(ids.length+' posiciones asignadas · '+(nb?nb+' vecinas se cierran':'ninguna se cierra')+(nl?' · '+nl+' con límite':''));
};
