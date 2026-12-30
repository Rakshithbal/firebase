"""Sound that follows the line. No samples and no melody from anywhere: soft pad, felt notes, a glide that follows the line's speed and side,
a small tick at every stop, and one low hit when the "after" fills the picture. Own recordings for each side can be laid under it (any audio or video file)."""
import subprocess, zlib
import numpy as np
from scipy.io import wavfile
from scipy.ndimage import minimum_filter1d, uniform_filter1d
from scipy.signal import butter, sosfilt, fftconvolve, resample_poly
SR = 48000; TAU = 2 * np.pi; rg = lambda n: np.random.default_rng(zlib.crc32(('split:' + n).encode()))
def filt(x, lo=None, hi=None):
    if lo: x = sosfilt(butter(2, lo, 'high', fs=SR, output='sos'), x)
    if hi: x = sosfilt(butter(2, hi, 'low', fs=SR, output='sos'), x)
    return x
def lufs(y):
    k = np.stack([sosfilt([[1.53512485958697, -2.69169618940638, 1.19839281085285, 1, -1.69065929318241, .73248077421585], [1, -2, 1, 1, -1.99004745483398, .99007225036621]], c) for c in y]); h = int(.1 * SR); p = np.array([(k[:, i:i + 4 * h] ** 2).mean(1).sum() for i in range(0, y.shape[1] - 4 * h, h)]); L = -.691 + 10 * np.log10(p + 1e-12); g = -.691 + 10 * np.log10(p[L > -70].mean()) - 10; return -.691 + 10 * np.log10(p[(L > -70) & (L > g)].mean())
