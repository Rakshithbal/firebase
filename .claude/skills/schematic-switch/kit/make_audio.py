"""Synthesised soundtrack: schematic switch film, any length. Reads timing.json beside it, writes reel.wav.
No samples, no voice, no existing melody. Seeded, so the same input gives the same file."""
import json, zlib
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.ndimage import minimum_filter1d
from scipy.signal import butter, sosfilt, lfilter, resample_poly, fftconvolve

HERE = Path(__file__).resolve().parent
T = json.loads((HERE / "timing.json").read_text())
SR = 48000; N = int(round(T["dur"] * SR)); TAU = 2 * np.pi
TARGET_LUFS, CEIL_DB = -14.5, -3.3
rng_for = lambda name: np.random.default_rng(zlib.crc32(("t7:" + name).encode()))
tm = lambda d: np.arange(int(round(d * SR))) / SR
db = lambda x: 10 ** (x / 20)
tt = np.arange(N) / SR
def pieces(e): n = e.get("n", 1); return [e["t"] + k * (e["end"] - e["t"]) / (n - 1) for k in range(n)] if n > 1 else [e["t"]]
def env(*pts): return np.interp(tt, [p[0] for p in pts], [p[1] for p in pts])

# ---------- building blocks ----------
def filt(x, lo=None, hi=None, order=2):
    if lo: x = sosfilt(butter(order, lo, "high", fs=SR, output="sos"), x)
    if hi: x = sosfilt(butter(order, hi, "low", fs=SR, output="sos"), x)
    return x
def unit(x): return x / (np.max(np.abs(x)) + 1e-12)
def noise(r, n, lo, hi, order=2): return filt(r.standard_normal(n + 2400), lo, hi, order)[2400:]
def wob(r, n, hz):
    """Slow random movement, 0..1."""
    k = max(4, int(n / SR * hz) + 4); return np.interp(np.linspace(0, k - 1, n), np.arange(k), r.uniform(0, 1, k))
def burst(r, d, lo, hi, tau, att=.0004):
    t = tm(d); return unit(noise(r, len(t), lo, hi) * np.minimum(1, t / att) * np.exp(-t / tau))
def struck(r, d, modes, contact=.0005, jit=.03):
    """Inharmonic body excited by a short physical contact. modes: (Hz, decay s, amp). Longer contact = softer beater."""
    t = tm(d); y = np.zeros(len(t))
    for f, tau, a in modes:
        f *= 1 + r.uniform(-jit, jit)
        y += a * r.uniform(.8, 1.2) * np.sin(TAU * f * t) * np.exp(-t / (tau * r.uniform(.85, 1.15)))
    c = max(3, int(contact * SR)); hit = np.hanning(c + 2)[1:-1] * (1 + .35 * r.standard_normal(c))
    return unit(fftconvolve(y, hit)[:len(t)])
def thud(d, f0, f1, tau, drop=.022, drive=0):
    """Low weight, pitch sinking as mass settles. drive adds overtones that small speakers can play."""
    t = tm(d); f = f1 + (f0 - f1) * np.exp(-t / drop)
    y = np.sin(TAU * np.cumsum(f) / SR) * np.exp(-t / tau)
    if drive: y = np.tanh(drive * (y + .22 * y * y)) / np.tanh(drive)
    return y * np.minimum(1, t / .0015)
def grit(r, d, n, lo=900, hi=6500, delay=.02, tau=.06, fall=.12):
    y = np.zeros(int(d * SR))
    for s in delay + r.exponential(tau, n):
        L = int(r.uniform(.003, .011) * SR); i = int(s * SR)
        if i + L >= len(y): continue
        k = np.arange(L) / SR; f = np.exp(r.uniform(np.log(lo), np.log(hi)))
        y[i:i+L] += (np.sin(TAU * f * k) * .5 + r.standard_normal(L) * .5) * np.exp(-k / (L / SR / 4)) * r.uniform(.15, 1) ** 2 * np.exp(-s / fall)
    return unit(filt(y, lo * .6, 9000))
