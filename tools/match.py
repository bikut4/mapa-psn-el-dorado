import json,math,re
geo=json.load(open('/home/claude/geo/geo.json'))
emb=json.load(open('/home/claude/emb_user.json'))
up=json.loads(emb['keys']['psn_v30_pos'])['geo']
pos={i:dict(v) for i,v in geo['pos'].items()}
for i,v in up.items():
    if i in pos:pos[i].update(v)
SC=geo['S']
def world(lat,lon):
    return (((lon-geo['lon0'])*geo['KX']-geo['EMIN'])*SC,(geo['NMAX']-(lat-geo['lat0'])*geo['KY'])*SC)
rows="""ARE4272,4.7004,-74.1438,0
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
(sin id),4.7001,-74.149,0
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
CMP335,4.7068,-74.1606,13.9""".strip().split('\n')
out=[]
for r in rows:
    cs,la,lo,v=r.rsplit(',',3)
    x,y=world(float(la),float(lo))
    best=None
    for pid,p in pos.items():
        d=math.hypot(p['x']-x,p['y']-y)/SC
        if best is None or d<best[1]:best=(pid,d)
    out.append((cs,float(v),best[0],round(best[1])))
out.sort(key=lambda r:r[3])
print(f"{'callsign':10} {'vel':>5}  {'PSN':>5} {'dist(m)':>8}")
for cs,v,pid,d in out:
    print(f"{cs:10} {v:5.1f}  {pid:>5} {d:8}")
import collections
print()
print('a <=40 m:',sum(1 for r in out if r[3]<=40),'| <=70 m:',sum(1 for r in out if r[3]<=70),'| quietas (vel<1) y <=70m:',sum(1 for r in out if r[3]<=70 and r[1]<1))
