"""R70 Site Check (built on the photo-pipes Board reel): original synthesized score + paper foley + master (no samples).
Same briefing-room ensemble as R12 (walking bass, light kit, wood block, mallet comp), in E minor-ish colour.
The beat grid is placed so a downbeat lands on the slam (the snag-list clipboard lands on "pen"); before it
only the keys and a paper slide. After the second-last line starts the kit drops out (calm card); a resolving chord sits under "Save this".
Mastering: synth_audio_lib.master (voice compression, ducking, true-peak limiter) to a premix, then a two-pass
ffmpeg loudnorm to -14 LUFS integrated, true peak <= -1.5 dBTP.
Run: /root/lemo-opuscar/.venv/bin/python audio/make_audio.py   (after render.py --cues)  -> audio_michael/final_mix.wav
"""
import json, os, re, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(PROJ, '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, add, hz, lp, hp, bp, t_, norm, fade_edges

FFMPEG = os.path.expanduser('~/.local/bin/ffmpeg')
TIM = json.load(open(os.path.join(PROJ, 'timing_michael.json')))
DUR = json.load(open(os.path.join(HERE, 'timing.json')))['total_duration']
N = int(round(DUR * SR))
LN = {l['id']: l for l in TIM['lines']}
CUES = json.load(open(os.path.join(HERE, 'sfx_cues.json')))
T_SLAM = [c['t'] for c in CUES if c['type'] == 'slam'][0]
rng = np.random.default_rng(470)
BEAT = 0.625                                   # 96 BPM
OFF = T_SLAM                                   # slam = bar 0 downbeat
def B(k): return OFF + k * BEAT


def wood(v=1.0, f=1150):
    tt = t_(.09)
    x = np.sin(2 * np.pi * f * tt) * np.exp(-tt / .018) + .4 * np.sin(2 * np.pi * f * 2.7 * tt) * np.exp(-tt / .008)
    return fade_edges(x * v, .0003, .01)


def snare_brush(v=1.0):
    tt = t_(.22)
    return fade_edges(bp(rng.standard_normal(len(tt)), 1800, 7000) * np.exp(-tt / .06) * v, .001, .02)


def mallet(m, d=1.4, v=1.0):
    tt = t_(d); f = hz(m)
    x = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / tau) for r, a, tau in [(1, 1, .7), (4.0, .18, .09), (10.0, .05, .03)])
    return fade_edges(x * v, .001, .05)


def music():
    st = np.zeros((N + SR * 3, 2))
    chords = [(52, [64, 67, 71, 74]), (48, [60, 64, 67, 71]), (45, [60, 64, 67, 69]), (47, [59, 62, 66, 69])]  # Em7 Cmaj7 Am7 Bm7
    walk = {52: [52, 55, 57, 59], 48: [48, 50, 52, 55], 45: [45, 47, 48, 50], 47: [47, 50, 52, 54]}
    _ids = [l['id'] for l in TIM['lines']]; t_calm = LN[_ids[-2]]['start']; t_end = LN[_ids[-1]]['start']
    nbars = int((DUR - OFF) / (4 * BEAT)) + 1
    for bar in range(0, nbars):
        root, ch = chords[bar % 4]
        for k in range(4):
            tb = B(bar * 4 + k)
            if tb > t_end:
                continue
            calm = tb >= t_calm
            add(st, A.bass_note(walk[root][k], BEAT * .85, .45 if calm else .55), tb, .9, -.1)
            if not calm and tb > OFF + 0.1:
                add(st, A.soft_kick(.7 if k in (0, 2) else .35), tb, .5)
                if k in (1, 3): add(st, snare_brush(.35), tb, .45, .2)
                add(st, A.shaker(.5), tb + BEAT / 2, .22, .35)
                if k == 3: add(st, wood(.5), tb + BEAT / 2, .3, -.4)
        for k in (0.5, 2.5):
            tb = B(bar * 4 + k)
            if tb <= t_end:
                for j, m in enumerate(ch):
                    add(st, mallet(m, .7, .12 if tb < t_calm else .09), tb + j * .012, .5, -.3 + .2 * j)
    for m in (52, 59, 64, 67):                        # hit on the slam
        add(st, mallet(m + 12, 1.8, .35), T_SLAM, .6, 0)
    add(st, A.bass_note(40, 1.6, .75), T_SLAM, .9)
    for m in (48, 55, 60, 64, 67, 71):                # resolve on "Save this"
        add(st, mallet(m + 12, 3.2, .3), t_end + 0.05, .6, 0)
    add(st, A.bass_note(36, 2.6, .6), t_end + 0.05, .9)
    st = A.reverb(st[:N], size=.35, mix=.18)
    env = np.ones(N); f0 = int((DUR - 2.0) * SR); env[f0:] = np.linspace(1, 0, N - f0) ** 1.5
    return st * env[:, None]


