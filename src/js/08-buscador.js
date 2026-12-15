/* Buscador Unificado (PSN + Todas las opciones de filtros) y Sugerencias Dinámicas */
const goInput=$('go'),clearBtn=$('clearSearch'),searchDropdown=$('searchDropdown'),sugStrip=$('sugStrip');
/* v66: en teléfono vertical las sugerencias aparecen al tocar el buscador */
if(goInput){
  goInput.addEventListener('focus',()=>document.body.classList.add('buscando'));
  goInput.addEventListener('blur',()=>setTimeout(()=>{if(!goInput.value)document.body.classList.remove('buscando');},180));
  goInput.addEventListener('input',()=>document.body.classList.toggle('buscando',true));
}
let searchHiIdx=-1,currentSearchResults=[];

const normStr=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();

function getSearchCatalog(){
  const items=[];
  // 1. Todas las PSN (filtradas primero si hay filtros activos, o todas)
  for(const id of IDS){
    const sInfo=getSalaInfo(id);
    const p=P[id];
    const inAct=inFilter(id);
    items.push({
      kind:'psn',
      ico:'✈',
      icoCls:'psn',
      title:`PSN ${id} · ${sInfo.shortTag}`,
      sub:`${sInfo.sala} · Cat. ${p.min}–${p.max}`,
      tag:inAct&&filterOn()?'En filtro':`Máx ${p.max}`,
      keywords:normStr(`PSN ${id} SALA ${id} ${sInfo.shortTag} ${sInfo.sala} ${p.gate} CAT ${p.max}`),
      priority:inAct?1:5,
      action:()=>{
        const allAff=computeAllAffected();
        if(!state.selected.includes(id)&&allAff.has(id)){
          showRestrictionPopup(id,allAff.get(id));
        }else{
          addSelected(id);
          setTimeout(focusSel,30);
        }
        flash(id);
      }
    });
  }
  // 2. Todas las Aerolíneas (BOG_AIRLINES)
  BOG_AIRLINES.forEach((al,idx)=>{
    const cleanCode=al.code.replace('_C','');
    const cnt=IDS.filter(id=>matchFilters(id,{fa:al.code,fz:state.fz,ft:state.ft,fc:state.fc,fm:state.fm})).length;
    items.push({
      kind:'airline',
      ico:cleanCode,
      icoCls:'al',
      title:`${cleanCode} · ${al.name}`,
      sub:`Aerolínea #${idx+1} en BOG · Flota: ${al.models.join(', ')}`,
      tag:`${cnt} PSN`,
      keywords:normStr(`${cleanCode} ${al.name} AEROLINEA ${al.type==='cargo'?'CARGA':'PASAJEROS'} ${al.models.join(' ')}`),
      priority:2,
      action:()=>{
        $('fa').value=al.code;
        $('fa').dispatchEvent(new Event('change'));
      }
    });
  });
  // 3. Todos los Sectores (FZONES)
  for(const k in FZONES){
    if(k==='todas')continue;
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:k,ft:state.ft,fc:state.fc,fm:state.fm})).length;
    items.push({
      kind:'zone',
      ico:'📍',
      icoCls:'sec',
      title:FZONES[k].t,
      sub:'Filtro de Sector / Terminal en El Dorado',
      tag:`${cnt} PSN`,
      keywords:normStr(`SECTOR MUELLE TERMINAL ${FZONES[k].t} ${k}`),
      priority:3,
      action:()=>{
        $('fz').value=k;
        $('fz').dispatchEvent(new Event('change'));
      }
    });
  }
  // 4. Tipo de posición (Contacto / Remotas)
  [
    {v:'contacto',t:'Solo Contacto (Puente)',sub:'Posiciones con puente de abordaje directo'},
    {v:'remotas',t:'Solo Remotas (Bus)',sub:'Posiciones remotas de pasajeros o carga'}
  ].forEach(tp=>{
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:tp.v,fc:state.fc,fm:state.fm})).length;
    items.push({
      kind:'type',
      ico:tp.v==='contacto'?'🚪':'🚌',
      icoCls:'sec',
      title:tp.t,
      sub:tp.sub,
      tag:`${cnt} PSN`,
      keywords:normStr(`TIPO POSICION ${tp.t} PUENTE BUS`),
      priority:3,
      action:()=>{
        $('ft').value=tp.v;
        $('ft').dispatchEvent(new Event('change'));
      }
    });
  });
  // 5. Categorías de Tamaño de Avión (B, C, D, E, F)
  [
    {v:'B',t:'Pequeño (Cat. B)',sub:'Envergadura < 24 m · Ejecutivos / Regionales'},
    {v:'C',t:'Mediano (Cat. C)',sub:'Envergadura 24–36 m · A320, B737, ATR, E190'},
    {v:'D',t:'Med-Grande (Cat. D)',sub:'Envergadura 36–52 m · B757, B767, MD-11'},
    {v:'E',t:'Grande (Cat. E)',sub:'Envergadura 52–65 m · B787, A330, A350, B777'},
    {v:'F',t:'Súper (Cat. F)',sub:'Envergadura ≥ 65 m · B747-8, A380'}
  ].forEach(ct=>{
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:state.ft,fc:ct.v,fm:state.fm})).length;
    items.push({
      kind:'cat',
      ico:ct.v,
      icoCls:'cat',
      title:ct.t,
      sub:ct.sub,
      tag:`${cnt} PSN`,
      keywords:normStr(`TAMANO CATEGORIA CAT ${ct.v} ${ct.t} ${ct.sub}`),
      priority:3,
      action:()=>{
        $('fc').value=ct.v;
        $('fc').dispatchEvent(new Event('change'));
      }
    });
  });
  // 6. Todas las Aeronaves / Modelos (ALL_UNIQUE_MODELS)
  for(const m of ALL_UNIQUE_MODELS){
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:state.ft,fc:state.fc,fm:m.code})).length;
    items.push({
      kind:'model',
      ico:m.code,
      icoCls:'ac',
      title:m.label,
      sub:`Aeronave · Categoría ${catOf(m.code)}`,
      tag:`${cnt} PSN`,
      keywords:normStr(`AERONAVE AVION MODELO ${m.code} ${m.label} CAT ${catOf(m.code)}`),
      priority:m.common?2:4,
      action:()=>{
        $('fm').value=m.code;
        $('fm').dispatchEvent(new Event('change'));
      }
    });
  }
  return items;
}

