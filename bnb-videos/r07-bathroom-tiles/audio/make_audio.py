"""R07 bathroom tiles: original synthesized bed + SFX + master (no samples).
Hook: a bucket of water pouring onto tiles (glugs + splash + running water) from frame 0, cut by the ONE slam
on "pay" (sub boom + body hit). Then a calm "instruction manual" bed (felt piano + warm pad, F major, ~92 BPM)
enters with the manual page. SFX: trickle + drain gurgle on "drain", a low plop when the puddle turns orange,
coin taps on tiles (dry and tight on bonded tiles, low and drummy on the hollow one), a lift whoosh + thud on
"bonded", pops on labels, ticks on checks, pen circles on "trap"/"corners", paper on the cards, bookmark on
"save", shimmer on the logo.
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
rng = np.random.default_rng(707)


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


T_PAY = W('L01', 'pay')
T_END = min(DUR - 2.4, LN['L07']['end'] + .35)
M_START = LN['L02']['start'] - .15
BAR = 60 / 92 * 4
BEAT = BAR / 4
CH = {'Fmaj7': (41, [57, 60, 64, 65]), 'Dm7': (38, [57, 60, 62, 65]), 'Bbmaj7': (34, [57, 58, 62, 65]),
      'Csus': (36, [55, 60, 65, 67]), 'C': (36, [55, 60, 64, 67]), 'Am7': (33, [55, 57, 60, 64]), 'Gm7': (43, [55, 58, 62, 65]),
      'F': (41, [57, 60, 65, 69]), 'Bb': (34, [58, 62, 65, 70])}
PROG = ['Fmaj7', 'Dm7', 'Bbmaj7', 'Csus', 'Fmaj7', 'Am7', 'Gm7', 'C', 'Fmaj7', 'Dm7', 'Bbmaj7', 'Csus', 'F', 'Bb', 'F']


# ---------------- SFX voices ----------------
def glugs(d, rate=11, lo=260, hi=720, seed=1):
    """bubbles / glugs: short decaying sine chirps at random times"""
    r = np.random.default_rng(seed); x = np.zeros(int(round(d * SR)))
    for tm in np.cumsum(r.exponential(1 / rate, int(d * rate * 2))):
        if tm >= d - .1: break
        f0 = r.uniform(lo, hi); dd = r.uniform(.04, .09); tt = t_(dd)
        f = f0 * (1 + 1.2 * tt / dd)
        b = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / (dd * .35)) * r.uniform(.4, 1)
        s = int(tm * SR); x[s:s + len(b)] += b[:len(x) - s]
    return x


def pour(d):
    """a bucket of water hitting a tiled floor: splash hiss + body + glugs from the bucket, rising then steady"""
    tt = t_(d); n = rng.standard_normal(len(tt))
    hiss = bp(n, 1800, 9000) * (.7 + .3 * lp(np.abs(rng.standard_normal(len(tt))), 18) * 3)
    body = bp(rng.standard_normal(len(tt)), 250, 1400) * (.6 + .4 * np.sin(2 * np.pi * 5.3 * tt) ** 2)
    x = norm(hiss) * .55 + norm(body) * .45 + norm(glugs(d, 13)) * .45
    env = np.minimum(1, (tt + .25) / .4)
    return fade_edges(norm(x * env), .005, .03)


def trickle(d, seed=3):
    """thin running water over tiles"""
    tt = t_(d); r = np.random.default_rng(seed)
    x = bp(r.standard_normal(len(tt)), 2500, 7000) * (.5 + .5 * lp(np.abs(r.standard_normal(len(tt))), 25) * 4)
    x = norm(x) * .6 + norm(glugs(d, 9, 700, 1500, seed)) * .4
    return fade_edges(norm(x) * np.sin(np.pi * tt / d) ** .6, .02, .05)


def gurgle():
    """water going down the floor trap: descending glugs"""
    x = np.zeros(int(.9 * SR))
    for i, (f, at) in enumerate([(620, 0), (520, .12), (560, .21), (430, .33), (380, .47), (300, .62)]):
        dd = .1; tt = t_(dd); b = np.sin(2 * np.pi * np.cumsum(f * (1 + .9 * tt / dd)) / SR) * np.exp(-tt / .035) * (1 - i * .1)
        s = int(at * SR); x[s:s + len(b)] += b
    x += bp(rng.standard_normal(len(x)), 300, 1200) * np.exp(-np.arange(len(x)) / SR / .25) * .15
    return fade_edges(norm(x), .002, .05)


def plop():
    """low, wet 'sits there' plop for the puddle"""
    tt = t_(.35); f = 180 * (1 + .6 * np.exp(-tt / .03))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .09) + bp(rng.standard_normal(len(tt)), 200, 900) * np.exp(-tt / .02) * .3
    return fade_edges(norm(x), .001, .04)


def coin_tap(hollow=False):
    """coin on a tile: bright metallic click; bonded = short tight knock, hollow = low drummy ring"""
    tt = t_(.45 if hollow else .18)
    click = hp(rng.standard_normal(len(tt)), 3000) * np.exp(-tt / .0025) * .6
    ring = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, a, tau in [(3150, .35, .03), (4820, .22, .02), (6900, .12, .012)])
    if hollow:
        body = sum(a * np.sin(2 * np.pi * f * tt + ph) * np.exp(-tt / tau) for f, a, tau, ph in [(205, 1.0, .13, 0), (318, .6, .1, .4), (470, .35, .07, 1.1)])
        body *= 1 + .25 * np.sin(2 * np.pi * 23 * tt)
        x = click + ring * .6 + body * 1.1
    else:
        body = np.sin(2 * np.pi * 1050 * tt) * np.exp(-tt / .012) * .7 + bp(rng.standard_normal(len(tt)), 600, 2500) * np.exp(-tt / .006) * .5
        x = click + ring + body
    return fade_edges(norm(x), .0002, .02)


def slam(d=2.2):
    """the one slam: sub boom with a pitch drop + dense body hit + short air"""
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
        s = int(t0 * SR)
        for k, gn in [(0, .17), (2, .11)]:
            pv = A.pad_voice(notes[k], BAR * 1.02, att=.6, rel=1.4, bright=.6) * gn
            e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .9, .36), t0, .7, -.05)
        pat = [(0, 1), (1, 3), (2, 2), (3, 3)] if b % 2 == 0 else [(0, 2), (1.5, 1), (2.5, 3), (3.5, 2)]
        for beat, k in pat:
            add(st, A.felt_piano(notes[k] + 12, BEAT * 1.4, .23), t0 + beat * BEAT, .85, -.25 + .15 * k)
    for j, m in enumerate([53, 60, 65, 69, 72, 77]):        # resolve on "Save"
        add(st, A.felt_piano(m + 12, 3.5, .27), save + .05 + j * .035, .85, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.24)
    env = np.ones(N); a = int(M_START * SR); env[:a] = 0
    fi = int(.8 * SR); env[a:a + fi] = np.linspace(0, 1, fi) ** 1.5
    f0 = int((DUR - 2.6) * SR); env[f0:] *= np.linspace(1, 0, N - f0) ** 1.6
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 3, 2))
    # hook: water pouring from frame 0, cut on "pay"; a low drone rises under it
    d = T_PAY + .05; r = pour(d); r[-int(.04 * SR):] *= np.linspace(1, 0, int(.04 * SR))
    add(st, r, 0, .9, -.15)
    tt = t_(d); drone = (np.sin(2 * np.pi * 55 * tt) + .5 * np.sin(2 * np.pi * 82.5 * tt)) * (tt / d) ** 2
    add(st, fade_edges(norm(drone), .2, .03), 0, .3, 0)
    add(st, slam(), T_PAY - .01, 1.6, 0)                                              # THE slam
    add(st, trickle(.6, 9), T_PAY + .05, .25, .2)                                     # last water settling
    add(st, A.s_whoosh(.7, 300, 2000), LN['L01']['end'] + .02, .35, 0)               # to the manual page
    add(st, A.s_paper(.3), LN['L02']['start'] - .05, .5, .1)
    for w, p in [('watch', -.3), ('where', 0)]: add(st, A.s_tick(), W('L02', w) + .05, .3, p)
    # camera moves
    for tm in [W('L02', 'goes') - .12, LN['L03']['start'] - .3, LN['L04']['start'] - .4, LN['L05']['start'] - .3]:
        add(st, A.s_whoosh(.65, 300, 2000), tm, .3, 0)
    # L02 water panel
    add(st, trickle(W('L02', 'drain') - W('L02', 'goes') + .1, 4), W('L02', 'goes') - .1, .4, -.2)
    add(st, gurgle(), W('L02', 'drain') - .15, .45, -.2)
    add(st, A.s_pop(620, 1400), W('L02', 'drain') - .05, .3, .3); add(st, A.s_tick(), W('L02', 'drain') + .05, .35, .3)
    add(st, trickle(.9, 5), W('L02', 'not') - .2, .3, .2)
    add(st, plop(), W('L02', 'puddle') - .05, .6, .2); add(st, A.s_pop(560, 1250), W('L02', 'puddle'), .35, .3)
    # L03 tap test
    taps = [W('L03', 'tap'), W('L03', 'tap') + .38, W('L03', 'tiles') + .05, W('L03', 'gently') + .12]
    for i, tm in enumerate(taps):
        for j in (0, 1): add(st, coin_tap(False), tm + j * .11, .42 - .1 * j, -.3 + .2 * i)
    for tm in [W('L03', 'hollow') - .08, W('L03', 'sound') - .06]:
        for j in (0, 1): add(st, coin_tap(True), tm + j * .12, .6 - .15 * j, .1)
    add(st, A.s_pop(620, 1400), W('L03', 'hollow'), .4, .3)
    add(st, A.s_whoosh(.45, 600, 2600), W('L03', 'bonded') - .35, .3, 0)
    add(st, A.s_lens(.5), W('L03', 'bonded') - .1, .2, 0)
    add(st, A.s_pop(480, 1100), W('L03', 'bonded') + .15, .3, -.3); add(st, A.s_pop(520, 1200), W('L03', 'underneath'), .3, -.3)
    # L04 joints
    add(st, A.s_paper(.25), W('L04', 'joints') - .15, .35, -.2); add(st, A.s_paper(.25), W('L04', 'filled') - .1, .3, .2)
    add(st, A.s_tick(), W('L04', 'even'), .35, -.2); add(st, A.s_click(1600), W('L04', 'even') + .2, .35, .3)
    add(st, A.s_paper(.3), W('L04', 'especially') - .2, .35, 0)
    add(st, A.s_scribble(.4), W('L04', 'trap') - .25, .35, .2); add(st, A.s_pop(540, 1250), W('L04', 'trap'), .25, .2)
    for i in range(4): add(st, A.s_scribble(.25), W('L04', 'corners') - .2 + i * .1, .22, -.4 + .27 * i)
    # L05 ask
    for i in range(3): add(st, A.s_tick(2800), W('L05', 'off') - .1 + i * .12, .22, -.2 + .2 * i)
    add(st, A.s_paper(.25), W('L05', 'ask') - .1, .3, 0)
    add(st, A.s_scribble(.6), W('L05', 'before'), .3, .1); add(st, A.s_pop(600, 1400), W('L05', 'pay'), .3, .1)
    # L06 note card
    add(st, A.s_paper(.35), LN['L06']['start'] - .45, .5, 0)
    # L07 + end
    add(st, A.s_paper(.3), LN['L07']['start'] - .3, .45, 0)
    add(st, A.s_bookmark(), W('L07', 'save'), .55, 0)
    add(st, A.s_shimmer(1.2), T_END + .1, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
