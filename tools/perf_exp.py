# -*- coding: utf-8 -*-
"""Prueba candidatos de optimización sobre el archivo actual.  Uso: python3 -I tools/perf_exp.py [4]"""
import os,sys,struct,zlib,random
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
F='file://'+R+'mapa/index.html'
THR=float(sys.argv[1]) if len(sys.argv)>1 else 4.0
def tile_png(n=256):
    random.seed(7);rows=b''
    for y in range(n):
        row=bytearray([0])
        for x in range(n):
            v=90+((x*7+y*13)%40)+random.randint(0,25)
            row+=bytes([v,min(255,v+18),80+((x+y)%30)])
        rows+=bytes(row)
    def chunk(t,d):
        return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    return (b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,2,0,0,0))
            +chunk(b'IDAT',zlib.compress(rows,6))+chunk(b'IEND',b''))
PNG=tile_png()
MED="(()=>{window.__f=[];const rec=t=>{window.__f.push(t);window.__raf=requestAnimationFrame(rec)};window.__raf=requestAnimationFrame(rec);})()"
STAT="""(()=>{const f=window.__f;cancelAnimationFrame(window.__raf);const d=[];
for(let i=1;i<f.length;i++)d.push(f[i]-f[i-1]);d.sort((a,b)=>a-b);const n=d.length;
return{mediana:n?+d[n>>1].toFixed(1):0,peor:n?+d[n-1].toFixed(1):0,lentos:d.filter(x=>x>33).length};})()"""
CSS={
 'SIN movimiento fluido':"body.fluido.moviendo .pos text{display:block!important}",
 'tambien sin aviones':"body.moviendo .pos use{display:none!important}",
 'tambien sin plataformas':"body.moviendo #g-apron{display:none!important}",
 'tambien sin calles':"body.moviendo #g-twy,body.moviendo #g-rw{display:none!important}",
 'sin desenfoque de menús':"*{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
 'sin halos de texto':".pos text,.twy-name,.rw-num,.rw-name,.estlb,.spot-t,.tow-lbl{paint-order:normal!important;stroke:none!important}",
 'sin textos del mapa':".pos text,.twy-name,.rw-num,.rw-name,.estlb,.spot-t{display:none!important}",
 'sin sombras de menús':"*{box-shadow:none!important}",
 'dibujo rápido':"#map{shape-rendering:optimizeSpeed;text-rendering:optimizeSpeed}",
}
with sync_playwright() as p:
    b=p.chromium.launch(args=['--force-device-scale-factor=1'])
    c=b.new_context(viewport={'width':1440,'height':900});pg=c.new_page()
    pg.route('**/*arcgisonline.com/**',lambda r:r.fulfill(status=200,content_type='image/png',body=PNG))
    pg.route('**/*tile.openstreetmap.org/**',lambda r:r.fulfill(status=200,content_type='image/png',body=PNG))
    cdp=c.new_cdp_session(pg)
    pg.goto(F);pg.wait_for_timeout(2500)
    pg.evaluate("document.getElementById('closeHelp').click()");pg.wait_for_timeout(500)
    cdp.send('Emulation.setCPUThrottlingRate',{'rate':THR});pg.wait_for_timeout(300)
    def reset():
        pg.evaluate("document.querySelectorAll('style[data-exp]').forEach(s=>s.remove());cam.cx=GEO.W*0.5;cam.cy=GEO.H*0.45;cam.k=1.2;applyCam()")
        pg.wait_for_timeout(700)
    def arr(nombre,css=None,modo='viewBox'):
        reset()
        if css:pg.evaluate("(c)=>{const s=document.createElement('style');s.dataset.exp=1;s.textContent=c;document.head.append(s)}",css)
        pg.wait_for_timeout(500);pg.evaluate(MED)
        if modo=='viewBox':
            pg.mouse.move(720,450);pg.mouse.down()
            for i in range(50):pg.mouse.move(720-6*(i+1),450-2*(i+1))
            pg.mouse.up()
        else:
            pg.evaluate("""(()=>{const s=document.getElementById('map');s.style.willChange='transform';s.style.transformOrigin='720px 450px';
              let i=0;const paso=()=>{i++;s.style.transform='translate('+(-6*i)+'px,'+(-2*i)+'px)';if(i<50)requestAnimationFrame(paso);else{s.style.transform='';s.style.willChange=''}};requestAnimationFrame(paso);})()""")
            pg.wait_for_timeout(1200)
        pg.wait_for_timeout(250)
        s=pg.evaluate(STAT)
        print('  %-28s mediana=%6.1f ms  peor=%7.1f  lentos=%d'%(nombre,s['mediana'],s['peor'],s['lentos']))
    print('--- CPU %gx, mapa real, k=1.2 ---'%THR)
    arr('referencia')
    for k,v in CSS.items():arr(k,v)
    arr('sin desenfoque + sin halos',CSS['sin desenfoque de menús']+CSS['sin halos de texto'])
    arr('mover con transform (GPU)',None,'transform')
    arr('transform + sin desenfoque',CSS['sin desenfoque de menús'],'transform')
    b.close()
