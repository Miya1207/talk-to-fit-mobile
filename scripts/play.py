"""Writes web/src/steps/play.json: the part of the 3D movement that belongs to each step.

phases.txt has one mark per step for each text (named by its first exercise), phases-extra.txt one for each
extra step, and phases-own.txt the marks of exercises that start somewhere else than the others with the same text.
  s  the pose at the start      o  on the way out    f  the pose farthest from the start
  b  on the way back            of, fb  both         w  the whole movement
  20-45  from 20 to 45 percent of the movement
Out: a frame to hold, [from, to] to repeat, or -1 for the whole movement. The marks were set by eye against pictures of the movements."""
import glob, gzip, json, os, re, struct
import numpy as np
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
JOINTS = 19
catalog = json.load(open('docs/d/catalog.json'))
table = lambda name: dict(l.rstrip('\n').split('|') for l in open(f'scripts/steps/{name}.txt') if l.strip())
phases, extra, own = table('phases'), table('phases-extra'), table('phases-own')
packs = {}

def clip(i):
  if i // 6 not in packs:
    a = gzip.decompress(open(f'docs/d/m{i // 6}.bin', 'rb').read())
    m = struct.unpack('<I', a[:4])[0]
    packs.clear()
    packs[i // 6] = json.loads(a[4:4 + m]), a[4 + m:]
  index, body = packs[i // 6]
  o, s = index[f"clips/{catalog[i]['id']}-male.bin"]
  c = body[o:o + s]
  start = struct.unpack('<I', c[4:8])[0]
  return json.loads(c[8:start].rstrip(b'\0 ')), c[start:]

def away(i):
  """How far the pose of every frame is from the first one."""
  h, c = clip(i)
  floats = lambda key: np.frombuffer(c, '<f4', h['layout'][key][1] // 4, h['layout'][key][0])
  depth, keys = floats('depth'), floats('good').reshape(-1, JOINTS, 12)
  x = depth * (len(keys) - 1)
  a = np.minimum(x.astype(int), len(keys) - 2)
  t = (x - a)[:, None, None]
  d = keys[a] * (1 - t) + keys[a + 1] * t
  d = d - d[0]
  return np.linalg.norm(d[:, :, [3, 7, 11]], axis=2).mean(1) + .08 * np.linalg.norm(d[:, :, [0, 1, 2, 4, 5, 6, 8, 9, 10]], axis=2).mean(1)

def swing(d):
  """The first time the pose goes away and comes back: leave, reach, stay until, return. None for a held pose."""
  F = len(d)
  if d.max() < .012: return None
  x = d / d.max()
  i = next(k for k in range(F) if x[k] > .5)
  j = i
  while j < F and x[j] > .3: j += 1
  top = [k for k in range(i, j) if x[k] > .97 * x[i:j].max()]
  a, b = i, min(j, F - 1)
  while a > 0 and x[a] > .04: a -= 1
  while b < F - 1 and x[b] > .04: b += 1
  return a, top[0], top[-1], b

def part(mark, s, F):
  if mark == 'w': return -1
  if mark == 's': return 0
  if '-' in mark:
    a, b = (min(F - 1, round(int(v) * F / 100)) for v in mark.split('-'))
    return [a, b] if b > a else a
  if not s: return 0
  a, r, e, b = s
  if mark == 'f': return (r + e) // 2
  return {'o': [a, r], 'b': [e, b], 'of': [a, e], 'fb': [r, b]}[mark]

place = {e['name']: i for i, e in enumerate(catalog)}
texts = json.load(open('web/src/steps/zh.json'))
out = {}
for file in sorted(glob.glob('scripts/steps/[a-g].txt')):
  for head in (l[2:].rstrip('\n') for l in open(file) if l.startswith('# ')):
    items = [re.fullmatch(r'(.*?)(?:\[([^\]]*)\])?', x) for x in head.split('; ')]
    for m in items:
      marks = own.pop(m[1]).split() if m[1] in own else phases[items[0][1]].split() + [extra[t] for t in (m[2] or '-').split(',')[1:]]
      i = place[m[1]]
      id, d = catalog[i]['id'], away(i)
      assert len(marks) == len(texts[id]), (m[1], marks, texts[id])
      out[id] = [part(mark, swing(d), len(d)) for mark in marks]
assert set(out) == set(texts) and not own, own
json.dump(out, open('web/src/steps/play.json', 'w'), separators=(',', ':'))
print(len(out), 'exercises;', sum(isinstance(p, list) for v in out.values() for p in v), 'moving parts')
