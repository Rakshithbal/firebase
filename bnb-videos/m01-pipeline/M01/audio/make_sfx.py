#!/usr/bin/env python3
"""M01 sound kit: python make_sfx.py  ->  M01/audio/sfx/*.wav (48 kHz, 24-bit) + sfx/kit.json

Everything is synthesised here with numpy/scipy (seeded, so re-runs give the same files), except two CC0 field
recordings already on the PC (assets/audio/ambience, licence in assets/audio/_tools/sources.json):
  india_chennai_museum_grounds.ogg (Ben Dalton, CC0 1.0)  -> amb_cc0_birds_day.wav
  india_hyderabad_birds_roosting.ogg (Ben Dalton, CC0 1.0) -> amb_cc0_birds_dusk.wav
The Public-Domain-Mark recordings in that folder are NOT used (the brief allows CC0 only).

Palette: key of D major (matches the pad bed already inside audio_full.m4a: Dmaj9 / Bm / Gmaj / A, 84 bpm,
one chord per 2 bars). UI sounds are soft, short and low-passed; every one-shot is peak-normalised to -1 dBFS
and the mixer sets its level (see LEVELS in make_final_mix.py).
"""
import json, os, sys
import numpy as np
from mixlib import (SR, SFX_DIR, t_, db, hz, lp, hp, bp, lp0, norm, fade, stereo, reverb, reverb_circular,
                    loop_xfade, lufs, decode, write_wav, env_lin)

R = np.random.default_rng(2026)
ASSETS = r'F:\Users\Dell-PC\Downloads\Desktop\bnb\assets\audio\ambience'
KIT = {}

BPM = 84.0; BAR = 60.0 / BPM * 4; CHORD = 2 * BAR; CYCLE = 4 * CHORD          # 22.857 s
PROG = [[50, 57, 61, 64, 66], [47, 54, 57, 62, 66], [43, 55, 59, 62, 66], [45, 57, 61, 64, 66]]   # same as m01/make_audio.py


def save(name, x, kind, desc, peak=0.891, loop=False, target_lufs=None):
    x = np.asarray(x, np.float64)
    if target_lufs is not None: x = x * db(target_lufs - lufs(stereo(x)))
    else: x = norm(x, peak)
    write_wav(os.path.join(SFX_DIR, name), x)
    KIT[name] = {'kind': kind, 'desc': desc, 'seconds': round(len(x) / SR, 3), 'channels': 1 if x.ndim == 1 else 2,
                 'loop': loop, 'peak_dbfs': round(float(20 * np.log10(np.abs(x).max() + 1e-12)), 2),
                 'lufs': round(lufs(stereo(x)), 2) if len(x) > SR * 0.5 else None}
    print('%-28s %6.2fs  %s' % (name, len(x) / SR, desc))


def noise(n): return R.standard_normal(int(n))


def pink(n):
    w = np.fft.rfft(R.standard_normal(int(n))); f = np.arange(len(w)); f[0] = 1
    return np.fft.irfft(w / np.sqrt(f), int(n))


def brown(n):
    x = np.cumsum(R.standard_normal(int(n))); x = hp(x, 15, 2); return x / (np.std(x) + 1e-12)


def sweep_bp(x, f_of_t, q=1.2, blk=256):
    """band-pass with a moving centre frequency (block-wise, overlap-free; fine for noise)"""
    out = np.zeros_like(x)
    for i in range(0, len(x), blk):
        j = min(len(x), i + blk); fc = float(f_of_t(i / SR)); lo, hi = fc / (1 + 1 / q), min(fc * (1 + 1 / q), SR / 2 - 200)
        out[i:j] = bp(x[max(0, i - 2048):j], max(20, lo), hi)[-(j - i):]
    return out


def smooth_rand(n, rate_hz, seed_noise=None):
    """slow random control signal in 0..1"""
    k = max(4, int(n / SR * rate_hz) + 4); pts = R.random(k)
    y = np.interp(np.linspace(0, k - 3, int(n)), np.arange(k), pts)
    return lp0(y, max(rate_hz, 0.05), 1)


