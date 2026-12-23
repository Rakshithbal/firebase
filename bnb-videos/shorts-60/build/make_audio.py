"""Light comedy underscore + SFX per scene + master (-14 LUFS, TP <= -1.5). Synthesised, no samples.
Music: bouncy C-major pluck loop; it stops dead on D01 (record scratch) and comes back on the fix.
Run: python make_audio.py timing_en.json audio_en"""
import json, sys, os, re, numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, lp, hp, bp, t_, norm
T = json.load(open(sys.argv[1])); OUT = sys.argv[2]; DUR = T['total']; N = int(round(DUR * SR))
S = {s['id']: s for s in T['scenes']}
def st(sid): return S[sid]['start']
def cue(sid, word, nth=0):
    k = 0
    for w in S[sid]['words']:
        if re.sub(r'[^a-z]', '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError((sid, word))
music = np.zeros((N, 2)); sfx = np.zeros((N, 2))
_add = add
def add(buf, x, at, gain=1.0, pan=0.0):
    if x.ndim == 2:
        s = int(round(at * SR)); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * gain
    else: _add(buf, x, at, gain, pan)
# ---- music: 112 bpm, I-vi-IV-V in C, pluck + bass + shaker; gap during the D stinger ----
BPM = 112; B = 60 / BPM
D0 = st('D01'); D1 = st('D01') + S['D01']['dur']
CH = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])]
MEL = [72, 76, 79, 76, 74, 72, 69, 72, 72, 77, 76, 72, 71, 74, 79, 74]
t = 0.0; i = 0; end = st('G01') + 3.0
while t < end:
    if not (D0 - 0.05 <= t < D1 + 0.1):
        bass, ch = CH[(i // 8) % 4]
        if i % 2 == 0: add(music, A.bass_note(bass, B * 1.6, .55), t)
        if i % 2 == 1: [add(music, A.soft_pluck(m, B * 0.9, .22), t, pan=p) for m, p in zip(ch, (-.3, 0, .3))]
        add(music, A.soft_pluck(MEL[i % 16], B * 0.7, .30), t, pan=.15)
        add(music, A.shaker(.35), t + B / 2, pan=-.2)
        if i % 4 == 0: add(music, A.soft_kick(.5), t)
    i += 1; t = i * B / 2
# final chord under the logo
for m in (60, 64, 67, 72): add(music, A.pad_voice(m, 3.2, .3, 1.5), st('G01') + .2, .25)
# ---- sfx ----
for k in range(6): add(sfx, A.s_tick(2600 + 120 * k), st('A01') + .35 + k * .42, .45)
add(sfx, A.s_drop(), st('A01') + 2.1, .5)
add(sfx, A.s_pop(), st('T01-B') + .15, .6); add(sfx, A.s_paper(), cue('T01-B', 'pay'), .6)
add(sfx, A.s_whoosh(.9, 200, 1600), cue('T01-C', 'plaster'), .7)
add(sfx, A.s_pop(700, 1500), cue('T01-C', 'whats'), .6); add(sfx, A.s_paper(.3), cue('T01-C', 'whats') + .05, .5)
# record scratch: down-swept band noise + click
d = .38; n = A.noise(d); f = np.linspace(3200, 500, len(n)); x = np.zeros_like(n)
for j in range(0, len(n), 480):
    seg = n[j:j + 480]; x[j:j + len(seg)] = bp(seg, max(200, f[j] * .7), min(9000, f[j] * 1.3))
x *= np.exp(-np.linspace(0, 3, len(x))); add(sfx, np.stack([x, x], 1) * .9, D0 + .02); add(sfx, A.s_click(1800), D0 + .02, .8)
for k, w in enumerate(['walk', 'match', 'note']): add(sfx, A.s_tick(3000 + 200 * k), cue('T01-E', w), .7)
add(sfx, A.s_stamp(), cue('T01-E', 'pay'), .9)
for k, m in enumerate((79, 76, 72, 79)): add(sfx, A.s_chime(m, .6), st('F01') + .1 + k * .13, .35)
add(sfx, A.s_pop(), cue('F01', 'fixing'), .5)
add(sfx, A.s_shimmer(1.2), st('G01') + .1, .6)
A.master(f'{OUT}/narration.wav', music, sfx, f'{OUT}/final_mix.wav', DUR, music_lu=-13, sfx_lu=-14, duck_db=8)
