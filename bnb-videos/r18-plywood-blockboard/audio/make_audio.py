"""R18 plywood vs block board: original synthesized bed + SFX + master (no samples).
Hook: a wardrobe shutter sagging (wood/hinge creaks over a low rising drone) from frame 0, cut by the ONE slam on
"inside" (sub boom + body hit) layered with a wood split as the shutter comes apart. Then a calm "instruction manual"
bed (felt piano + warm pad, D major, ~96 BPM) enters with the compare page. SFX: laminate edge peels on "core",
veneers lifting with light wood clacks, a screw driving in, a soft knock for the supports, strips knocking apart,
drops for damp areas, pen writing on the quote, paper on cards, bookmark on "save", shimmer on the logo.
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
rng = np.random.default_rng(1818)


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


T_IN = W('L01', 'inside')
T_END = min(DUR - 2.4, LN['L07']['end'] + .35)
L1E = LN['L01']['end']
M_START = L1E + .2
BAR = 60 / 96 * 4
BEAT = BAR / 4
CH = {'Dmaj7': (38, [57, 61, 62, 66]), 'Bm7': (35, [57, 59, 62, 66]), 'Gmaj7': (43, [55, 59, 62, 66]),
      'Asus': (45, [57, 62, 64, 69]), 'A': (45, [57, 61, 64, 69]), 'Em7': (40, [55, 59, 62, 64]), 'F#m7': (42, [57, 61, 64, 66]),
      'D': (38, [57, 62, 66, 69]), 'G': (43, [59, 62, 67, 71])}
PROG = ['Dmaj7', 'Bm7', 'Gmaj7', 'Asus', 'Dmaj7', 'F#m7', 'Em7', 'A', 'Dmaj7', 'Bm7', 'Gmaj7', 'Asus', 'D', 'G', 'D', 'D']


# ---------------- SFX voices ----------------
def creak(d=.9, f0=55, f1=95, seed=1):
    """wooden creak: stick-slip pulse train with a wandering rate through resonant wood bands"""
    r = np.random.default_rng(seed); tt = t_(d); x = np.zeros(len(tt))
    rate = f0 + (f1 - f0) * (tt / d) + 8 * np.sin(2 * np.pi * 1.7 * tt) + 4 * lp(r.standard_normal(len(tt)), 6) * 20
    ph = np.cumsum(np.maximum(rate, 20)) / SR
    idx = np.nonzero(np.diff(np.floor(ph)) > 0)[0]
    for i in idx:
        L = int(.004 * SR); x[i:i + L] += np.exp(-np.arange(min(L, len(x) - i)) / (.0009 * SR)) * r.uniform(.5, 1)
    body = bp(x, 300, 1100) * 1.0 + bp(x, 1400, 2600) * .45 + bp(x, 120, 300) * .5
    env = np.sin(np.pi * tt / d) ** .6 * (1 + .4 * np.sin(2 * np.pi * 3.1 * tt))
    return fade_edges(norm(body * env), .01, .05)


def split():
    """wood splitting: dense crackle burst, a tearing noise tail and a hollow body knock"""
    d = 1.0; tt = t_(d); out = np.zeros(len(tt))
    for tm in np.sort(rng.uniform(0, .35, 40)):
        L = int(rng.uniform(.002, .01) * SR); s = int(tm * SR)
        z = hp(rng.standard_normal(L), 1800) * np.exp(-np.arange(L) / (.0015 * SR)) * rng.uniform(.3, 1) * np.exp(-tm / .2)
        out[s:s + L] += z[:len(out) - s]
    tear = bp(rng.standard_normal(len(tt)), 700, 4000) * np.exp(-tt / .18) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 31 * tt)))
    knock = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, a, tau in [(180, 1, .09), (410, .5, .05), (760, .3, .03)])
    return fade_edges(norm(out * 1.0 + tear * .5 + knock * .6), .0003, .1)


def slam(d=2.2):
    tt = t_(d)
    sub = np.sin(2 * np.pi * np.cumsum(46 + 70 * np.exp(-tt / .05)) / SR) * np.exp(-tt / .7)
    body = bp(rng.standard_normal(len(tt)), 80, 900) * np.exp(-tt / .06)
    crack = hp(rng.standard_normal(len(tt)), 2000) * np.exp(-tt / .008) * .4
    return fade_edges(norm(sub * 1.0 + body * .8 + crack), .0004, .2)


def peel(d=.55):
    """laminate edge band peeling: sticky crackle with a rising tone"""
    tt = t_(d); x = np.zeros(len(tt))
    for tm in np.sort(rng.uniform(0, d * .9, 90)):
        L = int(.002 * SR); s = int(tm * SR); x[s:s + L] += hp(rng.standard_normal(L), 2500)[:len(x) - s] * rng.uniform(.2, 1)
    hiss = bp(rng.standard_normal(len(tt)), 1500, 6000) * .25
    env = np.minimum(1, tt / .05) * np.minimum(1, (d - tt) / .1)
    return fade_edges(norm((x + hiss) * env), .003, .03)


def clack(f=900):
    """light wooden clack (veneer, strip)"""
    tt = t_(.12)
    x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, 1, .02), (2.3, .45, .012), (3.9, .2, .006)])
    x += bp(rng.standard_normal(len(tt)), 800, 4000) * np.exp(-tt / .004) * .5
    return fade_edges(norm(x), .0002, .02)


def screw_drive(d=.7):
    """screw going in: ratcheting clicks speeding up over a gritty bite, ending in a seat knock"""
    tt = t_(d); x = np.zeros(len(tt))
    ph = np.cumsum(18 + 26 * tt / d) / SR
    for i in np.nonzero(np.diff(np.floor(ph)) > 0)[0]:
        c = clack(rng.uniform(1700, 2300)) * .5; x[i:i + len(c)] += c[:len(x) - i]
    grit = bp(rng.standard_normal(len(tt)), 400, 2400) * (.3 + .3 * np.sin(2 * np.pi * 40 * tt) ** 2) * np.minimum(1, tt / .1)
    x += grit * .5
    k = clack(320); s = int((d - .08) * SR); x[s:s + len(k)] += k[:len(x) - s] * 1.2
    return fade_edges(norm(x), .005, .05)


def drip():
    return A.s_drop(rng.uniform(800, 1000), rng.uniform(1700, 2100))


def music():
    st = np.zeros((N + SR * 4, 2))
    save = W('L07', 'save')
    for b, name in enumerate(PROG):
        t0 = M_START + b * BAR
        if t0 > DUR - 1.5: break
        root, notes = CH[name]
        for k, gn in [(0, .17), (2, .11)]:
            pv = A.pad_voice(notes[k], BAR * 1.02, att=.6, rel=1.4, bright=.6) * gn
            s = int(t0 * SR); e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .9, .36), t0, .7, -.05)
        pat = [(0, 1), (1, 3), (2, 2), (3, 3)] if b % 2 == 0 else [(0, 2), (1.5, 1), (2.5, 3), (3.5, 0)]
        for beat, k in pat:
            add(st, A.felt_piano(notes[k] + 12, BEAT * 1.4, .23), t0 + beat * BEAT, .85, -.25 + .15 * k)
    for j, m in enumerate([50, 57, 62, 66, 69, 74]):        # resolve on "Save"
        add(st, A.felt_piano(m + 12, 3.5, .27), save + .05 + j * .035, .85, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.24)
    env = np.ones(N); a = int(M_START * SR); env[:a] = 0
    fi = int(.8 * SR); env[a:a + fi] = np.linspace(0, 1, fi) ** 1.5
    f0 = int((DUR - 2.6) * SR); env[f0:] *= np.linspace(1, 0, N - f0) ** 1.6
    return st * env[:, None]


def sfx():
    st = np.zeros((N + SR * 3, 2))
    # hook: creaks as the shutter sags, low drone rising, then the slam + wood split on "inside"
    for tm, d, sd, g in [(.05, .8, 1, .55), (.95, .9, 2, .6), (W('L01', 'sagging') - .05, .85, 3, .7), (2.15, .5, 4, .45)]:
        add(st, creak(d, 50 + 10 * sd, 85 + 8 * sd, sd), tm, g, .25)
    tt = t_(T_IN); drone = (np.sin(2 * np.pi * 55 * tt) + .5 * np.sin(2 * np.pi * 82.5 * tt)) * (tt / T_IN) ** 2
    add(st, fade_edges(norm(drone), .2, .03), 0, .3, 0)
    add(st, slam(), T_IN - .01, 1.6, 0)                                              # THE slam
    add(st, split(), T_IN - .01, .8, .25)
    add(st, A.s_pop(560, 1300), T_IN + .3, .3, .3)                                   # THE CORE plate
    add(st, A.s_whoosh(.6, 300, 2000), L1E + .02, .35, 0)
    # L02 compare
    add(st, A.s_paper(.3), LN['L02']['start'] - .2, .5, 0)
    add(st, A.s_pop(600, 1350), W('L02', 'plywood'), .3, -.3); add(st, A.s_pop(600, 1350), W('L02', 'block'), .3, .3)
    add(st, A.s_tick(), W('L02', 'same'), .35, 0)
    add(st, peel(), W('L02', 'core') - .2, .45, -.3); add(st, peel(), W('L02', 'core') - .05, .4, .3)
    add(st, A.s_scribble(.25), W('L02', 'different') - .1, .3, 0); add(st, A.s_pop(560, 1300), W('L02', 'different'), .35, 0)
    # L03 plywood teardown
    add(st, A.s_paper(.3), LN['L03']['start'] - .25, .45, 0)
    for i in range(5): add(st, clack(1100 - 60 * i), W('L03', 'thin') - .1 + i * .09, .3, -.3 + .15 * i)
    add(st, A.s_whoosh(.5, 500, 2400), W('L03', 'thin') - .15, .2, 0)
    for i in range(5): add(st, A.s_swish(.18, 1800, 5000), W('L03', 'crosswise') - .15 + i * .07, .14, -.3 + .15 * i)
    add(st, A.s_pop(560, 1300), W('L03', 'crosswise'), .3, -.2)
    for i in range(5): add(st, clack(700 + 40 * i), W('L03', 'holds') - .35 + i * .05, .3, .2 - .1 * i)
    add(st, screw_drive(.7), W('L03', 'screws') - .25, .5, .2)
    add(st, A.s_tick(), W('L03', 'screws') + .05, .3, -.2)
    add(st, clack(260), W('L03', 'resists') - .2, .45, 0)
    add(st, A.s_whoosh(.35, 400, 1500), W('L03', 'bending') - .2, .2, 0)
    add(st, A.s_tick(), W('L03', 'bending'), .3, -.2)
    # L04 block board teardown
    add(st, A.s_paper(.3), LN['L04']['start'] - .25, .45, 0)
    add(st, A.s_whoosh(.5, 500, 2200), W('L04', 'core') - .3, .25, 0)
    add(st, A.s_pop(520, 1200), W('L04', 'core') + .25, .25, .3)
    for i in range(7): add(st, clack(rng.uniform(600, 900)), W('L04', 'wooden') - .05 + i * .06, .28, -.45 + .15 * i)
    add(st, A.s_pop(560, 1300), W('L04', 'strips'), .3, -.2)
    for i in range(4): add(st, clack(760 + 30 * i), W('L04', 'lighter') - .45 + i * .04, .25, 0)
    add(st, A.s_lens(.5), W('L04', 'lighter') - .15, .2, 0); add(st, A.s_tick(), W('L04', 'lighter'), .3, -.2)
    add(st, A.s_tick(), W('L04', 'long'), .3, -.2); add(st, A.s_pop(600, 1350), W('L04', 'shelves'), .22, .3)
    # L05 damp areas
    add(st, A.s_paper(.3), LN['L05']['start'] - .2, .45, 0)
    for tm in np.arange(W('L05', 'kitchens'), W('L05', 'areas') + .6, .37):
        add(st, drip(), tm + rng.uniform(-.05, .05), .12, rng.uniform(-.5, .5))
    add(st, A.s_pop(520, 1250), W('L05', 'ask'), .4, 0)
    add(st, A.s_scribble(.5), W('L05', 'damp') - .05, .25, 0)
    # L06 quote
    add(st, A.s_paper(.35), LN['L06']['start'] - .3, .5, 0)
    add(st, A.s_paper(.25), W('L06', 'where') - .25, .3, .2)
    add(st, A.s_scribble(.6), W('L06', 'written') - .05, .4, -.1); add(st, A.s_scribble(.6), W('L06', 'written') + .4, .4, .1)
    add(st, A.s_stamp(), W('L06', 'quote'), .35, .2)
    # L07 + end
    add(st, A.s_paper(.3), LN['L07']['start'] - .25, .45, 0)
    add(st, A.s_bookmark(), W('L07', 'save') + .02, .55, .2)
    add(st, A.s_shimmer(1.2), T_END + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-13, sfx_lu=-13, duck_db=9.0)
