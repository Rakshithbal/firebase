"""python make_scene.py en T12-B -> eng/mn/<lang>_<ID>/{index.html,timing.json} (manual + 3D teardown scene)"""
import json, os, sys, subprocess, base64
lang, sid = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', '..', 'build')
Tm = json.load(open(os.path.join(B, f'scenes_{lang}', 'timing', f'{sid}.json'))); sc = Tm['scenes'][0]
T = {'total': Tm['total'], 'fps': 30, 'lines': [{'id': 'L01', 'text': sc['text'], 'start': sc['vo_start'], 'end': sc['vo_start'] + sc['vo_dur'], 'words': sc['words']}]}
code = json.loads(subprocess.run(['node', '-e', f"console.log(JSON.stringify(require('{H}/scenes_mn.js')['{sid}']))"], capture_output=True, text=True, check=True).stdout)
mark = 'data:image/png;base64,' + base64.b64encode(open('/home/user/firebase/bnb-videos/brand/bnb_mark_orange.png', 'rb').read()).decode()
d = os.path.join(H, f'{lang}_{sid}'); os.makedirs(d, exist_ok=True)
open(os.path.join(d, 'index.html'), 'w').write(open(os.path.join(H, 'page.html')).read().replace('__SCENE__', code).replace('__TIMING__', json.dumps(T)).replace('__SID__', sid).replace('__MARK__', mark))
json.dump(T, open(os.path.join(d, 'timing.json'), 'w'))
print(d)
