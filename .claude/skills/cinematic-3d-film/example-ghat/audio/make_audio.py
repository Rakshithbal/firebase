"""Synthesised soundtrack: a 45 s Banaras ghat film, 11 shots. Reads ../timing.json, writes reel.wav.
No samples, no voice, no existing melody. Seeded, so the same input gives the same file."""
import json, zlib
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.ndimage import minimum_filter1d
from scipy.signal import butter, sosfilt, lfilter, resample_poly, fftconvolve

HERE = Path(__file__).resolve().parent
T = json.loads((HERE.parent / "timing.json").read_text())
SR = 48000; N = int(round(T["dur"] * SR)); TAU = 2 * np.pi
TARGET_LUFS, CEIL_DB = -14.5, -3.3
rng_for = lambda name: np.random.default_rng(zlib.crc32(("film45:" + name).encode()))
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

# ---------- sounds ----------
def bell(r, d, f0, bright=1.):
    """Deep cast bronze. Partials are not a chord; each is a close pair, so the ring slowly breathes."""
    t = tm(d); out = np.zeros((2, len(t)))
    #        ratio   amp  decay s  beat Hz
    for q, a, tau, bt in ((.5,.62,7.5,.42),(1,1,5.2,.71),(1.183,.62,4.0,.93),(1.506,.34,3.0,1.2),(2.0,.95,3.3,.86),(2.514,.40,2.1,1.5),(2.662,.36,1.9,1.1),(3.011,.46,1.7,1.7),
                          (4.166,.38,1.1,2.1),(5.433,.26,.70,2.6),(6.796,.17,.42,3.1),(8.215,.11,.26,0),(9.87,.07,.16,0)):
        f = f0 * q; a *= bright if q > 2.6 else 1; p1, p2 = r.uniform(0, .5), r.uniform(0, .8)
        rise = 1 - np.exp(-t / (.0008 + .5 / f))
        for c in (0, 1):
            m = .30 + .06 * (c - .5); out[c] += a * np.exp(-t / tau) * rise * ((1 - m) * np.sin(TAU * (f - bt/2) * t + p1) + m * np.sin(TAU * (f + bt/2) * t + p2 + .5 * c))
    out /= np.abs(out).max(); hit = mix((struck(r, .12, [(410,.016,1),(905,.012,.8),(1730,.007,.5)], .0016), .30 * bright), (burst(r, .05, 300, 3200, .007), .22 * bright))
    out[:, :len(hit)] += hit; return out

def oar_dip(r, k):
    """Blade enters softly, draws the water, drips on the way out; the rope and wood of the oar pin give a little."""
    n = int(.75 * SR); u = np.arange(n) / n
    draw = unit(svf(r.standard_normal(n), 380 + 330 * np.sin(np.pi * u) + 180 * wob(r, n, 9), 1.3)) * np.sin(np.pi * u ** .6) ** 1.4 * (.5 + .5 * wob(r, n, 16))
    y = mix((burst(r, .10, 350, 2600, .018, .0015), .62), (thud(.22, 165, 88, .045), .42), (bubble(r, r.uniform(230, 300), .12, 3.2), .38, .006), (ends(draw), .40, .03),
            (scatter(r, .5, 22, lambda r: bubble(r, r.uniform(320, 950), r.uniform(.015, .04), 24), lambda r: r.beta(1.4, 2.5), (.2, 1)), .20, .03))
    for _ in range(5): y = mix((y, 1), (bubble(r, r.uniform(700, 1500), .03, 22), r.uniform(.05, .13), r.uniform(.55, .95)))
    return y
def creak(r, d=.34):
    n = int(d * SR); u = np.arange(n) / n; ph = np.cumsum(34 + 26 * np.sin(np.pi * u) + 14 * wob(r, n, 12)) / SR; p = np.zeros(n)
    i = np.flatnonzero(np.diff(np.floor(ph + .15 * wob(r, n, 80))) > 0); p[i] = r.uniform(.3, 1, len(i))
    w = struck(r, .05, [(285,.012,.9),(520,.010,1),(910,.007,.7),(1480,.004,.35)], .0010); return unit(fftconvolve(p, w)[:n] * np.sin(np.pi * u) ** .8)
def wings(r, beats, rate=8.5):       # pigeons clattering up, then a glide
    y = np.zeros(int((beats / rate + .3) * SR)); t = 0.
    for k in range(beats):
        g = burst(r, .09, 500, 3000, .016, .0015 if k == 0 else .010) + .5 * burst(r, .09, 160, 600, .022, .004); i = int(t * SR); y[i:i+len(g)] += g * (1 - .65 * k / beats) * r.uniform(.75, 1); t += r.uniform(.88, 1.12) / rate
    return y
def coo(r):                          # pigeon: throaty, rolled, on a sagging note
    f0 = r.uniform(340, 410); out = np.zeros(int(1.3 * SR)); s = 0.
    for d, g in ((.16,.5),(.42,1),(.22,.6)):
        k = tm(d); u = k / d; f = f0 * (1 + .09 * np.sin(np.pi * u) - .05 * u); ph = TAU * np.cumsum(f) / SR
        i = int(s * SR); out[i:i+len(k)] += (np.sin(ph) + .16 * np.sin(2 * ph)) * (.72 + .28 * np.sin(TAU * 24 * k)) * np.sin(np.pi * u) ** 1.2 * g; s += d + .06
    return out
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
def puff(r, f, d, att):              # a wick taking: a breath, no bang, no hiss
    t = tm(d); x = noise(r, len(t), f * .45, f * 1.7); return unit(x * (1 - np.exp(-t / att)) * np.exp(-t / (d * .24)))
