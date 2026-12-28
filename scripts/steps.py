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