def limit(y, c): pk = np.abs(np.stack([resample_poly(q, 4, 1) for q in y])).max(0).reshape(-1, 4).max(1)[:y.shape[1]]; return y * uniform_filter1d(minimum_filter1d(np.minimum(1, c / (pk + 1e-9)), 481), 480)
def make(path, line, dur, before=None, after=None, target=-14.5):
    N = int(dur * SR); tt = np.arange(N) / SR; Z = lambda: np.zeros((2, N))
    def nz(n, lo, hi): y = filt(rg(n).standard_normal(N + 4800), lo, hi)[4800:]; return y / np.std(y)
    def put(b, y, t, g, pan=0.):
        i = max(0, int(t * SR)); n = min(len(y), N - i)
        if n > 0: a = (pan + 1) * np.pi / 4; b[0, i:i+n] += y[:n] * g * np.cos(a) * 1.414; b[1, i:i+n] += y[:n] * g * np.sin(a) * 1.414
    def room(b, d, wet, hi, s):
        n = int(d * 2.2 * SR); t = np.arange(n) / SR; o = b.copy(); r = rg(s)
        for c in (0, 1): ir = filt(r.standard_normal(n), 250, hi) * np.exp(-t * 3 / d) * np.minimum(1, t / .012); ir /= np.sqrt((ir**2).sum()); o[c] += wet * fftconvolve(b[c], ir)[:N]
        return o
    g = np.array([line.at(i / 200) for i in range(int(dur * 200) + 2)]); x = np.interp(tt, np.arange(len(g)) / 200, g); xb = np.clip(x, 0, 1); v = np.abs(np.gradient(x) * SR); hit = line.end - .06
    def bed(f, seed, lo, hi, lvl):
        if f:
            raw = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-stream_loop', '-1', '-i', f, '-t', str(dur), '-vn', '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32).reshape(-1, 2).T[:, :N]
            if raw.shape[1] < N // 2: raise SystemExit('no usable sound in ' + f)
            y = np.zeros((2, N)); y[:, :raw.shape[1]] = raw; return y * 10 ** ((-25 - lufs(y)) / 20)
        return lvl * np.stack([nz(seed + str(c), lo, hi) for c in (0, 1)])
    A, B = bed(before, 'b', 200, 1400, .026), bed(after, 'a', 120, 900, .012); M = Z(); hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    def pad(m, a, b, lv):
        n = int((b - a) * SR); t = np.arange(n) / SR; e = np.clip(np.minimum(t, b - a - t) / min(.9, (b - a) / 2.5), 0, 1) ** 1.3
        for c in (0, 1): r = rg(f'{m}{a:.2f}{c}'); put(M, e * sum(np.sin(TAU * hz(m) * q * (1 + d) * t + r.uniform(0, 6)) * w for q, w in ((1, 1), (2, .34), (3, .16), (4, .07)) for d in (-.0016, .0013)), a, lv, (-.7, .7)[c])
    def felt(m, t0, lv, pan=0):
        t = np.arange(int(3.2 * SR)) / SR; y = sum(w * np.sin(TAU * hz(m) * q * np.sqrt(1 + 4e-4 * q * q) * t) * np.exp(-t * (1 + .75 * q)) for q, w in ((1, 1), (2, .42), (3, .2), (4, .1))) * np.minimum(1, t / .006); y += .1 * filt(rg(f'f{m}{t0:.2f}').standard_normal(len(t)), 200, 1400) * np.exp(-t / .02); y[-4800:] *= np.linspace(1, 0, 4800); put(M, y, t0, lv, pan)
    ch = [(38, 50, 57, 64), (43, 50, 59, 66), (45, 52, 57, 62)]; nb = max(1, round(hit / 3.1)); st = hit / nb
    for i in range(nb):
        for m in ch[(i - nb) % 3]: pad(m, max(0, i * st - .35), i * st + st + .3, .034 if m < 46 else .021)
    for m in (38, 50, 57, 62, 66, 69): pad(m, hit - .4, dur, .034 if m < 46 else .021)
    notes = (74, 69, 76, 78, 71, 74, 78, 81, 76, 73, 69); n = max(2, int(hit / .82))
    for i in range(n): felt(notes[i % len(notes)], i * hit / n, .085, .25 * np.sin(i * 1.7))
    for k, m in enumerate((50, 62, 66, 69, 74, 78)): felt(m, hit + k * .035, (.17, .12, .10, .10, .12, .09)[k], -.3 + k * .12)
    M = room(M, 1.7, .55, 4800, 'hall'); w = np.clip(1.15 - xb, .35, 1); M = np.stack([filt(c, None, 1100) * (1 - w) + c * w for c in M])
    S = Z(); y = .040 * nz('g', 350, 1900) * np.clip(v / .5, 0, 1.6) ** 1.2 + .022 * nz('h', 1800, 7000) * np.clip(v / .9, 0, 1.4) ** 1.8; a = (np.clip(xb * 2 - 1, -.8, .8) + 1) * np.pi / 4; S += np.stack([y * np.cos(a), y * np.sin(a)]) * 1.414
    t = np.arange(int(.08 * SR)) / SR; tick = np.sin(TAU * 1500 * t) * np.exp(-t / .006) + .6 * np.sin(TAU * 615 * t) * np.exp(-t / .014)
    for (t0, p), (t1, q) in zip(line.k[:-2], line.k[1:-1]):
        if abs(q - p) > .06: put(S, tick, t1, .055, float(np.clip(q * 2 - 1, -.8, .8)))
    u = np.clip((tt - hit + .95) / .95, 0, 1); S += .055 * nz('rise', 500, 5200) * u ** 3 * np.clip((hit + .03 - tt) / .03, 0, 1); t = np.arange(int(1.6 * SR)) / SR
    put(S, np.tanh(1.8 * np.sin(TAU * np.cumsum(52 + 46 * np.exp(-t / .035)) / SR) * np.exp(-t / .38)) * np.minimum(1, t / .003), hit, .30); put(S, filt(rg('hit').standard_normal(len(t)), 150, 2200) * np.exp(-t / .16), hit, .035)
    y = A * np.sqrt(xb) * 1.25 + B * np.sqrt(1 - xb) * 1.6 + M + room(S, .6, .22, 5200, 's'); y *= np.minimum(1, tt / .02) * np.clip((dur - tt) / .55, 0, 1) ** 1.2; y = np.stack([filt(c, 28) for c in y])
    for _ in range(4): y = limit(y * 10 ** ((target - lufs(y)) / 20), 10 ** (-3 / 20))
    wavfile.write(path, SR, (np.clip(y, -1, 1).T * 32767).astype(np.int16)); print('sound: %.1f LUFS' % lufs(y))
