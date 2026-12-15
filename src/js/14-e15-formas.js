/* ===================== v31: E15 UNIFICADA, SOMBRAS, CALLES Y EDIFICIOS ===================== */
const E15V=['E15','E15A','E15B','E15C','E15D'];
let e15Direct=false,e15Sync=false;

/* ---- sombras: siguen a cada avión ---- */
const _pn31=placeNode;
placeNode=function(id){
  _pn31(id);const p=L[id];if(!p)return;
  const a=APR[id],b=APS[id];
  if(a){a.setAttribute('cx',p.x);a.setAttribute('cy',p.y);}
  if(b){b.setAttribute('cx',p.x);b.setAttribute('cy',p.y);}
  if(id==='E15'&&!e15Sync){e15Sync=true;for(const v of E15V.slice(1)){if(L[v]){Object.assign(L[v],{x:p.x,y:p.y,rot:p.rot});if(nodes[v])_pn31(v);}}e15Sync=false;}
};
function paintAp(){
  const hasE15=state.selected.some(v=>E15V.includes(v));
  for(const id in APS){
    const sel=state.selected.includes(id)||(id==='E15'&&hasE15),mvs=mv.on&&mv.sel.has(id);
    APS[id].style.display=(sel||mvs)?'':'none';APS[id].classList.toggle('mv',!!mvs);
  }
}
const _sync31=window.__v28Sync;window.__v28Sync=function(){if(_sync31)_sync31();paintAp();};

/* ---- E15: una sola en el mapa ---- */
function e15Proxy(){
  const n=nodes.E15;if(!n||!L.E15)return;
  for(const v of E15V.slice(1)){
    if(nodes[v])nodes[v].g.style.display='none';
    if(L[v]&&(L[v].x!==L.E15.x||L[v].y!==L.E15.y||L[v].rot!==L.E15.rot)){Object.assign(L[v],{x:L.E15.x,y:L.E15.y,rot:L.E15.rot});if(nodes[v])_pn31(v);}
  }
  const selV=E15V.find(v=>state.selected.includes(v));
  const cl=v=>(nodes[v].g.getAttribute('class')||'');
  let cls='';
  if(selV)cls=cl(selV).replace(/\bpos\b|\bis-rem\b|\bflash\b/g,'').trim();
  else{
    const cs=E15V.filter(v=>nodes[v]).map(cl);
    if(cs.every(c=>/\bblocked\b/.test(c)))cls='blocked';
    else if(cs.some(c=>/\b(blocked|limited)\b/.test(c)))cls='limited';
    else if(cs.some(c=>/\bhl\b/.test(c)))cls='hl';
    else if(cs.every(c=>/\bdim\b/.test(c)))cls='dim';
  }
  const was=n.g.classList.contains('flash');
  n.g.setAttribute('class','pos is-rem '+cls+(was?' flash':''));
  /* v64: la E15 del mapa se dibuja con el tamaño de la variante que esté en uso */
  try{
    const refId=selV||E15V.slice(1).find(v=>nodes[v]&&nodes[v].mod)||null;
    const d=refId?tamNodo(refId,nodes[refId]?nodes[refId].mod:null):tamNodo('E15',n.mod||null);
    if(d&&(!n.dim||Math.abs(d.w-n.dim.w)>0.4||Math.abs(d.h-n.dim.h)>0.4||n.dim.sym!==d.sym))sizeNode('E15',d);
  }catch(e){}
  n.lb.textContent=selV||'E15';
  const bt=n.bd.querySelector('text');
  bt.textContent=selV?(nodes[selV].bd.querySelector('text').textContent||''):(cls==='blocked'?'✕':cls==='limited'?'!':'');
  const sub=n.g.querySelector('text.sublb');if(sub)sub.style.display='none';
  if(selV)nodesG.append(n.g);
}
const _rm31=renderMap;renderMap=function(){_rm31();e15Proxy();};

