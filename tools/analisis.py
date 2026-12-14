import json,re,collections
s=open('/home/claude/Mapa_El_Dorado_v39.html',encoding='utf-8').read()
D=json.loads(re.search(r'const DATA=(\{.*?\});\n',s,re.S).group(1))
P=D['positions'];R=D['rules'];M=D['models']
CATS=['B','C','D','E','F']
mg={m:g for g,ms in M.items() for m in ms}
catOfGroup=lambda g:g[0]
def cond_match(cond,cat):
    c=cond.strip()
    if re.fullmatch(r'any',c,re.I):return True
    toks=[x.strip() for x in c.split(',') if x.strip()]
    for tk in toks:
        if re.fullmatch(r'[B-F]',tk) and tk==cat:return True
        if tk in M and catOfGroup(tk)==cat:return True
    return False
def impacto(src,cat):
    blo=set();lim=set();mov=set()
    for r in R:
        if r['source']!=src:continue
        if not cond_match(r['condition'],cat):continue
        e=r['effect'].strip();U=e.upper()
        tg=r['target']
        if U=='X':blo.add(tg)
        elif U.startswith('MOVE'):mov.add(tg)
        else:lim.add(tg)
    return blo,lim-blo,mov
# capacidad por categoria
cap={c:[i for i,p in P.items() if CATS.index(p['min'])<=CATS.index(c)<=CATS.index(p['max'])] for c in CATS}
# contacto vs remota
rem=lambda i:P[i].get('gate')=='Remote' or P[i].get('gate') in (None,'')
def es_remota(i):
    g=str(P[i].get('gate','')).lower()
    return 'remot' in g or g=='' or g=='n/a'
cont={c:[i for i in cap[c] if not es_remota(i)] for c in CATS}
# costo de ocupar cada posicion con un avion C
costo={}
for i in P:
    b,l,m=impacto(i,'C')
    costo[i]={'bloquea':sorted(b),'limita':sorted(l),'mov':sorted(m),'n':len(b)+len(l)}
caros=sorted(costo.items(),key=lambda kv:(-len(kv[1]['bloquea']),-kv[1]['n']))[:12]
libres=[i for i,v in costo.items() if v['n']==0]
# zonas de llegada de hoy
O=json.load(open('ocupacion.json'))
zc=collections.Counter(a['zona'] for a in O['aterrizajes'] if a.get('zona'))
tipos=collections.Counter(a.get('cat') for a in O['aterrizajes'] if a.get('cat'))
H=json.load(open('historico.json'))
pico=max((h for h in H['horas'] if not h['parcial']),key=lambda h:h['nivel'])
valle=min((h for h in H['horas'] if not h['parcial']),key=lambda h:h['nivel'])
mov_pico=max((h for h in H['horas'] if not h['parcial']),key=lambda h:h['mov'])
out={'v':1,
 'capacidad':{c:{'total':len(cap[c]),'contacto':len(cont[c]),'remotas':len(cap[c])-len(cont[c])} for c in CATS},
 'costo_ocupacion':{'promedio_bloquea':round(sum(len(v['bloquea']) for v in costo.values())/len(costo),2),
                    'promedio_limita':round(sum(len(v['limita']) for v in costo.values())/len(costo),2),
                    'sin_impacto':len(libres),'total_psn':len(costo)},
 'mas_costosas':[{'psn':k,'bloquea':v['bloquea'],'limita':v['limita']} for k,v in caros if v['bloquea']],
 'zonas_llegada':dict(zc),'mezcla_categorias':dict(tipos),
 'pico':{'dia':pico['dia'],'h':pico['h'],'nivel':pico['nivel'],'llegadas':pico['llegadas'],'salidas':pico['salidas']},
 'valle':{'dia':valle['dia'],'h':valle['h'],'nivel':valle['nivel']},
 'pico_mov':{'dia':mov_pico['dia'],'h':mov_pico['h'],'mov':mov_pico['mov']},
 'en_tierra_ahora':sum(1 for a in O['aeronaves'] if a['estado'] in('en_psn','cerca'))}
json.dump(out,open('analisis.json','w'),ensure_ascii=False,indent=1)
print('capacidad:',{c:(out['capacidad'][c]['total'],out['capacidad'][c]['contacto']) for c in CATS})
print('costo medio: bloquea',out['costo_ocupacion']['promedio_bloquea'],'limita',out['costo_ocupacion']['promedio_limita'],'| sin impacto',out['costo_ocupacion']['sin_impacto'],'de',out['costo_ocupacion']['total_psn'])
print('mas costosas:',[(x['psn'],len(x['bloquea'])) for x in out['mas_costosas']])
print('zonas llegada:',dict(zc),'| mezcla cat:',dict(tipos))
print('pico',out['pico'],'| valle',out['valle'])

# --- capacidad practica: empaquetado greedy con aviones C ---
def pack(ids,cat='C',orden=None):
    ids=list(ids)
    if orden=='barato':ids.sort(key=lambda i:len(costo[i]['bloquea']))
    elif orden=='caro':ids.sort(key=lambda i:-len(costo[i]['bloquea']))
    ocup=[];blo=set()
    for i in ids:
        if i in blo:continue
        b,l,m=impacto(i,cat)
        if i in b:continue
        ocup.append(i);blo|=b
    return ocup
res={}
for o in ['barato','caro',None]:
    oc=pack(cap['C'],'C',o)
    res[o or 'orden_lista']=len(oc)
ocC=pack(cap['C'],'C','barato')
ocCont=pack(cont['C'],'C','barato')
out['capacidad_practica']={'C_total':len(ocC),'C_teorica':len(cap['C']),
  'C_contacto':len(ocCont),'C_contacto_teorica':len(cont['C']),
  'rango':[min(res.values()),max(res.values())],
  'metodo':'Se van ocupando posiciones que admiten tamaño C, saltando las que queden cerradas por las ya ocupadas.'}
json.dump(out,open('analisis.json','w'),ensure_ascii=False,indent=1)
print('capacidad práctica C:',out['capacidad_practica'])
print('pico observado',out['pico']['nivel'],'-> uso ~',round(out['pico']['nivel']/len(ocC)*100),'% de la capacidad práctica')

por_cat={}
for c in ['B','C','D','E','F']:
    oc=pack(cap[c],c,'barato')
    por_cat[c]={'teorica':len(cap[c]),'practica':len(oc),'perdidas':len(cap[c])-len(oc)}
out['capacidad_por_tamano']=por_cat
json.dump(out,open('analisis.json','w'),ensure_ascii=False,indent=1)
print('capacidad por tamaño (teórica -> práctica):',{c:(v['teorica'],v['practica']) for c,v in por_cat.items()})
