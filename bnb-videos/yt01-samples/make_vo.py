#!/usr/bin/env python3
"""Kokoro draft VO (am_michael) for the three Y01 samples -> vo/L*.wav + timing.json.
Word times are estimated by letter count inside each trimmed line (draft only; swap for real alignment with the final voice)."""
import json, os, re, sys, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
HERE = os.path.dirname(os.path.abspath(__file__))
KD = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/s/934445136678/scratchpad/kokoro'
k = Kokoro(os.path.join(KD, 'kokoro-v1.0.onnx'), os.path.join(KD, 'voices-v1.0.bin'))
lines = json.load(open(os.path.join(HERE, 'lines.json')))
GAP, LEAD, TAIL_END = 0.42, 0.35, 3.0   # pause between lines, start pad, end-card time after last line
t = LEAD; out = []
for l in lines:
    a, sr = k.create(l['text'], voice='am_michael', speed=1.0, lang='en-us')
    a = np.asarray(a, dtype=np.float32); env = np.abs(a) > 0.01; idx = np.where(env)[0]
    a = a[max(0, idx[0] - int(.03 * sr)): idx[-1] + int(.06 * sr)]
    sf.write(os.path.join(HERE, 'vo', l['id'] + '.wav'), a, sr)
    dur = len(a) / sr
    toks = l['text'].split(); w8 = [len(re.sub(r'[^A-Za-z0-9]', '', w)) + 1.5 + (2.5 if re.search(r'[.,:]$', w) else 0) for w in toks]
    tot = sum(w8); s = t + .03; words = []
    for w, x in zip(toks, w8):
        d = (dur - .09) * x / tot; words.append({'w': w, 's': round(s, 3), 'e': round(s + d * .9, 3)}); s += d
    out.append({'id': l['id'], 'text': l['text'], 'start': round(t, 3), 'end': round(t + dur, 3), 'wavStart': round(t, 3), 'words': words})
    t += dur + GAP
total = round(out[-1]['end'] + TAIL_END, 2)
json.dump({'fps': 30, 'w': 1920, 'h': 1080, 'lines': out, 'endcard': round(total - 2.8, 2), 'total': total}, open(os.path.join(HERE, 'timing.json'), 'w'), indent=1)
print('total', total, [(o['id'], o['start'], o['end']) for o in out])
