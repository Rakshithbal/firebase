"""Build a one-page notebook scene dir from the Shorts timing: python make_scene.py en T02-B  -> eng/nb/<lang>_<ID>/{index.html,timing.json}"""
import json, os, sys, subprocess
lang, sid = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', '..', 'build')
Tm = json.load(open(os.path.join(B, f'scenes_{lang}', 'timing', f'{sid}.json'))); sc = Tm['scenes'][0]
line = {'id': 'L01', 'text': sc['text'], 'start': sc['vo_start'], 'end': sc['vo_start'] + sc['vo_dur'], 'words': sc['words']}
code = json.loads(subprocess.run(['node', '-e', f"console.log(JSON.stringify(require('{H}/scenes_nb.js')['{sid}']))"], capture_output=True, text=True, check=True).stdout)
SUB = {'T02': 'CURING', 'T06': 'PLASTER', 'T11': 'KITCHEN', 'T14': 'TERRACE'}.get(sid[:3], '')
d = os.path.join(H, f'{lang}_{sid}'); os.makedirs(d, exist_ok=True)
open(os.path.join(d, 'index.html'), 'w').write(open(os.path.join(H, 'page.html')).read().replace('__SCENE__', code).replace('__SUB__', f'BUYNBUILD · ENGINEER’S NOTEBOOK · {SUB}'))
json.dump({'total': Tm['total'], 'fps': 30, 'lines': [line]}, open(os.path.join(d, 'timing.json'), 'w'), ensure_ascii=False)
print(d)
