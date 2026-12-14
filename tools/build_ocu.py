import json,math,datetime,re
geo=json.load(open('/home/claude/geo/geo.json'))
emb=json.load(open('/home/claude/emb_user.json'))
up=json.loads(emb['keys']['psn_v30_pos'])['geo']
pos={i:dict(v) for i,v in geo['pos'].items()}
for i,v in up.items():
    if i in pos:pos[i].update(v)
SC=geo['S']
def world(lat,lon):
    return (((lon-geo['lon0'])*geo['KX']-geo['EMIN'])*SC,(geo['NMAX']-(lat-geo['lat0'])*geo['KY'])*SC)
TS=1797268705          # epoch del snapshot OpenSky
ADSB="""ARE4272,4.7004,-74.1438,0
ARE4126,4.7124,-74.1529,0
ARE4039,4.7007,-74.1467,8.2
ARE4174,4.6965,-74.1353,2.1
AAL1145,4.698,-74.1361,4.9
N4587R,4.706,-74.1583,5.7
JEC5381,4.6945,-74.1326,0
AVA021,4.6959,-74.1361,0
EFY6930,4.7122,-74.1522,0
LAN648,4.7011,-74.1444,0
ARE4024,4.6994,-74.1427,1.3
?,4.7001,-74.149,0
IP01,4.7086,-74.1506,0
AVA8590,4.7129,-74.1533,0
AVA8412,4.6985,-74.1438,1.5
AVA9432,4.6994,-74.1448,0.9
AVA027,4.6982,-74.1393,0
AVA8587,4.7092,-74.1638,10.8
AVA068,4.7019,-74.1401,6.4
AVA243,4.7023,-74.1418,6.2
GLG8372,4.6994,-74.138,6.7
AVA8431,4.6974,-74.1354,3.1
ECOFM,4.7036,-74.1446,3.9
CMP335,4.7068,-74.1606,13.9"""
# tablero publico de OPAIN (muestra leida 12:05 hora local)
BOARD="""Cúcuta|12:20||AV 9401|1|Cancelado
Tumaco|10:20|G5|VE 7884|2|Cerrado
Riohacha|11:55|D3|AV 8412|1|Abordando
Riohacha|11:55|D3|G3 6779|1|Abordando
Riohacha|11:55|D3|VB 8220|1|Abordando
Barranquilla|10:56|D11|AV 8582|1|Despegó
Armenia|10:43|D14|AV 9845|1|Despegó
Cartagena|13:33|D|P5 7230|1|Demorado
Medellín|10:13|D9|AV 9316|1|Despegó
Cali|10:32|D8|AV 9207|1|Despegó
Medellín|10:25|C7B|LA 4008|1|Despegó
Saravena|10:25|H2|9R 8752|2|Cerrado
Montería|10:24|D15B|AV 9832|1|Despegó
Orlando|10:35|B2|LA 4408|1|Despegó
Medellín|10:33|D10|AV 9314|1|Despegó
Bucaramanga|10:56|D1|AV 9710|1|Despegó
C. de Guatemala|10:39|B1|AV 34|1|Despegó
C. de Panamá|10:40|A10|CM 416|1|Despegó
Bucaramanga|10:45|C7A|LA 4198|1|Despegó
San Andrés|10:50|C2|LA 4264|1|Despegó
Miami|10:50|B3|LA 4402|1|Despegó
Barranquilla|10:55|C6|LA 4158|1|Despegó
Cartagena|10:51|D15A|AV 9758|1|Despegó
Cúcuta|11:04|D12|AV 9482|1|Despegó
Pereira|10:57|D2|AV 9273|1|Despegó
Cali|11:05|D5|AV 9527|1|Despegó
Puerto Plata|11:00|A6|P5 7418|1|Despegó
Cartagena|11:05|G1|JA 5152|2|Despegó"""
AIRL={'AV':'Avianca','AVA':'Avianca','ARE':'Avianca (Aerorepública/Wingo)','LA':'LATAM','LAN':'LATAM','G3':'GOL','VB':'Viva Aerobus','P5':'Wingo','CM':'Copa','CMP':'Copa','JA':'JetSMART','JEC':'JetSMART Colombia','VE':'EasyFly','EFY':'EasyFly','9R':'Satena','GLG':'Gol Linhas','AAL':'American Airlines','TK':'Turkish','N4':'privado','IP':'desconocido','ECO':'desconocido'}
def airline(cs):
    for k in sorted(AIRL,key=len,reverse=True):
        if cs.upper().startswith(k):return AIRL[k]
    return 'desconocida'