def svf(x, fc, q, sr=SR):
    """Band-pass whose centre moves sample by sample. Long noise beds run at half rate to save time."""
    if sr == SR and len(x) > SR: return resample_poly(svf(x[::2], np.broadcast_to(fc, x.shape)[::2], q, SR / 2), 2, 1)[:len(x)]
    g = np.tan(np.pi * np.clip(np.broadcast_to(fc, x.shape), 40, sr * .3125) / sr); k = 1 / q; a = b = 0.0; out = []
    for v, w in zip(x.tolist(), g.tolist()):
        h = (v - (w + k) * a - b) / (1 + w * (w + k)); m = w * h + a; a = w * h + m; l = w * m + b; b = w * m + l; out.append(m)
    return np.array(out) * k
def mix(*layers):
    """(sound, gain) or (sound, gain, delay s)"""
    L = [(a, g, int((o[0] if o else 0) * SR)) for a, g, *o in layers]; y = np.zeros(max(len(a) + i for a, _, i in L))
    for a, g, i in L: y[i:i+len(a)] += a * g
    return y

def ends(y, a=.004, b=.03):
    y = y.copy(); i, j = int(a * SR), int(b * SR); y[:i] *= np.linspace(0, 1, i); y[-j:] *= np.linspace(1, 0, j) ** 1.5; return y
def bubble(r, f, d, up=30.):
    k = tm(d); return np.sin(TAU * np.cumsum(f * np.exp(k * up)) / SR) * np.exp(-k / (d / 3.5)) * np.minimum(1, k / .0010)
def scatter(r, d, n, make, when, amp=(.2, 1.)):
    """n small separate sounds; when(r) gives a 0..1 position."""
    y = np.zeros(int((d + .15) * SR))
    for _ in range(n):
        g = make(r) * r.uniform(*amp) ** 1.6; i = int(np.clip(when(r), 0, 1) * d * SR); y[i:i+len(g)] += g[:len(y) - i]
    return y

def chirp(r):
    base = r.uniform(2900, 4600); y = np.zeros(int(.7 * SR)); s = 0.; sh = r.integers(0, 3)
    for _ in range(r.integers(2, 5)):
        d = r.uniform(.04, .10); k = tm(d); u = k / d; f = base * r.uniform(.94, 1.06) * (1 + (.14 * np.sin(np.pi * u), -.20 * u, .08 * np.sin(TAU * 3 * u))[sh]); i = int(s * SR)
        y[i:i+len(k)] += np.sin(TAU * np.cumsum(f) / SR) * np.sin(np.pi * u) ** 1.5 * r.uniform(.5, 1); s += d + r.uniform(.03, .08)
    return y
def murmur(r, N):                       # a town a mile off: many overlapping soft swells, nothing that forms a word
    y = np.zeros(N)
    for _ in range(26):
        f = np.exp(r.uniform(np.log(190), np.log(780))); y += noise(r, N, f / 1.18, f * 1.18) * np.clip(wob(r, N, r.uniform(1.6, 3.6)) * 1.5 - .35, 0, 1) / np.sqrt(f)
    return filt(y / np.std(y), 150, 900)

SW = T["sw"]; IN0, IN1 = SW["in"]; OUT0, OUT1 = SW["out"]; OUTDOOR = T.get("ambience", "outdoor") == "outdoor"
dry, send, hall = (np.zeros((2, N)) for _ in range(3))
def put(tgt, y2, i):
    s = max(0, -i); i = max(0, i); y2 = y2[:, s:s + N - i]
    if y2.shape[1] > 0: tgt[:, i:i+y2.shape[1]] += y2