function e15Info(v){
  const p=P[v],eff=[];
  const m=computeAffectedFor(v,state.model,state.cat);
  const cerr=[],lim=[];
  for(const [tg,ef] of m){(ef.kind==='blocked'?cerr:lim).push(tg+(/^Máximo Cat\. ([B-F])/.test(ef.head)?' (solo hasta '+ef.head.match(/Cat\. ([B-F])/)[1]+')':''));}
  return{p,cerr,lim};
}
function openE15(){
  const selV=E15V.find(v=>state.selected.includes(v));
  const allAff=computeAllAffected();
  let h='<h2>E15 · ¿cuál vas a usar?</h2><p class="g-intro">Las E15 comparten el mismo espacio: solo se puede usar <b>una</b> a la vez. Elige cuál y verás lo que cierra en las otras.</p>';
  for(const v of E15V){
    const {p,cerr,lim}=e15Info(v),af=allAff.get(v);
    const tag=v===selV?'<span class="tg2 ok">✓ en uso</span>':af?`<span class="tg2 ${af.kind==='blocked'?'bad':'lim'}">${af.kind==='blocked'?'no disponible':'con límite'}</span>`:'';
    h+=`<button class="e15-opt${v===selV?' on':af&&af.kind==='blocked'?' na':''}" data-v="${v}"><b>${v}</b>${tag}
      <div class="nt">Aviones tamaño ${p.min}–${p.max}${p.physical&&p.physical!=='N/A'?' · '+esc(p.physical):''}</div>
      <div class="ef">${cerr.length?'<b>Cierra:</b> '+cerr.join(', ')+'. ':''}${lim.length?'<b>Con límite:</b> '+lim.join(', ')+'.':''}${!cerr.length&&!lim.length?'No cierra otras posiciones.':''}</div></button>`;
  }
  if(selV)h+='<button class="e15-x" id="e15Quit">Quitar la selección de '+selV+'</button>';
  h+='<button class="e15-x" id="e15Cancel">Cerrar</button>';
  $('e15Box').innerHTML=h;$('e15Modal').classList.add('open');
  $('e15Box').querySelectorAll('.e15-opt').forEach(b=>b.onclick=()=>{
    const v=b.dataset.v;$('e15Modal').classList.remove('open');
    if(v===selV)return;
    for(const o of E15V)if(o!==v&&state.selected.includes(o))removeSelected(o);
    e15Direct=true;try{handleNodeTap(v);}finally{e15Direct=false;}
  });
  const q=$('e15Quit');if(q)q.onclick=()=>{$('e15Modal').classList.remove('open');removeSelected(selV);};
  $('e15Cancel').onclick=()=>$('e15Modal').classList.remove('open');
}
$('e15Modal').onclick=e=>{if(e.target===$('e15Modal'))$('e15Modal').classList.remove('open');};
const _hnt31=handleNodeTap;
handleNodeTap=function(id){if(id==='E15'&&!e15Direct){openE15();return;}return _hnt31(id);};

/* panel «Qué bloquea»: lo que genera la E15 elegida sobre las otras E15 */
const _rr31=renderRes;
renderRes=function(){
  _rr31();
  const v=E15V.includes(state.psn)?state.psn:E15V.find(x=>state.selected.includes(x));
  if(!v)return;
  const m=computeAffectedFor(v,state.model,state.cat),box=$('p-res'),hero=box.querySelector('.alert-hero');
  let h=`<div class="sec-title">Qué provoca la ${v} sobre las otras E15</div>`;
  for(const o of E15V){
    if(o===v)continue;const ef=m.get(o);
    if(ef)h+=`<button class="aff-card ${ef.kind}" data-t="${o}"><div class="aff-num">${o}</div><div class="aff-txt"><strong>${fh(ef.head)}</strong><span>${ef.text}</span></div><div class="aff-go">›</div></button>`;
    else h+=`<div class="empty-box" style="margin-bottom:8px"><b>${o}:</b> sin restricción, se puede usar junto con la ${v}.</div>`;
  }
  const e16=m.get('E16');
  if(e16)h+=`<div class="sec-title">Y sobre la vecina E16</div><button class="aff-card ${e16.kind}" data-t="E16"><div class="aff-num">E16</div><div class="aff-txt"><strong>${fh(e16.head)}</strong><span>${e16.text}</span></div><div class="aff-go">›</div></button>`;
  h+=`<button class="e15-x" id="e15Change">Cambiar la E15 elegida…</button>`;
  const wrap=document.createElement('div');wrap.innerHTML=h;
  if(hero)hero.after(wrap);else box.prepend(wrap);
  wrap.querySelectorAll('.aff-card').forEach(b=>b.onclick=()=>{setOpen(false);const t=b.dataset.t;if(nodes[t]){goTo(camBox(boxOf([v,t==='E16'?'E16':'E15']),110));}});
  const ch=wrap.querySelector('#e15Change');if(ch)ch.onclick=openE15;
};

