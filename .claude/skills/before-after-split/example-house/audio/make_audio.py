"""Sound for the before/after split: everything is made by code, no samples. Reads ../timing.json, writes sound.wav.
The two places are mixed by the line itself: the more of a side is on screen, the more of that place is heard."""
import json, sys, zlib
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parent)); import os; os.chdir(H.parent)
from split import line, T
SR = 48000; N = int(T['dur'] * SR); tt = np.arange(N) / SR; TAU = 2 * np.pi; rg = lambda n: np.random.default_rng(zlib.crc32(('l1:' + n).encode()))
def filt(x, lo=None, hi=None, o=2):
    if lo: x = sosfilt(butter(o, lo, 'high', fs=SR, output='sos'), x)
    if hi: x = sosfilt(butter(o, hi, 'low', fs=SR, output='sos'), x)
    return x
def nz(r, n, lo, hi): y = filt(r.standard_normal(n + 4800), lo, hi)[4800:]; return y / (np.std(y) + 1e-9)
def slow(r, hz): k = int(T['dur'] * hz) + 4; g = np.linspace(0, k - 1, N); i = g.astype(int).clip(0, k - 2); f = g - i; f = f*f*(3-2*f); v = r.uniform(0, 1, k); return v[i] * (1 - f) + v[i + 1] * f
def put(b, y, t, g=1., pan=0.):
    i = int(t * SR); y = np.asarray(y); n = min(len(y), N - i)
    if n > 0: a = (pan + 1) * np.pi / 4; b[0, i:i+n] += y[:n] * g * np.cos(a) * 1.414; b[1, i:i+n] += y[:n] * g * np.sin(a) * 1.414
def room(b, d, wet, lo=250, hi=5200, seed='r'):
    r = rg(seed); n = int(d * 2.2 * SR); t = np.arange(n) / SR; o = b.copy()
    for c in (0, 1): ir = filt(r.standard_normal(n), lo, hi) * np.exp(-t * 3 / d) * np.minimum(1, t / .012); ir /= np.sqrt((ir**2).sum()); o[c] += wet * fftconvolve(b[c], ir)[:N]
    return o
Z = lambda: np.zeros((2, N))
x = np.array([line(i / 200) for i in range(int(T['dur'] * 200) + 2)]); x = np.interp(tt, np.arange(len(x)) / 200, x); xb = np.clip(x, 0, 1); v = np.gradient(x) * SR
# ---- before: midday building site
B = Z(); r = rg('site')
for c in (0, 1): B[c] += .030 * nz(rg(f'air{c}'), N, 180, 1500) * (.5 + .7 * slow(rg(f'g{c}'), .7)) + .010 * nz(rg(f'hi{c}'), N, 1800, 6000) * slow(rg(f'h{c}'), 1.2)
drum = 1 + .5 * np.sin(TAU * .55 * tt); B += .040 * filt(nz(r, N, 60, 420) * drum + .8 * np.sin(TAU * 74 * tt + 2 * np.sin(TAU * .5 * tt)), 60, 900)   # mixer, far off
def ring(r, f, d, tau): t = np.arange(int(d * SR)) / SR; return sum(a * np.sin(TAU * f * q * t + r.uniform(0, 6)) * np.exp(-t / (tau / q ** .7)) for q, a in ((1, 1), (2.76, .6), (5.4, .35), (8.9, .15))) + .5 * filt(r.standard_normal(len(t)), 1500, 7000) * np.exp(-t / .004)
hm = Z()
for k, t0 in enumerate([.10, .52, .95, 1.75, 2.17, 2.60, 3.02, 6.75, 7.17, 7.60, 8.02]): put(hm, ring(r, 1180 * r.uniform(.985, 1.015), .5, .075), t0 + r.uniform(-.015, .015), .085 * r.uniform(.7, 1), -.45)
for t0 in (1.32, 3.6, 4.1, 7.35): put(hm, filt(ring(r, 330, .3, .03), 150, 2600), t0, .09, .3)   # block set down, wood tap
B += room(hm, .5, .55, seed='yard')
# ---- after: evening
A = Z()
for c in (0, 1): A[c] += .016 * nz(rg(f'eve{c}'), N, 120, 900) * (.6 + .5 * slow(rg(f'e{c}'), .5))
for f, rate, g, pan, ph in ((4150, 2.35, .012, -.6, .1), (4620, 1.75, .009, .65, .5), (3850, 2.9, .005, .15, .3)):
    u = (tt * rate + ph) % 1; pulse = np.where(u < .42, np.sin(np.pi * u / .42) ** 2 * (.5 - .5 * np.cos(TAU * 3 * u / .42)), 0); put(A, np.sin(TAU * f * tt) * pulse, 0, g, pan)
# ---- music: felt notes over a warm pad in D. The pad opens as the finished side grows
M = Z(); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(m, a, b, g):
    n = int((b - a) * SR); t = np.arange(n) / SR; e = np.minimum(1, t / .9) * np.minimum(1, (b - a - t) / .9); r = rg(f'p{m}{a}')
    for c in (0, 1):
        y = sum(np.sin(TAU * hz(m) * q * (1 + d) * t + r.uniform(0, 6)) * w for q, w in ((1, 1), (2, .34), (3, .16), (4, .07)) for d in (-.0016, .0013)); put(M, y * e ** 1.3, a, g, (-.7, .7)[c])
def felt(m, t0, g, pan=0):
    d = 3.2; t = np.arange(int(d * SR)) / SR; f = hz(m); r = rg(f'f{m}{t0}'); y = sum(w * np.sin(TAU * f * q * np.sqrt(1 + 4e-4 * q * q) * t) * np.exp(-t * (1.0 + .75 * q)) for q, w in ((1, 1), (2, .42), (3, .20), (4, .10), (5, .05))); y *= np.minimum(1, t / .006); y += .10 * filt(r.standard_normal(len(t)), 200, 1400) * np.exp(-t / .02); y[-4800:] *= np.linspace(1, 0, 4800); put(M, y, t0, g, pan)
