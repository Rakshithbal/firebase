"""python make_scene.py en T08-B -> eng/bp/<lang>_<ID>/{index.html,timing.json} (R60-engine blueprint scene)"""
import json, os, sys, subprocess
lang, sid = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', '..', 'build')
Tm = json.load(open(os.path.join(B, f'scenes_{lang}', 'timing', f'{sid}.json'))); sc = Tm['scenes'][0]
line = {'id': 'L01', 'text': sc['text'], 'start': sc['vo_start'], 'end': sc['vo_start'] + sc['vo_dur'], 'words': sc['words']}
code = json.loads(subprocess.run(['node', '-e', f"console.log(JSON.stringify(require('{H}/scenes_bp.js')['{sid}']))"], capture_output=True, text=True, check=True).stdout)
d = os.path.join(H, f'{lang}_{sid}'); os.makedirs(d, exist_ok=True)
open(os.path.join(d, 'index.html'), 'w').write(open(os.path.join(H, 'page.html')).read().replace('__SCENE__', code))
json.dump({'total': Tm['total'], 'fps': 30, 'lang': lang, 'lines': [line]}, open(os.path.join(d, 'timing.json'), 'w'), ensure_ascii=False)
print(d)