# ================================================================ UI one-shots (mono)
def ui_tick(f=2600, d=0.05, body=900):
    tt = t_(d)
    x = np.sin(2 * np.pi * f * tt) * np.exp(-tt / .006) * .6 + np.sin(2 * np.pi * f * 1.48 * tt) * np.exp(-tt / .003) * .25
    x += np.sin(2 * np.pi * body * tt) * np.exp(-tt / .012) * .5                  # small wooden body
    x += bp(noise(len(tt)), 2000, 7000) * np.exp(-tt / .0015) * .3                # click
    return fade(lp(x, 7000), .0003, .01)


def ui_pop(f0=420, f1=980, d=0.16):
    tt = t_(d); f = f0 + (f1 - f0) * (1 - np.exp(-tt / .018))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .04)
    x += .25 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .02)
    x[:int(.0015 * SR)] *= np.linspace(0, 1, int(.0015 * SR))
    return fade(lp(x, 5000), 0, .02)


def ui_highlight():
    """soft rising shimmer for rings / highlights: airy swish + two quiet partials in D"""
    d = .55; tt = t_(d)
    sw = sweep_bp(noise(len(tt)), lambda s: 1800 * (5200 / 1800) ** min(1, s / .4), q=2.5)
    sw *= np.sin(np.pi * np.minimum(1, tt / d)) ** 2
    tone = sum(a * np.sin(2 * np.pi * hz(m) * tt + R.random()) * np.exp(-tt / .25) for m, a in [(86, .5), (93, .3)])
    tone *= np.minimum(1, tt / .03)
    x = norm(sw) * .55 + norm(tone) * .45
    return reverb(fade(x, .005, .08), rt=1.0, mix=.25, seed=11)


def ui_stamp():
    """rubber stamp: felt thud + paper slap + tiny table resonance"""
    d = .45; tt = t_(d); f = 58 + 70 * np.exp(-tt / .018)
    th = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .09)
    slap = bp(noise(len(tt)), 700, 3200) * np.exp(-tt / .012)
    knock = np.sin(2 * np.pi * 240 * tt) * np.exp(-tt / .03) * .4
    x = th * 1.0 + slap * .55 + knock
    return reverb(fade(lp(x, 6000), .0005, .05), rt=.6, mix=.12, seed=12)


def ui_land():
    """number landing: soft low 'thup' + felt tick + short D shimmer"""
    d = .6; tt = t_(d); f = 72 + 60 * np.exp(-tt / .025)
    th = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .1)
    tk = ui_tick(2200, .05, 700); tk = np.concatenate([tk, np.zeros(len(tt) - len(tk))])
    sh = sum(a * np.sin(2 * np.pi * hz(m) * tt + R.random()) * np.exp(-tt / .18) for m, a in [(74, .4), (81, .25)])
    x = th * 1.0 + tk * .35 + sh * .3
    return reverb(fade(lp(x, 6000), .0005, .06), rt=.8, mix=.15, seed=13)


def ui_snap():
    """soft wooden block settling on the table (3D pieces snapping in)"""
    d = .12; tt = t_(d)
    x = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, a, tau in [(520, 1, .02), (1170, .45, .012), (2030, .2, .006)])
    x += bp(noise(len(tt)), 1500, 5000) * np.exp(-tt / .002) * .25
    return fade(lp(x, 5000), .0003, .02)


def whoosh(d=0.9, lo=250, hi=1600, bright=4500):
    tt = t_(d)
    w = sweep_bp(noise(len(tt)), lambda s: lo + (hi - lo) * np.sin(np.pi * min(1, s / d)), q=1.0)
    env = np.sin(np.pi * tt / d) ** 2 * (tt / d) ** .35
    return fade(lp(w * env, bright), .01, .06)


def mistake_buzz():
    """subtle 'not quite': two soft low notes, F#3 -> D3 a minor-ish drop, gentle 28 Hz roughness, low-passed"""
    out = np.zeros(int(.55 * SR))
    for k, (m, at, d) in enumerate([(54, 0.0, .17), (50, .15, .3)]):
        tt = t_(d); f = hz(m)
        v = sum((1 / h) * np.sin(2 * np.pi * f * h * tt) for h in (1, 2, 3, 5))
        v *= (1 + .25 * np.sin(2 * np.pi * 28 * tt)) * np.minimum(1, tt / .008) * np.exp(-tt / (d * .55))
        s = int(at * SR); out[s:s + len(v)] += fade(v, 0, .03) * (1 if k else .85)
    return reverb(lp(out, 1100, 3), rt=.5, mix=.1, seed=14)


