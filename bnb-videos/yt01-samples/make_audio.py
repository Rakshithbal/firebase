#!/usr/bin/env python3
"""Shared audio for the three Y01 samples: VO + synth pad bed + soft SFX on the shared beats, mastered to -14 LUFS / TP <= -1.5.
Beats (shared by all three scene files via timing.json): rooms snap at L3.start + .25 + i*.30 (6 rooms), L4/L5 starts, end card."""
import os, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from dsp import *  # noqa
HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(os.path.join(HERE, 'timing.json'))); DUR = T['total']; N = int(round(DUR * SR))
Ls = {l['id']: l for l in T['lines']}
def w(lid, word): return next(x['s'] for x in Ls[lid]['words'] if x['w'].lower().strip('.,:') == word)
ROOMS = [Ls['L3']['start'] + .25 + i * .30 for i in range(6)]
END = T['endcard']

def vo():
    out = np.zeros(N)
    for l in T['lines']:
        x, sr = sf.read(os.path.join(HERE, 'vo', l['id'] + '.wav'))
        x = resample_poly(x, SR, sr); s = int(l['wavStart'] * SR); e = min(N, s + len(x)); out[s:e] += x[:e - s]
    return out

def music():
    buf = np.zeros((N + SR * 3, 2))
    L2, L3, L4, L5 = (Ls[k]['start'] for k in ('L2', 'L3', 'L4', 'L5'))
    plan = [(0, L2, [50, 57, 61, 64, 66]), (L2, L3 - L2, [47, 54, 57, 62, 66]), (L3, L4 - L3, [43, 55, 59, 62, 66]),
            (L4, L5 - L4, [45, 57, 61, 64, 66]), (L5, END - L5, [47, 55, 59, 62, 67]), (END, DUR - END + .3, [50, 57, 62, 66, 69])]
    for st, d, ch in plan:
        for k, m in enumerate(ch):
            v = pad_voice(m + 12, d + .3, att=.4 if st else .05, rel=1.0, bright=.8)
            s = int(st * SR); buf[s:s + len(v)] += v * (.5 if k == 0 else .26)
        b = bass_note(ch[0] - 12, d * .95, .55); s = int(st * SR); buf[s:s + len(b), 0] += b * .5; buf[s:s + len(b), 1] += b * .5
    beat = 60 / 96 / 2; tt = 0.0
    while tt < L2 - .2:
        add(buf, soft_pluck(74 if int(tt / beat) % 4 else 69, .25, .35), tt, .16, -.3 if int(tt / beat) % 2 else .3); tt += beat
    tt = L4
    while tt < END - .3:
        add(buf, soft_pluck([62, 66, 69, 66][int((tt - L4) / beat) % 4], .22, .3), tt, .12, .2); tt += beat
    for i, (t0, m) in enumerate(zip(ROOMS, [62, 64, 66, 69, 71, 74])): add(buf, soft_pluck(m, .5, .5), t0, .24, -.4 + .16 * i)
    add(buf, soft_kick(.9), END, .55); add(buf, soft_pluck(74, 1.4, .55), END + .02, .3)
    buf = reverb(buf, size=.55, mix=.28)[:N]
    fo = int(.8 * SR); buf[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    return buf

def sfx():
    buf = np.zeros((N + SR * 2, 2))
    add(buf, s_whoosh(.75, 250, 1800), 0.0, .5, -.2)
    for t0 in (w('L1', 'twenty'), w('L1', 'thirty')): add(buf, s_pop(700, 1400, .1), t0, .35)
    add(buf, s_pop(500, 1000, .12), w('L2', 'too'), .3, -.4)
    for i, t0 in enumerate(ROOMS): add(buf, s_tick(2600 + 120 * i), t0, .3, -.3 + .12 * i)
    add(buf, s_whoosh(.9, 200, 1500), Ls['L4']['start'] - .15, .55, .2)
    for word in ('wall', 'door', 'window'): add(buf, s_pop(800, 1500, .08), w('L4', word), .3)
    add(buf, s_whoosh(.8, 220, 1600), Ls['L5']['start'] - .1, .45, -.2)
    tt = t_(.5); th = np.sin(2 * np.pi * np.cumsum(70 + 40 * np.exp(-tt / .02)) / SR) * np.exp(-tt / .12)
    add(buf, fade_edges(norm(th)), END, .55); add(buf, s_chime(86, 1.4), END + .03, .32, .15); add(buf, s_chime(81, 1.4), END + .09, .2, -.15)
    return reverb(buf[:N], size=.35, mix=.18, seed=9)

v = hp(vo(), 70); v0 = lufs(v); vc = compress_voice(v, -20, 2.5); vc *= db(v0 - lufs(vc))
V = np.stack([vc, vc], 1); VL = lufs(V); m = music(); s = sfx()
m *= db(VL - 12 - lufs(m)); s *= db(VL - 15 - lufs(s)); duck, _ = duck_curve(vc, 7.0)
mix = V + m * duck[:, None] + s; gain = -14.0 - lufs(mix)
for _ in range(6):
    out = tp_limit(mix * db(gain), -2.0); Lv = lufs(out); gain += -14.0 - Lv
    if abs(Lv + 14) < .05: break
fm = os.path.join(HERE, 'final_mix.wav'); sf.write(fm, out[:N].astype(np.float32), SR, subtype='PCM_24')
print('final_mix', ffmpeg_measure(fm))
