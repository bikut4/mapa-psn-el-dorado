# -*- coding: utf-8 -*-
"""Prueba de humo y medición de la versión nueva.
Uso: python3 -I herramientas/probar.py [--shot] [--cpu 4]"""
import os, sys, struct, zlib, random, threading, functools, http.server, socketserver
from playwright.sync_api import sync_playwright

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
SHOT = '--shot' in sys.argv
CPU = float(sys.argv[sys.argv.index('--cpu') + 1]) if '--cpu' in sys.argv else 4.0

def tesela(n=256):
    random.seed(7); filas = b''
    for y in range(n):
        f = bytearray([0])
        for x in range(n):
            v = 90 + ((x * 7 + y * 13) % 40) + random.randint(0, 25)
            f += bytes([v, min(255, v + 18), 80 + ((x + y) % 30)])
        filas += bytes(f)
    def ch(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    return (b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', n, n, 8, 2, 0, 0, 0))
            + ch(b'IDAT', zlib.compress(filas, 6)) + ch(b'IEND', b''))
PNG = tesela()

# servidor local para la versión instalable
Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=R + 'dist/app')
socketserver.TCPServer.allow_reuse_address = True
srv = socketserver.TCPServer(('127.0.0.1', 8731), Handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()

VPS = [('telefono', {'width': 390, 'height': 800}, True),
       ('horizontal', {'width': 880, 'height': 420}, True),
       ('computador', {'width': 1440, 'height': 900}, False)]

MED = "(()=>{window.__f=[];const rec=t=>{window.__f.push(t);window.__raf=requestAnimationFrame(rec)};window.__raf=requestAnimationFrame(rec);})()"
STAT = """(()=>{const f=window.__f;cancelAnimationFrame(window.__raf);const d=[];
for(let i=1;i<f.length;i++)d.push(f[i]-f[i-1]);d.sort((a,b)=>a-b);const n=d.length;
return{mediana:n?+d[n>>1].toFixed(1):0,peor:n?+d[n-1].toFixed(1):0,lentos:d.filter(x=>x>33).length};})()"""

fallos = []
with sync_playwright() as p:
    b = p.chromium.launch(args=['--force-device-scale-factor=1'])
    for nombre, vp, tactil in VPS:
        c = b.new_context(viewport=vp, has_touch=tactil)
        pg = c.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: m.type == 'error' and 'net::' not in m.text and errs.append(m.text[:160]))
        c.route('**/*arcgisonline.com/**', lambda r: r.fulfill(status=200, content_type='image/png', body=PNG))
        c.route('**/*tile.openstreetmap.org/**', lambda r: r.fulfill(status=200, content_type='image/png', body=PNG))
        t0 = pg.evaluate("Date.now()") if False else None
        pg.goto('file://' + R + 'dist/index.html')
        pg.wait_for_function("document.getElementById('carga').hidden===true", timeout=120000)
        listo = pg.evaluate("document.getElementById('estado').textContent")
        n = pg.evaluate("RED ? RED.n : 0")
        hilo = pg.evaluate("!!hilo")
        # selección y motor
        pg.evaluate("EST.seleccion.clear();EST.seleccion.add(RED.indice.get('38'));recalcularAfectadas();pintarHoja();marcarSucio()")
        pg.wait_for_timeout(200)
        afecta = pg.evaluate("AFECTADAS.size")
        # el periodo ya viene armado desde la pantalla de carga; se abre la línea del tiempo
        pg.evaluate("abrirLinea(true)")
        pg.wait_for_timeout(300)
        pg.evaluate("document.getElementById('linPico').click()")
        pg.wait_for_timeout(300)
        pg.evaluate("document.getElementById('linPlay').click()")
        pg.wait_for_timeout(900)
        pg.evaluate("document.getElementById('linPlay').click()")
        pg.evaluate("abrirPanel(true)")
        pg.wait_for_timeout(400)
        est = pg.evaluate("document.getElementById('panelEstado').textContent")
        estancias = pg.evaluate("periodoActual?periodoActual.per.estancias.length:0")
        pico = pg.evaluate("periodoActual?periodoActual.an.pico.valor:0")
        ocup = pg.evaluate("EST.ocupadas.size")
        ok = (n == 137 and afecta > 0 and estancias > 2000 and 90 < pico < 137 and ocup > 0 and not errs)
        print(('OK  ' if ok else 'FALLA') + '  %-11s %s · afecta=%d · %s · ocupadas=%d · hilo=%s %s' % (
            nombre, listo, afecta, est, ocup, hilo, ('errores:' + str(errs[:2]) if errs else '')))
        if not ok: fallos.append(nombre)
        if SHOT:
            pg.evaluate("abrirPanel(false);abrirLinea(true);EST.seleccion.clear();EST.seleccion.add(RED.indice.get('38'));recalcularAfectadas();pintarHoja();marcarSucio()")
            pg.wait_for_timeout(700)
            pg.screenshot(path=R + 'dist/_vista_%s.png' % nombre)
            pg.evaluate("abrirPanel(true)")
            pg.wait_for_timeout(600)
            pg.screenshot(path=R + 'dist/_panel_%s.png' % nombre)
        c.close()

    # la versión instalable, servida por http.  Se bloquea el service worker para que las
    # teselas falsas lleguen a la página; que el worker se registre se comprueba aparte.
    c = b.new_context(viewport={'width': 1440, 'height': 900}, service_workers='block')
    pg = c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    c.route('**/*arcgisonline.com/**', lambda r: r.fulfill(status=200, content_type='image/png', body=PNG))
    pg.goto('http://127.0.0.1:8731/')
    pg.wait_for_function("document.getElementById('carga').hidden===true", timeout=120000)
    nApp = pg.evaluate("RED ? RED.n : 0")
    hiloApp = pg.evaluate("!!hilo")
    sw = pg.evaluate("!!navigator.serviceWorker")
    print(('OK  ' if (nApp == 137 and not errs) else 'FALLA') + '  app instalable  posiciones=%d · hilo=%s · serviceWorker=%s %s' % (
        nApp, hiloApp, sw, ('errores:' + str(errs[:2]) if errs else '')))
    if nApp != 137: fallos.append('app')

    # medición de fluidez, con el procesador frenado
    cdp = c.new_cdp_session(pg)
    pg.goto('file://' + R + 'dist/index.html')
    pg.wait_for_function("document.getElementById('carga').hidden===true", timeout=120000)
    pg.evaluate("CAM.k=1.2;CAM.cx=MUNDO.w*0.5;CAM.cy=MUNDO.h*0.45;marcarSucio();if(window.__fondoCam)window.__fondoCam()")
    pg.wait_for_timeout(900)
    cdp.send('Emulation.setCPUThrottlingRate', {'rate': CPU})
    pg.wait_for_timeout(300)
    pg.evaluate(MED)
    pg.mouse.move(720, 450); pg.mouse.down()
    for i in range(60): pg.mouse.move(720 - 6 * (i + 1), 450 - 2 * (i + 1))
    pg.mouse.up(); pg.wait_for_timeout(300)
    s = pg.evaluate(STAT)
    print('    arrastre mapa real (CPU %gx): mediana=%.1f ms · peor=%.1f · lentos(>33ms)=%d' % (CPU, s['mediana'], s['peor'], s['lentos']))
    b.close()
srv.shutdown()
print('TODO BIEN' if not fallos else 'FALLARON: ' + ', '.join(fallos))
sys.exit(1 if fallos else 0)
