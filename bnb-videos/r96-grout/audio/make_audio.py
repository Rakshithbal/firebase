"""R96 Grout: what fills the joints matters: original synthesized bed + SFX + master (no samples).
Hook: a low hum under L01 while a loose floor tile settles in, and the ONE slam on "lines" (card cuts to ASK ABOUT THE GROUT.).
SFX: tile clinks, grout pressed into the joints, a small crack, water drops, sponge wipes, a tick for each question, bookmark, shimmer on the logo.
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
rng = np.random.default_rng(9696)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'lines')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def clink(f=1500, d=.22):
    """a glazed tile set down on its bed"""
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, 1, .03), (1.71, .6, .022), (2.63, .35, .014)])
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 300, 1800) * np.exp(-tt / .008) * .7), .0003, .03)


def spread(d=.5):
    """grout pressed along a joint, or a damp sponge pulled across tiles: a soft gritty stroke"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 700, 3200) * np.sin(np.pi * tt / d) ** 1.3 * (.75 + .25 * np.sin(2 * np.pi * 17 * tt))
    return fade_edges(norm(x), .02, .08)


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
    add(st, A.s_whoosh(1.4, 250, 1200), .2, .14, .1); add(st, clink(1300), T_SLAM - .52, .3, 0)   # loose tile settles in
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: grout fills the joints, then stain, crack, water
    for i in range(3): add(st, spread(.5), W('L02', 'fills') - .05 + i * .16, .24, -.3 + .3 * i)
    add(st, A.s_pop(640, 1500), W('L02', 'poor'), .45, 0)
    add(st, A.s_pop(480, 1000), W('L02', 'stain') - .05, .3, -.3); add(st, A.s_crack(), W('L02', 'crack') - .05, .3, 0)
    for i in range(3): add(st, A.s_drop(800 + 60 * i, 1600 + 100 * i), W('L02', 'water') - .35 + i * .35, .3, .3)
    # panel 2: which grout, bathroom, kitchen counter
    add(st, A.s_pop(640, 1500), W('L03', 'which'), .45, 0)
    add(st, A.s_swish(.35, 900, 3000), W('L03', 'bathrooms') - .12, .25, -.3); add(st, A.s_pop(520, 1200), W('L03', 'bathrooms'), .32, -.3)
    add(st, A.s_swish(.35, 900, 3000), W('L03', 'kitchen') - .12, .25, .3); add(st, A.s_pop(560, 1300), W('L03', 'kitchen'), .32, .3)
    # panel 3: joints filled, the half-filled one caught, then the sponge
    for i in range(3): add(st, spread(.55), LN['L04']['start'] + .1 + i * .4, .22, -.3 + .3 * i)
    add(st, A.s_tick(), W('L04', 'filled') + .1, .34, -.1); add(st, A.s_pop(640, 1500), W('L04', 'fully'), .45, 0)
    add(st, A.s_tick(), W('L04', 'evenly') + .25, .34, .1)
    for i in range(3): add(st, spread(.42), W('L04', 'cleaned') - .08 + i * .43, .3, -.3 + .3 * i)
    # panel 4: water on the tiles, the two questions
    for i in range(5): add(st, A.s_drop(900 + 50 * i, 1700 + 80 * i), LN['L05']['start'] + .1 + i * .3, .15, -.2 + .1 * i)
    add(st, A.s_pop(640, 1500), W('L05', 'tiler'), .45, 0)
    add(st, A.s_pop(520, 1200), W('L05', 'wet') - .05, .36, -.1); add(st, A.s_pop(580, 1350), W('L05', 'keep') - .05, .36, .1)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
