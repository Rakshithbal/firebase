"""Start a schematic-switch film:  python new_switch.py <new folder> --kit <folder with three/ and node_modules/playwright-core> [--from lintel|pipes] [--port 8840]
Copies the engine, the parts and one example to change. Nothing is downloaded."""
import argparse, json, os, shutil, sys
a = argparse.ArgumentParser(); a.add_argument('dest'); a.add_argument('--kit', required=True); a.add_argument('--from', dest='src', default='pipes', choices=['lintel', 'pipes']); a.add_argument('--port', type=int, default=8840); a.add_argument('--chrome', default='C:/Program Files/Google/Chrome/Application/chrome.exe'); o = a.parse_args()
S = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); D = os.path.abspath(o.dest); K = os.path.abspath(o.kit)
for p in ('three/build/three.module.js', 'node_modules/playwright-core'):
    if not os.path.exists(os.path.join(K, p)): sys.exit('Missing in --kit folder: ' + p)
if not os.path.exists(o.chrome): sys.exit('Chrome not found: ' + o.chrome)
if os.path.exists(D) and os.listdir(D): sys.exit('Folder is not empty: ' + D)
shutil.copytree(os.path.join(S, 'kit'), D, dirs_exist_ok=True); shutil.copytree(os.path.join(S, 'example-' + o.src), D, dirs_exist_ok=True)
for f in os.listdir(os.path.join(S, 'scripts')):
    if f != 'new_switch.py': shutil.copy(os.path.join(S, 'scripts', f), D)
json.dump({'kit': K.replace('\\', '/'), 'chrome': o.chrome, 'port': o.port}, open(os.path.join(D, 'film.config.json'), 'w'), indent=1); print('ready:', D)
