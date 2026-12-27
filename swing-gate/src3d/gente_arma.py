"""Arma swing-gate/sg3d-gente.js: personas y perro de la ventana 3D.
Datos libres (CC0): MakeHuman, en el paquete de npm «ara3d-data» 1.4.0, y el perro de Quaternius (repositorio
mintdotgg/free-low-poly-models). Las poses (caminar, llevar maleta, estar de pie y sentarse) se calculan aquí.
Uso: python3 -I gente_arma.py <carpeta assets de ara3d-data> <perro.glb> ../sg3d-gente.js [ids]     (numpy, scipy, pillow, fast-simplification)
Con [ids] (por ejemplo «sen») solo se rehacen esas personas y el resto del archivo queda igual; el perro puede ser «-»."""
import gzip,struct,json,sys,io,base64
import numpy as np
from PIL import Image,ImageFilter
from scipy.spatial import cKDTree
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
import fast_simplification
A=sys.argv[1].rstrip('/')+'/';PERRO=sys.argv[2];SAL=sys.argv[3]
TY={'Uint32Array':'<u4','Float32Array':'<f4','Uint8Array':'u1','Uint16Array':'<u2'}
def lee(f):
    b=gzip.decompress(open(A+f,'rb').read());n=struct.unpack('<I',b[4:8])[0];h=json.loads(b[8:8+n]);base=(8+n+3)//4*4
    return h['meta'],{a['name']:np.frombuffer(b,TY[a['type']],a['length'],base+a['offset']) for a in h['arrays']}
CAT=json.load(open(A+'catalog.json'));BM,BA=lee('base.pack');TM,TA=lee('targets.pack')
V0=BA['positions'].reshape(-1,3).astype(float);NV=len(V0)
def objetivo(k):
    o,c,s=TM['targets'][k];D=np.zeros((NV,3))
    if c:
        ix=np.cumsum(TA['idx'][o:o+c].astype(np.int64))&65535
        for j,e in enumerate('xyz'):
            v=TA[e+'lo'][o:o+c].astype(np.int64)|TA[e+'hi'][o:o+c].astype(np.int64)<<8;v=np.cumsum(v)&65535;D[ix,j]=np.where(v>32767,v-65536,v)*s
    return D
# pesos de cada vértice de la base sobre los huesos que se usan
BONES=BM['bones'];IB={b['name']:i for i,b in enumerate(BONES)};PAD=[IB.get(b['parent'],-1) if b['parent'] else -1 for b in BONES]
USO=['root','spine05','spine04','spine03','spine02','spine01','neck01','head']+[x+s for s in ('.L','.R') for x in ('clavicle','shoulder01','upperarm01','upperarm02','lowerarm01','lowerarm02','wrist','upperleg01','upperleg02','lowerleg01','lowerleg02','foot')]
IU={n:i for i,n in enumerate(USO)};NB=len(USO)
def sube(i):
    while BONES[i]['name'] not in IU:i=PAD[i]
    return IU[BONES[i]['name']]
MAPA=np.array([sube(i) for i in range(len(BONES))]);W0=np.zeros((NV,NB));f=np.repeat(np.arange(NV),np.diff(BA['wOff'].astype(int)));np.add.at(W0,(f,MAPA[BA['wBone']]),BA['wVal'])
PU=[-1]*NB
for n,i in IU.items():
    p=PAD[IB[n]]
    PU[i]=-1 if p<0 else sube(p)
ORD=sorted(range(NB),key=lambda i:(lambda d:d)(sum(1 for _ in iter(lambda s=[i]:(s.__setitem__(0,PU[s[0]]) or s[0]),-1))))
def ropa(f,V):
    m,a=lee(f);r=a['refs'].reshape(-1,3).astype(int);w=a['weights'].reshape(-1,3);esc=np.array([abs(V[x[0]][e]-V[x[1]][e])/x[2] if x else np.nan for e,x in enumerate(m.get('scale') or [None]*3)],float);esc=np.where(np.isnan(esc),np.nanmean(esc) if (esc==esc).any() else 1,esc)
    P=(V[r]*w[...,None]).sum(1)+a['offsets'].reshape(-1,3)*esc;B=(W0[r]*np.abs(w)[...,None]).sum(1);B/=np.maximum(B.sum(1,keepdims=True),1e-9)
    fs=a['faceSizes'].astype(int);o=np.r_[0,np.cumsum(fs)];T=[];U=[]
    for n in np.unique(fs):
        i=o[:-1][fs==n]
        for k in range(1,n-1):T.append(np.stack([i,i+k,i+k+1],1))
    T=np.concatenate(T);return dict(P=P,B=B,r=r,w=w,F=a['faceVerts'].astype(int)[T],U=a['faceUVs'].astype(int)[T],uv=a['uvs'].reshape(-1,2).astype(float),borra=set(a['deleteVerts'].astype(int).tolist()))
