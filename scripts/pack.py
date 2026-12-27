import json,os,gzip,struct,sys,shutil
"""python3 scripts/pack.py <data folder of talktofit-3d-exercises> docs/d 6"""
R=sys.argv[1].rstrip("/")+"/";O=sys.argv[2];N=int(sys.argv[3])
shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
cat=json.load(open(R+'catalog.json'))
def hdr(p):
    b=open(p,'rb').read();s=struct.unpack('<I',b[4:8])[0]
    return json.loads(b[8:s].rstrip(b'\0 '))
def pack(name,files):
    idx={};body=b''
    for f in files:
        b=open(R+f,'rb').read();pad=-len(body)%16;body+=b'\0'*pad;idx[f]=[len(body),len(b)];body+=b
    j=json.dumps(idx,separators=(',',':')).encode();j+=b' '*(-(len(j)+4)%16)
    data=gzip.compress(struct.pack('<I',len(j))+j+body,9,mtime=0)
    open(f'{O}/{name}','wb').write(data);return len(data)
from collections import Counter
need={}
use=Counter()
for sex in('male','female'):
    for i in range(0,len(cat),N):
        eq=set()
        for e in cat[i:i+N]:
            h=hdr(R+f"clips/{e['id']}-{sex}.bin")
            eq|={x for x in[h.get('prop'),h.get('stationary'),*[p[0] for p in h.get('pieces',[])],*h.get('rigid',[])] if x}
        use.update(eq)
common={k for k,v in use.items() if v>4}
sizes=[];where={}
for sex in('male','female'):
    for i in range(0,len(cat),N):
        fs=[];eq=set()
        for e in cat[i:i+N]:
            c=f"clips/{e['id']}-{sex}.bin";h=hdr(R+c);fs.append(c)
            eq|={x for x in[h.get('prop'),h.get('stationary'),*[p[0] for p in h.get('pieces',[])],*h.get('rigid',[])] if x}
        for q in sorted(eq-common): fs+= [f'equipment/{q}.json',f'equipment/{q}.bin']
        s=pack(f'{sex[0]}{i//N}.bin',fs);sizes.append(s)
co=0
for q in common: co+=pack(f'e-{q}.bin',[f'equipment/{q}.json',f'equipment/{q}.bin'])
print('common',len(common),co/1e6)
rig=0
for f in sorted({x[:-5] for x in os.listdir(R+'rigs') if x.endswith('.json')}):
    rig+=pack(f'{f}.bin',[f'rigs/{f}.json',f'rigs/{f}.bin'])
print(N,len(sizes),'files',sum(sizes)/1e6,'MB; avg',sum(sizes)/len(sizes)/1e6,'max',max(sizes)/1e6,'rigs',rig/1e6)
shutil.copy(R+'catalog.json',O)
from PIL import Image
for s in('male','female'): Image.open(R+f'skins/{s}.jpg').convert('RGB').resize((1024,1024),Image.LANCZOS).save(f'{O}/{s}-1024.jpg','JPEG',quality=85)
