# -*- coding: utf-8 -*-
"""Mide qué tan fluido va el movimiento del mapa.  Uso: python3 -I tools/perf_geo.py [4|8]
Sirve teselas falsas para que el costo de la imagen satelital sea realista."""
import os,sys,base64,struct,zlib,random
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
        c=struct.pack('>I',len(d))+t+d
        return c+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
    ihdr=struct.pack('>IIBBBBB',n,n,8,2,0,0,0)
    return (b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',ihdr)+chunk(b'IDAT',zlib.compress(rows,6))+chunk(b'IEND',b''))
PNG=tile_png()

MED=r"""
(()=>{window.__f=[];const rec=t=>{window.__f.push(t);window.__raf=requestAnimationFrame(rec)};window.__raf=requestAnimationFrame(rec);})()
"""
STAT=r"""
(()=>{const f=window.__f;cancelAnimationFrame(window.__raf);const d=[];
for(let i=1;i<f.length;i++)d.push(f[i]-f[i-1]);
d.sort((a,b)=>a-b);const n=d.length;
return{cuadros:n,mediana:n?+d[n>>1].toFixed(1):0,p95:n?+d[Math.floor(n*.95)].toFixed(1):0,peor:n?+d[n-1].toFixed(1):0,
 lentos:d.filter(x=>x>33).length};})()
"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--force-device-scale-factor=1'])
    c=b.new_context(viewport={'width':1440,'height':900})
    pg=c.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.route('**/*arcgisonline.com/**',lambda r:r.fulfill(status=200,content_type='image/png',body=PNG))
    pg.route('**/*tile.openstreetmap.org/**',lambda r:r.fulfill(status=200,content_type='image/png',body=PNG))
    cdp=c.new_cdp_session(pg)
    pg.goto(F);pg.wait_for_timeout(2500)
    pg.evaluate("document.getElementById('closeHelp').click()")
    pg.wait_for_timeout(600)
    print('modo real:',pg.evaluate("!!window.__geoOn"),' nodos SVG:',pg.evaluate("document.getElementById('map').querySelectorAll('*').length"),
          ' total DOM:',pg.evaluate("document.querySelectorAll('*').length"),
          ' teselas:',pg.evaluate("document.getElementById('tileLayer').querySelectorAll('img').length"))
    cdp.send('Emulation.setCPUThrottlingRate',{'rate':THR})
    pg.wait_for_timeout(400)

    def arrastre(nombre,x0,y0,pasos,dx,dy):
        pg.wait_for_timeout(500)
        pg.evaluate(MED)
        pg.mouse.move(x0,y0);pg.mouse.down()
        for i in range(pasos):
            pg.mouse.move(x0+dx*(i+1),y0+dy*(i+1))
        pg.mouse.up()
        pg.wait_for_timeout(300)
        s=pg.evaluate(STAT)
        print('  %-22s cuadros=%3d  mediana=%5.1f ms  p95=%6.1f  peor=%7.1f  lentos(>33ms)=%d'%(
            nombre,s['cuadros'],s['mediana'],s['p95'],s['peor'],s['lentos']))
        return s

    def js(nombre,code,veces=40):
        t=pg.evaluate("(()=>{const t0=performance.now();for(let i=0;i<%d;i++){%s}return +((performance.now()-t0)/%d).toFixed(2);})()"%(veces,code,veces))
        print('  %-22s %6.2f ms por llamada'%(nombre,t));return t

    print('--- CPU %gx, mapa real ---'%THR)
    arrastre('arrastre lejos',720,450,60,-6,-2)
    pg.evaluate("cam.k=1.2;applyCam();");pg.wait_for_timeout(700)
    arrastre('arrastre cerca (k=1.2)',720,450,60,-6,-2)
    js('applyCam',"applyCam();")
    js('__updatePills',"if(window.__updatePills)window.__updatePills();")
    js('__geoCam',"if(window.__geoCam)window.__geoCam();")
    js('viewBox solo',"svg.setAttribute('viewBox',(cam.cx-700+i*0.1)+' '+(cam.cy-450)+' 1400 900');")
    js('renderMap',"renderMap();",10)

    pg.evaluate("setGeo(false,{instant:true})");pg.wait_for_timeout(900)
    print('--- CPU %gx, esquema ---'%THR)
    arrastre('arrastre esquema',720,450,60,-6,-2)
    js('applyCam esquema',"applyCam();")
    if errs:print('errores:',errs[:3])
    b.close()