def stereo(y, pan): a = (np.clip(pan, -1, 1) + 1) * np.pi / 4; return np.stack([y * np.cos(a), y * np.sin(a)]) * 1.414
def play(y, t, g=1., pan=0., wet=.25): y2 = stereo(y, pan) * g; put(dry, y2, int(t * SR)); put(send, y2 * wet, int(t * SR))
def two(r, f): return np.stack([f(r) for _ in (0, 1)])
std = lambda x: x / (np.std(x) + 1e-12)
# 1 at the real site, 0 in the technical view
site = env((0,0),(.05,1),(IN0,1),(IN0+.55,.0),(OUT0+.25,.0),(OUT1,1),(T["dur"]-.35,1),(T["dur"]-.01,0)); tech = env((0,0),(IN0,0),(IN0+.7,1),(OUT0,1),(OUT1-.1,0),(T["dur"],0))
r = rng_for("air"); wind = two(r, lambda r: std(filt(lfilter([1],[1,-.96], r.standard_normal(N)), 130, 1500, 1) * (.6 + .7 * wob(r, N, .8)))); town = np.stack([murmur(r, N), murmur(r, N)]); leaves = two(r, lambda r: std(noise(r, N, 2200, 7000, 1)) * (.15 + wob(r, N, 1.1) ** 2))
dry += (wind * .030 + town * .012 + leaves * .011) * site if T.get('ambience', 'outdoor') == 'outdoor' else (np.stack([filt(c, 90, 700) for c in wind]) * .022 + town * .005) * site
r = rng_for("birds")
REAL = [t for t in np.arange(.35, T["dur"] - .7, .72) if t < IN0 - .4 or t > OUT1 - .05]
if OUTDOOR:
    for t in REAL: play(chirp(r), t + r.uniform(-.1, .1), r.uniform(.05, .10), r.uniform(-.8, .8), .6)
    r = rng_for("mason")             # somebody tapping bricks into place, out of sight
    for t in REAL[1::2]:
        for d, g in ((0, .15), (.24, .11)): play(struck(r, .16, [(1980,.018,1),(3270,.012,.6),(910,.02,.5),(5100,.006,.3)], .0007), t + d, g, -.55, .55)
# ---- technical view: a low steady hum with a slow shimmer
def tone(f, d, a, rl, h=((1,1),(2,.35),(3,.12)), det=.0022):
    t = tm(d); e = np.minimum(1, t / a) * np.clip((d - t) / rl, 0, 1); return np.stack([sum(k * np.sin(TAU * f * n * (1 + s * det) * t + n + s) for n, k in h) * e for s in (-1, 1)])
r = rng_for("hum"); hum = tone(73.42, T["dur"], .01, .01, ((1,1),(2,.8),(3,.30),(4,.16))) + .55 * tone(110, T["dur"], .01, .01, ((1,.8),(2,.5),(3,.2))); hum *= np.stack([.8 + .2 * wob(r, N, .7) for _ in (0, 1)]); dry += hum * .042 * tech; hall += hum * .012 * tech
sh = two(r, lambda r: std(svf(r.standard_normal(N), 2300 + 900 * wob(r, N, .6), 6)) * (.3 + .7 * wob(r, N, 1.4))); dry += sh * .0075 * tech; hall += sh * .010 * tech
# ---- music: open fifths under the real wall, a held suspense in the blue view, a warm full chord on the way back
def chord(fs, t, d, g, a, rl):
    for f, k in fs: y = tone(f, d, a, rl, ((1,1),(2,.42),(3,.16),(4,.07))) * k * g; put(dry, y * .6, int(t * SR)); put(hall, y * .55, int(t * SR))
