import json,math,re
import numpy as np
geo=json.load(open('geo.json'));SC=geo['S']
emb=json.load(open('/home/claude/emb_user.json'))
upos=json.loads(emb['keys']['psn_v30_pos'])['geo']
pos={i:dict(v) for i,v in geo['pos'].items()}
for i,v in upos.items():
    if i in pos:pos[i].update(v)
def P(i):return np.array([pos[i]['x'],pos[i]['y']],float)
def nose(i):
    r=math.radians(pos[i]['rot']);return np.array([math.sin(r),-math.cos(r)])
rows={
 'Espigón norte':[str(i) for i in range(26,62) if str(i) in pos],
 'Muelle norte':[i for i in ['11','12','13','15','17','19']],
 'Espigón sur (arriba)':[str(i) for i in range(71,77)],
 'Espigón sur (oeste)':[str(i) for i in range(77,82)],
 'Espigón sur (abajo)':[str(i) for i in range(82,90)],
 'Remotas sur':[str(i) for i in range(101,108)],
 'T2 (F1–F5)':['F1','F2','F3','F4','F5'],'T2 (F6–F10)':['F6','F7','F8','F9','F10'],
 'Remotas norte (62–64)':['62','63','64'],'Remotas norte (65–68)':['65','66','67','68'],
 'Carga E1–E5':['E1A','E1','E1B','E2A','E2','E2B','E3A','E3','E3B','E4A','E4','E4B','E5A','E5','E5B'],
 'Carga E6–E14':['E6','E7','E8','E9','E10','E11','E12','E13','E14'],
 'Carga E15–E22':['E15','E16','E17','E18','E19','E20','E21','E22'],
 'Carga E23–E28':['E23','E24','E25','E26','E27','E28'],
 'Mantenimiento G1–G3':['G1','G2','G3'],
}
terminal_rows={'Espigón norte':'Espigón norte · Muelle internacional','Muelle norte':'Terminal 1 · Muelle norte','Espigón sur (arriba)':'Espigón sur · Muelle nacional (A)','Espigón sur (oeste)':'Espigón sur · Muelle nacional (B)','Espigón sur (abajo)':'Espigón sur · Muelle nacional (C)'}
cargo_rows={'Carga E1–E5':'Terminal de carga 1','Carga E6–E14':'Terminal de carga 2','Carga E15–E22':'Terminal de carga 3','Carga E23–E28':'Terminal de carga 4'}
def fitrow(ids):
    pts=np.array([P(i) for i in ids]);c=pts.mean(0)
    u,s,vt=np.linalg.svd(pts-c);d=vt[0]
    proj=(pts-c)@d
    nz=np.mean([nose(i) for i in ids],axis=0)
    return c,d,proj.min(),proj.max(),nz/ (np.linalg.norm(nz) or 1)
# parallels
taxi=[];blds=[]
rw=geo['rw']
def U(a,b):
    a=np.array(a,float);b=np.array(b,float);d=b-a;return a,d/np.linalg.norm(d),np.linalg.norm(d)
toward=np.mean([P(i) for i in rows['Espigón norte']],axis=0)
par={}
def parallel(name,a,b,off_m=175,ext=150):
    A,u,L=U(rw[a],rw[b]);n=np.array([-u[1],u[0]])
    if (toward-(A+u*L/2))@n<0:n=-n
    o=off_m*SC;e=ext*SC
    p1=A-u*e+n*o;p2=A+u*(L+e)+n*o
    return A,u,L,n,p1,p2
for key,(a,b,nm) in {'N':('14L','32R','norte'),'S':('14R','32L','sur')}.items():
    A,u,L,n,p1,p2=parallel(key,a,b)
    par[key]=(p1,p2)
    taxi.append({'id':'TWY-'+key,'name':'Paralela '+nm+' (ref.)','w':25,'pts':[[round(p1[0]),round(p1[1])],[round(p2[0]),round(p2[1])]]})
    # salidas
    for k,al in enumerate([450,1200,2000,2800,3450],1):
        c=A+u*al*SC;ex=c+n*175*SC;ed=c+n*22*SC
        taxi.append({'id':f'EX-{key}{k}','name':f'Salida {key}{k} (ref.)','w':23,'pts':[[round(ed[0]),round(ed[1])],[round(ex[0]),round(ex[1])]]})
    # enlaces a umbrales
    for end,(th,sg) in enumerate([(A,-1),(A+u*L,1)]):
        pe=p1 if end==0 else p2
        taxi.append({'id':f'TH-{key}{end}','name':f'Enlace umbral {key}{end+1} (ref.)','w':23,'pts':[[round(pe[0]),round(pe[1])],[round(th[0]+n[0]*22*SC),round(th[1]+n[1]*22*SC)]]})
def closest_on(seg,p):
    a,b=np.array(seg[0]),np.array(seg[1]);d=b-a;t=max(0,min(1,((p-a)@d)/(d@d)));return a+d*t
def nearest_par(p):
    best=None
    for k,seg in par.items():
        q=closest_on(seg,p);dd=np.linalg.norm(q-p)
        if best is None or dd<best[0]:best=(dd,q,k)
    return best