/* ===== dibujo de edificios ===== */
function bboxOfPts(pts){let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;for(const p of pts){x1=Math.min(x1,p[0]);x2=Math.max(x2,p[0]);y1=Math.min(y1,p[1]);y2=Math.max(y2,p[1]);}return{x1,y1,x2,y2};}
const centroid=pts=>pts.reduce((a,p)=>[a[0]+p[0]/pts.length,a[1]+p[1]/pts.length],[0,0]);
const BKIND=[['term','Terminal'],['cargo','Carga'],['hang','Hangar'],['tower','Torre / técnico'],['oth','Otro']];
function drawBld(){
  const g=$('g-bld');g.replaceChildren();
  for(const b of BLDG){
    if(!b.pts||b.pts.length<3)continue;
    const sel=FE.kind==='bld'&&BLDG[FE.idx]===b;
    S('path',{d:b.pts.map((p,i)=>(i?'L':'M')+p[0]+' '+p[1]).join(' ')+'Z',class:'bld-p bld-'+(b.kind||'oth')+(sel?' bsel':''),'data-i':b.id},g);
    if(b.name&&b.pts.length>2){
      const c=b.lp||centroid(b.pts),bb=bboxOfPts(b.pts);
      if(bb.x2-bb.x1>150||bb.y2-bb.y1>150){const tt=S('text',{x:c[0],y:c[1]+10,class:'bld-t'},g);tt.textContent=b.name;}
    }
  }
}
const _al32=applyLayers;
applyLayers=function(){_al32();$('g-bld').style.display=LAY.bld?'':'none';$('g-apsel').style.display=LAY.ap?'':'none';};