chord(((146.83,1),(220,.8),(293.66,.45)), 0, IN0 + .5, .034, .5, 1.0)
HELD = [((146.83,.9),(233.08,.55),(349.23,.35)), ((130.81,.9),(196,.6),(329.63,.36)), ((116.54,1),(174.61,.7),(293.66,.45))]; seg = (OUT0 - IN0) / 3
for q in range(3): chord(HELD[q], IN0 + .1 + q * seg, seg + .9, .034, .8, 1.0)
chord(((73.42,.8),(146.83,1),(220,.85),(293.66,.6),(369.99,.55),(440,.3)), OUT1 - .12, T["dur"] - OUT1 + .11, .050, .10, .9)
# ---- the switch: air is drawn in, one deep soft hit, then the bricks flip one after another outward
r = rng_for("switch"); n = int(.75 * SR); u = np.arange(n) / n; play(std(svf(r.standard_normal(n), 300 + 2300 * u ** 2, 1.4)) * u ** 3.2 * np.clip((1 - u) / .03, 0, 1), IN0 - .75, .115, 0, .4)
play(thud(1.1, 118, 46, .30, .05, 2.2), IN0, 0.220, 0, .35); play(struck(r, 1.6, [(587.3,.55,1),(881,.42,.6),(1318,.30,.35),(2349,.16,.22)], .0011, .002), IN0 + .004, .095, 0, .9)
def flips(t0, t1, n, rev):
    for i in range(n):
        q = (i + r.uniform(0, 1)) / n; f = r.uniform(1300, 3600); y = struck(r, .07, [(f,.010,1),(f*1.63,.006,.6),(f*.52,.012,.5)], .0004); sp = (1 - q) if rev else q; play(y, t0 + (t1 - t0) * q ** (1 / 1.55 if not rev else 1.0), r.uniform(.018, .050), r.uniform(-1, 1) * sp, .5)
def sweep(t0, d, g, up):
    n = int(d * SR); u = np.arange(n) / n; f = 420 + 1900 * (u if up else 1 - u) ** 1.2; e = np.sin(np.pi * u ** (.55 if not up else 1.7)) ** 1.5
    for s in (-1, 1): play(std(svf(r.standard_normal(n), f, 1.6)) * e, t0, g, s * .8, .4)
flips(IN0, IN1, 58, False); sweep(IN0, 1.05, .046, False); sweep(OUT0 - .05, OUT1 - OUT0 + .10, .055, True); flips(OUT0, OUT1, 58, True)
play(thud(.6, 150, 62, .13, .03, 2.0), OUT1 - .02, 0.149, 0, .25); play(struck(r, .30, [(720,.030,1),(1290,.02,.7),(2210,.012,.5),(410,.03,.6)], .0012), OUT1 - .02, .20, 0, .45)
# ---- the working parts: timing.json "sound" lists what is heard and when
#   {"k":"tap","t":..,"f":Hz,"pan":-1..1}  small clear note     {"k":"hit","t":..,"g":1}  weight landing
#   {"k":"glide","t":..,"d":s,"f0":..,"f1":..,"p0":..,"p1":..}  something travelling     {"k":"water","t":..,"d":s,"pan":..}  water in a pipe
r = rng_for("parts")
def glide(t0, d, f0, f1, g, p0, p1):
    n = int(d * SR); u = np.arange(n) / n; f = f0 * (f1 / f0) ** u; ph = TAU * np.cumsum(f) / SR; y = (np.sin(ph) + .5 * np.sin(2 * ph) + .22 * np.sin(3 * ph)) * np.sin(np.pi * u ** .5) ** 1.3; a = (np.clip(p0 + (p1 - p0) * u, -1, 1) + 1) * np.pi / 4; y2 = np.stack([y * np.cos(a), y * np.sin(a)]) * g; put(dry, y2, int(t0 * SR)); put(send, y2 * .5, int(t0 * SR))
