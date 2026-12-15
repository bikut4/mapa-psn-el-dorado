/* ===== v51: línea del tiempo de ocupación ===== */
const LIN={on:false,i:0,stays:null,t0:0,paso:900,n:0,niv:[],play:0,blkCache:new Map(),src:'adsb'};
/* ===== v67: banco de pruebas con la operación de un día ===== */
const OPER_EMB=/*@operacion_emb@*/;
let OPER=OPER_EMB;
const operMin=h=>{const m=(h||'').match(/^(\d{1,2}):(\d{2})$/);return m?(+m[1])*60+(+m[2]):null;};
function operMedianoche(){
  const d=new Date();
  const f=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
  const [Y,M,D]=f.split('-').map(Number);
  /* medianoche de Bogotá en epoch (UTC-5) */
  return Date.UTC(Y,M-1,D,5,0,0)/1000;
}
function operPsn(s,cat,taken,blk){
  const g=(s.p||'').toUpperCase();
  const cand=T2_PSN[g]?[T2_PSN[g]].concat(Object.values(T2_PSN)):(SALA_PSN[g]||[]).slice();
  for(const x of cand)if(P[x]&&!taken.has(x)&&!(blk.get(x)>0)&&
    CATS.indexOf(cat)>=CATS.indexOf(P[x].min)&&CATS.indexOf(cat)<=CATS.indexOf(P[x].max))
    return{psn:x,origen:(x===cand[0]?'sala':'criterio'),motivo:'sala '+g};
  const cod=(s.v||'').split(' ')[0],mn=MUELLE_NAL[cod];
  const carga=s.z==='carga';
  const zona=carga?'carga':s.z==='int'?'internacional':s.z==='t2'?'t2':'nacional';
  /* v74: manda la sugerida configurada que esté libre */
  const sugU=(typeof psnSugerida==='function')?psnSugerida({cd:cod,cat,modelo:s.m||null,zona},cat,taken,blk):null;
  if(sugU)return{psn:sugU,origen:'criterio',motivo:'sugerida por configuración'};
  /* la carga va a la plataforma E; la de categoría C o menor, a E18–E28 */
  const zs=carga?(CATS.indexOf(cat)<=CATS.indexOf('C')?['cargaCD','carga']:['carga'])
    :s.z==='t2'?['puente','sur']:s.z==='int'?['inter','norte','sur']
    :(mn?[mn,mn==='sur'?'norte':'sur','inter']:['sur','norte','inter']);
  for(const z of zs){
    const c2=IDS.filter(id=>!taken.has(id)&&!(blk.get(id)>0)&&P[id]&&
      (z==='cargaCD'?CARGA_CHICA(id):zonaPsn(z,id))&&
      P[id].gate!=='Manto'&&P[id].gate!=='Recinto'&&(carga||!/^E/.test(id))&&
      CATS.indexOf(cat)>=CATS.indexOf(P[id].min)&&CATS.indexOf(cat)<=CATS.indexOf(P[id].max));
    if(!c2.length)continue;
    const inf={cd:cod,cat,modelo:s.m||null,zona};
    c2.sort((x,y)=>prefUsuario(y,inf)-prefUsuario(x,inf)||(carga?0:(isContactPos(x)?0:1)-(isContactPos(y)?0:1))||costoPsn(x,cat)-costoPsn(y,cat)||x.localeCompare(y,undefined,{numeric:true}));
    return{psn:c2[0],origen:'criterio',motivo:(FZONES[z]&&FZONES[z].t)||z};
  }
  return{psn:null};
}