/* ===== editor de formas (calles y edificios) ===== */
const AIPW={A:30,A1:25,A2:30,A3:23,A4:30,A5:30,A6:23,A7:30,A8:23,A9:23,A10:23,B:23,B1:14,B2:14,B3:14,B4:14,B5:23,B6:22,B7:30,B8:23,B9:23,B10:23,B11:45,B12:20,B13:17,B14:13,B15:9,B16:16,C:25,D:43,E:89,F:43,G:43,H:23,H1:25,H2:25,H3:23,H4:39,J:25,J1:47,J2:35,J3:45,K:25,K1:23,K2:23,K3:35,K4:38,K5:30,K6:39,K7:30,K8:23,L:23,M:39,N:39,P:39};
$('twyNames').innerHTML=Object.keys(AIPW).map(k=>`<option value="${k}">${k} · ${AIPW[k]} m (AIP)</option>`).join('');
$('feType').innerHTML=BKIND.map(([v,l])=>`<option value="${v}">${l}</option>`).join('');
const FE={kind:null,idx:null,mode:'move',step:5,undo:[]};
window.__edActive=()=>FE.kind!=null;
const feArr=k=>(k||FE.kind)==='bld'?BLDG:TAXI;
const feItem=()=>FE.kind?feArr()[FE.idx]:null;
const feSave=()=>FE.kind==='bld'?saveBld():saveTwy();
const feDraw=()=>{FE.kind==='bld'?drawBld():drawTwy();};
const ptWorld=(cx,cy)=>[cam.cx+(cx-vw()/2)/cam.k,cam.cy+(cy-vh()/2)/cam.k];
const clone=p=>p.map(q=>[q[0],q[1]]);
function pushUndo(){const it=feItem();if(!it)return;FE.undo.push({kind:FE.kind,idx:FE.idx,pts:clone(it.pts)});if(FE.undo.length>80)FE.undo.shift();$('feUndo').disabled=false;}
function snapPt(x,y,except){
  const r=16/cam.k;let best=null,bd=r;
  const chk=arr=>{for(const it of arr){if(it===except)continue;for(const p of it.pts){const d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;best=p;}}}};
  chk(TAXI);chk(BLDG);
  return best?[best[0],best[1]]:[x,y];
}
renderTwyEdit=function(){
  const g=$('g-twyedit');g.replaceChildren();
  const it=feItem();if(!it||!window.__geoOn)return;
  if(FE.mode==='move'){
    if(it.pts.length>1){const bb=bboxOfPts(it.pts),pad=14/cam.k;
      S('rect',{x:bb.x1-pad,y:bb.y1-pad,width:bb.x2-bb.x1+2*pad,height:bb.y2-bb.y1+2*pad,class:'fe-box'},g);}
    return;
  }
  if(FE.mode!=='pts'&&FE.mode!=='draw')return;
  const r=15/cam.k,n=it.pts.length,closed=FE.kind==='bld';
  const startDrag=i=>{
    pushUndo();
    const mm=e=>{const w=ptWorld(e.clientX,e.clientY),s=snapPt(w[0],w[1],it);it.pts[i]=[Math.round(s[0]),Math.round(s[1])];delete it.lp;feDraw();renderTwyEdit();};
    const up=()=>{removeEventListener('pointermove',mm);removeEventListener('pointerup',up);feSave();feBar();};
    addEventListener('pointermove',mm);addEventListener('pointerup',up);
  };
  const segs=closed?n:n-1;
  for(let i=0;i<segs;i++){
    const a=it.pts[i],b=it.pts[(i+1)%n];if(!a||!b)continue;
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    const m=S('circle',{cx:mx,cy:my,r:r*.62,class:'th-mid'},g);
    m.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();pushUndo();it.pts.splice(i+1,0,[Math.round(mx),Math.round(my)]);startDrag(i+1);});
  }
  it.pts.forEach((p,i)=>{
    const c=S('circle',{cx:p[0],cy:p[1],r,class:'th-pt'},g);
    c.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();startDrag(i);});
    c.addEventListener('dblclick',()=>{if(it.pts.length>(closed?4:3)){pushUndo();it.pts.splice(i,1);feSave();feDraw();renderTwyEdit();feBar();}else toast('Una forma necesita al menos '+(closed?3:2)+' puntos.',true);});
  });
};
function feTransform(fn){
  const it=feItem();if(!it||!it.pts.length)return;
  pushUndo();
  const c=centroid(it.pts);
  it.pts=it.pts.map(p=>{const q=fn(p[0],p[1],c);return [Math.round(q[0]),Math.round(q[1])];});
  if(it.lp){const q=fn(it.lp[0],it.lp[1],c);it.lp=[Math.round(q[0]),Math.round(q[1])];}
  feSave();feDraw();renderTwyEdit();feBar();
}
const feMove=(dx,dy)=>{const u=FE.step*SC;feTransform((x,y)=>[x+dx*u,y+dy*u]);};
const feRot=d=>{const r=d*Math.PI/180,co=Math.cos(r),si=Math.sin(r);feTransform((x,y,c)=>[c[0]+(x-c[0])*co-(y-c[1])*si,c[1]+(x-c[0])*si+(y-c[1])*co]);};
const feScale=f=>feTransform((x,y,c)=>[c[0]+(x-c[0])*f,c[1]+(y-c[1])*f]);
function feBar(){
  const it=feItem();
  if(!it){document.body.classList.remove('ed-on');return;}
  document.body.classList.add('ed-on');
  $('feTitle').textContent=(FE.kind==='bld'?'🏢 ':'🛣 ')+(it.name||'sin nombre');
  $('feSub').textContent=it.pts.length+' puntos'+(FE.kind==='twy'?' · '+(it.w||23)+' m de ancho':(it.m2?' · '+it.m2+' m²':''));
  $('feName').value=it.name||'';
  $('feW').style.display=FE.kind==='twy'?'':'none';
  $('feType').style.display=FE.kind==='bld'?'':'none';
  if(FE.kind==='twy')$('feW').value=it.w||23;else $('feType').value=it.kind||'oth';
  document.querySelectorAll('#feModes button').forEach(b=>b.classList.toggle('on',b.dataset.m===FE.mode));
  document.querySelectorAll('#feStep button').forEach(b=>b.classList.toggle('on',+b.dataset.s===FE.step));
  $('feUndo').disabled=!FE.undo.length;
  $('feMin').textContent=$('feBar').classList.contains('min')?'▴':'▾';
  $('feHint').textContent=FE.mode==='move'?'Arrastra la forma en el mapa para moverla, o usa las flechas. Toca otra forma para cambiar de forma.':FE.mode==='pts'?'Arrastra los puntos amarillos; el círculo blanco del medio inserta uno; doble toque borra un punto.':'Toca el mapa para ir añadiendo puntos al final, calcando sobre la imagen satelital.';
}
function openFE(kind,i,mode){
  FE.kind=kind;FE.idx=i;FE.mode=mode||'move';FE.undo=[];
  openLayers(false);setMove(false);
  if(!window.__geoOn)setGeo(true);
  if(kind==='twy')LAY.twy=true;else LAY.bld=true;
  applyLayers();
  const it=feItem();
  if(it&&it.pts.length>1)goTo(camBox(bboxOfPts(it.pts),150),420);
  $('feBar').classList.toggle('min',FE.mode!=='move');
  feBar();feDraw();renderTwyEdit();
}
function closeFE(){
  const it=feItem();
  if(it&&it.pts.length<(FE.kind==='bld'?3:2)){feArr().splice(FE.idx,1);feSave();}
  FE.kind=null;FE.idx=null;FE.undo=[];
  document.body.classList.remove('ed-on');$('g-twyedit').replaceChildren();
  drawTwy();drawBld();renderEdLists();
}
document.querySelectorAll('#feModes button').forEach(b=>b.onclick=()=>{FE.mode=b.dataset.m;$('feBar').classList.toggle('min',FE.mode!=='move');feBar();renderTwyEdit();});
$('feMin').onclick=()=>{$('feBar').classList.toggle('min');feBar();};
document.querySelectorAll('#feStep button').forEach(b=>b.onclick=()=>{FE.step=+b.dataset.s;feBar();});
document.querySelectorAll('#fePad button').forEach(b=>b.onclick=()=>{const d=b.dataset.d;feMove(d==='l'?-1:d==='r'?1:0,d==='u'?-1:d==='d'?1:0);});
document.querySelectorAll('#feRot button').forEach(b=>b.onclick=()=>{const r=b.dataset.r,s=b.dataset.sc;if(r)feRot(+r);else feScale(+s);});
$('feName').oninput=()=>{const it=feItem();if(!it)return;it.name=$('feName').value;feSave();feDraw();};
$('feName').onchange=()=>{const it=feItem();if(!it||FE.kind!=='twy')return;const k=($('feName').value||'').trim().toUpperCase().replace(/^RODAJE\s+/,'');if(AIPW[k]){it.w=AIPW[k];it.ref=k;$('feW').value=it.w;feSave();feDraw();feBar();}};
$('feW').onchange=()=>{const it=feItem();if(!it)return;it.w=Math.max(4,Math.min(120,+$('feW').value||23));feSave();drawTwy();feBar();};
$('feType').onchange=()=>{const it=feItem();if(!it)return;it.kind=$('feType').value;feSave();drawBld();};
$('feUndo').onclick=()=>{
  const u=FE.undo.pop();if(!u)return;
  const arr=feArr(u.kind);if(arr[u.idx]){arr[u.idx].pts=u.pts;}
  feSave();feDraw();renderTwyEdit();feBar();
};
$('feDup').onclick=()=>{
  const it=feItem();if(!it)return;
  const cp=JSON.parse(JSON.stringify(it));
  cp.id=(FE.kind==='bld'?'BL':'TW')+Date.now();cp.name=(it.name||'')+' (copia)';
  cp.pts=cp.pts.map(p=>[p[0]+40,p[1]+40]);
  if(cp.lp)cp.lp=[cp.lp[0]+40,cp.lp[1]+40];
  feArr().splice(FE.idx+1,0,cp);FE.idx++;FE.undo=[];
  feSave();feDraw();renderTwyEdit();feBar();toast('Copia creada: muévela donde quieras.');
};
$('feDel').onclick=()=>{
  const it=feItem();if(!it)return;
  if(!confirm('¿Borrar «'+(it.name||'sin nombre')+'»?'))return;
  feArr().splice(FE.idx,1);const k=FE.kind;FE.kind=null;FE.idx=null;
  (k==='bld'?saveBld():saveTwy());drawTwy();drawBld();
  document.body.classList.remove('ed-on');$('g-twyedit').replaceChildren();renderEdLists();
};
$('feDone').onclick=closeFE;
$('feSave2').onclick=()=>saveAndDownload();

