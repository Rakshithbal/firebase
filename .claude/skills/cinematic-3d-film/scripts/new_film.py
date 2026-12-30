"""Start a new film folder:  python new_film.py <new folder> [--kit <folder holding three/ and node_modules/playwright-core>] [--chrome <chrome.exe>]
Copies the example film and tools, and writes film.config.json. Nothing is downloaded."""
import argparse, json, os, shutil, sys
a = argparse.ArgumentParser(); a.add_argument('dest'); a.add_argument('--kit', default=os.environ.get('KIT3D', '')); a.add_argument('--chrome', default=os.environ.get('CHROME', 'C:/Program Files/Google/Chrome/Application/chrome.exe')); a.add_argument('--port', type=int, default=8810); o = a.parse_args()
here = os.path.dirname(os.path.abspath(__file__)); skill = os.path.dirname(here); dest = os.path.abspath(o.dest); kit = os.path.abspath(o.kit) if o.kit else ''
need = [('three.js r170 build', 'three/build/three.module.js'), ('three.js addons', 'three/examples/jsm/postprocessing/EffectComposer.js'), ('playwright-core', 'node_modules/playwright-core')]
miss = [n for n, p in need if not kit or not os.path.exists(os.path.join(kit, p))]
if miss: sys.exit('Missing in --kit folder: ' + ', '.join(miss) + '. Point --kit at a folder that has them; ask the user before downloading anything.')
if not os.path.exists(o.chrome): sys.exit('Chrome not found: ' + o.chrome)
if os.path.exists(dest) and os.listdir(dest): sys.exit('Folder is not empty: ' + dest)
shutil.copytree(os.path.join(skill, 'example-ghat'), dest, dirs_exist_ok=True)
for f in ('render.mjs', 'serve.py', 'sheet.py', 'check.py', 'encode.sh'): shutil.copy(os.path.join(here, f), dest)
json.dump({'kit': kit.replace('\\', '/'), 'chrome': o.chrome, 'port': o.port}, open(os.path.join(dest, 'film.config.json'), 'w'), indent=1); print('ready:', dest)
