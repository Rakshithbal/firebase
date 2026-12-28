"""R98 kitchen sink, one bowl or two: original synthesized underscore + SFX + master (no samples).
House blueprint palette (R11): A minor, a dip for the ONE slam, a lift to C major at L05, resolves on "Save".
SFX: pen ticks, tag pops on cue words, stamp on the slam, whooshes on scene changes, bookmark, end shimmer.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py   (TOTAL env)
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, lp, hp, bp, t_, norm, fade_edges

SLAM_W = ('L01', 'two')
KEYS = [('L02', 'fits'), ('L02', 'pots'), ('L03', 'same'), ('L03', 'if'), ('L04', 'drain'), ('L04', 'space'), ('L04', 'both'), ('L05', 'biggest')]
TICKS = [('L05', 'fits')]
TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = float(os.environ.get('TOTAL', 25.46)); N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(9804)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower().replace('’', "'")) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


SLAM = W(*SLAM_W) + .04
LIFT = LN['L05']['start'] - .05
LB = 6                                # bars before the lift
BAR = LIFT / LB; BEAT = BAR / 4
CH = {'Am9': (45, [57, 60, 64, 67, 71]), 'Fmaj7': (41, [57, 60, 64, 65]), 'Dm9': (38, [57, 60, 62, 65, 69]),
      'Esus': (40, [57, 59, 64, 69]), 'E7': (40, [56, 62, 64, 68]), 'Cmaj9': (36, [55, 59, 62, 64, 67]),
      'G6': (43, [55, 59, 62, 64]), 'Fmaj9': (41, [57, 60, 64, 65, 67]), 'Am7': (45, [55, 60, 64, 67])}
PROG = ['Am9', 'Fmaj7', 'Am9', 'Dm9', 'Esus', 'E7', 'Cmaj9', 'G6', 'Fmaj9', 'Cmaj9', 'Am7', 'Fmaj9', 'G6']


def clink(f=1900, d=.5):
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, .6, .12), (2.4, .35, .07), (4.1, .2, .04)])
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 2000, 8000) * np.exp(-tt / .004) * .4), .0003, .05)


def thud(f=80, d=.4):
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(f + 40 * np.exp(-tt / .03)) / SR) * np.exp(-tt / .1)
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 100, 800) * np.exp(-tt / .02) * .4), .0005, .05)


def water(d):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 900, 5200) * (.8 + .2 * np.sin(2 * np.pi * 7 * tt)) + .5 * bp(rng.standard_normal(len(tt)), 250, 800)
    return fade_edges(norm(x), .08, .12)


def music():
    st = np.zeros((N + SR * 4, 2)); end_t = W('L06', 'save')
    for b, name in enumerate(PROG):
        t0 = b * BAR
        if t0 > DUR - 1.0: break
        root, notes = CH[name]; lifted = b >= LB; s = int(t0 * SR)
        pad = A.pad_voice(notes[0], BAR * 1.02, att=.5 if b else .05, rel=1.4, bright=.9 if lifted else .7) * (.22 if lifted else .2)
        e = min(len(st), s + len(pad)); st[s:e] += pad[:e - s]
        for m in notes[1:3]:
            pv = A.pad_voice(m, BAR * 1.02, att=.5 if b else .05, rel=1.4, bright=.7) * .14
            e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .95, .5), t0, .8, -.05)
        pat = [(0, 0), (1.5, 2), (2.5, 3)] if not lifted else [(0, 0), (1, 2), (1.5, 3), (2.5, 1), (3, 4 % len(notes))]
        for beat, k in pat: add(st, A.felt_piano(notes[k % len(notes)] + 12, BEAT * 1.6, .34 if lifted else .28), t0 + beat * BEAT, .9, -.2 + .1 * k)
        if b >= 2 and not lifted:
            for k in range(4): add(st, A.soft_pluck(notes[(k * 2) % len(notes)] + 12, BEAT * .4, .22), t0 + k * BEAT, .3, .3)
        if lifted:
            for k in range(8): add(st, A.soft_pluck(notes[(k * 2) % len(notes)] + 12, BEAT * .45, .4), t0 + k * BEAT / 2, .5, .3)
            add(st, A.soft_kick(.5), t0, .4); add(st, A.soft_kick(.3), t0 + 2 * BEAT, .4)
            for k in range(4): add(st, A.shaker(.5), t0 + (k + .5) * BEAT, .16, .35)
    for j, m in enumerate([36, 43, 48, 52, 55, 59, 64]): add(st, A.felt_piano(m + 12, 3.5, .3), end_t + .05 + j * .03, .9, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.22)
    env = np.ones(N); f0 = int((DUR - 2.4) * SR); env[f0:] = np.linspace(1, 0, N - f0) ** 1.6
    a, b = int((SLAM - .1) * SR), int((SLAM + 1.0) * SR)
    env[a:b] *= np.concatenate([np.linspace(1, .25, int(.1 * SR)), np.linspace(.25, 1, b - a - int(.1 * SR))])
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 3, 2)); s = lambda i: LN[i]['start'] - .25
    add(st, A.s_tick(), .1, .3, -.3); add(st, A.s_tick(), .25, .3, .3)
    add(st, A.s_stamp(), SLAM - .03, 1.0, 0); add(st, A.s_pop(700, 1600), SLAM + .02, .5, 0)
    for i in ['L02', 'L03', 'L04', 'L05', 'L06']: add(st, A.s_whoosh(.6, 300, 2000), s(i), .25, 0)
    for k, (lid, w) in enumerate(KEYS):
        add(st, A.s_pop(480 + 40 * (k % 5), 1100 + 80 * (k % 4)), W(lid, w), .3, -.4 + .2 * (k % 5))
    for lid, w in TICKS:
        for i in range(3): add(st, A.s_tick(), W(lid, w) + .1 + i * .12, .3, -.3 + .3 * i)
    # hook: the pot and kadai lift, then the sink switches between one bowl and two
    add(st, A.s_swish(.3), W('L01', 'big') - .05, .25, -.2)
    for lid, w in [('L01', 'depends'), ('L01', 'how'), ('L01', 'cook')]: add(st, A.s_pop(420, 900), W(lid, w), .18, 0)
    # one bowl: tap on, pot down on steel, tap swings, kadai down, tap on again
    w0 = W('L02', 'large'); k0 = W('L02', 'kadais')
    add(st, water(w0 - .1 - LN['L02']['start'] + .2), LN['L02']['start'] - .2, .22, .15)
    add(st, thud(95, .3), w0 + .42, .4, -.3); add(st, clink(1250, .4), w0 + .43, .28, -.3); add(st, A.s_swish(.3), w0 + .5, .2, -.1)
    add(st, thud(110, .3), k0 + .34, .38, .3); add(st, clink(1050, .4), k0 + .35, .26, .3); add(st, water(.7), k0 + .45, .22, -.3)
    # two bowls: scrub, plate over, rinse, next plate in
    r0 = W('L03', 'rinse'); s0 = W('L03', 'same')
    add(st, A.s_scribble(.5), W('L03', 'wash') - .2, .2, -.3); add(st, A.s_swish(.35), r0 - .05, .3, 0); add(st, clink(1900, .3), r0 + .42, .22, .3)
    add(st, water(LN['L04']['start'] - .3 - r0 - .2), r0 + .2, .2, .3); add(st, clink(1750, .3), s0 + .08, .22, -.3)
    # drain board: four plates set down
    for i in range(4): add(st, clink(1700 + 130 * i, .25), W('L04', 'drain') + i * .16 + .22, .22, .1 + .08 * i)
    # pot carried to the shop and lowered into the display sink
    add(st, A.s_swish(.5), W('L05', 'pot') + .15, .32, 0); add(st, thud(90, .3), W('L05', 'see') + .4, .42, .25); add(st, clink(1200, .4), W('L05', 'see') + .41, .28, .25)
    add(st, A.s_bookmark(), W('L06', 'save'), .55, 0); add(st, A.s_shimmer(1.2), LN['L06']['end'] + .5, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
