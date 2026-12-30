"""Start a film:  python new_wireframe.py <new folder> --kit <folder holding three/ and node_modules/playwright-core> [--from home|coffee] [--port 8850]
Copies the engine, one example scene and the tools. Nothing is downloaded."""
import argparse, json, os, shutil, sys
a = argparse.ArgumentParser(); a.add_argument('dest'); a.add_argument('--kit', default=os.environ.get('KIT3D', '')); a.add_argument('--from', dest='src', default='coffee', choices=['home', 'coffee']); a.add_argument('--chrome', default=os.environ.get('CHROME', 'C:/Program Files/Google/Chrome/Application/chrome.exe')); a.add_argument('--port', type=int, default=8850); o = a.parse_args()
here = os.path.dirname(os.path.abspath(__file__)); sk = os.path.dirname(here); dest = os.path.abspath(o.dest); kit = os.path.abspath(o.kit) if o.kit else ''
miss = [p for p in ('three/build/three.module.js', 'three/examples/jsm/postprocessing/EffectComposer.js', 'node_modules/playwright-core') if not kit or not os.path.exists(os.path.join(kit, p))]
if miss: sys.exit('Missing in --kit folder: ' + ', '.join(miss) + '. Ask the user before downloading anything.')
if not os.path.exists(o.chrome): sys.exit('Chrome not found: ' + o.chrome)
if os.path.exists(dest) and os.listdir(dest): sys.exit('Folder is not empty: ' + dest)
shutil.copytree(os.path.join(sk, 'kit'), dest, dirs_exist_ok=True); shutil.copytree(os.path.join(sk, 'example-' + o.src), dest, dirs_exist_ok=True)
for f in ('render.mjs', 'serve.py', 'sheet.py', 'check.py', 'encode.sh', 'gate.sh', 'align.py'): shutil.copy(os.path.join(here, f), dest)
json.dump({'kit': kit.replace('\\', '/'), 'chrome': o.chrome, 'port': o.port}, open(os.path.join(dest, 'film.config.json'), 'w'), indent=1); print('ready:', dest)
