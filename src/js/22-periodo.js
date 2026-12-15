/* ===================== v76: PERIODO A LA MEDIDA Y ANÁLISIS DE OCUPACIÓN =====================
   Un solo apartado que: (1) arma la ocupación de cualquier rango de fechas, (2) la manda a la
   línea del tiempo y (3) la analiza de punta a punta (pico, valle, tamaños, sectores, posiciones,
   vuelos que se quedaron sin posición).  Los datos pueden venir del banco de pruebas, de un
   archivo propio del AODB/tablero, o de OpenSky con el rango que el usuario elija. */
const PERK='psn_v76_per';
const PER={ini:null,fin:null,fuente:'banco'};
try{Object.assign(PER,JSON.parse(localStorage.getItem(PERK)||'{}'));}catch(e){}
let PERD=null;        /* ocupación construida del periodo */
let PERVUE=null;      /* vuelos propios (archivo o internet), cada uno con su fecha */
try{const v=JSON.parse(localStorage.getItem(PERK+'_v')||'null');if(v&&v.length)PERVUE=v;}catch(e){}
const perGuarda=()=>{try{localStorage.setItem(PERK,JSON.stringify(PER));if(typeof __touch==='function')__touch();}catch(e){}};
const perGuardaVue=()=>{try{PERVUE&&PERVUE.length?localStorage.setItem(PERK+'_v',JSON.stringify(PERVUE)):localStorage.removeItem(PERK+'_v');}catch(e){toast('Los vuelos no cupieron en la memoria del navegador; se usan solo en esta sesión.',true);}};

const perISO=ts=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(ts*1000));
const perMedianoche=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})/.exec(s||'');return m?Date.UTC(+m[1],+m[2]-1,+m[3],5,0,0)/1000:null;};
const perDiaSem=ts=>['sun','mon','tue','wed','thu','fri','sat'].indexOf(
  new Intl.DateTimeFormat('en-US',{timeZone:'America/Bogota',weekday:'short'}).format(new Date(ts*1000)).toLowerCase());
const perFecha=ts=>new Intl.DateTimeFormat('es-CO',{timeZone:'America/Bogota',day:'2-digit',month:'short'}).format(new Date(ts*1000));

/* ---------- construcción de la ocupación de N días ---------- */
/* Generaliza lo que hacía la semana: sirve para 1 día o para 31, con el banco de pruebas o con
   vuelos reales fechados.  Devuelve pasos de 30 min (o 15 min si es un solo día). */
