import json,math,datetime
geo=json.load(open('/home/claude/geo/geo.json'))
emb=json.load(open('/home/claude/emb_user.json'))
up=json.loads(emb['keys']['psn_v30_pos'])['geo']
pos={i:dict(v) for i,v in geo['pos'].items()}
for i,v in up.items():
    if i in pos:pos[i].update(v)
SC=geo['S']
world=lambda la,lo:((((lo-geo['lon0'])*geo['KX']-geo['EMIN'])*SC),((geo['NMAX']-(la-geo['lat0'])*geo['KY'])*SC))
TS=1797269914
G="""e8024a,ARE4272,4.7003,-74.1449,0
e8026a,ARE4229,4.6995,-74.1426,0
ad4397,AVR4895,4.6987,-74.1441,1.3
a2dceb,AVR4871,4.6981,-74.1437,0
e80417,ARE4250,4.7058,-74.1452,11.8
e80435,ARE4024,4.7115,-74.1684,0
0ac1b3,IP01,4.7009,-74.145,0
0ac1b5,IP03,4.7012,-74.1439,3.1
a9c158,AVR4870,4.7037,-74.1445,0
0aca5e,AVA9432,4.7122,-74.1688,0
0ac95b,AVA117,4.7073,-74.1473,11.3
ad5273,AVA8522,4.699,-74.1459,0
0ac9ad,EFY9130,4.7041,-74.143,9.3
a71980,AVA9251,4.6976,-74.1449,0
0c2012,RPB7265,4.7012,-74.1416,0"""
A="""e80269,ARE4047,1797269039,
0ac9ee,AVA093,1797268942,
0accd8,KRE143,1797268883,
0ac959,AVR4806,1797268773,
e80246,ARE4039,1797268615,
ad4ebc,AVA243,1797268458,TNCA
ad2af4,AVA8431,1797268416,
e8407d,GLG8372,1797268355,SEQM
e80625,JEC5381,1797268148,
0ac3f7,EFY9035,1797267810,
0acac1,AVA9743,1797267648,
a1ac91,AVA9401,1797267575,
0acc95,NSE8777,1797267452,
0ac9ad,EFY9113,1797267379,
0aca47,EJC1133,1797267249,SKFR
a52602,AVA8561,1797266909,
ad4397,AVR5238,1797266815,
a4b06c,AVA9311,1797266683,
a2d1c6,AVR4843,1797266528,
0aca7e,AVA9700,1797266328,
e80239,ARE4304,1797266215,SKMA
aa1056,AVA9725,1797266004,
0ac171,HK4563,1797266001,SKBO
0ac426,EFY8941,1797265598,
e80626,JEC5171,1797265351,
ad474e,AVA9366,1797265184,
a7beea,AVA059,1797265100,
e8024a,ARE4197,1797264990,
aced2b,AVA8560,1797264905,SKAR
0aca8d,AVA9449,1797264801,
0ac12f,HK4758,1797264718,
a17ad2,AVA9307,1797264371,
a4ea7e,AVA9383,1797263984,"""
T="""e8024a,A320|CC-COP|LATAM Airlines|Airbus
e8026a,A320|CC-BFJ|LATAM Peru|Airbus
ad4397,A320|N954AV|Avianca|Airbus
a2dceb,A320|N284AV|Avianca|Airbus
e80417,A320|CC-BAG|LATAM Airlines|Airbus
e80435,A320|CC-BAW|LATAM Colombia|Airbus
a9c158,A320|N728AV|Avianca|Airbus
0aca5e,A20N|HK-5390|Viva Air Colombia|Airbus
0ac95b,A320|HK-5318|Avianca|Airbus
ad5273,A320|N958AV|Avianca|Airbus
0ac9ad,AT46|HK-5349|EasyFly|ATR
a71980,A319|N557AV|Avianca|Airbus
0c2012,B738|HP-1523CMP|Wingo|Boeing
e80269,A320|CC-BFI|LATAM Airlines|Airbus
0ac9ee,A20N|HK-5367|Viva Air Colombia|Airbus
0ac959,AT76|HK-5322|EasyFly|ATR
e80246,A320|CC-COH|LATAM Airlines|Airbus
ad4ebc,A320|N957AV|Avianca|Airbus
ad2af4,A320|N948AV|Avianca|Airbus
e8407d,A320|HC-CSF|Avianca Ecuador|Airbus
0ac3f7,AT76|HK-5292|EasyFly|ATR
0acac1,A320|HK-5424|Avianca|Airbus
a1ac91,A320|N207FR|Frontier Airlines|Airbus
0aca47,C208|EJC-1133|Ejército Nacional|Cessna
a52602,A320|N4304|Avianca|Airbus
a4b06c,A320|N401AV|Avianca|Airbus
a2d1c6,A320|N281AV|Avianca|Airbus
e80239,A320|CC-COD|LATAM Airlines|Airbus
aa1056,A320|N748AV|Avianca|Airbus
0ac171,B190|HK-4563|SEARCA Colombia|Beech
0ac426,AT46|HK-5315|EasyFly|ATR
ad474e,A320|N955AV|Avianca|Airbus
a7beea,A320|N599AV|Avianca Ecuador|Airbus
aced2b,A320|N932AV|Avianca|Airbus
0aca8d,A320|HK-5407|Avianca|Airbus
0ac12f,H900|HK-4758|Helistar SA|Hawker
a17ad2,A320|N195AV|Avianca|Airbus
a4ea7e,A320|N416AV|Avianca|Airbus"""
# ICAO type -> codigo del consultor (y categoria)
MAP={'A320':'320','A319':'319','A318':'318','A20N':'32N','A21N':'32Q','A321':'321',
 'B738':'73H','B737':'733','B739':'73H','B38M':'7M8','B739M':'7M9','B752':'752','B763':'763','B788':'788','B789':'789','B77W':'77W','B77L':'77F','A332':'332','A333':'333','A359':'359',
 'AT76':'AT7','AT72':'AT7','AT46':'AT4','AT45':'AT4','AT43':'AT4','E190':'E90','E170':'E70','E175':'E70','CRJ9':'CR7','CRJ7':'CR7',
 'B190':'BE1','C208':'CN1','H900':'H25','B350':'B40','C560':'CJ2','C680':'CJ8'}