function buildSuggestedSearches(){
  const sugs=[];
  const activeAl=state.fa?AIRLINE_MAP[state.fa]:null;

  // Caso A: Hay una aerolínea seleccionada -> sugerir sus aeronaves principales y sectores operativos
  if(activeAl){
    const cleanCode=activeAl.code.replace('_C','');
    for(const mCode of activeAl.models.slice(0,4)){
      if(state.fm===mCode)continue;
      const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:state.ft,fc:state.fc,fm:mCode})).length;
      if(cnt>0){
        sugs.push({
          label:`${cleanCode} · ${mCode}`,
          badge:`${cnt} PSN`,
          run:()=>{$('fm').value=mCode;$('fm').dispatchEvent(new Event('change'));}
        });
      }
    }
    if(!state.ft){
      const cCnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:'contacto',fc:state.fc,fm:state.fm})).length;
      const rCnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:'remotas',fc:state.fc,fm:state.fm})).length;
      if(cCnt>0)sugs.push({label:`${cleanCode} Contacto`,badge:`${cCnt}`,run:()=>{$('ft').value='contacto';$('ft').dispatchEvent(new Event('change'));}});
      if(rCnt>0)sugs.push({label:`${cleanCode} Remotas`,badge:`${rCnt}`,run:()=>{$('ft').value='remotas';$('ft').dispatchEvent(new Event('change'));}});
    }
  }

  // Caso B: Hay una aeronave o categoría seleccionada -> sugerir principales aerolíneas que la operan en BOG
  if((state.fm||state.fc)&&!activeAl){
    const matchingAirlines=BOG_AIRLINES.filter(al=>{
      if(state.fm&&!al.models.includes(state.fm))return false;
      if(state.fc&&!al.models.some(m=>modelGroups[m]&&catOf(m)===state.fc))return false;
      return IDS.some(id=>matchFilters(id,{fa:al.code,fz:state.fz,ft:state.ft,fc:state.fc,fm:state.fm}));
    }).slice(0,5);
    for(const al of matchingAirlines){
      const cleanCode=al.code.replace('_C','');
      const cnt=IDS.filter(id=>matchFilters(id,{fa:al.code,fz:state.fz,ft:state.ft,fc:state.fc,fm:state.fm})).length;
      sugs.push({
        label:`${cleanCode} · ${al.name.split('(')[0].trim()}`,
        badge:`${cnt} PSN`,
        run:()=>{$('fa').value=al.code;$('fa').dispatchEvent(new Event('change'));}
      });
    }
  }

  // Caso C: Hay un sector seleccionado -> sugerir aerolíneas habituales y posiciones clave del sector
  if(state.fz!=='todas'&&!activeAl){
    const zoneAirlines=BOG_AIRLINES.filter(al=>al.zones.includes(state.fz)).slice(0,4);
    for(const al of zoneAirlines){
      const cleanCode=al.code.replace('_C','');
      const cnt=IDS.filter(id=>matchFilters(id,{fa:al.code,fz:state.fz,ft:state.ft,fc:state.fc,fm:state.fm})).length;
      if(cnt>0){
        sugs.push({
          label:`${cleanCode} en ${FZONES[state.fz].t.split('(')[0].trim()}`,
          badge:`${cnt} PSN`,
          run:()=>{$('fa').value=al.code;$('fa').dispatchEvent(new Event('change'));}
        });
      }
    }
  }

  // Caso D: Sin filtros activos -> sugerencias rápidas de operación más frecuente en El Dorado
  if(!filterOn()){
    [
      {label:'Avianca (AV)',badge:'Nal/Intl',run:()=>{$('fa').value='AV';$('fa').dispatchEvent(new Event('change'));}},
      {label:'LATAM (LA)',badge:'Sur/Intl',run:()=>{$('fa').value='LA';$('fa').dispatchEvent(new Event('change'));}},
      {label:'JetSMART (JA)',badge:'A320/321',run:()=>{$('fa').value='JA';$('fa').dispatchEvent(new Event('change'));}},
      {label:'Avianca Cargo (QT)',badge:'Carga',run:()=>{$('fa').value='QT';$('fa').dispatchEvent(new Event('change'));}},
      {label:'Cabina Ancha (Cat. E)',badge:'Widebody',run:()=>{$('fc').value='E';$('fc').dispatchEvent(new Event('change'));}},
      {label:'Súper Pesados (Cat. F)',badge:'B748/A380',run:()=>{$('fc').value='F';$('fc').dispatchEvent(new Event('change'));}},
      {label:'Puente Aéreo T2',badge:'F1–F10',run:()=>{$('fz').value='puente';$('fz').dispatchEvent(new Event('change'));}}
    ].forEach(x=>sugs.push(x));
  }else{
    // Añadir PSN destacadas que cumplen los filtros activos para acceso directo en 1 toque
    const matchedPsns=IDS.filter(inFilter).slice(0,5);
    for(const pid of matchedPsns){
      sugs.push({
        label:`PSN ${pid}`,
        badge:getSalaInfo(pid).shortTag,
        run:()=>{
          const allAff=computeAllAffected();
          if(!state.selected.includes(pid)&&allAff.has(pid))showRestrictionPopup(pid,allAff.get(pid));
          else{addSelected(pid);setTimeout(focusSel,30);}
          flash(pid);
        }
      });
    }
  }
  return sugs;
}