def normales(q):
    P,F=q['P'],q['F'];n=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);N=np.zeros_like(P);[np.add.at(N,F[:,c],n) for c in range(3)];return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def mete(q,t,mar=.07):
    """hunde la piel que asoma por encima de la tela"""
    F=t['F'];g=t['P'][F];n=np.cross(g[:,1]-g[:,0],g[:,2]-g[:,0]);n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);w=np.array([[1,1,1],[4,1,1],[1,4,1],[1,1,4]])/np.array([[3],[6],[6],[6]]);C=np.einsum('kc,fcd->kfd',w,g).reshape(-1,3);K=cKDTree(C)
    for _ in range(3):
        d,i=K.query(q['P'],k=6);N=n[i%len(F)];e=q['P'][:,None]-C[i];a=(e*N).sum(2);la=np.linalg.norm(e-a[...,None]*N,axis=2);ok=(la<.28)&(np.abs(a)<.35)&(q['B'][:,IU['head']]<.3)[:,None]&((normales(q)[:,None]*N).sum(2)>.1);x=np.where(ok,a+mar,0);j=x.argmax(1);m=np.clip(x.max(1),0,.3);q['P']=q['P']-m[:,None]*N[np.arange(len(j)),j]
def corta(P,F,U,B,s):
    """recorta la malla por donde s cambia de signo, para que el borde quede parejo"""
    P=list(P);B=list(B);s=list(s);U=dict();out=[];me={}
    def md(a,b):
        k=(min(a,b),max(a,b))
        if k not in me:
            t=s[a]/(s[a]-s[b]);me[k]=len(P);P.append(P[a]+t*(P[b]-P[a]));B.append(B[a]+t*(B[b]-B[a]));s.append(0)
        return me[k]
    for f in F.tolist():
        pol=[]
        for a,b in zip(f,f[1:]+f[:1]):
            if s[a]>=0:pol.append(a)
            if (s[a]>=0)!=(s[b]>=0):pol.append(md(a,b))
        out+=[[pol[0],pol[k],pol[k+1]] for k in range(1,len(pol)-1)]
    return np.array(P),np.array(out),np.array(B)
def quita(q,borra,hunde=0,corte=2):
    if not borra:return
    z=np.isin(q['r'],np.fromiter(borra,int));g=(z*np.abs(q['w'])).sum(1)>.5;q['P']=q['P']-hunde*z.any(1)[:,None]*normales(q);k=~(g[q['F']].sum(1)>=corte);q['F']=q['F'][k];q['U']=q['U'][k]
def simple(q,n):
    """menos triángulos; cada cara nueva toma la textura del triángulo original más cercano, así no se cruzan las costuras"""
    p,f=fast_simplification.simplify(q['P'].astype('f4'),q['F'].astype('i4'),target_count=n,agg=4);p=p.astype(float);i=cKDTree(q['P']).query(p)[1]
    G=q['P'][q['F']];nG=np.cross(G[:,1]-G[:,0],G[:,2]-G[:,0]);nG/=np.maximum(np.linalg.norm(nG,axis=1,keepdims=True),1e-9);c=p[f];nc=np.cross(c[:,1]-c[:,0],c[:,2]-c[:,0]);nc/=np.maximum(np.linalg.norm(nc,axis=1,keepdims=True),1e-9)
    k=cKDTree(np.c_[G.mean(1),nG*.3]).query(np.c_[c.mean(1),nc*.3])[1];A0,B0,C0=G[k,0],G[k,1],G[k,2];e1,e2=B0-A0,C0-A0;d11,d12,d22=(e1*e1).sum(1),(e1*e2).sum(1),(e2*e2).sum(1);de=np.maximum(d11*d22-d12**2,1e-12);uv=q['uv'][q['U'][k]];U=[]
    for m in range(3):
        v=c[:,m]-A0;a=(v*e1).sum(1);b=(v*e2).sum(1);x=np.clip((d22*a-d12*b)/de,-2,3)[:,None];y=np.clip((d11*b-d12*a)/de,-2,3)[:,None];U.append(uv[:,0]+x*(uv[:,1]-uv[:,0])+y*(uv[:,2]-uv[:,0]))
    U=np.clip(np.stack(U,1).reshape(-1,2),0,1);v=f.reshape(-1);n_=np.bincount(v,minlength=len(p));m=np.stack([np.bincount(v,U[:,c],len(p)) for c in (0,1)],1)/np.maximum(n_,1)[:,None];d=np.abs(U-m[v]).max(1);mx=np.zeros(len(p));np.maximum.at(mx,v,d);U=np.where((mx[v]<.04)[:,None],m[v],np.round(U,2)) # une las esquinas que caen en la misma pieza
    u,inv=np.unique(np.round(np.clip(U,0,1),3),axis=0,return_inverse=True);return dict(q,P=p,B=q['B'][i],F=f,U=inv.reshape(-1,3),uv=u,r=q['r'][i],w=q['w'][i])
def piezas(q):
    n=len(q['P']);F=q['F'];g=coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),(n,n));return connected_components(g,False)[1]
def rec(im,c):
    return im.resize(c,Image.LANCZOS)
def abre(n):return Image.open(A+'textures/'+n)
def teñir(im,col,suave=1.):
    """deja la tela en gris y la pinta; conserva pliegues y costuras"""
    g=np.asarray(im.convert('L')).astype(float);g=g/max(1,np.percentile(g,85));g=np.clip(g**suave,0,1.15)[...,None];return Image.fromarray(np.clip(g*np.array(col),0,255).astype('uint8'))