def flame_catch(r, k):               # brass lamp stand: fuller breath of fire, fluttering as it settles
    d = .85; t = tm(d); n = len(t); fl = .62 + .38 * wob(r, n, 17)
    low = noise(r, n, 90, 420) * np.exp(-t / .20); mid = unit(svf(r.standard_normal(n), 420 + 480 * np.exp(-t / .10) + 160 * wob(r, n, 14), 1.0)) * np.exp(-t / .15)
    e = 1 - np.exp(-t / .007); return mix((ends(unit(low) * e * fl, .001), .75), (ends(mid * e * fl, .001), .70), (thud(.22, 120, 72, .05), .35), (struck(r, .25, [(1130*(1+.04*k),.05,1),(2690,.035,.5)], .0012), .035))
def handbell(r, f, d, rate):         # small brass bell shaken loosely, never in step with the others
    y = np.zeros(int((d + 1.2) * SR)); t = 0.; m = [(f,.42,1),(f*2.07,.26,.55),(f*2.91,.17,.4),(f*4.3,.08,.2)]
    while t < d:
        g = struck(r, 1.0, m, .0004, .0015); i = int(t * SR); y[i:i+len(g)] += (g * r.uniform(.45, 1) * np.sin(np.pi * min(1, .25 + .75 * t / d)) ** .5)[:len(y) - i]; t += r.uniform(.72, 1.35) / rate
    return y
def conch(r, d, f0=132.):            # shell, far off: one breath that settles on its note and lets go
    t = tm(d); n = len(t); u = t / d; f = f0 * (1 - .10 * np.exp(-t / .09)) * (1 - .035 * np.clip((u - .86) / .14, 0, 1)) * (1 + .003 * np.sin(TAU * 4.3 * t) * np.clip(u * 2 - .4, 0, 1)); ph = TAU * np.cumsum(f) / SR
    e = np.clip(t / .38, 0, 1) ** 1.3 * np.clip((1 - u) / .32, 0, 1) ** 1.2; op = .55 + .45 * e
    y = sum(a * op ** k * np.sin(k * ph + .3 * k) for k, a in ((1,.55),(2,1),(3,.62),(4,.34),(5,.16),(6,.08)))
    return unit(y * e) + .05 * unit(noise(r, n, 250, 1400)) * e
def lap(r):                          # small wave folding against the boat
    n = int(r.uniform(.5, .9) * SR); u = np.arange(n) / n; w = unit(svf(r.standard_normal(n), r.uniform(330, 520) * (1 + .9 * np.sin(np.pi * u)) + 160 * wob(r, n, 12), 1.5)) * np.sin(np.pi * u ** .7) ** 1.8 * (.4 + .6 * wob(r, n, 20))
    return mix((ends(w), .7), (scatter(r, n / SR * .8, 16, lambda r: bubble(r, r.uniform(280, 900), r.uniform(.018, .05), 18), lambda r: r.beta(2, 2.4), (.15, 1)), .30))


# ---------- mixer: one bus per shot, each with its own space; music and the great bell cross the cuts ----------
SH = {s["id"]: s for s in T["shots"]}; LEAD, TAIL = .12, 3.2
BUS = {k: [np.zeros((2, int((s["end"] - s["t"] + LEAD + TAIL) * SR))) for _ in (0, 1)] for k, s in SH.items()}
music, msend, deep, dsend = (np.zeros((2, N)) for _ in range(4)); S = [None]
def ev(kind, i=0): return [e for e in T["events"] if e["kind"] == kind][i]
def add(tgt, y2, i):
    s = max(0, -i); i = max(0, i); y2 = y2[:, s:s + tgt.shape[1] - i]
    if y2.shape[1] > 0: tgt[:, i:i+y2.shape[1]] += y2
def stereo(y, pan):
    a = (np.clip(pan, -1, 1) + 1) * np.pi / 4; return np.stack([y * np.cos(a), y * np.sin(a)]) * 1.414
def place(y, t, g=1., pan=0., wet=.3):
    b = BUS[S[0]]; i = int(round((t - SH[S[0]]["t"] + LEAD) * SR)); y2 = stereo(y * g, pan); add(b[0], y2, i); add(b[1], y2 * wet, i)
def bed(y2, wet=.2): b = BUS[S[0]]; add(b[0], y2, 0); add(b[1], y2 * wet, 0)
def shot(k): S[0] = k; s = SH[k]; n = int((s["end"] - s["t"] + LEAD + .16) * SR); return rng_for("shot " + k), n, np.arange(n) / SR + s["t"] - LEAD
def line(t, *p): return np.interp(t, [q[0] for q in p], [q[1] for q in p])
def play(y2, t, g, wet=.5): i = int(round(t * SR)); add(music, y2 * g, i); add(msend, y2 * g * wet, i)

# ---------- places ----------
def std(x): return x / (np.std(x) + 1e-12)
def pair(r, n, f): a = r.standard_normal(n); return np.stack([std(f(.5 * a + .85 * r.standard_normal(n))) for _ in (0, 1)])
def river(r, n, bright=1.):
    return pair(r, n, lambda x: unit(svf(x, 430 * bright + 240 * wob(r, n, 1.6), .9)) * (.35 + .65 * wob(r, n, 2.4)) + .2 * bright * unit(filt(x, 1500, 5000)) * wob(r, n, 3.5) ** 2)
