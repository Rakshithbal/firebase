"""R78 Wires in the slab: original synthesized bed + SFX + master (no samples).
Hook: a soft ceiling-fan whirr under L01 and the ONE slam on "decide" (the slab goes see-through, card cuts to DECIDE BEFORE THE POUR.).
SFX: pipe clicks as the conduits drop onto the steel, a concrete slosh on the pour, clips along the surface wire, pops for each fan, light and
sensor mark, ticks on the check, a two-note query on the missing point, bookmark, shimmer on the logo.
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
rng = np.random.default_rng(7878)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_SLAM = W('L01', 'decide')
T_END = min(DUR - 2.4, LN['L06']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def pipe(f=300, d=.3):
    """hollow plastic conduit set down"""
    tt = t_(d); body = np.sin(2 * np.pi * np.cumsum(f * (1 + .25 * np.exp(-tt / .01))) / SR) * np.exp(-tt / .05)
    return fade_edges(norm(body + .4 * np.sin(2 * np.pi * f * 2.3 * tt) * np.exp(-tt / .04) + bp(rng.standard_normal(len(tt)), 400, 3000) * np.exp(-tt / .006) * .5), .0003, .04)


def slosh(d=1.0):
    """wet concrete going in"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 180, 1400) * (.6 + .4 * np.sin(2 * np.pi * 7 * tt) ** 2) * np.sin(np.pi * tt / d) ** .8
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
    tt = t_(d + .3); whirr = bp(rng.standard_normal(len(tt)), 120, 700) * (.55 + .45 * np.sin(2 * np.pi * 3.3 * tt) ** 2) * np.minimum(1, tt / .5)
    add(st, fade_edges(norm(whirr), .05, .1), 0, .17, 0)
    add(st, A.s_pop(520, 1200), W('L01', 'light'), .3, -.1); add(st, A.s_pop(560, 1250), W('L01', 'fan'), .35, .1)
    add(st, A.s_whoosh(.9, 200, 1500), W('L01', 'middle') + .2, .25, 0); add(st, A.s_swish(.4, 900, 4200), T_SLAM + .04, .25, .1)
    add(st, A.s_pop(520, 1200), LN['L02']['start'] + 1.05, .3, .3); add(st, A.s_pop(560, 1250), W('L02', 'points'), .35, -.3)
    for i in range(3): add(st, pipe(280 + 45 * i), W('L02', 'laid') + .1 + i * .16, .32, -.25 + .25 * i)
    add(st, A.s_pop(640, 1500), W('L02', 'inside'), .45, 0)
    add(st, slosh(1.0), W('L02', 'concrete') - .1, .32, 0); add(st, A.s_pop(640, 1500), W('L02', 'concrete'), .35, 0)
    add(st, A.s_pop(420, 700), W('L03', 'miss') + .05, .4, -.1)
    for i in range(5): add(st, A.s_click(1900 + 120 * i), W('L03', 'wire') + .1 + i * .2, .25, -.35 + .12 * i)
    add(st, A.s_swish(1.0, 700, 2600), W('L03', 'wire') - .05, .2, -.2); add(st, A.s_pop(640, 1500), W('L03', 'surface') - .2, .45, 0)
    for i in range(2): add(st, A.s_pop(480, 1100), W('L04', 'fan') + i * .1, .32, -.2 + .4 * i)
    for i in range(4): add(st, A.s_pop(620 + 30 * i, 1400), W('L04', 'light') + i * .09, .25, -.3 + .2 * i)
    for i in range(2): add(st, A.s_drop(900 + 150 * i, 1800), W('L04', 'sensor') + i * .12, .25, -.1 + .2 * i)
    for i in range(4): add(st, A.s_tick(), W('L04', 'room') + i * .17, .3, -.3 + .2 * i)
    add(st, A.s_pop(640, 1500), W('L04', 'room'), .45, 0)
    for i in range(3): add(st, A.s_tick(), W('L05', 'check') + .05 + i * .28, .35, 0 + .1 * i)
    add(st, A.s_pop(640, 1500), W('L05', 'check'), .4, 0)
    add(st, A.s_pop(420, 650), W('L05', 'plan') - .1, .4, .3); add(st, A.s_pop(380, 560), W('L05', 'plan') + .06, .35, .3)
    add(st, pipe(340), W('L05', 'before') + .05, .35, .3); add(st, A.s_tick(), W('L05', 'before') + .42, .35, .3)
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