S=1024
def persona(id,sexo,etnia,alto,peso,traje,pelo,cpelo,zap,piel,**o):
    V=V0.copy()
    for e,k in etnia.items():V+=k*objetivo(f'macrodetails/{e}-{sexo}-{o.get("edad","young")}')
    V+=objetivo(f'macrodetails/universal-{sexo}-young-averagemuscle-averageweight')
    if peso:V+=abs(peso)*objetivo(f'macrodetails/universal-{sexo}-young-averagemuscle-{"maxweight" if peso>0 else "minweight"}')
    if alto:V+=abs(alto)*objetivo(f'macrodetails/height/{sexo}-young-averagemuscle-averageweight-{"maxheight" if alto>0 else "minheight"}')
    V+=.6*objetivo(f'macrodetails/proportions/{sexo}-young-averagemuscle-averageweight-idealproportions')
    J=lambda b,e:V[np.array(BM['joints'][BONES[IB[b]][e]])].mean(0);H=np.array([J(n,'head') for n in USO])
    cu=ropa('proxies/body_male1591.pack' if sexo=='male' else 'proxies/body_female1605.pack',V);tr=ropa(f'proxies/outfit_{traje}.pack',V);za=ropa(f'proxies/shoes_{zap}.pack',V);oj=ropa('proxies/eyes_low-poly.pack',V)
    quita(cu,tr['borra']|za['borra'],0,3);tr['P']=tr['P']+.02*normales(tr);mete(cu,tr);mete(cu,za,.05)
    if len(tr['F'])>9000:tr=simple(tr,9000)
    za=simple(za,520)
    P=[(cu,'piel'),(tr,'traje'),(za,'zap'),(oj,'ojo')]
    if pelo:P.append((ropa(f'proxies/hair_{pelo}.pack',V),'pelo'))
    # lámina de textura: ropa 512x1024 | piel 512x512 | pelo 512x384 | zapatos y ojos
    L=Image.new('RGBA',(S,S),(128,128,128,255));Z={'traje':(0,0,512,640),'piel':(512,0,1024,640),'pelo':(0,640,512,1024),'zap':(512,640,768,896),'ojo':(768,640,896,768),'extra':(896,640,1024,768)}
    tx=lambda k,n:L.paste(rec(n.convert('RGBA'),(Z[k][2]-Z[k][0],Z[k][3]-Z[k][1])),Z[k][:2])
    mt={x['id']:x['material'] for g in ('outfits','shoes','hair') for x in CAT[g]}
    im=abre(mt[traje]['dye']).convert('RGB')
    if traje in ('male_casualsuit02','male_casualsuit04','female_casualsuit01','female_casualsuit02'): # camiseta lisa, sin el dibujo
        w,h=im.size;sl=abre(mt[traje]['solid']).convert('L').resize((w,h)).filter(ImageFilter.GaussianBlur(w/70));c=(0,0,w,int(h*.415));im.paste(sl.crop(c).convert('RGB'),c[:2]);d=(int(w*.77),0,w,h);im.paste(sl.crop(d).convert('RGB'),d[:2])
    tx('traje',im);tx('piel',abre(f'skin_{piel}.jpg'));tx('zap',teñir(abre(mt[zap]['diffuse']).convert('RGB'),o['czap']) if 'czap' in o else abre(mt[zap]['diffuse']));tx('ojo',abre('eyes_darkbrown.png').convert('RGB'))
    if pelo:
        h=abre(mt[pelo]['diffuse']).convert('RGBA');a=h.split()[3];c=teñir(h.convert('RGB'),cpelo).convert('RGBA');c.putalpha(a);L.paste(rec(c,(512,384)),(0,640))
    ex=Image.new('RGBA',(128,128),(20,24,34,255));ex.paste((196,232,40,255),(0,0,64,128))
    for y in (52,84):ex.paste((228,232,236,255),(0,y,64,y+13))
    L.paste(ex,Z['extra'][:2])
    # une las piezas separando los vértices por uv
    vp=[];vb=[];vu=[];vm=[];ff=[];n0=0;vn=[]
    def suma(q,k,masc,pos=None,nor=None,uvd=None):
        nonlocal n0
        F=q['F'];U=q['U']
        if not len(F):return
        PP=q['P'] if pos is None else pos;fn=np.cross(PP[F[:,1]]-PP[F[:,0]],PP[F[:,2]]-PP[F[:,0]]);N=np.zeros_like(PP);[np.add.at(N,F[:,c],fn) for c in range(3)];N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);q['N']=N
        par,inv=np.unique(F.reshape(-1)*200000+U.reshape(-1),return_inverse=True);iv=par//200000;iu=par%200000;z=Z[k]
        uv=q['uv'][iu]%1.0000001 if uvd is None else uvd[iv]
        if uvd is None:uv=np.c_[(z[0]+uv[:,0]*(z[2]-z[0]))/S,(z[1]+(1-uv[:,1])*(z[3]-z[1]))/S]
        vp.append(PP[iv]);vb.append(q['B'][iv]);vu.append(uv);vm.append(np.broadcast_to(masc,(len(PP),))[iv]);vn.append(N[iv]);ff.append(inv.reshape(-1,3)+n0);n0+=len(par)
    suma(cu,'piel',0);suma(oj,'ojo',0);suma(za,'zap',5)
    c=piezas(tr);cen=np.zeros(len(c));cin=H[IU['root']][1]
    for g in np.unique(c):
        y=tr['P'][c==g][:,1];cen[c==g]=1 if y.max()>H[IU['spine02']][1] else 2 if y.min()<H[IU['lowerleg01.L']][1]+2 else 0
    suma(tr,'traje',cen if not o.get('enterizo') else 1)
    if o.get('chaleco'):
        dom=1-tr['B'][:,[IU[x+s] for x in ('upperarm01','upperarm02','lowerarm01','lowerarm02','wrist') for s in ('.L','.R')]].sum(1)
        y=tr['P'][:,1];ys=y-H[IU['root']][1]+.35;k=(cen[tr['F']]==1).all(1);PP,FF,BB=corta(tr['P']+tr['N']*.2,tr['F'][k],None,tr['B'],np.minimum(dom-.5,ys*.5))
        y=PP[:,1];us=np.unique(FF);y0,y1=y[us].min(),y[us].max();uv=np.c_[np.full(len(y),(896+30)/S),(640+(1-np.clip((y-y0)/(y1-y0),0,1))*126+1)/S];suma(dict(P=PP,B=BB,F=FF,U=FF*0,uv=np.zeros((1,2))),'extra',3,uvd=uv)
    if pelo:suma(P[-1][0],'pelo',4)
    if o.get('gorra'):
        hc=cu['P'][cu['B'][:,IU['head']]>.7];top=hc[:,1].max();cx=0;zz=hc[hc[:,1]>top-1.1];zc=(zz[:,2].min()+zz[:,2].max())/2;rx=np.abs(zz[:,0]).max()+.12;rz=(zz[:,2].max()-zz[:,2].min())/2+.12;pp=[];fc=[];na,nr=18,6;yb=top-.95
        for i in range(nr+1):
            t=i/nr*np.pi/2
            for j in range(na):
                g=j/na*2*np.pi;pp.append([np.cos(t)*rx*np.sin(g),yb+np.sin(t)*1.12,zc+np.cos(t)*rz*np.cos(g)])
        for i in range(nr):
            for j in range(na):a0=i*na+j;b0=i*na+(j+1)%na;fc+=[[a0,b0,b0+na],[a0,b0+na,a0+na]]
        k0=len(pp)
        for j in range(9):
            g=(j/8-.5)*2.2;pp+= [[rx*.99*np.sin(g),yb+.02,zc+rz*.99*np.cos(g)],[rx*1.0*np.sin(g),yb-.18,zc+rz*(1+.62*np.cos(g*1.35)**.6 if abs(g*1.35)<1.57 else 1)*np.cos(g)]]
        for j in range(8):a0=k0+2*j;fc+=[[a0,a0+1,a0+3],[a0,a0+3,a0+2],[a0,a0+3,a0+1],[a0,a0+2,a0+3]]
        pp=np.array(pp);B=np.zeros((len(pp),NB));B[:,IU['head']]=1;q=dict(P=pp,B=B,F=np.array(fc),U=np.array(fc)*0,uv=np.zeros((1,2)));suma(q,'extra',3,uvd=np.full((len(pp),2),((896+96)/S)) * [1,0]+[0,(640+64)/S])
    vp=np.concatenate(vp);vb=np.concatenate(vb);vu=np.concatenate(vu);vm=np.concatenate(vm);vn=np.concatenate(vn);ff=np.concatenate(ff)
    y0=vp[:,1].min();e=o.get('mide',1.7)/(cu['P'][:,1].max()-y0);vp=(vp-[0,y0,0])*e;H=(H-[0,y0,0])*e
    tex=np.asarray(L).astype(float)
    return dict(id=id,P=vp,B=vb,uv=vu,M=vm,N=vn,F=ff,H=H,L=L,tex=tex,alto=vp[:,1].max())
