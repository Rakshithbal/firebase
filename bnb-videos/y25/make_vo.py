#!/usr/bin/env python3
"""Y25 draft VO (How NRIs can verify property remotely): Kokoro am_michael per line (optional 'say' = spoken text, 'text' = captions) -> vo/<id>.wav + timing.json (line + estimated word times, section starts)."""
import json, os, re, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__))
KD = sys.argv[1] if len(sys.argv) > 1 else os.environ.get('KOKORO_DIR', os.path.join(HERE, 'kokoro'))
k = Kokoro(os.path.join(KD, 'kokoro-v1.0.onnx'), os.path.join(KD, 'voices-v1.0.bin'))
lines = json.load(open(os.path.join(HERE, 'lines.json')))
t = 0.35; out = []; secs = {}; prev = 0
for l in lines:
    if l['sec'] != prev: t += 1.1 if l['sec'] != 1 else 1.0; prev = l['sec']
    secs.setdefault(l['sec'], round(t, 3))
    a, sr = k.create(l.get('say', l['text']), voice='am_michael', speed=1.0, lang='en-us')
    a = np.asarray(a, np.float32); idx = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, idx[0] - int(.03 * sr)): idx[-1] + int(.06 * sr)]
    sf.write(os.path.join(HERE, 'vo', l['id'] + '.wav'), a, sr); dur = len(a) / sr
    toks = l['text'].split(); w8 = [len(re.sub(r'[^A-Za-z0-9]', '', w)) + 1.5 + (2.5 if re.search(r'[.,:;?]$', w) else 0) for w in toks]
    tot = sum(w8); s = t + .03; words = []
    for w, x in zip(toks, w8): d = (dur - .09) * x / tot; words.append({'w': w, 's': round(s, 3), 'e': round(s + d * .9, 3)}); s += d
    out.append({'id': l['id'], 'sec': l['sec'], 'text': l['text'], 'start': round(t, 3), 'end': round(t + dur, 3), 'wavStart': round(t, 3), 'words': words})
    t += dur + (0.42 if l['sec'] == 0 else 0.32)
total = round(out[-1]['end'] + 3.4, 2)
json.dump({'fps': 30, 'w': 1920, 'h': 1080, 'lines': out, 'secs': secs, 'endcard': round(total - 2.8, 2), 'total': total}, open(os.path.join(HERE, 'timing.json'), 'w'), indent=0)
print('total', total, secs)
