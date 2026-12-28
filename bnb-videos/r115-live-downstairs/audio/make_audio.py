"""R115 Can we live downstairs while building upstairs?: original synthesized bed + SFX + master (no samples).
Hook: a low hum under L01 while block courses are laid upstairs, and the ONE slam on "plan" (card cuts to SAFETY FIRST.). Then the calm manual bed.
SFX: blocks being set, a load settling into the footings, footsteps on two paths, a block falling, a puff of dust, drips on the slab,
a barrier closing, day boxes filling, a soft pop on the comment bubble, shimmer on the logo.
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
rng = np.random.default_rng(11515)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'plan')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def block(f=210, d=.2):
    """a concrete block set on mortar"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 250, 1600) * np.exp(-tt / .018) + .7 * np.sin(2 * np.pi * f * tt) * np.exp(-tt / .03)
    return fade_edges(norm(x), .0005, .03)


def puff(d=.9):
    """a soft cloud of dust"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 500, 2600) * np.minimum(1, tt / .12) * np.exp(-tt / .28)
    return fade_edges(norm(x), .02, .1)


def thud(f=70, d=.45):
    """something heavy landing outside"""
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(f + 50 * np.exp(-tt / .02)) / SR) * np.exp(-tt / .1) + bp(rng.standard_normal(len(tt)), 200, 1400) * np.exp(-tt / .02) * .6
    return fade_edges(norm(x), .0005, .05)


def slam(d=2.2):
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def music():
    st = np.zeros((N + SR * 4, 2))
    save = W('L06', 'comment')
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
    for i in range(9): add(st, block(190 + 14 * (i % 4)), .55 + i * .46, .26, -.3 + .15 * (i % 5))   # block courses going up
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: the planned floor sketched, the engineer tag, then its weight runs down to the footings
    add(st, A.s_scribble(.6), LN['L02']['start'] + .55, .22, 0)
    add(st, A.s_pop(640, 1500), W('L02', 'confirm'), .45, 0)
    add(st, A.s_swish(1.0, 500, 1800, False), W('L02', 'structure') + .1, .22, 0); add(st, A.s_pop(520, 1200), W('L02', 'designed'), .3, .1)
    for i in range(3): add(st, block(120, .25), W('L02', 'designed') + .3 + i * .05, .2, -.3 + .3 * i)
    # panel 2: the family path on the left, then steps up the workers' path on the right
    for i in range(4): add(st, A.s_tick(2600), LN['L03']['start'] - .02 + i * .07, .28, -.4)
    for i in range(14): add(st, block(230 + 10 * i, .1), W('L03', 'separate') - .1 + i * .1, .17, .3)
    add(st, A.s_pop(640, 1500), W('L03', 'path'), .45, 0); add(st, A.s_pop(520, 1200), W('L03', 'workers'), .3, .3)
    # panel 3: a block falls outside, dust, water on the slab
    f0 = W('L04', 'falling') - .15
    add(st, A.s_pop(640, 1500), LN['L04']['start'] + .2, .4, 0)
    add(st, A.s_swish(.6, 500, 2200, False), f0 + .1, .25, .35); add(st, thud(), f0 + .75, .42, .35)
    add(st, puff(), W('L04', 'dust') - .1, .3, -.2)
    for i in range(3): add(st, A.s_drop(800 + 70 * i, 1600 + 90 * i), W('L04', 'water') - .05 + i * .28, .28, .1 - .1 * i)
    add(st, A.s_pop(520, 1200), W('L04', 'slab'), .28, 0)
    # panel 4: the barrier closes the stair, then the seven day boxes fill
    b0 = W('L05', 'away'); add(st, block(150, .3), b0 + .1, .4, .25); add(st, A.s_click(1500, .05), b0 + .2, .25, .3); add(st, A.s_pop(640, 1500), b0, .4, 0)
    for i in range(7): add(st, A.s_tick(2600 + 120 * i), W('L05', 'every') - .02 + i * .06, .34, -.3 + .1 * i)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_pop(420, 1000, .16), W('L06', 'comment') - .02, .5, .1)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
