"""R74 Shuttering: original synthesized bed + SFX + master (no samples).
Hook: a low site rumble with footsteps on "walk under" and the ONE slam on "look" (card cuts to LOOK UP FIRST.).
SFX: concrete slosh on the pour, wood ticks on the sheets, drips on "leak", steel knocks and a rattle on "wobble",
pen ticks and a signature on "approve", a pulley creak on "bucket", bookmark, shimmer on the logo.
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
rng = np.random.default_rng(7474)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'look')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def step(d=.16):
    """soft boot on packed earth"""
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(70 + 60 * np.exp(-tt / .01)) / SR) * np.exp(-tt / .035) + bp(rng.standard_normal(len(tt)), 300, 1800) * np.exp(-tt / .02) * .5
    return fade_edges(norm(x), .001, .03)


def clank(f=520, d=.3):
    """steel prop tapped"""
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / u) for r, a, u in [(1, 1, .06), (2.76, .5, .04), (5.4, .25, .02)])
    return fade_edges(norm(x), .0004, .04)


def slosh(d=1.0):
    """wet concrete sliding into the form"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 180, 1400) * (.6 + .4 * np.sin(2 * np.pi * 7 * tt) ** 2) * np.sin(np.pi * tt / d) ** .8
    return fade_edges(norm(x), .05, .1)


def creak(d=.8):
    """pulley turning"""
    tt = t_(d); f = 420 + 60 * np.sin(2 * np.pi * 3.2 * tt); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (np.sin(2 * np.pi * 3.2 * tt) > .2) + .3 * lp(rng.standard_normal(len(tt)), 900)
    return fade_edges(norm(lp(x, 1800) * np.sin(np.pi * tt / d)), .03, .1)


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
    tt = t_(d + .3); rum = lp(rng.standard_normal(len(tt)), 160) * np.minimum(1, tt / .5)
    add(st, fade_edges(norm(rum), .05, .1), 0, .16, 0)
    for i in range(4): add(st, step(), W('L01', 'walk') - .05 + i * .28, .4, -.25 + .5 * (i % 2))
    add(st, A.s_whoosh(.8, 200, 1500), W('L01', 'under') - .4, .3, 0)
    add(st, slosh(1.2), W('L02', 'concrete') - .1, .3, 0)
    add(st, A.s_swish(.4, 800, 3000), W('L02', 'shape') - .08, .25, 0); add(st, A.s_pop(640, 1500), W('L02', 'shape'), .45, 0)
    add(st, A.s_tick(), W('L02', 'shape') + .05, .35, .2); add(st, A.s_pop(420, 700), W('L02', 'holds') - .1, .35, .2)
    add(st, clank(230, .2), W('L03', 'gaps') - .12, .3, .1); add(st, A.s_pop(640, 1500), W('L03', 'gaps'), .45, 0); add(st, A.s_swish(.35, 1200, 4000), W('L03', 'gaps') + .1, .2, .1)
    add(st, slosh(.5), W('L03', 'wet') - .1, .22, 0)
    for i in range(7): add(st, A.s_drop(620 + 60 * (i % 3), 1200 + 90 * (i % 4)), W('L03', 'leak') - .05 + i * .11, .16, -.2 + .1 * (i % 5))
    add(st, A.s_pop(640, 1500), W('L03', 'leak'), .4, 0)
    add(st, clank(520), W('L04', 'props') - .02, .25, .2)
    add(st, A.s_pop(520, 1200), W('L04', 'straight'), .35, 0); add(st, step(), W('L04', 'firm'), .4, .3); add(st, A.s_pop(560, 1250), W('L04', 'firm'), .35, 0); add(st, A.s_tick(), W('L04', 'firm') + .35, .35, .3)
    for i in range(4): add(st, clank(460 + 40 * (i % 2), .16), W('L04', 'wobble') - .15 + i * .13, .22, -.35)
    add(st, A.s_pop(640, 1500), W('L04', 'wobble') - .1, .45, 0)
    for i in range(3): add(st, A.s_tick(), LN['L05']['start'] + .3 + i * .2, .3, -.2)
    add(st, A.s_scribble(.5), W('L05', 'approve') - .02, .35, -.1); add(st, A.s_pop(640, 1500), W('L05', 'approve'), .45, 0)
    add(st, creak(.85), W('L05', 'bucket') - .05, .22, .3)
    # shared: paper flick into the page, whooshes on the camera moves, save + logo
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.5, 300, 2000), LN['L02']['start'] - .3, .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .02, .45, .1)
    for tm in [LN['L02']['start'] + .75, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .4]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
