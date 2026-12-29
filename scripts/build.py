"""Puts the site together in docs/: the built page, the packs of exercises and the service worker."""
import hashlib, json, os, shutil, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
subprocess.run(['npm', 'run', 'build'], check=True)
os.makedirs('docs', exist_ok=True)
for name in os.listdir('docs'):
    if name != 'd':
        path = 'docs/' + name
        shutil.rmtree(path) if os.path.isdir(path) else os.remove(path)
shutil.copytree('web/dist', 'docs', dirs_exist_ok=True)
shutil.copy('licenses.txt', 'docs/licenses.txt')
open('docs/.nojekyll', 'w').close()
files = {'male': [], 'female': [], 'common': []}
for name in sorted(os.listdir('docs/d')):
    if name.endswith('.json'): continue
    kind = 'common' if name.startswith('e-') else 'female' if name[0] == 'f' or 'female' in name else 'male'
    files[kind].append([name, os.path.getsize('docs/d/' + name), hashlib.sha256(open('docs/d/' + name, 'rb').read()).hexdigest()[:16]])
json.dump(files, open('docs/d/files.json', 'w'), separators=(',', ':'))
shell = ['./', 'manifest.webmanifest', 'icon-192.png', 'd/catalog.json', 'd/files.json'] + sorted('assets/' + n for n in os.listdir('docs/assets'))
mark = hashlib.sha256(b''.join(open('docs/' + ('index.html' if n == './' else n), 'rb').read() for n in shell)).hexdigest()[:12]
worker = open('web/sw.js').read().replace("'__SHELL__'", json.dumps(shell)).replace('__MARK__', mark)
open('docs/sw.js', 'w').write(worker)
print(mark, {k: sum(f[1] for f in v) // 10**6 for k, v in files.items()})
