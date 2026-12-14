import json,math,numpy as np
from matplotlib.path import Path
from scipy import ndimage
from skimage import measure
geo=json.load(open('geo.json'));SC=geo['S']
d=json.load(open('t1_sq.json'));P=np.array(d['orig'],float);TH=d['th']
def rot(A,a):
    c,s=math.cos(math.radians(a)),math.sin(math.radians(a))
    return np.column_stack([A[:,0]*c+A[:,1]*s,-A[:,0]*s+A[:,1]*c])
Q=rot(P,TH)
CELL=1.5*SC
pad=8*CELL
x0,y0=Q[:,0].min()-pad,Q[:,1].min()-pad
nx=int((Q[:,0].max()+pad-x0)/CELL)+1;ny=int((Q[:,1].max()+pad-y0)/CELL)+1
xs=x0+(np.arange(nx)+.5)*CELL;ys=y0+(np.arange(ny)+.5)*CELL
X,Y=np.meshgrid(xs,ys)
mask=Path(Q).contains_points(np.column_stack([X.ravel(),Y.ravel()])).reshape(ny,nx)
k=lambda n:np.ones((n,n),bool)
m=ndimage.binary_opening(mask,k(15))      # fuera pasarelas (<22 m de ancho)
m=ndimage.binary_closing(m,k(11))
lab,n=ndimage.label(m)
if n>1:
    sz=ndimage.sum(m,lab,range(1,n+1));m=(lab==(np.argmax(sz)+1))
m=ndimage.binary_fill_holes(m)
print('celdas %d -> %d (%.0f%%)'%(mask.sum(),m.sum(),100*m.sum()/mask.sum()))
c=sorted(measure.find_contours(m.astype(float),.5),key=len,reverse=True)[0]
C=np.column_stack([x0+(c[:,1]+.5)*CELL,y0+(c[:,0]+.5)*CELL])
def dp(pts,tol):
    if len(pts)<3:return pts
    a,b=pts[0],pts[-1];d=b-a;L=d@d
    mx,idx=0,0
    for i in range(1,len(pts)-1):
        p=pts[i];t=max(0,min(1,((p-a)@d)/L)) if L else 0
        dist=np.linalg.norm(p-(a+d*t))
        if dist>mx:mx,idx=dist,i
    if mx>tol:return np.vstack([dp(pts[:idx+1],tol)[:-1],dp(pts[idx:],tol)])
    return np.array([pts[0],pts[-1]])
S=rot(dp(C,2.2*SC),-TH)
if np.allclose(S[0],S[-1]):S=S[:-1]
print('contorno simplificado',len(S))
def squarify(A,th,tolang=26,iters=140):
    Qa=rot(A,th);n=len(Qa);kinds=[]
    for i in range(n):
        a,b=Qa[i],Qa[(i+1)%n];dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy)
        if L<1:kinds.append('s');continue
        ang=abs(math.degrees(math.atan2(dy,dx)))%180
        kinds.append('h' if (ang<tolang or ang>180-tolang) else 'v' if abs(ang-90)<tolang else 'd')
    for _ in range(iters):
        for i in range(n):
            j=(i+1)%n
            if kinds[i]=='h':mm=(Qa[i][1]+Qa[j][1])/2;Qa[i][1]=Qa[j][1]=mm
            elif kinds[i]=='v':mm=(Qa[i][0]+Qa[j][0])/2;Qa[i][0]=Qa[j][0]=mm
    return rot(Qa,-th),kinds
R,kinds=squarify(S,TH)
print('aristas rectas %d de %d'%(sum(1 for x in kinds if x in 'hv'),len(kinds)))
def merge(A,minlen=3.0*SC):
    A=[list(p) for p in A]
    changed=True
    while changed and len(A)>12:
        changed=False;n=len(A)
        for i in range(n):
            a,b=A[i],A[(i+1)%n]
            if math.hypot(b[0]-a[0],b[1]-a[1])<minlen:
                mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2
                A[i]=[mx,my];A.pop((i+1)%n if i+1<n else 0);changed=True;break
    res=[];n=len(A)
    for i in range(n):
        a,b,c2=A[(i-1)%n],A[i],A[(i+1)%n]
        v1=(b[0]-a[0],b[1]-a[1]);v2=(c2[0]-b[0],c2[1]-b[1])
        l1=math.hypot(*v1);l2=math.hypot(*v2)
        if l1<1e-9 or l2<1e-9:continue
        if abs(v1[0]*v2[1]-v1[1]*v2[0])/(l1*l2)<0.03 and (v1[0]*v2[0]+v1[1]*v2[1])>0:continue
        res.append(b)
    return res
F=merge(R)
print('puntos finales',len(F))
dev=[];Pl=Path(P)
for p in F:dev.append(min(np.linalg.norm(np.array(p)-q) for q in P))
print('desvio al contorno real: p50 %.1f m, max %.1f m'%(np.percentile(dev,50)/SC,max(dev)/SC))
json.dump([[round(x),round(y)] for x,y in F],open('t1_block.json','w'))
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
fig,ax=plt.subplots(figsize=(10,7))
ax.fill(list(P[:,0])+[P[0,0]],list(P[:,1])+[P[0,1]],alpha=.35,c='#94a3b8',label='OSM original (con pasarelas)')
A=np.array(F)
ax.fill(list(A[:,0])+[A[0,0]],list(A[:,1])+[A[0,1]],alpha=.45,c='#0ea5e9',label='Cuadriculado (%d pts)'%len(F))
ax.plot(list(A[:,0])+[A[0,0]],list(A[:,1])+[A[0,1]],c='#0369a1',lw=2)
ax.scatter(A[:,0],A[:,1],s=12,c='#dc2626')
ax.set_aspect('equal');ax.invert_yaxis();ax.legend(loc='upper right');ax.axis('off')
plt.tight_layout();plt.savefig('/tmp/claude-0/-home-claude/cb7d6f04-3c34-5e23-b914-34eb56388aeb/scratchpad/sq3.png',dpi=80)
