# -*- coding: utf-8 -*-
"""Arma mapa/index.html desde src/ y data/.  Uso:  python3 -I tools/build.py [--check]"""
import io,os,sys,glob,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def leer(p):return io.open(R+p,encoding='utf-8').read()
def cadena(s):
    """El JSON va como texto y se abre con JSON.parse: el navegador lo lee bastante
    más rápido que si fuera un objeto escrito dentro del código."""
    s=(s.replace('\\','\\\\').replace("'","\\'").replace('\r','')
        .replace('\n','\\n').replace('\u2028','\\u2028').replace('\u2029','\\u2029')
        .replace('</','<\\/'))
    return "JSON.parse('"+s+"')"
def datos(txt):
    def sub(m):
        n=m.group(1);f=R+'data/'+n+'.json'
        if not os.path.exists(f):raise SystemExit('falta '+f)
        crudo=io.open(f,encoding='utf-8').read().strip()
        # emb se reescribe al descargar la versión editada: tiene que quedar como literal
        return crudo if n=='emb' else cadena(crudo)
    return re.sub(r'/\*@([a-z0-9_]+)@\*/',sub,txt)
js=''.join(leer('src/js/'+os.path.basename(f)) for f in sorted(glob.glob(R+'src/js/*.js')))
# cada parte ya termina en salto de línea; se pegan tal cual
out=(leer('src/head.html')+'<style>\n'+leer('src/styles.css')+'</style>\n'+
     leer('src/body.html')+'<script>\n'+leer('src/clave.js')+datos(js)+'</script>\n'+leer('src/tail.html'))
if '--check' in sys.argv:
    viejo=leer('mapa/index.html')
    print('IGUAL' if viejo==out else 'DISTINTO: %d vs %d bytes'%(len(viejo),len(out)))
    if viejo!=out:
        for i,(a,b) in enumerate(zip(viejo.split('\n'),out.split('\n'))):
            if a!=b:print('primera diferencia en la línea',i+1);print(' viejo:',a[:120]);print(' nuevo:',b[:120]);break
    sys.exit(0 if viejo==out else 1)
io.open(R+'mapa/index.html','w',encoding='utf-8').write(out)
print('mapa/index.html armado:',len(out),'bytes')
