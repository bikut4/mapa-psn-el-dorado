/* LAYOUT */
let W=3660,H=1680;
const rng=(a,b,pre='')=>{const o=[];for(let i=a;i<=b;i++)o.push(pre+i);return o;};
function baseLayout(){
  const L={};
  const put=(id,x,y,rot)=>{if(P[id])L[id]={x:Math.round(x),y:Math.round(y),rot};};

  // 1. Muelle Norte (Salas 11-24)
  put('24', 210, 195, 180);
  put('22', 200, 325, 90);
  put('20', 200, 445, 90);
  [['19',210],['17',275],['15',340],['13',405],['12',465],['11',525]].forEach(([id,x])=>put(id,x,565,0));

  // 2. Espigón Norte · Salas A / B (26-61) en línea superior
  const northSeq=['26','27','28','29','30','31','32','33','34','35','36','37','38','39','40','41','42','43',null,'45',null,'47','48','49','50','51','52','53','54','55','56','57','58','59','60','61'];
  northSeq.forEach((id,i)=>{if(id)put(id, 415 + i*63, 195, 180);});

  // 3. Remotas Norte (62-68)
  [['62',2820,295,90],['63',2820,405,90],['64',2820,515,90]].forEach(([id,x,y,r])=>put(id,x,y,r));
  [['68',3040,245,270],['67',3040,345,270],['66',3040,445,270],['65',3040,545,270]].forEach(([id,x,y,r])=>put(id,x,y,r));

  // 4. Espigón Sur · Muelle D (71-89)
  [['76',415],['75',495],['74',575],['73',645],['72',715],['71',785]].forEach(([id,x])=>put(id,x,735,180));
  [['77',210,820,90],['78',210,910,90],['79',210,1000,90],['80',210,1090,90],['81',210,1180,90]].forEach(([id,x,y,r])=>put(id,x,y,r));
  [['82',290],['83',385],['84',465],['85',545],['86',625],['87',705],['88',785],['89',865]].forEach(([id,x])=>put(id,x,1235,0));

  // 5. Remotas Sur (101-107) de izquierda a derecha: 107, 106, 105, 104, 103, 102, 101
  ['107','106','105','104','103','102','101'].forEach((id,i)=>put(id, 330 + i*85, 1410, 0));

  // 6. Terminal de Carga (E1-E28) en el MEDIO
  ['E6','E7','E8','E9','E10','E11','E12','E13','E14'].forEach((id,i)=>put(id, 1445 + i*66, 755, 0));
  ['E1','E2','E3','E4','E5'].forEach((id,i)=>put(id, 1460 + i*105, 955, 0));
  ['E1A','E1B','E2A','E2B','E3A','E3B','E4A','E4B','E5A','E5B'].forEach((id,i)=>put(id, 1435 + i*56, 1075, 0));

  /* v57: la carga del esquema sigue la forma real de la plataforma */
  ['E15','E15A','E15B','E15C','E15D'].forEach(id=>put(id, 2160, 765, -5));
  put('E16', 2265, 762, 0);
  put('E17', 2383, 771, -10);
  put('E19', 2511, 771, -90);
  put('E20', 2666, 769, 90);
  put('E18', 2506, 882, -90);
  put('E21', 2666, 895, 90);
  put('E22', 2665, 993, 90);
  ['E28','E27','E26','E25','E24'].forEach((id,i)=>put(id, 2262 + i*78, 1090, 180));
  put('E23', 2660, 1092, 215);

  // 7. Puente Aéreo T2 (F1-F10) al LADO DERECHO de Remotas Norte (62-68), alineado en Y y columnas
  [['F10',3240,255,90],['F9',3240,325,90],['F8',3240,395,90],['F7',3240,465,90],['F6',3240,535,90]].forEach(([id,x,y,r])=>put(id,x,y,r));
  [['F1',3420,255,270],['F2',3420,325,270],['F3',3420,395,270],['F4',3420,465,270],['F5',3420,535,270]].forEach(([id,x,y,r])=>put(id,x,y,r));

  // 8. Mantenimiento (G2-G9) y Recinto de Prueba de Motores (G1) DEBAJO de Carga (y ~ 1265..1545)
  put('G8', 1540, 1300, 90);
  put('G9', 1665, 1265, 90);
  put('G5', 1875, 1265, 90);
  put('G6', 2085, 1265, 90);
  put('G7', 1665, 1415, 135);
  put('G4', 1665, 1545, 180);
  put('G3', 1875, 1515, 180);
  put('G2', 2095, 1515, 180);
  put('G1', 2395, 1515, 180);

  return L;
}
const BASE_ZONES=[
  {key:'norte',t:'Muelle Norte · Salas 11–24',x:140,y:120,w:450,h:530},
  {key:'espin_norte',t:'Espigón Norte · Salas A / B (27–61)',x:370,y:120,w:2320,h:150},
  {key:'rem_norte',t:'Remotas Norte 62–68',x:2740,y:170,w:420,h:470,rem:1},
  {key:'sur',t:'Espigón Sur · Muelle D (71–89)',x:140,y:670,w:820,h:640},
  {key:'rem_sur',t:'Remotas Sur 101–107',x:270,y:1340,w:630,h:130,rem:1},
  {key:'carga',t:'Terminal de Carga (E1–E28)',x:1390,y:640,w:1330,h:520,cargo:1},
  {key:'t2',t:'Puente Aéreo T2 (F1–F10)',x:3180,y:170,w:310,h:470,rem:1},
  {key:'manto',t:'Mantenimiento (G2–G9)',x:1460,y:1190,w:785,h:440},
  {key:'recinto',t:'Recinto de Prueba de Motores (GRE)',x:2270,y:1375,w:250,h:255}
];
const ZONES=BASE_ZONES.map(z=>({...z}));
const BASE_BLDS=[
  {key:'espin_norte',x:330,y:285,w:2310,h:70,t:'ESPIGÓN NORTE (INTERNACIONAL)'},
  {key:'norte',x:330,y:355,w:390,h:145,t:'TERMINAL 1'},
  {key:'sur',x:900,y:355,w:100,h:435},
  {key:'sur',x:330,y:790,w:570,h:370,t:'ESPIGÓN SUR (NACIONAL)'},
  {key:'espin_norte',x:330,y:95,w:2330,h:34,t:'CALLE DE RODAJE C',taxi:1},
  {key:'carga',x:1400,y:655,w:660,h:38,t:'TERMINAL DE CARGA'},
  {key:'carga',x:2080,y:655,w:640,h:38,t:'TERMINAL DE CARGA'},
  {key:'carga',x:1400,y:860,w:660,h:36,t:'TERMINAL DE CARGA'},
  {key:'manto',x:2020,y:1445,w:150,h:125,t:'HANGAR G2'}
];
const BLDS=BASE_BLDS.map(b=>({...b}));