function renderSuggestedStrip(){
  if(!sugStrip)return;
  const sugs=buildSuggestedSearches();
  if(!sugs.length){sugStrip.style.display='none';return;}
  sugStrip.style.display='flex';
  const title=filterOn()?'Sugeridas por filtro:':'Búsquedas sugeridas:';
  sugStrip.innerHTML=`<span class="sug-lbl">✨ ${title}</span>`+
    sugs.map((s,i)=>`<button type="button" class="sug-chip" data-sidx="${i}">${s.label} <b>${s.badge}</b></button>`).join('');
  sugStrip.querySelectorAll('.sug-chip').forEach(btn=>{
    btn.onclick=()=>{
      const item=sugs[+btn.dataset.sidx];
      if(item)item.run();
    };
  });
}

function renderSearchDropdown(rawQuery){
  const q=normStr(rawQuery).trim();
  const catalog=getSearchCatalog();
  let matches=[];
  let headerTxt='';

  if(!q){
    // Mostrar sugerencias según filtros seleccionados + accesos directos de filtros
    const sugs=buildSuggestedSearches();
    const filterShortcuts=catalog.filter(it=>it.kind==='airline'||it.kind==='zone'||it.kind==='cat').slice(0,8);
    currentSearchResults=[
      ...sugs.map(s=>({
        kind:'sug',ico:'✨',icoCls:'al',
        title:s.label,sub:'Búsqueda sugerida según filtros activos',tag:s.badge,
        action:s.run
      })),
      ...filterShortcuts
    ];
    headerTxt=filterOn()?'Sugerencias según tus filtros y opciones':'Búsquedas sugeridas y opciones de filtro';
  }else{
    const qCleanPsn=q.replace(/^(PSN|SALA)\s*/,'');
    matches=catalog.filter(it=>it.keywords.includes(q)||(it.kind==='psn'&&it.title.includes(`PSN ${qCleanPsn}`)));
    matches.sort((a,b)=>{
      const aExact=(a.kind==='psn'&&normStr(a.title).startsWith(`PSN ${qCleanPsn} `))||normStr(a.ico)===q?0:1;
      const bExact=(b.kind==='psn'&&normStr(b.title).startsWith(`PSN ${qCleanPsn} `))||normStr(b.ico)===q?0:1;
      if(aExact!==bExact)return aExact-bExact;
      if(a.priority!==b.priority)return a.priority-b.priority;
      return a.title.localeCompare(b.title);
    });
    currentSearchResults=matches.slice(0,35);
    headerTxt=currentSearchResults.length
      ?`Resultados (${matches.length}) · PSN, aerolíneas, sectores y aeronaves`
      :`Sin resultados para “${rawQuery}”`;
  }

  searchHiIdx=currentSearchResults.length?0:-1;
  if(!currentSearchResults.length){
    searchDropdown.innerHTML=`<div class="sd-sec-lbl">${headerTxt}</div>`;
  }else{
    searchDropdown.innerHTML=`<div class="sd-sec-lbl">${headerTxt}</div>`+
      currentSearchResults.map((it,idx)=>`
        <button type="button" class="sd-item${idx===0?' hi':''}" data-ridx="${idx}">
          <div class="sd-left">
            <span class="sd-ico ${it.icoCls}">${it.ico}</span>
            <div class="sd-txt">
              <strong>${it.title}</strong>
              <small>${it.sub}</small>
            </div>
          </div>
          <span class="sd-tag">${it.tag}</span>
        </button>`).join('');
  }
  searchDropdown.classList.add('open');

  searchDropdown.querySelectorAll('.sd-item').forEach(btn=>{
    btn.onmousedown=e=>e.preventDefault();
    btn.onclick=()=>{
      const item=currentSearchResults[+btn.dataset.ridx];
      if(item){
        searchDropdown.classList.remove('open');
        goInput.blur();
        item.action();
      }
    };
  });
}

