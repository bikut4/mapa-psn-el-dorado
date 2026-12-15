# -*- coding: utf-8 -*-
"""Parte index.html en src/ y data/ una sola vez. No hace falta volver a ejecutarlo."""
import io,os,re,json
R='/home/claude/repo/'
L=io.open(R+'index.html',encoding='utf-8').read().split('\n')
def tramo(a,b):  # 1-based inclusive
    return '\n'.join(L[a-1:b])

os.makedirs(R+'src/js',exist_ok=True)
io.open(R+'src/head.html','w',encoding='utf-8').write(tramo(1,9)+'\n')
io.open(R+'src/styles.css','w',encoding='utf-8').write(tramo(11,1279)+'\n')
io.open(R+'src/body.html','w',encoding='utf-8').write(tramo(1281,1829)+'\n')
io.open(R+'src/tail.html','w',encoding='utf-8').write('\n'.join(L[6908:]))

PARTES=[
 ('01-datos.js',1831,1870),('02-aeronaves.js',1871,2187),('03-layout.js',2188,2309),
 ('04-reglas.js',2310,2642),('05-mapa.js',2643,3114),('06-camara.js',3115,3228),
 ('07-hoja.js',3229,3469),('08-buscador.js',3470,4157),('09-sectores.js',4158,4324),
 ('10-mapa-real.js',4325,4636),('11-editor-reglas.js',4637,4803),('12-editor-posiciones.js',4804,4980),
 ('13-sugeridas.js',4981,5136),('14-e15-formas.js',5137,5537),('15-lista-psn.js',5538,5651),
 ('16-ocupacion.js',5652,5892),('17-asignacion.js',5893,6071),('18-salidas.js',6072,6262),
 ('19-tarjeta-psn.js',6263,6379),('20-linea-tiempo.js',6380,6903),('21-init.js',6904,6908)]
for n,a,b in PARTES:
    io.open(R+'src/js/'+n,'w',encoding='utf-8').write(tramo(a,b)+'\n')

# datos embebidos -> data/*.json con marcador en el código
BLOBS=[('EMB','emb'),('DATA','reglas'),('SCENARIOS','escenarios'),('PSN_SALA','psn_sala'),
       ('GEO','geo_mapa'),('OCU_EMB','ocupacion_emb'),('HIST_EMB','historico_emb'),('AN','analisis_emb'),
       ('SAL_EMB','salidas_emb'),('OPER_EMB','operacion_emb')]
for n,a,b in PARTES:
    p=R+'src/js/'+n
    t=io.open(p,encoding='utf-8').read()
    for var,arch in BLOBS:
        m=re.search(r'^(const '+var+r'=)(/\*EMB\*/)?(\{.*\}|\[.*\])(;)\s*$',t,re.M)
        if not m:continue
        json.loads(m.group(3))
        io.open(R+'data/'+arch+'.json','w',encoding='utf-8').write(m.group(3))
        t=t[:m.start()]+m.group(1)+(m.group(2) or '')+'/*@'+arch+'@*/'+m.group(4)+t[m.end():]
        print('  dato',var,'->','data/'+arch+'.json',len(m.group(3)),'bytes')
    io.open(p,'w',encoding='utf-8').write(t)
print('src/ y data/ listos')