# ---------- poses ----------
def R(eje,g):
    g=np.radians(g);c,s=np.cos(g),np.sin(g);return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[eje])
def curva(P):
    x=np.array([p[0] for p in P]);y=np.array([p[1] for p in P])
    from scipy.interpolate import CubicSpline
    cs=CubicSpline(np.r_[x,1+x[0]],np.r_[y,y[0]],bc_type='periodic');return lambda p:float(cs((p-x[0])%1+x[0]))
CAD=curva([(0,27),(.12,23),(.3,8),(.5,-10),(.62,-3),(.75,20),(.88,30)]);ROD=curva([(0,4),(.13,17),(.38,5),(.5,12),(.62,40),(.73,60),(.87,25)]);TOB=curva([(0,2),(.08,-6),(.35,9),(.48,8),(.63,-18),(.78,2)])
def pose(q,rots,suelo=None):
    H=q['H'];G=[None]*NB;rots=dict(rots)
    # las piernas y los brazos vienen abiertos: se llevan a la vertical y los codos y rodillas doblan en ese mismo marco
    for s in ('.L','.R'):
        C=pierna(q,s);B=brazo(q,s);u=lambda n:rots.get(n+s,np.eye(3))
        rots['upperleg01'+s]=u('upperleg01')@C;rots['lowerleg01'+s]=C.T@u('lowerleg01')@C;rots['foot'+s]=C.T@u('foot');rots['lowerarm01'+s]=B.T@u('lowerarm01')@B
        # el hombro baja repartido entre clavícula, hombro y brazo
        k=-1 if s=='.L' else 1;a=R('z',k*7);b=R('z',k*13);rots['clavicle'+s]=a;rots['shoulder01'+s]=b;rots['upperarm01'+s]=(a@b).T@u('upperarm01')
    for i in ORD:
        r=rots.get(USO[i],np.eye(3));p=PU[i];L=np.eye(4);L[:3,:3]=r;L[:3,3]=H[i]-r@H[i]
        if i==0 and 'baja' in rots:L[1,3]+=rots['baja']
        G[i]=L if p<0 else G[p]@L
    G=np.array(G);M=np.einsum('vb,bij->vij',q['B'],G);X=np.einsum('vij,vj->vi',M[:,:3,:3],q['P'])+M[:,:3,3]
    if suelo is not False:
        d=X[:,1].min();G[:,1,3]-=d
    return G[:,:3,:]