import re
s=open('/home/claude/Mapa_El_Dorado_v36.html',encoding='utf-8').read()
D=json.loads(re.search(r'const DATA=(\{.*?\});\n',s,re.S).group(1))
mg={}
for g,ms in D['models'].items():
    for m in ms:mg[m]=g
catOf=lambda code:(mg.get(code) or '?')[0]
types={}
for l in T.strip().split('\n'):
    ic,rest=l.split(',',1);t,reg,op,man=rest.split('|')
    code=MAP.get(t)
    types[ic]={'tipo':t,'modelo':code,'cat':catOf(code) if code else None,'matricula':reg,'operador':op,'fab':man}
def nearest(la,lo):
    x,y=world(la,lo);best=(None,1e9)
    for pid,p in pos.items():
        d=math.hypot(p['x']-x,p['y']-y)/SC
        if d<best[1]:best=(pid,d)
    return best
ac=[]
for l in G.strip().split('\n'):
    ic,cs,la,lo,v=l.split(',');la,lo,v=float(la),float(lo),float(v)
    pid,d=nearest(la,lo)
    est='rodando' if v>=2 else ('en_psn' if d<=45 else ('cerca' if d<=90 else 'fuera'))
    e={'icao':ic,'cs':cs,'lat':la,'lon':lo,'vel':v,'psn':pid if est in('en_psn','cerca') else None,'dist':round(d),'estado':est}
    e.update(types.get(ic,{}))
    ac.append(e)
gpos={a['icao']:a for a in ac}
AP={'TNCA':'Aruba','SEQM':'Quito','SKFR':'Florencia','SKMA':'Marandúa','SKAR':'Armenia','SKBO':'Bogotá (local)','SKCL':'Cali','SKRG':'Medellín'}
arr=[]
for l in A.strip().split('\n'):
    ic,cs,ts,org=l.split(',')
    ts=int(ts);g=gpos.get(ic)
    e={'icao':ic,'cs':cs,'ts':ts,'min':round((TS-ts)/60),'origen':org or None,'origen_nom':AP.get(org),
       'psn':(g or {}).get('psn'),'estado_actual':(g or {}).get('estado'),'cs_actual':(g or {}).get('cs')}
    e.update({k:v for k,v in types.get(ic,{}).items()})
    arr.append(e)
arr.sort(key=lambda x:-x['ts'])
BOARD=[{"destino":"Riohacha","hora":"11:55","puerta":"D3","vuelo":"AV 8412","terminal":"1","estado":"Abordando"},
 {"destino":"Tumaco","hora":"10:20","puerta":"G5","vuelo":"VE 7884","terminal":"2","estado":"Cerrado"},
 {"destino":"Saravena","hora":"10:25","puerta":"H2","vuelo":"9R 8752","terminal":"2","estado":"Cerrado"},
 {"destino":"Cartagena","hora":"13:33","puerta":"D","vuelo":"P5 7230","terminal":"1","estado":"Demorado"}]
out={'v':2,
 'generado':datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
 'adsb_epoch':TS,
 'adsb_hora_local':datetime.datetime.fromtimestamp(TS,datetime.timezone(datetime.timedelta(hours=-5))).strftime('%Y-%m-%d %H:%M'),
 'tablero_hora_local':'2026-12-14 12:05',
 'fuentes':[{'nombre':'OpenSky Network (ADS-B)','url':'https://opensky-network.org/','uso':'aeronaves en tierra y aterrizajes en SKBO'},
            {'nombre':'ADSBdb','url':'https://api.adsbdb.com/','uso':'tipo de aeronave, matrícula y operador'},
            {'nombre':'Tablero público de OPAIN','url':'https://eldorado.aero/vuelos/salidas','uso':'puerta y estado (muestra manual)'}],
 'aeronaves':ac,'aterrizajes':arr,'tablero':BOARD,'puertas_psn':{'D3':'72'},
 'nota':'Estimación con datos públicos. No es la asignación real de OPAIN.'}
json.dump(out,open('ocupacion.json','w'),ensure_ascii=False,indent=1)
print('en tierra',len(ac),'| en PSN',sum(1 for a in ac if a['estado']=='en_psn'),'| con tipo',sum(1 for a in ac if a.get('tipo')))
print('aterrizajes 2h',len(arr),'| ubicados',sum(1 for a in arr if a['psn']),'| con tipo',sum(1 for a in arr if a.get('tipo')))
from collections import Counter
print('tipos:',Counter(a.get('tipo') for a in arr).most_common())
print('categorias en PSN:',[(a['psn'],a.get('tipo'),a.get('cat')) for a in ac if a['estado']=='en_psn'])
import os;print('bytes',os.path.getsize('ocupacion.json'))