goInput.addEventListener('focus',()=>renderSearchDropdown(goInput.value));
goInput.addEventListener('input',()=>{
  clearBtn.classList.toggle('show',goInput.value.length>0);
  renderSearchDropdown(goInput.value);
});
goInput.addEventListener('keydown',e=>{
  if(!searchDropdown.classList.contains('open'))return;
  const items=searchDropdown.querySelectorAll('.sd-item');
  if(e.key==='ArrowDown'&&items.length){
    e.preventDefault();
    searchHiIdx=(searchHiIdx+1)%items.length;
    items.forEach((el,i)=>el.classList.toggle('hi',i===searchHiIdx));
    items[searchHiIdx].scrollIntoView({block:'nearest'});
  }else if(e.key==='ArrowUp'&&items.length){
    e.preventDefault();
    searchHiIdx=(searchHiIdx-1+items.length)%items.length;
    items.forEach((el,i)=>el.classList.toggle('hi',i===searchHiIdx));
    items[searchHiIdx].scrollIntoView({block:'nearest'});
  }else if(e.key==='Enter'){
    e.preventDefault();
    if(searchHiIdx>=0&&currentSearchResults[searchHiIdx]){
      const chosen=currentSearchResults[searchHiIdx];
      searchDropdown.classList.remove('open');
      goInput.blur();
      chosen.action();
    }
  }else if(e.key==='Escape'){
    searchDropdown.classList.remove('open');
    goInput.blur();
  }
});
document.addEventListener('pointerdown',e=>{
  if(!$('searchWrap').contains(e.target)){
    searchDropdown.classList.remove('open');
  }
});
clearBtn.onclick=()=>{
  goInput.value='';
  clearBtn.classList.remove('show');
  renderSearchDropdown('');
  goInput.focus();
};

const toggleF=$('toggleFilters'),fDrawer=$('filterDrawer');
toggleF.onclick=()=>{
  occDrawer.classList.remove('open');toggleOcc.classList.remove('active');
  fDrawer.classList.toggle('open');
  toggleF.classList.toggle('active',fDrawer.classList.contains('open'));
};