def brazo(q,s,adu=7):
    """giro que baja el brazo desde la pose abierta"""
    H=q['H'];d=H[IU['wrist'+s]]-H[IU['upperarm01'+s]];d=d/np.linalg.norm(d);k=1 if s=='.L' else -1;t=np.array([k*np.sin(np.radians(adu)),-1,.06]);t/=np.linalg.norm(t);v=np.cross(d,t);c=d@t;K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K/(1+c)
def pierna(q,s,abre=1.5):
    H=q['H'];d=H[IU['foot'+s]]-H[IU['upperleg01'+s]];a=np.degrees(np.arctan2(d[0],-d[1]));return R('z',-(a-(abre if s=='.L' else -abre)))
SENAS=[((62,62),(98,98)),((78,78),(66,66)),((138,138),(52,52)),((20,160),(0,8)),((82,82),(4,4))]
def poses(q):
    out=[];Z=lambda **k:k
    def base(L=None):
        return {'upperarm01.L':brazo(q,'.L'),'upperarm01.R':brazo(q,'.R'),'lowerarm01.L':R('x',-4),'lowerarm01.R':R('x',-4)}
    for modo in (0,1):
        for k in range(12):
            p=k/12;r=base()
            for s,d in (('.L',0),('.R',.5)):
                u=(p+d)%1;r['upperleg01'+s]=R('x',-CAD(u));r['lowerleg01'+s]=R('x',ROD(u));r['foot'+s]=R('x',-TOB(u)-0*u)
                sw=-20*np.cos(2*np.pi*u);r['upperarm01'+s]=R('x',-sw+2)@brazo(q,s);r['lowerarm01'+s]=R('x',-(9+.3*sw))
            if modo:r['upperarm01.R']=R('x',30)@brazo(q,'.R',13);r['lowerarm01.R']=R('x',-6)
            g=5*np.cos(2*np.pi*p);r['root']=R('y',-g)@R('x',0);r['spine04']=R('x',3)@R('y',g);r['spine02']=R('y',g*.9);r['neck01']=R('y',-g*.9)@R('x',-2);out.append(pose(q,r))
    r=base();r['upperleg01.L']=R('z',2);r['upperleg01.R']=R('z',-3);r['foot.L']=R('y',8);r['foot.R']=R('y',-10);out.append(pose(q,r))
    def celu(r):
        r['upperarm01.R']=R('x',-16)@brazo(q,'.R',5);r['lowerarm01.R']=R('y',26)@R('x',-78);r['upperarm01.L']=R('x',-12)@brazo(q,'.L',5);r['lowerarm01.L']=R('y',-30)@R('x',-72);r['head']=R('x',20);r['neck01']=R('x',8);return r
    r=celu(base());r['upperleg01.R']=R('z',-3);out.append(pose(q,r))
    h=q['H'];mu=h[IU['upperleg01.L']][1]
    def sent(r,x):
        for s,k in (('.L',1),('.R',-1)):r['upperleg01'+s]=R('y',k*7)@R('x',-84);r['lowerleg01'+s]=R('x',80+x*k);r['foot'+s]=R('x',4-x*k)
        r['spine04']=R('x',-7);r['spine02']=R('x',5);return r
    r=sent(base(),6)
    for s in ('.L','.R'):r['upperarm01'+s]=R('x',-26)@brazo(q,s,6);r['lowerarm01'+s]=R('y',-14 if s=='.L' else 14)@R('x',-48)
    out.append(pose(q,r));r=celu(base());sent(r,-5);out.append(pose(q,r));
    # señalero: avance (dos poses que se alternan), alto con las paletas cruzadas, brazo arriba y brazos abiertos
    for ho,co in SENAS if q['id']=='sen' else ():
        r=base();r['upperleg01.L']=R('z',4);r['upperleg01.R']=R('z',-4);r['foot.L']=R('y',8);r['foot.R']=R('y',-8)
        for s,k,h,c in (('.L',1,ho[0],co[0]),('.R',-1,ho[1],co[1])):r['upperarm01'+s]=R('x',-8)@R('z',k*h)@brazo(q,s);r['lowerarm01'+s]=R('z',k*c)
        out.append(pose(q,r))
    G=np.array(out);q['mano']=[(G[k][IU['wrist'+l]]@np.r_[q['H'][IU['wrist'+l]]*[1.06,.93,1],1]).round(3).tolist() for k in (12,24,25,27) for l in ('.R','.L')];
    # punta de la mano y dirección del antebrazo, para las paletas
    if q['id']=='sen':
        pt=lambda k,b,m:G[k][IU[b]]@np.r_[m,1]
        q['pal']=[[pt(k,'wrist'+l,H).round(3).tolist(),((lambda v:v/np.linalg.norm(v))(pt(k,'wrist'+l,H)-pt(k,'lowerarm01'+l,q['H'][IU['lowerarm01'+l]]))).round(3).tolist()] for k in range(len(G)) for l in ('.R','.L') for H in [q['H'][IU['wrist'+l]]+.09*(lambda v:v/np.linalg.norm(v))(q['H'][IU['wrist'+l]]-q['H'][IU['lowerarm01'+l]])]]
    return G
