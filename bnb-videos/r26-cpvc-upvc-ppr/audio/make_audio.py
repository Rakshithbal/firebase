"""R26 CPVC, uPVC or PPR: original synthesized bed + SFX + master (no samples).
Hook: three plastic pipes set down (hollow knocks), tag pops on the three names, a dashed marker on "wrong", and the ONE slam
on "leaks" with a burst of drips. Then the calm instruction-manual bed (felt piano + warm pad, D major) under the page.
SFX: whooshes on camera moves, pops on labels, ticks on checks, a geyser hiss for hot water, drips for cold water, pen
scribbles for the drawing marks, a lens sweep on "markings", a gauge tick-up on "test", bookmark, shimmer on the logo.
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
rng = np.random.default_rng(2626)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_LEAKS = W('L01', 'leaks')
T_END = min(DUR - 2.4, LN['L07']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def knock(f=300, d=.35):
    """hollow plastic pipe set down"""
    tt = t_(d); body = np.sin(2 * np.pi * np.cumsum(f * (1 + .25 * np.exp(-tt / .01))) / SR) * np.exp(-tt / .05)
    ring = .4 * np.sin(2 * np.pi * f * 2.3 * tt) * np.exp(-tt / .04)
    return fade_edges(norm(body + ring + bp(rng.standard_normal(len(tt)), 400, 3000) * np.exp(-tt / .006) * .5), .0003, .04)


def slam(d=2.2):
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def hiss(d=1.2):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 2500, 9000) * np.sin(np.pi * tt / d) ** 1.5
    return fade_edges(norm(x), .05, .1)


def music():
    st = np.zeros((N + SR * 4, 2))
    save = W('L07', 'save')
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
    d = T_LEAKS + .05; tt = t_(d)
    drone = (np.sin(2 * np.pi * 55 * tt) + .5 * np.sin(2 * np.pi * 82.5 * tt)) * (.3 + .7 * (tt / d) ** 2)
    add(st, fade_edges(norm(drone), .3, .03), 0, .3, 0)
    for i, p in enumerate([-.4, 0, .4]): add(st, knock(280 + 30 * i), .05 + .18 * i, .5, p)
    for w, p in [('cpvc', -.3), ('upvc', 0), ('ppr', .3)]: add(st, A.s_pop(520, 1250), W('L01', w), .35, p)
    add(st, A.s_scribble(.3), W('L01', 'wrong') - .05, .3, 0)
    add(st, slam(), T_LEAKS - .02, 1.6, 0)
    for i in range(8): add(st, A.s_drop(800 + 90 * (i % 3), 1600 + 150 * (i % 4)), T_LEAKS + .05 + i * .11, .3, -.3 + .08 * i)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .1, .45, .1)
    add(st, A.s_scribble(.3), W('L02', 'best') + .1, .3, 0)
    for k in range(4): add(st, A.s_tick(), W('L02', 'where') - .3 + .15 * k, .25, -.3 + .2 * k)
    for tm in [LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .4, LN['L06']['start'] - .45]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    add(st, hiss(1.2), W('L03', 'hot') - .1, .25, .3); add(st, A.s_pop(520, 1200), W('L03', 'lines'), .3, -.2)
    add(st, A.s_pop(640, 1500), W('L03', 'meant'), .5, 0); add(st, A.s_tick(), LN['L03']['end'] + .1, .3, .4)
    add(st, A.s_drop(900, 1800), W('L04', 'cold'), .35, -.3); add(st, A.s_pop(500, 1100), W('L04', 'outside'), .3, 0)
    add(st, A.s_pop(460, 1000), W('L04', 'drainage'), .3, .3)
    for i in range(3): add(st, A.s_pop(560, 1300, .08), W('L04', 'different') + i * .08, .25, .3)
    add(st, A.s_pop(640, 1500), W('L04', 'type'), .45, 0); add(st, A.s_tick(), W('L04', 'type') + .45, .3, .4)
    add(st, A.s_pop(520, 1200), W('L05', 'plumber'), .3, 0)
    for i in range(3): add(st, A.s_scribble(.3), W('L05', 'every') - .2 + i * .25, .3, .1)
    add(st, A.s_lens(.6), W('L05', 'markings') - .35, .35, .2); add(st, A.s_pop(640, 1500), W('L05', 'site'), .5, 0)
    add(st, A.s_tick(), W('L05', 'site') + .45, .3, .4)
    for i in range(5): add(st, A.s_click(2600 + 200 * i), W('L06', 'test') + .1 + i * .14, .25, .3)
    add(st, A.s_paper(.3), W('L06', 'tiles') - .1, .3, -.2); add(st, A.s_pop(640, 1500), W('L06', 'before'), .5, 0)
    add(st, A.s_tick(), W('L06', 'cover') + .45, .3, .4)
    add(st, A.s_paper(.3), LN['L07']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L07', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
