"""R11 · Red brick vs AAC: the wrong question. Original synthesized underscore + SFX + master (no samples).
House palette (R05/R16/R17/R03): felt piano, warm pad, bass, soft pluck pulse. A minor colour through the hook and the
two materials; the bed dips for the one slam (the "₹ ?" tag struck through on "wrong", L01) and lifts into C major on
"Before you choose" (L05); resolve on "Save".
SFX: two block thuds (brick, AAC), tag pop on "cheaper", pen strike + stamp on "wrong" (the slam), plan scribble and
label pops for the wall roles, balance tilt, thin-joint swipe + mortar scrape, a heavy thud on "heavier", trowel scrape
on "familiar", anchor clicks on "fixing points", item pops, wall ticks, bookmark, end shimmer.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py   (TOTAL env, default 31.43)
  in : audio_michael/narration_tl.wav (narration.wav placed from t=0, padded to TOTAL, 48 kHz mono; made by build.sh)
  out: audio_michael/final_mix.wav (-14 LUFS, TP <= -2 dBTP before the final two-pass loudnorm in build.sh)
"""
import json, os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, hz, lp, hp, bp, t_, norm, fade_edges

TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = float(os.environ.get('TOTAL', 31.43)); N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(1111)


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


SLAM = W('L01', 'wrong') + .06
LIFT = W('L05', 'before') - .05
BAR = LIFT / 7                     # 7 bars before the lift (~2.51 s, ~96 BPM)
BEAT = BAR / 4
CH = {'Am9': (45, [57, 60, 64, 67, 71]), 'Fmaj7': (41, [57, 60, 64, 65]), 'Dm9': (38, [57, 60, 62, 65, 69]),
      'Esus': (40, [57, 59, 64, 69]), 'E7': (40, [56, 62, 64, 68]), 'Cmaj9': (36, [55, 59, 62, 64, 67]),
      'G6': (43, [55, 59, 62, 64]), 'Fmaj9': (41, [57, 60, 64, 65, 67]), 'Am7': (45, [55, 60, 64, 67])}
PROG = ['Am9', 'Fmaj7', 'Am9', 'Dm9', 'Fmaj7', 'Esus', 'E7',                # bars 0-6 (hook + the two materials)
        'Cmaj9', 'G6', 'Fmaj9', 'Cmaj9', 'Am7', 'Fmaj9', 'G6']              # lift


def music():
    st = np.zeros((N + SR * 4, 2))
    end_t = W('L07', 'save')
    for b, name in enumerate(PROG):
        t0 = b * BAR
        if t0 > DUR - 1.0: break
        root, notes = CH[name]
        lifted = b >= 7
        s = int(t0 * SR)
        pad = A.pad_voice(notes[0], BAR * 1.02, att=.5 if b else .05, rel=1.4, bright=.9 if lifted else .7) * (.22 if lifted else .2)
        e = min(len(st), s + len(pad)); st[s:e] += pad[:e - s]
        for m in notes[1:3]:
            pv = A.pad_voice(m, BAR * 1.02, att=.5 if b else .05, rel=1.4, bright=.7) * .14
            e = min(len(st), s + len(pv)); st[s:e] += pv[:e - s]
        add(st, A.bass_note(root, BAR * .95, .5), t0, .8, -.05)
        pat = [(0, 0), (1.5, 2), (2.5, 3)] if not lifted else [(0, 0), (1, 2), (1.5, 3), (2.5, 1), (3, 4 % len(notes))]
        for beat, k in pat:
            add(st, A.felt_piano(notes[k % len(notes)] + 12, BEAT * 1.6, .34 if lifted else .28), t0 + beat * BEAT, .9, -.2 + .1 * k)
        if b >= 2 and not lifted:
            for k in range(4): add(st, A.soft_pluck(notes[(k * 2) % len(notes)] + 12, BEAT * .4, .22), t0 + k * BEAT, .3, .3)
        if lifted:
            for k in range(8): add(st, A.soft_pluck(notes[(k * 2) % len(notes)] + 12, BEAT * .45, .4), t0 + k * BEAT / 2, .5, .3)
            add(st, A.soft_kick(.5), t0, .4); add(st, A.soft_kick(.3), t0 + 2 * BEAT, .4)
            for k in range(4): add(st, A.shaker(.5), t0 + (k + .5) * BEAT, .16, .35)
    for j, m in enumerate([36, 43, 48, 52, 55, 59, 64]):   # C major resolve on "Save"
        add(st, A.felt_piano(m + 12, 3.5, .3), end_t + .05 + j * .03, .9, -.3 + .12 * j)
    st = A.reverb(st[:N], size=.5, mix=.22)
    env = np.ones(N); f0 = int((DUR - 2.4) * SR); env[f0:] = np.linspace(1, 0, N - f0) ** 1.6
    a, b = int((SLAM - .1) * SR), int((SLAM + 1.0) * SR)        # dip for the slam
    env[a:b] *= np.concatenate([np.linspace(1, .25, int(.1 * SR)), np.linspace(.25, 1, b - a - int(.1 * SR))])
    return st * env[:, None]