# ---------- versión liviana, con el color en cada vértice ----------
def liviana(q,n):
    uvp=np.clip((q['uv']*S).astype(int),0,S-1);c=q['tex'][uvp[:,1],uvp[:,0]];
    # color promedio por cara para que no salga ruido
    P=q['P'];k,inv=np.unique(np.round(P,4),axis=0,return_inverse=True);inv=inv.reshape(-1);F=inv[q['F']];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
    p2,f2=fast_simplification.simplify(k.astype('f4'),F.astype('i4'),target_count=n,agg=5);t=cKDTree(P);mk=q['M'].astype(int);i0=t.query(p2)[1]
    fn=np.cross(p2[f2[:,1]]-p2[f2[:,0]],p2[f2[:,2]]-p2[f2[:,0]]);N=np.zeros_like(p2);[np.add.at(N,f2[:,j],fn) for j in range(3)];N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
    # cada cara es de una sola parte (piel, camisa, pantalón, pelo…) y toma el color de esa parte
    g=p2[f2];mu=np.concatenate([g.mean(1)[:,None]]+[(g*np.array(w)[None,:,None]).sum(1)[:,None] for w in ((.6,.2,.2),(.2,.6,.2),(.2,.2,.6))],1);nm=mk[t.query(mu.reshape(-1,3))[1]].reshape(len(f2),-1);pf=np.array([np.bincount(x).argmax() for x in nm])
    cl=np.repeat(pf,3)*100000+f2.reshape(-1);u,inv=np.unique(cl,return_inverse=True);iv=u%100000;pa=u//100000;col=np.zeros((len(u),3))
    for m in np.unique(pa):
        e=np.where((mk==m)&(c[:,3]>90))[0];z=pa==m
        if not len(e):e=np.where(mk==m)[0]
        d,i=cKDTree(P[e]).query(p2[iv[z]],k=min(8,len(e)));w=1/(d+.006);col[z]=(c[e[i]][...,:3]*(w/w.sum(1,keepdims=True))[...,None]).sum(1)
    return dict(P=p2[iv],B=q['B'][i0][iv],M=pa,N=N[iv],F=inv.reshape(-1,3),C=col)
def tres(B):
    i=np.argsort(-B,1)[:,:3];w=np.take_along_axis(B,i,1);w/=w.sum(1,keepdims=True);w=np.round(w*255).astype(int);w[:,0]+=255-w.sum(1);return i.astype('u1'),w.astype('u1')
b64=lambda a:base64.b64encode(a.tobytes()).decode()
def malla(q,uv=True):
    P=q['P'];i,w=tres(q['B']);d=dict(n=len(P),p=b64(np.round(P*8000).astype('<i2')),nn=b64(np.round(q['N']*127).astype('i1')),b=b64(i),w=b64(w),m=b64(q['M'].astype('u1')),f=b64(q['F'].astype('<u2')))
    if uv:d['uv']=b64(np.round(np.clip(q['uv'],0,1)*65535).astype('<u2'))
    else:d['c']=b64(np.clip(q['C'],0,255).astype('u1'))
    return d
def imagen(L,tam,cal):
    b=io.BytesIO();L.resize((tam,tam),Image.LANCZOS).save(b,'WEBP',quality=cal,method=6);return base64.b64encode(b.getvalue()).decode()
# ---------- perro: pastor belga, con las patas articuladas ----------
def perro():
    b=open(PERRO,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);bn=b[20+n+8:]
    def acc(i):
        a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];ty={5126:'<f4',5123:'<u2',5125:'<u4',5122:'<i2',5120:'i1',5121:'u1'}[a['componentType']];c={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];it=np.dtype(ty).itemsize*c;st=v.get('byteStride',it);o=v.get('byteOffset',0)+a.get('byteOffset',0)
        x=np.stack([np.frombuffer(bn,ty,c,o+k*st) for k in range(a['count'])]).astype(float)
        if a.get('normalized'):x/={'<i2':32767,'i1':127,'u1':255,'<u2':65535}[ty]
        return x
    nd=[x for x in j['nodes'] if 'mesh' in x][0];print('perro',{k:v for k,v in nd.items()},[ (j['materials'][p['material']].get('name'),j['materials'][p['material']]['pbrMetallicRoughness'].get('baseColorFactor')) for p in j['meshes'][0]['primitives']])
    P=[];F=[];K=[];o=0
    for k,p in enumerate(j['meshes'][0]['primitives']):
        x=acc(p['attributes']['POSITION']);f=acc(p['indices']).astype(int).reshape(-1,3);P.append(x);F.append(f+o);K+= [k]*len(x);o+=len(x)
    P=np.concatenate(P)*np.array(nd.get('scale',[1,1,1]));F=np.concatenate(F);K=np.array(K);return P,F,K