def fix_chime():
    """teal fix: soft two-note bell up a fourth (A5 -> D6)"""
    out = np.zeros(int(1.4 * SR))
    for m, at, g in [(81, 0.0, .8), (86, .09, 1.0)]:
        tt = t_(1.3); f = hz(m)
        v = sum(a * np.sin(2 * np.pi * f * r * tt + R.random()) * np.exp(-tt / tau)
                for r, a, tau in [(1, 1, .5), (2.0, .2, .25), (3.0, .07, .12), (4.16, .04, .06)])
        v *= np.minimum(1, tt / .004); s = int(at * SR); out[s:s + len(v)] += v[:len(out) - s] * g
    return reverb(fade(lp(out, 7000), 0, .1), rt=1.4, mix=.22, seed=15)


# ================================================================ cinematic one-shots
def riser(d=4.0):
    """noise swell sweeping up + rising D tone cluster + reverse-swell, ends at full level (cut at d)"""
    tt = t_(d); u = tt / d
    nz = sweep_bp(noise(len(tt)), lambda s: 300 * (4500 / 300) ** (s / d) ** 1.6, q=1.4) * u ** 2.2
    tone = np.zeros(len(tt))
    for m, a in [(50, .5), (57, .4), (62, .35), (69, .25), (74, .15)]:
        f = hz(m) * (2 ** ((-2 + 2 * u ** 1.5) / 12))                              # glides up a whole tone into pitch
        tone += a * np.sin(2 * np.pi * np.cumsum(f) / SR + R.random() * 6)
    tone = lp(tone * u ** 2.5, 2500)
    x = stereo(norm(nz) * .55, -.2) + stereo(norm(tone) * .45, .2)
    x = reverb(x, rt=2.0, mix=.3, seed=21, tail=False)
    x *= (u ** 1.2)[:, None]; x[-int(.01 * SR):] *= np.linspace(1, .6, int(.01 * SR))[:, None]
    return x


def impact_soft():
    """soft cinematic impact: sub boom + felt hit + low D chord bloom, long reverb tail"""
    d = 4.0; tt = t_(d); f = 42 + 38 * np.exp(-tt / .06)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .7)
    hit = lp(noise(len(tt)), 1800) * np.exp(-tt / .02) * .5
    bloom = sum(a * np.sin(2 * np.pi * hz(m) * tt + R.random()) for m, a in [(38, .6), (50, .5), (57, .35), (62, .25), (66, .15)])
    bloom = lp(bloom, 1200) * np.minimum(1, tt / .05) * np.exp(-tt / 1.3) * .5
    x = stereo(boom * 1.0 + hit + bloom)
    return reverb(fade(x, .001, .5), rt=3.0, mix=.3, seed=22)


def dissolve_tone():
    """the dissolve back to the table: soft Dadd9 bell-pad, slow attack, 3 s bloom"""
    d = 4.5; tt = t_(d); out = np.zeros((len(tt), 2))
    for i, (m, a) in enumerate([(62, .5), (69, .45), (74, .35), (76, .25), (81, .18)]):
        f = hz(m); v = sum(b * np.sin(2 * np.pi * f * r * tt + R.random()) for r, b in [(1, 1), (2, .15), (3, .05)])
        v *= np.minimum(1, tt / (.12 + .04 * i)) ** 2 * np.exp(-tt / 1.4)
        out += stereo(v * a, (-.5, .5, -.25, .25, 0)[i])
    out = lp(out, 3500)
    return reverb(fade(out, .002, .6), rt=3.0, mix=.35, seed=23)


def whoosh_in():
    d = 1.8; tt = t_(d)
    w = sweep_bp(noise(len(tt)), lambda s: 180 * (2200 / 180) ** min(1, (s / d) ** .8), q=1.0)
    env = (tt / d) ** 2.2 * np.exp(-np.maximum(0, tt - d * .82) / .08)
    l = lp(w * env, 6000); r = np.roll(l, int(.006 * SR))
    return reverb(fade(np.stack([l, r], 1), .02, .12), rt=1.6, mix=.25, seed=24)


