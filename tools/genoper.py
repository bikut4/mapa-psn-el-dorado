# -*- coding: utf-8 -*-
"""Banco de pruebas: un día de operación en El Dorado, con carga incluida.
Los vuelos reales leídos de tableros públicos van tal cual; el resto se genera
respetando los movimientos por hora medidos por ADS-B y la mezcla real del aeropuerto.
La semana se arma en el navegador a partir de este día (ver 20-linea-tiempo.js)."""
import json,random,io,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
rnd=random.Random(20261215)

# salidas por hora: medido por ADS-B donde lo hay, perfil típico en el resto
# 11-13 h: la medición de OpenSky tiene un hueco ahí, se usa el perfil típico
MED={19:7,20:13,21:24,22:25,23:19,0:6,1:3,2:3,3:3,4:2,5:32,6:27,7:24,8:28,9:29,10:22}
TIPICO={14:26,15:24,16:27,17:29,18:30,11:22,12:24,13:23}
PAX=[('AV',38,'nac',['320','32N','319']),('AV',14,'int',['320','788','789','332']),
 ('LA',16,'nac',['320','32N']),('LA',5,'int',['320','788']),('4C',3,'nac',['320']),
 ('JA',9,'nac',['320','32N']),('JA',3,'int',['320','32N']),
 ('P5',5,'nac',['73H','73G']),('VE',5,'t2',['AT4','AT7']),('9R',5,'t2',['AT4','AT7','E90']),
 ('CM',3,'int',['73H','7M8']),('AA',1,'int',['73H','772']),('UA',1,'int',['7M8','763']),
 ('IB',1,'int',['359']),('VB',2,'int',['32N']),('AM',1,'int',['73H']),('G3',1,'int',['73H'])]
# carga: casi toda de madrugada y de noche
CARGA=[('QT',10,['763','33X','77F']),('5X',4,['763','M1F']),('M6',3,['763']),('UC',4,['763','77F']),
       ('5Y',2,['744','77F']),('K4',1,['744']),('FX',2,['763']),('MP',1,['772']),('CV',1,['744'])]
CARGA_DEST=['Miami','Ciudad de México','São Paulo','Santiago de Chile','Quito','Lima','Ámsterdam','Luxemburgo','Ciudad de Panamá','Los Ángeles']
CARGA_HORA=[0,0,1,1,2,2,3,3,3,4,4,5,20,21,21,22,22,23,23,23]
NAC=['Medellín','Cartagena','Cali','Pereira','Santa Marta','Barranquilla','Bucaramanga','Cúcuta',
     'Montería','Leticia','San Andrés','Armenia','Valledupar','Riohacha','Neiva','Yopal','Villavicencio']
INT=['Miami','Ciudad de Panamá','Lima','Madrid','Quito','São Paulo','Ciudad de México','Nueva York',
     'Fort Lauderdale','Santiago de Chile','Buenos Aires','San Salvador','Orlando','Houston','Aruba','Curazao']
T2D=['Florencia','Apartadó','Saravena','Puerto Leguízamo','Tumaco','Quibdó','Arauca','Ibagué','Barrancabermeja']
SALA={'D':['D1','D2','D3','D4','D5','D8','D9','D10','D11','D12','D13','D14','D15A','D15B','D15C'],
      'C':['C1','C2','C3','C5','C6','C7A','C7B','C8','C9'],
      'A':['A1','A2','A3','A4','A5','A6','A8','A10','A11','A12','A13','A14'],
      'G':['G1','G2','G3','G4','G5','H1','H2']}
def sala_de(cod,z):
    if z=='carga':return None
    if z=='t2':return rnd.choice(SALA['G'])
    if z=='int':return rnd.choice(SALA['A'])
    return rnd.choice(SALA['D'] if cod in ('AV','P5','VB') else SALA['C'])

out=[];usados=set()
for h,v,d,p,z,m in json.load(open(R+'../ocu/reales.json',encoding='utf-8')) if os.path.exists(R+'../ocu/reales.json') else []:
    out.append({'h':h,'v':v,'d':d,'p':p,'z':z,'real':1,**({'m':m} if m else {})})
    usados.add(v)

pesos=sum(a[1] for a in PAX);num={}
for h in range(24):
    n=MED.get(h,TIPICO.get(h,22))
    for i in range(n):
        mi=max(0,min(59,int((i+0.5)*60/max(1,n))+rnd.randint(-4,4)))
        r=rnd.random()*pesos;acc=0;cod,_,z,mods=PAX[0]
        for a in PAX:
            acc+=a[1]
            if r<=acc:cod,_,z,mods=a;break
        dest=rnd.choice(T2D if z=='t2' else (INT if z=='int' else NAC))
        k=num.get(cod,0)+1;num[cod]=k
        vuelo='%s %d'%(cod,(9000 if z=='nac' else 100)+k*3+rnd.randint(0,2))
        if vuelo in usados:continue
        usados.add(vuelo)
        mod=rnd.choice(mods)
        if rnd.random()<0.22:   # uno de cada cinco se queda en tierra buena parte del día
            turn=rnd.choice([180,240,300,360,420])
        else:
            turn=rnd.choice([75,90,110,140]) if z=='int' else (rnd.choice([35,40,50]) if z=='t2' else rnd.choice([45,50,55,65,80]))
        dep=h*60+mi;llg=dep-turn
        out.append({'h':'%02d:%02d'%(h,mi),'v':vuelo,'d':dest,'p':sala_de(cod,z),'z':z,'m':mod,
                    'in':None if (dep<5*60+30 or llg<0) else '%02d:%02d'%((llg//60)%24,llg%60)})
# carga
pc=sum(a[1] for a in CARGA);nc=0
for hh in CARGA_HORA:
    for _ in range(rnd.choice([1,1,2])):
        r=rnd.random()*pc;acc=0;cod,_,mods=CARGA[0]
        for a in CARGA:
            acc+=a[1]
            if r<=acc:cod,_,mods=a;break
        k=num.get(cod,0)+1;num[cod]=k
        vuelo='%s %d'%(cod,300+k*7+rnd.randint(0,3))
        if vuelo in usados:continue
        usados.add(vuelo);nc+=1
        mi=rnd.randint(0,59);dep=hh*60+mi
        turn=rnd.choice([150,180,210,240])      # la carga se queda más tiempo
        llg=dep-turn
        out.append({'h':'%02d:%02d'%(hh,mi),'v':vuelo,'d':rnd.choice(CARGA_DEST),'p':None,'z':'carga',
                    'm':rnd.choice(mods),'in':None if llg<0 else '%02d:%02d'%((llg//60)%24,llg%60)})
out.sort(key=lambda x:x['h'])
res={'v':2,'dia':'2026-12-15','generado':'2026-12-15T05:30:00Z',
 'fuente':'Vuelos reales leídos de tableros públicos (tarde del 14 y madrugada del 15 de diciembre de 2026, con las puertas que mostraba el tablero y el banco de carga de la madrugada) y tablero de OPAIN. El resto se genera respetando los movimientos por hora medidos por ADS-B y la mezcla real de aerolíneas, rutas y carga de El Dorado.',
 'nota':'Banco de pruebas: no es la programación oficial. La semana se arma repitiendo este día con la variación de cada día.',
 'salidas':out}
io.open(R+'data/operacion_emb.json','w',encoding='utf-8').write(json.dumps(res,ensure_ascii=False,separators=(',',':')))
print('salidas',len(out),'| reales',sum(1 for x in out if x.get('real')),'| carga',sum(1 for x in out if x['z']=='carga'),
      '| bytes',os.path.getsize(R+'data/operacion_emb.json'))
