import json,datetime
BEGIN=1797207239;NOW=1797272039;STEP=900
HORAS="""2026-12-13 19,8,7
2026-12-13 20,19,13
2026-12-13 21,21,24
2026-12-13 22,26,25
2026-12-13 23,23,19
2026-12-14 00,14,6
2026-12-14 01,4,3
2026-12-14 02,9,3
2026-12-14 03,7,3
2026-12-14 04,11,2
2026-12-14 05,21,32
2026-12-14 06,14,27
2026-12-14 07,27,24
2026-12-14 08,22,28
2026-12-14 09,28,29
2026-12-14 10,23,22
2026-12-14 11,35,7
2026-12-14 12,30,6
2026-12-14 13,2,7"""
CURVA=[int(x) for x in "-3,-5,-2,1,5,8,7,7,6,7,4,4,1,4,6,6,6,11,7,9,14,14,14,17,17,18,19,18,18,20,20,24,23,22,22,28,28,30,33,37,35,27,24,25,25,22,17,13,12,12,12,16,9,13,12,9,6,4,8,9,9,10,9,9,13,20,28,37,47,56,62,62,57".split(',')]
base=min(CURVA)
niv=[c-base for c in CURVA]
TZ=datetime.timezone(datetime.timedelta(hours=-5))
def nivel_en(ts):
    i=max(0,min(len(niv)-1,round((ts-BEGIN)/STEP)))
    return niv[i]
horas=[]
for l in HORAS.strip().split('\n'):
    k,a,d=l.split(',')
    dia,h=k.split(' ')
    a,d,h=int(a),int(d),int(h)
    fin=datetime.datetime.strptime(dia+' '+('%02d'%h),'%Y-%m-%d %H').replace(tzinfo=TZ)+datetime.timedelta(hours=1)
    ts=int(fin.timestamp())
    completa=BEGIN<=ts-3600 and ts<=NOW
    horas.append({'dia':dia,'h':h,'llegadas':a,'salidas':d,'neto':a-d,
                  'nivel':nivel_en(min(ts,NOW)),'mov':a+d,'parcial':not completa})
mx=max(x['nivel'] for x in horas)
top_niv=sorted([x for x in horas if not x['parcial']],key=lambda x:-x['nivel'])[:3]
top_mov=sorted([x for x in horas if not x['parcial']],key=lambda x:-x['mov'])[:3]
out={'v':1,
 'generado':datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
 'ventana':{'desde':BEGIN,'hasta':NOW,'horas':18,
            'desde_txt':datetime.datetime.fromtimestamp(BEGIN,TZ).strftime('%Y-%m-%d %H:%M'),
            'hasta_txt':datetime.datetime.fromtimestamp(NOW,TZ).strftime('%Y-%m-%d %H:%M')},
 'fuente':'OpenSky Network · /flights/arrival y /flights/departure (SKBO)',
 'horas':horas,'max_nivel':mx,
 'curva':{'paso':STEP,'desde':BEGIN,'valores':niv},
 'pico_ocupacion':[{'dia':x['dia'],'h':x['h'],'nivel':x['nivel']} for x in top_niv],
 'pico_movimientos':[{'dia':x['dia'],'h':x['h'],'mov':x['mov']} for x in top_mov],
 'metrica':'Aeronaves en tierra por encima del mínimo de la ventana. Es un mínimo: solo cuenta las que emiten ADS-B.',
 'limite':'El acceso anónimo a OpenSky solo entrega ventanas que terminan en el momento de la consulta, con un máximo de unas 18 horas. Por eso no hay días completos anteriores: el histórico se va acumulando con cada foto.'}
json.dump(out,open('historico.json','w'),ensure_ascii=False,indent=1)
print('horas',len(horas),'| max nivel',mx)
print('pico ocupación:',[(x['dia'][-5:],str(x['h'])+'h',x['nivel']) for x in top_niv])
print('pico movimientos:',[(x['dia'][-5:],str(x['h'])+'h',x['mov']) for x in top_mov])
for x in horas:print('  %s %02d:00  lleg %2d  sal %2d  neto %+3d  nivel %3d%s'%(x['dia'][-5:],x['h'],x['llegadas'],x['salidas'],x['neto'],x['nivel'],'  (parcial)' if x['parcial'] else ''))
import os;print('bytes',os.path.getsize('historico.json'))
