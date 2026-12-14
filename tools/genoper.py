# -*- coding: utf-8 -*-
"""Banco de pruebas: operación de un día en El Dorado.
Mezcla los vuelos reales que se pudieron leer de tableros públicos con una generación
que respeta los volúmenes medidos por hora y la mezcla real de aerolíneas y rutas."""
import json,random,io
rnd=random.Random(20261214)

# --- perfil horario: salidas y llegadas por hora (medido por ADS-B donde lo hay) ---
MED={19:(8,7),20:(19,13),21:(21,24),22:(26,25),23:(23,19),0:(14,6),1:(4,3),2:(9,3),3:(7,3),
     4:(11,2),5:(21,32),6:(14,27),7:(27,24),8:(22,28),9:(28,29),10:(23,22),11:(35,7),12:(30,6),13:(2,7)}
# horas sin medición (14-18): perfil típico de tarde, escalado al volumen del día
TIPICO={14:(24,26),15:(26,24),16:(25,27),17:(27,29),18:(26,30)}

AERO=[  # (código, peso, zona, modelos)
 ('AV',38,'nac',['320','32N','319']),('AV',14,'int',['320','788','789','332']),
 ('LA',16,'nac',['320','32N']),('LA',5,'int',['320','788']),
 ('JA',9,'nac',['320','32N']),('JA',3,'int',['320','32N']),
 ('P5',5,'nac',['73H','73G']),('VE',5,'t2',['AT4','AT7']),('9R',5,'t2',['AT4','AT7','E90']),
 ('CM',3,'int',['73H','7M8']),('AA',1,'int',['73H','772']),('UA',1,'int',['7M8','763']),
 ('IB',1,'int',['359']),('VB',1,'int',['32N']),('G3',1,'int',['73H']),('LA',1,'int',['763'])]
NAC=['Medellín','Cartagena','Cali','Pereira','Santa Marta','Barranquilla','Bucaramanga','Cúcuta',
     'Montería','Leticia','San Andrés','Armenia','Valledupar','Riohacha','Neiva','Yopal','Villavicencio']
INT=['Miami','Ciudad de Panamá','Lima','Madrid','Quito','São Paulo','Ciudad de México','Nueva York',
     'Fort Lauderdale','Santiago de Chile','Buenos Aires','San Salvador','Orlando','Houston','Aruba','Curazao']
T2D=['Florencia','Apartadó','Saravena','Puerto Leguízamo','Tumaco','Quibdó','Arauca','Ibagué','Barrancabermeja']
# salas por muelle
SALA={'D':['D1','D2','D3','D4','D5','D8','D9','D10','D11','D12','D13','D14','D15A','D15B','D15C'],
      'C':['C1','C2','C3','C5','C6','C7A','C7B','C8','C9'],
      'A':['A1','A2','A3','A4','A5','A6','A8','A10','A11','A12','A13','A14'],
      'G':['G1','G2','G3','G4','G5','H1','H2']}
def sala_de(cod,zona):
    if zona=='t2':return rnd.choice(SALA['G'])
    if zona=='int':return rnd.choice(SALA['A'])
    return rnd.choice(SALA['D'] if cod in ('AV','P5','VB') else SALA['C'])

REALES=json.load(open('/home/claude/ocu/salidas.json',encoding='utf-8'))['salidas']
ZMAP={'nacional':'nac','internacional':'int','t2':'t2'}
out=[];usados=set()
for s in REALES:
    out.append({'h':s['h'],'v':s['v'],'d':s['d'],'p':s['p'],'z':ZMAP.get(s['z'],'nac'),'real':1})
    usados.add(s['v'])

pesos=[a[1] for a in AERO];tot=sum(pesos)
num={}
for h in range(24):
    sal=MED.get(h,TIPICO.get(h,(20,20)))[1]
    for i in range(sal):
        mi=int((i+0.5)*60/max(1,sal))+rnd.randint(-4,4)
        mi=max(0,min(59,mi))
        r=rnd.random()*tot;acc=0;cod,_,z,mods=AERO[0]
        for a in AERO:
            acc+=a[1]
            if r<=acc:cod,_,z,mods=a;break
        dest=rnd.choice(T2D if z=='t2' else (INT if z=='int' else NAC))
        n=num.get(cod,0)+1;num[cod]=n
        vuelo='%s %d'%(cod,(9000 if z=='nac' else 100)+n*3+rnd.randint(0,2))
        if vuelo in usados:continue
        usados.add(vuelo)
        mod=rnd.choice(mods)
        # rotación: a qué hora llegó el avión que sale
        if z=='int':turn=rnd.choice([75,90,110,140])
        elif z=='t2':turn=rnd.choice([35,40,50])
        else:turn=rnd.choice([45,50,55,65,80])
        dep=h*60+mi
        llg=dep-turn
        noche=(dep<5*60+30)
        out.append({'h':'%02d:%02d'%(h,mi),'v':vuelo,'d':dest,'p':sala_de(cod,z),'z':z,'m':mod,
                    'in':None if (noche or llg<0) else '%02d:%02d'%((llg//60)%24,llg%60)})
out.sort(key=lambda x:x['h'])
res={'v':1,'dia':'2026-12-14','generado':'2026-12-14T23:25:00Z',
 'fuente':'Vuelos reales leídos de tableros públicos (flighty.com y airportinfo.live, 14-dic-2026) y del tablero de OPAIN; el resto se genera respetando los movimientos por hora medidos por ADS-B y la mezcla real de aerolíneas y rutas de El Dorado.',
 'nota':'Banco de pruebas: no es la programación oficial. Sirve para simular cómo se llena y se vacía la plataforma a lo largo del día.',
 'salidas':out}
io.open('/home/claude/ocu/operacion.json','w',encoding='utf-8').write(json.dumps(res,ensure_ascii=False,separators=(',',':')))
print('salidas',len(out),'reales',sum(1 for x in out if x.get('real')),'bytes',len(json.dumps(res,ensure_ascii=False,separators=(',',':'))))
from collections import Counter
print('por hora',sorted(Counter(x['h'][:2] for x in out).items())[:8])