# ================================================================ ambience loops (stereo, seamless)
def amb(name_fn, L_sec=60.0, xf_sec=4.0):
    L, xf = int(L_sec * SR), int(xf_sec * SR); x = name_fn(L + xf)
    return loop_xfade(x, L, xf)


def room_tone(n):
    x = np.stack([pink(n), pink(n)], 1); x = hp(lp(x, 380, 2), 35, 2)
    return x + 0.15 * hp(np.stack([noise(n), noise(n)], 1), 3000) * .02


def wind(n):
    g = smooth_rand(n, .12) ** 1.6; g2 = smooth_rand(n, .3)
    chans = []
    for c in range(2):
        b = brown(n) * .6 + pink(n) * .4
        body = bp(b, 120, 900) * (.35 + .65 * g)
        gust = sweep_bp(pink(n), lambda s: 500 + 700 * float(g2[min(len(g2) - 1, int(s * SR))]), q=3.0) * g ** 2 * .35
        chans.append(body + gust)
    x = np.stack(chans, 1)
    return lp(x, 2500)


def traffic_far(n):
    x = np.stack([brown(n), brown(n)], 1); x = lp(x, 260, 2) * .8
    sw = smooth_rand(n, .15)[:, None] * .6 + .4
    x = x * sw
    # passing vehicles: soft lowpassed swells
    T = n / SR
    for _ in range(int(T / 7)):
        at = R.uniform(0, T - 6); d = R.uniform(4, 8); tt = t_(d)
        car = sweep_bp(brown(len(tt)), lambda s: 180 + 260 * np.sin(np.pi * s / d), q=1.2) * np.sin(np.pi * tt / d) ** 2
        p = R.uniform(-.7, .7); s = int(at * SR); x[s:s + len(tt)] += stereo(car * R.uniform(.25, .5), p)[: n - s]
    # a few distant two-tone horns (very far)
    for _ in range(max(1, int(T / 25))):
        at = R.uniform(2, T - 3); d = R.uniform(.25, .5); tt = t_(d); f = R.choice([410, 450, 495])
        h = sum(np.sign(np.sin(2 * np.pi * f * k * tt)) / k for k in (1, 1.26))
        h = lp(h, 1300, 3) * np.minimum(1, tt / .02) * np.minimum(1, (d - tt) / .05)
        h = reverb(h, rt=1.8, mix=.7, seed=int(at * 10)) * .05
        s = int(at * SR); e = min(n, s + len(h)); x[s:e] += h[:e - s]
    return x


def chirp(f0, f1, d, harm=.15):
    tt = t_(d); f = f0 + (f1 - f0) * (tt / d) ** .7
    v = np.sin(2 * np.pi * np.cumsum(f) / SR); v += harm * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return v * np.sin(np.pi * tt / d) ** 1.5


def birds_synth(n):
    x = np.zeros((n, 2)); T = n / SR; t = 0.5
    while t < T - 2:
        kind = R.choice(['sparrow', 'sparrow', 'whistle', 'koel'], p=[.45, .25, .2, .1]); p = R.uniform(-.8, .8)
        ph = np.zeros(1)
        if kind == 'sparrow':
            parts = [chirp(R.uniform(3800, 5200), R.uniform(2800, 4200), R.uniform(.04, .09)) for _ in range(R.integers(2, 6))]
            ph = np.concatenate([np.concatenate([c, np.zeros(int(R.uniform(.04, .1) * SR))]) for c in parts]) * .5
        elif kind == 'whistle':
            a, b = R.uniform(1800, 2600), R.uniform(2600, 3400)
            ph = np.concatenate([chirp(a, b, .18, .05), np.zeros(int(.08 * SR)), chirp(b, a * .9, .22, .05)]) * .45
        else:   # koel-like rising call, far away
            f = R.uniform(650, 760); parts = []
            for k in range(R.integers(2, 4)):
                parts += [chirp(f * (1 + .12 * k), f * (1.35 + .12 * k), .32, .1), np.zeros(int(.35 * SR))]
            ph = np.concatenate(parts) * .35
        ph = lp(hp(ph, 600), 7000) * R.uniform(.3, 1.0)
        s = int(t * SR); e = min(n, s + len(ph)); x[s:e] += stereo(ph, p)[:e - s]
        t += R.exponential(1.4) + .3
    return reverb(x, rt=1.8, mix=.35, seed=31, tail=False)