n_l=0;lanes=[]
for nm,ids in rows.items():
    ids=[i for i in ids if i in pos]
    if len(ids)<3:continue
    c,d,pmin,pmax,nz=fitrow(ids)
    nz_perp=nz-(nz@d)*d
    if np.linalg.norm(nz_perp)<1e-6:nz_perp=np.array([-d[1],d[0]])
    nv=nz_perp/np.linalg.norm(nz_perp)       # lado del morro
    tail=-nv
    off=78*SC;ext=70*SC
    a=c+d*(pmin-ext)+tail*off;b=c+d*(pmax+ext)+tail*off
    n_l+=1
    taxi.append({'id':f'LN-{n_l}','name':'Plataforma · '+nm,'w':23,'pts':[[round(a[0]),round(a[1])],[round(b[0]),round(b[1])]]})
    lanes.append((n_l,a,b,c))
    # edificios (lado del morro)
    if nm in terminal_rows or nm in cargo_rows:
        depth=(48 if nm in terminal_rows else 60)*SC;gap=30*SC
        p=[c+d*(pmin-35*SC)+nv*gap,c+d*(pmax+35*SC)+nv*gap,c+d*(pmax+35*SC)+nv*(gap+depth),c+d*(pmin-35*SC)+nv*(gap+depth)]
        blds.append({'id':f'B-{len(blds)+1}','name':(terminal_rows.get(nm)or cargo_rows[nm]),'kind':'term' if nm in terminal_rows else 'cargo','pts':[[round(x),round(y)] for x,y in p]})
# T2: bloque entre las dos columnas
a=[P(i) for i in rows['T2 (F1–F5)']];b=[P(i) for i in rows['T2 (F6–F10)']]
allp=np.array(a+b);c=allp.mean(0);u,s,vt=np.linalg.svd(allp-c);d=vt[0];nrm=np.array([-d[1],d[0]])
pr=(allp-c)@d;pn=(allp-c)@nrm
ca=np.mean([(x-c)@nrm for x in a]);cb=np.mean([(x-c)@nrm for x in b])
lo,hi=sorted([ca,cb]);lo+=40*SC;hi-=40*SC
if hi>lo:
    p=[c+d*(pr.min()-20*SC)+nrm*lo,c+d*(pr.max()+20*SC)+nrm*lo,c+d*(pr.max()+20*SC)+nrm*hi,c+d*(pr.min()-20*SC)+nrm*hi]
    blds.append({'id':f'B-{len(blds)+1}','name':'Terminal 2 · Puente aéreo','kind':'term','pts':[[round(x),round(y)] for x,y in p]})
# Terminal 1 edificio principal: une extremo oeste del espigón norte con el arranque del muelle sur
n_pts=np.array([P(i) for i in rows['Espigón norte'][:3]]).mean(0);s_pts=np.array([P(i) for i in rows['Espigón sur (arriba)'][-3:]]).mean(0)
mid=(n_pts+s_pts)/2;ax=(s_pts-n_pts);L=np.linalg.norm(ax);ax/=L;px=np.array([-ax[1],ax[0]])
w2=70*SC;l2=min(L*0.5,260*SC)
p=[mid-ax*l2-px*w2,mid+ax*l2-px*w2,mid+ax*l2+px*w2,mid-ax*l2+px*w2]
blds.append({'id':f'B-{len(blds)+1}','name':'Terminal 1 · Edificio principal (aprox.)','kind':'term','pts':[[round(x),round(y)] for x,y in p]})
# hangar mantenimiento
g=np.array([P(i) for i in ['G1','G2','G3'] if i in pos]);c=g.mean(0)
blds.append({'id':f'B-{len(blds)+1}','name':'Hangares / Mantenimiento (aprox.)','kind':'hang','pts':[[round(c[0]-90*SC),round(c[1]+60*SC)],[round(c[0]+90*SC),round(c[1]+60*SC)],[round(c[0]+90*SC),round(c[1]+110*SC)],[round(c[0]-90*SC),round(c[1]+110*SC)]]})

def seg_inter(p1,p2,p3,p4):
    def ccw(a,b,c):return (c[1]-a[1])*(b[0]-a[0])>(b[1]-a[1])*(c[0]-a[0])
    return ccw(p1,p3,p4)!=ccw(p2,p3,p4) and ccw(p1,p2,p3)!=ccw(p1,p2,p4)
def inpoly(pt,poly):
    x,y=pt;ins=False;n=len(poly)
    for i in range(n):
        x1,y1=poly[i];x2,y2=poly[(i+1)%n]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1:ins=not ins
    return ins
stand_pts=[P(i) for i in pos if not re.match(r'E15[A-D]$',i)]
def seg_ok(a,b):
    for bd in blds:
        poly=bd['pts'];n=len(poly)
        if inpoly(((a[0]+b[0])/2,(a[1]+b[1])/2),poly):return False
        for i in range(n):
            if seg_inter(a,b,poly[i],poly[(i+1)%n]):return False
    d=b-a;L2=d@d
    for p in stand_pts:
        t=max(0,min(1,((p-a)@d)/L2));q=a+d*t
        if np.linalg.norm(q-p)<62:return False
    return True
for n_l,a,b,c in lanes:
    cands=[]
    for tag,e in (('a',a),('b',b),('m',c if False else (a+b)/2)):
        for k,seg in par.items():
            q=closest_on(seg,e);dd=np.linalg.norm(q-e)
            if dd<1800 and seg_ok(e,q):cands.append((dd,tag,e,q))
    cands.sort(key=lambda x:x[0]);used=[]
    for dd,tag,e,q in cands:
        if len(used)>=2:break
        if any(np.linalg.norm(q-u)<700 for u in used):continue
        used.append(q)
        taxi.append({'id':f'LK-{n_l}{tag}','name':f'Enlace {n_l}{tag} (ref.)','w':23,'pts':[[round(e[0]),round(e[1])],[round(q[0]),round(q[1])]]})
    if not used:print('lane sin enlace',n_l)

json.dump({'taxi':taxi,'blds':blds},open('net.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(taxi),'calles',len(blds),'edificios');print([b['name'] for b in blds])