const LKEY='psn_layout_eldorado_v27_8';let L=baseLayout();
try{
  const sv=JSON.parse(localStorage.getItem(LKEY)||'{}');
  const nSv=sv.nodes||sv;
  for(const id in nSv)if(L[id])Object.assign(L[id],{x:nSv[id].x,y:nSv[id].y});
  if(sv.zones){
    for(const z of ZONES){
      if(sv.zones[z.key])Object.assign(z,{x:sv.zones[z.key].x,y:sv.zones[z.key].y});
    }
  }
  if(sv.blds){
    for(let i=0;i<BLDS.length;i++){
      if(sv.blds[i])Object.assign(BLDS[i],{x:sv.blds[i].x,y:sv.blds[i].y});
    }
  }
}catch(e){}
const saveLayout=()=>{if(window.__zrVer!=null)window.__zrVer++;if(window.__geoOn)return{};try{
  const base=baseLayout(),nodesOut={};
  for(const id in L)if(Math.round(L[id].x)!==base[id].x||Math.round(L[id].y)!==base[id].y)nodesOut[id]={x:Math.round(L[id].x),y:Math.round(L[id].y)};
  const zonesOut={};
  for(let i=0;i<ZONES.length;i++){
    const z=ZONES[i],bz=BASE_ZONES[i];
    if(Math.round(z.x)!==bz.x||Math.round(z.y)!==bz.y)zonesOut[z.key]={x:Math.round(z.x),y:Math.round(z.y)};
  }
  const bldsOut={};
  for(let i=0;i<BLDS.length;i++){
    const b=BLDS[i],bb=BASE_BLDS[i];
    if(Math.round(b.x)!==bb.x||Math.round(b.y)!==bb.y)bldsOut[i]={x:Math.round(b.x),y:Math.round(b.y)};
  }
  const o={nodes:nodesOut,zones:zonesOut,blds:bldsOut};
  localStorage.setItem(LKEY,JSON.stringify(o));__touch();
  return o;
}catch(e){return{};}};

