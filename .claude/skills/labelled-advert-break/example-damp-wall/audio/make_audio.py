"""Synthesised soundtrack for the P9 test (story / labelled advert break / story). Reads ../timing.json, writes reel.wav.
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
rng_for = lambda name: np.random.default_rng(zlib.crc32(("p9:" + name).encode()))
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
E = T["ev"]; FZ, B0, B1 = T["freeze"], T["break0"], T["break1"]; HOLD = .27
bus = {k: np.zeros((2, N)) for k in ("dry", "room", "wall", "ad")}
def put(b, y, t, g=1., pan=0.):
    i = int(round(t * SR)); y = np.atleast_1d(y)
    if i < 0: y = y[-i:]; i = 0
    y = y[:max(0, N - i)]; a = (pan + 1) * np.pi / 4
    bus[b][0, i:i+len(y)] += y * g * np.cos(a) * 1.414; bus[b][1, i:i+len(y)] += y * g * np.sin(a) * 1.414
r = rng_for("fx")
def swish(r, d, f0, f1, q=1.1): n = int(d * SR); u = np.arange(n) / n; return ends(unit(svf(r.standard_normal(n), f0 + (f1 - f0) * u, q)) * np.sin(np.pi * u ** .8) ** 1.3)
def drop(r, f=720.): return mix((bubble(r, f, .11, 9), .8), (bubble(r, f * 1.62, .05, 18), .35, .012), (burst(r, .03, 1500, 7000, .004), .10))
def pluck(f, d=1.3, br=1.): t = tm(d); return sum(a * np.sin(TAU * f * k * t) * np.exp(-t / tau) for k, a, tau in ((1,1,.42),(2,.25*br,.20),(3.93,.20*br,.07),(6.9,.07*br,.03))) * np.minimum(1, t / .0015)
def pad(fs, d, att, rel, br=6, r=rng_for("pad")):
    t = tm(d); y = np.zeros((2, len(t))); e = np.minimum(1, t / att) * np.minimum(1, (d - t) / rel)
    for f in fs:
        for c in (0, 1):
            for det in (-.0021, .0004, .0024): p = r.uniform(0, 6.28); y[c] += sum(np.sin(TAU * f * (1 + det * (1 + .2 * c)) * k * t + p * k) / k ** 1.9 for k in range(1, br))
    return y / np.abs(y).max() * np.clip(e, 0, 1) ** 1.4
def puts(b, y, t, g): i = int(round(t * SR)); y = y[:, :max(0, N - i)]; bus[b][:, i:i+y.shape[1]] += y * g
NT = lambda m: 440 * 2 ** ((m - 69) / 12)

# --- story, first half: roller, the stain creeping back, a flake, inside the wall ---
n = 5
for k in range(n):
    t0 = k * E["paintEnd"] / n; put("room", swish(r, .30, 700 if k % 2 else 1500, 1500 if k % 2 else 700, .8), t0 - .02, .30, -.25 + .14 * k); put("room", scatter(r, .24, 34, lambda r: burst(r, .012, 1800, 8000, .002), lambda r: r.uniform(0, 1), (.2, 1)), t0, .10, -.25 + .14 * k)
put("room", swish(r, .5, 900, 300), E["paintEnd"], .16, .4)
put("room", scatter(r, E["stain1"] - E["stain0"], 70, lambda r: burst(r, .014, 700, 5200, .0025), lambda r: r.beta(1.9, 1.3), (.15, 1)), E["stain0"], .24, -.1)
t = tm(1.7); put("dry", noise(r, len(t), 60, 240) / 3 * (t / 1.7) ** 2 * np.minimum(1, (1.7 - t) / .05), 1.3, .30)
put("room", mix((thud(.5, 110, 52, .16, drive=1.3), .5), (burst(r, .25, 200, 1800, .05), .16)), 3.0, .55)
put("room", scatter(r, .40, 24, lambda r: burst(r, .02, 1200, 7000, .003), lambda r: r.beta(2.5, 1), (.2, 1)), 3.55, .34, .1)
put("room", struck(r, .15, [(1450,.010,1),(2700,.006,.7),(4100,.004,.4)], .0006), E["flake"], .30, .1); put("room", mix((struck(r, .12, [(980,.010,1),(2100,.006,.6)], .0008), .5), (grit(r, .3, 16), .3)), E["flake"] + .46, .26, .15)
put("wall", swish(r, .75, 260, 1500, .9), 4.42, .42); put("dry", thud(.7, 120, 44, .22, drive=1.6), 4.8, .50)
def trickle(name, d):
    q = rng_for(name); y = scatter(q, d, int(d * 42), lambda q: bubble(q, np.exp(q.uniform(np.log(420), np.log(1900))), q.uniform(.015, .05), 20), lambda q: q.uniform(0, 1), (.15, 1)); w = noise(q, len(y), 500, 2600) * (.35 + .65 * wob(q, len(y), 7)); return y * .5 + w * .05
a = trickle("tr1", FZ - 4.75); L = int((FZ - 4.75) * SR); a = a[:L] * np.minimum(1, np.arange(L) / SR / .5) * np.minimum(1, (L - np.arange(L)) / (.012 * SR)); put("wall", a, 4.75, .95, .1)
for k, x in enumerate((4.8, 5.4, 6.0, 6.45, 6.85)): put("dry", thud(.35, 82, 50, .10, drive=1.8), x, .20 + .04 * k); put("dry", thud(.3, 74, 47, .08, drive=1.6), x + .17, .13 + .03 * k)
# low string bed, stops dead at the freeze
def bed(notes, t0, t1, g, att, cut):
    y = pad([NT(m) for m in notes], t1 - t0 + .02, att, .02 if cut else 1.2, 9); puts("dry", np.stack([filt(c, 70, 1500) for c in y]), t0, g)
bed((38, 45, 50, 53), 0., 4.85, .22, .5, 0); bed((38, 45, 50, 53, 57, 62), 4.3, FZ, .34, 2.2, 1)
put("wall", drop(r), FZ + .06, .30)                       # one drop in the silence
# --- the break: bright, dry, major, 120 beats a minute, one soft tick for every second ---
bt = .5; CH = ((60, 64, 67, 71), (67, 71, 74, 79), (69, 72, 76, 79), (65, 69, 72, 76)); BS = (48, 43, 45, 41); PAT = (0, 2, 1, 3, 2, 1, 3, 2)
for k in range(12):
    x = B0 + k * bt; c = min(3, k // 3); ch = CH[c]
    put("ad", mix((thud(.22, 150, 55, .07, .012, 1.5), .8), (burst(r, .02, 900, 4000, .003), .12)), x, .50 if k % 2 == 0 else .0)
    if k % 2: put("ad", mix((burst(r, .16, 900, 5200, .035, .001), .7), (burst(r, .10, 1300, 6000, .02, .012), .4)), x, .20, .1)
    for h in (0, 1): put("ad", burst(r, .05, 6000, 13000, .010 if h else .006), x + h * bt / 2, .07 + .03 * h, .3)
    for h in (0, 1): m = ch[PAT[(k * 2 + h) % 8]] + 12; put("ad", pluck(NT(m)), x + h * bt / 2 + (.006 if h else 0), .24 if (k * 2 + h) % 3 == 0 else .16, -.35 if h else .35)
    if k % 3 == 0: puts("ad", pad([NT(m) for m in ch], 1.58, .03, .25, 5), x, .20); b = tm(1.35); put("ad", np.tanh(1.6 * np.sin(TAU * NT(BS[c]) * b)) * np.exp(-b / .7) * np.minimum(1, b / .004), x, .30)
put("ad", swish(r, .30, 500, 4200, .8), B0 - .02, .30); put("ad", swish(r, .34, 600, 2600, .8), 9.6 - .17, .20, -.3); put("ad", swish(r, .34, 600, 2600, .8), 11.4 - .17, .20, .3)
for k, m in enumerate((72, 76, 79, 84, 88)): put("ad", pluck(NT(m), 1.8, 1.4), 11.6 + .055 * k, .26, -.4 + .2 * k)
for k in range(6): put("ad", struck(r, .06, [(1900,.008,1),(3150,.005,.6),(820,.010,.5)], .0004), B0 + k, .15 if k < 3 else .24, 0)
t = tm(.9); put("ad", noise(r, len(t), 500, 7000) / 3 * (t / .9) ** 3, B1 - .9, .30)
L = int(.02 * SR); i0, i1 = int(B0 * SR), int(B1 * SR); bus["ad"][:, i1:] = 0; bus["ad"][:, i1-L:i1] *= np.linspace(1, 0, L)
# --- the story again: same drop, same room, then the way down ---
R0 = B1 + HOLD; put("wall", drop(rng_for("fx")), B1 + .05, .30)
d = 5.4; a = trickle("tr2", d); L = int(d * SR); q = np.arange(L) / SR; a = a[:L] * np.interp(q, [0, .5, 1.6, E["dpc1"] - R0, E["dry1"] - R0, d], [0, .7, 1.25, 1.1, .12, 0]); put("wall", a, R0, 1.0, .1)
bed((38, 45, 50, 53, 57), R0, 17.3, .34, 1.3, 0)
t = tm(1.5); put("dry", np.sin(TAU * np.cumsum(74 - 30 * t / 1.5) / SR) * np.sin(np.pi * np.minimum(1, t / 1.5)) ** 1.2, 14.0, .34); put("wall", swish(r, 1.3, 900, 260, .9), 14.05, .30)
put("dry", thud(.8, 98, 41, .26, drive=1.7), 15.25, .42)
sl = E["dpc1"] - E["dpc0"]; k = int(sl * SR); u = np.arange(k) / k; put("room", ends(unit(svf(r.standard_normal(k), 900 + 700 * u + 300 * wob(r, k, 40), 1.6)) * (.4 + .6 * wob(r, k, 60)) * np.sin(np.pi * u ** .6) ** .7), E["dpc0"], .34, .45)
put("room", mix((thud(.6, 130, 46, .15, drive=2.2), .95), (struck(r, .35, [(210,.05,1),(430,.03,.7),(870,.018,.4),(1600,.008,.25)], .0012), .55), (grit(r, .5, 30), .22)), E["dpc1"], .95)
for j, x in enumerate(np.linspace(E["dry0"] + .1, E["dry1"], 9)): put("wall", drop(r, 520 + 90 * j), x, .20 * (1 - .8 * j / 8), -.2 + .05 * j)
puts("dry", np.stack([filt(c, 70, 2600) for c in pad([NT(m) for m in (38, 45, 50, 54, 57, 62)], 3.6, .9, 1.1, 9)]), 17.6, .30)
puts("dry", np.stack([filt(c, 90, 3400) for c in pad([NT(m) for m in (43, 50, 55, 59, 62, 66)], 3.2, .5, .9, 9)]), 18.7, .30)
for j, m in enumerate((74, 78, 81, 86)): put("room", pluck(NT(m), 2.2, .7), 19.55 + .16 * j, .17, -.3 + .2 * j)
def chirp(r):
    base = r.uniform(2900, 4300); y = np.zeros(int(.7 * SR)); s = 0.
    for _ in range(r.integers(2, 5)): d = r.uniform(.04, .10); k = tm(d); u = k / d; f = base * r.uniform(.94, 1.06) * (1 + .14 * np.sin(np.pi * u)); i = int(s * SR); y[i:i+len(k)] += np.sin(TAU * np.cumsum(f) / SR) * np.sin(np.pi * u) ** 1.5; s += d + r.uniform(.03, .08)
    return y
for x, p in ((19.3, -.5), (20.1, .6), (20.7, -.2)): put("room", chirp(r), x, .05, p)
for x, p in ((8.0, .5), (9.1, -.6), (10.4, .3)): put("ad", chirp(r), x, .05, p)
# ---------- spaces and mix ----------
def ir(name, d, tau, lo, hi):
    q = rng_for(name); k = int(d * SR); t = np.arange(k) / SR; y = np.stack([noise(q, k, lo, hi) * np.exp(-t / tau) for _ in (0, 1)]); return y / np.sqrt((y ** 2).sum(1, keepdims=True))
def wet(b, h, g): return np.stack([bus[b][c] + g * fftconvolve(bus[b][c], h[c])[:N] for c in (0, 1)])
story = wet("room", ir("room", .7, .16, 200, 5000), .32) + wet("wall", ir("wall", 1.4, .34, 180, 3800), .55) + bus["dry"]
tone = np.stack([noise(rng_for(f"tone{c}"), N, 90, 900) for c in (0, 1)]); tone *= .012
gate = np.ones(N); f = int(.05 * SR); gate[i0-f:i0] = np.linspace(1, 0, f); gate[i0:i1] = 0; story = (story + tone) * gate      # the break has its own, drier world
story = np.stack([c - .62 * filt(c, None, 130, 1) for c in story])   # less deep bass: phones cannot play it
ad = wet("ad", ir("ad", .5, .10, 300, 7000), .16); ad = np.stack([c + .9 * filt(c, 2200, None, 1) for c in ad])
story = story * env((0, 1.45), (4.3, 1.45), (4.65, 1), (22, 1))
m = story * 1.0 + ad * .60; m = np.stack([filt(m[c], 32) for c in (0, 1)])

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
for n_, a_, b_ in (("story",0,7.2),("silence",7.2,7.6),("break",7.6,13.6),("return",13.6,21.9)): print(n_, round(float(10*np.log10(np.mean((y[:,int(a_*SR):int(b_*SR)]/32767)**2)+1e-12)),1), "dB rms")
print(f"reel.wav {y.shape[1]/SR:.3f}s  {lufs(y/32767):.2f} LUFS  limiter {20*np.log10(h.min()):.1f} dB  levelling {COMP[0]:.1f} dB  knee {KNEE:.2f}%  gain {20*np.log10(gain):.1f} dB")
