#!/usr/bin/env python3
"""Y68 audio (Before the final payment: the handover snag list): VO + slow pad bed (chord per ~4 bars, new colour per section) + soft SFX on section starts and key beats. -14 LUFS, TP <= -1.5."""
import os, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
from dsp import *  # noqa
HERE = os.path.dirname(os.path.abspath(__file__))
T = json.load(open(os.path.join(HERE, 'timing.json'))); DUR = T['total']; N = int(round(DUR * SR)); END = T['endcard']
Ls = {l['id']: l for l in T['lines']}; SEC = {int(k): v for k, v in T['secs'].items()}
def w(lid, word): return next((x['s'] for x in Ls[lid]['words'] if x['w'].lower().strip('.,:;?') == word), Ls[lid]['start'])

def vo():
    out = np.zeros(N)
    for l in T['lines']:
        x, sr = sf.read(os.path.join(HERE, 'vo', l['id'] + '.wav')); x = resample_poly(x, SR, sr); s = int(l['wavStart'] * SR); e = min(N, s + len(x)); out[s:e] += x[:e - s]
    return out

PROG = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 66], [43, 55, 59, 62, 66], [45, 57, 61, 64, 66]]
def music():
    buf = np.zeros((N + SR * 4, 2)); bar = 60 / 84 * 4; t = 0.0; i = 0
    while t < END:
        d = min(bar * 2, END - t); ch = PROG[i % 4]
        for k, m in enumerate(ch):
            v = pad_voice(m + 12, d + .4, att=.6, rel=1.2, bright=.7); s = int(t * SR); buf[s:s + len(v)] += v * (.45 if k == 0 else .22)
        b = bass_note(ch[0] - 12, d * .95, .5); s = int(t * SR); buf[s:s + len(b), 0] += b * .45; buf[s:s + len(b), 1] += b * .45
        t += d; i += 1
    beat = 60 / 84 / 2; t = 0.0; n = 0
    while t < END - .5:   # very soft pulse, rests in the first beat of each section
        ch = PROG[int(t / (bar * 2)) % 4]
        if not any(0 < t - s0 < 2.0 for s0 in SEC.values()): add(buf, soft_pluck(ch[2 + n % 3] + 12, .22, .25), t, .07, .3 if n % 2 else -.3)
        t += beat; n += 1
    add(buf, soft_kick(.9), END, .55); add(buf, soft_pluck(74, 1.6, .55), END + .02, .3)
    buf = reverb(buf, size=.6, mix=.3)[:N]; fo = int(1.0 * SR); buf[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
    return buf

def sfx():
    buf = np.zeros((N + SR * 2, 2))
    add(buf, s_whoosh(.75, 250, 1800), 0.0, .5, -.2)
    for lid in ('L1', 'L3'): add(buf, s_pop(700, 1400, .1), Ls[lid]['start'], .35)
    for i, wd in enumerate(('notebook', 'coin', 'lamp', 'bucket', 'phone')): add(buf, s_tick(2600 + 120 * i), w('L4', wd), .3, -.3 + .12 * i)   # kit tray items
    for k, s0 in SEC.items():
        if k: add(buf, s_whoosh(.9, 200, 1500), s0 - .3, .5, .2 if k % 2 else -.2)
    for lid in [l for l in ("S1_2", "S2_4", "S3_3", "S4_3", "S5_3") if l in Ls]: add(buf, s_pop(600, 1200, .1), Ls[lid]['start'], .35)
    for lid in [l for l in ("S1_6", "S3_5", "S4_5", "S5_4", "S6_2") if l in Ls]: add(buf, s_tick(2800), Ls[lid]['start'] + .1, .3)
    tt = t_(.5); th = np.sin(2 * np.pi * np.cumsum(70 + 40 * np.exp(-tt / .02)) / SR) * np.exp(-tt / .12)
    add(buf, fade_edges(norm(th)), END, .55); add(buf, s_chime(86, 1.4), END + .03, .32, .15); add(buf, s_chime(81, 1.4), END + .09, .2, -.15)
    return reverb(buf[:N], size=.35, mix=.18, seed=9)

v = hp(vo(), 70); v0 = lufs(v); vc = compress_voice(v, -20, 2.5); vc *= db(v0 - lufs(vc))
V = np.stack([vc, vc], 1); VL = lufs(V); m = music(); s = sfx()
m *= db(VL - 13 - lufs(m)); s *= db(VL - 16 - lufs(s)); duck, _ = duck_curve(vc, 7.0)
mix = V + m * duck[:, None] + s; gain = -14.0 - lufs(mix)
for _ in range(6):
    out = tp_limit(mix * db(gain), -2.0); Lv = lufs(out); gain += -14.0 - Lv
    if abs(Lv + 14) < .05: break
fm = os.path.join(HERE, 'final_mix.wav'); sf.write(fm, out[:N].astype(np.float32), SR, subtype='PCM_24'); print('final_mix', ffmpeg_measure(fm))
