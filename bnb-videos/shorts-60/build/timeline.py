"""Recipe + per-scene voice -> timing_<lang>.json (scene starts, voice starts, estimated word times) + narration.wav (48 kHz).
Run: python timeline.py recipe_S01.json en
Slot lengths flex a little (A 3.5, B 3.6, C 5.2, D 1.7, E 7.9, F 3.6, G 4.5 = 30.0 s) so each line fits with slack."""
import json, sys, re, numpy as np, soundfile as sf
from scipy.signal import resample_poly
R = json.load(open(sys.argv[1])); lang = sys.argv[2]
lines = json.load(open(f'lines_{lang}.json')); A = f'audio_{lang}'
SR = 48000; LEAD = 0.12
t = 0.0; scenes = []
for sid, d in R['scenes']:
    a, sr = sf.read(f'{A}/{sid}.wav'); a = resample_poly(a, SR, sr) if sr != SR else a
    vd = len(a) / SR; assert vd + LEAD < d, (sid, vd, d)
    text = lines[sid]; toks = text.split(); W = [len(re.sub(r'\W', '', w)) + 1 for w in toks]; tot = sum(W); c = 0; words = []
    for w, n in zip(toks, W):
        s = t + LEAD + vd * c / tot; c += n; words.append({'w': w, 's': round(s, 3), 'e': round(t + LEAD + vd * c / tot, 3)})
    scenes.append({'id': sid, 'start': round(t, 3), 'dur': d, 'vo_start': round(t + LEAD, 3), 'vo_dur': round(vd, 3), 'text': text, 'words': words, '_a': a})
    t += d
total = round(t, 3); N = int(round(total * SR)); nar = np.zeros(N)
for s in scenes:
    i = int(round(s['vo_start'] * SR)); a = s.pop('_a'); nar[i:i + len(a)] += a[:N - i]
sf.write(f'{A}/narration.wav', nar.astype(np.float32), SR, subtype='PCM_24')
json.dump({'id': R['id'], 'lang': lang, 'total': total, 'fps': 30, 'w': 1080, 'h': 1920, 'scenes': scenes}, open(f'timing_{lang}.json', 'w'), indent=1, ensure_ascii=False)
print('total', total, [(s['id'], s['start'], s['vo_dur']) for s in scenes])
