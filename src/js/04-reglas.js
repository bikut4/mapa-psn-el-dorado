/* Lógica de Restricciones */
const condTokens=c=>c.toUpperCase().replace(/REMOTO/g,'').replace(/\s+/g,'').split(',').filter(Boolean);
function appliesRule(cond,cat,mg){
  const u=cond.toUpperCase().replace(/\s+/g,'');
  if(u==='ANY')return{on:true,maybe:false};
  if(u.startsWith('MAX')||u.startsWith('NO'))return{on:false};
  let on=false,maybe=false;
  for(const x of condTokens(cond)){
    if(/^[BCDEF]$/.test(x)){if(x===cat)on=true;}
    else if(mg){if(mg.includes(x))on=true;}
    else if(x[0]===cat){on=true;maybe=true;}
  }
  return{on,maybe:on&&maybe};
}
function effectOf(rule,model,mg,maybe){
  const e=rule.effect.trim(),U=e.toUpperCase();
  if(U.startsWith('MOVE:')){
    const detail=e.slice(5).trim();
    return{kind:'limited',isMove:true,source:rule.source,head:'Restricción de movimiento',text:detail};
  }
  const toks=condTokens(rule.condition);
  if(U==='X'){
    if(maybe){
      return{kind:'limited',source:rule.source,head:'Bloqueo condicional',text:`Se cierra solo si en la ${rule.source} hay un avión del grupo ${toks.join(', ')}. Elige tu avión en «Mi avión» para confirmarlo.`};
    }
    const isAny=rule.condition.toUpperCase().replace(/\s/g,'')==='ANY';
    return{kind:'blocked',source:rule.source,head:'NO USAR · Bloqueada',text:isAny?`Queda cerrada mientras la ${rule.source} esté ocupada: están tan juntas que los dos aviones no caben a la vez.`:`Queda cerrada por el tamaño del avión que hay en la ${rule.source}.`};
  }
  let m=U.match(/^MAX\s*([B-F])/);
  if(m){
    return{kind:'limited',source:rule.source,head:`Máximo Cat. ${m[1]}`,text:`Se puede usar, pero solo con aviones hasta tamaño ${m[1]} mientras la ${rule.source} esté ocupada.`};
  }
  m=U.match(/^NO\s*(.+)$/);
  if(m){
    const list=m[1].replace(/\s+/g,'').split(',').filter(Boolean);
    if(model){
      return(list.includes(model)||mg.some(g=>list.includes(g)))?{kind:'blocked',source:rule.source,head:`Prohibido ${model}`,text:`No admite el ${model} mientras la ${rule.source} esté ocupada.`}:null;
    }
    return{kind:'limited',source:rule.source,head:`Restringida (${list.join(', ')})`,text:`Se puede usar, pero sin estos modelos o grupos: ${list.join(', ')} (mientras la ${rule.source} esté ocupada).`};
  }
  return{kind:'limited',source:rule.source,head:'Condicionada',text:rule.effect};
}

function computeAffectedFor(psn,model,cat){
  if(!psn)return new Map();
  const mg=model?modelGroups[model]:null,c=model?catOf(model):(cat||P[psn].max),map=new Map();
  for(const r of RULES){
    if(r.source!==psn)continue;
    const a=appliesRule(r.condition,c,mg);
    if(!a.on)continue;
    const ef=effectOf(r,model,mg,a.maybe);
    if(!ef)continue;
    const prev=map.get(r.target);
    if(!prev||(prev.kind!=='blocked'&&ef.kind==='blocked'))map.set(r.target,ef);
  }
  return map;
}

/* Estado global */
const state={
  selected:[],     /* Array de PSNs seleccionadas */
  psn:null,        /* PSN activa en el panel inferior */
  cat:null,
  model:null,
  tab:'res',
  dockVisible:false, /* Barra inferior oculta por defecto */
  open:false,        /* Detalle expandido dentro de la barra inferior */
  dark:false,
  edit:false,
  editMode:'single',
  editGroup:'t2',
  q:'',
  fa:'',
  fz:'todas',
  ft:'',
  fc:'',
  fm:'',
  activeScenario:null, /* ID de escenario de máxima ocupación activo */
  scenarioAssign:{}    /* Mapa psn -> cat del escenario activo */
};

