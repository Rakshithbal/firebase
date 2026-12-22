"""R02 slab day: original synthesized bed + SFX + master (no samples).
Hook: a concrete-pour rumble (slosh + grit) builds under L01 and is cut by the ONE slam on "blind"
(sub boom + body hit) while the screen goes dark. Then a calm "instruction manual" bed (felt piano + warm pad,
D major, ~90 BPM) enters with the manual page. SFX: whooshes on camera moves, pops on labels, ticks on checks,
prop clunks on "firm", a level chime, plates sliding shut on "no gaps", pen/paper on the drawing sheet,
water drops for curing, bookmark on "save", shimmer on the logo.
Run (needs scipy + soundfile):  /root/lemo-opuscar/.venv/bin/python audio/make_audio.py
  in : audio_michael/narration.wav (48 kHz mono, already placed from t=0)
  out: audio_michael/final_mix.wav (-14 LUFS integrated, true peak <= -2 dBTP before the final loudnorm/AAC)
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
rng = np.random.default_rng(202)


def W(lid, word, nth=0):
    cu = TIM.get('cue', {}).get(lid, {}).get(word)
    if cu: return next(w['s'] for i, w in enumerate([w for w in LN[lid]['words'] if w['w'].replace('\u0964', '') == cu[0].replace('\u0964', '')]) if i == (cu[1] if len(cu) > 1 else 0))
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_BLIND = W('L01', 'blind')
T_END = min(DUR - 2.4, LN['L07']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 90 * 4
BEAT = BAR / 4
CH = {'D': (38, [57, 62, 66, 69]), 'Dmaj7': (38, [57, 61, 66, 69]), 'Bm7': (35, [57, 59, 62, 66]),
      'G': (43, [59, 62, 67, 71]), 'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [59, 62, 64, 67])}
PROG = ['Dmaj7', 'Bm7', 'G', 'Asus', 'Dmaj7', 'Bm7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'G', 'Asus', 'D', 'G', 'D']


# ---------------- SFX voices ----------------
def pour_rumble(d):
    """wet concrete sliding out of a chute: low brown-ish rumble, slosh modulation, gritty aggregate"""
    tt = t_(d); n = rng.standard_normal(len(tt))
    brown = lp(np.cumsum(n) / 300, 180); brown -= lp(brown, 20)
    slosh = .6 + .4 * np.sin(2 * np.pi * (1.3 + .4 * np.sin(2 * np.pi * .23 * tt)) * tt) ** 2
    grit = bp(rng.standard_normal(len(tt)), 700, 2600) * (rng.random(len(tt)) ** 6) * 2.0
    mid = bp(rng.standard_normal(len(tt)), 120, 500) * .5
    env = np.minimum(1, (tt + .05) / .35) * (.65 + .35 * tt / d)
    return fade_edges(norm(brown * norm(slosh) * 1.0 + mid * slosh + lp(grit, 4000) * .35) * env[:], .005, .02)


def slam(d=2.2):
    """the one slam: sub boom with a pitch drop + dense body hit + short air"""
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def clunk(f=140):
    """steel prop clamp: short metallic knock"""
    tt = t_(.3)
    body = np.sin(2 * np.pi * np.cumsum(f * (1 + .4 * np.exp(-tt / .006))) / SR) * np.exp(-tt / .04)
    ring = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(3.7, .35, .08), (5.9, .2, .05)])
    click = bp(rng.standard_normal(len(tt)), 1500, 6000) * np.exp(-tt / .003) * .5
    return fade_edges(norm(body + ring + click), .0003, .03)


def slide(d=.3):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 500, 2500) * np.sin(np.pi * tt / d) ** 2
    return fade_edges(norm(x), .005, .02)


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
    for j, m in enumerate([50, 57, 62, 66, 69, 74]):        # resolve on "Save"
        add(st, A.felt_piano(m + 12, 3.5, .28), save + .05 + j * .035, .85, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.24)
    env = np.ones(N); a = int(M_START * SR); env[:a] = 0
    fi = int(.8 * SR); env[a:a + fi] = np.linspace(0, 1, fi) ** 1.5
    f0 = int((DUR - 2.6) * SR); env[f0:] *= np.linspace(1, 0, N - f0) ** 1.6
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 3, 2))
    # hook: pour rumble from frame 0, cut on "blind"; a low drone rises under it
    d = T_BLIND + .05; r = pour_rumble(d); r[-int(.04 * SR):] *= np.linspace(1, 0, int(.04 * SR))
    add(st, r, 0, 1.0, 0)
    tt = t_(d); drone = (np.sin(2 * np.pi * 55 * tt) + .5 * np.sin(2 * np.pi * 82.5 * tt)) * (tt / d) ** 2
    add(st, fade_edges(norm(drone), .2, .03), 0, .35, 0)
    add(st, slam(), T_BLIND - .01, 1.6, 0)                                            # THE slam
    add(st, A.s_whoosh(.7, 300, 2000), LN['L01']['end'] + .02, .35, 0)               # to the manual page
    add(st, A.s_paper(.3), LN['L02']['start'] - .05, .5, .1)
    for w, p in [('check', -.3), ('three', 0), ('things', .3)]: add(st, A.s_tick(), W('L02', w), .35, p)
    # camera moves
    for tm in [LN['L03']['start'] - .5, LN['L04']['start'] - .4, LN['L05']['start'] - .4, LN['L06']['start'] - .45, LN['L07']['start'] - .55]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # L03 teardown
    st_ = W('L03', 'steel')
    add(st, A.s_lens(.5), st_ - .3, .25, 0)
    for k, p in [(0, -.3), (.3, -.2), (.55, -.1)]: add(st, A.s_pop(480 + 80 * k * 3, 1100), st_ + k + .25, .3, p)
    add(st, A.s_pop(620, 1400), W('L03', 'engineer'), .5, .3)
    add(st, thud(90, .35), W('L03', 'before') + .55, .5, 0)                           # layers fold back
    add(st, thud(60, .6), W('L03', 'concrete') + .65, .55, 0)                          # concrete settles
    add(st, A.s_tick(), W('L03', 'engineer') + .35, .3, .4)
    # L04 shuttering
    for i in range(4): add(st, clunk(130 + 12 * i), W('L04', 'firm') - .1 + i * .06, .35, -.4 + .27 * i)
    add(st, A.s_chime(81, .9), W('L04', 'level') + .1, .22, .2)
    for i in range(4): add(st, A.s_pop(400, 800, .1), W('L04', 'supported') + i * .07, .15, -.3 + .2 * i)
    add(st, slide(.35), W('L04', 'no') - .1, .5, 0); add(st, A.s_click(1800), W('L04', 'no') + .25, .5, 0)
    add(st, A.s_pop(620, 1400), W('L04', 'gaps'), .5, .2); add(st, A.s_tick(), W('L04', 'gaps') + .55, .3, .4)
    # L05 grade
    add(st, A.s_paper(.3), W('L05', 'ask') - .1, .45, .1)
    add(st, A.s_scribble(.35), W('L05', 'grade') - .1, .35, .2); add(st, A.s_pop(560, 1300), W('L05', 'grade'), .35, .2)
    add(st, A.s_scribble(.3), W('L05', 'drawing'), .25, .2)
    add(st, slide(.3), W('L05', 'checked') - .2, .35, -.3); add(st, thud(120, .2), W('L05', 'checked') + .1, .35, -.3)
    add(st, A.s_tick(), W('L05', 'today'), .35, -.1)
    # L06 curing
    add(st, A.s_paper(.25), W('L06', 'who') - .1, .35, -.2); add(st, A.s_scribble(.45), W('L06', 'who'), .2, -.2)
    for i in range(7): add(st, A.s_drop(700 + 90 * (i % 3), 1500 + 150 * (i % 4)), W('L06', 'cure') + .05 + i * .19, .22, -.3 + .1 * i)
    add(st, A.s_tick(), W('L06', 'how') + .2, .3, .4)
    # L07 + end
    add(st, A.s_paper(.3), LN['L07']['start'] - .3, .45, 0)
    add(st, A.s_bookmark(), W('L07', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
