import re,math,json,numpy as np
def dms(s):
    m=re.match(r'(\d+) (\d+) ([\d.]+) ([NSEW])',s.strip());d,mi,se,h=m.groups()
    v=int(d)+int(mi)/60+float(se)/3600
    return -v if h in'SW' else v
st={}
for l in open('stands.csv'):
    i,a,b=l.strip().split(',');st[i]=(dms(a),dms(b))
sch=json.load(open('schem.json'));pos=json.load(open('pos.json'))
LAT0,LON0=4.70,-74.14;S=2.0
KX=111320*math.cos(math.radians(LAT0));KY=110574
# bounds
RW={'14L':('04 42 48.21 N','074 09 07.42 W'),'32R':('04 41 33.74 N','074 07 29.01 W'),'14R':('04 42 37.78 N','074 10 08.97 W'),'32L':('04 41 23.28 N','074 08 30.60 W')}
RWc={k:(dms(a),dms(b)) for k,(a,b)in RW.items()}
def en(lat,lon):return((lon-LON0)*KX,(lat-LAT0)*KY)
allp=[en(*v) for v in list(st.values())+list(RWc.values())]
EMIN=min(p[0] for p in allp)-450;EMAX=max(p[0] for p in allp)+450
NMIN=min(p[1] for p in allp)-450;NMAX=max(p[1] for p in allp)+450
def world(lat,lon):
    e,n=en(lat,lon);return((e-EMIN)*S,(NMAX-n)*S)
WW=round((EMAX-EMIN)*S);HH=round((NMAX-NMIN)*S)
groups={'espin_norte':[i for i in sch if i.isdigit() and 26<=int(i)<=61],
 'norte':[i for i in sch if i.isdigit() and 11<=int(i)<=24],
 'sur':[i for i in sch if i.isdigit() and 71<=int(i)<=89],
 'rem_sur':[i for i in sch if i.isdigit() and 101<=int(i)<=107],
 'carga':[i for i in sch if i.startswith('E')],
 't2':[i for i in sch if re.match(r'F\d+',i)],
 'rem_norte':[i for i in sch if i.isdigit() and 62<=int(i)<=68],
 'manto':[i for i in sch if i.startswith('G')]}
def fit(ids,allow_mirror=True):
    ids=[i for i in ids if i in st]
    z=np.array([complex(sch[i]['x'],sch[i]['y']) for i in ids])
    w=np.array([complex(*world(*st[i])) for i in ids])
    best=None
    for mir in ([False,True] if allow_mirror else [False]):
        zz=np.conj(z) if mir else z
        zc=zz-zz.mean();wc=w-w.mean()
        a=(np.conj(zc)@wc)/(np.conj(zc)@zc)
        b=w.mean()-a*zz.mean()
        res=np.abs(a*zz+b-w);r=res.mean()
        if best is None or r<best[0]:best=(r,mir,a,b,res.max())
    return best
geo={}
fits={}
for g,ids in groups.items():
    kn=[i for i in ids if i in st]
    if len(kn)<2:
        print(g,'too few',kn);continue
    r,mir,a,b,mx=fit(ids);fits[g]=(mir,a,b)
    print(g,len(kn),'mirror' if mir else 'rigid','scale(m/unit)=%.3f'%(abs(a)/S),'rot=%.1f'%math.degrees(np.angle(a)),'meanres(m)=%.0f max=%.0f'%(r/S,mx/S))

# --- posiciones ---
avgrot=36.5
rotphi={}
for g,(mir,a,b) in fits.items():rotphi[g]=(mir,math.degrees(np.angle(a)))
rotphi['carga']=(False,avgrot)
# validar ajuste t2 sobre 62
mir,a,b=fits['t2']
z=complex(sch['62']['x'],sch['62']['y']);w=a*z+b
print('check 62 est',[round(v/S) for v in (w.real,w.imag)],'real',[round(v/S) for v in world(*st['62'])],'err m',abs(w-complex(*world(*st['62'])))/S)
grp_of={}
for g,ids in groups.items():
    for i in ids:grp_of[i]=g
out={}
def place(i,xy,rot,est):
    out[i]={'x':xy[0],'y':xy[1],'rot':rot%360,'est':est}
for i in sch:
    g=grp_of.get(i)
    r=sch[i]['rot']
    if i in st:
        x,y=world(*st[i]);est=False
        mir,phi=rotphi.get(g,(False,avgrot))
    else:
        if g=='rem_norte':fg='t2'
        elif g=='manto':fg='manto'
        else:print('sin fit',i);continue
        mir_,a,b=fits[fg];zz=complex(sch[i]['x'],sch[i]['y']);zz=zz.conjugate() if mir_ else zz
        if fg=='t2':
            z62=complex(sch['62']['x'],sch['62']['y']);b=complex(*world(*st['62']))-a*z62
        w=a*zz+b;x,y=w.real,w.imag;est=True
        mir,phi=(mir_,math.degrees(np.angle(a)))
    rot=(phi-r+180) if mir else (r+phi)
    place(i,(x,y),rot,est)
