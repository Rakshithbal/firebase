"""R175: original synthesized music bed + SFX + master (no samples). One slam, on SLAM_W; every cue is tied to a spoken word.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, lp, hp, bp, t_, norm, fade_edges

SLAM_W = ('L01', 'some')
CUES = [('wood', 'L01', 'bricks', 0, .3, -.2), ('steel', 'L01', 'steel', 0, .35, .1), *[('wood', 'L01', 'some', .12 + i * .07, .32, -.5 + .13 * i) for i in range(7)], ('steel', 'L01', 'some', .4, .35, 0), ('paper', 'L01', 'some', -.25, .5, 0),
        ('wood', 'L02', '<', .0, .4, -.4), ('wood', 'L02', '<', .15, .35, 0), ('crack', 'L02', '<', .3, .2, .4), ('scribble', 'L02', 'clean', -.1, .25, 0), *[('wood', 'L02', 'fine', -.1 + i * .14, .22, -.4 + .1 * i) for i in range(8)], ('pop', 'L02', 'engineer', 0, .4, 0),
        ('steel', 'L03', '<', 0, .35, -.4), ('steel', 'L03', '<', .18, .3, .4), ('swish', 'L03', "can't", -.25, .3, .3), ('pop2', 'L03', 'what', 0, .35, -.4), ('pop2', 'L03', 'what', .26, .35, 0), ('pop2', 'L03', 'what', .52, .35, .4),
        ('wood', 'L04', 'doors', .3, .35, -.4), ('clink', 'L04', 'windows', .3, .25, 0), ('thud', 'L04', 'stone', .3, .35, .4), ('swish', 'L04', 'life', -.15, .3, 0), ('pop', 'L04', 'life', .05, .4, 0),
        ('wood', 'L05', 'sort', 0, .4, -.5), ('steel', 'L05', 'sort', .2, .35, -.2), ('thud', 'L05', 'sort', .37, .35, .2), ('wood', 'L05', 'sort', .54, .35, .5), ('paper', 'L05', 'show', -.1, .4, -.3), ('tick', 'L05', 'engineer', .1, .35, -.3), ('tick', 'L05', 'engineer', .36, .35, -.3), ('swish', 'L05', 'back', -.1, .3, .2),
        ('pop', 'L06', 'question', -.05, .4, 0), ('scribble', 'L06', 'comment', 0, .3, 0)]

TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = TIM['video_total']; N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(6475)
TR = -2   # key shift, so neighbouring reels don't share the same bed


def W(lid, word, nth=0):
    if word == '<': return LN[lid]['start']
    if word == '>': return LN[lid]['end']
    if '#' in word: word, nth = word.split('#')[0], int(word.split('#')[1])
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(lid + ' ' + word)


SLAM = W(*SLAM_W)
LIFT = LN['L05']['start'] - .05
LB = 6                                # bars before the lift
BAR = LIFT / LB; BEAT = BAR / 4
CH = {'Am9': (45, [57, 60, 64, 67, 71]), 'Fmaj7': (41, [57, 60, 64, 65]), 'Dm9': (38, [57, 60, 62, 65, 69]),
      'Esus': (40, [57, 59, 64, 69]), 'E7': (40, [56, 62, 64, 68]), 'Cmaj9': (36, [55, 59, 62, 64, 67]),
      'G6': (43, [55, 59, 62, 64]), 'Fmaj9': (41, [57, 60, 64, 65, 67]), 'Am7': (45, [55, 60, 64, 67])}
PROG = ['Am9', 'Fmaj7', 'Am9', 'Dm9', 'Esus', 'E7', 'Cmaj9', 'G6', 'Fmaj9', 'Cmaj9', 'Am7', 'Fmaj9', 'G6']


def nz(d): return rng.standard_normal(len(t_(d)))
def clink(f=1500, d=.24):
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, 1, .04), (1.71, .6, .03), (2.63, .35, .018)])
    return fade_edges(norm(x + bp(nz(d), 300, 1800) * np.exp(-tt / .008) * .6), .0003, .03)
def steel(d=.5):
    """a steel bar or ring touching another"""
    tt = t_(d); x = sum(a * np.sin(2 * np.pi * 1240 * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, .7, .11), (2.31, .5, .08), (3.87, .3, .05), (5.3, .2, .03)])
    return fade_edges(norm(x + hp(nz(d), 3000) * np.exp(-tt / .004) * .5), .0003, .05)
def thud(f=80, d=.35):
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(f + 40 * np.exp(-tt / .03)) / SR) * np.exp(-tt / .1)
    return fade_edges(norm(x + bp(nz(d), 100, 800) * np.exp(-tt / .02) * .4), .0005, .05)
def wood(f=330, d=.2):
    tt = t_(d); x = (np.sin(2 * np.pi * f * tt) + .5 * np.sin(2 * np.pi * f * 2.7 * tt)) * np.exp(-tt / .03)
    return fade_edges(norm(x + bp(nz(d), 400, 2500) * np.exp(-tt / .006) * .6), .0004, .03)
def motor(d=1.6, f=95):
    """a poker vibrator or drill: a steady buzz"""
    tt = t_(d); x = np.tanh(2.2 * np.sin(2 * np.pi * f * tt + .5 * np.sin(2 * np.pi * 7 * tt))) * .6 + bp(nz(d), 200, 1400) * .35
    return fade_edges(norm(lp(x, 1500) * np.minimum(1, np.minimum(tt / .12, (d - tt) / .2))), .01, .1)
def rumble(d=1.4):
    tt = t_(d); x = lp(nz(d), 160) * (.7 + .3 * np.sin(2 * np.pi * 9 * tt)) + .3 * np.sin(2 * np.pi * 58 * tt); return fade_edges(norm(x * np.sin(np.pi * tt / d) ** .6), .05, .2)
def pour(d=1.4):
    """gravel, sand or wet concrete moving"""
    tt = t_(d); x = bp(nz(d), 350, 2600) * (.45 + .55 * np.abs(lp(nz(d), 24) * 6).clip(0, 1)) * np.sin(np.pi * tt / d) ** .7; return fade_edges(norm(x), .05, .15)
def water(d=1.4):
    tt = t_(d); x = bp(nz(d), 300, 1500) * (.6 + .4 * np.sin(2 * np.pi * 11 * tt) ** 2) * np.sin(np.pi * tt / d) ** .8; return fade_edges(norm(x), .05, .15)
def bubble(f=420, d=.12):
    tt = t_(d); return fade_edges(norm(np.sin(2 * np.pi * np.cumsum(f + 900 * tt / d) / SR) * np.sin(np.pi * tt / d) ** 2), .002, .02)
def creak(d=.45):
    tt = t_(d); x = np.sin(2 * np.pi * np.cumsum(420 + 160 * np.sin(2 * np.pi * 2.1 * tt)) / SR) * (np.sin(2 * np.pi * 46 * tt) > .2); return fade_edges(norm(bp(x, 300, 2500) * np.sin(np.pi * tt / d)), .01, .06)
def slam(d=2.2):
    tt = t_(d); sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    return fade_edges(norm(sub + bp(nz(d), 80, 900) * np.exp(-tt / .06) * .8 + hp(nz(d), 2000) * np.exp(-tt / .008) * .4), .0004, .2)
SND = {'pop': lambda: A.s_pop(640, 1500), 'pop2': lambda: A.s_pop(520, 1200), 'tick': A.s_tick, 'swish': lambda: A.s_swish(.35, 700, 2400), 'whoosh': lambda: A.s_whoosh(.6, 300, 2000),
       'chime': lambda: A.s_chime(81, .9), 'click': A.s_click, 'scribble': A.s_scribble, 'paper': A.s_paper, 'drop': A.s_drop, 'lens': A.s_lens, 'crack': A.s_crack, 'stamp': A.s_stamp,
       'clink': clink, 'steel': steel, 'thud': thud, 'wood': wood, 'motor': motor, 'rumble': rumble, 'pour': pour, 'water': water, 'bubble': bubble, 'creak': creak}


def music():
    st = np.zeros((N + SR * 4, 2)); end_t = LN['L06']['start'] + .1
    for b, name in enumerate(PROG):
        t0 = b * BAR
        if t0 > DUR - 1.0: break
        root, notes = CH[name]; lifted = b >= LB; s = int(t0 * SR)
        pad = A.pad_voice(TR + notes[0], BAR * 1.02, att=.5 if b else .05, rel=1.4, bright=.9 if lifted else .7) * (.22 if lifted else .2)
        e = min(len(st), s + len(pad)); st[s:e] += pad[:e - s]
        for m in notes[1:3]:
            pv = A.pad_voice(TR + m, BAR * 1.02, att=.5 if b else .05, rel=1.4, bright=.7) * .14
            e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(TR + root, BAR * .95, .5), t0, .8, -.05)
        pat = [(0, 0), (1.5, 2), (2.5, 3)] if not lifted else [(0, 0), (1, 2), (1.5, 3), (2.5, 1), (3, 4 % len(notes))]
        for beat, k in pat: add(st, A.felt_piano(TR + notes[k % len(notes)] + 12, BEAT * 1.6, .34 if lifted else .28), t0 + beat * BEAT, .9, -.2 + .1 * k)
        if b >= 2 and not lifted:
            for k in range(4): add(st, A.soft_pluck(TR + notes[(k * 2) % len(notes)] + 12, BEAT * .4, .22), t0 + k * BEAT, .3, .3)
        if lifted:
            for k in range(8): add(st, A.soft_pluck(TR + notes[(k * 2) % len(notes)] + 12, BEAT * .45, .4), t0 + k * BEAT / 2, .5, .3)
            add(st, A.soft_kick(.5), t0, .4); add(st, A.soft_kick(.3), t0 + 2 * BEAT, .4)
            for k in range(4): add(st, A.shaker(.5), t0 + (k + .5) * BEAT, .16, .35)
    for j, m in enumerate([36, 43, 48, 52, 55, 59, 64]): add(st, A.felt_piano(TR + m + 12, 3.5, .3), end_t + .05 + j * .03, .9, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.22)
    env = np.ones(N); f0 = int((DUR - 2.4) * SR); env[f0:] = np.linspace(1, 0, N - f0) ** 1.6
    a, b = int((SLAM - .1) * SR), int((SLAM + 1.0) * SR)
    env[a:b] *= np.concatenate([np.linspace(1, .25, int(.1 * SR)), np.linspace(.25, 1, b - a - int(.1 * SR))])
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 4, 2))
    add(st, slam(), SLAM - .02, 1.0, 0); add(st, A.s_stamp(), SLAM - .03, .5, 0)
    for i in ['L02', 'L03', 'L04', 'L05']: add(st, A.s_whoosh(.6, 300, 2000), LN[i]['start'] - .35, .22, 0)
    for snd, lid, word, off, gain, pan in CUES: add(st, SND[snd](), max(0, W(lid, word) + off), gain, pan)
    add(st, A.s_paper(.3), LN['L06']['start'] - .4, .35, 0)
    if any(w['w'].lower().startswith('save') for w in LN['L06']['words']): add(st, A.s_bookmark(), W('L06', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), LN['L06']['end'] + .5, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
