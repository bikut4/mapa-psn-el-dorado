/* Lo que el minimapa (mapa.js) necesita del swing gate: los dos niveles, puertas, salas, puentes y baños. */
import {PTA,PSALA,ESCL,SALA,PUENTE,LARGO,MED,Y47,DY} from './geo.js';
import {BANOS} from './interior.js';
const Y8=Y47+DY,ROT=(()=>{const o=[];
  for(const k in SALA){const b=SALA[k].bl[0];o.push([{P:'C7 · B7',22:'C8 · B6',24:'C9 · B5',27:'B3',17:'C6 · B8',15:'C5'}[k]||k,(b.x0+b.x1)/2,b.a,SALA[k].f?Y8:Y47,0,'#1457b8'])}
  for(const p in PUENTE){const b=PUENTE[p],q=b.fijo[0];for(const y of b.r?[Y47,Y8]:[Y47])o.push(['Puente '+p,q[0],q[1],y,2,'#0f766e',p])}
  for(const [T,y] of [[PTA,Y47],[PSALA,Y47],[ESCL,Y8]])for(const id in T)o.push([id,T[id].x,T[id].z,y,3,'#334155']);return o})();
export const datosMapa=E=>({niveles:[Y47,Y8],pisos:E.pisosM,muros:E.muros,puertas:[[PTA,Y47],[PSALA,Y47],[ESCL,Y8]],rot:ROT,
  bano:BANOS.map(q=>[q[0],q[1],q[2]?Y8:Y47]),cuadro:()=>[-38,LARGO+4,-MED-26,MED+26]});
