# -*- coding: utf-8 -*-
"""Exporta los datos de la v1 a la v2, aplicando lo que el usuario tenga guardado
dentro del archivo (data/emb.json).

La aplicación de solo restricciones vive en su propio repositorio
(bikut4/restricciones-psn-el-dorado) y tiene su propio exportador: allá se copian
data/emb.json, data/geo_mapa.json y data/reglas.json a datos/fuente/ y se corre
herramientas/exportar.py.

La v1 guarda las posiciones movidas a mano en `psn_v30_pos` y las pinta encima de
`geo_mapa.json`.  Si se exporta el archivo base sin esas correcciones, las PSN quedan
donde estaban antes de que el usuario las acomodara.  Esto las aplica.

Uso: python3 -I tools/exportar.py
"""
import io, json, os, shutil

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
DESTINOS = ['v2/datos/']


def leer(p):
    return json.load(io.open(R + p, encoding='utf-8'))


def guardar(obj, ruta):
    io.open(ruta, 'w', encoding='utf-8').write(json.dumps(obj, ensure_ascii=False, separators=(',', ':')))


emb = leer('data/emb.json')
claves = emb.get('keys', {})
pos_guardadas = {}
if 'psn_v30_pos' in claves:
    v = claves['psn_v30_pos']
    pos_guardadas = (json.loads(v) if isinstance(v, str) else v) or {}

geo = leer('data/geo_mapa.json')
geo_edit = pos_guardadas.get('geo', {})
cambiadas = 0
for psn, d in geo_edit.items():
    if psn in geo['pos']:
        antes = geo['pos'][psn]
        if antes.get('x') != d.get('x') or antes.get('y') != d.get('y') or antes.get('rot') != d.get('rot'):
            cambiadas += 1
        geo['pos'][psn] = {**antes, **d}
    else:
        geo['pos'][psn] = d
        cambiadas += 1

reglas = leer('data/reglas.json')
if 'psn_v29_rules' in claves:
    v = claves['psn_v29_rules']
    g = json.loads(v) if isinstance(v, str) else v
    if g.get('rules'):
        reglas['rules'] = g['rules']
    if g.get('pos'):
        reglas['positions'] = g['pos']

for d in DESTINOS:
    destino = R + d
    if not os.path.isdir(destino):
        continue
    guardar(geo, destino + 'geo_mapa.json')
    guardar(reglas, destino + 'reglas.json')
    for n in ['psn_sala.json', 'operacion_emb.json']:
        if os.path.exists(destino + n) and os.path.exists(R + 'data/' + n):
            shutil.copyfile(R + 'data/' + n, destino + n)
    print('exportado a', d)

print('posiciones del mapa real corregidas con lo guardado:', cambiadas,
      '· reglas:', len(reglas['rules']), '· posiciones:', len(reglas['positions']))