/* selección y arrastre de formas sobre el mapa */
function hitShape(wx,wy){
  const tol=14/cam.k;
  for(let i=BLDG.length-1;i>=0;i--){const p=BLDG[i].pts;if(!p||p.length<3)continue;
    let ins=false;for(let a=0,b=p.length-1;a<p.length;b=a++){const[xi,yi]=p[a],[xj,yj]=p[b];if((yi>wy)!==(yj>wy)&&wx<(xj-xi)*(wy-yi)/(yj-yi)+xi)ins=!ins;}
    if(ins)return{kind:'bld',idx:i};}
  let best=null,bd=1e9;
  for(let i=0;i<TAXI.length;i++){const p=TAXI[i].pts;if(!p||p.length<2)continue;
    const w=Math.max(tol,(TAXI[i].w||23)*SC/2);
    for(let j=0;j<p.length-1;j++){
      const ax=p[j][0],ay=p[j][1],dx=p[j+1][0]-ax,dy=p[j+1][1]-ay,L=dx*dx+dy*dy;
      let tt=L?((wx-ax)*dx+(wy-ay)*dy)/L:0;tt=Math.max(0,Math.min(1,tt));
      const d=Math.hypot(wx-(ax+dx*tt),wy-(ay+dy*tt));
      if(d<w&&d<bd){bd=d;best={kind:'twy',idx:i};}
    }}
  return best;
}
svg.addEventListener('pointerdown',e=>{
  if(!FE.kind||ptrs.size)return;
  if(e.target.closest&&e.target.closest('#g-twyedit'))return;
  const sx=e.clientX,sy=e.clientY,t0=performance.now();
  const w0=ptWorld(sx,sy);
  const it=feItem();
  let dragging=false,before=null,multi=false;
  if(FE.mode==='move'&&it&&it.pts.length){
    const h=hitShape(w0[0],w0[1]);
    if(h&&feArr(h.kind)[h.idx]===it)dragging=true;
  }
  if(dragging){e.stopPropagation();e.preventDefault();before=clone(it.pts);if(it.lp)it.lp0=[it.lp[0],it.lp[1]];}
  const mm=ev=>{
    if(ptrs.size>1){multi=true;return;}
    if(!dragging)return;
    const w=ptWorld(ev.clientX,ev.clientY);
    it.pts=before.map(p=>[Math.round(p[0]+w[0]-w0[0]),Math.round(p[1]+w[1]-w0[1])]);
    if(it.lp&&it.lp0)it.lp=[Math.round(it.lp0[0]+w[0]-w0[0]),Math.round(it.lp0[1]+w[1]-w0[1])];
    feDraw();renderTwyEdit();
  };
  const up=ev=>{
    removeEventListener('pointermove',mm);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
    if(multi||ev.type==='pointercancel'){if(dragging&&before){it.pts=before;feDraw();renderTwyEdit();}return;}
    const moved=Math.hypot(ev.clientX-sx,ev.clientY-sy)>7;
    if(dragging){
      if(moved){FE.undo.push({kind:FE.kind,idx:FE.idx,pts:before});feSave();feBar();}
      else{it.pts=before;feDraw();renderTwyEdit();}
      if(!moved){const h=hitShape(w0[0],w0[1]);if(h&&feArr(h.kind)[h.idx]!==it)pickFE(h);}
      return;
    }
    if(moved||performance.now()-t0>700)return;
    const w=ptWorld(ev.clientX,ev.clientY);
    if(FE.mode==='draw'&&it){
      const s=snapPt(w[0],w[1],null);
      pushUndo();it.pts.push([Math.round(s[0]),Math.round(s[1])]);
      feSave();feDraw();renderTwyEdit();feBar();return;
    }
    if(FE.mode==='move'){const h=hitShape(w[0],w[1]);if(h)pickFE(h);}
  };
  addEventListener('pointermove',mm);addEventListener('pointerup',up);addEventListener('pointercancel',up);
},true);
function pickFE(h){
  FE.kind=h.kind;FE.idx=h.idx;FE.undo=[];
  if(h.kind==='bld')LAY.bld=true;else LAY.twy=true;
  applyLayers();feBar();drawTwy();drawBld();renderTwyEdit();
}