const numId=id=>/^\d+$/.test(id)?+id:null,inR=(id,a,b)=>{const n=numId(id);return n!==null&&n>=a&&n<=b;};
const FZONES={
  todas:{t:'Todos los sectores',f:()=>true},
  inter:{t:'Muelle Intl A/B + Remotas',f:id=>inR(id,26,61)||isRemotePos(id)},
  sur:{t:'Muelle Sur D (71–89)',f:id=>inR(id,71,89)&&isContactPos(id)},
  norte:{t:'Muelle Norte / C (11–24)',f:id=>inR(id,11,24)},
  puente:{t:'Puente Aéreo T2 (F1–F10, 62–68)',f:id=>/^F\d+$/.test(id)||inR(id,62,68)},
  carga:{t:'Carga (E1–E28)',f:id=>/^E/.test(id)},
  manto:{t:'Mantenimiento (G2–G9)',f:id=>P[id].gate==='Manto'},
  recinto:{t:'Recinto de Prueba de Motores (GRE)',f:id=>P[id].gate==='Recinto'}
};
const BOG_AIRLINES=[
  // Pasajeros ordenadas por volumen de operación en El Dorado (BOG)
  {code:'AV',name:'Avianca (Nal / Intl)',type:'pax',models:['320','32N','319','321','32Q','788','789','332'],zones:['sur','inter','norte']},
  {code:'LA',name:'LATAM Airlines (Colombia / Intl)',type:'pax',models:['320','32N','319','321','763','788','789'],zones:['norte','inter','sur']},
  {code:'JA',name:'JetSMART (Colombia / Chile / Perú)',type:'pax',models:['320','32N','321','32Q'],zones:['sur','inter']},
  {code:'9R',name:'SATENA',type:'pax',models:['AT4','AT7','E90','E70'],zones:['puente','sur']},
  {code:'P5',name:'Wingo',type:'pax',models:['73H','73G'],zones:['sur','inter']},
  {code:'VE',name:'Clic Air (EasyFly)',type:'pax',models:['AT4','AT7'],zones:['puente','sur']},
  {code:'CM',name:'Copa Airlines',type:'pax',models:['73H','7M8','7M9','73G'],zones:['inter']},
  {code:'UA',name:'United Airlines',type:'pax',models:['7M8','7M9','73H','763','788'],zones:['inter']},
  {code:'IB',name:'Iberia',type:'pax',models:['359','332','333'],zones:['inter']},
  {code:'AA',name:'American Airlines',type:'pax',models:['73H','7M8','772','788'],zones:['inter']},
  {code:'AM',name:'Aeroméxico',type:'pax',models:['73H','7M8','7M9','788','789'],zones:['inter']},
  {code:'VB',name:'Viva Aerobus',type:'pax',models:['320','32N','321','32Q'],zones:['inter']},
  {code:'AC',name:'Air Canada',type:'pax',models:['788','789','333','7M8'],zones:['inter']},
  {code:'DM',name:'Arajet',type:'pax',models:['7M8'],zones:['inter']},
  {code:'DL',name:'Delta Air Lines',type:'pax',models:['763','752'],zones:['inter']},
  {code:'EK',name:'Emirates',type:'pax',models:['77W'],zones:['inter']},
  {code:'AR',name:'Aerolíneas Argentinas',type:'pax',models:['73H','7M8','332'],zones:['inter']},
  {code:'G3',name:'GOL Linhas Aéreas',type:'pax',models:['73H','7M8'],zones:['inter']},
  {code:'UX',name:'Air Europa',type:'pax',models:['788','789'],zones:['inter']},
  {code:'AF',name:'Air France',type:'pax',models:['359','772','77W'],zones:['inter']},
  {code:'LH',name:'Lufthansa',type:'pax',models:['343','346','359','74H'],zones:['inter']},
  {code:'KL',name:'KLM Royal Dutch Airlines',type:'pax',models:['789','781','772'],zones:['inter']},
  {code:'Y4',name:'Volaris (México / Costa Rica)',type:'pax',models:['320','32N','321','32Q'],zones:['inter']},
  {code:'TK',name:'Turkish Airlines',type:'pax',models:['77W','359','333'],zones:['inter']},
  {code:'9V',name:'Avior Airlines',type:'pax',models:['734','732'],zones:['inter']},
  {code:'PU',name:'Plus Ultra Líneas Aéreas',type:'pax',models:['332','333'],zones:['inter']},
  {code:'WK',name:'Edelweiss Air',type:'pax',models:['343','359'],zones:['inter']},
  {code:'QR',name:'Qatar Airways',type:'pax',models:['77W','359'],zones:['inter']},
  {code:'F9',name:'Frontier Airlines',type:'pax',models:['32N','32Q'],zones:['inter']},
  // Carga ordenadas por operación en Terminal de Carga BOG
  {code:'QT',name:'Avianca Cargo / Tampa',type:'cargo',models:['332','333','763','77F'],zones:['carga']},
  {code:'UC',name:'LATAM Cargo (Colombia / Chile)',type:'cargo',models:['763','77F'],zones:['carga']},
  {code:'KRE',name:'AerCaribe Cargo',type:'cargo',models:['73F','734','733','ANF'],zones:['carga']},
  {code:'6N',name:'Aerosucre',type:'cargo',models:['73F','72F','732'],zones:['carga']},
  {code:'5X',name:'UPS Airlines',type:'cargo',models:['763','75F','M1F','744','74H'],zones:['carga']},
  {code:'FX',name:'FedEx Express',type:'cargo',models:['763','75F','77F','M1F'],zones:['carga']},
  {code:'D0',name:'DHL Aviation / Aero Expreso',type:'cargo',models:['763','75F','73F','77F'],zones:['carga']},
  {code:'5Y',name:'Atlas Air',type:'cargo',models:['744','74H','763','77F'],zones:['carga']},
  {code:'CV',name:'Cargolux',type:'cargo',models:['744','74H'],zones:['carga']},
  {code:'M6',name:'Amerijet International',type:'cargo',models:['763','75F'],zones:['carga']},
  {code:'K4',name:'Kalitta Air',type:'cargo',models:['744','77F'],zones:['carga']},
  {code:'QR_C',name:'Qatar Airways Cargo',type:'cargo',models:['77F'],zones:['carga']},
  {code:'ET',name:'Ethiopian Cargo',type:'cargo',models:['77F','763'],zones:['carga']},
  {code:'EK_C',name:'Emirates SkyCargo',type:'cargo',models:['77F'],zones:['carga']},
  {code:'MP',name:'KLM Cargo / Martinair',type:'cargo',models:['744'],zones:['carga']},
  {code:'TK_C',name:'Turkish Cargo',type:'cargo',models:['77F','332'],zones:['carga']}
];
const AIRLINE_MAP=Object.fromEntries(BOG_AIRLINES.map(a=>[a.code,a]));

