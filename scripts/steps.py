"""Writes web/src/steps/{zh,en}.json: how to do every exercise, from the texts in scripts/steps.

The texts are ours, in plain words. The movements were checked against the public domain dataset
https://github.com/yuhonas/free-exercise-db (Unlicense); `@` lines name the entries that were used."""
import json, os, re, sys, glob
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def table(name):
  out = {}
  for line in open(f'scripts/steps/{name}.txt'):
    if line.strip():
      key, zh, en = line.rstrip('\n').split('|')
      assert key not in out, key
      out[key] = (zh, en)
  return out
parts, extra = table('parts'), table('extra')
used = set()
catalog = {e['name']: e['id'] for e in json.load(open('docs/d/catalog.json'))}
zh, en, refs = {}, {}, {}
for file in sorted(glob.glob('scripts/steps/[a-g].txt')):
  lines = open(file).read().strip('\n').split('\n')
  assert len(lines) % 4 == 0, (file, len(lines))
  for i in range(0, len(lines), 4):
    head, ref, z, e = lines[i:i + 4]
    assert head[:2] == '# ' and ref[:2] == '@ ' and z[:2] == 'z ' and e[:2] == 'e ', (file, i, head)
    zs, es = z[2:].split(' / '), e[2:].split(' / ')
    assert len(zs) == len(es), (head, len(zs), len(es))
    for item in head[2:].split('; '):
      m = re.fullmatch(r'(.*?)(?:\[([^\]]*)\])?', item)
      name, tags = m[1], (m[2] or '-').split(',')
      assert name in catalog, name
      id = catalog[name]
      assert id not in zh, name
      assert ('{h}' in z) == (tags[0] != '-'), (name, tags)
      more = [extra[t] for t in tags[1:]]
      used.update(tags)
      for steps, k, out in ((zs, 0, zh), (es, 1, en)):
        out[id] = [parts[tags[0]][k] if s == '{h}' else s for s in steps] + [x[k] for x in more]
      refs[id] = [r.strip() for r in ref[2:].split(';')]
missing = [n for n, i in catalog.items() if i not in zh]
assert not missing, missing
print(len(zh), 'exercises, unused:', (set(parts) | set(extra)) - used)
if len(sys.argv) > 1:
  names = {x['name'] for x in json.load(open(sys.argv[1]))}
  print('not in the dataset:', {r for list in refs.values() for r in list if r not in names})
os.makedirs('web/src/steps', exist_ok=True)
json.dump(zh, open('web/src/steps/zh.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(en, open('web/src/steps/en.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(refs, open('web/src/steps/refs.json', 'w'), ensure_ascii=False, separators=(',', ':'))

# What makes the exercise work: how to get ready, the detail that matters, what to feel, and the usual mistake.
# One text for each kind of movement, and tips-map.txt says which kind every block of a.txt to g.txt is.
# A heading `= kind !tag,tag` names the shared warnings of hazards.txt and the joints that it loads.
# The lines are p(repare), k(ey), f(eel), x (mistake > cure) and sometimes d(anger). ` / ` parts the short points.
JOINTS = {'neck', 'shoulder', 'elbow', 'wrist', 'lowback', 'hip', 'knee', 'ankle'}
hazards = [l.rstrip('\n').split('|') for l in open('scripts/steps/hazards.txt')]
assert all(len(h) == 4 for h in hazards)
words = [l.rstrip('\n').split('|') for l in open('scripts/steps/words.txt')]
assert all(len(w) == 4 for w in words)
tips, tags, key = {}, {}, None
for name in ('tips-1', 'tips-2', 'tips-3'):
  for line in open(f'scripts/steps/{name}.txt'):
    line = line.rstrip('\n')
    if line.startswith('= '):
      key, _, t = line[2:].partition(' !')
      assert key not in tips, key
      tips[key], tags[key] = ({}, {}), t.split(',') if t else []
      assert set(tags[key]) <= JOINTS | {h[0] for h in hazards}, (key, t)
    elif line:
      kind, both = line[0], line[2:].split(' | ')
      assert len(both) == 2 and kind == 'pkfxd'[len(tips[key][0])], (key, line)
      parts_of = [[p.strip() for p in t.split(' / ')] for t in both]
      assert len(parts_of[0]) == len(parts_of[1]), (key, line)
      for out, list in zip(tips[key], parts_of):
        if kind == 'x':
          list = [p.split(' > ') for p in list]
          assert all(len(p) == 2 for p in list), (key, line)
        out[kind] = [q for q in re.split(r'。|(?<=[a-z])\. (?=[A-Z])', list[0].rstrip('.')) if q] if kind == 'd' else list
assert all(set('pkfx') <= set(t[0]) for t in tips.values())
kinds, single, added = {}, {}, {}
for line in open('scripts/steps/tips-map.txt'):
  first, *rest = line.split()
  if first == '!': added.setdefault(catalog[line.rstrip('\n').split(' ', 2)[2]], []).append(rest[0])
  elif first == '+': single[line.rstrip('\n').split(' ', 2)[2]] = rest[0]
  else: kinds[first] = rest
of = {}
for file in sorted(glob.glob('scripts/steps/[a-g].txt')):
  heads = [l[2:].rstrip('\n') for l in open(file) if l.startswith('# ')]
  mine = kinds[os.path.basename(file)[0]]
  assert len(heads) == len(mine), (file, len(heads), len(mine))
  for head, kind in zip(heads, mine):
    for item in head.split('; '):
      name = re.sub(r'\[.*', '', item)
      of[catalog[name]] = single.pop(name, kind)
assert set(of) == set(zh) and not single, single
assert set(of.values()) == set(tips), set(tips) ^ set(of.values())
for k, lang in enumerate(('zh', 'en')):
  out = {'kinds': {key: t[k] for key, t in tips.items()}, 'hazards': {h[0]: h[2 + k] for h in hazards}, 'words': [[w[2 * k], w[2 * k + 1]] for w in words]}
  json.dump(out, open(f'web/src/steps/tips-{lang}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump({'of': of, 'tags': tags, 'added': added, 'who': {h[0]: h[1].split(',') if h[1] else [] for h in hazards}}, open('web/src/steps/tips-of.json', 'w'), separators=(',', ':'))
print(len(tips), 'kinds of tips')
