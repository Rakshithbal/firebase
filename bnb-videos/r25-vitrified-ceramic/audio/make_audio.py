"""R25 Vitrified or ceramic: original synthesized underscore + SFX + master (no samples).
House blueprint palette (R11): A minor through the hook and the comparison; dips for the ONE slam (orange ≠ between two
same-looking tiles on "different"); lifts to C major on "Ask what each tile is meant for" (L05); resolves on "Save".
SFX: ceramic clinks for the tiles, tag pops, stamp on the slam, water drops, footsteps on "walk", drips on "water", fill swishes
for busy / wet rooms, cupboard thud, box thud + ticks for floor / wall, a pen strike on "name", bookmark, end shimmer.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py   (TOTAL env, default 36.92)
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, lp, hp, bp, t_, norm, fade_edges

TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = float(os.environ.get('TOTAL', 36.92)); N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(2525)


def W(lid, word, nth=0):
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower().replace('’', "'")) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


SLAM = W('L01', 'different') + .04
LIFT = W('L05', 'ask') - .05
BAR = LIFT / 8; BEAT = BAR / 4
CH = {'Am9': (45, [57, 60, 64, 67, 71]), 'Fmaj7': (41, [57, 60, 64, 65]), 'Dm9': (38, [57, 60, 62, 65, 69]),
      'Esus': (40, [57, 59, 64, 69]), 'E7': (40, [56, 62, 64, 68]), 'Cmaj9': (36, [55, 59, 62, 64, 67]),
      'G6': (43, [55, 59, 62, 64]), 'Fmaj9': (41, [57, 60, 64, 65, 67]), 'Am7': (45, [55, 60, 64, 67])}
PROG = ['Am9', 'Fmaj7', 'Am9', 'Dm9', 'Fmaj7', 'Am9', 'Esus', 'E7', 'Cmaj9', 'G6', 'Fmaj9', 'Cmaj9', 'Am7', 'Fmaj9', 'G6']


def clink(f=1900, d=.5):
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, .6, .12), (2.4, .35, .07), (4.1, .2, .04)])
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 2000, 8000) * np.exp(-tt / .004) * .4), .0003, .05)


def thud(f=80, d=.4):
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(f + 40 * np.exp(-tt / .03)) / SR) * np.exp(-tt / .1)
    return fade_edges(norm(x + bp(rng.standard_normal(len(tt)), 100, 800) * np.exp(-tt / .02) * .4), .0005, .05)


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
    add(st, clink(1900), .1, .3, -.3); add(st, clink(2100), .3, .3, .3)
    add(st, A.s_pop(520, 1200), W('L01', 'vitrified'), .3, -.3); add(st, A.s_pop(600, 1300), W('L01', 'ceramic'), .3, .3)
    add(st, A.s_stamp(), SLAM - .03, 1.0, 0); add(st, A.s_pop(700, 1600), SLAM + .02, .5, 0)
    for i in ['L02', 'L03', 'L04', 'L05', 'L06', 'L07']: add(st, A.s_whoosh(.6, 300, 2000), s(i), .25, 0)
    for w in ['denser', 'lighter']: add(st, A.s_pop(520, 1200), W('L02', w), .3, 0)
    add(st, A.s_drop(800, 1700), W('L02', 'soak') - .1, .4, -.3); add(st, A.s_drop(700, 1500), W('L02', 'soak') + .05, .35, .3)
    add(st, A.s_pop(560, 1300), W('L02', 'water'), .3, -.3); add(st, A.s_pop(560, 1300), W('L02', 'softer'), .3, .3)
    tw = W('L03', 'walk')
    for i in range(6): add(st, thud(120 + 10 * (i % 2), .15), tw - .3 + i * .17, .25, -.3 + .1 * i)
    for i in range(6): add(st, A.s_drop(800 + 80 * (i % 3), 1600 + 120 * (i % 4)), W('L03', 'water') - .1 + i * .15, .25, .3)
    add(st, A.s_swish(.4, 800, 3000), W('L04', 'busy'), .3, -.2); add(st, A.s_swish(.4, 800, 3000), W('L04', 'wet'), .3, .2)
    add(st, A.s_pop(640, 1500), W('L04', 'tougher'), .45, 0); add(st, thud(70, .45), W('L04', 'cupboard') - .1, .45, 0)
    add(st, A.s_pop(480, 1000), W('L04', "doesn't"), .35, 0)
    add(st, thud(90, .4), s('L05') + .3, .4, 0)
    for w in ['floor', 'wall']: add(st, A.s_tick(), W('L05', w), .4, -.2 if w == 'floor' else .2)
    add(st, A.s_pop(660, 1500), W('L05', 'box'), .45, 0); add(st, A.s_tick(), W('L05', 'check') + .2, .35, 0)
    for i in range(3): add(st, A.s_tick(), W('L06', 'needs') + i * .1, .3, -.4 + .4 * i)
    add(st, A.s_scribble(.3), W('L06', 'name') + .1, .35, 0)
    add(st, A.s_bookmark(), W('L07', 'save'), .55, 0); add(st, A.s_shimmer(1.2), LN['L07']['end'] + .5, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