HP=['cuerpo','cabeza','cola']+[a+b+c for a in ('d','t') for b in ('I','D') for c in ('1','2','3')]
def perro3d(alto=.62):
    """pastor belga: pelo café con hocico, orejas y lomo oscuros; huesos puestos por posición"""
    P,F,K=perro();e=alto/1.42;P=(P-[0,P[:,1].min(),0])*e;k,inv=np.unique(np.round(P,4),axis=0,return_inverse=True);F=inv.reshape(-1)[F];P=k
    # se subdivide y se suaviza un poco para que no se vea facetado
    for _ in range(1):
        E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);u,i=np.unique(E,axis=0,return_inverse=True);i=i.reshape(3,-1)+len(P);P0=P;P=np.r_[P,P[u].mean(1)];F=np.concatenate([np.c_[F[:,0],i[0],i[2]],np.c_[F[:,1],i[1],i[0]],np.c_[F[:,2],i[2],i[1]],np.c_[i[0],i[1],i[2]]])
        n=len(P);g=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);A1=coo_matrix((np.ones(len(g)*2),(np.r_[g[:,0],g[:,1]],np.r_[g[:,1],g[:,0]])),(n,n)).tocsr();A1.data[:]=1;d=np.asarray(A1.sum(1)).reshape(-1,1)
        for l in (.5,-.45):P=P+l*(A1@P/np.maximum(d,1)-P)
    sm=lambda a,b,x:np.clip((x-a)/(b-a),0,1)**2*(3-2*np.clip((x-a)/(b-a),0,1));x,y,z=P.T;B=np.zeros((len(P),len(HP)));J=np.zeros((len(HP),3));I={n:i for i,n in enumerate(HP)};PA=[-1,0,0];J[1]=[0,.44,.17];J[2]=[0,.4,-.29]
    for a in 'dt':
        for b in 'ID':PA+=[0,len(PA),len(PA)+1]
    cab=sm(.12,.24,z)*sm(.3,.44,y+.35*(z-.15));col=sm(-.285,-.325,z)*sm(.34,.42,y)
    for a,(c1,c2,c3),(ya,yb) in (('d',([.27,.09],[.15,.105],[.045,.125]),(.31,.21)),('t',([.31,-.2],[.17,-.25],[.075,-.32]),(.34,.2))):
        en_=(z>-.03) if a=='d' else (z<=-.03)
        for b,k in (('I',1),('D',-1)):
            w=en_*(x*k>0)*sm(ya,yb,y+(.0 if a=='d' else .5*np.maximum(0,z+.12)));w=w*(1-cab);w3=sm(c3[0]+.02,c3[0]-.02,y);w2=sm(c2[0]+.03,c2[0]-.03,y)
            for n,(yy,zz),v in ((a+b+'1',c1,w*(1-w2)),(a+b+'2',c2,w*w2*(1-w3)),(a+b+'3',c3,w*w3)):B[:,I[n]]+=v;J[I[n]]=[k*.06,yy,zz]
    B[:,1]=cab;B[:,2]=col*(1-cab);B[:,0]=np.maximum(0,1-B[:,1:].sum(1));B/=B.sum(1,keepdims=True)
    n=dict(P=P,F=F);N=normales(n);C=np.tile(np.array([150.,98,52]),(len(P),1));mz=lambda w,c:C.__setitem__(slice(None),C*(1-w[:,None])+w[:,None]*np.array(c))
    mz(.75*sm(.36,.43,y)*sm(.16,.05,z)*sm(-.36,-.28,z),[52,38,28]);mz(.5*sm(.12,.02,y),[182,140,92]);mz(sm(.29,.33,z),[26,22,20]);mz(sm(.565,.59,y)*(z>.15),[30,25,22]);mz(.8*sm(.3,.33,-z)*sm(.42,.5,y),[34,27,22]);mz(np.exp(-(((np.abs(x)-.035)/.014)**2+((y-.53)/.013)**2+((z-.303)/.02)**2)),[8,6,5])
    ar=((z>.0)&(z<.075)&(y>.2)&(B[:,0]>.4))|((z>-.02)&(z<.12)&(y>.42)&(B[:,0]>.4));C[ar]=[214,84,24];P=P+N*(ar*.006)[:,None]
    Rx=lambda g:R('x',g);L=[]
    def ps(rot,dy=0):
        G=[]
        for i in range(len(HP)):
            m=np.eye(4);q=rot.get(HP[i],np.eye(3));m[:3,:3]=q;m[:3,3]=J[i]-q@J[i];m[1,3]+=dy if i==0 else 0;G.append(m if PA[i]<0 else G[PA[i]]@m)
        return np.array(G)[:,:3,:]
    sen=lambda p:np.sin(2*np.pi*p)
    def anda(p,cb):
        r={'cabeza':Rx(cb+3*sen(2*p)),'cola':Rx(-95)@R('z',10*sen(p))}
        for a,f0 in (('dI',0),('tD',.03),('dD',.5),('tI',.53)): # trote: patas cruzadas a la vez
            u=p+f0;sw=24*sen(u);al=max(0,np.cos(2*np.pi*u));d=a[0]=='d';r[a+'1']=Rx(-sw if d else -sw*.9);r[a+'2']=Rx((38 if d else 30)*al);r[a+'3']=Rx((25 if d else -22)*al)
        return r
    for k in range(12):L.append(ps(anda(k/12,0),.008*sen(k/6)))
    for k in range(12):L.append(ps(anda(k/12,44),.006*sen(k/6)))
    q={'cola':Rx(-100)};L+=[ps(q),ps({**q,'cabeza':Rx(48)}),ps({**q,'cabeza':Rx(20)}),ps({**q,'cabeza':Rx(30)@R('y',25)})]
    return dict(P=P,F=F,B=B,N=N,C=C,M=np.zeros(len(P))),np.array(L)
