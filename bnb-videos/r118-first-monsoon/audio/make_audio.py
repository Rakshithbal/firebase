"""R118 What to check in your first monsoon: original synthesized bed + SFX + master (no samples).
Hook: a low hum and a light drizzle under L01, and the ONE slam on "first" as the heavy rain arrives. Then the calm manual bed.
SFX: rain, footstep ticks round the house, water running to the outlet, a puddle plop, camera shutter, paper on the desk,
a soft pop on "comment", shimmer on the logo.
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
rng = np.random.default_rng(11818)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'first')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def rain(d=2.4):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 900, 6000) * np.sin(np.pi * tt / d) ** .6
    return fade_edges(norm(x), .15, .3)


def flow(d=1.6):
    """water running along the terrace and down the pipe"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 300, 1500) * (.6 + .4 * np.sin(2 * np.pi * 11 * tt) ** 2) * np.sin(np.pi * tt / d) ** .8
    return fade_edges(norm(x), .05, .15)


def shutter():
    """phone camera shutter: two short dry clicks"""
    tt = t_(.2); x = np.zeros(len(tt)); c = bp(rng.standard_normal(len(tt)), 1500, 6500) * np.exp(-tt / .007); q = int(.075 * SR)
    x += c; x[q:] += .7 * c[:-q]
    return fade_edges(norm(x), .0004, .02)


def slam(d=2.2):
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def music():
    st = np.zeros((N + SR * 4, 2))
    cm = W('L06', 'comment')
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
        add(st, A.felt_piano(m + 12, 3.5, .28), cm + .05 + j * .035, .85, -.3 + .12 * j)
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
    for i in range(6): add(st, A.s_drop(800 + 70 * (i * 3 % 5), 1500 + 90 * (i * 2 % 5)), .25 + i * .5, .12, -.4 + .16 * i)     # first drops
    add(st, rain(2.0), T_SLAM - .7, .2, 0)
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: walk the house in the rain; ceilings, window corners, terrace on their words
    add(st, rain(3.6), LN['L02']['start'] + .5, .08, 0); add(st, A.s_pop(640, 1500), W('L02', 'walk'), .45, 0)
    add(st, A.s_swish(.4, 900, 3000), W('L02', 'ceilings') - .1, .24, -.2); add(st, A.s_pop(520, 1200), W('L02', 'ceilings'), .28, -.3)
    for i in range(4): add(st, A.s_tick(), W('L02', 'window') - .05 + i * .07, .3, .1 + .1 * i)
    add(st, A.s_pop(520, 1200), W('L02', 'corners') - .05, .28, .3)
    add(st, A.s_swish(.4, 900, 3000), W('L02', 'terrace') - .15, .24, .1); add(st, A.s_pop(520, 1200), W('L02', 'terrace'), .28, 0)
    # panel 2: water runs to the outlet; a puddle stays behind
    add(st, rain(1.6), LN['L03']['start'] - .1, .07, 0); add(st, flow(1.6), W('L03', 'drains') - .15, .2, .2); add(st, A.s_pop(520, 1200), W('L03', 'off'), .28, .35)
    add(st, A.s_drop(420, 900), W('L03', "doesn't") - .05, .34, .1); add(st, A.s_pop(640, 1500), W('L03', 'stand') - .05, .45, 0)
    # panel 3: phone comes up, shutter, date
    add(st, A.s_swish(.4, 700, 2400), LN['L04']['start'] - .2, .24, .2); add(st, shutter(), W('L04', 'photograph') + .12, .42, .15)
    add(st, A.s_pop(520, 1200), W('L04', 'damp') - .05, .28, -.3); add(st, A.s_tick(), W('L04', 'date') - .1, .32, .2); add(st, A.s_pop(640, 1500), W('L04', 'date'), .45, 0)
    # panel 4: the print slides over, tags, the sample warranty card
    add(st, A.s_paper(.4), W('L05', 'show'), .4, -.2); add(st, A.s_pop(520, 1200), W('L05', 'contractor') - .05, .3, .3)
    add(st, A.s_pop(640, 1500), W('L05', 'fresh') - .05, .45, 0); add(st, A.s_paper(.35), W('L05', 'under') - .4, .4, .25)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_pop(480, 1100), W('L06', 'comment'), .55, .1)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