/* Calcula restricciones combinadas de TODAS las posiciones seleccionadas */
/* v49: si no se eligio avion, se asume la aeronave de mayor categoria que admite la PSN */
function catAsumida(id){
  if(state.scenarioAssign[id])return state.scenarioAssign[id];
  if(state.model&&fits(id))return catOf(state.model);
  if(state.cat&&fits(id))return state.cat;
  return P[id]?P[id].max:null;
}
function computeAllAffected(){
  const combined=new Map();
  for(const src of state.selected){
    const srcCat=catAsumida(src);
    const srcModel=state.scenarioAssign[src]?null:state.model;
    if(!state.scenarioAssign[src]&&(state.model||state.cat)&&!fits(src))continue;
    const m=computeAffectedFor(src,srcModel,srcCat);
    for(const [tgt,ef] of m){
      if(state.selected.includes(tgt))continue;
      const isGNoMove=/^G[2-9]$/.test(tgt) && ((src==='G6'&&tgt==='G6')||(src==='G4'&&tgt==='G4')||(state.selected.includes('G4')&&state.selected.includes('G6')));
      const effItem=isGNoMove ? {...ef, kind:'blocked', noTow:true, head:'NO SE PUEDE MOVER / REMOLCAR', text:`No se puede remolcar/mover PSN ${tgt} por ocupación activa en plataforma.`} : ef;
      if(!combined.has(tgt)){
        combined.set(tgt,{kind:effItem.kind,reasons:[effItem]});
      }else{
        const entry=combined.get(tgt);
        entry.reasons.push(effItem);
        if(effItem.kind==='blocked')entry.kind='blocked';
      }
    }
  }
  // G8 nunca genera restricciones sobre otras PSN
  for(const [tgt, entry] of combined.entries()){
    entry.reasons = entry.reasons.filter(r => r.source !== 'G8');
    if(!entry.reasons.length){
      combined.delete(tgt);
    }else if(entry.reasons.every(r => r.kind !== 'blocked')){
      entry.kind = 'limited';
    }
  }

  const addMoveBlock = (tgt, reason) => {
    if(state.selected.includes(tgt)) return;
    if(!combined.has(tgt)){
      combined.set(tgt, {kind:'blocked', reasons:[reason]});
    }else{
      const entry = combined.get(tgt);
      entry.kind = 'blocked';
      entry.reasons.unshift(reason);
    }
  };

  // Cuando G6 está ocupada:
  // - G2 mantiene restricción roja de movimiento/remolque.
  // - Las demás G (G3, G4, G5, G7, G8, G9) reciben restricción de movimiento en morado (kind:'limited', isMove:true),
  //   mostrando la ruta de salida en dirección de G4 si se selecciona otra G adicional.
  if(state.selected.includes('G6')){
    const extraG = state.selected.filter(x => /^G[1-9]$/.test(x) && x !== 'G6');
    const routeNote = extraG.length
      ? ` Ruta de salida en dirección de G4 (hacia abajo por G4) para ${extraG.join(', ')}.`
      : ' Ruta de salida alternativa hacia abajo en dirección de G4.';
    if(!state.selected.includes('G2')){
      addMoveBlock('G2', {
        kind:'blocked',
        isMove:true,
        noTow:true,
        source:'G6',
        head:'NO SE PUEDE MOVER / REMOLCAR',
        text:`Con G6 ocupada, G2 no se puede remolcar ni mover hacia la derecha por G6.${routeNote}`
      });
    }
    for(const gid of ['G3','G4','G5','G7','G8','G9']){
      if(state.selected.includes(gid)) continue;
      const moveReason = {
        kind:'limited',
        isMove:true,
        source:'G6',
        head:'Restricción de movimiento (G6)',
        text:`Con G6 ocupada, salida restringida por G6 para ${gid}.${routeNote}`
      };
      if(!combined.has(gid)){
        combined.set(gid, {kind:'limited', reasons:[moveReason]});
      }else{
        const entry = combined.get(gid);
        entry.reasons.unshift(moveReason);
      }
    }
  }

  // Restricción de no remolcar/mover en rojo para G3 cuando G5 está ocupada
  if(state.selected.includes('G5') && !state.selected.includes('G3')){
    addMoveBlock('G3', {
      kind:'blocked',
      isMove:true,
      noTow:true,
      source:'G5',
      head:'NO SE PUEDE MOVER / REMOLCAR',
      text:'Con G5 ocupada, G3 no se puede remolcar ni mover.'
    });
  }

  // Restricción de no remolcar/mover en rojo para G8 cuando G7 y G9 están ocupadas simultáneamente
  if(state.selected.includes('G7') && state.selected.includes('G9') && !state.selected.includes('G8')){
    addMoveBlock('G8', {
      kind:'blocked',
      isMove:true,
      noTow:true,
      source:'G7 + G9',
      head:'NO SE PUEDE MOVER / REMOLCAR',
      text:'Con G7 y G9 ocupadas, G8 no se puede remolcar ni mover.'
    });
  }

  // Cuando G4 y G6 están ocupadas simultáneamente, las demás posiciones G (G2, G3, G5, G7, G8, G9)
  // quedan en rojo con alerta de que no se pueden mover ni remolcar (G1 permanece libre).
  if(state.selected.includes('G4') && state.selected.includes('G6')){
    for(const gid of ['G2','G3','G5','G7','G8','G9']){
      if(state.selected.includes(gid)) continue;
      addMoveBlock(gid, {
        kind:'blocked',
        isMove:true,
        noTow:true,
        source:'G4 + G6',
        head:'NO SE PUEDE MOVER / REMOLCAR',
        text:`Con G4 y G6 ocupadas, ${gid} no se puede remolcar ni mover hacia la derecha por G6 ni hacia abajo por G4.`
      });
      if(combined.has(gid)){
        combined.get(gid).kind = 'blocked';
      }
    }
  }

  // Si están seleccionadas G6 y G7: restringen G3, G5, G9 y G8 en rojo.
  if(state.selected.includes('G6') && state.selected.includes('G7')){
    for(const gid of ['G3','G5','G9','G8']){
      if(state.selected.includes(gid)) continue;
      addMoveBlock(gid, {
        kind:'blocked',
        isMove:true,
        noTow:true,
        source:'G6 + G7',
        head:'NO SE PUEDE MOVER / REMOLCAR',
        text:`Con G6 y G7 ocupadas, ${gid} no se puede mover ni remolcar.`
      });
      if(combined.has(gid)){
        combined.get(gid).kind = 'blocked';
      }
    }
  }

  // Si están seleccionadas G6 y G9: restringen G5 y G3 en rojo.
  if(state.selected.includes('G6') && state.selected.includes('G9')){
    for(const gid of ['G5','G3']){
      if(state.selected.includes(gid)) continue;
      addMoveBlock(gid, {
        kind:'blocked',
        isMove:true,
        noTow:true,
        source:'G6 + G9',
        head:'NO SE PUEDE MOVER / REMOLCAR',
        text:`Con G6 y G9 ocupadas, ${gid} no se puede mover ni remolcar.`
      });
      if(combined.has(gid)){
        combined.get(gid).kind = 'blocked';
      }
    }
  }

  // Priorizar siempre los bloqueos de traslados (noTow / isMove) al inicio cuando hay múltiples opciones en G seleccionadas
  const selectedGCount = state.selected.filter(x => /^G[1-9]$/.test(x)).length;
  if(selectedGCount >= 2){
    for(const [, entry] of combined.entries()){
      entry.reasons.sort((a, b) => {
        const aMove = (a.noTow || a.isMove) ? 0 : 1;
        const bMove = (b.noTow || b.isMove) ? 0 : 1;
        if(aMove !== bMove) return aMove - bMove;
        const aBlk = a.kind === 'blocked' ? 0 : 1;
        const bBlk = b.kind === 'blocked' ? 0 : 1;
        return aBlk - bBlk;
      });
    }
  }
  return combined;
}

