import json,math,re
import numpy as np
geo=json.load(open('geo.json'));SC=geo['S']
emb=json.load(open('/home/claude/emb_user.json'))
upos=json.loads(emb['keys']['psn_v30_pos'])['geo']
pos={i:dict(v) for i,v in geo['pos'].items()}
for i,v in upos.items():
    if i in pos:pos[i].update(v)
def world(lat,lon):
    return (((lon-geo['lon0'])*geo['KX']-geo['EMIN'])*SC,(geo['NMAX']-(lat-geo['lat0'])*geo['KY'])*SC)
rows=[]
for line in open('osm_raw.txt'):
    line=line.rstrip('\n')
    if not line:continue
    f=line.split('|');g=[];pa=po=0
    for i,tok in enumerate(f[-1].split(' ')):
        a,b=[int(x) for x in tok.split(',')]
        if i==0:pa,po=a,b
        else:pa+=a;po+=b
        g.append(world(4.68+pa/1e6,-74.18+po/1e6))
    rows.append([f[0],f[1:-1],g])
# offset mediano hacia las posiciones del usuario
pairs=[(np.array(r[2][0]),np.array([pos[r[1][0]]['x'],pos[r[1][0]]['y']])) for r in rows if r[0]=='P' and r[1][0] in pos]
off=np.median(np.array([b-a for a,b in pairs]),axis=0)
print('offset aplicado (m):',(off/SC).round(2))
AIPW={'A':30,'A1':25,'A2':30,'A3':23,'A4':30,'A5':30,'A6':23,'A7':30,'A8':23,'A9':23,'A10':23,'B':23,'B1':14,'B2':14,'B3':14,'B4':14,'B5':23,'B6':22,'B7':30,'B8':23,'B9':23,'B10':23,'B11':45,'B12':20,'B13':17,'B14':13,'B15':9,'B16':16,'C':25,'D':43,'E':89,'F':43,'G':43,'H':23,'H1':25,'H2':25,'H3':23,'H4':39,'J':25,'J1':47,'J2':35,'J3':45,'K':25,'K1':23,'K2':23,'K3':35,'K4':38,'K5':30,'K6':39,'K7':30,'K8':23,'L':23,'M':39,'N':39,'P':39}
def dp(pts,tol):
    if len(pts)<3:return pts
    a,b=np.array(pts[0]),np.array(pts[-1]);d=b-a;L=d@d
    mx,idx=0,0
    for i in range(1,len(pts)-1):
        p=np.array(pts[i])
        t=max(0,min(1,((p-a)@d)/L)) if L else 0
        dist=np.linalg.norm(p-(a+d*t))
        if dist>mx:mx,idx=dist,i
    if mx>tol:
        return dp(pts[:idx+1],tol)[:-1]+dp(pts[idx:],tol)
    return [pts[0],pts[-1]]
def simp(pts,maxn,closed=False):
    tol=1.0
    g=pts+[pts[0]] if closed else pts
    while True:
        s=dp(g,tol)
        if len(s)<=maxn or tol>60:break
        tol*=1.6
    return s[:-1] if closed and len(s)>3 else s
taxi=[];blds=[];napron=0
for kind,f,g in rows:
    g=[[round(x+off[0]),round(y+off[1])] for x,y in g]
    if kind=='T':
        ref=f[0].strip()
        pts=simp(g,24)
        if len(pts)<2:continue
        if ref:
            nm=('Rodaje '+ref) if len(ref)<=3 else ref
            w=AIPW.get(ref.upper(),23)
        else:
            napron+=1;nm='Plataforma '+str(napron);w=23
        taxi.append({'id':'TW%03d'%len(taxi),'name':nm,'ref':ref,'w':w,'pts':pts})
    elif kind=='B':
        k,nm,ar=f[0],f[1],int(f[2])
        pts=simp(g,60,closed=True)
        if len(pts)<3:continue
        if not nm:
            nm={'term':'Terminal','hang':'Hangar','cargo':'Carga'}.get(k,'Edificio')
            if ar>=3000:nm+=' grande'
        blds.append({'id':'BL%03d'%len(blds),'name':nm,'kind':k,'m2':ar,'pts':pts})
net={'v':3,'taxi':taxi,'blds':blds}
json.dump(net,open('net.json','w'),ensure_ascii=False,separators=(',',':'))
import os
print('calles',len(taxi),'edificios',len(blds),'bytes',os.path.getsize('net.json'))
print('puntos calles',sum(len(t['pts']) for t in taxi),'puntos edif',sum(len(b['pts']) for b in blds))
print('con nombre AIP:',sorted({t['ref'] for t in taxi if t['ref']}))
