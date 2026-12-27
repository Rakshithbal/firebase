#!/usr/bin/env python3
"""M01 draft VO (Kokoro am_michael) for one part: python3 make_vo.py partN -> partN/vo/*.wav + partN/timing.json.
Each part opens with a cinematic lead-in (no voice), then segments S__ with a pause between segments."""
import json, os, re, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.join(HERE, sys.argv[1])
KD = '/tmp/claude-0/s/934445136678/scratchpad/kokoro'
k = Kokoro(os.path.join(KD, 'kokoro-v1.0.onnx'), os.path.join(KD, 'voices-v1.0.bin'))
lines = json.load(open(os.path.join(P, 'lines.json')))
OPEN = 12.0 if sys.argv[1] == 'part1' else 10.0
t = OPEN; out = []; secs = {}; prev = None
for l in lines:
    if prev is not None and l['sec'] != prev: t += 1.4
    prev = l['sec']; secs.setdefault(l['sec'], round(t, 3))
    a, sr = k.create(l['text'], voice='am_michael', speed=1.0, lang='en-us')
    a = np.asarray(a, np.float32); idx = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, idx[0] - int(.03 * sr)): idx[-1] + int(.06 * sr)]
    sf.write(os.path.join(P, 'vo', l['id'] + '.wav'), a, sr); dur = len(a) / sr
    toks = l['text'].split(); w8 = [len(re.sub(r'[^A-Za-z0-9]', '', w)) + 1.5 + (2.5 if re.search(r'[.,:;?]$', w) else 0) for w in toks]
    tot = sum(w8); s = t + .03; words = []
    for w, x in zip(toks, w8): d = (dur - .09) * x / tot; words.append({'w': w, 's': round(s, 3), 'e': round(s + d * .9, 3)}); s += d
    out.append({'id': l['id'], 'sec': l['sec'], 'text': l['text'], 'start': round(t, 3), 'end': round(t + dur, 3), 'wavStart': round(t, 3), 'words': words})
    t += dur + 0.32
total = round(out[-1]['end'] + 3.4, 2)
json.dump({'fps': 30, 'w': 1920, 'h': 1080, 'open': OPEN, 'lines': out, 'secs': secs, 'endcard': round(total - 2.8, 2), 'total': total}, open(os.path.join(P, 'timing.json'), 'w'), indent=0)
print(sys.argv[1], 'total', total, secs)
