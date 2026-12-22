"""R03 · Emulsion vs distemper: original synthesized underscore + SFX + master (no samples).
House palette (R05/R16/R17): felt piano, warm pad, bass, soft pluck pulse. A minor colour through the hook and the
two options; the bed dips for the one slam ("fails", L01) and lifts into C major on "room by room" (L05); resolve on "Save".
SFX: wet cloth wipe across both swatches, stamp + chalk crumble on "fails", label pops, coin clicks on the rupee icons,
a short second wipe for emulsion, plan pops + splash drops, layer slides, bookmark, end shimmer.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py   (TOTAL env, default 31.9)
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
DUR = float(os.environ.get('TOTAL', 31.9)); N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
rng = np.random.default_rng(303)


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


SLAM = W('L01', 'fails')
LIFT = W('L05', 'room') - 0.05
BAR = LIFT / 7                     # 7 bars before the lift (~2.56 s, ~94 BPM)
BEAT = BAR / 4
CH = {'Am9': (45, [57, 60, 64, 67, 71]), 'Fmaj7': (41, [57, 60, 64, 65]), 'Dm9': (38, [57, 60, 62, 65, 69]),
      'Esus': (40, [57, 59, 64, 69]), 'E7': (40, [56, 62, 64, 68]), 'Cmaj9': (36, [55, 59, 62, 64, 67]),
      'G6': (43, [55, 59, 62, 64]), 'Fmaj9': (41, [57, 60, 64, 65, 67]), 'Am7': (45, [55, 60, 64, 67])}
PROG = ['Am9', 'Fmaj7', 'Am9', 'Dm9', 'Fmaj7', 'Esus', 'E7',                # bars 0-6 (hook + the two options)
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


def s_wipe(d):
    """wet cloth dragged across a painted wall: damp low friction + soft hiss, slow rhythmic pressure"""
    tt = t_(d); x = rng.standard_normal(len(tt))
    body = bp(x, 250, 1400) * 1.0 + bp(rng.standard_normal(len(tt)), 1800, 5500) * .35
    press = .65 + .35 * np.sin(2 * np.pi * 3.2 * tt + .8 * np.sin(2 * np.pi * .7 * tt)) ** 2
    squeak = np.sin(2 * np.pi * np.cumsum(780 + 90 * np.sin(2 * np.pi * 2.1 * tt)) / SR) * .05 * press
    env = np.minimum(1, tt / .12) * np.minimum(1, (d - tt) / .2)
    return fade_edges(norm((body + squeak) * press * env), .01, .03)


def s_crumble(d=.9):
    """chalky paint giving way: sandy hiss + a scatter of tiny dry grains"""
    out = np.zeros(int(d * SR)); tt = t_(d)
    out += bp(rng.standard_normal(len(tt)), 2500, 9000) * np.exp(-tt / .25) * .5
    for _ in range(70):
        tm = rng.uniform(0, d * .8) ** 1.3; L = int(.004 * SR); s = int(tm * SR)
        if s + L >= len(out): continue
        out[s:s + L] += hp(rng.standard_normal(L), 3000) * np.exp(-np.arange(L) / (.0008 * SR)) * rng.uniform(.2, 1) * np.exp(-tm / .4)
    return fade_edges(norm(out), .001, .05)


def pan_wipe(st, t0, t1, gain):
    """the hook wipe travels left -> right with the cloth"""
    d = t1 - t0; x = s_wipe(d); n = len(x); seg = 6
    for i in range(seg):
        a, b = i * n // seg, (i + 1) * n // seg
        piece = x[a:b] * np.hanning(b - a) ** .3 if 0 < i < seg - 1 else x[a:b]
        add(st, piece, t0 + a / SR, gain, -0.65 + 1.3 * i / (seg - 1))


def sfx():
    st = np.zeros((N + SR, 2))
    for k in range(2, 8): add(st, A.s_swish(.35, 1200, 5000), LN[f'L0{k}']['start'] - .4, .24, 0)
    # hook: the cloth crosses the frame from "One" to "fails"
    pan_wipe(st, W('L01', 'one') - .05, SLAM + .05, .75)
    add(st, A.s_stamp(), SLAM - .01, 1.0, -.2)                      # the one slam
    add(st, s_crumble(), SLAM + .02, .55, -.35)
    add(st, A.s_tick(), W('L01', 'colour'), .3, 0)
    # labels
    add(st, A.s_pop(), W('L02', 'distemper'), .35, -.35)
    add(st, A.s_pop(600, 1400), W('L02', 'emulsion'), .35, .35)
    add(st, A.s_tick(2600), W('L02', 'emulsion') + .15, .3, .35)
    # distemper: coin click + dust
    add(st, A.s_pop(900, 480, .14), W('L03', 'less'), .4, .3)
    add(st, A.s_click(3400), W('L03', 'less') + .05, .25, .3)
    add(st, s_crumble(.7), W('L03', 'chalky'), .18, -.2)
    add(st, A.s_tick(), W('L03', 'upfront'), .3, 0); add(st, A.s_tick(2900), W('L03', 'flat'), .3, 0)
    # emulsion: coin up, short wipe, check
    add(st, A.s_pop(480, 1000, .14), W('L04', 'more'), .4, .3)
    add(st, A.s_click(3400), W('L04', 'more') + .05, .25, .3)
    add(st, s_wipe(1.0), W('L04', 'wiping') - .3, .35, -.1)
    add(st, A.s_chime(84, .8), W('L04', 'better'), .22, .1)
    # room by room
    add(st, A.s_scribble(.8), LN['L05']['start'] - .15, .18, 0)
    for wd, off, pan in [('touched', 0, .3), ('touched', .2, 0), ('splashed', 0, -.3)]:
        add(st, A.s_pop(520, 1100), W('L05', wd) + off, .3, pan)
    for k in range(3): add(st, A.s_drop(800 + 200 * k, 1700 + 200 * k), W('L05', 'splashed') + .05 + k * .09, .3, -.35)
    add(st, A.s_tick(), W('L05', 'tougher'), .35, 0)
    # layers
    add(st, A.s_swish(.4, 900, 3500, rise=False), W('L06', 'under') - .1, .35, .2)
    add(st, A.s_swish(.4, 700, 2800, rise=False), W('L06', 'paint') - .05, .3, -.1)
    add(st, A.s_tick(2600), W('L06', 'preparation'), .35, 0)
    # CTA + end card
    add(st, A.s_bookmark(), W('L07', 'save'), .6, 0)
    add(st, A.s_shimmer(1.2), LN['L07']['end'] + .2, .3, 0)
    return st[:N]


if __name__ == '__main__':
    A.master(os.path.join(PROJ, 'audio_michael', 'narration_tl.wav'), music(), sfx(),
             os.path.join(PROJ, 'audio_michael', 'final_mix.wav'), DUR, music_lu=-12, sfx_lu=-15, duck_db=9.0)