function periodoDatos(t0,nDiasPed,opts){
  opts=opts||{};
  const vuelos=opts.vuelos||null;
  /* se arma un día extra ANTES y otro DESPUÉS del periodo, y los dos se descartan: así la curva
     empieza con la plataforma como quedó de la noche anterior (y no con todos los aviones
     entrando a la vez en el paso 0) y no se vacía al final con los que salen al día siguiente. */
  const nDias=nDiasPed+2;
  t0=t0-86400;
  const paso=(nDiasPed<=1&&!vuelos)?900:1800,porDia=Math.round(86400/paso),n=nDias*porDia;
  if(!vuelos&&(!OPER||!OPER.salidas||!OPER.salidas.length))return null;
  const rnd=linRnd(912+nDiasPed),items=[],dias=[];
  const minPaso=paso/60;
  if(vuelos){
    const porFecha={};
    for(const v of vuelos){(porFecha[v.fecha]=porFecha[v.fecha]||[]).push(v);}
    for(let d=0;d<nDias;d++){
      const ts=t0+d*86400,f=perISO(ts),lista=porFecha[f]||[];
      let salidas=0,carga=0;
      for(const s of lista){
        const dep=operMin(s.h);if(dep==null)continue;
        const mod=(s.m&&catOf(s.m))?s.m:salModelo({v:s.v}),cat=catOf(mod)||'C';
        const llg=operMin(s.in),base=d*porDia;
        let i1=base+Math.round(dep/minPaso),i0;
        if(llg!=null&&llg<dep)i0=base+Math.max(0,Math.round((llg+10)/minPaso));
        else i0=Math.max(0,base-Math.round((s.z==='carga'?240:300)/minPaso));
        if(i1<=i0)i1=i0+1;      /* una estancia dura al menos un paso: si no, se liberaba antes de ocuparse */
        items.push({s,mod,cat,i0,i1,d});
        salidas++;if(s.z==='carga')carga++;
      }
      dias.push({idx:d,nombre:perFecha(ts),corto:perFecha(ts),ts,salidas,carga,pico:0,horaPico:''});
    }
  }else{
    for(let d=0;d<nDias;d++){
      const ts=t0+d*86400,idx=(perDiaSem(ts)+6)%7,f=SEM_FACT[idx];
      let salidas=0,carga=0;
      for(const s of OPER.salidas){
        if(!s.real&&f<1&&rnd()>f)continue;
        const dep=operMin(s.h);if(dep==null)continue;
        const jit=s.real?0:Math.round((rnd()-0.5)*12);
        const mod=s.m||salModelo({v:s.v}),cat=catOf(mod)||'C';
        const llg=operMin(s.in),base=d*porDia;
        const dMin=Math.max(0,Math.min(1439,dep+jit));
        let i1=base+Math.round(dMin/minPaso),i0;
        if(llg!=null&&llg<dep)i0=base+Math.max(0,Math.round((llg+10)/minPaso));
        else i0=Math.max(0,base-Math.round((s.z==='carga'?240:300)/minPaso));
        if(i1<=i0)i1=i0+1;
        items.push({s,mod,cat,i0,i1,d});
        salidas++;if(s.z==='carga')carga++;
        if(!s.real&&f>1&&rnd()<f-1){
          const dep2=Math.max(0,Math.min(1439,dep+Math.round((rnd()-0.5)*40)));
          const j0=base+Math.max(0,Math.round((dep2-(s.z==='carga'?200:70))/minPaso));
          items.push({s:Object.assign({},s,{v:s.v+'·'}),mod,cat,i0:j0,
            i1:Math.max(j0+1,base+Math.round(dep2/minPaso)),d});
          salidas++;if(s.z==='carga')carga++;
        }
      }
      dias.push({idx,nombre:SEM_DIAS[idx]+' '+perFecha(ts),corto:SEM_CORTO[idx],ts,salidas,carga,pico:0,horaPico:''});
    }
  }
  items.sort((a,b)=>a.i0-b.i0||a.i1-b.i1);
  const ev=[];items.forEach((it,k)=>{ev.push([it.i0,0,k]);ev.push([it.i1,1,k]);});
  ev.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
  const taken=new Map(),blk=new Map(),stays=[];
  let sinPsn=0;const sinCat={};
  for(const [,tipo,k] of ev){
    const it=items[k];
    if(tipo===1){if(!it.psn)continue;taken.delete(it.psn);linLibera(it.psn,it.cat,blk);continue;}
    const r=operPsn(it.s,it.cat,taken,blk,(it.i1-it.i0)*paso>=4*3600);
    if(!r.psn){if(it.i1>porDia){sinPsn++;sinCat[it.cat]=(sinCat[it.cat]||0)+1;}continue;}
    it.psn=r.psn;taken.set(r.psn,it);linOcupa(r.psn,it.cat,blk);
    stays.push({cs:it.s.v,vuelo:it.s.v,cd:(it.s.v||'').split(' ')[0],
      nom:(AL[(it.s.v||'').split(' ')[0]]||{}).name||'',modelo:it.mod,cat:it.cat,psn:r.psn,
      i0:Math.max(0,it.i0),i1:it.i1,origen:r.origen,real:!!it.s.real,carga:it.s.z==='carga',dia:it.d,
      motivo:(it.s.z==='carga'?'carga · ':'')+(r.motivo||'')+' · sale '+it.s.h+(it.s.d?' a '+it.s.d:'')});
  }
  const nivE=new Array(n).fill(0);
  for(const st of stays)for(let i=Math.max(0,st.i0);i<st.i1&&i<n;i++)nivE[i]++;
  /* demanda: todos los aviones que querían estar en tierra, hayan encontrado posición o no */
  const demE=new Array(n).fill(0);
  for(const it of items)for(let i=Math.max(0,it.i0);i<it.i1&&i<n;i++)demE[i]++;
  /* se descarta el día de calentamiento */
  const nR=nDiasPed*porDia,t0R=t0+86400;
  const niv=nivE.slice(porDia,porDia+nDiasPed*porDia),dem=demE.slice(porDia,porDia+nDiasPed*porDia);
  const staysR=[];
  for(const st of stays){
    const i0=st.i0-porDia,i1=st.i1-porDia;
    if(i1<=0||i0>=nR)continue;
    staysR.push(Object.assign({},st,{i0:Math.max(0,i0),i1:Math.min(nR,i1),dia:Math.max(0,st.dia-1)}));
  }
  const diasR=dias.slice(1,1+nDiasPed);
  for(let d=0;d<diasR.length;d++){
    let mx=0,mi=d*porDia;
    for(let i=d*porDia;i<(d+1)*porDia&&i<nR;i++)if(niv[i]>mx){mx=niv[i];mi=i;}
    const min=((mi-d*porDia)*paso/60)|0;
    diasR[d].pico=mx;diasR[d].horaPico=('0'+Math.floor(min/60)).slice(-2)+':'+('0'+(min%60)).slice(-2);
  }
  return{stays:staysR,dias:diasR,n:nR,paso,t0:t0R,niv,dem,sinPsn,sinCat,porDia,nDias:nDiasPed,
         fuente:vuelos?'propios':'banco'};
}