acft=[]
for line in ADSB.strip().split('\n'):
    cs,la,lo,v=line.rsplit(',',3)
    la,lo,v=float(la),float(lo),float(v)
    x,y=world(la,lo)
    best=(None,1e9)
    for pid,p in pos.items():
        d=math.hypot(p['x']-x,p['y']-y)/SC
        if d<best[1]:best=(pid,d)
    pid,d=best
    moving=v>=2.0
    if moving: state='rodando'
    elif d<=45: state='en_psn'
    elif d<=90: state='cerca'
    else: state='fuera'
    acft.append({'cs':cs,'lat':la,'lon':lo,'vel':v,'psn':pid if state in('en_psn','cerca') else None,
                 'dist':round(d),'estado':state,'aerolinea':airline(cs)})
board=[]
for line in BOARD.strip().split('\n'):
    dest,hora,puerta,vuelo,term,est=line.split('|')
    board.append({'destino':dest,'hora':hora,'puerta':puerta or None,'vuelo':vuelo,'terminal':term,'estado':est,
                  'aerolinea':airline(vuelo.split()[0])})
# pares puerta<->PSN aprendidos del cruce
csnum=lambda s:re.sub(r'^[A-Z]+','',s)
learned={}
for a in acft:
    if not a['psn'] or a['estado']=='rodando':continue
    n=csnum(a['cs'])
    for b in board:
        if not b['puerta']:continue
        if csnum(b['vuelo'].replace(' ',''))==n and b['aerolinea']==a['aerolinea']:
            learned[b['puerta']]=a['psn']
PIER={'A':'Internacional (muelle norte)','B':'Internacional (muelle norte)','C':'Nacional','D':'Nacional','G':'Terminal 2 (puente aéreo)','H':'Terminal 2 (puente aéreo)'}
pier_use={}
for b in board:
    if not b['puerta'] or b['estado'] in ('Despegó','Cancelado'):continue
    p=b['puerta'][0]
    pier_use.setdefault(p,[]).append(b['vuelo'])
out={
 'generado': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
 'adsb_epoch': TS,
 'adsb_hora_local': datetime.datetime.fromtimestamp(TS,datetime.timezone(datetime.timedelta(hours=-5))).strftime('%Y-%m-%d %H:%M'),
 'tablero_hora_local': '2026-12-14 12:05',
 'fuentes': [
   {'nombre':'OpenSky Network (ADS-B)','url':'https://opensky-network.org/','uso':'posición real de aeronaves en tierra'},
   {'nombre':'Tablero público de OPAIN','url':'https://eldorado.aero/vuelos/salidas','uso':'puerta, hora y estado de los vuelos (muestra manual)'}
 ],
 'aeronaves': acft,
 'tablero': board,
 'puertas_psn': learned,
 'uso_muelle': {k:{'zona':PIER.get(k,'?'),'vuelos':v} for k,v in sorted(pier_use.items())},
 'nota': 'Estimación a partir de datos públicos. No es la asignación real de OPAIN.'
}
json.dump(out,open('ocupacion.json','w'),ensure_ascii=False,indent=1)
print('aeronaves',len(acft),'| en PSN',sum(1 for a in acft if a['estado']=='en_psn'),
      '| cerca',sum(1 for a in acft if a['estado']=='cerca'),
      '| rodando',sum(1 for a in acft if a['estado']=='rodando'),
      '| fuera del área de PSN',sum(1 for a in acft if a['estado']=='fuera'))
print('pares puerta->PSN aprendidos:',learned)
print('uso por muelle:',{k:len(v['vuelos']) for k,v in out['uso_muelle'].items()})
import os;print('bytes',os.path.getsize('ocupacion.json'))
