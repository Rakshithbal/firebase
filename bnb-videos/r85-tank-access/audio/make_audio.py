"""R85 How will anyone reach the water tank?: original synthesized bed + SFX + master (no samples).
Hook: a low hum under L01 while a cleaning bucket slides to the platform, and the ONE slam on "anyone" (card cuts to PLAN A SAFE WAY UP.).
SFX: calendar leaves, water settling, metal rungs and brackets fixed, pops on the lid and the valves, pencil on the plan, bookmark, shimmer on the logo.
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
rng = np.random.default_rng(8585)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'anyone')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def clang(f=620, d=.4):
    """steel fixed to the wall: a short dull ring"""
    tt = t_(d); x = sum(q * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, q, tau in [(1, 1, .09), (2.32, .5, .06), (3.9, .3, .03)])
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 400, 2500) * np.exp(-tt / .006) * .7), .0003, .05)


def slosh(d=1.6):
    """still water in the tank, low and slow"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 200, 900) * (.6 + .4 * np.sin(2 * np.pi * 2.2 * tt) ** 2) * np.sin(np.pi * tt / d) ** .8
    return fade_edges(norm(x), .05, .15)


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
    add(st, A.s_whoosh(1.4, 250, 1200), .2, .14, .2); add(st, clang(420, .3), W('L01', 'cleaning'), .16, .2)   # bucket slides to the platform
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: calendar leaves turn while the dirt settles
    for i in range(8): add(st, A.s_paper(.2), LN['L02']['start'] + .55 + i * .42, .2, .35)
    add(st, slosh(2.4), W('L02', 'safe'), .16, -.2)
    add(st, A.s_pop(520, 1200), W('L02', 'no'), .3, .2); add(st, A.s_pop(640, 1500), W('L02', 'uncleaned'), .45, 0)
    # panel 2: the ladder is bolted on, then the handholds light up
    for i in range(3): add(st, clang(560 + 70 * i), W('L03', 'fixed') + i * .14, .26, -.1 + .1 * i)
    add(st, A.s_pop(520, 1200), W('L03', 'ladder'), .3, -.3); add(st, A.s_tick(), W('L03', 'steps'), .3, -.3)
    add(st, A.s_swish(.4, 900, 3000), W('L03', 'something'), .25, 0); add(st, A.s_pop(640, 1500), W('L03', 'hold') - .2, .45, 0)
    # panel 3: space, lid, valves
    add(st, A.s_swish(.45, 700, 2400), W('L04', 'space') - .1, .28, 0); add(st, A.s_pop(640, 1500), W('L04', 'space'), .45, 0)
    add(st, A.s_pop(560, 1300), W('L04', 'lid') - .05, .38, .1); add(st, A.s_pop(700, 1600), W('L04', 'valves') - .05, .38, .3)
    # panel 4: pencil on the plan, then the route
    add(st, A.s_scribble(.8), LN['L05']['start'] + .1, .3, 0); add(st, A.s_pop(640, 1500), W('L05', 'plan'), .45, 0)
    add(st, A.s_scribble(.9), W('L05', 'not') + .05, .24, -.2); add(st, A.s_tick(), W('L05', 'afterthought') + .5, .32, 0)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
