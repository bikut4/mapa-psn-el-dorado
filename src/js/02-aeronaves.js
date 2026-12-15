/* v58: silueta y envergadura por tipo de aeronave */
const ICONOS=[
  [/^(74[0-9A-Z]|388|34[2-6]|IL[678]|C17)/,'pl-quad'],
  [/^(76[0-9XY]|77[0-9FWX]|78[0-9]|79|33[0-9X]|35[0-9]|M1F|30[0-9])/,'pl-wide'],
  [/^(AT[0-9R]|DH[0-9T]|SWM|SF3|F50|J3[12]|J41|BE[0-9HT]|C90|CN[0-9C]|Y12|L4T|PA[0-9]|DC3|AN[FT]|A26|A32|A4[FN]|A58|T20|B[24]0|C1[37]|C2[67]|D[12]Y?|D20|D38|K3[25]|MI8|ACT|ABY|I93|GR[2S])/,'pl-turbo'],
  [/^(H25|LJ[0-9]|L[356][0-9]|CJ[0-9]|CC[JX]|GJ5|WWP|DF7|CNJ|E55|BET)/,'pl-biz'],
  [/^(100|CR[0-9]|E[0-9][0-9]|EM[0-9P]|ER[0-9]|FRJ|M8[23]|72[0-9FW]|D8T|70M)/,'pl-regional']
];
const ICO_CAT={B:'pl-turbo',C:'pl-narrow',D:'pl-wide',E:'pl-wide',F:'pl-quad'};
/* v59: planta de cada tipo con su envergadura y su longitud reales (metros) */
const ACFT={
 '318':{b:34.1,l:31.4,sw:25,epos:[0.33]},'319':{b:35.8,l:33.8,sw:25,epos:[0.33]},
 '320':{b:35.8,l:37.6,sw:25,epos:[0.33]},'32N':{b:35.8,l:37.6,sw:25,epos:[0.33]},
 '321':{b:35.8,l:44.5,sw:25,epos:[0.33]},'32Q':{b:35.8,l:44.5,sw:25,epos:[0.33]},
 '31N':{b:35.8,l:33.8,sw:25,epos:[0.33]},'CS2':{b:35.1,l:38.7,sw:25,epos:[0.33]},
 '732':{b:28.4,l:30.5,sw:25,epos:[0.31]},'733':{b:28.9,l:33.4,sw:25,epos:[0.31]},
 '73F':{b:28.9,l:33.4,sw:25,epos:[0.31]},'73G':{b:34.3,l:33.6,sw:25,epos:[0.31]},
 '73H':{b:34.3,l:39.5,sw:25,epos:[0.31]},'73W':{b:34.3,l:42.1,sw:25,epos:[0.31]},
 '7M8':{b:35.9,l:39.5,sw:25,epos:[0.31]},'7M9':{b:35.9,l:42.2,sw:25,epos:[0.31]},
 '752':{b:38.0,l:47.3,sw:25,epos:[0.31]},'75F':{b:38.0,l:47.3,sw:25,epos:[0.31]},
 '762':{b:47.6,l:48.5,sw:31,epos:[0.33]},'763':{b:47.6,l:54.9,sw:31,epos:[0.33]},
 '764':{b:51.9,l:61.4,sw:31,epos:[0.33]},
 '772':{b:60.9,l:63.7,sw:31,epos:[0.33]},'77F':{b:64.8,l:63.7,sw:31,epos:[0.33]},
 '77W':{b:64.8,l:73.9,sw:31,epos:[0.33]},'77X':{b:64.8,l:73.9,sw:31,epos:[0.33]},
 '788':{b:60.1,l:56.7,sw:32,epos:[0.35]},'789':{b:60.1,l:62.8,sw:32,epos:[0.35]},
 '781':{b:60.1,l:68.3,sw:32,epos:[0.35]},
 '332':{b:60.3,l:58.8,sw:30,epos:[0.33]},'333':{b:60.3,l:63.7,sw:30,epos:[0.33]},
 '33X':{b:64.0,l:58.8,sw:30,epos:[0.33]},'351':{b:64.8,l:66.8,sw:31,epos:[0.34]},
 '359':{b:64.8,l:66.8,sw:31,epos:[0.34]},
 '342':{b:60.3,l:59.4,sw:30,epos:[0.30,0.52]},'343':{b:60.3,l:63.7,sw:30,epos:[0.30,0.52]},
 '345':{b:63.5,l:67.9,sw:30,epos:[0.30,0.52]},'346':{b:63.5,l:75.3,sw:30,epos:[0.30,0.52]},
 '744':{b:64.4,l:70.7,sw:37,epos:[0.30,0.52]},'74H':{b:68.4,l:76.3,sw:37,epos:[0.30,0.52]},
 '74N':{b:68.4,l:76.3,sw:37,epos:[0.30,0.52]},'74U':{b:64.4,l:70.7,sw:37,epos:[0.30,0.52]},
 '74Y':{b:64.4,l:70.7,sw:37,epos:[0.30,0.52]},'388':{b:79.8,l:72.7,sw:33,epos:[0.28,0.50]},
 'M1F':{b:51.7,l:61.6,sw:35,epos:[0.33],rear3:1},
 '722':{b:32.9,l:46.7,sw:32,rear:1},'72F':{b:32.9,l:46.7,sw:32,rear:1},'72W':{b:32.9,l:46.7,sw:32,rear:1},
 'M82':{b:32.9,l:45.1,sw:25,rear:1},'M83':{b:32.9,l:45.1,sw:25,rear:1},
 'E70':{b:26.0,l:29.9,sw:23,epos:[0.33]},'E90':{b:28.7,l:36.2,sw:23,epos:[0.33]},
 'CR7':{b:23.2,l:32.3,sw:25,rear:1},'CR19':{b:21.2,l:26.8,sw:25,rear:1},
 '100':{b:28.1,l:35.5,sw:17,rear:1},'70M':{b:28.1,l:35.5,sw:17,rear:1},
 'ER3':{b:20.0,l:26.3,sw:22,rear:1},'ER4':{b:20.0,l:29.9,sw:22,rear:1},
 'EM2':{b:20.0,l:20.0,sw:4,prop:1,high:1,turbo:1,epos:[0.33]},
 'AT4':{b:24.6,l:22.7,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'AT5':{b:24.6,l:22.7,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'AT6':{b:27.1,l:27.2,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'AT7':{b:27.1,l:27.2,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'ATR':{b:27.1,l:27.2,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'DH2':{b:19.8,l:15.8,sw:3,prop:1,high:1,turbo:1,epos:[0.34]},
 'DH3':{b:25.9,l:19.7,sw:3,prop:1,high:1,turbo:1,epos:[0.34]},
 'DH4':{b:28.4,l:32.8,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'DH7':{b:28.4,l:32.8,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'DHT':{b:28.4,l:32.8,sw:3,prop:1,high:1,turbo:1,epos:[0.33]},
 'SWM':{b:14.1,l:14.1,sw:3,prop:1,turbo:1,epos:[0.35]},
 'BE1':{b:17.6,l:14.3,sw:3,prop:1,turbo:1,epos:[0.36]},
 'BE2':{b:17.6,l:14.3,sw:3,prop:1,turbo:1,epos:[0.36]},
 'C90':{b:15.3,l:10.8,sw:3,prop:1,turbo:1,epos:[0.38]},
 'CN1':{b:15.9,l:11.5,sw:2,prop:1,nose:1,high:1},
 'CN2':{b:15.9,l:11.5,sw:2,prop:1,nose:1,high:1},
 'DC3':{b:29.0,l:19.7,sw:4,prop:1,turbo:1,epos:[0.35]},
 'H25':{b:16.6,l:15.6,sw:20,rear:1},'LJ4':{b:13.3,l:14.8,sw:15,rear:1},
 'CJ2':{b:15.2,l:14.4,sw:12,rear:1},'CCX':{b:19.5,l:23.3,sw:30,rear:1},
 'GJ5':{b:28.5,l:29.4,sw:30,rear:1},'CCJ':{b:19.5,l:20.9,sw:28,rear:1}
};
const FAM_REP={'pl-narrow':'320','pl-wide':'788','pl-quad':'744','pl-turbo':'AT7','pl-regional':'E90','pl-biz':'H25','pl-light':'CN1'};
function avDe(modelo,cat){
  const ck=(modelo||'')+'|'+(cat||'');
  const hit=AV_CACHE.get(ck);if(hit)return hit;
  const r=avDe0(modelo,cat);AV_CACHE.set(ck,r);return r;
}
function avDe0(modelo,cat){
  if(modelo&&ACFT[modelo])return{k:modelo,d:ACFT[modelo]};
  const fam=iconDe(modelo,cat),k=FAM_REP[fam]||'320';
  if(modelo&&ENVERG[modelo]){
    const base=ACFT[k],esc=ENVERG[modelo]/base.b;
    const k2=k+'_'+modelo;
    if(!ACFT[k2])ACFT[k2]=Object.assign({},base,{b:ENVERG[modelo],l:base.l*esc});
    return{k:k2,d:ACFT[k2]};
  }
  if(!modelo&&cat&&ENV_CAT[cat]&&Math.abs(ENV_CAT[cat]-ACFT[k].b)>0.6){
    const base=ACFT[k],esc=ENV_CAT[cat]/base.b,k2=k+'_c'+cat;
    if(!ACFT[k2])ACFT[k2]=Object.assign({},base,{b:ENV_CAT[cat],l:base.l*esc});
    return{k:k2,d:ACFT[k2]};
  }
  return{k,d:ACFT[k]};
}
/* dibujo de la planta */
function avFus(d){
  const L=d.l,hw=d.w||L*0.052;
  return 'M0 '+(-L/2)+'Q'+hw+' '+(-L*0.455)+' '+hw+' '+(-L*0.30)+'L'+hw+' '+(L*0.16)+'Q'+(hw*0.92)+' '+(L*0.38)+' '+(hw*0.22)+' '+(L*0.49)+'L'+(-hw*0.22)+' '+(L*0.49)+'Q'+(-hw*0.92)+' '+(L*0.38)+' '+(-hw)+' '+(L*0.16)+'L'+(-hw)+' '+(-L*0.30)+'Q'+(-hw)+' '+(-L*0.455)+' 0 '+(-L/2)+'Z';
}
function avAla(d){
  const L=d.l,B=d.b,y0=d.high?-L*0.10:-L*0.03,s=(B/2)*Math.tan((d.sw||27)*Math.PI/180),c0=L*0.23,c1=L*0.075;
  return 'M0 '+y0+'L'+(B/2)+' '+(y0+s)+'L'+(B/2)+' '+(y0+s+c1)+'L0 '+(y0+c0)+'L'+(-B/2)+' '+(y0+s+c1)+'L'+(-B/2)+' '+(y0+s)+'Z';
}
function avEstab(d){
  const L=d.l,B=d.b,tb=B*0.36,ty=L*0.39,ts=(tb/2)*0.55,tc0=L*0.095,tc1=L*0.04;
  return 'M0 '+ty+'L'+(tb/2)+' '+(ty+ts)+'L'+(tb/2)+' '+(ty+ts+tc1)+'L0 '+(ty+tc0)+'L'+(-tb/2)+' '+(ty+ts+tc1)+'L'+(-tb/2)+' '+(ty+ts)+'Z';
}
function avDeriva(d){const L=d.l;return 'M0 '+(L*0.30)+'L'+(L*0.028)+' '+(L*0.47)+'L'+(-L*0.028)+' '+(L*0.47)+'Z';}
function avWinglets(d){
  const L=d.l,B=d.b,o=[];
  if(d.prop||d.nose)return o;
  const y0=d.high?-L*0.10:-L*0.03,s=(B/2)*Math.tan((d.sw||27)*Math.PI/180),c1=L*0.075,t=L*0.018;
  for(const sg of [1,-1]){
    const x=sg*B/2,y=y0+s;
    o.push('M'+x+' '+y+'L'+(x-sg*t*1.2)+' '+(y-L*0.035)+'L'+(x-sg*t*1.2)+' '+(y+c1*0.8)+'L'+x+' '+(y+c1)+'Z');
  }
  return o;
}
function avParts(d){
  const L=d.l,B=d.b,o=[];
  if(d.rear){const ex=(d.w||L*0.052)*2.2,ey=L*0.17,el=L*0.15,ew=L*0.05;o.push([ex,ey,ew,el],[-ex,ey,ew,el]);}
  else if(!d.nose){
    const sw=(d.sw||27)*Math.PI/180,y0=d.high?-L*0.10:-L*0.03;
    for(const k of (d.epos||[0.33])){
      const x=k*B/2,yle=y0+x*Math.tan(sw),el=d.turbo?L*0.20:L*0.15,ew=d.turbo?L*0.055:L*0.065;
      o.push([x,yle-el*0.45,ew,el],[-x,yle-el*0.45,ew,el]);
    }
  }
  if(d.rear3)o.push([0,L*0.30,L*0.06,L*0.14]);
  return o;
}
function avProps(d){
  const L=d.l,B=d.b,o=[];
  if(!d.prop)return o;
  if(d.nose){o.push([0,-L*0.44,B*0.17,L*0.04]);return o;}
  const sw=(d.sw||3)*Math.PI/180,y0=d.high?-L*0.10:-L*0.03;
  for(const k of (d.epos||[0.33])){const x=k*B/2,yle=y0+x*Math.tan(sw);o.push([x,yle-L*0.205,B*0.145,L*0.032],[-x,yle-L*0.205,B*0.145,L*0.032]);}
  return o;
}
const AV_HECHOS={};var AV_DEFS=null,AV_CACHE=new Map();
function avSymbol(k){
  if(AV_HECHOS[k])return 'av-'+k;
  const d=ACFT[k];if(!d)return 'pl-narrow';
  const NS='http://www.w3.org/2000/svg';
  const defs=AV_DEFS||(AV_DEFS=document.querySelector('#map defs'));if(!defs)return 'pl-narrow';
  const L=d.l,B=d.b,hw=d.w||L*0.052;
  const el=(t,a,par)=>{const e=document.createElementNS(NS,t);for(const q in a)e.setAttribute(q,a[q]);if(par)par.append(e);return e;};
  /* el recuadro se amplía hasta donde llega el dibujo (cola, winglets y trazo) */
  const pad=Math.max(.5,L*0.02);
  const hx=B/2+pad, hy=Math.max(L/2,0.43*L+0.099*B,L*0.47)+pad;
  d._hx=hx;d._hy=hy;
  const sym=el('symbol',{id:'av-'+k,viewBox:(-hx)+' '+(-hy)+' '+(2*hx)+' '+(2*hy)});
  const g=el('g',{stroke:'#0b1220','stroke-opacity':'.6','stroke-width':Math.max(.22,L*0.011),'stroke-linejoin':'round'},sym);
  el('path',{d:avAla(d)},g);
  for(const w of avWinglets(d))el('path',{d:w},g);
  el('path',{d:avEstab(d)},g);
  for(const [x,y,w,h] of avParts(d))el('rect',{x:x-w/2,y:y,width:w,height:h,rx:w/2},g);
  el('path',{d:avFus(d)},g);
  el('path',{d:avDeriva(d)},g);
  for(const [x,y,w,h] of avProps(d))el('rect',{x:x-w/2,y:y,width:w,height:h,rx:h/2},g);
  /* cabina y techo de la cabina, en claro */
  el('path',{d:'M0 '+(-L*0.47)+'Q'+(hw*0.8)+' '+(-L*0.44)+' '+(hw*0.62)+' '+(-L*0.37)+'L'+(-hw*0.62)+' '+(-L*0.37)+'Q'+(-hw*0.8)+' '+(-L*0.44)+' 0 '+(-L*0.47)+'Z',fill:'#ffffff',opacity:'.5',stroke:'none'},g);
  if(!d.nose)el('rect',{x:-hw*0.34,y:-L*0.33,width:hw*0.68,height:L*0.52,rx:hw*0.34,fill:'#ffffff',opacity:'.26',stroke:'none'},g);
  defs.append(sym);AV_HECHOS[k]=1;return 'av-'+k;
}
var PSZ={};   /* escala propia de cada posición, se enlaza con POS.sz al cargarse */
/* categoría más corriente de una posición: C, o su máximo si no llega a C */
/* v71: cada posición se dibuja con la mayor categoría que admite */
function catTipica(id){const p=P[id];return p&&p.max?p.max:'C';}
/* ¿esa categoría cabe en esa posición? */
function catCabeEn(id,cat){
  const p=P[id];
  if(!p||!cat||CATS.indexOf(cat)<0)return false;
  return CATS.indexOf(cat)>=CATS.indexOf(p.min)&&CATS.indexOf(cat)<=CATS.indexOf(p.max);
}
function iconDe(modelo,cat){
  if(modelo){
    if(/^(CN1|CN2|C90|BE[0-9]|PA[0-9]|Y12|DC3|SWM)/.test(modelo))return 'pl-light';
    for(const [re,ic] of ICONOS)if(re.test(modelo))return ic;
    return 'pl-narrow';
  }
  return ICO_CAT[cat]||'pl-narrow';
}
/* envergadura en metros */
const ENVERG={'318':34.1,'319':34.1,'31N':35.8,'320':35.8,'321':35.8,'32N':35.8,'32Q':35.8,'32A':35.8,'32B':35.8,'32C':35.8,'32D':35.8,
 '732':28.4,'733':28.9,'734':28.9,'735':28.9,'73C':28.9,'73F':28.9,'73G':34.3,'73H':34.3,'73W':34.3,'73Y':34.3,'7M8':35.9,'7M9':35.9,
 '752':38.0,'75F':38.0,'762':47.6,'763':47.6,'764':51.9,'76X':47.6,'76Y':47.6,'772':60.9,'77W':64.8,'77F':64.8,'77X':64.8,
 '781':60.1,'788':60.1,'789':60.1,'332':60.3,'333':60.3,'33X':60.3,'342':60.3,'343':60.3,'345':63.5,'346':63.5,'351':64.8,'359':64.8,'388':79.8,
 '744':64.4,'74H':68.4,'74N':68.4,'74U':64.4,'74Y':64.4,'M1F':51.7,'722':32.9,'72F':32.9,'72W':32.9,'M82':32.9,'M83':32.9,
 'AT4':24.6,'AT5':24.6,'AT6':27.0,'AT7':27.1,'ATR':27.1,'DH2':19.8,'DH3':25.9,'DH4':28.4,'DH6':19.8,'DH7':28.4,'DHT':28.4,
 'E70':26.0,'E90':28.7,'EM2':20.0,'ER3':20.0,'ER4':20.0,'CR7':23.2,'CR19':21.2,'100':28.1,'CS2':35.1,'70M':28.1,
 'CN1':15.9,'CN2':15.9,'BE1':17.6,'BE2':17.6,'C90':15.3,'H25':16.6,'LJ4':13.3,'DC3':29.0,'SWM':14.1,'C17':51.8,'IL7':50.5};
const ENV_CAT={B:24,C:35.8,D:47.6,E:60.5,F:79.8};
/* v63: envergadura estándar de cada categoría OACI, para que el tamaño del icono diga la categoría */
const ENV_STD={B:22,C:35,D:48,E:62,F:78};
var APTAM='cat';   /* 'cat' = tamaño estándar por categoría, 'real' = envergadura exacta */
function catDeAvion(id,modelo){
  /* v71: solo se dibuja la categoría elegida si la posición la admite */
  if(modelo){const c=catOf(modelo);if(c&&ENV_STD[c]&&catCabeEn(id,c))return c;}
  const sc=state.scenarioAssign&&state.scenarioAssign[id];
  if(sc&&ENV_STD[sc]&&catCabeEn(id,sc))return sc;
  if(state.selected.includes(id)&&state.cat&&ENV_STD[state.cat]&&catCabeEn(id,state.cat))return state.cat;
  return catTipica(id);
}
const ENV_FAC=1.14;   /* la silueta no llena todo el recuadro */
function envergDe(modelo,cat){
  if(modelo&&ENVERG[modelo])return ENVERG[modelo];
  if(modelo){const c=catOf(modelo);if(c&&ENV_CAT[c])return ENV_CAT[c];}
  return ENV_CAT[cat]||35.8;
}
const CAT_INFO={
  B:{name:'Cat. B (Pequeño)',span:'< 24 m'},
  C:{name:'Cat. C (Mediano)',span:'24–36 m'},
  D:{name:'Cat. D (Med-Grande)',span:'36–52 m'},
  E:{name:'Cat. E (Grande)',span:'52–65 m'},
  F:{name:'Cat. F (Súper)',span:'≥ 65 m'}
};
const GROUP_DESC={
  B:'Ejecutivos / Regionales (< 24 m)',
  C1:'Turbohélices / Regionales (ATR, DH8, E170)',
  C2:'Regionales medianos (E190, B737 clásico, F50)',
  C3:'Pasillo único estándar (A318, A319, A320ceo)',
  C4:'Fuselaje largo antiguo (MD-82/83, B727)',
  C5:'Nueva generación (A320neo, B737-700/800)',
  C6:'Pasillo único largo (A321ceo/neo, B737 MAX)',
  D1:'Cabina ancha mediana (B757, B767-200/300)',
  D2:'Cabina ancha mediana larga (B767-400, MD-11)',
  E1:'Cabina ancha ≤ 61 m (B787-8, A330-200)',
  E2:'Cabina ancha estándar (B787-9/10, A330-300, B772)',
  E3:'Cabina ancha larga (A359, B777-300ER, B744)',
  E4:'Cabina ancha extra larga (A35K, A340-600)',
  F1:'Súper pesados (Boeing 747-8)',
  F2:'Súper pesados máx. envergadura (Airbus A380)'
};

const isPuenteContactOverride=id=>state.fz==='puente'&&/^(65|66|67|68)$/.test(id);
const isRemotePos=id=>{
  if(/^F\d+$/.test(id))return false;
  if(isPuenteContactOverride(id))return false;
  if(/^E/.test(id))return true;
  return P[id].gate==='Remote';
};
const isContactPos=id=>{
  if(/^F\d+$/.test(id))return true;
  if(isPuenteContactOverride(id))return true;
  if(/^E/.test(id))return false;
  return !['Remote','Cargo','Manto','Recinto'].includes(P[id].gate);
};

const PSN_SALA=/*@psn_sala@*/;
const SALA_PSN={};
for(const p in PSN_SALA)for(const k in PSN_SALA[p]){const s=PSN_SALA[p][k];(SALA_PSN[s]=SALA_PSN[s]||[]).push(p);}
const salaDe=(id,tipo)=>{const s=PSN_SALA[id];return s?(tipo?s[tipo]:(s.nal||s.int)):null;};
function getSalaInfo(id){
  const p=P[id],n=/^\d+$/.test(id)?+id:null;
  if(p.gate==='Cargo')return{type:'rem',shortTag:'Carga · Remota',sala:'Terminal de Carga (TC1–TC3) · Remota',desc:'Posición remota de carga aérea. Sin puente de abordaje.'};
  if(p.gate==='Recinto')return{
    type:'car',
    shortTag:'Prueba Motores',
    sala:'Recinto de Prueba de Motores (GRE)',
    desc:'Recinto acústico exclusivo para prueba de motores.',
    isGre:true,
    greSchedule:[
      {label:'Operación general GRE',hours:'24 horas (00:00 – 23:59 LT) · Autorizado según Fase III / Plan Operativo El Dorado (SKBO)'},
      {label:'Pruebas a mínima potencia (ralentí / idle)',hours:'24 horas (00:00 – 23:59 LT) previa autorización de OPAIN / Torre'},
      {label:'Pruebas por encima de mínima potencia',hours:'24 horas dentro del recinto acústico GRE (sujeto a ventana autorizada por OPAIN)'},
      {label:'Nota operativa',hours:'Ingreso y salida remolcado; requiere coordinación previa con CCO / OPAIN.'}
    ]
  };
  if(p.gate==='Manto'){
    const onTaxiway=['G4','G5','G6','G7','G8','G9'].includes(id);
    if(onTaxiway){
      return{
        type:'swg',
        shortTag:'Sobre Rodaje · Sin Trabajos',
        sala:`Posición ${id} · Estacionamiento sobre Calle de Rodaje`,
        desc:'⚠️ POSICIÓN SOBRE CALLE DE RODAJE · PROHIBIDO REALIZAR TRABAJOS: G4 a G9 están ubicadas sobre calles de rodaje (solo estacionamiento/pernocta). Salida únicamente hacia la derecha pasando por G6 o hacia abajo pasando por G4.',
        noWorkNote:'G4 a G9 están ubicadas sobre calles de rodaje: NO se pueden realizar trabajos de mantenimiento (solo estacionamiento). Salida únicamente hacia la derecha pasando por G6 o hacia abajo pasando por G4.'
      };
    }
    return{
      type:'car',
      shortTag:'Mantenimiento',
      sala:`Posición ${id} · Plataforma de Mantenimiento (Trabajos habilitados)`,
      desc:'Zona MRO habilitada para trabajos de mantenimiento. Salida únicamente hacia la derecha pasando por G6 o hacia abajo pasando por G4.'
    };
  }
  if([17,19,20,22,24].includes(n)){
    const s=PSN_SALA[id]||{};
    return{type:'swg',shortTag:'Swing Gate',
      sala:s.nal?`Sala ${s.nal} si es nacional · Sala ${s.int} si es internacional`:`Sala ${id} (Muelle A Intl / Muelle C Nal)`,
      desc:'Puente de abordaje flexible (exclusas) para vuelos Nacionales o Internacionales.'};
  }
  if(p.gate!=='Remote'&&n>=27&&n<=56){
    const sl=salaDe(id,'int');
    const sec=sl?(sl[0]==='A'?'Sector A (A1–A14)':'Sector B (B1–B8)'):(n<=32?'Sector B (B1–B8)':'Sector A (A1–A14)');
    const comp=sl&&SALA_PSN[sl]&&SALA_PSN[sl].length>1?SALA_PSN[sl].filter(x=>x!==id):[];
    return{type:'con',shortTag:'Contacto Intl',
      sala:sl?`Sala ${sl} · Muelle Intl (${sec})`+(comp.length?` · compartida con la PSN ${comp.join(', ')}`:''):`Muelle Intl (${sec})`,
      desc:'Puente directo al Muelle Internacional (requiere Migración).'};
  }
  if(p.gate!=='Remote'&&n>=11&&n<=15){const sl=salaDe(id,'nal');
    return{type:'con',shortTag:'Contacto Nal',sala:(sl?`Sala ${sl} · `:'')+'Muelle Nal Norte (C)',desc:'Puente directo en Muelle Nacional Norte (Puertas C1–C9).'};}
  if(p.gate!=='Remote'&&n>=71&&n<=89){const sl=salaDe(id,'nal');
    const comp=sl&&SALA_PSN[sl]&&SALA_PSN[sl].length>1?SALA_PSN[sl].filter(x=>x!==id):[];
    return{type:'con',shortTag:'Contacto Nal',
      sala:(sl?`Sala ${sl} · `:'')+'Muelle Nal Sur (D)'+(comp.length?` · compartida con la PSN ${comp.join(', ')}`:''),
      desc:'Puente directo en Muelle Nacional Sur (Puertas D1–D15).'};}
  if(/^F\d+$/.test(id)||isPuenteContactOverride(id))return{
    type:'con',shortTag:'Contacto T2',
    sala:'Puertas 1 a 5 · Terminal 2 (Puente Aéreo)',
    desc:'Posición de contacto en Terminal 2 (Puente Aéreo).'
  };
  return{
    type:'rem',isRemote:true,shortTag:'Remota (Bus)',
    sala:'Sin puente · Sala asignada + Bus',
    desc:'Estacionamiento remoto. Traslado de pasajeros en bus desde/hacia la terminal.',
    intlSalas:'Muelle Internacional (Azul): Puertas Sector A (A1–A14) o Sector B (B1–B8) con acceso a buses.',
    nalSalas:'Muelle Nacional C (C1–C9), Muelle D (D1–D15) o Terminal 2 (Puertas 1–5).'
  };
}

function humanPhysical(ph){
  if(!ph||ph.toUpperCase()==='N/A')return null;
  return ph
    .replace(/Max\s*Lenght\s*:/gi,'Largo máx:')
    .replace(/Max\s*Length\s*:/gi,'Largo máx:')
    .replace(/Max\s*Span\s*:/gi,'Envergadura máx:')
    .replace(/Min\s*Span\s*:/gi,'Envergadura mín:')
    .replace(/no\s+B737/gi,'Prohibido Boeing 737')
    .replace(/^no\s+/i,'Prohibido: ');
}

const modelGroups={};
for(const g in DATA.models)for(const m of DATA.models[g]){(modelGroups[m]=modelGroups[m]||[]);if(!modelGroups[m].includes(g))modelGroups[m].push(g);}
const catOf=m=>{const g=m&&modelGroups[m];return g&&g[0]?g[0][0]:null;};  /* v76: un modelo desconocido devuelve null, no revienta */
const NS='http://www.w3.org/2000/svg';
function S(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.append(e);return e;}

