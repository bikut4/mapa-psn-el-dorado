# -*- coding: utf-8 -*-
"""Prueba de humo del archivo armado.  Uso: python3 -I tools/test.py [--shot]
Abre index.html en teléfono, horizontal y computador y revisa que no haya errores
de JavaScript y que lo esencial responda."""
import os,sys
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
F='file://'+R+'mapa/index.html'
VPS=[('telefono',{'width':390,'height':800},True),
     ('horizontal',{'width':880,'height':420},True),
     ('computador',{'width':1440,'height':900},False)]
fallos=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for nombre,vp,tactil in VPS:
        c=b.new_context(viewport=vp,has_touch=tactil);pg=c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.on('console',lambda m:m.type=='error' and 'net::' not in m.text and errs.append(m.text[:200]))
        pg.route('**/*arcgisonline.com/**',lambda r:r.abort())
        pg.route('**/*tile.openstreetmap.org/**',lambda r:r.abort())
        pg.goto(F);pg.wait_for_timeout(1600)
        pg.evaluate("document.getElementById('closeHelp').click()");pg.wait_for_timeout(300)
        n=pg.evaluate("Object.keys(nodes).length")
        pg.evaluate("handleNodeTap('38');state.cat='E';render()");pg.wait_for_timeout(300)
        afecta=pg.evaluate("computeAllAffected().size")
        pg.evaluate("state.selected=[];state.psn=null;state.cat=null;render()")
        pg.evaluate("document.getElementById('modoRow').querySelector('[data-m=ocu]').click()");pg.wait_for_timeout(1000)
        ocup=pg.is_visible('#ocuPanel')
        pg.evaluate("document.getElementById('modoRow').querySelector('[data-m=linea]').click()");pg.wait_for_timeout(1400)
        lin=pg.evaluate("LIN.on&&LIN.stays?LIN.stays.length:0")
        pg.evaluate("document.querySelector('#linSrc button[data-s=oper]').click()");pg.wait_for_timeout(1200)
        oper=pg.evaluate("LIN.stays.length"); pasos=pg.evaluate("LIN.n")
        pg.evaluate("document.querySelector('#linSrc button[data-s=semana]').click()");pg.wait_for_timeout(1500)
        sem=pg.evaluate("LIN.stays.length"); semp=pg.evaluate("LIN.n")
        pg.evaluate("document.getElementById('openLayers').click()");pg.wait_for_timeout(400)
        capas=pg.is_visible('#layersPanel')
        pg.evaluate("document.getElementById('openLayers').click()")
        pg.evaluate("document.getElementById('modoRow').querySelector('[data-m=ocu]').click()");pg.wait_for_timeout(500)
        pg.evaluate("document.getElementById('perBox').open=true;document.getElementById('perBox').dispatchEvent(new Event('toggle'))")
        pg.wait_for_timeout(3000)
        per=pg.evaluate("PERD?PERD.stays.length:0"); perp=pg.evaluate("PERD?PERD.n:0")
        perc=pg.evaluate("document.querySelectorAll('#perConc .an-c').length")
        permx=pg.evaluate("PERD?Math.max(...PERD.niv):0"); permn=pg.evaluate("PERD?Math.min(...PERD.niv):0")
        ok=(n>130 and afecta>0 and ocup and lin>0 and oper>300 and pasos==96 and sem>2000 and semp==336 and capas
            and per>2000 and perp==336 and perc>=5 and permn>10 and permx<=137 and not errs)
        print(('OK  ' if ok else 'FALLA')+'  %-11s nodos=%d afecta=%d ocup=%s medido=%d día=%d/%d semana=%d/%d periodo=%d/%d (%d-%d, %d conclusiones) capas=%s %s'%(
              nombre,n,afecta,ocup,lin,oper,pasos,sem,semp,per,perp,permn,permx,perc,capas,('errores:'+str(errs[:2]) if errs else '')))
        if not ok:fallos.append(nombre)
        if '--shot' in sys.argv:pg.screenshot(path=R+'tools/_shot_'+nombre+'.png')
        c.close()
    b.close()
sys.exit(1 if fallos else 0)