def thump(v=1.0):
    tt = t_(.25)
    body = np.sin(2 * np.pi * np.cumsum(70 + 80 * np.exp(-tt / .02)) / SR) * np.exp(-tt / .07)
    return fade_edges(norm(body + A.s_paper(.25)[:len(tt)] * .6) * v, .0005, .02)


def slam():
    """Paper slapped flat on a desk: deep body, slap, paper crack."""
    tt = t_(.6)
    body = np.sin(2 * np.pi * np.cumsum(48 + 110 * np.exp(-tt / .025)) / SR) * np.exp(-tt / .12)
    slap = bp(rng.standard_normal(len(tt)), 300, 3000) * np.exp(-tt / .018)
    crack = hp(rng.standard_normal(len(tt)), 3000) * np.exp(-tt / .006) * .4
    return fade_edges(norm(body + slap * .6 + crack), .0005, .05)


def paper_slide(d=.75):
    """Long sheet sliding across cork: filtered noise with a rising, then cut-off envelope."""
    tt = t_(d)
    x = bp(rng.standard_normal(len(tt)), 700, 6000)
    rough = .7 + .3 * np.sin(2 * np.pi * 23 * tt + 2 * np.sin(2 * np.pi * 3 * tt)) ** 2
    env = (tt / d) ** 1.3 * np.minimum(1, (d - tt) / .03)
    return fade_edges(norm(x * rough * env), .01, .02)


def squeak(d=.45):
    tt = t_(d)
    x = bp(rng.standard_normal(len(tt)), 2000, 6500) * (.6 + .4 * np.sin(2 * np.pi * 14 * tt) ** 2)
    tone = np.sin(2 * np.pi * np.cumsum(1700 + 250 * np.sin(2 * np.pi * 3 * tt)) / SR) * .12
    env = np.minimum(1, tt / .03) * np.minimum(1, (d - tt) / .06)
    return fade_edges(norm((x + tone) * env), .003, .02)


def shutter(v=1.0):
    """Camera shutter: two quick clicks with a short noise burst."""
    tt = t_(.16)
    out = np.zeros(len(tt))
    for d0, g in ((0.0, 1.0), (0.055, .7)):
        i0 = int(d0 * SR); seg = tt[:len(tt) - i0]
        out[i0:] += g * hp(rng.standard_normal(len(seg)), 2500) * np.exp(-seg / .006)
        out[i0:] += g * .5 * np.sin(2 * np.pi * 1900 * seg) * np.exp(-seg / .01)
    return fade_edges(norm(out) * v, .0003, .01)


def keys(d=.55):
    """Keys jingling: a handful of short inharmonic metal pings."""
    out = np.zeros(int(d * SR))
    for k in range(9):
        i0 = int((.02 + .045 * k + rng.uniform(0, .02)) * SR); seg = t_(.12)[:len(out) - i0]; f = rng.uniform(3200, 6800)
        out[i0:i0 + len(seg)] += (np.sin(2 * np.pi * f * seg) + .5 * np.sin(2 * np.pi * f * 1.53 * seg)) * np.exp(-seg / .025) * (1 - .08 * k)
    return fade_edges(norm(out), .0005, .03)


def step(v=1.0):
    """Soft footstep."""
    tt = t_(.12)
    return fade_edges(norm(lp(rng.standard_normal(len(tt)), 420) * np.exp(-tt / .03)) * v, .002, .02)