/* ---------- la línea del tiempo también puede mostrar el periodo ---------- */
function linBuildRango(){
  if(!PERD)PERD=perConstruye();
  if(!PERD)return false;
  LIN.stays=PERD.stays;LIN.t0=PERD.t0;LIN.paso=PERD.paso;LIN.n=PERD.n;LIN.niv=PERD.niv;LIN.blkCache=new Map();
  return true;
}
function perDias(){
  const a=perMedianoche(PER.ini),b=perMedianoche(PER.fin);
  if(a==null||b==null)return null;
  const d=Math.round((b-a)/86400)+1;
  if(d<1)return null;
  return{t0:a,dias:Math.min(31,d)};
}
function perConstruye(){
  const r=perDias();if(!r)return null;
  return periodoDatos(r.t0,r.dias,PER.fuente!=='banco'&&PERVUE&&PERVUE.length?{vuelos:PERVUE}:null);
}

/* ---------- análisis ---------- */
const PER_ZONAS=[['norte','Muelle norte (11–24)'],['espin_norte','Espigón norte (26–61)'],
  ['rem_norte','Remotas norte (62–68)'],['sur','Muelle sur (71–89)'],['rem_sur','Remotas sur (101–107)'],
  ['t2','Terminal 2 (F)'],['carga','Carga (E)'],['manto','Mantenimiento (G)'],['recinto','Recinto (G1)']];