print('missing',[i for i in sch if i not in out])
# relajación (separar solapadas)
ids=list(out);MIN=60.0;MAXD=40.0
orig={i:(out[i]['x'],out[i]['y']) for i in ids}
for it in range(80):
    moved=False
    for ai in range(len(ids)):
        for bi in range(ai+1,len(ids)):
            A,B=out[ids[ai]],out[ids[bi]]
            dx,dy=B['x']-A['x'],B['y']-A['y'];d=math.hypot(dx,dy)
            if d<MIN:
                if d<1e-6:
                    ang=math.radians(A['rot']+90);dx,dy=math.sin(ang),-math.cos(ang);d=1
                push=(MIN-d)/2*0.6
                ux,uy=dx/d,dy/d
                for P_,sg in ((A,-1),(B,1)):
                    nx,ny=P_['x']+sg*ux*push,P_['y']+sg*uy*push
                    i_=ids[ai] if P_ is A else ids[bi]
                    ox,oy=orig[i_]
                    dd=math.hypot(nx-ox,ny-oy)
                    if dd>MAXD:nx,ny=ox+(nx-ox)*MAXD/dd,oy+(ny-oy)*MAXD/dd
                    P_['x'],P_['y']=nx,ny
                moved=True
    if not moved:break
left=0
for ai in range(len(ids)):
    for bi in range(ai+1,len(ids)):
        A,B=out[ids[ai]],out[ids[bi]]
        if math.hypot(A['x']-B['x'],A['y']-B['y'])<MIN-6:left+=1
print('pares aún cercanos',left,'iter',it)
for i in out:
    out[i]['x']=round(out[i]['x']);out[i]['y']=round(out[i]['y']);out[i]['rot']=round(out[i]['rot'])
    out[i]['moved']=bool(math.hypot(out[i]['x']-orig[i][0],out[i]['y']-orig[i][1])>2)
# pistas
rw={}
for k,v in RWc.items():rw[k]=[round(c) for c in world(*v)]
# calles paralelas referenciales
def vec(a,b):
    return (b[0]-a[0],b[1]-a[1])
def para(thr_a,thr_b,off_m,ext_m,toward):
    ax,ay=world(*RWc[thr_a]);bx,by=world(*RWc[thr_b])
    dx,dy=bx-ax,by-ay;L=math.hypot(dx,dy);ux,uy=dx/L,dy/L
    nx,ny=-uy,ux
    # elegir lado hacia 'toward'
    mx,my=(ax+bx)/2,(ay+by)/2
    if (toward[0]-mx)*nx+(toward[1]-my)*ny<0:nx,ny=-nx,-ny
    o=off_m*S;e=ext_m*S
    p1=(ax-ux*e+nx*o,ay-uy*e+ny*o);p2=(bx+ux*e+nx*o,by+uy*e+ny*o)
    return [[round(p1[0]),round(p1[1])],[round(p2[0]),round(p2[1])]]
cx=sum(out[i]['x'] for i in out if i.isdigit() and 26<=int(i)<=61)/34
cy=sum(out[i]['y'] for i in out if i.isdigit() and 26<=int(i)<=61)/34
taxi=[{'id':'TWY-N','name':'Paralela norte (ref.)','w':25,'pts':para('14L','32R',175,150,(cx,cy))},
      {'id':'TWY-S','name':'Paralela sur (ref.)','w':25,'pts':para('14R','32L',175,150,(cx,cy))}]
# SPOT
spot_raw="""1,04 41 36.763 N,074 07 49.073 W
1A,04 41 39.478 N,074 07 52.660 W
2,04 41 42.189 N,074 07 56.285 W
2B,04 41 41.033 N,074 07 59.402 W
2C,04 41 38.368 N,074 08 01.401 W
3,04 41 46.409 N,074 08 01.863 W
4,04 41 51.504 N,074 08 08.564 W
5,04 41 25.912 N,074 07 34.700 W
7,04 41 49.270 N,074 08 09.885 W
9,04 41 51.712 N,074 08 13.107 W
10,04 41 52.233 N,074 08 13.796 W
11,04 41 54.551 N,074 08 16.873 W
12,04 41 55.664 N,074 08 18.339 W
13,04 41 57.977 N,074 08 21.401 W
14,04 42 00.001 N,074 08 24.082 W
15,04 42 03.501 N,074 08 28.703 W
16,04 42 04.813 N,074 08 30.444 W
17,04 42 07.345 N,074 08 36.462 W
23,04 42 10.590 N,074 08 38.402 W
24,04 42 06.627 N,074 08 41.381 W
25,04 42 05.176 N,074 08 42.478 W
26,04 42 01.032 N,074 08 41.738 W
27,04 41 58.250 N,074 08 38.049 W
28,04 41 57.862 N,074 08 38.724 W
29,04 41 59.888 N,074 08 42.590 W
30,04 41 57.108 N,074 08 38.911 W
31,04 41 59.547 N,074 08 46.707 W
32,04 41 56.448 N,074 08 49.044 W
33,04 41 52.312 N,074 08 46.659 W
34,04 41 49.074 N,074 08 43.289 W
35,04 41 47.664 N,074 08 40.532 W
36,04 41 53.258 N,074 08 51.431 W
37,04 41 35.206 N,074 08 33.462 W
38,04 41 31.100 N,074 08 28.027 W
39,04 41 24.653 N,074 08 16.167 W
40,04 41 20.267 N,074 08 10.377 W
41,04 41 16.884 N,074 08 05.901 W"""
spots=[]
for l in spot_raw.split('\n'):
    i,a,b=l.split(',');x,y=world(dms(a),dms(b));spots.append({'id':i,'x':round(x),'y':round(y)})
geo={'W':WW,'H':HH,'S':S,'lat0':LAT0,'lon0':LON0,'EMIN':EMIN,'NMAX':NMAX,'KX':KX,'KY':KY,
 'pos':out,'rw':rw,'taxi':taxi,'spots':spots}
json.dump(geo,open('geo.json','w'),separators=(',',':'))
print('W,H',WW,HH,'bytes',len(json.dumps(geo)))
print('runways',rw);print(taxi)
