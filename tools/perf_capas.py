# -*- coding: utf-8 -*-
"""Aísla qué capa del mapa real cuesta el movimiento.  Uso: python3 -I tools/perf_capas.py [4]"""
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
return{mediana:n?+d[n>>1].toFixed(1):0,peor:n?+d[n-1].toFixed(1):0};})()"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--force-device-scale-factor=1'])
    c=b.new_context(viewport={'width':1440,'height':900});pg=c.new_page()
    pg.route('**/*arcgisonline.com/**',lambda r:r.fulfill(status=200,content_type='image/png',body=PNG))
    pg.route('**/*tile.openstreetmap.org/**',lambda r:r.fulfill(status=200,content_type='image/png',body=PNG))
    cdp=c.new_cdp_session(pg)
    pg.goto(F);pg.wait_for_timeout(2500)
    pg.evaluate("document.getElementById('closeHelp').click()");pg.wait_for_timeout(500)
    pg.evaluate("cam.k=1.2;applyCam()");pg.wait_for_timeout(900)
    cdp.send('Emulation.setCPUThrottlingRate',{'rate':THR});pg.wait_for_timeout(300)
    def arr(nombre,prep=''):
        if prep:pg.evaluate(prep);pg.wait_for_timeout(800)
        pg.evaluate(MED)
        pg.mouse.move(720,450);pg.mouse.down()
        for i in range(50):pg.mouse.move(720-6*(i+1),450-2*(i+1))
        pg.mouse.up();pg.wait_for_timeout(250)
        s=pg.evaluate(STAT)
        print('  %-34s mediana=%6.1f ms  peor=%7.1f'%(nombre,s['mediana'],s['peor']))
        pg.evaluate("cam.cx=GEO.W*0.5;cam.cy=GEO.H*0.5;cam.k=1.2;applyCam()")
    print('--- CPU %gx, mapa real, k=1.2 ---'%THR)
    arr('todo encendido')
    arr('sin fondo satelital',"PR.bg='none';resetTiles();applyBgUI()")
    arr('sin fondo + sin calles',"document.getElementById('g-twy').style.display='none'")
    arr('sin fondo + calles + sin aviones',"document.getElementById('g-twy').style.display='';document.getElementById('nodes').style.display='none'")
    arr('solo fondo satelital',"document.getElementById('nodes').style.display='none';document.getElementById('geo').style.display='none';PR.bg='sat';resetTiles();applyBgUI();doTiles()")
    arr('mapa vacío',"document.getElementById('nodes').style.display='none';document.getElementById('geo').style.display='none';PR.bg='none';resetTiles();applyBgUI()")
    b.close()