function physBanned(id,m){
  const mm=(P[id].physical||'').match(/\bno\s+([A-Z0-9][A-Z0-9,\s]*)/i);
  if(!mm)return false;
  const toks=mm[1].toUpperCase().replace(/\s+/g,'').split(',').filter(Boolean);
  return toks.some(t=>t===m||(t==='B737'&&/^73/.test(m)));
}

const effCat=()=>state.model?catOf(state.model):(state.cat||(state.psn&&state.scenarioAssign[state.psn])||(state.psn?P[state.psn].max:null));
function fits(id){
  if(!state.model&&!state.cat)return null;
  const p=P[id];
  if(state.model)return modelGroups[state.model].some(g=>p.groups.includes(g))&&!physBanned(id,state.model);
  const c=state.cat;
  return c>=p.min&&c<=p.max&&p.groups.some(g=>g[0]===c);
}

function verdictLines(targetId=state.psn){
  const p=P[targetId],lines=[],scCat=state.scenarioAssign[targetId],cat=effCat(),mg=state.model?modelGroups[state.model]:null;
  if(scCat){
    lines.push(['ok',`Escenario activo: en la PSN ${targetId} se asignó un avión tamaño ${scCat}.`]);
  }else if(!state.model&&!state.cat){
    lines.push(['warn',`Aún no elegiste tu avión: se muestra el caso del avión más grande que cabe aquí (tamaño ${p.max}). Elige el tuyo en «Mi avión».`]);
  }else if(state.model){
    if(mg.some(g=>p.groups.includes(g)))lines.push(['ok',`El ${state.model} (tamaño ${catOf(state.model)}) sí cabe en la PSN ${targetId}.`]);
    else lines.push(['bad',`El ${state.model} NO cabe en la PSN ${targetId}.`]);
  }else if(!(cat>=p.min&&cat<=p.max)){
    lines.push(['bad',`Un avión tamaño ${cat} no cabe: esta posición recibe tamaños ${p.min} a ${p.max}.`]);
  }else if(p.groups.some(g=>g[0]===cat)){
    lines.push(['ok',`Un avión tamaño ${cat} sí cabe en la PSN ${targetId}.`]);
  }else{
    lines.push(['bad',`Esta posición no admite aviones tamaño ${cat}.`]);
  }
  if(['G4','G5','G6','G7','G8','G9'].includes(targetId)){
    lines.push(['warn',`Restricción operativa (${targetId}): En las posiciones G4 a G9 NO se pueden realizar trabajos de mantenimiento (solo estacionamiento). Salida únicamente hacia la derecha pasando por G6 o hacia abajo pasando por G4.`]);
  }
  if(targetId==='G1'){
    lines.push(['ok',`Horario Recinto de Prueba de Motores (G1): Operación 24 horas (00:00–23:59 LT) para pruebas en mínima y alta potencia dentro del GRE, previa autorización de OPAIN.`]);
  }
  // Verificar si otras posiciones ocupadas imponen un límite máximo de categoría sobre targetId (ej. PSN 26 -> PSN 27 max C)
  if(state.selected.length){
    for(const src of state.selected){
      if(src===targetId)continue;
      const srcCat=catAsumida(src);
      const srcModel=state.scenarioAssign[src]?null:state.model;
      const m=computeAffectedFor(src,srcModel,srcCat);
      if(m.has(targetId)){
        const ef=m.get(targetId);
        const mx=ef.head.match(/M[aá]ximo Cat\.\s*([B-F])/i);
        if(mx){
          const maxAllowed=mx[1].toUpperCase();
          if(cat>maxAllowed){
            lines.push(['bad',`Por la PSN ${src} ocupada, aquí solo caben aviones hasta tamaño ${maxAllowed} (el tuyo es tamaño ${cat}).`]);
          }else{
            lines.push(['warn',`Por la PSN ${src} ocupada, aquí solo caben aviones hasta tamaño ${maxAllowed}.`]);
          }
        }
      }
    }
  }
  const ph=humanPhysical(p.physical);
  if(ph){
    if(state.model&&physBanned(targetId,state.model))lines.push(['bad',`Por el espacio físico del lugar no cabe: ${ph}.`]);
    else lines.push(['warn',`Límite físico del lugar: ${ph}.`]);
  }
  return lines;
}
function worstOf(lines){
  return lines.some(l=>l[0]==='bad')?'bad':(state.model||state.cat||state.scenarioAssign[state.psn])&&!lines.some(l=>l[0]==='warn'&&/Límite físico/.test(l[1]))?'ok':lines.some(l=>l[0]==='warn')?'warn':'ok';
}


/* ===== v73: no recalcular lo mismo varias veces por dibujo ===== */
var RULES_VER=0;   /* sube cuando se editan las reglas, para olvidar lo guardado */
(function(){
  const crudo=computeAllAffected;
  let clave=null,valor=null;
  const firma=()=>state.selected.join(',')+'|'+(state.model||'')+'|'+(state.cat||'')+'|'+
    Object.keys(state.scenarioAssign||{}).map(k=>k+':'+state.scenarioAssign[k]).join(',')+'|'+RULES_VER;
  computeAllAffected=function(){
    const f=firma();
    if(f===clave&&valor)return valor;
    clave=f;valor=crudo();
    return valor;
  };
})();
