"""R09 tap test: original synthesized bed + SFX + master (no samples).
Soft, minimal "instruction manual" bed: felt piano + warm pad in F major, ~84 BPM, sparse.
SFX: knuckle/coin taps, whooshes on camera moves, paper on the page turn, chalk scribbles, a roller,
and the ONE accent: a ringing drum tone on "drum" (L04) with the bed dipped under it.
Run (needs scipy + soundfile):  /root/lemo-opuscar/.venv/bin/python audio/make_audio.py
  in : audio_ruhaan/narration.wav (48 kHz mono, already offset by the 0.4 s lead-in; made by build.sh)
  out: audio_ruhaan/final_mix.wav (-14 LUFS integrated, true peak <= -2 dBTP before the AAC encode)
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, hz, lp, hp, bp, t_, norm, fade_edges

TIM = json.load(open(os.path.join(PROJ, 'timing_ruhaan.json')))
DUR = TIM['total']; N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(909)


def W(lid, word, nth=0):
    cu = TIM.get('cue', {}).get(lid, {}).get(word)  # HINDI_CUE
    if cu:
        st = lambda x: x.replace('\u0964', '').replace(',', '').replace('?', '')
        hs = [w['s'] for w in LN[lid]['words'] if st(w['w']) == st(cu[0])]
        return hs[min(cu[1] if len(cu) > 1 else 0, len(hs) - 1)]
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower()) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


T_DRUM = W('L04', 'drum')
BAR = 60 / 84 * 4
BEAT = BAR / 4
CH = {'F': (41, [57, 60, 65, 69]), 'Fmaj7': (41, [57, 60, 64, 69]), 'Dm7': (38, [57, 60, 62, 65]),
      'Bb': (34, [58, 62, 65, 70]), 'C': (36, [55, 60, 64, 67]), 'Gm7': (43, [58, 62, 65, 67]), 'Csus': (36, [55, 60, 65, 67])}
PROG = ['Fmaj7', 'Dm7', 'Bb', 'Csus', 'Fmaj7', 'Dm7', 'Gm7', 'C', 'Fmaj7', 'Dm7', 'Bb', 'Csus', 'F', 'Bb', 'C', 'F', 'Bb', 'F']


# ---------------- SFX voices ----------------
def knock(f=180, d=.18, bright=2500, ring=.035):
    """knuckle / coin tap on a plastered wall: short body + click"""
    tt = t_(d)
    body = np.sin(2 * np.pi * np.cumsum(f * (1 + .6 * np.exp(-tt / .006))) / SR) * np.exp(-tt / ring)
    click = bp(rng.standard_normal(len(tt)), 900, bright) * np.exp(-tt / .004)
    return fade_edges(norm(body * .9 + click * .6), .0003, .02)


def coin_tap():
    tt = t_(.22); x = knock(260, .22, 6000, .03)
    x = x + .35 * np.sin(2 * np.pi * 3100 * tt) * np.exp(-tt / .05) + .2 * np.sin(2 * np.pi * 4700 * tt) * np.exp(-tt / .03)
    return fade_edges(norm(x), .0003, .02)


def hollow_tap(d=.5):
    """the hollow knock: same tap, with a resonant cavity ring"""
    tt = t_(d); x = knock(150, d, 2000, .05)
    cav = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, a, tau in [(232, 1, .16), (371, .5, .11), (548, .25, .07)])
    return fade_edges(norm(x * .7 + cav * .6), .0003, .03)


def drum_ring(d=1.8):
    """the one accent: a soft drum-like membrane tone, pitch-dropping, with a long ring"""
    tt = t_(d)
    f = 118 * (1 + .25 * np.exp(-tt / .03))
    mem = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .45)
    over = sum(a * np.sin(2 * np.pi * 118 * r * tt + rng.random()) * np.exp(-tt / tau) for r, a, tau in [(1.59, .45, .3), (2.14, .25, .2), (2.65, .15, .14)])
    hit = bp(rng.standard_normal(len(tt)), 300, 2200) * np.exp(-tt / .012) * .5
    return fade_edges(norm(mem + over + hit), .0005, .1)


def roller(d):
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), 400, 2400)
    wob = .7 + .3 * np.sin(2 * np.pi * 7 * tt) ** 2
    env = np.minimum(1, tt / .15) * np.minimum(1, (d - tt) / .3)
    return fade_edges(norm(lp(x * wob, 3000) * env), .01, .05)


def music():
    st = np.zeros((N + SR * 4, 2))
    end_t = W('L08', 'save')
    for b, name in enumerate(PROG):
        t0 = b * BAR
        if t0 > DUR - 1.5: break
        root, notes = CH[name]
        pad = A.pad_voice(notes[0], BAR * 1.02, att=.7, rel=1.4, bright=.6) * .18
        s = int(t0 * SR); e = min(len(st), s + len(pad)); st[s:e] += pad[:e - s]
        pv = A.pad_voice(notes[2], BAR * 1.02, att=.7, rel=1.4, bright=.6) * .12
        e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .9, .38), t0, .7, -.05)
        for beat, k in [(0, 1), (1, 2), (2, 3), (3, 2)] if b % 2 == 0 else [(0, 1), (1.5, 3), (2.5, 2)]:
            add(st, A.felt_piano(notes[k] + 12, BEAT * 1.4, .24), t0 + beat * BEAT, .85, -.25 + .15 * k)
    for j, m in enumerate([53, 60, 65, 69, 72, 77]):      # resolve on "Save"
        add(st, A.felt_piano(m + 12, 3.5, .28), end_t + .05 + j * .035, .85, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.24)
    env = np.ones(N); f0 = int((DUR - 2.4) * SR); env[f0:] = np.linspace(1, 0, N - f0) ** 1.6
    a, b = int((T_DRUM - .15) * SR), int((T_DRUM + 1.4) * SR)      # dip the bed for the drum
    env[a:b] *= np.concatenate([np.linspace(1, .3, int(.15 * SR)), np.linspace(.3, 1, b - a - int(.15 * SR))])
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 2, 2))
    tap = W('L01', 'tap')
    add(st, knock(), tap, .8, .25); add(st, knock(170), tap + .36, .7, .25)          # hook taps
    for tm in [LN['L02']['start'] - .42, LN['L02']['end'] + .1, LN['L04']['start'] - .3]:
        add(st, A.s_whoosh(.75, 300, 2000), tm, .32, 0)                              # camera moves
    add(st, A.s_pop(420, 900), W('L02', 'bonded') + .4, .3, -.3)
    add(st, A.s_pop(520, 1100), W('L02', 'hollow'), .45, .3)
    add(st, coin_tap(), W('L03', 'coin'), .65, .2)
    add(st, coin_tap(), W('L03', 'key') + .02, .6, .25)
    add(st, A.s_shimmer(.6), W('L03', 'listen'), .2, .3)
    add(st, knock(200, .12, 1600, .018), W('L04', 'sounds'), .75, -.2)               # solid: dull, short
    add(st, A.s_tick(), W('L04', 'firm'), .3, .3)
    add(st, hollow_tap(), W('L04', 'sounds', 1), .7, .2)                             # hollow: rings
    add(st, drum_ring(), T_DRUM - .02, 1.0, 0)                                        # THE accent
    add(st, A.s_paper(.35), LN['L04']['end'] + .3, .6, .2)                           # page turn
    add(st, A.s_swish(.5, 800, 3000), LN['L04']['end'] + .35, .25, .4)
    for tm in [W('L05', 'hollow') - .05, W('L05', 'spot') - .05, W('L05', 'chalk') - .1, W('L05', 'chalk') + .35]:
        add(st, A.s_scribble(.45), tm, .35, .1)
    add(st, A.s_pop(600, 1200), W('L05', 'corners'), .3, -.3)
    add(st, A.s_pop(650, 1300), W('L05', 'windows'), .3, .3)
    add(st, A.s_whoosh(.6, 400, 1800), LN['L06']['start'] - .3, .2, 0)
    add(st, A.s_paper(.25), W('L06', 'ask') - .2, .4, .2)
    add(st, A.s_scribble(.5), W('L06', 'fix'), .25, .2)
    add(st, roller(1.9), W('L06', 'paint') - .25, .35, .35)
    add(st, A.s_paper(.3), LN['L07']['start'] - .4, .45, 0)                           # note card
    add(st, A.s_bookmark(), W('L08', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), min(DUR - 2.5, LN['L08']['end'] + .35), .3, 0)         # logo card
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_ruhaan', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_ruhaan', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-15, duck_db=9.0)
