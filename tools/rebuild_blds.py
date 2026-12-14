import json,math,numpy as np
geo=json.load(open('geo.json'));SC=geo['S']
net=json.load(open('net.json'))
block=json.load(open('t1_block.json'))
def rot(A,a):
    c,s=math.cos(math.radians(a)),math.sin(math.radians(a))
    return np.column_stack([A[:,0]*c+A[:,1]*s,-A[:,0]*s+A[:,1]*c])
def dom(A):
    hist={}
    for i in range(len(A)):
        d=A[(i+1)%len(A)]-A[i];L=np.linalg.norm(d)
        if L<3:continue
        hist[round(math.degrees(math.atan2(d[1],d[0]))%90*2)/2]=hist.get(round(math.degrees(math.atan2(d[1],d[0]))%90*2)/2,0)+L
    bk,bv=0,-1
    for k in np.arange(0,90,.5):
        v=sum(w for kk,w in hist.items() if min(abs(kk-k),90-abs(kk-k))<=2)
        if v>bv:bv,bk=v,k
    return bk
def squarify(A,tolang=22,iters=120):
    th=dom(A);Q=rot(A,th);n=len(Q);kinds=[]
    for i in range(n):
        a,b=Q[i],Q[(i+1)%n];dx,dy=b[0]-a[0],b[1]-a[1];L=math.hypot(dx,dy)
        if L<1:kinds.append('s');continue
        ang=abs(math.degrees(math.atan2(dy,dx)))%180
        kinds.append('h' if (ang<tolang or ang>180-tolang) else 'v' if abs(ang-90)<tolang else 'd')
    for _ in range(iters):
        for i in range(n):
            j=(i+1)%n
            if kinds[i]=='h':m=(Q[i][1]+Q[j][1])/2;Q[i][1]=Q[j][1]=m
            elif kinds[i]=='v':m=(Q[i][0]+Q[j][0])/2;Q[i][0]=Q[j][0]=m
    return rot(Q,-th)
def clean(A,minlen=2.5*SC):
    A=[list(p) for p in A];ch=True
    while ch and len(A)>5:
        ch=False
        for i in range(len(A)):
            a,b=A[i],A[(i+1)%len(A)]
            if math.hypot(b[0]-a[0],b[1]-a[1])<minlen:
                A[i]=[(a[0]+b[0])/2,(a[1]+b[1])/2];A.pop((i+1)%len(A) if i+1<len(A) else 0);ch=True;break
    res=[];n=len(A)
    for i in range(n):
        a,b,c=A[(i-1)%n],A[i],A[(i+1)%n]
        v1=(b[0]-a[0],b[1]-a[1]);v2=(c[0]-b[0],c[1]-b[1])
        l1=math.hypot(*v1);l2=math.hypot(*v2)
        if l1<1e-9 or l2<1e-9:continue
        if abs(v1[0]*v2[1]-v1[1]*v2[0])/(l1*l2)<0.03 and v1[0]*v2[0]+v1[1]*v2[1]>0:continue
        res.append(b)
    return res
nsq=0
for b in net['blds']:
    if b['name']=='Terminal T1':
        b['pts']=block;b['kind']='term';nsq+=1;continue
    A=np.array(b['pts'],float)
    if len(A)<4:continue
    R=squarify(A)
    dev=max(np.linalg.norm(R[i]-A[i]) for i in range(len(A)))/SC
    if dev>5:continue
    F=clean(R)
    if len(F)<3:continue
    b['pts']=[[round(x),round(y)] for x,y in F];nsq+=1
net['v']=4
json.dump(net,open('net.json','w'),ensure_ascii=False,separators=(',',':'))
print('edificios ajustados',nsq,'de',len(net['blds']),'| puntos totales',sum(len(b['pts']) for b in net['blds']))
import os;print('bytes',os.path.getsize('net.json'))