function perZonaDe(id){for(const [k] of PER_ZONAS)if(GZ[k]&&GZ[k](id))return k;return 'otra';}
function perCurvas(stays,n,clave){
  const m={};
  for(const s of stays){
    const k=clave(s);if(k==null)continue;
    let a=m[k];if(!a)a=m[k]=new Int32Array(n+2);
    const i0=Math.max(0,s.i0),i1=Math.min(n,s.i1);if(i1<=i0)continue;
    a[i0]++;a[i1]--;
  }
  const out={};
  for(const k in m){const a=m[k],c=new Int32Array(n);let acc=0;for(let i=0;i<n;i++){acc+=a[i];c[i]=acc;}out[k]=c;}
  return out;
}
const perMaxI=c=>{let m=0,i=0;for(let j=0;j<c.length;j++)if(c[j]>m){m=c[j];i=j;}return{max:m,i};};
function perHora(D,i){
  const ts=D.t0+i*D.paso;
  return new Intl.DateTimeFormat('es-CO',{timeZone:'America/Bogota',weekday:'short',day:'2-digit',month:'short',
    hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(ts*1000));
}
function analizaPeriodo(D){
  const n=D.n,niv=D.niv;
  const ord=[...niv].sort((a,b)=>a-b);
  const pico=perMaxI(niv);
  let valle={max:1e9,i:0};for(let i=0;i<n;i++)if(niv[i]<valle.max){valle={max:niv[i],i};}
  const prom=niv.reduce((a,b)=>a+b,0)/Math.max(1,n);
  const med=ord[n>>1]||0;
  const cat=perCurvas(D.stays,n,s=>s.cat);
  const zona=perCurvas(D.stays,n,s=>perZonaDe(s.psn));
  const tipo=perCurvas(D.stays,n,s=>isRemotePos(s.psn)?'remota':'contacto');
  /* uso por posición */
  const uso={},vue={};
  for(const s of D.stays){const h=Math.min(n,s.i1)-Math.max(0,s.i0);if(h<=0)continue;uso[s.psn]=(uso[s.psn]||0)+h;vue[s.psn]=(vue[s.psn]||0)+1;}
  const aptas=IDS.filter(id=>P[id]&&P[id].gate!=='Manto'&&P[id].gate!=='Recinto');
  const nunca=aptas.filter(id=>!uso[id]);
  const top=Object.keys(uso).sort((a,b)=>uso[b]-uso[a]).slice(0,12)
    .map(id=>({id,horas:uso[id]*D.paso/3600,vuelos:vue[id],pct:Math.round(uso[id]/n*100)}));
  /* cuánto cierra la restricción, muestreado a lo largo del periodo */
  let bloq=[],bMax={n:0,i:0};
  const muestras=Math.min(16,n);
  for(let k=0;k<muestras;k++){
    const i=Math.round(k*(n-1)/Math.max(1,muestras-1));
    let c=0;
    const ocu=new Map();
    for(const s of D.stays)if(s.i0<=i&&i<s.i1)ocu.set(s.psn,s);
    const blk=new Set();
    for(const [id,s] of ocu)for(const [tg,ef] of computeAffectedFor(id,null,s.cat))
      if(ef.kind==='blocked'&&!ocu.has(tg))blk.add(tg);
    c=blk.size;bloq.push(c);if(c>bMax.n)bMax={n:c,i};
  }
  const bProm=bloq.reduce((a,b)=>a+b,0)/Math.max(1,bloq.length);
  /* saturación */
  const capC=(AN&&AN.capacidad_practica&&AN.capacidad_practica.C_total)||aptas.length;
  let sobre=0;for(let i=0;i<n;i++)if(niv[i]>=capC*0.8)sobre++;
  /* demanda contra lo que la plataforma pudo atender */
  const dem=D.dem||niv,picoDem=perMaxI(dem);
  let falta=0,faltaMax=0;for(let i=0;i<n;i++){const f=dem[i]-niv[i];if(f>0){falta++;if(f>faltaMax)faltaMax=f;}}
  const utilPax=IDS.filter(id=>P[id]&&!/^E/.test(id)&&P[id].gate!=='Manto'&&P[id].gate!=='Recinto').length;
  const utilCarga=IDS.filter(id=>P[id]&&/^E/.test(id)).length;
  /* por hora del día */
  const porHora=new Array(24).fill(0),cuenta=new Array(24).fill(0);
  for(let i=0;i<n;i++){const h=new Date((D.t0+i*D.paso)*1000).getUTCHours();const hb=(h+19)%24;porHora[hb]+=niv[i];cuenta[hb]++;}
  for(let h=0;h<24;h++)porHora[h]=cuenta[h]?porHora[h]/cuenta[h]:0;
  return{D,pico,valle,prom,med,cat,zona,tipo,uso,vue,nunca,top,aptas:aptas.length,
    bloq:{prom:bProm,max:bMax},capC,sobre,pctSobre:Math.round(sobre/Math.max(1,n)*100),porHora,
    dem,picoDem,falta,pctFalta:Math.round(falta/Math.max(1,n)*100),faltaMax,utilPax,utilCarga};
}

/* ---------- dibujo ---------- */
function perCurvaSVG(A){
  const D=A.D,n=D.n,w=600,h=120,mx=Math.max(1,A.picoDem.max,A.pico.max);
  const X=i=>(i*w/Math.max(1,n-1)).toFixed(1),Y=v=>(h-(v||0)/mx*(h-12)).toFixed(1);
  let d='M0 '+h;
  for(let i=0;i<n;i++)d+=' L'+X(i)+' '+Y(D.niv[i]);
  d+=' L'+w+' '+h+' Z';
  let dd='';
  if(D.dem)for(let i=0;i<n;i++)dd+=(i?' L':'M')+X(i)+' '+Y(D.dem[i]);
  let sep='';
  if(D.nDias>1&&D.nDias<=16)for(let k=1;k<D.nDias;k++){const x=X(k*D.porDia);sep+=`<line x1="${x}" y1="0" x2="${x}" y2="${h}" class="pc-sep"/>`;}
  const yl=Y(A.utilPax);
  return `<svg viewBox="0 0 ${w} ${h}" class="per-sv" preserveAspectRatio="none" role="img" aria-label="Curva de ocupación del periodo">
    <path d="${d}" class="pc-area"/>${dd?`<path d="${dd}" class="pc-dem"/>`:''}${sep}
    <line x1="0" y1="${yl}" x2="${w}" y2="${yl}" class="pc-lim"/>
    <circle cx="${X(A.pico.i)}" cy="${Y(A.pico.max)}" r="4" class="pc-pico"/></svg>`;
}
function renderPeriodo(){
  const box=$('perBox');if(!box)return;
  const est=$('perEstado');
  if(!PERD){est.textContent='Elige las fechas y pulsa «Actualizar el periodo».';
    ['perCurva','perConc','perCat','perZona','perPsn'].forEach(id=>{const e=$(id);if(e)e.innerHTML='';});return;}
  const A=analizaPeriodo(PERD),D=PERD;
  const horas=Math.round(D.n*D.paso/3600);
  est.innerHTML='<b>'+D.dias.length+(D.dias.length===1?' día':' días')+'</b> · '+horas+' h en pasos de '+(D.paso/60)+' min · '+
    D.stays.length+' estancias · fuente: <b>'+(D.fuente==='propios'?'datos propios':'banco de pruebas')+'</b>';
  /* curva */
  const cur=$('perCurva');
  cur.innerHTML=perCurvaSVG(A)+
    '<div class="per-ejes"><span>'+perFecha(D.t0)+'</span><span>toca la curva para ir a ese momento</span><span>'+perFecha(D.t0+(D.nDias-1)*86400)+'</span></div>'+
    '<div class="per-leg"><span class="l1">ocupadas (pico '+A.pico.max+')</span><span class="l2">demanda (pico '+A.picoDem.max+')</span><span class="l3">posiciones de pasajeros ('+A.utilPax+')</span></div>';
  const sv=cur.querySelector('svg');
  if(sv)sv.onclick=e=>{
    const r=sv.getBoundingClientRect();
    const i=Math.max(0,Math.min(D.n-1,Math.round((e.clientX-r.left)/r.width*(D.n-1))));
    perALinea(i);
  };
  /* conclusiones */
  const cs=[];
  const pctPico=Math.round(A.pico.max/A.capC*100);
  cs.push(['ok','1',`El máximo del periodo fue de <b>${A.pico.max} aeronaves en tierra a la vez</b>, el <b>${perHora(D,A.pico.i)}</b>: el <b>${pctPico}%</b> de las ${A.capC} posiciones que se pueden usar simultáneamente con aviones tamaño C. El mínimo fue <b>${A.valle.max}</b> (${perHora(D,A.valle.i)}) y el promedio <b>${A.prom.toFixed(1)}</b>.`]);
  const cm=['F','E','D','C','B'].filter(c=>A.cat[c]).map(c=>({c,...perMaxI(A.cat[c])}));
  const grande=cm.filter(x=>x.c==='E'||x.c==='F');
  if(grande.length){
    const txt=grande.map(x=>`<b>${x.max} tamaño ${x.c}</b> a la vez (de ${(AN.capacidad[x.c]||{}).total||'?'} posiciones aptas)`).join(' y ');
    cs.push([grande.some(x=>x.max/(((AN.capacidad[x.c]||{}).total)||99)>0.8)?'w':'ok','2',
      `Aviones grandes: en el pico hubo ${txt}. Ese es el cuello de botella real del aeropuerto, porque las posiciones que los admiten son pocas y cerrarlas arrastra vecinas.`]);
  }
  if(D.sinPsn)cs.push(['w','3',`La <b>demanda llegó a ${A.picoDem.max} aviones en tierra a la vez</b> y la plataforma solo pudo atender <b>${A.pico.max}</b>: <b>${D.sinPsn} vuelos del periodo se quedaron sin posición</b>${Object.keys(D.sinCat||{}).length?' ('+Object.entries(D.sinCat).sort((a,b)=>b[1]-a[1]).map(([c,v])=>v+' de tamaño '+c).join(', ')+')':''}, y faltaron puestos durante el <b>${A.pctFalta}%</b> del tiempo, hasta <b>${A.faltaMax}</b> a la vez. Son ${A.utilPax} posiciones de pasajeros y ${A.utilCarga} de carga: con esta demanda no alcanzan.`]);
  else cs.push(['g','3',`Todos los vuelos encontraron posición: la demanda tocó <b>${A.picoDem.max}</b> y las ${A.utilPax} posiciones de pasajeros más las ${A.utilCarga} de carga alcanzaron en todo momento.`]);
  cs.push(['w','4',`Las restricciones entre posiciones dejan fuera de uso <b>${A.bloq.prom.toFixed(1)} posiciones en promedio</b> y hasta <b>${A.bloq.max.n}</b> en el momento más apretado (${perHora(D,A.bloq.max.i)}). Es cerca de la cuarta parte de la plataforma perdida sin que haya un avión encima: ahí está el margen que daría revisar las reglas.`]);
  const usadas=Object.keys(A.uso).length;
  cs.push([A.nunca.length>A.aptas*0.3?'w':'g','5',`Se usaron <b>${usadas} posiciones distintas</b> de ${A.aptas} aptas; <b>${A.nunca.length} no se usaron nunca</b> en todo el periodo. El aeropuerto estuvo por encima del 80% de su capacidad práctica el <b>${A.pctSobre}%</b> del tiempo.`]);
  $('perConc').innerHTML=cs.map(([k,n2,t])=>`<div class="an-c ${k==='ok'?'':k}"><i>${n2}</i><span>${t}</span></div>`).join('');
  /* tabla por tamaño */
  let h='<div class="h">Tamaño</div><div class="h">Pico a la vez</div><div class="h">Aptas</div><div class="h">Uso del pico</div>';
  const mxc=Math.max(1,...cm.map(x=>x.max));
  for(const c of ['B','C','D','E','F']){
    const cu=A.cat[c],m=cu?perMaxI(cu):{max:0,i:0},ap=((AN.capacidad[c]||{}).total)||0;
    h+=`<div class="c" title="${esc(CATNOM[c]||c)}">${c}</div>`+
       `<div><div class="an-bar" style="width:${Math.round(m.max/mxc*100)}%"></div><small>${m.max}</small></div>`+
       `<div>${ap||'—'}</div><div>${ap?Math.round(m.max/ap*100)+'%':'—'}</div>`;
  }
  $('perCat').innerHTML=h;
  /* tabla por sector */
  let z='<div class="h">Sector</div><div class="h">Pico</div><div class="h">Posiciones</div><div class="h">Uso</div>';
  for(const [k,nom] of PER_ZONAS){
    const cu=A.zona[k];if(!cu)continue;
    const m=perMaxI(cu),tot=IDS.filter(id=>perZonaDe(id)===k).length;
    z+=`<div class="c">${esc(nom)}</div><div>${m.max}</div><div>${tot}</div><div>${tot?Math.round(m.max/tot*100)+'%':'—'}</div>`;
  }
  const ct=A.tipo.contacto?perMaxI(A.tipo.contacto).max:0,rt=A.tipo.remota?perMaxI(A.tipo.remota).max:0;
  z+=`<div class="c">Contacto / remotas</div><div>${ct} / ${rt}</div><div>—</div><div>—</div>`;
  $('perZona').innerHTML=z;
  /* posiciones */
  const pb=$('perPsn');
  pb.innerHTML='<div class="lin-uso">'+A.top.map(x=>`<button data-psn="${esc(x.id)}">${esc(x.id)}<small>${x.horas.toFixed(0)} h · ${x.vuelos} vuelos · ${x.pct}%</small></button>`).join('')+'</div>'+
    (A.nunca.length?'<div class="ocu-stamp" style="margin-top:8px">Nunca usadas en el periodo ('+A.nunca.length+'): '+A.nunca.slice(0,40).map(esc).join(', ')+(A.nunca.length>40?'…':'')+'</div>':'');
  pb.querySelectorAll('[data-psn]').forEach(b=>b.onclick=()=>{openOcuPanel(false);addSelected(b.dataset.psn);goTo(camBox(boxOf([b.dataset.psn]),160),420);});
  $('perNota').innerHTML='El pico «a la vez» por tamaño cuenta las aeronaves de ese tamaño que estuvieron en tierra al mismo tiempo; «aptas» son las posiciones que admiten ese tamaño según las reglas cargadas en este mapa. '+
    (D.fuente==='propios'?'Los vuelos son los que tú cargaste.':'Los vuelos son el banco de pruebas armado con horarios públicos; sirve para dimensionar, no para operar.');
}
function perALinea(i){
  setModo('linea',false);
  LIN.src='rango';LIN.stays=null;
  document.querySelectorAll('#linSrc button').forEach(b=>b.classList.toggle('on',b.dataset.s==='rango'));
  if(!linArma()){toast('No hay periodo construido.',true);return;}
  const r=$('linRange');if(r)r.max=LIN.n-1;
  linPintaStrip();linTicks();
  if(!LIN.on)linAbrir(true,true);
  linIr(Math.max(0,Math.min(LIN.n-1,i)));
  openOcuPanel(false);
  toast('Línea del tiempo en el periodo elegido · '+perHora(PERD,i));
}

/* ---------- traer datos ---------- */
function perNormVuelo(o){
  /* acepta nombres de columna en español o inglés, del AODB, del FIDS o de una exportación propia */
  const g=(...ks)=>{for(const k of ks){for(const kk in o){if(kk.toLowerCase().replace(/[\s_]/g,'')===k)return(''+o[kk]).trim();}}return'';};
  const hm=s=>{const m=/(\d{1,2})[:h.](\d{2})/.exec(s||'');return m?('0'+m[1]).slice(-2)+':'+m[2]:'';};
  const fecha=(()=>{
    const f=g('fecha','date','dia','day','fechavuelo','std');
    let m=/(\d{4})-(\d{2})-(\d{2})/.exec(f);if(m)return m[1]+'-'+m[2]+'-'+m[3];
    m=/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/.exec(f);
    if(m)return m[3]+'-'+('0'+m[2]).slice(-2)+'-'+('0'+m[1]).slice(-2);
    return'';
  })();
  const v=g('vuelo','flight','numerovuelo','flightnumber','callsign','identificador');
  const h=hm(g('salida','departure','std','horasalida','hora','etd','sobt'));
  const inn=hm(g('llegada','arrival','sta','horallegada','eta','in'));
  const p=g('sala','gate','puerta','posicion','psn','stand','muelle');
  const m=g('tipo','equipo','aircraft','actype','equipment','modelo');
  const zz=(g('zona','tipovuelo','sector','servicio')||'').toLowerCase();
  const z=/carg|freight|cao/.test(zz)?'carga':/int/.test(zz)?'int':/t2|terminal\s*2/.test(zz)?'t2':'nal';
  if(!v||!h||!fecha)return null;
  return{v,h,in:inn||null,p:p||'',z,m:m||null,real:1,fecha};
}
function perLeeCSV(txt){
  const sep=(txt.split('\n')[0].match(/;/g)||[]).length>(txt.split('\n')[0].match(/,/g)||[]).length?';':',';
  const filas=txt.replace(/\r/g,'').split('\n').filter(l=>l.trim());
  if(filas.length<2)return[];
  const cab=filas[0].split(sep).map(s=>s.replace(/^"|"$/g,'').trim());
  const out=[];
  for(let i=1;i<filas.length;i++){
    const c=filas[i].split(sep).map(s=>s.replace(/^"|"$/g,'').trim());
    const o={};cab.forEach((k,j)=>o[k]=c[j]||'');
    const v=perNormVuelo(o);if(v)out.push(v);
  }
  return out;
}
function perCargaArchivo(f){
  const fr=new FileReader();
  fr.onload=()=>{
    let vs=[];
    const t=(''+fr.result).trim();
    try{
      if(t[0]==='['||t[0]==='{'){
        const j=JSON.parse(t);
        const arr=Array.isArray(j)?j:(j.salidas||j.vuelos||j.flights||[]);
        vs=arr.map(perNormVuelo).filter(Boolean);
      }else vs=perLeeCSV(t);
    }catch(e){toast('No pude leer el archivo: '+e.message,true);return;}
    if(!vs.length){toast('El archivo no trajo vuelos que pueda entender. Necesito al menos fecha, número de vuelo y hora de salida.',true);return;}
    PERVUE=vs;perGuardaVue();
    const fs=vs.map(v=>v.fecha).sort();
    PER.ini=fs[0];PER.fin=fs[fs.length-1];PER.fuente='archivo';perGuarda();perSyncUI();
    toast(vs.length+' vuelos leídos, del '+fs[0]+' al '+fs[fs.length-1]+'. Pulsa «Actualizar el periodo».');
    perActualiza();
  };
  fr.onerror=()=>toast('No se pudo abrir el archivo.',true);
  fr.readAsText(f);
}
const OSKY='https://opensky-network.org/api';
async function perTraeRed(){
  const r=perDias();if(!r){toast('Elige primero las fechas.',true);return;}
  if(r.dias>7){toast('Para traer de internet, el rango no puede pasar de 7 días.',true);return;}
  const est=$('perEstado');
  const salidas=[],llegadas=[];
  for(let d=0;d<r.dias;d++){
    const a=r.t0+d*86400,b=a+86400;
    est.textContent='Trayendo el día '+(d+1)+' de '+r.dias+'…';
    for(const [tipo,arr] of [['departure',salidas],['arrival',llegadas]]){
      try{
        const res=await fetch(OSKY+'/flights/'+tipo+'?airport=SKBO&begin='+a+'&end='+b,{cache:'no-store'});
        if(res.status===404){continue;}
        if(!res.ok)throw new Error('respuesta '+res.status);
        const j=await res.json();
        if(Array.isArray(j))arr.push(...j);
      }catch(e){
        est.innerHTML='<b>No se pudo traer de internet.</b> '+esc(e.message)+
          '. OpenSky limita las consultas anónimas y solo guarda un tiempo corto de historia; el tablero de El Dorado bloquea la lectura automática y Flightradar24 no permite extracción. Puedes cargar un archivo propio del AODB o usar el banco de pruebas.';
        return;
      }
    }
  }
  if(!salidas.length){est.innerHTML='<b>OpenSky no devolvió salidas para ese rango.</b> Su histórico anónimo es corto; prueba con los últimos días o carga un archivo propio.';return;}
  /* cada salida se empareja con la última llegada del mismo avión: eso es una rotación */
  const porAvion={};
  for(const a of llegadas)(porAvion[a.icao24]=porAvion[a.icao24]||[]).push(a);
  for(const k in porAvion)porAvion[k].sort((x,y)=>x.lastSeen-y.lastSeen);
  const hm=ts=>new Intl.DateTimeFormat('es-CO',{timeZone:'America/Bogota',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(ts*1000));
  const vs=[];
  for(const s of salidas){
    const t=s.firstSeen;if(!t)continue;
    const prev=(porAvion[s.icao24]||[]).filter(a=>a.lastSeen<t).pop();
    const cs=(s.callsign||'').trim();if(!cs)continue;
    const cd=cs.slice(0,3);
    vs.push({v:cs,h:hm(t),in:prev&&t-prev.lastSeen<20*3600?hm(prev.lastSeen):null,p:'',
      z:/^(AVA|LAN|VVC|RPB)$/.test(cd)?'nal':'int',m:null,real:1,fecha:perISO(t)});
  }
  PERVUE=vs;perGuardaVue();PER.fuente='red';perGuarda();perSyncUI();
  est.textContent=vs.length+' salidas traídas de OpenSky ('+llegadas.length+' llegadas para emparejar rotaciones).';
  perActualiza(true);
}
function perActualiza(quieto){
  const r=perDias();
  if(!r){toast('Elige las fechas: desde y hasta.',true);return;}
  const est=$('perEstado');est.textContent='Armando la ocupación de '+r.dias+(r.dias===1?' día':' días')+'…';
  setTimeout(()=>{
    const t0=performance.now();
    PERD=perConstruye();
    if(!PERD){est.textContent='No se pudo armar el periodo.';return;}
    if(LIN.src==='rango'){LIN.stays=null;linArma();const q=$('linRange');if(q)q.max=LIN.n-1;linPintaStrip();linTicks();linIr(Math.min(LIN.i,LIN.n-1));}
    renderPeriodo();
    if(!quieto)toast('Periodo listo: '+PERD.stays.length+' estancias en '+r.dias+(r.dias===1?' día':' días')+' ('+Math.round(performance.now()-t0)+' ms).');
  },30);
}
function perSyncUI(){
  const a=$('perIni'),b=$('perFin');
  if(a)a.value=PER.ini||'';
  if(b)b.value=PER.fin||'';
  document.querySelectorAll('#perFuente button').forEach(x=>x.classList.toggle('on',x.dataset.f===PER.fuente));
  const nv=$('perVue');
  if(nv)nv.textContent=PERVUE&&PERVUE.length?PERVUE.length+' vuelos propios cargados':'';
}
setTimeout(()=>{
  if(!$('perBox'))return;
  if(!PER.ini||!PER.fin){const hoy=operMedianoche();PER.fin=perISO(hoy);PER.ini=perISO(hoy-6*86400);}
  perSyncUI();
  $('perIni').onchange=()=>{PER.ini=$('perIni').value;perGuarda();};
  $('perFin').onchange=()=>{PER.fin=$('perFin').value;perGuarda();};
  document.querySelectorAll('#perFuente button').forEach(x=>x.onclick=()=>{
    PER.fuente=x.dataset.f;perGuarda();perSyncUI();
    if(x.dataset.f==='archivo')$('perFile').click();
    else if(x.dataset.f==='red')perTraeRed();
  });
  $('perFile').onchange=e=>{const f=e.target.files&&e.target.files[0];if(f)perCargaArchivo(f);e.target.value='';};
  $('perRun').onclick=()=>perActualiza();
  $('perVer').onclick=()=>{if(!PERD)perActualiza(true);setTimeout(()=>perALinea(PERD?Math.round(PERD.n*0.5):0),120);};
  $('perBox').addEventListener('toggle',()=>{if($('perBox').open&&!PERD)perActualiza(true);});
  const atajo=$('perDesdeLinea');
  if(atajo)atajo.onclick=()=>{setModo('ocu',false);openOcuPanel(true);$('perBox').open=true;if(!PERD)perActualiza(true);else renderPeriodo();};
},0);
