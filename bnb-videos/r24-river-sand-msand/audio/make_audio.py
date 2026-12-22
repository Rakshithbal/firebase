"""R24 River sand or M-sand: original synthesized underscore + SFX + master (no samples).
House blueprint palette (R11): felt piano, warm pad, bass, soft pluck pulse. A minor through the hook and sources; dips for the
ONE slam (the orange THIS LOAD? frame on "load", L01); lifts to C major on "Ask your engineer" (L05); resolves on "Save".
SFX: sand pours for the heaps, tag pops, stamp + hit on the slam, water shimmer for the riverbed, a crusher rumble on
"crushing", truck rumble + brake on "load ... site", fine-dust hiss on "silt or dust", crack on "weaken", card pops for
concrete / plaster / blockwork, a check per load, bookmark, end shimmer.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py   (TOTAL env, default 36.37)
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, lp, hp, bp, t_, norm, fade_edges

TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = float(os.environ.get('TOTAL', 36.37)); N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(2424)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower().replace('’', "'")) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


SLAM = W('L01', 'load') + .04
LIFT = W('L05', 'ask') - .05
BAR = LIFT / 8; BEAT = BAR / 4
CH = {'Am9': (45, [57, 60, 64, 67, 71]), 'Fmaj7': (41, [57, 60, 64, 65]), 'Dm9': (38, [57, 60, 62, 65, 69]),
      'Esus': (40, [57, 59, 64, 69]), 'E7': (40, [56, 62, 64, 68]), 'Cmaj9': (36, [55, 59, 62, 64, 67]),
      'G6': (43, [55, 59, 62, 64]), 'Fmaj9': (41, [57, 60, 64, 65, 67]), 'Am7': (45, [55, 60, 64, 67])}
PROG = ['Am9', 'Fmaj7', 'Am9', 'Dm9', 'Fmaj7', 'Am9', 'Esus', 'E7', 'Cmaj9', 'G6', 'Fmaj9', 'Cmaj9', 'Am7', 'Fmaj9', 'G6']


def sand(d=.8):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 1500, 7000) * (rng.random(len(tt)) ** 3) * np.sin(np.pi * tt / d) ** .7
    return fade_edges(norm(x), .01, .05)


def rumble(d=1.2, f=45):
    tt = t_(d); x = lp(rng.standard_normal(len(tt)), 160) * 3 + .4 * np.sin(2 * np.pi * f * tt) * (1 + .3 * np.sin(2 * np.pi * 9 * tt))
    return fade_edges(norm(x), .2, .3)


def music():
    st = np.zeros((N + SR * 4, 2)); end_t = W('L07', 'save')
    for b, name in enumerate(PROG):
        t0 = b * BAR
        if t0 > DUR - 1.0: break
        root, notes = CH[name]; lifted = b >= 8; s = int(t0 * SR)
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
    add(st, sand(1.0), .05, .35, -.3); add(st, sand(1.0), .25, .35, .3)
    add(st, A.s_pop(520, 1200), W('L01', 'river'), .35, -.3); add(st, A.s_pop(600, 1300), W('L01', 'msand'), .35, .3)
    add(st, A.s_stamp(), SLAM - .03, 1.0, 0); add(st, A.s_pop(700, 1600), SLAM + .02, .5, 0)
    for i in ['L02', 'L03', 'L04', 'L05', 'L06', 'L07']: add(st, A.s_whoosh(.6, 300, 2000), s(i), .25, 0)
    add(st, A.s_shimmer(1.0), W('L02', 'river'), .15, -.3); add(st, sand(.7), W('L02', 'riverbeds'), .3, -.3)
    add(st, rumble(1.0, 38), W('L02', 'crushing') - .3, .5, .3); add(st, sand(.7), W('L02', 'stone'), .3, .3)
    add(st, A.s_pop(500, 1100), W('L03', 'good'), .3, -.2); add(st, A.s_pop(440, 950), W('L03', 'poor'), .3, .2)
    add(st, rumble(1.3, 52), W('L03', 'load') - .7, .6, .3); add(st, A.s_click(900), W('L03', 'load') + .5, .3, 0)
    add(st, A.s_pop(600, 1300), W('L03', 'site'), .35, -.3)
    add(st, A.s_lens(.6), s('L04') + .2, .3, -.3); add(st, A.s_swish(.6, 3000, 8000), W('L04', 'silt') - .1, .25, -.2)
    add(st, A.s_pop(560, 1300), W('L04', 'silt'), .3, .2); add(st, A.s_crack(), W('L04', 'weaken') + .05, .45, .3)
    add(st, A.s_pop(660, 1500), W('L05', 'engineer'), .45, 0)
    for w, p in [('concrete', -.4), ('plaster', 0), ('blockwork', .4)]: add(st, A.s_pop(520, 1250), W('L05', w), .35, p)
    add(st, A.s_tick(), W('L05', 'check') + .2, .35, 0)
    tev = W('L06', 'every')
    for i in range(4): add(st, A.s_tick(), tev + i * .16 + .1, .35, -.45 + .3 * i)
    add(st, A.s_pop(500, 1100), W('L06', 'first'), .3, 0)
    add(st, A.s_bookmark(), W('L07', 'save'), .55, 0); add(st, A.s_shimmer(1.2), LN['L07']['end'] + .4, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