def creak(d=.4):
    """Hinge: a short stick-slip buzz under a soft swish."""
    tt = t_(d)
    f = 95 + 60 * tt / d; ph = 2 * np.pi * np.cumsum(f) / SR
    x = bp(np.sign(np.sin(ph)) * (np.sin(ph) > .8), 500, 2600)
    return fade_edges(norm(x * np.sin(np.pi * tt / d)) * .6 + .25 * norm(bp(rng.standard_normal(len(tt)), 300, 1500) * np.sin(np.pi * tt / d)), .01, .04)


def water(d=1.1):
    """Tap running into a basin."""
    tt = t_(d)
    x = bp(rng.standard_normal(len(tt)), 700, 5200) * (.8 + .2 * np.sin(2 * np.pi * 9 * tt))
    return fade_edges(norm(x * np.minimum(1, tt / .06) * np.minimum(1, (d - tt) / .5)), .01, .05)


def click():
    """Rocker switch."""
    tt = t_(.06)
    return fade_edges(norm(hp(rng.standard_normal(len(tt)), 1500) * np.exp(-tt / .003) + .6 * np.sin(2 * np.pi * 900 * tt) * np.exp(-tt / .009)), .0003, .01)


def sfx():
    st = np.zeros((N + SR, 2))
    for c in CUES:
        t, g, k = c['t'], c['gain'], c['type']
        if k == 'pop': add(st, thump(), t, .8 * g, -.1)
        elif k == 'pencil': add(st, A.s_scribble(c.get('dur', .5)), t, .45 * g, .2)
        elif k == 'marker': add(st, squeak(.4), t, .45 * g, .1)
        elif k == 'slide': add(st, A.s_swish(.45, 900, 3000), t, .35 * g, -.2)
        elif k == 'whoosh': add(st, A.s_whoosh(.55, 250, 1600), t, .22 * g)
        elif k == 'paper_slide': add(st, paper_slide(max(.3, T_SLAM - t)), t, .7 * g, .1)
        elif k == 'slam': add(st, slam(), t, 1.15, 0)
        elif k == 'tick': add(st, A.s_scribble(.22), t, .5 * g, .25)
        elif k == 'shutter': add(st, shutter(), t, .55 * g, .15)
        elif k == 'keys': add(st, keys(), t, .3 * g, -.2)
        elif k == 'step': add(st, step(), t, .45 * g, .15 * (-1) ** int(t * 5))
        elif k == 'creak': add(st, creak(), t, .3 * g, -.15)
        elif k == 'water': add(st, water(), t, .28 * g, -.1)
        elif k == 'click': add(st, click(), t, .6 * g, .2)
        elif k == 'tab': add(st, thump(.6), t, .5 * g, .2)
        elif k == 'bookmark': add(st, A.s_bookmark(), t, .7 * g, .2)
    room = lp(rng.standard_normal(N), 400) * .02
    st[:N, 0] += room; st[:N, 1] += np.roll(room, 777)
    return st[:N]


def loudnorm_2pass(src, dst, I=-14.0, TP=-2.0, LRA=11.0):
    flt = f'loudnorm=I={I}:TP={TP}:LRA={LRA}'
    r = subprocess.run([FFMPEG, '-nostdin', '-hide_banner', '-i', src, '-af', flt + ':print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    m = json.loads(re.findall(r'\{[^{}]*\}', r.stderr)[-1])
    flt2 = (f"{flt}:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
            f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run([FFMPEG, '-nostdin', '-v', 'error', '-y', '-i', src, '-af', flt2, '-ar', str(SR), '-c:a', 'pcm_s24le', dst], check=True)


if __name__ == '__main__':
    pre = os.path.join(PROJ, 'audio_michael', 'premix.wav')
    out = os.path.join(PROJ, 'audio_michael', 'final_mix.wav')
    A.master(os.path.join(PROJ, 'audio_michael', 'narration.wav'), music(), sfx(), pre, DUR,
             music_lu=-12, sfx_lu=-14, duck_db=9.0)
    loudnorm_2pass(pre, out)
    print('final:', A.ffmpeg_measure(out))