const COMMON_BOG_MODELS=[
  {code:'320',name:'A320ceo (AV / LA / JA)'},
  {code:'32N',name:'A320neo (AV / LA / JA)'},
  {code:'319',name:'A319 (AV / LA)'},
  {code:'321',name:'A321ceo (AV / LA)'},
  {code:'32Q',name:'A321neo (AV / LA / JA)'},
  {code:'73H',name:'B737-800 (CM / P5 / AA / AM)'},
  {code:'7M8',name:'B737 MAX 8 (CM / AM / UA / DM)'},
  {code:'7M9',name:'B737 MAX 9 (CM / UA / AM)'},
  {code:'73G',name:'B737-700 (CM / P5)'},
  {code:'AT7',name:'ATR 72 (Clic / Satena)'},
  {code:'AT4',name:'ATR 42 (Clic / Satena)'},
  {code:'E90',name:'Embraer E190 (Satena)'},
  {code:'E70',name:'Embraer E170 (Satena)'},
  {code:'788',name:'B787-8 Dreamliner (AV / UX / AM)'},
  {code:'789',name:'B787-9 Dreamliner (AV / UX / KL)'},
  {code:'332',name:'A330-200 (AV / IB / QT)'},
  {code:'333',name:'A330-300 (IB / TK / AC)'},
  {code:'359',name:'A350-900 (IB / AF / LH)'},
  {code:'763',name:'B767-300F / Pax (LA / UPS / FX)'},
  {code:'77W',name:'B777-300ER (AF / EK / TK)'},
  {code:'77F',name:'B777F Carguero (QT / UC / FX)'},
  {code:'744',name:'B747-400F Carguero (CV / 5Y / K4)'},
  {code:'74H',name:'B747-8 / 8F (LH / CV / 5X)'}
];
const ALL_UNIQUE_MODELS=[];
const seenModels=new Set();
for(const item of COMMON_BOG_MODELS){
  if(modelGroups[item.code]&&!seenModels.has(item.code)){
    seenModels.add(item.code);
    ALL_UNIQUE_MODELS.push({code:item.code,label:`${item.code} · ${item.name} [Cat. ${catOf(item.code)}]`,common:true});
  }
}
for(const g of Object.keys(DATA.models)){
  for(const m of DATA.models[g]){
    if(!seenModels.has(m)){
      seenModels.add(m);
      ALL_UNIQUE_MODELS.push({code:m,label:`${m} [Cat. ${catOf(m)} · ${g}]`,common:false});
    }
  }
}

const typeOK=(id,t)=>{
  if(!t)return true;
  if(t==='remotas')return isRemotePos(id);
  if(t==='contacto')return isContactPos(id);
  return true;
};
const filterOn=()=>!!state.fa||state.fz!=='todas'||!!state.ft||!!state.fc||!!state.fm;
const catOK=(id,c)=>{const p=P[id];return c>=p.min&&c<=p.max&&p.groups.some(g=>g[0]===c);};
const modelOK=(id,m)=>{
  if(!m)return true;
  const p=P[id],mg=modelGroups[m];
  if(!mg)return false;
  return mg.some(g=>p.groups.includes(g))&&!physBanned(id,m);
};
const airlineOK=(id,fa,fzContext=state.fz)=>{
  if(!fa)return true;
  const al=AIRLINE_MAP[fa];
  if(!al)return true;
  // Verificar si la posición pertenece a alguno de los sectores operativos habituales de la aerolínea
  // (si el usuario forzó un sector distinto explícitamente, se evalúa el cruce)
  const inAirlineZone=al.zones.some(zk=>{
    const prevFz=state.fz;
    state.fz=zk;
    const ok=FZONES[zk].f(id);
    state.fz=prevFz;
    return ok;
  });
  if(!inAirlineZone)return false;
  // Verificar que al menos una aeronave de la flota de esa aerolínea pueda parquear en la PSN
  return al.models.some(m=>modelOK(id,m));
};
const matchFilters=(id,{fa=state.fa,fz=state.fz,ft=state.ft,fc=state.fc,fm=state.fm}={})=>{
  const origFz=state.fz;
  state.fz=fz;
  const ok=airlineOK(id,fa,fz)&&FZONES[fz].f(id)&&typeOK(id,ft)&&(!fc||catOK(id,fc))&&(!fm||modelOK(id,fm));
  state.fz=origFz;
  return ok;
};
const inFilter=id=>matchFilters(id);

