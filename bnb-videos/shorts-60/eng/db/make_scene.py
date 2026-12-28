"""python make_scene.py en T16-B -> eng/db/<lang>_<ID>/ project (timing files + asset links) for render_db.py"""
import json, os, sys
lang, sid = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); B = os.path.join(H, '..', '..', 'build')
Tm = json.load(open(os.path.join(B, f'scenes_{lang}', 'timing', f'{sid}.json'))); sc = Tm['scenes'][0]
d = os.path.join(H, f'{lang}_{sid}'); os.makedirs(os.path.join(d, 'audio'), exist_ok=True)
line = {'id': 'L01', 'text': sc['text'], 'start': sc['vo_start'], 'end': sc['vo_start'] + sc['vo_dur'], 'words': sc['words']}
json.dump({'lines': [line]}, open(os.path.join(d, 'timing_michael.json'), 'w'), ensure_ascii=False)
json.dump({'total_duration': Tm['total'], 'segments': [{'id': 1, 'start': line['start'], 'end': line['end'], 'vo': line['text']}]}, open(os.path.join(d, 'audio', 'timing.json'), 'w'))
for n in ('assets', 'fonts'):
    p = os.path.join(d, n)
    if not os.path.lexists(p): os.symlink(f'/home/user/firebase/bnb-videos/style-samples/01-document-board/{n}', p)
print(d)
