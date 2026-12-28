"""R99 Window frames, what to check: original synthesized bed + SFX + master (no samples).
Hook: a soft breeze and a creaking shutter under L01 and the ONE slam on "check" (the shutter shuts, card cuts to IT SHOULD CLOSE TIGHT.).
Then the calm manual bed. SFX: hinge glide, latch clicks, a soft seal, rain on the sill, sealant swish, question pops,
bookmark, shimmer on the logo.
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
rng = np.random.default_rng(9999)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'check')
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


def creak(d=.7, f=210):
    """a dry hinge: slow, slightly uneven clicks through a narrow band"""
    tt = t_(d); ph = np.cumsum(38 + 22 * np.sin(np.pi * tt / d)) / SR; x = bp(np.sign(np.sin(2 * np.pi * ph)) * (np.sin(2 * np.pi * ph) ** 14), f, f * 5) * np.sin(np.pi * tt / d)
    return fade_edges(norm(x), .05, .1)


def latch():
    """a shutter meeting its seal, then the lock: soft thud and a click"""
    tt = t_(.22); x = np.sin(2 * np.pi * 130 * tt) * np.exp(-tt / .03) + bp(rng.standard_normal(len(tt)), 200, 1400) * np.exp(-tt / .012) * .7
    k = int(.07 * SR); x[k:] += .5 * np.sin(2 * np.pi * 2300 * tt[:-k]) * np.exp(-tt[:-k] / .006)
    return fade_edges(norm(x), .0005, .03)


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
    add(st, creak(.9, 190), .35, .14, -.3); add(st, creak(.8, 230), 1.9, .14, -.3)      # the shutter moving in the breeze
    for i, w in enumerate(['upvc', 'aluminium', 'wood']): add(st, A.s_tick(2600 - 500 * i), W('L01', w), .26, -.2 + .2 * i)
    add(st, A.s_whoosh(.35, 300, 1800), T_SLAM - .33, .3, -.15)
    add(st, slam(), T_SLAM - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: glides open, shuts, the line of light goes
    add(st, A.s_whoosh(1.0, 250, 1100), W('L02', 'open') - .15, .2, 0); add(st, A.s_pop(520, 1200), W('L02', 'open'), .3, .25)
    add(st, A.s_whoosh(.6, 250, 1100), W('L02', 'close') - .1, .18, 0); add(st, latch(), W('L02', 'tight') + .02, .5, 0)
    add(st, A.s_pop(640, 1500), W('L02', 'tight') + .1, .38, 0); add(st, A.s_swish(.4, 900, 3000), W('L02', 'tight') + .2, .2, 0)
    add(st, A.s_chime(81, .9), W('L02', 'no'), .22, .2)
    # panel 2: seal, lock, frame against the wall
    add(st, A.s_pop(640, 1500), W('L03', 'seals') - .05, .45, 0); add(st, A.s_lens(.5), W('L03', 'seals') - .3, .22, -.2)
    add(st, latch(), W('L03', 'locks'), .42, -.15)
    add(st, A.s_whoosh(.6, 250, 1300), W('L03', 'frame') - .5, .18, .1); add(st, A.s_pop(520, 1200), W('L03', 'frame') - .05, .32, .2)
    # panel 3: rain runs out along the sill, then the gap is sealed
    r0 = LN['L04']['start'] - .15; add(st, rainfall(LN['L04']['end'] - r0, .8), r0, .11, -.25)
    add(st, A.s_pop(640, 1500), W('L04', 'kept') - .1, .45, 0); add(st, A.s_swish(.4, 2200, 800, False), W('L04', 'bottom') - .25, .24, -.25)
    for i in range(4): add(st, A.s_drop(800 + 60 * i, 1500 + 90 * i), W('L04', 'bottom') + .05 + i * .33, .24, -.35)
    add(st, A.s_pop(520, 1200), W('L04', 'gap') - .1, .3, .1); add(st, A.s_swish(.4, 600, 1800), W('L04', 'sealed') - .15, .28, .1)
    # panel 4: the same questions for all three
    add(st, A.s_pop(640, 1500), W('L05', 'suits') - .1, .45, 0)
    for j, w in enumerate(['budget', 'weather', 'upkeep']):
        for i in range(3): add(st, A.s_tick(2700 + 200 * j), W('L05', w) - .05 + i * .06, .28, -.1 + .2 * i)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
