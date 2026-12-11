from pathlib import Path
import json,re,collections
R=Path(__file__).resolve().parents[1]; s=json.loads((R/'system.json').read_text());idx=json.loads((R/'data/index.json').read_text()); ids=set(); counter=collections.Counter(); portraits=set()
for a in s['esmodules']+s['styles']+[x['path'] for x in s['languages']]+[p['path']+'/CURRENT' for p in s['packs']]:assert (R/a).is_file(),a
for meta in idx:
 a=json.loads((R/'data'/f'{meta["name"]}.json').read_text());assert len(a)==meta['count']
 for d in a:
  assert re.fullmatch('[a-zA-Z0-9]{16}',d['_id']) and d['_id'] not in ids;ids.add(d['_id']);counter[meta['type']]+=1
  if 'img' in d:
   image=d['img'].removeprefix('systems/horizonte-estelar/');assert image.startswith('icons/') or (R/image).is_file(),image;portraits.add(image)
  if meta['type'] in ('Item','Actor'):assert d['type'] in s['documentTypes'][meta['type']]
  if meta['type']=='Actor':
   z=d['system'];cap=[2,3,5,7,9,10,12,14,16,18,20][z['challenge']] if d['type']=='creature' else 5 if d['type']=='real' else 10
   assert all(0<=v<=cap for v in z['attributes'].values()),d['name']
  if meta['type']=='JournalEntry':assert all(p['text']['content'] for p in d['pages'])
for t in (R/'templates').glob('*.hbs'):
 stack=[]
 for k,v in re.findall(r'\{\{([#/])([\w]+)',t.read_text()):
  if k=='#':stack.append(v)
  else:assert stack and stack.pop()==v,(t,v)
 assert not stack,t
assert len(ids)==sum(x['count'] for x in idx)
print('OK:',len(idx),'paquetes;',len(ids),'documentos;',dict(counter),';',len(portraits),'rutas de imagen distintas existentes; manifest y estructura de HBS comprobados.')
print('No se ha probado el render ni la ejecución del sistema dentro de Foundry VTT.')
