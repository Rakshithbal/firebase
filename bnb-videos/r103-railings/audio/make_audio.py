"""R103 Railings, check them like a child would: original synthesized bed + SFX + master (no samples).
Hook: a low hum under L01 while a toy ball rolls along the landing, and the ONE slam on "child" (card cuts to CHILD-SAFE?). Then the calm manual bed.
SFX: ball rolling and bouncing, notes on the bars like rungs, a push and a rattling post, the railing set down, loose bolts, bookmark, shimmer on the logo.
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
rng = np.random.default_rng(10303)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'child')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def bar(f=620, d=.5):
    """a steel bar tapped"""
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, 1, .12), (2.76, .5, .07), (5.4, .25, .03)])
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 900, 4000) * np.exp(-tt / .004) * .5), .0003, .05)


def bounce(f=170, d=.2):
    """a rubber toy ball landing"""
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(f + 90 * np.exp(-tt / .012)) / SR) * np.exp(-tt / .045) + bp(rng.standard_normal(len(tt)), 300, 1400) * np.exp(-tt / .01) * .35
    return fade_edges(norm(x), .0005, .03)


def roll(d=1.2):
    """a ball rolling on a hard floor"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 120, 520) * (.65 + .35 * np.sin(2 * np.pi * 7 * tt)) * np.sin(np.pi * tt / d) ** .7
    return fade_edges(norm(x), .05, .1)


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
    add(st, roll(3.4), .35, .2, .1)                                           # ball rolling along the landing
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: the ball rolls to the edge, slips out and lands below; then the bars, one after another, like rungs
    g0 = W('L02', 'gaps'); add(st, roll(1.5), g0 - 1.45, .2, 0); add(st, A.s_pop(520, 1200), g0, .3, .1)
    add(st, bounce(), g0 + .15 + .77, .4, .1); add(st, A.s_swish(.4, 900, 2600, False), g0 + .15, .2, .1)
    for i in range(3): add(st, bar(520 + 110 * i), W('L02', 'climb') + .1 + i * .32, .24, -.2 + .15 * i)
    add(st, A.s_pop(640, 1500), W('L02', 'ladder') - .05, .4, 0)
    # panel 2: height arrow, then the push and the post rattling at its base
    add(st, A.s_pop(520, 1200), W('L03', 'high') - .05, .32, .25)
    add(st, A.s_pop(640, 1500), W('L03', 'firm') + .02, .4, 0); add(st, A.s_swish(.25, 700, 2400), W('L03', 'push') - .3, .25, -.2)
    for i in range(4): add(st, bar(300 + 24 * (i % 2), .2), W('L03', 'push') - .1 + i * .15, .28 - .05 * i, .15)
    # panel 3: the railing is set down on the slab edge, the open drop is marked
    add(st, bounce(110, .25), W('L04', 'railing') + .15, .35, 0); add(st, bar(430), W('L04', 'railing') + .16, .22, 0)
    add(st, A.s_pop(640, 1500), W('L04', 'safety'), .45, 0); add(st, A.s_pop(520, 1200), W('L04', 'not') + .05, .3, .1)
    # panel 4: the drawing rows open, the railing still loose
    add(st, A.s_pop(520, 1200), W('L05', 'engineer'), .3, -.2)
    add(st, A.s_scribble(.35), W('L05', 'height') - .05, .22, .3); add(st, A.s_scribble(.35), W('L05', 'gaps') - .05, .22, .3)
    add(st, A.s_pop(640, 1500), W('L05', 'before'), .45, 0)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