def s_thud(f=70, d=.35, dense=1.0):
    """a block set down on a surface: low body + short gritty contact"""
    tt = t_(d)
    body = np.sin(2 * np.pi * np.cumsum(f + 50 * np.exp(-tt / .02)) / SR) * np.exp(-tt / (.07 * dense))
    grit = bp(rng.standard_normal(len(tt)), 300, 3000) * np.exp(-tt / .015) * .5
    return fade_edges(norm(body + grit), .0005, .03)


def s_scrape(d=.6, lo=800, hi=4000):
    """trowel / mortar scrape: gritty band noise with a dragging pressure envelope"""
    tt = t_(d); x = bp(rng.standard_normal(len(tt)), lo, hi)
    press = .6 + .4 * np.sin(np.pi * tt / d) * (1 + .25 * np.sin(2 * np.pi * 14 * tt))
    env = np.minimum(1, tt / .05) * np.minimum(1, (d - tt) / .12)
    return fade_edges(norm(x * press * env), .005, .03)


def s_creak(d=.5):
    """balance beam tilting: a soft low creak (slow pitch bend) with friction"""
    tt = t_(d); f = 180 - 60 * (tt / d)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 + .6 * np.sin(2 * np.pi * 23 * tt)) * .4
    x += bp(rng.standard_normal(len(tt)), 400, 1500) * .3
    return fade_edges(norm(x * np.sin(np.pi * tt / d)), .01, .05)


def sfx():
    st = np.zeros((N + SR, 2))
    for k in range(2, 8): add(st, A.s_swish(.35, 1200, 5000), LN[f'L0{k}']['start'] - .4, .24, 0)
    # hook
    add(st, s_thud(62, .4, 1.2), W('L01', 'brick'), .45, -.4)
    add(st, s_thud(95, .3, .7), W('L01', 'aac'), .4, .4)
    add(st, A.s_pop(560, 1250), W('L01', 'cheaper'), .35, 0)
    add(st, A.s_tick(), W('L01', 'which'), .25, 0)
    add(st, A.s_swish(.22, 1800, 7000), SLAM - .14, .5, .1)          # pen strike
    add(st, A.s_stamp(), SLAM - .01, 1.0, 0)                         # the one slam
    # wall roles
    add(st, A.s_scribble(.7), LN['L02']['start'] - .2, .18, 0)
    for wd, pan in [('each', -.4), ('wall', 0), ('needs', .4)]:
        add(st, A.s_pop(520, 1150), W('L02', wd), .32, pan)
    add(st, A.s_drop(900, 1900), W('L02', 'needs') + .12, .2, .4)
    # AAC
    add(st, s_creak(.6), W('L03', 'lighter') - .3, .35, 0)
    add(st, A.s_tick(2600), W('L03', 'lighter') + .05, .3, -.3)
    add(st, s_thud(110, .2, .5), W('L03', 'laid'), .25, -.2)
    add(st, A.s_swish(.3, 2500, 7000), W('L03', 'thin'), .3, -.3)
    add(st, A.s_pop(600, 1400), W('L03', 'adhesive'), .35, -.3)
    add(st, s_scrape(.5, 500, 2500), W('L03', 'mortar') - .1, .3, .35)
    # red brick
    for k in range(3): add(st, s_thud(75 + 6 * k, .25, .8), LN['L04']['start'] + .1 + k * .2, .2, -.3)
    add(st, s_thud(55, .5, 1.5), W('L04', 'heavier'), .5, .2)
    add(st, s_scrape(.7, 900, 4500), W('L04', 'familiar'), .3, .3)
    add(st, A.s_chime(84, .8), W('L04', 'masons'), .2, 0)
    # fixing points
    for i in range(6): add(st, A.s_click(2600 + 120 * i), W('L05', 'fixing') + i * .07, .28, -.4 + .16 * i)
    add(st, A.s_tick(), W('L05', 'points'), .3, 0)
    add(st, s_thud(90, .25, .6), W('L05', 'heavy'), .3, 0)
    add(st, A.s_pop(500, 1100), W('L05', 'cabinets'), .3, -.3)
    add(st, A.s_pop(650, 1500), W('L05', 'geysers'), .3, .3)
    # wall by wall
    t0, te = W('L06', 'wall'), W('L06', 'engineer') + .25
    for i in range(7): add(st, A.s_tick(2800 + 90 * i), t0 + (te - t0) * i / 6, .3, -.3 + .1 * i)
    # CTA + end card
    add(st, A.s_bookmark(), W('L07', 'save'), .6, 0)
    add(st, A.s_shimmer(1.2), LN['L07']['end'] + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    # limiter ceiling -2.15 dBTP (lib default -2.0) so the AAC-encoded MP4 lands near -1.8 dBTP after loudnorm
    _tl = A.tp_limit; A.tp_limit = lambda st, ceil_db=-2.0, **k: _tl(st, -2.15, **k)
    A.master(os.path.join(PROJ, 'audio_michael', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-12, sfx_lu=-15, duck_db=9.0)
