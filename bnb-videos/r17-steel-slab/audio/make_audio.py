"""R17 · Check the steel before the slab is poured: original synthesized underscore + SFX + master (no samples).
R05/R16 house palette (felt piano, warm pad, soft pluck pulse). D minor-ish and calm through the checks, the bed dips for
the one slam ("Ask before the pour", L06) and lifts into F major right after it; resolve chord on "Save".
SFX: pour rumble, tape-stop + rewind on "can't", paper + ticks for the drawing check, wire twist, lens, flakes, one stamp.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py
  in : audio_ruhaan/narration_tl.wav (narration.mp3 delayed by lead_in, 48 kHz mono; made by build.sh)
  out: audio_ruhaan/final_mix.wav (-14 LUFS, TP <= -2 dBTP before the final two-pass loudnorm in build.sh)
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
rng = np.random.default_rng(1717)


def W(lid, word, nth=0):
    cu = TIM.get('cue', {}).get(lid, {}).get(word)  # HINDI_CUE
    if cu:
        st = lambda x: x.replace('\u0964', '').replace(',', '').replace('?', '')
        hs = [w['s'] for w in LN[lid]['words'] if st(w['w']) == st(cu[0])]
        return hs[min(cu[1] if len(cu) > 1 else 0, len(hs) - 1)]
    k = 0
    for w in LN[lid]['words']:
        if re.sub(r"[^a-z']", '', w['w'].lower().replace('’', "'")) == word:
            if k == nth: return w['s']
            k += 1
    raise KeyError(word)


SLAM = W('L06', 'ask')
LIFT = SLAM + 0.9                  # major lift lands just after the slam
BAR = LIFT / 10                    # 10 bars before the lift (~2.6 s, ~92 BPM)
BEAT = BAR / 4
CH = {'Dm9': (38, [57, 60, 62, 65, 69]), 'Bbmaj7': (34, [58, 62, 65, 69]), 'Gm9': (43, [58, 62, 65, 69, 70]),
      'Asus': (45, [57, 62, 64, 69]), 'A7': (45, [55, 61, 64, 67]), 'Fmaj9': (41, [57, 60, 64, 65, 67]),
      'C6': (36, [55, 60, 64, 69]), 'Bbmaj9': (34, [57, 60, 62, 65, 69]), 'Dm7': (38, [57, 60, 62, 65])}
PROG = ['Dm9', 'Bbmaj7', 'Dm9', 'Gm9', 'Bbmaj7', 'Asus', 'Gm9', 'A7', 'Dm9', 'Asus',      # bars 0-9
        'Fmaj9', 'C6', 'Bbmaj9', 'Fmaj9', 'Dm7']                                          # lift


def music():
    st = np.zeros((N + SR * 4, 2))
    end_t = LN['L08']['start']
    for b, name in enumerate(PROG):
        t0 = b * BAR
        if t0 > DUR - 1.0: break
        root, notes = CH[name]
        lifted = b >= 10
        s = int(t0 * SR)
        pad = A.pad_voice(notes[0], BAR * 1.02, att=.6, rel=1.4, bright=.9 if lifted else .7) * (.22 if lifted else .2)
        e = min(len(st), s + len(pad)); st[s:e] += pad[:e - s]
        for m in notes[1:3]:
            pv = A.pad_voice(m, BAR * 1.02, att=.6, rel=1.4, bright=.7) * .14
            e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .95, .5), t0, .8, -.05)
        pat = [(0, 0), (1.5, 2), (2.5, 3)] if not lifted else [(0, 0), (1, 2), (1.5, 3), (2.5, 1), (3, 4 % len(notes))]
        for beat, k in pat:
            add(st, A.felt_piano(notes[k % len(notes)] + 12, BEAT * 1.6, .34 if lifted else .28), t0 + beat * BEAT, .9, -.2 + .1 * k)
        if b >= 2 and not lifted:   # quiet pulse under the checks
            for k in range(4): add(st, A.soft_pluck(notes[(k * 2) % len(notes)] + 12, BEAT * .4, .22), t0 + k * BEAT, .3, .3)
        if lifted:
            for k in range(8): add(st, A.soft_pluck(notes[(k * 2) % len(notes)] + 12, BEAT * .45, .4), t0 + k * BEAT / 2, .5, .3)
            add(st, A.soft_kick(.5), t0, .4); add(st, A.soft_kick(.3), t0 + 2 * BEAT, .4)
            for k in range(4): add(st, A.shaker(.5), t0 + (k + .5) * BEAT, .16, .35)
    for j, m in enumerate([41, 48, 53, 57, 60, 64]):   # F major resolve on "Save"
        add(st, A.felt_piano(m + 12, 3.5, .3), end_t + .05 + j * .03, .9, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.22)
    env = np.ones(N); f0 = int((DUR - 2.2) * SR); env[f0:] = np.linspace(1, 0, N - f0) ** 1.6
    # hard stop of the bed on "can't" (tape-stop feel), back in with the rewind
    tc = W('L01', "can't"); a, b = int((tc + .02) * SR), int((tc + .9) * SR)
    env[a:b] *= np.concatenate([np.linspace(1, .15, int(.08 * SR)), np.linspace(.15, 1, b - a - int(.08 * SR)) ** 2])
    # dip for the slam
    a, b = int((SLAM - .12) * SR), int((SLAM + .9) * SR)
    env[a:b] *= np.concatenate([np.linspace(1, .3, int(.12 * SR)), np.linspace(.3, 1, b - a - int(.12 * SR))])
    return st * env[:, None]


def s_pour(d):
    """wet concrete pour: low rumbling noise + gritty slosh"""
    tt = t_(d); x = rng.standard_normal(len(tt))
    low = lp(x, 260, 4); grit = bp(rng.standard_normal(len(tt)), 500, 1800) * .35
    am = .7 + .3 * np.sin(2 * np.pi * 5.5 * tt + np.sin(2 * np.pi * 1.3 * tt))
    env = np.minimum(1, tt / .12)
    return norm((low + grit) * am * env)


def s_tapestop(d=.32):
    tt = t_(d); f = 180 * (1 - tt / d) ** 1.6 + 25
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    x += lp(rng.standard_normal(len(tt)), 400) * .4 * (1 - tt / d)
    return fade_edges(norm(x * (1 - tt / d) ** .7), .001, .02)


def s_rewind(d=.36):
    w = A.s_whoosh(d, 500, 3200)[::-1].copy()
    tt = t_(d); flutter = .6 + .4 * np.sign(np.sin(2 * np.pi * 34 * tt))
    return fade_edges(norm(w * flutter), .005, .02)


def s_twist(d=.75):
    """binding wire twist: accelerating metallic clicks + a faint wiry ring"""
    out = np.zeros(int(d * SR)); tm = 0.0
    while tm < d - .02:
        L = int(.006 * SR); s = int(tm * SR)
        g = bp(rng.standard_normal(L), 3000, 9000) * np.exp(-np.arange(L) / (.0012 * SR)) * rng.uniform(.5, 1)
        out[s:s + L] += g[:len(out) - s]
        tm += 1 / (18 + 40 * tm / d)
    tt = t_(d); out += np.sin(2 * np.pi * 2650 * tt) * np.exp(-tt / .25) * .08
    return fade_edges(norm(out * np.minimum(1, (d - tt) / .1)), .001, .02)


def sfx():
    st = np.zeros((N + SR, 2))
    seams = [LN[f'L0{k}']['start'] - .25 for k in range(2, 9)]
    for s in seams: add(st, A.s_swish(.35, 1200, 5000), s - .15, .26, .0)
    tcv, tc = W('L01', 'covers'), W('L01', "can't")
    add(st, s_pour(tc - tcv + .15), tcv - .15, .55, -.1)
    add(st, s_tapestop(), tc, .6, 0)
    add(st, s_rewind(), tc + .1, .45, .1)
    add(st, A.s_paper(.25), W('L02', 'engineer') - .3, .35, -.3)
    add(st, A.s_pop(), W('L02', 'bars') - .2, .3, .3)
    for wd, pan in [('size', -.3), ('spacing', 0), ('placement', .3)]:
        add(st, A.s_tick(), W('L02', wd), .45, pan); add(st, A.s_pop(700, 1500, .1), W('L02', wd) + .03, .3, pan)
    add(st, A.s_pop(520, 1100), W('L03', 'cover'), .4, -.2)
    add(st, A.s_click(), W('L03', 'blocks'), .3, -.2)
    add(st, A.s_pop(320, 170, .16), W('L03', 'lying'), .55, .3)            # "wrong" thud
    add(st, A.s_click(1800), W('L04', 'tied') - .05, .3, 0)
    add(st, s_twist(), W('L04', 'tied') + .3, .5, .1)
    add(st, A.s_tick(2600), W('L04', 'held'), .35, 0)
    add(st, A.s_lens(.55), W('L05', 'heavy') - .45, .45, 0)
    tl = W('L05', 'loose')
    for k in range(6): add(st, A.s_click(rng.uniform(2800, 4200), .03), tl + .05 + k * .12 + rng.uniform(0, .05), .18, rng.uniform(-.4, .4))
    add(st, A.s_stamp(), SLAM - .02, 1.0, 0)                                 # the one slam
    add(st, A.s_swish(.25, 2000, 7000), W('L06', 'before'), .25, .2)         # underline
    add(st, A.s_paper(.25), LN['L07']['start'] - .2, .4, -.2)
    add(st, A.s_chime(81), W('L07', 'signs'), .2, .3)
    add(st, A.s_bookmark(), W('L08', 'save'), .6, 0)
    add(st, A.s_shimmer(1.2), DUR - 2.5, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_ruhaan', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_ruhaan', 'final_mix.wav'), DUR, music_lu=-12, sfx_lu=-15, duck_db=9.0)