def tools_far(n):
    """faint, distant site work: hammer groups, steel clinks, a mixer drum rumble"""
    x = np.zeros((n, 2)); T = n / SR; t = 1.0
    while t < T - 3:
        p = R.uniform(-.7, .7); hits = R.integers(3, 8); gap = R.uniform(.45, .8); lvl = R.uniform(.4, 1.0)
        for k in range(hits):
            d = .25; tt = t_(d)
            ring = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt / tau) for f, a, tau in
                       [(R.uniform(1900, 2300), 1, .05), (R.uniform(3300, 3700), .5, .03), (5200, .2, .015)])
            thud = np.sin(2 * np.pi * 160 * tt) * np.exp(-tt / .03) * .8
            h = (ring * .6 + thud + bp(noise(len(tt)), 800, 4000) * np.exp(-tt / .004) * .5) * lvl * R.uniform(.7, 1)
            s = int((t + k * gap * R.uniform(.9, 1.1)) * SR); e = min(n, s + len(h)); x[s:e] += stereo(h, p)[:e - s]
        t += hits * gap + R.exponential(5) + 2
    x = lp(x, 3200, 2)
    m = brown(n); m = bp(m, 50, 300) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.4 * np.arange(n) / SR)) * smooth_rand(n, .05)[:] * .5
    x += stereo(m, .3)
    return reverb(x, rt=2.4, mix=.55, seed=41, tail=False)


def rain_light(n):
    hiss = np.stack([pink(n), pink(n)], 1); hiss = bp(hiss, 900, 9000) * .25
    drops = np.zeros((n, 2)); k = int(n / SR * 70); pos = R.integers(0, n - 2000, k)
    tt = t_(.02)
    for s in pos:
        f = R.uniform(1500, 5000); d = np.sin(2 * np.pi * f * tt) * np.exp(-tt / .004) * R.uniform(.1, .6)
        drops[s:s + len(d)] += stereo(d, R.uniform(-1, 1))
    x = hiss + lp(drops, 7000) * .6
    return reverb(x, rt=1.2, mix=.3, seed=51, tail=False)


def cc0_excerpt(path, start, dur, xf=4.0):
    x = decode(path).astype(np.float64)
    s = int(start * SR); seg = x[s:s + int((dur + xf) * SR)]
    seg = hp(seg, 140, 2)
    # tame transients (sweeping, handling) with a slow soft-knee compressor
    e = np.sqrt(lp0(np.mean(seg ** 2, 1), 4, 1).clip(1e-12)); thr = np.percentile(e, 80)
    g = np.minimum(1.0, (thr / e) ** .6); seg = seg * g[:, None]
    return loop_xfade(seg, int(dur * SR), int(xf * SR))


# ================================================================ music bed pads (loopable, chord-grid locked)
def pad_note(m, dur, att, rel, bright, detune=6, harm=6, tilt=1.6, trem=0.0):
    n = int((dur + rel) * SR); t = np.arange(n) / SR; f0 = hz(m); out = np.zeros((n, 2))
    for ci, cents in enumerate((-detune, 0, detune)):
        f = f0 * 2 ** (cents / 1200); lfo = 1 + .0012 * np.sin(2 * np.pi * (.13 + .04 * ci) * t + ci)
        ph = 2 * np.pi * f * np.cumsum(lfo) / SR
        v = sum((1 / h ** tilt) * np.sin(h * ph + R.random() * 6.28) for h in range(1, harm + 1))
        out += stereo(v, (-.6, 0, .6)[ci])
    env = np.minimum(1, t / att) ** 2; d0 = int(dur * SR); env[d0:] *= np.cos(np.linspace(0, np.pi / 2, n - d0)) ** 2
    if trem: env *= 1 - trem * (0.5 + 0.5 * np.sin(2 * np.pi * .2 * t))
    return lp(out * env[:, None], bright, 2)