def body(t, g, f=330.): play(struck(r, .5, [(f,.09,1),(f*1.52,.06,.8),(f*2.27,.04,.55),(f*3.6,.02,.35)], .0022), t, g, 0, .5)
def bubble(r, f, d, up=30.): k = tm(d); return np.sin(TAU * np.cumsum(f * np.exp(k * up)) / SR) * np.exp(-k / (d / 3.5)) * np.minimum(1, k / .001)
body(IN0, .16, 392)
for e in T.get("sound", []):
    k, t0, g, p = e["k"], e["t"], e.get("g", 1), e.get("pan", 0)
    if k == "tap": f = e.get("f", 440); play(struck(r, .9, [(f,.26,1),(f*2.0,.15,.35),(f*3.01,.07,.18)], .0016, .001), t0, .06 * g, p, .7)
    if k == "hit": f = e.get("f", 340); play(thud(1.0, 96, 47, .28, .04, 2.6), t0, .17 * g, 0, .3); body(t0, .17 * g, f)
    if k == "glide": glide(t0, e["d"], e.get("f0", 330), e.get("f1", 220), .065 * g, e.get("p0", 0), e.get("p1", 0))
    if k == "water":
        n = int(e["d"] * SR); u = np.arange(n) / n; w = std(svf(r.standard_normal(n), 520 + 420 * wob(r, n, 5), 1.6)) * np.sin(np.pi * u ** .6) ** 1.1 * (.5 + .5 * wob(r, n, 9)); play(w, t0, .040 * g, p, .3)
        for _ in range(int(e["d"] * 16)): play(bubble(r, r.uniform(320, 1000), r.uniform(.015, .05), 22), t0 + r.uniform(0, 1) * e["d"], r.uniform(.01, .05) * g, p + r.uniform(-.2, .2), .4)
# ---- rooms and master
def verb(x, d, lo, hi, seed): r = rng_for(seed); n = int(d * SR); t = np.arange(n) / SR; return np.stack([fftconvolve(x[c], (lambda h: h / np.sqrt(np.sum(h ** 2)))(noise(r, n, lo, hi) * np.exp(-t * 6.2 / d) * np.minimum(1, t / .006)))[:N] for c in (0, 1)])
y = dry + verb(send, 1.3, 220, 6000, "room") * .55 + verb(hall, 2.6, 200, 5200, "hall") * .8
y = np.stack([filt(c, 32, 16000) for c in y]); y[:, -int(.35*SR):] *= np.linspace(1, 0, int(.35*SR)) ** 1.3
import subprocess, re
def loud(z):
    wavfile.write(HERE / "tmp.wav", SR, (z.T * 32767).clip(-32768, 32767).astype(np.int16)); o = subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",str(HERE/"tmp.wav"),"-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr.split("Summary:")[1]; return [float(re.search(k + r"\s+(-?[\d.]+)", o)[1]) for k in ("I:", "Peak:")]
def limit(z, c):
    p = np.abs(resample_poly(z, 4, 1, axis=1)).reshape(2, N, 4).max((0, 2)); w = int(.006 * SR); g = minimum_filter1d(np.minimum(1, c / np.maximum(p, 1e-9)), 2 * w + 1); k = np.hanning(2 * w + 1); return z * np.convolve(np.pad(g, w, mode="edge"), k / k.sum(), "valid")
g = db(-14.5 - loud(y / np.abs(y).max())[0]) / np.abs(y).max()
for _ in range(4): z = limit(y * g, db(CEIL_DB)); L = loud(z); g *= db(TARGET_LUFS - L[0])
z = limit(y * g, db(CEIL_DB)); print("LUFS, true peak", loud(z)); wavfile.write(HERE / "reel.wav", SR, (z.T * 32767).round().astype(np.int16)); (HERE / "tmp.wav").unlink()
m = z.mean(0); print("RMS per 0.5 s", [round(float(20*np.log10(np.sqrt(np.mean(m[i:i+SR//2]**2))+1e-9))) for i in range(0, N, SR//2)], "phone band >300 Hz", [round(float(20*np.log10(np.sqrt(np.mean(filt(m,300)[i:i+SR//2]**2))+1e-9))) for i in range(0, N, SR//2)])