/* ===== listas en el panel de capas ===== */
let edFilter='',edFilterB='';
function edRow(kind,it,i){
  const row=document.createElement('div');row.className='ed-row'+(FE.kind===kind&&FE.idx===i?' on':'');
  const nm=document.createElement('input');nm.value=it.name||'';nm.placeholder=kind==='twy'?'Nombre (A, B, C…)':'Nombre del edificio';
  if(kind==='twy')nm.setAttribute('list','twyNames');
  nm.oninput=()=>{it.name=nm.value;(kind==='bld'?saveBld():saveTwy());(kind==='twy'?drawTwy:drawBld)();};
  let second;
  if(kind==='twy'){
    second=document.createElement('input');second.type='number';second.value=it.w||23;second.title='Ancho en metros';
    second.oninput=()=>{it.w=Math.max(4,+second.value||23);saveTwy();drawTwy();};
  }else{
    second=document.createElement('select');
    for(const [v,l] of BKIND){const o=document.createElement('option');o.value=v;o.textContent=l;if((it.kind||'oth')===v)o.selected=true;second.append(o);}
    second.onchange=()=>{it.kind=second.value;saveBld();drawBld();};
  }
  const eb=document.createElement('div');eb.className='eb';
  const b1=document.createElement('button');b1.textContent='✥ Editar';b1.onclick=()=>openFE(kind,i,'move');
  const b2=document.createElement('button');b2.textContent='⬦ Puntos';b2.onclick=()=>openFE(kind,i,'pts');
  const b3=document.createElement('button');b3.textContent='✏ Calcar';b3.onclick=()=>openFE(kind,i,'draw');
  eb.append(b1,b2,b3);row.append(nm,second,eb);return row;
}
function fillList(box,kind,arr,q){
  box.replaceChildren();
  const ql=(q||'').trim().toLowerCase();let n=0;
  arr.forEach((it,i)=>{if(ql&&!(it.name||'').toLowerCase().includes(ql))return;if(n++>=120)return;box.append(edRow(kind,it,i));});
  if(!n)box.innerHTML='<small class="lp-note">No hay coincidencias.</small>';
  else if(n>=120)box.insertAdjacentHTML('beforeend','<small class="lp-note">Se muestran 120. Usa el buscador para ver el resto.</small>');
}
function renderEdLists(){
  const tl=$('twyList');tl.replaceChildren();
  const d1=document.createElement('details');d1.className='ed-det';d1.open=!!edFilter;
  d1.innerHTML=`<summary>Lista de calles (${TAXI.length})</summary><input class="ed-q" type="search" placeholder="Buscar calle (A, B13, Plataforma…)" value="${esc(edFilter)}"><div class="ed-box"></div>`;
  fillList(d1.querySelector('.ed-box'),'twy',TAXI,edFilter);
  d1.querySelector('.ed-q').oninput=e=>{edFilter=e.target.value;const p=e.target.selectionStart;renderEdLists();const nn=$('twyList').querySelector('.ed-q');if(nn){nn.focus();nn.setSelectionRange(p,p);}};
  tl.append(d1);
  const bl=$('bldList');bl.replaceChildren();
  const d2=document.createElement('details');d2.className='ed-det';d2.open=!!edFilterB;
  d2.innerHTML=`<summary>Lista de edificios (${BLDG.length})</summary><input class="ed-q" type="search" placeholder="Buscar edificio…" value="${esc(edFilterB)}"><div class="ed-box"></div>`;
  fillList(d2.querySelector('.ed-box'),'bld',BLDG,edFilterB);
  d2.querySelector('.ed-q').oninput=e=>{edFilterB=e.target.value;const p=e.target.selectionStart;renderEdLists();const nn=$('bldList').querySelector('.ed-q');if(nn){nn.focus();nn.setSelectionRange(p,p);}};
  bl.append(d2);
}
renderTwyList=renderEdLists;
function newShape(kind,rect){
  const c={x:cam.cx,y:cam.cy},d=Math.min(400,160/cam.k);
  const pts=rect?[[c.x-d,c.y-d/2],[c.x+d,c.y-d/2],[c.x+d,c.y+d/2],[c.x-d,c.y+d/2]].map(p=>[Math.round(p[0]),Math.round(p[1])]):[];
  const it=kind==='bld'
    ?{id:'BL'+Date.now(),name:'Nuevo edificio',kind:'oth',pts}
    :{id:'TW'+Date.now(),name:'Nueva calle',ref:'',w:23,pts};
  feArr(kind).push(it);
  (kind==='bld'?saveBld():saveTwy());
  openFE(kind,feArr(kind).length-1,rect?'move':'draw');
}
$('twyAdd').onclick=()=>newShape('twy',false);
$('bldAdd').onclick=()=>newShape('bld',true);
$('bldDraw').onclick=()=>newShape('bld',false);
$('twyReset').onclick=()=>{if(!confirm('¿Volver al trazado original de las calles (OpenStreetMap)? Se perderán tus cambios en las calles.'))return;TAXI=JSON.parse(JSON.stringify(GEO.taxi));if(FE.kind==='twy')closeFE();saveTwy();drawTwy();renderEdLists();toast('Calles restablecidas.');};
$('bldReset').onclick=()=>{if(!confirm('¿Volver a los edificios originales (OpenStreetMap)? Se perderán tus cambios en los edificios.'))return;BLDG=JSON.parse(JSON.stringify(GEO.blds||[]));if(FE.kind==='bld')closeFE();saveBld();drawBld();renderEdLists();toast('Edificios restablecidos.');};
$('openShapes').onclick=()=>{openLayers(true);setTimeout(()=>{const d=$('bldList').querySelector('details');if(d){d.open=true;d.scrollIntoView({block:'nearest'});}},80);};
renderEdLists();

