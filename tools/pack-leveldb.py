#!/usr/bin/env python3
"""Create portable native LevelDB compendium directories from bundled JSON.
Uses standard LevelDB log/manifest format; LevelDB recovers and compacts at open.
No third party dependencies. Run only on a fresh staging directory, never live data.
Key layout follows Foundry CLI: !journal.pages!parent.page and parent ID lists.
"""
from pathlib import Path
import json, struct, copy, sys
ROOT=Path(__file__).resolve().parents[1]
BLOCK=32768
POLY=0x82F63B78
TABLE=[]
for i in range(256):
 c=i
 for _ in range(8):c=(c>>1)^POLY if c&1 else c>>1
 TABLE.append(c)
def crc32c(data):
 c=0xffffffff
 for b in data:c=TABLE[(c^b)&255]^(c>>8)
 return c^0xffffffff
def masked(data):
 c=crc32c(data);return (((c>>15)|(c<<17))+0xa282ead8)&0xffffffff
def varint(n):
 out=bytearray()
 while n>=128:out.append((n&127)|128);n>>=7
 out.append(n);return bytes(out)
def lp(b):return varint(len(b))+b
def log_record(buf, payload):
 start=0
 while start<len(payload):
  offset=len(buf)%BLOCK;remain=BLOCK-offset
  if remain<7:buf.extend(b'\0'*remain);remain=BLOCK
  n=min(remain-7,len(payload)-start);end=start+n==len(payload)
  kind=1 if start==0 and end else 2 if start==0 else 4 if end else 3
  fragment=payload[start:start+n];buf.extend(struct.pack('<IHB',masked(bytes([kind])+fragment),n,kind));buf.extend(fragment);start+=n
 return buf
COL={'Actor':'actors','Item':'items','JournalEntry':'journal'}
def flatten(doc,collection):
 d=copy.deepcopy(doc);key=f'!{collection}!{d["_id"]}';out={}
 if collection=='journal':
  pages=d.pop('pages',[]);d['pages']=[p['_id'] for p in pages];d.setdefault('categories',[])
  for p in pages:out[f'!journal.pages!{d["_id"]}.{p["_id"]}']=p
 out[key]=d;return out

def read_records(data):
 out=[];pieces=[];pos=0
 while pos<len(data):
  if BLOCK-pos%BLOCK<7:pos+=BLOCK-pos%BLOCK;continue
  if len(data)-pos<7:break
  checksum,n,kind=struct.unpack_from('<IHB',data,pos);pos+=7
  if kind==0 and n==0:pos+=BLOCK-pos%BLOCK;continue
  frag=data[pos:pos+n];pos+=n
  assert checksum==masked(bytes([kind])+frag) and len(frag)==n
  if kind==1:assert not pieces;out.append(frag)
  elif kind==2:assert not pieces;pieces=[frag]
  elif kind==3:assert pieces;pieces.append(frag)
  elif kind==4:assert pieces;pieces.append(frag);out.append(b''.join(pieces));pieces=[]
  else:raise AssertionError(kind)
 assert not pieces
 return out

def read_var(b,i):
 n=0;s=0
 while True:
  v=b[i];i+=1;n|=(v&127)<<s
  if not v&128:return n,i
  s+=7

def read_lp(b,i):n,i=read_var(b,i);return b[i:i+n],i+n

def read_batch(batch):
 seq,count=struct.unpack_from('<QI',batch);i=12;out={}
 for _ in range(count):
  assert batch[i]==1;i+=1;k,i=read_lp(batch,i);v,i=read_lp(batch,i);out[k.decode()]=json.loads(v)
 assert i==len(batch);return seq,out

def build():
 assert crc32c(b'123456789')==0xe3069283
 index=json.loads((ROOT/'data/index.json').read_text());total=0
 for p in index:
  folder=ROOT/'packs'/p['name'];folder.mkdir(exist_ok=True,parents=True)
  if any(x.name not in {'.keep','CURRENT','MANIFEST-000001','000002.log'} for x in folder.iterdir()):raise RuntimeError(f'{folder}: no sobrescribir una base abierta o modificada.')
  data=json.loads((ROOT/'data'/f'{p["name"]}.json').read_text());entries={}
  for d in data:
   for k,v in flatten(d,COL[p['type']]).items():assert k not in entries;entries[k]=v
  # VersionEdit: comparator, log number, next file number, last sequence, previous log.
  edit=varint(1)+lp(b'leveldb.BytewiseComparator')+varint(2)+varint(2)+varint(3)+varint(3)+varint(4)+varint(0)+varint(9)+varint(0)
  manifest=bytes(log_record(bytearray(),edit));(folder/'MANIFEST-000001').write_bytes(manifest);(folder/'CURRENT').write_bytes(b'MANIFEST-000001\n')
  wal=bytearray();seq=1;items=sorted(entries.items())
  for start in range(0,len(items),20):
   chunk=items[start:start+20];b=bytearray(struct.pack('<QI',seq,len(chunk)))
   for k,v in chunk:b.extend(b'\x01'+lp(k.encode())+lp(json.dumps(v,ensure_ascii=False,separators=(',',':')).encode()))
   log_record(wal,bytes(b));seq+=len(chunk)
  (folder/'000002.log').write_bytes(wal);(folder/'.keep').unlink(missing_ok=True)
  # Decode every record, checksum and nested Journal mapping independently of writer.
  assert read_records(manifest)==[edit];decoded={};expected_seq=1
  for batch in read_records((folder/'000002.log').read_bytes()):
   got,records=read_batch(batch);assert got==expected_seq;expected_seq+=len(records);decoded.update(records)
  assert decoded==entries
  for k,v in decoded.items():
   if k.startswith('!journal!'):
    assert all(f'!journal.pages!{v["_id"]}.{i}' in decoded for i in v['pages'])
  total+=len(entries);print(f'{p["name"]}: {len(data)} documentos, {len(entries)} registros binarios, CRC correcto')
 print(f'{len(index)} bases; {total} registros LevelDB validados por lectura propia.')
if __name__=='__main__':build()
