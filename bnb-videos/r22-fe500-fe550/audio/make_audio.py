"""R22 Fe500 vs Fe550: original synthesized bed + SFX + master (no samples).
Hook: two steel bars set down (metal clanks), tag pops on "hundred"/"fifty", a counter knock on "shop", and the ONE slam
on "decide". Then the calm instruction-manual bed (felt piano + warm pad, D major) enters with the manual page.
SFX: whooshes on camera moves, pops on labels, ticks on checks, a pen scribble on the drawing, a lens sweep on "check",
a counter knock + bubble pop for the dealer, bookmark on "save", shimmer on the logo.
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
rng = np.random.default_rng(2222)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_DECIDE = W('L01', 'decide')
T_END = min(DUR - 2.4, LN['L07']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


def clank(f=420, d=.9):
    """steel bar set down: inharmonic ring + knock"""
    tt = t_(d)
    ring = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, .6, .25), (2.76, .4, .18), (5.4, .25, .1), (8.9, .15, .06)])
    knock = bp(rng.standard_normal(len(tt)), 200, 3000) * np.exp(-tt / .01)
    return fade_edges(norm(ring + knock * .7), .0003, .1)


def slam(d=2.2):
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def thud(f=70, d=.5):
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(f + 40 * np.exp(-tt / .03)) / SR) * np.exp(-tt / .12)
    x += bp(rng.standard_normal(len(tt)), 100, 800) * np.exp(-tt / .02) * .4
    return fade_edges(norm(x), .0005, .05)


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
    # hook: low tension drone under L01, two bars set down, tags, counter knock, THE slam
    d = T_DECIDE + .05; tt = t_(d)
    drone = (np.sin(2 * np.pi * 55 * tt) + .5 * np.sin(2 * np.pi * 82.5 * tt)) * (.3 + .7 * (tt / d) ** 2)
    add(st, fade_edges(norm(drone), .3, .03), 0, .3, 0)
    add(st, clank(410), .05, .55, -.3); add(st, clank(455), .32, .5, .3)
    add(st, A.s_pop(520, 1300), W('L01', 'hundred'), .4, -.3); add(st, A.s_pop(600, 1400), W('L01', 'fifty'), .4, .3)
    add(st, thud(110, .3), W('L01', 'shop') - .1, .45, 0); add(st, A.s_swish(.3), W('L01', 'shop') - .15, .2, 0)
    add(st, slam(), T_DECIDE - .02, 1.6, 0)
    add(st, A.s_whoosh(.6, 300, 2000), LN['L01']['end'], .3, 0)
    add(st, A.s_paper(.3), LN['L02']['start'] + .1, .45, .1)
    for k in range(4): add(st, A.s_tick(), LN['L02']['start'] + .2 + .15 * k, .2, -.3 + .2 * k)
    for tm in [LN['L02']['start'] + .35, LN['L03']['start'] - .45, LN['L04']['start'] - .45, LN['L05']['start'] - .4]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # L02 grade
    add(st, clank(500, .6), W('L02', 'number') - .05, .25, -.2); add(st, A.s_pop(520, 1200), W('L02', 'number'), .35, -.2)
    add(st, A.s_pop(600, 1300), W('L02', 'grade'), .35, .2); add(st, A.s_pop(640, 1500), W('L02', 'strength'), .5, 0)
    add(st, A.s_tick(), W('L02', 'made') + .4, .3, .4)
    # L03 higher != better
    add(st, A.s_swish(.4, 800, 3000), W('L03', 'higher') - .1, .3, .2); add(st, A.s_pop(500, 1100), W('L03', 'number'), .3, -.2)
    add(st, A.s_stamp(), W('L03', "isn't") - .05, .45, 0); add(st, A.s_scribble(.3), W('L03', 'house') - .2, .25, -.2)
    add(st, A.s_tick(), W('L03', 'house') + .45, .3, .4)
    # L04 drawing
    add(st, A.s_pop(560, 1300), W('L04', 'engineer'), .35, 0)
    add(st, A.s_scribble(.9), W('L04', 'picks'), .3, .2); add(st, A.s_scribble(.6), W('L04', 'writes'), .4, .1)
    add(st, A.s_pop(620, 1400), W('L04', 'writes') + .1, .35, .1); add(st, A.s_tick(), W('L04', 'drawing') + .45, .3, .4)
    # L05 check
    add(st, A.s_paper(.3), W('L05', 'buy') - .1, .4, -.2); add(st, A.s_pop(520, 1200), W('L05', 'drawing'), .3, .3)
    add(st, A.s_lens(.6), W('L05', 'check') - .15, .35, .2); add(st, A.s_pop(640, 1500), W('L05', 'itself'), .5, .2)
    add(st, A.s_tick(), W('L05', 'itself') + .45, .3, .4)
    # L06 dealer card
    add(st, A.s_paper(.3), LN['L06']['start'] - .5, .45, 0); add(st, thud(110, .3), LN['L06']['start'] - .2, .35, 0)
    add(st, A.s_pop(480, 1100), W('L06', 'dealer'), .4, .2); add(st, A.s_pop(660, 1500), W('L06', 'ask'), .55, 0)
    add(st, A.s_click(1800), W('L06', 'first'), .4, 0)
    # L07 + end
    add(st, A.s_paper(.3), LN['L07']['start'] - .45, .45, 0)
    add(st, A.s_bookmark(), W('L07', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