function syncFilterOptions(){
  const activeAl=state.fa?AIRLINE_MAP[state.fa]:null;

  // 0. Actualizar opciones de Aerolínea (fa) ordenadas por operación en BOG según fz, ft, fc, fm
  const faSel=$('fa');
  faSel.replaceChildren();
  const oAllAl=document.createElement('option');
  oAllAl.value='';
  oAllAl.textContent='Todas las aerolíneas de El Dorado';
  faSel.append(oAllAl);

  const grpPax=document.createElement('optgroup');
  grpPax.label='✈ Pasajeros (Mayor a menor operación en BOG)';
  const grpCargo=document.createElement('optgroup');
  grpCargo.label='📦 Carga (Mayor a menor operación en BOG)';

  BOG_AIRLINES.forEach((al,idx)=>{
    // Si hay modelo seleccionado y la aerolínea no opera ese modelo, deshabilitar o filtrar
    const modelCompatible=!state.fm||al.models.includes(state.fm);
    const catCompatible=!state.fc||al.models.some(m=>modelGroups[m]&&catOf(m)===state.fc);
    const cnt=IDS.filter(id=>matchFilters(id,{fa:al.code,fz:state.fz,ft:state.ft,fc:state.fc,fm:state.fm})).length;
    const o=document.createElement('option');
    o.value=al.code;
    const cleanCode=al.code.replace('_C','');
    o.textContent=`${idx+1}. ${cleanCode} · ${al.name} (${cnt} PSN)`;
    if((cnt===0||!modelCompatible||!catCompatible)&&state.fa!==al.code)o.disabled=true;
    (al.type==='pax'?grpPax:grpCargo).append(o);
  });
  faSel.append(grpPax);
  faSel.append(grpCargo);
  faSel.value=state.fa;

  // 1. Actualizar opciones de Sector (fz) según fa, ft, fc, fm
  const fzSel=$('fz');
  fzSel.replaceChildren();
  for(const k in FZONES){
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:k,ft:state.ft,fc:state.fc,fm:state.fm})).length;
    const o=document.createElement('option');
    o.value=k;
    o.textContent=`${FZONES[k].t} (${cnt})`;
    if(k!=='todas'&&cnt===0)o.disabled=true;
    fzSel.append(o);
  }
  fzSel.value=state.fz;

  // 2. Actualizar opciones de Tipo de posición (ft) según fa, fz, fc, fm
  const ftSel=$('ft');
  const ftDefs=[
    {v:'',t:'Todas'},
    {v:'contacto',t:'Solo Contacto (Puente)'},
    {v:'remotas',t:'Solo Remotas (Bus)'}
  ];
  ftSel.replaceChildren();
  for(const d of ftDefs){
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:d.v,fc:state.fc,fm:state.fm})).length;
    const o=document.createElement('option');
    o.value=d.v;
    o.textContent=`${d.t} (${cnt})`;
    if(d.v&&cnt===0)o.disabled=true;
    ftSel.append(o);
  }
  ftSel.value=state.ft;

  // 3. Actualizar opciones de Tamaño avión (fc) según fa, fz, ft, fm
  const fcSel=$('fc');
  const fcDefs=[
    {v:'',t:'Todos'},
    {v:'B',t:'Pequeño (Cat. B)'},
    {v:'C',t:'Mediano (Cat. C)'},
    {v:'D',t:'Med-Grande (Cat. D)'},
    {v:'E',t:'Grande (Cat. E)'},
    {v:'F',t:'Súper (Cat. F)'}
  ];
  fcSel.replaceChildren();
  for(const d of fcDefs){
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:state.ft,fc:d.v,fm:state.fm})).length;
    const o=document.createElement('option');
    o.value=d.v;
    o.textContent=`${d.t} (${cnt})`;
    if(d.v&&cnt===0)o.disabled=true;
    if(state.fm&&d.v&&catOf(state.fm)!==d.v)o.disabled=true;
    if(activeAl&&d.v&&!activeAl.models.some(m=>modelGroups[m]&&catOf(m)===d.v))o.disabled=true;
    fcSel.append(o);
  }
  fcSel.value=state.fc;

  // 4. Actualizar opciones de Aeronave (fm) ordenadas por operación común en BOG y filtradas por fa, fz, ft, fc
  const fmSel=$('fm');
  fmSel.replaceChildren();
  const oAll=document.createElement('option');
  oAll.value='';
  oAll.textContent=activeAl?`Toda la flota de ${activeAl.code.replace('_C','')}`:'Todas las aeronaves';
  fmSel.append(oAll);

  const grpCommon=document.createElement('optgroup');
  grpCommon.label=activeAl?`Flota de ${activeAl.name}`:'★ Más comunes en El Dorado (BOG)';
  const grpOther=document.createElement('optgroup');
  grpOther.label='Otras aeronaves del catálogo';

  for(const m of ALL_UNIQUE_MODELS){
    if(activeAl&&!activeAl.models.includes(m.code)&&state.fm!==m.code)continue;
    if(state.fc&&catOf(m.code)!==state.fc&&state.fm!==m.code)continue;
    const cnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:state.ft,fc:state.fc,fm:m.code})).length;
    if(cnt===0&&state.fm!==m.code)continue;
    const o=document.createElement('option');
    o.value=m.code;
    o.textContent=`${m.label} · ${cnt} PSN`;
    if(cnt===0)o.disabled=true;
    ((activeAl||m.common)?grpCommon:grpOther).append(o);
  }
  if(grpCommon.children.length)fmSel.append(grpCommon);
  if(grpOther.children.length)fmSel.append(grpOther);
  fmSel.value=state.fm;
}