for a, b, ch in ((-0.0, 3.6, (38, 50, 57, 64)), (2.9, 6.6, (43, 50, 59, 66)), (5.9, 9.4, (45, 52, 57, 62)), (8.7, 11.5, (38, 50, 57, 62, 66, 69))):
    for m in ch: pad(m, a, b, .021 if m > 45 else .034)
for t0, m, g in ((0, 74, .10), (.8, 69, .07), (1.6, 76, .08), (2.4, 78, .07), (3.3, 71, .10), (4.1, 74, .08), (4.9, 78, .09), (5.7, 81, .09), (6.5, 76, .09), (7.3, 73, .07), (8.05, 69, .08)): felt(m, t0, g, .25 * np.sin(t0 * 2))
for k, m in enumerate((50, 62, 66, 69, 74, 78)): felt(m, 9.18 + k * .035, (.17, .12, .10, .10, .12, .09)[k], -.3 + k * .12)
for t0, m in ((9.45, 81), (9.9, 86), (10.5, 78)): felt(m, t0, .065, .3)
Mr = room(M, 1.7, .55, 300, 4800, 'hall'); w = np.clip(1.15 - xb, .35, 1); Mr = np.stack([filt(c, None, 1100) * (1 - w) + c * w for c in Mr])
# ---- the line: a soft glide that follows its speed and place, a small tick when it stops
S = Z(); sp = np.abs(v); body = nz(rg('glide'), N, 350, 1900); airy = nz(rg('glide2'), N, 1800, 7000); k = np.clip(sp / .5, 0, 1.6); y = .040 * body * k ** 1.2 + .022 * airy * np.clip(sp / .9, 0, 1.4) ** 1.8; an = np.clip(xb * 2 - 1, -.8, .8); a = (an + 1) * np.pi / 4; S[0] += y * np.cos(a) * 1.414; S[1] += y * np.sin(a) * 1.414
def tick(r, f=1500): t = np.arange(int(.08 * SR)) / SR; return np.sin(TAU * f * t) * np.exp(-t / .006) + .6 * np.sin(TAU * f * .41 * t) * np.exp(-t / .014)
for t0, p in ((2.5, .45), (5.7, -.45), (7.7, 0)): put(S, tick(r), t0, .055, p)
# full reveal: air lifts into one soft low hit; then the lamps come on, three small switches
g0, g1 = 8.1, 9.2; u = np.clip((tt - g0) / (g1 - g0), 0, 1); S += .055 * nz(rg('rise'), N, 500, 5200) * u ** 3 * (tt < g1) * np.minimum(1, np.maximum(0, (g1 + .0 - tt)) / .03)
t = np.arange(int(1.6 * SR)) / SR; put(S, np.tanh(1.8 * np.sin(TAU * np.cumsum(52 + 46 * np.exp(-t / .035)) / SR) * np.exp(-t / .38)) * np.minimum(1, t / .003), 9.18, .30); put(S, filt(rg('hit').standard_normal(len(t)), 150, 2200) * np.exp(-t / .16), 9.18, .035)
for t0, p in zip(T['lamps'], (-.35, .3, .05)): put(S, tick(r, 2100), t0 + .02, .085, p); put(S, filt(rg(f'c{t0}').standard_normal(900), 900, 5000) * np.exp(-np.arange(900) / 130), t0 + .02, .05, p)
S = room(S, .6, .22, seed='s')
mb, ma = np.sqrt(xb), np.sqrt(1 - xb); y = B * mb * 1.25 + A * ma * 1.6 + Mr * 1.0 + S
y *= np.minimum(1, tt / .02) * np.clip((T['dur'] - tt) / .55, 0, 1) ** 1.2; y = np.stack([filt(c, 28) for c in y])
def lufs(y):   # BS.1770, gated
    k = np.stack([sosfilt([[1.53512485958697, -2.69169618940638, 1.19839281085285, 1, -1.69065929318241, .73248077421585], [1, -2, 1, 1, -1.99004745483398, .99007225036621]], c) for c in y]); h = int(.1 * SR); p = np.array([(k[:, i:i + 4 * h] ** 2).mean(1).sum() for i in range(0, y.shape[1] - 4 * h, h)]); L = -.691 + 10 * np.log10(p + 1e-12); q = p[L > -70]; g = -.691 + 10 * np.log10(q.mean()) - 10; return -.691 + 10 * np.log10(p[(L > -70) & (L > g)].mean())
def limit(y, c):
    pk = np.abs(np.stack([resample_poly(q, 4, 1) for q in y])).max(0).reshape(-1, 4).max(1)[:N]; g = np.minimum(1, c / (pk + 1e-9)); from scipy.ndimage import minimum_filter1d, uniform_filter1d; return y * uniform_filter1d(minimum_filter1d(g, 481), 480)
for _ in range(4): y = limit(y * 10 ** ((-14.5 - lufs(y)) / 20), 10 ** (-3 / 20))
print('LUFS %.2f' % lufs(y)); wavfile.write(H / 'sound.wav', SR, (np.clip(y, -1, 1).T * 32767).astype(np.int16))
for n, q in (('site', B * mb), ('evening', A * ma), ('music', Mr), ('line', S)): print(n, ' '.join('%5.0f' % (20 * np.log10(np.sqrt((q[:, int(s * SR):int((s + 1) * SR)] ** 2).mean()) + 1e-6)) for s in range(11)))
