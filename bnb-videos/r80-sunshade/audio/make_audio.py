"""R80 Every window needs a sunshade: original synthesized bed + SFX + master (no samples).
Hook: rain building under L01 and the ONE slam on "more" (card cuts to SHADE EVERY WINDOW.). Then the calm manual bed.
SFX: rain and drips off the sunshade, a warm chime for the sun, water down the wall, concrete going into the shuttering,
paper for the plan, a soft tick as the house turns, bookmark, shimmer on the logo.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, lp, hp, bp, t_, norm, fade_edges

TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = TIM['video_total']; N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(8080)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'more')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def rainfall(d, dens=1.0):
    """steady rain: soft hiss plus scattered small patters"""
    n = int(d * SR); x = bp(rng.standard_normal(n), 900, 6500) * .35
    for _ in range(int(55 * d * dens)):
        k = rng.integers(0, max(1, n - 700)); tt = np.arange(700) / SR
        x[k:k + 700] += rng.uniform(.2, .8) * np.sin(2 * np.pi * rng.uniform(1200, 3400) * tt) * np.exp(-tt / .0025)
    return fade_edges(norm(x), .25, .3)


def pour(d=.9):
    """concrete sliding into the shuttering: low gravelly noise"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 120, 900) * (.55 + .45 * np.abs(lp(rng.standard_normal(len(tt)), 30) * 14).clip(0, 1)) * np.sin(np.pi * tt / d) ** .6
    return fade_edges(norm(x), .04, .15)


def slam(d=2.2):
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def music():
    st = np.zeros((N + SR * 4, 2))
    save = W('L06', 'save')
    for b, name in enumerate(PROG):
        t0 = M_START + b * BAR
        if t0 > DUR - 1.5: break
        root, notes = CH[name]
        pad = A.pad_voice(notes[0], BAR * 1.02, att=.6, rel=1.4, bright=.6) * .18
        s = int(t0 * SR); e = min(len(st), s + len(pad)); st[s:e] += pad[:e - s]
        pv = A.pad_voice(notes[2], BAR * 1.02, att=.6, rel=1.4, bright=.6) * .12
        e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .9, .38), t0, .7, -.05)
        pat = [(0, 1), (1, 2), (2, 3), (3, 2)] if b % 2 == 0 else [(0, 1), (1.5, 3), (2.5, 2), (3.5, 1)]
        for beat, k in pat:
            add(st, A.felt_piano(notes[k] + 12, BEAT * 1.4, .24), t0 + beat * BEAT, .85, -.25 + .15 * k)
    for j, m in enumerate([50, 57, 62, 66, 69, 74]):
        add(st, A.felt_piano(m + 12, 3.5, .28), save + .05 + j * .035, .85, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.24)
    env = np.ones(N); a = int(M_START * SR); env[:a] = 0
    fi = int(.8 * SR); env[a:a + fi] = np.linspace(0, 1, fi) ** 1.5
    f0 = int((DUR - 2.6) * SR); env[f0:] *= np.linspace(1, 0, N - f0) ** 1.6
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 3, 2))
    d = T_SLAM + .05
    tt = t_(d + .3); hum = lp(np.sin(2 * np.pi * 38 * tt) * (1 + .3 * np.sin(2 * np.pi * 9 * tt)) + .3 * rng.standard_normal(len(tt)), 300) * np.sin(np.pi * tt / (d + .3)) ** 1.2
    add(st, fade_edges(norm(hum), .05, .1), 0, .2, 0)
    add(st, rainfall(LN['L01']['end'] + .2), 0, .16, 0)                       # rain at the bare window
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: rain lands on the sunshade and drips off its edge, then the sun
    r0 = LN['L02']['start'] + .5; add(st, rainfall(W('L02', 'cuts') + .1 - r0, .7), r0, .1, 0)
    add(st, A.s_pop(640, 1500), W('L02', 'projection') + .35, .45, 0)
    add(st, A.s_pop(520, 1200), W('L02', 'rain') - .1, .3, .25)
    for i in range(4): add(st, A.s_drop(900 + 70 * i, 1700 + 90 * i), W('L02', 'rain') + .1 + i * .28, .24, -.2 + .13 * i)
    add(st, A.s_chime(74, 1.1), W('L02', 'cuts') - .1, .26, -.25); add(st, A.s_swish(.5, 600, 2000), W('L02', 'harsh') - .15, .2, 0)
    # panel 2: water runs down, then finds the frame
    r1 = LN['L03']['start'] - .1; add(st, rainfall(LN['L03']['end'] - r1, .8), r1, .1, -.2)
    add(st, A.s_swish(.6, 2400, 700, False), W('L03', 'runs') - .3, .26, -.25)
    add(st, A.s_pop(640, 1500), W('L03', 'leak'), .45, 0)
    for i in range(4): add(st, A.s_drop(760 + 60 * i, 1450 + 90 * i), W('L03', 'leak') + .25 + i * .3, .27, .3 - .08 * i)
    # panel 3: one pour, side boards off, the plan sheet
    add(st, pour(), W('L04', 'cast') - .1, .3, 0); add(st, A.s_pop(640, 1500), W('L04', 'cast'), .45, 0)
    add(st, A.s_click(1500, .05), W('L04', 'lintel') + .05, .3, .1); add(st, A.s_swish(.4, 700, 2200), W('L04', 'lintel') + .05, .2, .1)
    add(st, A.s_paper(.3), W('L04', 'so'), .42, -.35); add(st, A.s_pop(520, 1200), W('L04', 'plan') - .15, .3, .3)
    # panel 4: the house turns, a question on every side
    add(st, A.s_whoosh(2.4, 200, 900), LN['L05']['start'] + .5, .12, 0)
    for i, tm in enumerate([W('L05', 'about') + .1, W('L05', 'right') + .05, W('L05', 'each') + .1]): add(st, A.s_tick(), tm, .3, -.3 + .3 * i)
    add(st, A.s_pop(640, 1500), W('L05', 'depth') - .15, .45, 0)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