def bell(m, d=4.0, a=1.0):
    tt = t_(d); f = hz(m)
    v = sum(b * np.sin(2 * np.pi * f * r * tt + R.random()) * np.exp(-tt / tau)
            for r, b, tau in [(1, 1, 1.6), (2, .3, .7), (3, .1, .35), (4.2, .05, .2)])
    return v * np.minimum(1, tt / .01) * a


def pad_loop(act, cycles=2):
    """cycles x 4 chords, rendered circularly (tails wrap) so the loop is seamless and stays on the chord grid"""
    Lx = cycles * CYCLE; L = int(round(Lx * SR)); buf = np.zeros((L, 2))
    def put(x, at):
        s = int(round(at * SR)) % L; x = stereo(x)
        while len(x):
            e = min(L, s + len(x)); buf[s:e] += x[:e - s]; x = x[e - s:]; s = 0
    for i in range(4 * cycles):
        ch = PROG[i % 4]; t0 = i * CHORD
        if act == 1:      # warm: low strings, slow swell, sub root
            for k, m in enumerate(ch[:4]):
                put(pad_note(m + (12 if k else 0), CHORD + .3, att=1.8, rel=2.0, bright=900, tilt=1.8) * (.5 if k == 0 else .3), t0)
            tt = t_(CHORD + 1); sub = np.sin(2 * np.pi * hz(ch[0] - 12) * tt) * np.minimum(1, tt / 1.0) * np.minimum(1, (CHORD + 1 - tt) / 1.0)
            put(sub * .35, t0)
        elif act == 2:    # air: open fifths + 9th up high, gentle tremolo, brighter but quieter
            for k, m in enumerate([ch[0] + 12, ch[1] + 12, ch[3] + 12, ch[4] + 12]):
                put(pad_note(m, CHORD + .3, att=2.2, rel=2.4, bright=2400, tilt=2.2, harm=5, trem=.15) * (.35 if k == 0 else .25), t0)
            tt = t_(CHORD + 1); sub = np.sin(2 * np.pi * hz(ch[0]) * tt) * np.minimum(1, tt / 1.2) * np.minimum(1, (CHORD + 1 - tt) / 1.2)
            put(sub * .2, t0)
        else:             # glow: warm pad + sparse soft bells on the chord change and the half-chord
            for k, m in enumerate(ch[:4]):
                put(pad_note(m + 12, CHORD + .3, att=1.5, rel=2.0, bright=1300, tilt=1.9) * (.4 if k == 0 else .25), t0)
            put(bell(ch[4] + 12, 4.5, .22), t0 + .05); put(bell(ch[2] + 24, 4.0, .14), t0 + CHORD / 2 + .05)
    buf = reverb_circular(buf, rt=3.2, mix=.4, seed=60 + act)
    return buf