function applyFilter(zoom=true){
  if(state.fm&&state.fc&&catOf(state.fm)!==state.fc){
    state.fc=catOf(state.fm);
  }
  syncFilterOptions();
  const matched=IDS.filter(inFilter);
  const n=matched.length;
  toggleF.classList.toggle('has-filter',filterOn());
  $('fcount').textContent=filterOn()?`${n} posiciones encontradas`:'Mostrando todas las posiciones';
  renderSuggestedStrip();
  render();
  if(!zoom)return;
  if(filterOn()&&matched.length){
    goTo(camBox(boxOf(matched),50));
  }else if(!filterOn()){
    fitAll();
  }
}
$('fa').onchange=e=>{
  state.fa=e.target.value;
  const al=state.fa?AIRLINE_MAP[state.fa]:null;
  if(al){
    // Si el modelo actual no pertenece a la aerolínea seleccionada, limpiarlo
    if(state.fm&&!al.models.includes(state.fm))state.fm='';
    // Si la categoría actual no existe en la flota de la aerolínea, limpiarla
    if(state.fc&&!al.models.some(m=>modelGroups[m]&&catOf(m)===state.fc))state.fc='';
    // Si el sector actual deja 0 resultados para esa aerolínea, volver a 'todas'
    if(state.fz!=='todas'){
      const testCnt=IDS.filter(id=>matchFilters(id,{fa:state.fa,fz:state.fz,ft:state.ft,fc:state.fc,fm:state.fm})).length;
      if(testCnt===0)state.fz='todas';
    }
  }
  applyFilter(true);
};
$('fz').onchange=e=>{state.fz=e.target.value;applyFilter(true);};
$('ft').onchange=e=>{state.ft=e.target.value;applyFilter(true);};
$('fc').onchange=e=>{
  state.fc=e.target.value;
  if(state.fm&&state.fc&&catOf(state.fm)!==state.fc)state.fm='';
  applyFilter(true);
};
$('fm').onchange=e=>{
  state.fm=e.target.value;
  if(state.fm){
    state.fc=catOf(state.fm);
    const al=state.fa?AIRLINE_MAP[state.fa]:null;
    if(al&&!al.models.includes(state.fm))state.fa='';
  }
  applyFilter(true);
};
$('resetFilters').onclick=()=>{
  state.fa='';state.fz='todas';state.ft='';state.fc='';state.fm='';
  applyFilter(true);
};

$('mq').addEventListener('input',e=>{state.q=e.target.value;renderAir();});
$('openHelp').onclick=()=>$('helpModal').classList.add('open');
$('closeHelp').onclick=()=>$('helpModal').classList.remove('open');
$('helpModal').onclick=e=>{if(e.target===$('helpModal'))$('helpModal').classList.remove('open');};

buildMap();syncFilterOptions();renderSuggestedStrip();setTab('res',false);render();