/* ===== v74: la semana completa, armada a partir del día ===== */
const SEM_DIAS=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const SEM_CORTO=['lun','mar','mié','jue','vie','sáb','dom'];
const SEM_FACT=[1.00,0.95,0.97,0.98,1.05,0.92,1.03];   /* cuántos vuelos tiene cada día */
let SEMANA=null;
/* medianoche de hace seis días, para que la semana termine hoy */
function semanaInicio(){return operMedianoche()-6*86400;}
function semanaDatos(){
  if(SEMANA)return SEMANA;
  if(!OPER||!OPER.salidas||!OPER.salidas.length)return null;
  const paso=1800,porDia=48,n=7*porDia,t0=semanaInicio();
  const rnd=linRnd(912),items=[];
  const dias=[];
  for(let d=0;d<7;d++){
    const fecha=new Date((t0+d*86400)*1000);
    const wd=(+new Intl.DateTimeFormat('en-US',{timeZone:'America/Bogota',weekday:'short'}).format(fecha)
      ,['sun','mon','tue','wed','thu','fri','sat'].indexOf(
        new Intl.DateTimeFormat('en-US',{timeZone:'America/Bogota',weekday:'short'}).format(fecha).toLowerCase()));
    const idx=(wd+6)%7;                       /* 0 = lunes */
    const f=SEM_FACT[idx];
    let salidas=0,carga=0;
    for(const s of OPER.salidas){
      if(!s.real&&f<1&&rnd()>f)continue;       /* los días flojos llevan menos vuelos */
      const dep=operMin(s.h);if(dep==null)continue;
      const jit=s.real?0:Math.round((rnd()-0.5)*12);
      const mod=s.m||salModelo({v:s.v}),cat=catOf(mod)||'C';
      const llg=operMin(s.in);
      const base=d*porDia;   /* en pasos, no en segundos */
      const dMin=Math.max(0,Math.min(1439,dep+jit));
      const i1=base+Math.round(dMin/30);
      let i0;
      if(llg!=null&&llg<dep)i0=base+Math.max(0,Math.round((llg+10)/30));
      else i0=Math.max(0,base-Math.round((s.z==='carga'?240:300)/30));  /* pernoctó: venía desde la noche anterior */
      items.push({s,mod,cat,i0,i1,d:idx});
      salidas++;if(s.z==='carga')carga++;
      if(!s.real&&f>1&&rnd()<f-1){             /* los días cargados llevan alguno más */
        const dep2=Math.max(0,Math.min(1439,dep+Math.round((rnd()-0.5)*40)));
        items.push({s:Object.assign({},s,{v:s.v+'·'}),mod,cat,
          i0:base+Math.max(0,Math.round((dep2-(s.z==='carga'?200:70))/30)),
          i1:base+Math.round(dep2/30),d:idx});
        salidas++;if(s.z==='carga')carga++;
      }
    }
    dias.push({idx,nombre:SEM_DIAS[idx],corto:SEM_CORTO[idx],ts:t0+d*86400,salidas,carga,pico:0,horaPico:''});
  }
  items.sort((a,b)=>a.i0-b.i0||a.i1-b.i1);
  const ev=[];items.forEach((it,k)=>{ev.push([it.i0,0,k]);ev.push([it.i1,1,k]);});
  ev.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
  const taken=new Map(),blk=new Map(),stays=[];
  for(const [,tipo,k] of ev){
    const it=items[k];
    if(tipo===1){if(!it.psn)continue;taken.delete(it.psn);linLibera(it.psn,it.cat,blk);continue;}
    const r=operPsn(it.s,it.cat,taken,blk);
    if(!r.psn)continue;
    it.psn=r.psn;taken.set(r.psn,it);linOcupa(r.psn,it.cat,blk);
    stays.push({cs:it.s.v,vuelo:it.s.v,cd:(it.s.v||'').split(' ')[0],
      nom:(AL[(it.s.v||'').split(' ')[0]]||{}).name||'',modelo:it.mod,cat:it.cat,psn:r.psn,
      i0:Math.max(0,it.i0),i1:it.i1,origen:r.origen,real:!!it.s.real,carga:it.s.z==='carga',dia:it.d,
      motivo:(it.s.z==='carga'?'carga · ':'')+(r.motivo||'')+' · sale '+it.s.h+' a '+(it.s.d||'')});
  }
  const niv=new Array(n).fill(0);
  for(const st of stays)for(let i=Math.max(0,st.i0);i<st.i1&&i<n;i++)niv[i]++;
  for(let d=0;d<7;d++){
    let mx=0,mi=0;
    for(let i=d*porDia;i<(d+1)*porDia;i++)if(niv[i]>mx){mx=niv[i];mi=i;}
    dias[d].pico=mx;dias[d].horaPico=('0'+Math.floor(((mi-d*porDia)*30)/60)).slice(-2)+':'+(((mi-d*porDia)*30)%60?'30':'00');
  }
  SEMANA={stays,dias,n,paso,t0,niv};
  return SEMANA;
}
function linBuildSemana(){
  const S=semanaDatos();if(!S)return false;
  LIN.stays=S.stays;LIN.t0=S.t0;LIN.paso=S.paso;LIN.n=S.n;LIN.niv=S.niv;LIN.blkCache=new Map();
  return true;
}
function renderSemana(){
  const box=$('semList');if(!box)return;
  const S=semanaDatos();
  if(!S){box.textContent='No hay datos de la semana.';return;}
  const uso={};for(const st of S.stays)uso[st.psn]=(uso[st.psn]||0)+(st.i1-Math.max(0,st.i0));
  const top=Object.keys(uso).sort((a,b)=>uso[b]-uso[a]).slice(0,10);
  const tot=S.dias.reduce((a,d)=>a+d.salidas,0),carga=S.dias.reduce((a,d)=>a+d.carga,0);
  const mejor=S.dias.reduce((a,d)=>d.pico>a.pico?d:a,S.dias[0]);
  let h='<div class="ocu-stamp"><b>'+tot+'</b> salidas en los siete días · <b>'+carga+'</b> de carga · '+
        'día más cargado: <b>'+mejor.nombre+'</b> con pico de '+mejor.pico+' aeronaves a las '+mejor.horaPico+'</div>'+
        '<div class="sem-tab">';
  for(const d of S.dias){
    h+='<div class="sem-d"><b>'+d.corto+'</b><span>'+d.salidas+' salidas</span><span>'+d.carga+' carga</span>'+
       '<span class="pk">pico '+d.pico+' · '+d.horaPico+'</span></div>';
  }
  h+='</div><div class="lp-t">Posiciones más usadas en la semana</div><div class="lin-uso">';
  for(const id of top)h+='<button data-psn="'+esc(id)+'">'+esc(id)+'<small>'+Math.round(uso[id]/2)+' h</small></button>';
  h+='</div>';
  box.innerHTML=h;
  box.querySelectorAll('[data-psn]').forEach(b=>b.onclick=()=>{
    openOcuPanel(false);addSelected(b.dataset.psn);goTo(camBox(boxOf([b.dataset.psn]),160),420);
  });
}
function linBuildOper(){
  if(!OPER||!OPER.salidas||!OPER.salidas.length)return false;
  const paso=900,n=96,t0=operMedianoche();
  const rnd=linRnd(777);
  const items=[];
  for(const s of OPER.salidas){
    const dep=operMin(s.h);if(dep==null)continue;
    const mod=s.m||salModelo({v:s.v}),cat=catOf(mod)||'C';
    const llg=operMin(s.in);
    const i1=Math.min(n,Math.round(dep/15));
    if(llg!=null&&llg<dep){
      items.push({s,mod,cat,i0:Math.max(0,Math.round((llg+10)/15)),i1});
    }else{
      items.push({s,mod,cat,i0:0,i1});                                   /* pernoctó */
      const ev=19*60+Math.floor(rnd()*270);                               /* vuelve en la noche */
      items.push({s,mod,cat,i0:Math.round(ev/15),i1:n,noche:1});
    }
  }
  items.sort((a,b)=>a.i0-b.i0||a.i1-b.i1);
  const eventos=[];
  items.forEach((it,k)=>{eventos.push([it.i0,0,k]);eventos.push([it.i1,1,k]);});
  eventos.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
  const taken=new Map(),blk=new Map(),stays=[];
  for(const [,tipo,k] of eventos){
    const it=items[k];
    if(tipo===1){
      if(!it.psn)continue;
      taken.delete(it.psn);linLibera(it.psn,it.cat,blk);
    }else{
      const r=operPsn(it.s,it.cat,taken,blk);
      if(!r.psn)continue;
      it.psn=r.psn;taken.set(r.psn,it);linOcupa(r.psn,it.cat,blk);
      stays.push({cs:it.s.v,vuelo:it.s.v,cd:(it.s.v||'').split(' ')[0],nom:(AL[(it.s.v||'').split(' ')[0]]||{}).name||'',
        modelo:it.mod,cat:it.cat,psn:r.psn,i0:it.i0,i1:it.i1,origen:r.origen,real:!!it.s.real,
        motivo:(it.noche?'pernocta · ':'')+(r.motivo||'')+' · sale '+it.s.h+' a '+(it.s.d||'')});
    }
  }
  const niv=new Array(n).fill(0);
  for(const st of stays)for(let i=st.i0;i<st.i1&&i<n;i++)niv[i]++;
  LIN.stays=stays;LIN.t0=t0;LIN.paso=paso;LIN.n=n;LIN.niv=niv;LIN.blkCache=new Map();
  return true;
}
function linRnd(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const LIN_POOL={};
function linPool(z){
  if(LIN_POOL[z])return LIN_POOL[z];
  const f=z==='carga'?(a=>a.type==='cargo')
    :z==='t2'?(a=>a.type!=='cargo'&&(a.zones||[]).includes('puente'))
    :z==='internacional'?(a=>a.type!=='cargo'&&(a.zones||[]).includes('inter'))
    :(a=>a.type!=='cargo'&&((a.zones||[]).includes('sur')||(a.zones||[]).includes('norte')));
  const l=[];
  BOG_AIRLINES.forEach((a,i)=>{if(!f(a))return;const w=Math.max(1,30-i);for(let k=0;k<w;k++)l.push(a);});
  return LIN_POOL[z]=(l.length?l:BOG_AIRLINES.slice(0,1));
}
function linMezcla(h){ /* reparto de llegadas por zona según la hora local */
  return h>=0&&h<=5?[['nacional',40],['internacional',26],['t2',4],['carga',30]]
                   :[['nacional',58],['internacional',24],['t2',10],['carga',8]];
}
function linHoraLocal(ts){const d=new Date(ts*1000);return +new Intl.DateTimeFormat('es-CO',{timeZone:'America/Bogota',hour:'2-digit',hour12:false}).format(d);}
function linTxt(ts){
  const d=new Date(ts*1000);
  const f=new Intl.DateTimeFormat('es-CO',{timeZone:'America/Bogota',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).format(d);
  return f.replace(',','');
}
/* un vuelo inventado con la mezcla real de aerolíneas del aeropuerto */
function linVuelo(rnd,hora){
  const mz=linMezcla(hora);let tot=0;for(const m of mz)tot+=m[1];
  let r=rnd()*tot,z='nacional';
  for(const m of mz){r-=m[1];if(r<=0){z=m[0];break;}}
  const pool=linPool(z),al=pool[Math.floor(rnd()*pool.length)];
  const ms=al.models||['320'];
  const mo=ms[Math.min(ms.length-1,Math.floor(rnd()*rnd()*ms.length))];
  const num=100+Math.floor(rnd()*8900);
  return{cs:al.code+num,cd:al.code,nom:al.name,modelo:mo,cat:catOf(mo)||'C',zona:z,carga:al.type==='cargo'};
}
const linMenor=(a,b)=>{for(let i=0;i<a.length;i++){if(a[i]!==b[i])return a[i]<b[i];}return false;};
/* elige posición con los mismos criterios de la asignación sugerida */
function linLibre(id,cat,taken,blk){
  const p=P[id];
  return !!p&&!taken.has(id)&&!(blk.get(id)>0)&&p.gate!=='Manto'&&p.gate!=='Recinto'&&
    CATS.indexOf(cat)>=CATS.indexOf(p.min)&&CATS.indexOf(cat)<=CATS.indexOf(p.max);
}
function linPsnPara(v,taken,blk,pref){
  const cat=v.cat;
  let zs;
  if(v.carga)zs=(CATS.indexOf(cat)<=CATS.indexOf('C'))?['cargaCD','carga']:['carga'];
  else if(v.zona==='t2')zs=['puente','sur','norte'];
  else if(v.zona==='internacional')zs=['inter','norte','sur'];
  else{const mn=MUELLE_NAL[v.cd];zs=mn?[mn,mn==='sur'?'norte':'sur','inter']:['sur','norte','inter'];}
  const pf=pref[v.cd]||{};
  const sug=psnSugerida({cd:v.cd,cat,modelo:v.modelo,zona:v.carga?'carga':(v.zona||'nacional')},cat,taken,blk);
  if(sug)return{id:sug,z:'sugerida'};
  for(const z of zs){
    let best=null,bk=null;
    for(const id of IDS){
      if(taken.has(id)||(blk.get(id)||0)>0||!P[id])continue;
      if(z==='cargaCD'){if(!CARGA_CHICA(id))continue;}
      else if(!zonaPsn(z,id))continue;
      const p=P[id];
      if(p.gate==='Manto'||p.gate==='Recinto')continue;
      if(CATS.indexOf(cat)<CATS.indexOf(p.min)||CATS.indexOf(cat)>CATS.indexOf(p.max))continue;
      const k=[-prefUsuario(id,{cd:v.cd,cat,modelo:v.modelo,zona:v.carga?'carga':(v.zona||'nacional')}),
               -(pf[id]||0),isContactPos(id)?0:1,costoPsn(id,cat),CATS.indexOf(p.max)-CATS.indexOf(cat)];
      if(!best||linMenor(k,bk)){best=id;bk=k;}
    }
    if(best)return{id:best,z};
  }
  return null;
}
function linMotivo(v,z,pref){
  const cont=isContactPos(v.psn)?'contacto':'remota';
  if(z==='cargaCD')return 'carga pequeña (E18–E28) · '+cont;
  const mn=MUELLE_NAL[v.cd];
  const zt=(mn&&mn===z&&MUELLE_TXT[z])?(v.cd+' opera en '+MUELLE_TXT[z]):((FZONES[z]&&FZONES[z].t)||z);
  return (pref?'ya vista con esta aerolínea · ':'')+(v.carga?'carga · ':'')+zt+' · '+cont;
}
function linOcupa(id,cat,blk){for(const [tg,ef] of computeAffectedFor(id,null,cat))if(ef.kind==='blocked')blk.set(tg,(blk.get(tg)||0)+1);}
function linLibera(id,cat,blk){for(const [tg,ef] of computeAffectedFor(id,null,cat))if(ef.kind==='blocked'){const n=(blk.get(tg)||0)-1;if(n>0)blk.set(tg,n);else blk.delete(tg);}}
function linBuild(){
  if(!HIST||!HIST.horas||!HIST.horas.length)return false;
  const cur=HIST.curva&&HIST.curva.valores?HIST.curva:null;
  const t0=cur?cur.desde:HIST.ventana.desde, paso=cur?(cur.paso||900):900;
  const niv=cur?cur.valores.slice():null;
  const n=niv?niv.length:Math.max(2,Math.round((HIST.ventana.hasta-t0)/paso));
  const rnd=linRnd(20261214);
  const pref=(OCU&&OCU.preferencias)||{};
  /* aterrizajes reales de la ventana, para usar sus datos donde coincidan */
  const reales=((OCU&&OCU.aterrizajes)||[]).filter(a=>a.ts>=t0&&a.ts<t0+n*paso)
    .map(a=>({ts:a.ts,cs:a.cs,vuelo:a.vuelo||null,cd:codeOf(a),nom:a.operador||'',modelo:a.modelo||null,cat:catDe(a),
              zona:a.zona==='t2'?'t2':(a.zona==='internacional'?'internacional':'nacional'),carga:esCarga(a),real:true,
              psnReal:a.psn||null,psnSala:(a.psn_probable||[]).concat(SALA_PSN[(a.banda||'').toUpperCase()]||[]),banda:a.banda||null}))
    .sort((x,y)=>x.ts-y.ts);
  let ri=0;
  const taken=new Map(),blk=new Map(),stays=[],vivos=[];
  const horaIdx=i=>{
    const ts=t0+i*paso,d=new Date(ts*1000);
    const key=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota',year:'numeric',month:'2-digit',day:'2-digit'}).format(d);
    const h=linHoraLocal(ts);
    return HIST.horas.findIndex(x=>x.dia===key&&x.h===h);
  };
  const sacar=(i,cuantos)=>{
    for(let k=0;k<cuantos&&vivos.length;k++){
      let bi=0;for(let j=1;j<vivos.length;j++)if(vivos[j].i0<vivos[bi].i0)bi=j;
      const s=vivos[bi];
      if(i-s.i0<2&&vivos.length>cuantos){bi=(bi+1)%vivos.length;}
      const q=vivos.splice(bi,1)[0];
      q.i1=i;taken.delete(q.psn);linLibera(q.psn,q.cat,blk);
    }
  };
  const meter=(i,cuantos)=>{
    const ts=t0+i*paso,hora=linHoraLocal(ts);
    for(let k=0;k<cuantos;k++){
      let v=null;
      while(ri<reales.length&&reales[ri].ts<ts)ri++;
      if(ri<reales.length&&reales[ri].ts<ts+paso){v=Object.assign({},reales[ri]);ri++;if(!v.modelo)v.modelo=null;}
      if(!v)v=linVuelo(rnd,hora);
      if(!v.cat||!CATS.includes(v.cat))v.cat='C';
      let id=null,origen='criterio',motivo='',z=null,pf=false;
      if(v.psnReal&&linLibre(v.psnReal,v.cat,taken,blk)){id=v.psnReal;origen='adsb';motivo='posición confirmada por ADS-B';}
      if(!id&&v.psnSala&&v.psnSala.length){
        const c=v.psnSala.filter(x=>linLibre(x,v.cat,taken,blk));
        if(c.length){c.sort((x,y)=>costoPsn(x,v.cat)-costoPsn(y,v.cat)||x.localeCompare(y,undefined,{numeric:true}));
          id=c[0];origen='sala';motivo='banda '+(v.banda||'')+' · posición asumida de la sala';}
      }
      if(!id){
        const r=linPsnPara(v,taken,blk,pref);
        if(!r)continue;
        id=r.id;z=r.z;pf=!!((pref[v.cd]||{})[id]);
      }
      const s=Object.assign({},v,{psn:id,i0:i,i1:n,origen});
      s.motivo=motivo||linMotivo(s,z,pf);
      taken.set(id,s);linOcupa(id,v.cat,blk);
      stays.push(s);vivos.push(s);
    }
  };
  let hprev=-1,lleg=[],sal=[];
  for(let i=0;i<n;i++){
    const hi=horaIdx(i);
    if(hi!==hprev){
      hprev=hi;
      const h=HIST.horas[hi]||{llegadas:0,salidas:0};
      const rep4=(tot)=>{const b=Math.floor(tot/4),r=tot%4;return [b+(r>0?1:0),b+(r>2?1:0),b+(r>1?1:0),b];};
      lleg=rep4(h.llegadas||0);sal=rep4(h.salidas||0);
    }
    const q=((i%4)+4)%4;
    sacar(i,sal[q]||0);
    meter(i,lleg[q]||0);
    if(niv){
      const obj=Math.max(0,niv[i]|0);
      if(vivos.length>obj)sacar(i,vivos.length-obj);
      else if(vivos.length<obj)meter(i,obj-vivos.length);
    }
  }
  for(const s of vivos)s.i1=n;
  LIN.stays=stays;LIN.t0=t0;LIN.paso=paso;LIN.n=n;LIN.niv=niv||[];LIN.blkCache=new Map();
  return true;
}
function linEn(i){const o=new Map();for(const s of (LIN.stays||[]))if(s.i0<=i&&i<s.i1)o.set(s.psn,s);return o;}
function linBloqueadas(i){
  if(LIN.blkCache.has(i))return LIN.blkCache.get(i);
  const oc=linEn(i),b=new Set();
  for(const [id,s] of oc)for(const [tg,ef] of computeAffectedFor(id,null,s.cat))if(ef.kind==='blocked'&&!oc.has(tg))b.add(tg);
  LIN.blkCache.set(i,b);return b;
}
function paintLinea(g){
  const oc=linEn(LIN.i),blq=linBloqueadas(LIN.i);
  const prev=LIN.i>0?linEn(LIN.i-1):new Map();
  const vist=new Set();
  for(const id0 of blq){
    const id=(typeof visOf==='function')?visOf(id0):id0;
    if(oc.has(id0)||vist.has('b'+id))continue;vist.add('b'+id);
    const p=L[id],nn=nodes[id];if(!p||!nn)continue;
    S('circle',{cx:p.x,cy:p.y,r:(nn.s/2+16),class:'lin-blk'},g);
  }
  for(const [id0,s] of oc){
    const id=(typeof visOf==='function')?visOf(id0):id0;
    if(vist.has(id))continue;vist.add(id);
    const p=L[id],nn=nodes[id];if(!p||!nn)continue;
    if(SECFOCUS&&!enSector(id,SECFOCUS))continue;
    S('circle',{cx:p.x,cy:p.y,r:(nn.s/2+22),class:'lin-fill '+(s.origen||'criterio')},g);
    if(!prev.has(id0)){
      S('circle',{cx:p.x,cy:p.y,r:(nn.s/2+30),class:'lin-in'},g);
      const m=S('text',{x:p.x+nn.s/2+34,y:p.y-nn.s/2-6,class:'lin-mk in'},g);m.textContent='↓';
    }
    if(cam.k>.35){const t=S('text',{x:p.x,y:p.y-(nn.s/2+30),class:'lin-lb'},g);t.textContent=s.vuelo||s.cs;}
  }
  for(const [id0,s] of prev){
    if(oc.has(id0))continue;
    const id=(typeof visOf==='function')?visOf(id0):id0;
    const p=L[id],nn=nodes[id];if(!p||!nn||oc.has(id))continue;
    S('circle',{cx:p.x,cy:p.y,r:(nn.s/2+24),class:'lin-out'},g);
    const m=S('text',{x:p.x+nn.s/2+32,y:p.y-nn.s/2-6,class:'lin-mk out'},g);m.textContent='↑';
  }
}
const esCargaPsn=id=>/^E/.test(id);
function linPintaStrip(){
  const st=$('linStrip');st.replaceChildren();
  const mx=Math.max(1,...(LIN.niv.length?LIN.niv:[1]));
  const alto=st.clientHeight||(LIN_PC()?48:34);
  for(let i=0;i<LIN.n;i++){
    const b=document.createElement('i');
    const v=LIN.niv[i]||0;
    b.style.height=Math.max(2,Math.round(v/mx*alto))+'px';
    b.title=linTxt(LIN.t0+i*LIN.paso)+' · '+v;
    b.onclick=()=>linIr(i);
    st.append(b);
  }
}
function linTicks(){
  const t=$('linTicks');if(!t)return;
  t.replaceChildren();
  if(LIN.src==='semana'){
    for(let d=0;d<7;d++){
      const s=document.createElement('span');
      s.textContent=new Intl.DateTimeFormat('es-CO',{timeZone:'America/Bogota',weekday:'short'}).format(new Date((LIN.t0+d*86400)*1000)).replace('.','');
      t.append(s);
    }
    return;
  }
  const cada=Math.max(1,Math.round(LIN.n/9));
  for(let i=0;i<LIN.n;i+=cada){
    const s=document.createElement('span');
    s.textContent=linTxt(LIN.t0+i*LIN.paso).replace(/^\S+\s/,'');
    t.append(s);
  }
}
function linMarcaStrip(){
  const st=$('linStrip');
  [...st.children].forEach((b,j)=>{b.classList.toggle('on',j<=LIN.i);b.classList.toggle('now',j===LIN.i);});
}
function linIr(i){
  LIN.i=Math.max(0,Math.min(LIN.n-1,i|0));
  $('linRange').value=LIN.i;
  const oc=linEn(LIN.i),blq=linBloqueadas(LIN.i);
  let cont=0;for(const id of oc.keys())if(isContactPos(id))cont++;
  $('linT').textContent=linTxt(LIN.t0+LIN.i*LIN.paso);
  $('linN').innerHTML='<span class="azul">'+oc.size+' ocupadas</span><span>'+cont+' de contacto</span><span>'+(oc.size-cont)+' remotas</span>'+(blq.size?'<span class="rojo">'+blq.size+' cerradas por restricción</span>':'<span>ninguna cerrada</span>');
  const prev=LIN.i>0?linEn(LIN.i-1):new Map();
  const ent=[...oc.entries()].filter(([id])=>!prev.has(id));
  const sal=[...prev.entries()].filter(([id])=>!oc.has(id));
  const nom=s=>esc(s.vuelo||s.cs||'');
  const li=[];
  const nmax=LIN_PC()?6:3;
  if(ent.length)li.push('<span class="in">↓ '+(ent.length===1?'llegó':'llegaron '+ent.length+':')+' '+ent.slice(0,nmax).map(([id,s])=>'<b>'+nom(s)+'</b> → '+esc(id)).join(' · ')+(ent.length>nmax?' …':'')+'</span>');
  if(sal.length)li.push('<span class="out">↑ '+(sal.length===1?'salió':'salieron '+sal.length+':')+' '+sal.slice(0,nmax).map(([id,s])=>'<b>'+nom(s)+'</b> de '+esc(id)).join(' · ')+(sal.length>nmax?' …':'')+'</span>');
  if(!li.length)li.push('<span>Sin movimientos en estos 15 minutos.</span>');
  $('linMov').innerHTML=li.join('');
  const tot=IDS.length;
  const kpi=$('linKpi');
  if(kpi)kpi.innerHTML='<i class="az"><b>'+oc.size+'</b>ocupadas</i><i><b>'+cont+'</b>de contacto</i><i><b>'+(oc.size-cont)+'</b>remotas</i>'+
    '<i class="ro"><b>'+blq.size+'</b>cerradas</i><i class="ve"><b>'+Math.max(0,tot-oc.size-blq.size)+'</b>libres</i>'+
    '<i><b>'+Math.round((oc.size+blq.size)/tot*100)+'%</b>del aeropuerto</i>';
  linMarcaStrip();
  renderMap();
  renderLinUso();
}
/* tocar una posición ocupada cuenta su vuelo y por qué quedó ahí */
function linInfo(id){
  const s=linEn(LIN.i).get(id);
  const blq=linBloqueadas(LIN.i);
  const ORI={adsb:'confirmada por ADS-B',sala:'asumida por la sala',criterio:'nuestro criterio'};
  if(s){
    $('linMov').innerHTML='<span><b>'+esc(id)+'</b> · '+esc(s.vuelo||s.cs)+' ('+esc(s.nom||s.cd||'')+(s.modelo?' · '+esc(s.modelo)+' cat '+esc(s.cat):'')+')</span>'+
      '<span>'+esc(ORI[s.origen]||'')+' · '+esc(s.motivo||'')+'</span>'+
      '<span>ocupa desde '+linTxt(LIN.t0+s.i0*LIN.paso)+' hasta '+linTxt(LIN.t0+Math.min(LIN.n-1,s.i1)*LIN.paso)+'</span>';
    return true;
  }
  if(blq.has(id)){$('linMov').innerHTML='<span><b>'+esc(id)+'</b> está cerrada en este momento por la restricción de una vecina ocupada.</span>';return true;}
  return false;
}
function linPaso(d){linIr(LIN.i+d);}
function linPlay(on){
  clearInterval(LIN.play);LIN.play=0;
  const b=$('linPlay');
  if(on){
    b.textContent='⏸';b.setAttribute('aria-label','Pausa');
    LIN.play=setInterval(()=>{if(LIN.i>=LIN.n-1){linPlay(false);return;}linPaso(1);},700);
  }else{b.textContent='▶';b.setAttribute('aria-label','Reproducir');}
}
const LIN_PC=()=>matchMedia('(min-width:1024px)').matches;
/* v55: tamaños ajustables de la línea del tiempo y del menú */
/* v62: apariencia general */
const APK='psn_v62_ap';
let AP={fs:100,op:93,w:430,h:72,tam:'cat',dens:'normal'};
try{const t=JSON.parse(localStorage.getItem(APK)||'null');if(t)AP=Object.assign(AP,t);}catch(e){}
function aplicaAp(){
  const r=document.documentElement.style;
  r.setProperty('--ui-fs',(AP.fs/100).toFixed(2));
  r.setProperty('--panel-op',(AP.op/100).toFixed(2));
  r.setProperty('--panel-w',AP.w+'px');
  r.setProperty('--panel-vh',AP.h);
  const p=(id,v)=>{const e=$(id);if(e)e.value=v;};
  const t=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
  p('apFs',AP.fs);p('apOp',AP.op);p('apW',AP.w);p('apH',AP.h);
  APTAM=AP.tam||'cat';
  document.querySelectorAll('#apTam button').forEach(b=>b.classList.toggle('on',b.dataset.t===APTAM));
  const dn=AP.dens||'normal';
  document.body.classList.toggle('dens-compacta',dn==='compacta');
  document.body.classList.toggle('dens-comoda',dn==='comoda');
  document.querySelectorAll('#apDens button').forEach(b=>b.classList.toggle('on',b.dataset.d===dn));
  t('apFsV',AP.fs+' %');t('apOpV',(100-AP.op)+' %');t('apWV',AP.w+' px');t('apHV',AP.h+' %');
  try{if(typeof linBarPos==='function')linBarPos();}catch(e){}
  try{if(typeof markSector==='function')markSector();}catch(e){}
  if(window.__pillsRemide)window.__pillsRemide();
}
function guardaAp(){try{localStorage.setItem(APK,JSON.stringify(AP));}catch(e){}aplicaAp();}
setTimeout(()=>{
  [['apFs','fs'],['apOp','op'],['apW','w'],['apH','h']].forEach(([id,k])=>{
    const e=$(id);if(!e)return;
    e.oninput=()=>{AP[k]=+e.value;guardaAp();};
  });
  document.querySelectorAll('#apTam button').forEach(b=>b.onclick=()=>{
    AP.tam=b.dataset.t;guardaAp();
    try{for(const id in nodes)sizeNode(id,tamNodo(id,null));render();}catch(e){}
    toast(AP.tam==='real'?'Aviones con su envergadura real.':'Aviones con el tamaño estándar de su categoría.');
  });
  document.querySelectorAll('#apDens button').forEach(b=>b.onclick=()=>{
    AP.dens=b.dataset.d;guardaAp();
    try{if(typeof syncDock==='function')syncDock();if(typeof markSector==='function')markSector();}catch(e){}
    toast(b.dataset.d==='compacta'?'Controles compactos: más mapa a la vista.':b.dataset.d==='comoda'?'Controles cómodos: botones y letra más grandes.':'Controles en tamaño normal.');
  });
  const rb=$('apReset');if(rb)rb.onclick=()=>{AP={fs:100,op:93,w:430,h:72,tam:'cat',dens:'normal'};guardaAp();try{render();}catch(e){}toast('Apariencia de fábrica.');};
  aplicaAp();
},0);
const TAMK='psn_v55_tam';
let TAM={curva:0,letra:100,panel:460,alto:72};
try{const t=JSON.parse(localStorage.getItem(TAMK)||'null');if(t)TAM=Object.assign(TAM,t);}catch(e){}
function aplicaTam(){
  const r=document.documentElement.style;
  if(TAM.curva)r.setProperty('--lin-h',TAM.curva+'px');else r.removeProperty('--lin-h');
  r.setProperty('--lin-fs',(TAM.letra/100).toFixed(2));
  const p=(id,v)=>{const e=$(id);if(e)e.value=v;};
  p('tamCurva',TAM.curva||(LIN_PC()?48:34));p('tamLetra',TAM.letra);
  const t=(id,v)=>{const e=$(id);if(e)e.textContent=v;};
  t('tamCurvaV',(TAM.curva||(LIN_PC()?48:34))+' px');t('tamLetraV',TAM.letra+' %');
  if(LIN.stays){linPintaStrip();linMarcaStrip();}
  linBarPos();
}
function guardaTam(){try{localStorage.setItem(TAMK,JSON.stringify(TAM));}catch(e){}aplicaTam();}
function linDock(){
  const b=$('linBar'),slot=$('linSlot'),abierto=$('linPanel')&&$('linPanel').classList.contains('open');
  if(!b||!slot)return;
  document.body.classList.toggle('ocu-pc',(abierto||$('ocuPanel').classList.contains('open'))&&LIN_PC());
  if(LIN_PC()){if(b.parentElement!==document.body)document.body.append(b);linBarPos();return;}
  const dentro=b.parentElement===slot;
  if(LIN.on&&abierto&&!dentro)slot.append(b);
  else if((!abierto||!LIN.on)&&dentro)document.body.append(b);
  if(!LIN.on&&slot.contains(b))document.body.append(b);
  linBarPos();
}
function linBarPos(){
  const b=$('linBar');if(!b||b.hidden)return;
  const slot=$('linSlot');
  if(b.parentElement===slot){
    const fab=$('showDockBtn');
    const pr=(slot.closest('.layers-panel')||$('ocuPanel')).getBoundingClientRect();
    let extra=Math.max(0,Math.round(pr.bottom-innerHeight));
    if(fab&&!fab.classList.contains('hidden'))extra+=fab.offsetHeight+6;
    slot.style.paddingBottom='calc(8px + env(safe-area-inset-bottom) + '+extra+'px)';
    b.style.bottom='';return;
  }
  let base=14;
  if(state.dockVisible)base=$('sheet').offsetHeight+10;
  const fab=$('showDockBtn');
  if(fab&&!fab.classList.contains('hidden'))base=Math.max(base,fab.offsetHeight+8);
  b.style.bottom=Math.max(12,base)+'px';
}
function linFuente(src,quieto){
  LIN.src=src;LIN.stays=null;LIN.blkCache=new Map();LIN.pos0=null;
  document.querySelectorAll('#linSrc button').forEach(b=>b.classList.toggle('on',b.dataset.s===src));
  if(!linArma()){toast('No hay datos para esa línea del tiempo.',true);return;}
  const r=$('linRange');if(r)r.max=LIN.n-1;
  linPintaStrip();linTicks();
  linIr(src==='oper'?Math.round(LIN.n*0.5):src==='semana'?LIN.n-24:LIN.n-1);
  if(!quieto)toast(src==='semana'?'Semana completa: siete días de operación, de 30 en 30 minutos.'
    :src==='oper'?'Operación del día: las salidas con sus rotaciones, de 15 en 15 minutos.'
    :'Ocupación medida por ADS-B en las últimas 18 h.');
}
function linArma(){return LIN.src==='semana'?linBuildSemana():LIN.src==='oper'?linBuildOper():linBuild();}
function linAbrir(on,quieto){
  if(on&&!LIN.stays&&!linArma()){if(!quieto)toast('Todavía no hay histórico para la línea del tiempo.',true);return;}
  LIN.on=on;document.body.classList.toggle('lin-on',on);
  $('linBar').hidden=!on;
  $('linOpen').textContent=on?'⏱ Cerrar línea del tiempo':'⏱ Abrir línea del tiempo';
  if(on){
    LAY.ocu=true;applyLayers();
    const r=$('linRange');r.max=LIN.n-1;
    linPintaStrip();linTicks();linDock();
    linIr(LIN.pos0!=null?LIN.pos0:LIN.n-1);
    if(!quieto){
      const ids=[...linEn(LIN.i).keys()].filter(id=>L[id]);
      if(ids.length)goTo(camBox(boxOf(ids),90),500);
      toast('Línea del tiempo: mueve la barra o usa ◀ ▶ para ver cómo cambia la ocupación.');
    }
  }else{
    linPlay(false);LIN.pos0=LIN.i;linDock();renderMap();renderLinUso();
  }
}
function renderLinUso(){
  const box=$('linUso'),res=$('linResumen');
  if(!box)return;
  if(!LIN.stays){box.replaceChildren();res.textContent='';return;}
  const uso={},vue={};
  for(const s of LIN.stays){uso[s.psn]=(uso[s.psn]||0)+(s.i1-s.i0);vue[s.psn]=(vue[s.psn]||0)+1;}
  const top=Object.keys(uso).sort((a,b)=>uso[b]-uso[a]||a.localeCompare(b,undefined,{numeric:true})).slice(0,14);
  const usadas=Object.keys(uso).length;
  const horas=LIN.n*LIN.paso/3600;
  const mx=Math.max(0,...LIN.niv);
  res.innerHTML='<b>'+usadas+'</b> posiciones distintas usadas en '+Math.round(horas)+' h · pico de <b>'+mx+'</b> aeronaves en tierra · '+LIN.stays.length+' estancias'+(LIN.on?' · ahora en '+linTxt(LIN.t0+LIN.i*LIN.paso):'');
  box.replaceChildren();
  const w=document.createElement('div');w.className='lin-uso';
  for(const id of top){
    const b=document.createElement('button');
    b.innerHTML=esc(id)+'<small>'+(uso[id]*LIN.paso/3600).toFixed(1)+' h · '+vue[id]+' vuelo'+(vue[id]>1?'s':'')+'</small>';
    b.onclick=()=>{openOcuPanel(false);addSelected(id);goTo(camBox(boxOf([id]),160),420);};
    w.append(b);
  }
  box.append(w);
}
['tamCurva','tamLetra'].forEach(id=>{
  const e=$(id);if(!e)return;
  e.oninput=()=>{TAM[id.replace('tam','').toLowerCase()]=+e.value;guardaTam();};
});
$('tamReset').onclick=()=>{TAM={curva:0,letra:100,panel:460,alto:72};guardaTam();toast('Tamaños de la línea del tiempo de fábrica.');};
aplicaTam();
$('linOpen').onclick=()=>linAbrir(!LIN.on);
/* v74: apartado de la semana */
setTimeout(()=>{
  const sv=$('semVer');
  if(sv)sv.onclick=()=>{setModo('linea',true);setTimeout(()=>linFuente('semana'),80);};
  const sb=$('semBox');
  if(sb)sb.addEventListener('toggle',()=>{if(sb.open)renderSemana();});
},0);
document.querySelectorAll('#linSrc button').forEach(b=>b.onclick=()=>{linPlay(false);linFuente(b.dataset.s);});
$('linPrev').onclick=()=>{linPlay(false);linPaso(-1);};
$('linNext').onclick=()=>{linPlay(false);linPaso(1);};
$('linPlay').onclick=()=>linPlay(!LIN.play);
$('linPico').onclick=()=>{linPlay(false);let p=0;LIN.niv.forEach((v,i)=>{if(v>(LIN.niv[p]||0))p=i;});linIr(p);};
$('linX').onclick=()=>linAbrir(false);
let __linRaf=0,__linPend=0;
$('linRange').oninput=e=>{
  linPlay(false);__linPend=+e.target.value;
  if(__linRaf)return;
  __linRaf=requestAnimationFrame(()=>{__linRaf=0;linIr(__linPend);});
};
addEventListener('keydown',e=>{
  if(!LIN.on||/input|textarea|select/i.test((e.target.tagName||'')))return;
  if(e.key==='ArrowLeft'){linPlay(false);linPaso(-1);e.preventDefault();}
  else if(e.key==='ArrowRight'){linPlay(false);linPaso(1);e.preventDefault();}
  else if(e.key===' '){linPlay(!LIN.play);e.preventDefault();}
});
const _hnt53=handleNodeTap;handleNodeTap=function(id){if(LIN.on)linInfo(id);return _hnt53(id);};
const _po51=paintOcu;paintOcu=function(){
  if(LIN.on){const g=$('g-ocu');g.replaceChildren();if(LAY.ocu)paintLinea(g);return;}
  _po51();
};
const _sync51=window.__v28Sync;window.__v28Sync=function(){if(_sync51)_sync51();linBarPos();};
/* v62: al abrir o cerrar un menú en computador, el mapa se corre para no quedar debajo */
setTimeout(()=>{
  if(!LIN_PC())return;
  const obs=new MutationObserver(ms=>{
    for(const m of ms){
      const el=m.target;if(el.id==='ocuPanel')continue;
      const now=el.classList.contains('open');
      if(el.__ab===now)continue;
      el.__ab=now;
      if(now)el.__w=el.offsetWidth||el.__w||0;
      const w=el.__w||0;if(!w||!cam.k)continue;
      const d=(w+30)/2/cam.k;
      goTo({cx:cam.cx+(now?-d:d),cy:cam.cy,k:cam.k},320);
    }
  });
  document.querySelectorAll('.layers-panel').forEach(q=>{q.__ab=q.classList.contains('open');obs.observe(q,{attributes:true,attributeFilter:['class']});});
},0);
setTimeout(()=>{try{linDock();}catch(e){}},0);
