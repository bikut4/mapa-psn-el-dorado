import json,math,re,datetime
geo=json.load(open('/home/claude/geo/geo.json'))
emb=json.load(open('/home/claude/emb_user.json'))
up=json.loads(emb['keys']['psn_v30_pos'])['geo']
pos={i:dict(v) for i,v in geo['pos'].items()}
for i,v in up.items():
    if i in pos:pos[i].update(v)
SC=geo['S']
world=lambda la,lo:((((lo-geo['lon0'])*geo['KX']-geo['EMIN'])*SC),((geo['NMAX']-(la-geo['lat0'])*geo['KY'])*SC))
O=json.load(open('ocupacion.json'))
# --- tablero de llegadas (leido 12:50) : origen|hora|banda|vuelo|terminal|estado
LLEG="""Medellín|11:32|DC13|AV 9725|1|Aterrizó
Medellín|12:39|DC08|P5 7299|1|Aterrizó
Santa Marta|11:31|CD3|JA 5171|2|Aterrizó
Cali|10:48|DC11|AV 9228|1|Aterrizó
Montería|12:21|CD3|JA 5381|2|Aterrizó
Santa Marta|10:39|DC07|LA 4177|1|Aterrizó
Pereira|11:15|DC11|AV 8560|1|Aterrizó
Manizales|10:53|CD2|VE 7835|2|Aterrizó
Santa Marta|10:43|DC09|AV 8487|1|Aterrizó
Medellín|11:06|DC12|AV 9307|1|Aterrizó
Barranquilla|10:48|DC08|LA 4161|1|Aterrizó
Cartagena|10:43|DC08|LA 4133|1|Aterrizó
Medellín|10:59|DC13|AV 9383|1|Aterrizó
C. de Panamá|11:00|IC05|CM 332|1|Aterrizó
Leticia|10:51|DC10|AV 9489|1|Aterrizó
Washington|10:50|IC02|AV 149|1|Aterrizó
Bucaramanga|11:22|DC07|LA 4197|1|Aterrizó
Asunción|11:08|IC06|AV 212|1|Aterrizó
Quibdó|11:24|CD2|VE 8941|2|Aterrizó
Córdoba|11:27|IC04|AV 138|1|Aterrizó
Buenos Aires Aeroparque|11:34|IC04|AV 154|1|Aterrizó
Cúcuta|11:13|DC11|AV 9449|1|Aterrizó
Cali|11:19|DC13|AV 9366|1|Aterrizó
San Salvador|11:17|IC06|AV 383|1|Aterrizó
Orlando|12:02|IC01|F9 548|1|Aterrizó
Pereira|11:46|DC12|AV 5238|1|Aterrizó
Medellín|11:44|DC09|AV 9311|1|Aterrizó
Bucaramanga|11:41|DC11|AV 4843|1|Aterrizó
C. de Panamá|11:18|IC05|AV 59|1|Aterrizó
Quito|12:13|IC05|AV 8372|1|Aterrizó
Puerto Leguízamo|11:50|CD1|9R 8777|2|Aterrizó"""
PFX={'AVA':'AV','AVR':'AV','ARE':'LA','LAN':'LA','EFY':'VE','JEC':'JA','RPB':'P5','CMP':'CM','GLG':'AV','NSE':'9R','AAL':'AA','KRE':'K6','ACA':'AC','DAL':'DL','UAL':'UA'}
def iata(cs):
    m=re.match(r'^([A-Z]{3})(\d+)$',cs or '')
    if not m:return None
    p,n=m.groups()
    return (PFX.get(p),str(int(n)))
board=[]
for l in LLEG.strip().split('\n'):
    org,hora,banda,vuelo,term,est=l.split('|')
    cd,num=vuelo.split()
    board.append({'origen':org,'hora':hora,'banda':banda,'cd':cd,'num':str(int(num)),'terminal':term,'estado':est})
# zona a partir de la banda
def zona(b):
    if b.startswith('DC'):return ('nacional','Llegada nacional · Terminal 1')
    if b.startswith('IC'):return ('internacional','Llegada internacional · Terminal 1')
    if b.startswith('CD'):return ('t2','Llegada · Terminal 2 (puente aéreo)')
    return (None,None)
NAC=[str(i) for i in [11,12,13,15]]+[str(i) for i in range(71,90) if i not in(77,78,82)]
INT=[str(i) for i in range(26,62)]
SW=['17','19','20','22','24','25']
T2=['F%d'%i for i in range(1,11)]
CAND={'nacional':NAC+SW,'internacional':INT+SW,'t2':T2}
CAND={k:[p for p in v if p in pos] for k,v in CAND.items()}
hits=0;mis=0
for a in O['aterrizajes']:
    ii=iata(a['cs'])
    a['vuelo']=None;a['banda']=None;a['zona']=None;a['zona_txt']=None;a['candidatas']=None;a['origen_tab']=None
    if not ii or not ii[0]:mis+=1;continue
    cd,num=ii
    m=next((b for b in board if b['cd']==cd and b['num']==num),None)
    if not m:mis+=1;continue
    hits+=1
    z,zt=zona(m['banda'])
    a['vuelo']=m['cd']+' '+m['num'];a['banda']=m['banda'];a['zona']=z;a['zona_txt']=zt
    a['origen_tab']=m['origen'];a['hora_prog']=m['hora']
    if not a['psn'] and z:a['candidatas']=CAND.get(z,[])
print('aterrizajes cruzados con el tablero:',hits,'| sin cruce:',mis)
# validacion: los que SI tienen PSN por ADS-B, caen en la zona que predice la banda?
ok=bad=0
for a in O['aterrizajes']:
    if a['psn'] and a['zona']:
        inz=a['psn'] in CAND.get(a['zona'],[])
        print('  validación:',a['cs'],a['vuelo'],'banda',a['banda'],'->',a['zona'],'| PSN real',a['psn'],'=>','coincide' if inz else 'NO coincide')
        ok+=inz;bad+=not inz
print('validación zona:',ok,'coinciden,',bad,'no')
O['llegadas_tablero']=board
O['tablero_llegadas_hora_local']='2026-12-14 12:50'
O['zonas']={k:{'n':len(v)} for k,v in CAND.items()}
json.dump(O,open('ocupacion.json','w'),ensure_ascii=False,indent=1)
import os;print('bytes',os.path.getsize('ocupacion.json'))
print('con PSN confirmada:',sum(1 for a in O['aterrizajes'] if a['psn']))
print('con zona acotada:',sum(1 for a in O['aterrizajes'] if a.get('candidatas')))