/* ===== aviso de versión entre dispositivos ===== */
function deviceBanner(){
  const n=$('dvBanner');let msg='',act='';
  if(window.__embState==='conflict'){
    msg='Este archivo trae una versión guardada'+(EMB&&EMB.date?' del '+new Date(EMB.date).toLocaleString('es-CO'):'')+', pero en este dispositivo hay cambios más nuevos. Se muestran los de este dispositivo.';
    act='Usar la del archivo';
  }else if(window.__netUpd){
    msg='Se actualizó el trazado de calles y edificios al mapa real (OpenStreetMap). Si tenías correcciones propias, quedaron guardadas como copia.';
    act='';
  }else return;
  n.innerHTML='<span></span>'+(act?`<button id="dvAct">${act}</button>`:'')+'<button id="dvX" aria-label="Cerrar">✕</button>';
  n.querySelector('span').textContent=msg;
  n.classList.add('show');
  const A=$('dvAct');if(A)A.onclick=()=>{try{for(const k in EMB.keys)localStorage.setItem(k,EMB.keys[k]);localStorage.setItem('psn_v30_ts',String(Date.now()));location.reload();}catch(e){toast('No se pudo aplicar.',true);}};
  $('dvX').onclick=()=>n.classList.remove('show');
}
setTimeout(deviceBanner,600);

