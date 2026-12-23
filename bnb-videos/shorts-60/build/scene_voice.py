"""Per-scene voice + timing for the 60-scene library.
python scene_voice.py en A01 A02 ...   (or 'all')
-> scenes_<lang>/audio/<ID>.wav (48 kHz) and scenes_<lang>/timing/<ID>.json (one-scene timing for render.mjs)."""
import json, os, sys, re, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from paced_tts import speak
lang = sys.argv[1]; ids = sys.argv[2:]
lines = json.load(open(f'lines_all_{lang}.json'))
if ids == ['all']: ids = list(lines)
ENG = {'en': ('kokoro', 'am_michael')}[lang]
NOM = {'A': 3.0, 'B': 4.0, 'C': 5.0, 'D': 2.0, 'E': 8.0, 'F': 4.0, 'G': 4.5}
LEAD, TAIL = .15, .45
D = f'scenes_{lang}'; os.makedirs(f'{D}/audio', exist_ok=True); os.makedirs(f'{D}/timing', exist_ok=True)
for sid in ids:
    text = lines[sid]; a, sr = speak(text, *ENG); spans = speak.spans
    a = resample_poly(a, 48000, sr).astype(np.float32); vd = len(a) / 48000
    slot = sid[-1] if '-' in sid else sid[0]
    tail = .15 if slot == 'D' else TAIL      # stingers: no dead air at the join
    dur = max(NOM[slot] if slot != 'D' else 0, LEAD + vd + tail) if slot != 'G' else max(NOM[slot], LEAD + vd + 1.6)
    dur = round(np.ceil(dur * 30) / 30, 3)
    words = []; toks = text.split(); k = 0
    for ph, s0, s1 in spans:
        n = len(ph.split()); W = toks[k:k + n]; k += n
        L = [len(re.sub(r'\W', '', w)) + 1 for w in W]; tot = sum(L); c = 0
        for w, l in zip(W, L):
            words.append({'w': w, 's': round(LEAD + s0 + (s1 - s0) * c / tot, 3), 'e': round(LEAD + s0 + (s1 - s0) * (c + l) / tot, 3)}); c += l
    assert k == len(toks), (sid, k, len(toks))
    full = np.zeros(int(round(dur * 48000)), np.float32); i = int(LEAD * 48000); full[i:i + len(a)] = a[:len(full) - i]
    sf.write(f'{D}/audio/{sid}.wav', full, 48000, subtype='PCM_24')
    T = {'id': sid, 'lang': lang, 'total': dur, 'fps': 30, 'w': 1080, 'h': 1920,
         'scenes': [{'id': sid, 'start': 0, 'dur': dur, 'vo_start': LEAD, 'vo_dur': round(vd, 3), 'text': text, 'words': words}]}
    json.dump(T, open(f'{D}/timing/{sid}.json', 'w'), indent=1, ensure_ascii=False)
    print(sid, 'vo', round(vd, 2), 'dur', dur)