def main():
    os.makedirs(SFX_DIR, exist_ok=True)
    # UI
    save('ui_tick_1.wav', ui_tick(2600, .05, 900), 'ui', 'soft tick (chips, labels, leaders)')
    save('ui_tick_2.wav', ui_tick(2300, .05, 780), 'ui', 'soft tick, lower variant')
    save('ui_tick_3.wav', ui_tick(2900, .045, 1000), 'ui', 'soft tick, higher variant')
    save('ui_pop_1.wav', ui_pop(420, 980), 'ui', 'soft pop (cards, chips appearing)')
    save('ui_pop_2.wav', ui_pop(380, 860), 'ui', 'soft pop, lower variant')
    save('ui_highlight.wav', ui_highlight(), 'ui', 'airy shimmer for rings / highlights')
    save('ui_stamp.wav', ui_stamp(), 'ui', 'rubber stamp landing (felt thud + paper slap)')
    save('ui_land.wav', ui_land(), 'ui', 'number lands (soft low thup + tick + D shimmer)')
    save('ui_snap_1.wav', ui_snap(), 'ui', 'wooden block settling (3D pieces snapping in)')
    save('ui_snap_2.wav', ui_snap() * 1.0, 'ui', 'wooden block, variant')
    save('whoosh_soft.wav', whoosh(.9, 250, 1600), 'move', 'gentle whoosh (camera moves)')
    save('whoosh_transition.wav', whoosh(1.3, 180, 2200, 6000), 'move', 'longer whoosh (transitions)')
    save('mistake_buzz.wav', mistake_buzz(), 'ui', 'subtle mistake cue for red (soft low two-note drop)')
    save('fix_chime.wav', fix_chime(), 'ui', 'fix chime for teal (A5 -> D6 bell)')
    # cinematic
    save('whoosh_in.wav', whoosh_in(), 'cine', 'whoosh into the opener (1.8 s, swells to the end)')
    save('riser_4s.wav', riser(4.0), 'cine', 'riser into the dissolve (ends at full level)')
    save('impact_soft.wav', impact_soft(), 'cine', 'soft impact + D bloom at the opener dissolve')
    save('dissolve_tone.wav', dissolve_tone(), 'cine', 'Dadd9 tone at the 6 s segment-shot dissolve')
    # ambience loops, all saved at -30 LUFS so presets are simple dB offsets
    save('room_tone.wav', amb(room_tone, 30, 3), 'amb', 'room tone (pink, < 400 Hz)', loop=True, target_lufs=-30)
    save('amb_wind.wav', amb(wind), 'amb', 'site wind with slow gusts', loop=True, target_lufs=-30)
    save('amb_traffic_far.wav', amb(traffic_far), 'amb', 'distant traffic rumble, passing cars, far horns', loop=True, target_lufs=-30)
    save('amb_birds_synth.wav', amb(birds_synth), 'amb', 'synthesised sparrows / whistles / far koel', loop=True, target_lufs=-30)
    save('amb_tools_far.wav', amb(tools_far), 'amb', 'faint distant hammering, steel clinks, mixer rumble', loop=True, target_lufs=-30)
    save('amb_rain_light.wav', amb(rain_light), 'amb', 'light rain hiss + drops (part 6)', loop=True, target_lufs=-30)
    save('amb_cc0_birds_day.wav', cc0_excerpt(os.path.join(ASSETS, 'india_chennai_museum_grounds.ogg'), 30, 60), 'amb',
         'CC0 Chennai museum grounds (Ben Dalton): birds, distant city', loop=True, target_lufs=-30)
    save('amb_cc0_birds_dusk.wav', cc0_excerpt(os.path.join(ASSETS, 'india_hyderabad_birds_roosting.ogg'), 2, 50), 'amb',
         'CC0 Hyderabad birds roosting at nightfall (Ben Dalton)', loop=True, target_lufs=-30)
    # music bed (acts 1-3), -30 LUFS each, 45.714 s = 2 cycles of the chord grid
    for act, desc in [(1, 'warm low strings + sub (act 1: land, papers, design)'), (2, 'open fifths, airy, soft tremolo (act 2: site, structure)'),
                      (3, 'warm pad + sparse soft bells (act 3: walls, finishes, keys)')]:
        save('pad_act%d.wav' % act, pad_loop(act), 'music', desc + ' · D major grid, 84 bpm, 2 bars/chord', loop=True, target_lufs=-30)
    KIT['_grid'] = {'bpm': BPM, 'chord_seconds': CHORD, 'cycle_seconds': CYCLE, 'pad_loop_seconds': 2 * CYCLE, 'prog_midi': PROG,
                    'note': 'pads start at t=0 of each part, same grid as the bed already in audio_full.m4a'}
    KIT['_sources'] = {'amb_cc0_birds_day.wav': 'assets/audio/ambience/india_chennai_museum_grounds.ogg, 30-94 s, CC0 1.0, Ben Dalton, archive.org/details/BinauralRecordingInGovernmentMuseumGroundsChennai',
                       'amb_cc0_birds_dusk.wav': 'assets/audio/ambience/india_hyderabad_birds_roosting.ogg, 2-56 s, CC0 1.0, Ben Dalton, archive.org/details/HyderabadPublicGarden',
                       'everything else': 'synthesised in make_sfx.py (seed 2026)'}
    json.dump(KIT, open(os.path.join(SFX_DIR, 'kit.json'), 'w'), indent=1)
    print('wrote', len([k for k in KIT if not k.startswith('_')]), 'files to', SFX_DIR)


if __name__ == '__main__':
    main()