def air(r, n, lo, hi): return pair(r, n, lambda x: filt(lfilter([1], [1, -.96], x), lo, hi, 1) * (.75 + .5 * wob(r, n, .9)))
def crowd(r, n, near=0.):            # wordless: overlapped soft swells; nearer = a little brighter, still no syllables
    a, b = murmur(r, n), murmur(r, n); y = np.stack([a * .85 + b * .35, b * .85 + a * .35])
    if near: h = [std(noise(r, n, 700, 1900) * np.clip(wob(r, n, 5.5) * 1.6 - .5, 0, 1)) for _ in (0, 1)]; y = y + near * np.stack(h)
    return std(y)
def rush(r, n, speed, buffet=1.):
    """Air over a fast lens: broad moving wind and soft buffeting. speed 0..1 per sample. No motor, no tone."""
    return pair(r, n, lambda x: std(svf(x, 240 + 900 * speed + 170 * wob(r, n, 7), .75)) * (.8 + .4 * buffet * (wob(r, n, 11) - .5)) + .35 * std(filt(x, 1800, 6500)) * speed) * speed ** 1.4
def pass_by(r, side, d=1.0, lo=420, hi=1500, sharp=1.):
    """Something big going by: swells, peaks exactly in the middle, drops in pitch as it leaves. Returns (stereo, lead)."""
    n = int(d * SR); x = (np.arange(n) / n - .5) * d; e = np.where(x < 0, np.exp(x / (.075 / sharp)), np.exp(-x / (.105 / sharp)))
    fc = lo + (hi - lo) * np.exp(-(np.maximum(0, -x) / .10) ** 2) * np.exp(-np.maximum(0, x - .045) / .13) ; w = r.standard_normal(n)
    y = std(svf(w, fc, .9)) + .4 * std(svf(w, fc * 2.6, 1.0)) + .45 * std(noise(r, n, 70, 260)); flat = np.sqrt(np.convolve(y ** 2, np.hanning(2880) / 1440, "same")) + .05; y = unit(y / flat * e)   # even out the noise so the peak lands on time
    p = side * np.clip(.15 + np.abs(1 / (1 + (x / .10) ** 2)), 0, 1); a = (p * .62 + 1) * np.pi / 4; return np.stack([y * np.cos(a), y * np.sin(a)]) * 2 / (np.cos(a) + np.sin(a)), d / 2     # same height in mono wherever it sits
def go_by(y2l, t, g, wet=.3):
    y2, lead = y2l; b = BUS[S[0]]; i = int(round((t - lead - SH[S[0]]["t"] + LEAD) * SR)); add(b[0], y2 * g, i); add(b[1], y2 * g * wet, i)
def flap(r, k):                      # heavy cotton flag: low whump, then the edge cracks
    return mix((ends(noise(r, int(.16*SR), 90, 420) * np.exp(-tm(.16) / .040), .003), .9 / .4), (burst(r, .07, 700, 3800, .010, .002), r.uniform(.35, .8), r.uniform(0, .004) if k == 0 else r.uniform(.004, .022)))
def crickets(n, t, g):
    y = np.zeros((2, n))
    for c, (f, rate, ph) in enumerate(((4150,1.5,0),(4480,1.27,.4),(3820,1.08,.7))):
        p = (t * rate + ph) % 1; q = np.clip(np.sin(TAU * 30 * t * (1 + .03 * c)), 0, 1) ** 1.5 * np.clip(np.sin(np.pi * np.clip(p / .45, 0, 1)), 0, 1); s = np.sin(TAU * f * t) * q * (1, .8, .6)[c]; y[0] += s * (1, .25, .6)[c]; y[1] += s * (.25, 1, .6)[c]
    return y * g
def fire(r, n, fc=330): return pair(r, n, lambda x: svf(x, fc + 220 * wob(r, n, 6), 1.) * (.6 + .4 * wob(r, n, 13)))
def crackle(r, t0, t1, rate, g, wet=.2):
    for x in np.sort(r.uniform(t0, t1, int((t1 - t0) * rate))): place(burst(r, .014, 900, r.uniform(2500, 5500), r.uniform(.001, .003), .0003), x, g * r.uniform(.2, 1), r.uniform(-.8, .8), wet)