# ---------- quiénes: 8 pasajeros, el inspector (chaleco) y la persona de seguridad (enterizo y gorra) ----------
LISTA=[(('m1','male',{'caucasian':.6,'asian':.4},0,.1,'male_casualsuit02','short02',(44,33,26),'shoes01','middleage_caucasian_male'),dict(mide=1.72)),
(('m2','male',{'african':.5,'caucasian':.5},0,0,'male_elegantsuit01','short04',(26,21,18),'shoes03','young_caucasian_male2'),dict(mide=1.77)),
(('m3','male',{'african':.9},0,-.1,'male_casualsuit04','short04',(20,16,14),'shoes05','young_african_male'),dict(mide=1.8)),
(('m4','male',{'caucasian':.7,'asian':.3},0,.35,'male_casualsuit04','short03',(135,132,126),'shoes02','old_caucasian_male'),dict(mide=1.69)),
(('f1','female',{'caucasian':.6,'asian':.4},0,0,'female_casualsuit01','bob02',(52,34,24),'shoes04','young_caucasian_female'),dict(mide=1.6)),
(('f2','female',{'caucasian':.5,'african':.5},0,.2,'toigo_female_suit','toigo_blunt_bob',(30,22,18),'shoes04','middleage_caucasian_female'),dict(mide=1.63)),
(('f3','female',{'caucasian':1},0,0,'female_elegantsuit01','toigo_inverted_bob',(120,84,50),'shoes04','young_caucasian_female2'),dict(mide=1.68)),
(('f4','female',{'african':.9},0,-.1,'female_casualsuit01','toigo_curled_under_bob',(22,17,15),'shoes04','young_african_female'),dict(mide=1.65)),
(('ins','male',{'caucasian':.6,'asian':.4},0,.05,'male_casualsuit02','short02',(30,24,20),'shoes02','young_caucasian_male'),dict(mide=1.76,chaleco=1,fijo=1)),
(('seg','male',{'caucasian':.6,'asian':.4},0,.0,'male_worksuit01','short04',(24,20,18),'shoes02','middleage_asian_male'),dict(mide=1.75,enterizo=1,gorra=1,fijo=1)),
(('sen','male',{'caucasian':.5,'african':.3,'asian':.2},0,.05,'male_worksuit01','short04',(24,20,18),'shoes02','young_caucasian_male2'),dict(mide=1.74,enterizo=1,gorra=1,chaleco=1,fijo=1))]
if __name__=='__main__':
    SOLO=sys.argv[4].split(',') if len(sys.argv)>4 else None;D=json.loads(open(SAL).read().split('window.SG3DG=',1)[1].rstrip().rstrip(';')) if SOLO else dict(huesos=NB,poses=28,g=[])
    if SOLO:D['g']=[g for g in D['g'] if g['id'] not in SOLO]
    for a,k in LISTA:
        if SOLO and a[0] not in SOLO:continue
        q=persona(*a,**k);G=poses(q);lo=liviana(q,k.get('lod',620));print(q['id'],'alto',round(q['alto'],2),'v',len(q['P']),'t',len(q['F']),'liviana',len(lo['P']),len(lo['F']))
        D['g'].append(dict(id=q['id'],alto=round(q['alto'],3),nb=NB,mano=q['mano'],**({'pal':q['pal']} if 'pal' in q else {}),h=malla(q),l=malla(lo,False),G=b64(G.astype('<f4')),t=imagen(q['L'],512,70)))
    if PERRO!='-' and not SOLO:
        q,G=perro3d();D['g'].append(dict(id='can',alto=.63,nb=len(HP),mano=[],h=malla(q,False),G=b64(G.astype('<f4'))));print('perro',len(q['P']),len(q['F']))
    s='/* Personas y canino de la ventana 3D: archivo armado con swing-gate/src3d/gente_arma.py. Cuerpos, ropa y pelo de MakeHuman (CC0); perro a partir de un modelo de Quaternius (CC0). */\nwindow.SG3DG='+json.dumps(D,separators=(',',':'))+';';open(SAL,'w').write(s);print(len(s)/1e6,'MB')
