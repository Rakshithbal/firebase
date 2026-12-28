"""R91 Where does the terrace water go?: original synthesized bed + SFX + master (no samples).
Hook: hard rain and a low hum under L01, and the ONE slam on "where" (card cuts to PLAN THE DOWNPIPES.). Then the calm manual bed.
SFX: rain (hook, panels 1 and 4), water in the downpipes and into the chamber, a spill on the wall and over the boundary, two pops for
the arguments, pencil strokes on the plan, soft pops for the question marks, bookmark, shimmer on the logo.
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
rng = np.random.default_rng(9191)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'where')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def rainfall(d, soft=False):
    """steady rain: filtered noise with a scatter of close drops"""
    n = int(d * SR); x = bp(rng.standard_normal(n), 900, 5200 if soft else 7500) * .5 + bp(rng.standard_normal(n), 250, 900) * .25
    for at in rng.uniform(0, max(.1, d - .05), int(d * 26)):
        i = int(at * SR); m = min(n - i, int(.02 * SR)); tt = np.arange(m) / SR
        x[i:i + m] += np.sin(2 * np.pi * rng.uniform(1400, 3400) * tt) * np.exp(-tt / .004) * rng.uniform(.3, 1.1)
    return fade_edges(norm(x), .12, .3)


def flow(d=1.8):
    """water running down a pipe"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 300, 1500) * (.6 + .4 * np.sin(2 * np.pi * 11 * tt) ** 2) * np.sin(np.pi * tt / d) ** .8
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
    add(st, rainfall(LN['L01']['end'] + .25), 0, .3, 0)
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: outlets, water down the pipes, into the chamber
    add(st, rainfall(LN['L02']['end'] - LN['L02']['start'], True), LN['L02']['start'] + .3, .1, 0)
    add(st, A.s_pop(520, 1200), W('L02', 'outlets') - .05, .32, -.3); add(st, A.s_pop(560, 1300), W('L02', 'pipes'), .32, -.2)
    add(st, flow(1.8), W('L02', 'pipes') - .3, .24, 0)
    add(st, A.s_pop(640, 1500), W('L02', 'place'), .45, 0)
    for i in range(4): add(st, A.s_drop(700 + 60 * i, 1400 + 90 * i), W('L02', 'place') + .3 + i * .28, .24, .1 + .1 * i)
    # panel 2: spill on the wall, spill next door, then the arguments
    add(st, flow(1.3), W('L03', 'wall') - .3, .24, -.35); add(st, A.s_pop(520, 1200), W('L03', 'wall') - .05, .3, -.3)
    add(st, flow(1.5), W('L03', "neighbour's") - .1, .26, .35); add(st, A.s_pop(520, 1200), W('L03', "neighbour's"), .3, .3)
    add(st, A.s_pop(640, 1500), W('L03', 'stains'), .45, 0)
    for i in range(2): add(st, A.s_pop(380 + 60 * i, 800), W('L03', 'arguments') - .05 + .2 * i, .34, -.1 + .4 * i)
    # panel 3: pencil on the plan
    for i in range(2): add(st, A.s_tick(), W('L04', 'outlets') - .05 + .14 * i, .36, .1 + .2 * i)
    add(st, A.s_scribble(.75), W('L04', 'routes') - .3, .26, .1); add(st, A.s_pop(640, 1500), W('L04', 'plan'), .45, 0)
    add(st, A.s_drop(800, 1600), W('L04', 'drain'), .3, .25); add(st, A.s_scribble(.5), W('L04', 'or') - .05, .2, -.2); add(st, A.s_drop(700, 1500), W('L04', 'pit'), .3, -.35)
    # panel 4: question marks, then the question
    add(st, rainfall(LN['L05']['end'] - LN['L05']['start'], True), LN['L05']['start'], .1, 0)
    for i in range(7): add(st, A.s_pop(460 + 40 * i, 1000 + 60 * i), LN['L05']['start'] - .1 + i * .13, .16, -.3 + .1 * i)
    add(st, A.s_pop(640, 1500), W('L05', 'many'), .45, 0)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