# ---------- instruments (all on the bell's own note, C about 132 Hz) ----------
SA = 132.
def tanpura(r, f, d=4.2):            # long string whose overtones bloom from the top down
    n = len(tm(d)); t = np.arange((n + 1) // 2) * 2 / SR; y = np.zeros(len(t)); c = np.linspace(0, d, 200)     # half rate: nothing here is above 7 kHz
    for k in range(1, 27):
        bloom = np.interp(t, c, .22 + .78 * np.exp(-((np.log2(k) - (3.9 - 1.25 * c)) / 1.05) ** 2)); y += k ** -.62 * bloom * np.exp(-t * (.62 + .035 * k)) * np.sin(TAU * f * k * (1 + r.uniform(-.0002, .0002)) * t + r.uniform(0, TAU))
    return unit(resample_poly(y * (1 - np.exp(-t / .012)) * np.clip((d - t) / .5, 0, 1), 2, 1)[:n])
def strings(r, f, d, pts, bright=1.):
    """Low bowed section: five slightly different players, slow bows."""
    n = int(d * SR); t = np.arange(n) / SR; out = np.zeros((2, n)); e = line(t, *pts); e = np.convolve(np.pad(e, 2400, mode="edge"), np.ones(4801) / 4801, "valid"); K = int(min(14, 2600 / f))
    for v in range(4):
        ph = TAU * np.cumsum(f * (1 + r.uniform(-.0022, .0022) + .0016 * np.sin(TAU * r.uniform(3.6, 4.8) * t + r.uniform(0, 6)))) / SR + r.uniform(0, TAU); ph = ph[::2]; soft = e[::2] ** (.5 / bright)
        y = resample_poly(sum(np.sin(k * ph) * k ** -1.15 * (1 if k < 4 else soft) for k in range(1, K + 1)), 2, 1)[:n]; a = (v / 3 * 1.4 - .7 + 1) * np.pi / 4; out += np.stack([y * np.cos(a), y * np.sin(a)])
    return out / 4 * e + .02 * np.stack([noise(r, n, 500, 2600) for _ in (0, 1)]) * e
def bansuri(r, d, notes, g=1.):
    """Breathy bamboo tone. notes: (time, Hz); it leans from one to the next instead of stepping."""
    n = int(d * SR); t = np.arange(n) / SR; f = np.full(n, float(notes[0][1]))
    for (a, _), (b, h) in zip(notes, notes[1:]): f *= 1; m = np.clip((t - b) / .20 + .5, 0, 1); m = m * m * (3 - 2 * m); f = f * (1 - m) + h * m
    f *= 1 - .035 * np.exp(-t / .07); vib = np.clip((t - .7) / .9, 0, 1) * .0055; f = f * (1 + vib * np.sin(TAU * 4.7 * t + .5 * wob(r, n, 1)))
    ph = TAU * np.cumsum(f) / SR; e = np.clip(t / .32, 0, 1) ** 1.4 * np.clip((d - t) / .75, 0, 1) ** 1.3 * (.82 + .18 * wob(r, n, 1.2))
    y = np.sin(ph) + .30 * e * np.sin(2 * ph + .4) + .13 * e * np.sin(3 * ph) + .04 * np.sin(4 * ph); br = std(svf(r.standard_normal(n), f * 2, 2.5)) * .055 + std(noise(r, n, 1500, 5500)) * .018
    return stereo((y * .7 + br * (1 + 1.2 * np.exp(-t / .12))) * e * g, .12)
def drum(r, s=1.):                   # large skin played with a soft hand; overtones keep it alive on a phone
    return mix((thud(.7, 104, 62, .17, .03, 1.7), .60), (struck(r, .5, [(96,.16,1),(153,.12,.8),(205,.09,.65),(292,.07,.6),(410,.05,.5),(585,.034,.38),(830,.02,.22)], .0030, .01), 1.2 * s), (burst(r, .08, 260, 1500, .014, .0012), .42 * s))

# ---------- 1. river skim ----------
r, n, t = shot("fpv_river"); up = ev("rise_from_water")["t"]; low = line(t, (0, 1), (up - .1, 1), (up + 1.1, .12))
sp = line(t, (0, .55), (1.1, .85), (1.9, .85), (up, .75), (up + .5, 1), (4.4, .75), (5.2, .5)); bed(rush(r, n, sp) * .037, .1); bed(river(r, n, 1.25) * .050 * low, .15)
x = 0.12
while x < up + .4: place(lap(r), x, .26 * r.uniform(.6, 1), r.uniform(-.8, .8), .1); x += r.uniform(.22, .42)       # chop racing under the lens
for e in [q for q in T["events"] if q["kind"] == "whoosh_past_boat"]:
    sd = -1 if e["side"] == "left" else 1; go_by(pass_by(r, sd), e["t"] + .03, 1.15); place(creak(r, .22), e["t"] - .06, .13, sd * .8, .1); place(lap(r), e["t"] + .05, .34, sd * .7, .1)
go_by(pass_by(r, 0, 1.6, 260, 900, .55), up, .55); bed(crowd(r, n, .35) * .036 * line(t, (up + .2, 0), (4.6, 1), (5.4, 1)), .5)
e = ev("birds"); w = wings(r, 12); k = np.linspace(0, 1, len(w)); place(w * (1 - k), e["t"], .42, -.6, .2); place(w * k, e["t"], .42, .6, .2); place(wings(r, 8, 7.8), 3.55, .24, .4, .4)
for x in np.sort(r.uniform(e["t"], e["end"] - .5, 13)): place(chirp(r), x, .070 * r.uniform(.5, 1), r.uniform(-.9, .9), .6)
# ---------- 2. along the landing ----------
r, n, t = shot("track_landing"); bed(crowd(r, n, .75) * .062, .45); bed(river(r, n, .9) * .014, .2); bed(air(r, n, 120, 2200) * .010, 0)
for x, g, p in ((5.75,.10,-.5),(8.0,.08,.5)): place(coo(r), x, g, p, .5)
for x in np.sort(r.uniform(5.3, 8.8, 6)): place(chirp(r), x, .045 * r.uniform(.5, 1), r.uniform(-.9, .9), .8)
for x in np.sort(r.uniform(5.3, 9.0, 11)):                                     # brass set down, cloth, bare feet on stone as people slide past
    p = r.uniform(-.8, .8); c = r.integers(0, 3)
    if c == 0: place(struck(r, .5, [(r.uniform(900, 1500),.10,1),(r.uniform(2300, 3200),.07,.5)], .0008), x, .055, p, .7)
    elif c == 1: place(puff(r, 1100, .22, .04), x, .10, p, .3)
    else: [place(burst(r, .05, 200, 1400, .009, .002), x + q * .27, .11, p + .1 * q, .4) for q in range(3)]
place(handbell(r, 2240, .7, 4.4), 6.9, .045, .7, 1.2)
# ---------- 3. high at the tower ----------
r, n, t = shot("crane_spire"); g = .55 + .45 * wob(r, n, .8); bed(pair(r, n, lambda x: svf(x, 300 + 330 * g + 90 * wob(r, n, 4), .9)) * .058 * g, 0); bed(crowd(r, n) * .013, .6)
e = ev("flag_flapping"); x = e["t"]; k = 0
while x < e["end"] - .05:
    s = np.interp(x, t, g); place(flap(r, k), x, (.46 if k == 0 else .34 * s * r.uniform(.55, 1.1)), .28 + r.uniform(-.12, .12), .12); x += r.uniform(.085, .19) / (.6 + .6 * s); k += 1
for x in (10.3, 11.6): place(chirp(r), x, .035, r.uniform(-.8, .8), 1.)
# ---------- 4. beside the rowing boat ----------
r, n, t = shot("track_boat"); bed(river(r, n) * .034, .1); bed(air(r, n, 90, 1500) * .008, 0); bed(crowd(r, n) * .009, .8)
x = 12.75
while x < 16.2: place(lap(r), x, .22 * r.uniform(.6, 1), r.uniform(-.7, .7), .1); x += r.uniform(.45, .8)
for k, e in enumerate([q for q in T["events"] if q["kind"] == "oar_dip"]): place(oar_dip(r, k), e["t"], (.92, .84)[k % 2], (-.25, .2)[k % 2], .15); place(creak(r), e["t"] + .32, .20, -.1, .12); place(creak(r, .24), e["t"] - .45, .13, .1, .12)
place(coo(r), 14.2, .035, .8, 1.)
# ---------- 5. out of the stone porch ----------
r, n, t = shot("fpv_porch"); e = ev("dive"); D0, D1 = e["t"], e["end"]
sp = line(t, (16.3, .35), (17.2, .62), (D0 - .15, .60), (D0 + .15, .95), (D1 - .5, 1), (D1, .8)); bed(rush(r, n, sp, 1.3) * .054, .5); bed(fire(r, n, 260) * .010 * line(t, (17.6, 1), (D0, 0)), .8)
go_by(pass_by(r, -1, .9, 300, 1050, 1.15), ev("whoosh_past_pillars")["t"], .72, 1.1); go_by(pass_by(r, 1, .9, 300, 1050, 1.15), ev("whoosh_past_pillars")["t"], .72, 1.1)
go_by(pass_by(r, 0, 1.6, 340, 1500, .7), D0, .72, .3); bed(crowd(r, n, .3) * .034 * line(t, (D0 - .2, .12), (D0 + .5, 1), (D1, 1)), .4); bed(river(r, n) * .020 * line(t, (D0, 0), (D1, 1)), .2)
place(struck(r, 1.2, [(1870,.35,1),(3870,.2,.5)], .0006), 16.62, .07, .5, 1.6)
# ---------- 6. the bell ----------
r, n, t = shot("bell"); B = ev("temple_bell_strike")["t"]; bed(air(r, n, 70, 700) * .010, 0); bed(crowd(r, n) * .008 * line(t, (B - .5, .8), (B, .3), (23.2, .6)), .8); bed(crickets(n, t, .004), .5)
place(creak(r, .40), B - .50, .10, .15, .4); place(puff(r, 260, .32, .12), B - .30, .12, 0, .3)                      # beam and rope take the swing
def great(rn, d, f0, br):
    y = bell(rn, d, f0, br); q = tm(d); o = np.zeros_like(y)                     # more of the 300-1500 Hz ring, so the strike lives on small speakers
    for ratio, a, tau, bt in ((2.0,.30,3.6,.9),(2.514,.34,2.8,1.4),(3.011,.40,2.5,1.6),(4.166,.42,1.9,1.9),(5.433,.34,1.25,2.4),(6.796,.24,.85,2.9),(8.215,.17,.55,3.3),(10.9,.10,.30,0)):
        for c in (0, 1): o[c] += a * np.exp(-q / tau) * (1 - np.exp(-q / .0012)) * (.72 * np.sin(TAU * f0 * ratio * q + c * .3) + .28 * np.sin(TAU * (f0 * ratio + bt) * q + c))
    y = y + o * .62 * br; h = mix((burst(rn, .09, 280, 2600, .011), .55 * br), (struck(rn, .2, [(330,.03,1),(610,.022,.9),(1180,.012,.6)], .0020), .50 * br)); y[:, :len(h)] += h; return y
RING = 13.; bl = great(rng_for("great bell"), RING, SA, 1.); q = np.arange(bl.shape[1]) / SR + B
bl *= line(q, (B, 1), (23.15, 1), (23.30, .72), (26.9, .60), (27.1, .42), (34.75, .30), (34.9, .05)) * np.clip((B + RING - q) / 1., 0, 1); i = int(round(B * SR)); add(deep, bl * .98, i); add(dsend, bl * .50, i)
# ---------- 7. lamps ----------
r, n, t = shot("lamps"); e = ev("lamps_ignite"); P = pieces(e); bed(fire(r, n) * .013 * line(t, (P[0], 0), (P[-1], 1), (27.2, 1)), .15); bed(air(r, n, 70, 600) * .006, 0); bed(crickets(n, t, .006), .4); bed(crowd(r, n) * .006, .8)
for k, x in enumerate(P):
    p = -.75 + 1.5 * k / (len(P) - 1); f = 620 * 1.9 ** (k / len(P)) * r.uniform(.8, 1.25); a = r.uniform(.8, 1.1)
    place(mix((puff(r, f, r.uniform(.20, .30), .0025), 1.), (burst(r, .012, 1500, 6500, .0016, .0002), .55), (thud(.10, 190, 120, .022), .22)), x, .46 * a, p, .12)
crackle(r, P[0] + .3, 27.0, 13, .10, .1)
# ---------- 8. aarti ----------
r, n, t = shot("aarti"); e = ev("aarti"); A = e["t"]; bed(crowd(r, n, .35) * .034, .5); bed(river(r, n, .8) * .008, .3)
sw = .5 + .5 * np.sin(TAU * (t - A) / 1.8 - 1.3); bed(fire(r, n, 420) * .030 * (.45 + .55 * sw), .25); crackle(r, A, e["end"], 9, .08)
for f, dl, rate, p, g in ((1870,0,4.9,-.5,.17),(2390,.13,5.7,.6,.11),(1510,.22,4.2,.15,.13),(2110,.41,5.2,.85,.08),(2810,.9,6.3,-.85,.06)): place(filt(handbell(r, f, e["end"] - A - dl + .2, rate), None, 5200, 1), A + dl, g, p, .6)
place(mix((struck(r, .8, [(1870,.35,1),(3870,.2,.55)], .0004), 1), (burst(r, .02, 1500, 8000, .003), .6)), A, .22, -.3, .6); place(filt(conch(r, 2.7), None, 1500, 1), 27.2, .24, -.2, 1.)
# ---------- 9. night flight ----------
r, n, t = shot("fpv_night"); e = ev("rise_to_glow"); G0, G1 = e["t"], e["end"]; sp = line(t, (30.9, .55), (31.9, .8), (G0, .8), (G1, 1), (34.8, 1)); bed(rush(r, n, sp) * .040, .2); bed(crowd(r, n, .3) * .032 * line(t, (31, 1), (34, .6)), .5); bed(fire(r, n, 380) * .026, .3)
for x in [q for q in T["events"] if q["kind"] == "whoosh_past_stand"]:
    sd = -1 if x["side"] == "left" else 1; go_by(pass_by(r, sd, 1., 360, 1300, 1.05), x["t"] + .035, 1.15); place(flame_catch(r, 1), x["t"] - .02, .34, sd * .8, .3)
place(handbell(r, 1870, 3., 5.6), 31.0, .06, .4, .9); u = np.clip((t - G0) / (G1 - G0), 0, 1); bed(pair(r, n, lambda x: svf(x, 300 + 1100 * u ** 1.5, 1.)) * .075 * u ** 2, .6)
# ---------- 10. floating lamps, quiet ----------
r, n, t = shot("float"); bed(river(r, n, .8) * .0105, .4); bed(air(r, n, 60, 500) * .0035, 0); bed(crickets(n, t, .0045), .8); bed(fire(r, n) * .0028, .1)
for x in (35.25, 36.35, 37.5): place(lap(r), x, .075, r.uniform(-.6, .6), .5)
for x in np.arange(35.5, 38.3, .46): place(bubble(r, r.uniform(380, 760), r.uniform(.05, .10), 7), x + r.uniform(-.12, .12), r.uniform(.035, .07), r.uniform(-.7, .7), .9)
crackle(r, 35., 38.5, 4, .030, .1)
# ---------- 11. the whole ghat ----------
r, n, t = shot("pullback"); W = ev("warm_peak")["t"]; ST = ev("settle"); far = line(t, (W, 1), (ST["t"], .7), (T["dur"], .35)); bed(crowd(r, n, .15) * .034 * far, .8); bed(river(r, n, .85) * .018 * far, .3); bed(crickets(n, t, .010), .7); bed(fire(r, n) * .012 * far, .4); bed(air(r, n, 70, 900) * .008, 0)
place(mix((struck(r, 1.4, [(1870,.5,1),(3870,.28,.5)], .0004), 1), (burst(r, .02, 1500, 8000, .003), .7)), W, .24, -.3, .9)
for f, dl, du, rate, p, g in ((1870,.30,3.4,4.6,-.55,.075),(2390,.45,2.9,5.6,.6,.052),(1510,.62,3.6,3.9,.2,.060)): h = filt(handbell(r, f, du, rate), None, 3800, 1); place(h * np.linspace(1, .25, len(h)), W + dl, g, p, 1.1)
x = W + .1
while x < 41.5: place(puff(r, r.uniform(500, 1400), r.uniform(.08, .2), .008), x, .04, r.uniform(-.9, .9), .8); x += r.uniform(.03, .09)
for x in (39.7, 41.9): place(lap(r), x, .08, r.uniform(-.5, .5), .6)
SB = ev("temple_bell_soft")["t"]; y = great(rng_for("soft bell"), T["dur"] - SB, SA, .75); add(deep, y * .30, int(round(SB * SR))); add(dsend, y * .34, int(round(SB * SR)))

# ---------- music ----------
Q = ev("cut_to_quiet")["t"]; r = rng_for("tanpura"); x = .02; k = 0; cyc = (1.5, 2., 2., 1.)
lev = lambda x: float(np.interp(x, [0, 5, 9.2, 12.8, 16.4, 19.6, 20.6, 22.8, 25, 27, 34, Q, Q + .3, 37.9, W, 42, 44.2, 45], [.8, .9, .75, 1, .9, .8, .25, .35, .7, .9, 1, .9, .22, .30, 1.1, 1, .6, .2]))
while x < T["dur"] - .6:
    if not (Q - .25 < x < Q + .5): play(stereo(tanpura(r, SA * cyc[k % 4], 4.2), (-.3, .25, .1, -.05)[k % 4]), x, .135 * lev(x) * r.uniform(.88, 1.08), .45)
    x += r.uniform(.60, .70) + (.28 if k % 4 == 3 else 0); k += 1
r = rng_for("strings")
def sec(a, b, voices, pts, g):
    for f, v in voices: play(strings(r, f, b - a, [(p - a, q) for p, q in pts]), a, g * v, .55)
sec(1.2, 9.6, ((66,.6),(132,1),(198,.6)), ((1.2,0),(3.,.5),(4.8,1),(6.5,.55),(9.6,0)), .085)
sec(8.8, 13.6, ((99,.6),(198,.8),(297,.6),(396,.35)), ((8.8,0),(10.6,1),(12.4,.6),(13.6,0)), .075)
sec(12.6, 17., ((66,.6),(132,1),(198,.6),(330,.45)), ((12.6,0),(14.6,1),(16.,.5),(17.,0)), .080)
sec(16.2, 20.9, ((49.5,.5),(99,1),(148.5,.7),(198,.8),(297,.55),(396,.4)), ((16.2,0),(17.6,.4),(19.7,1),(20.2,.45),(20.9,0)), .115)
sec(23.0, 27.6, ((66,.8),(132,.7),(198,.7)), ((23,0),(25.6,.7),(27,.7),(27.6,0)), .060)
sec(26.8, 31.6, ((66,.9),(132,1),(198,.8),(264,.5)), ((26.8,0),(28.5,.55),(30.8,.9),(31.6,0)), .105)
sec(30.8, Q + .05, ((88,.9),(176,.8),(264,.8),(352,.5)), ((30.8,0),(31.5,.8),(32.6,1),(33.3,0),(Q + .05,0)), .115)
sec(32.6, Q + .05, ((49.5,.6),(99,1),(198,1),(297,.8),(396,.7),(594,.4)), ((32.6,0),(33.3,.65),(Q - .1,1.35),(Q + .05,1.35)), .130)
sec(W - .55, T["dur"], ((66,1),(99,.7),(132,1),(198,.9),(264,.75),(330,.62),(396,.5),(528,.34),(660,.2)), ((W - .55,0),(W,.92),(W + .7,1),(41.5,.80),(ST["t"],.52),(44.95,.06),(45,.05)), .20)
r = rng_for("bansuri")                                                          # four long breaths in the whole film; no tune to follow
for a, d, notes, g in ((5.7,3.3,((0,396),(1.2,440),(2.1,396)),.125),(10.0,2.6,((0,528),(1.3,440)),.085),(13.75,2.6,((0,330),(1.2,297),(1.9,264)),.115),(41.0,3.5,((0,330),(1.3,297),(2.2,264)),.110)): play(bansuri(r, d, notes), a, g, .9)
r = rng_for("drum"); x = 27.; DR = []; k = 0
while x < Q - .2:                                                               # a walking pulse; from the night flight a lighter answer between
    u = (x - 27.) / (Q - 27.); play(stereo(drum(r, .7 + .5 * u), 0), x, .22 + .42 * u ** 1.3, .35); DR.append(x)
    if x > 31. - .01: play(stereo(drum(r, 1.1), .15), x + .43, (.22 + .42 * u ** 1.3) * .42, .35)
    if x > 33. and x + .66 < Q - .1: play(stereo(drum(r, 1.1), -.15), x + .645, (.22 + .42 * u ** 1.3) * .36, .35)
    x += .86; k += 1
play(stereo(drum(r, .9), 0), W, .52, .6)
duck = env((0, 1), (B - .9, 1), (B - .15, .35), (B + 1.6, .55), (B + 3.4, 1), (45, 1)); gate = env((0, 1), (Q - .02, 1), (Q + .08, .0), (Q + .09, 0), (Q + .30, 1), (45, 1))

# ---------- spaces ----------
def space(name, d, taps, tail, rt, lo, hi, build=.004):
    r = rng_for("space " + name); k = tm(d); ir = np.zeros((2, len(k)))
    for c in (0, 1):
        for a, g in taps: ir[c, int(a * r.uniform(.93, 1.07) * SR)] += g * r.choice((-1, 1))
        ir[c] += r.standard_normal(len(k)) * np.exp(-k / rt) * (1 - np.exp(-k / build)) * tail; ir[c] = filt(ir[c], lo, hi, 1) * np.clip((d - k) / .1, 0, 1)
    return ir
OPEN = ((.031,.16),(.094,.12),(.23,.07))
SP = {"fpv_river": space("river", .8, OPEN, .003, .22, 150, 3000, .04), "track_landing": space("landing", 1.0, ((.012,.30),(.021,.25),(.037,.20),(.066,.14),(.12,.10)), .0065, .22, 150, 4200),
      "crane_spire": space("tower", .9, ((.19,.10),(.41,.06)), .0012, .3, 200, 2200, .05), "track_boat": space("boat", .9, ((.0042,.18),(.0075,.12),(.17,.06)), .002, .25, 160, 2600, .04),
      "fpv_porch": space("porch", 2.4, ((.007,.36),(.013,.33),(.019,.28),(.029,.25),(.041,.2),(.063,.15)), .0145, .50, 110, 3600), "bell": space("court", 2.6, ((.014,.25),(.027,.2),(.052,.15),(.11,.1)), .008, .65, 100, 3200, .01),
      "lamps": space("close", .25, ((.0024,.14),(.0051,.10),(.012,.06)), .002, .05, 200, 6000), "aarti": space("terrace", 1.6, ((.016,.26),(.034,.21),(.071,.15),(.15,.1)), .007, .36, 140, 3800),
      "fpv_night": space("night", 1.6, ((.018,.24),(.036,.2),(.08,.12)), .006, .34, 140, 3200), "float": space("still", 2.4, ((.12,.08),(.31,.06)), .0055, .60, 180, 2400, .08), "pullback": space("wide", 3., ((.058,.14),(.15,.12),(.34,.08)), .0075, .75, 120, 2800, .07)}
hall = space("hall", 3., ((.023,.12),(.047,.1),(.081,.08)), .0085, .70, 130, 3600, .02)
conv = lambda x, ir, n: np.stack([fftconvolve(x[c], ir[c])[:n] for c in (0, 1)])
m = np.zeros((2, N)); ids = list(SH); LIFT = {"track_landing": 1.12, "crane_spire": 1.35, "track_boat": 1.25, "float": 1.5, "pullback": 1.4}
XF = {"track_landing": .15, "crane_spire": .12, "track_boat": .12, "fpv_porch": .08, "bell": .10, "lamps": .15, "aarti": .10, "fpv_night": .08, "float": .06, "pullback": .10}
for j, k_ in enumerate(ids):
    s = SH[k_]; d_, w_ = BUS[k_]; L = d_.shape[1]; q = np.arange(L) / SR + s["t"] - LEAD; wt = conv(w_, SP[k_], L)
    if k_ == "fpv_porch": wt *= line(q, (D0 - .12, 1), (D0 + .30, .22))         # the stone lets go as we burst outside
    a = XF.get(k_, .02); b = XF[ids[j+1]] if j + 1 < len(ids) else .1
    inn = np.sin(np.clip((q - s["t"] + a * .8) / (a * .8), 0, 1) * np.pi / 2) if j else 1.; out = np.cos(np.clip((q - s["end"] + b * .2) / b, 0, 1) * np.pi / 2) if j + 1 < len(ids) else 1.
    rt = np.cos(np.clip((q - s["end"] + b * .2) / (b + (.12 if ids[min(j+1, len(ids)-1)] == "float" else .30)), 0, 1) * np.pi / 2) if j + 1 < len(ids) else 1.
    add(m, (d_ * out + wt * rt) * inn * LIFT.get(k_, 1.), int(round((s["t"] - LEAD) * SR)))
mus = (music + conv(msend, hall, N)) * gate * duck
ride = env((0, 1), (4.8, 1), (6, .68), (9, .66), (10, .56), (12.5, .56), (13.5, .68), (16.2, .70), (17.2, 1), (Q, 1), (Q + .1, .75), (38., .75), (W, 1), (39.6, .92), (40.6, .78), (45, .74)); mus = mus * ride     # music rides under the places
m += mus + deep + conv(dsend, SP["bell"], N) * env((0, 1), (Q - .02, 1), (Q + .10, .06), (W, .06), (W + .1, 1), (45, 1)); m = np.stack([filt(m[c], 30) for c in (0, 1)])

# ---------- master ----------
def lufs(x):
    k = lfilter([1.53512485958697,-2.69169618940638,1.19839281085285],[1,-1.69065929318241,.73248077421585], x)
    k = lfilter([1,-2,1],[1,-1.99004745483398,.99007225036621], k); cs = np.concatenate([[0], np.cumsum((k ** 2).sum(0))])
    s = np.arange(0, x.shape[1] - 19199, 4800); w = (cs[s + 19200] - cs[s]) / 19200; L = lambda p: -.691 + 10 * np.log10(np.mean(p) + 1e-20)
    w = w[-.691 + 10*np.log10(w + 1e-20) > -70]; return L(w[-.691 + 10*np.log10(w) > L(w) - 10])
def release(g, tau):
    rel = np.exp(-1 / (tau * SR)); h = []; s = 1.
    for v in g.tolist():
        q = 1 - (1 - s) * rel; s = v if v < q else q; h.append(s)
    return np.array(h)
def smooth(h, w): win = np.hanning(w + 2)[1:-1]; return np.convolve(np.pad(h, w // 2, mode="edge"), win / win.sum(), "valid")
def limit(x):
    # 1) look-ahead 4:1 levelling so big hits keep their shape, 2) gentle knee for the leftovers, 3) true-peak limiter
    pk = np.abs(x).max(0); c = np.maximum(pk / .60, 1) ** -.45; c = smooth(release(minimum_filter1d(c, 193), .080), 193); x = x * c
    global KNEE, COMP; KNEE = 100 * np.mean(np.abs(x).max(0) > .75); COMP = 20 * np.log10(c.min()), 20 * np.log10(np.abs(x).max())
    x = resample_poly(x, 4, 1, axis=1); a = np.abs(x); x = np.where(a > .75, np.sign(x) * (.75 + .4 * np.tanh((a - .75) / .4)), x)
    x = resample_poly(x, 1, 4, axis=1)[:, :N]; pk = np.abs(resample_poly(x, 4, 1, axis=1)).max(0).reshape(-1, 4).max(1); w = 97
    g = minimum_filter1d(np.minimum(1, db(CEIL_DB) / (pk + 1e-9)), 2*w+1); h = smooth(release(g, .060), w); return x * h, h
gain = db(np.clip(TARGET_LUFS - lufs(m), -15, 20))
for _ in range(5):
    y, h = limit(m * gain); miss = TARGET_LUFS - lufs(y)
    if abs(miss) < .06: break
    gain *= db(np.clip(miss * 1.15, -3, 3))
f = int(.15 * SR); y[:, -f:] *= .5 + .5 * np.cos(np.linspace(0, np.pi, f)); f = int(.03 * SR); y[:, :f] *= np.linspace(0, 1, f)
y = y * 32767 + rng_for("dither").random(y.shape) - rng_for("dither2").random(y.shape); y[:, -1] = 0
wavfile.write(HERE / "reel.wav", SR, np.clip(np.round(y.T), -32768, 32767).astype(np.int16))
print(f"reel.wav {y.shape[1]/SR:.3f}s  {lufs(y/32767):.2f} LUFS  limiter {20*np.log10(h.min()):.1f} dB  levelling {COMP[0]:.1f} dB  knee {KNEE:.2f}%  gain {20*np.log10(gain):.1f} dB  drum {[round(v,2) for v in DR]}")
