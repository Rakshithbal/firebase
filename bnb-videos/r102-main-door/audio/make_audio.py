"""R102 The main door: original synthesized bed + SFX + master (no samples).
Hook: a low hum under L01 while the door swings open and closes, and the ONE slam on "Check" as it shuts. Then the calm manual bed.
SFX: hinge creak, parts pulled off, rain, swelling creak, a crack, the latch clicking home, four ticks round the gap, brush strokes,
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
rng = np.random.default_rng(10202)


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


def creak(d=.9, f=150):
    """a wooden door turning on its hinges, soft"""
    tt = t_(d); ph = 2 * np.pi * np.cumsum(f + 70 * np.sin(np.pi * tt / d) + 14 * np.sin(2 * np.pi * 7 * tt)) / SR
    x = lp(np.sign(np.sin(ph)) * .5 + np.sin(ph * 2.7) * .4, 1500) * np.sin(np.pi * tt / d) ** 1.3 * (.6 + .4 * np.sin(2 * np.pi * 23 * tt))
    return fade_edges(norm(x), .03, .08)


def latch():
    """the latch dropping home: two small metal clicks over a wooden knock"""
    tt = t_(.3); x = np.zeros(len(tt)); q = int(.045 * SR)
    c = sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt / .012) for f in (1900, 3150, 4400)); x += .5 * c; x[q:] += .8 * c[:-q]
    return fade_edges(norm(x + 1.4 * np.sin(2 * np.pi * 130 * tt) * np.exp(-tt / .045)), .0004, .03)


def rain(d=2.4):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 900, 6000) * np.sin(np.pi * tt / d) ** .6
    return fade_edges(norm(x), .15, .3)


def stroke(d=.5):
    """one brush stroke on wood"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 500, 3200) * np.sin(np.pi * tt / d) ** 1.5
    return fade_edges(norm(x), .03, .06)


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
    add(st, creak(1.2, 140), .15, .13, .1); add(st, creak(1.0, 165), 2.0, .1, .1)      # the door opens, then swings shut
    add(st, A.s_whoosh(1.2, 250, 1300), T_SLAM - 1.25, .16, .1)
    add(st, slam(), T_SLAM - .02, 1.6, 0); add(st, latch(), T_SLAM + .02, .3, .2)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .05, .45, .1)
    for tm in [LN['L02']['start'] + .4, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # panel 1: frame, hinges, lock, each on its word
    for w, p in [('frame', -.3), ('hinges', .3), ('lock', -.2)]: add(st, A.s_pop(520, 1200), W('L02', w) - .05, .32, p)
    add(st, A.s_swish(.3, 900, 3000), W('L02', 'hinges') - .25, .22, .2); add(st, latch(), W('L02', 'lock') - .15, .26, -.2)
    add(st, A.s_pop(640, 1500), W('L02', 'not'), .45, 0)
    # panel 2: protection tag, rain, sun, swelling, the crack
    add(st, A.s_pop(640, 1500), W('L03', 'protected'), .45, 0)
    add(st, rain(), W('L03', 'rain') - .2, .13, -.3); add(st, A.s_shimmer(.7), W('L03', 'sun') - .1, .14, .3)
    add(st, A.s_lens(.5), W('L03', 'swell') - .3, .24, -.3); add(st, creak(.5, 95), W('L03', 'swell') - .05, .12, -.3)
    add(st, A.s_crack(), W('L03', 'crack') - .05, .3, .3)
    # panel 3: closes smoothly, latch, then the gap traced on four sides
    add(st, A.s_swish(1.0, 400, 1500), W('L04', 'close') - .5, .2, 0); add(st, latch(), W('L04', 'smoothly') + .25, .34, -.1)
    a0 = W('L04', 'even') - .1; step = (W('L04', 'gap') + .35 - a0) / 4
    for i in range(4): add(st, A.s_tick(), a0 + step * i + .05, .34, -.3 + .2 * i)
    add(st, A.s_pop(640, 1500), W('L04', 'gap'), .42, 0)
    # panel 4: brush strokes under the line, tags on their words
    add(st, A.s_pop(640, 1500), W('L05', 'carpenter'), .45, 0)
    for i in range(5): add(st, stroke(), LN['L05']['start'] + .15 + i * .6, .15, -.25 + .12 * i)
    for w, p in [('finish', -.3), ('care', -.1), ('weather', .3)]: add(st, A.s_pop(520, 1200), W('L05', w) - .05, .3, p)
    add(st, A.s_paper(.3), LN['L06']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
