"""Shared DSP helpers for the M01 sound kit and final mix (48 kHz, numpy/scipy only, CPU).

Filters, loudness (ITU-R BS.1770 K-weighting, gated), a look-ahead true-peak limiter without Python loops,
loop crossfading and ffmpeg I/O. make_sfx.py and make_final_mix.py both import this file.
"""
import json, os, re, subprocess
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, sosfiltfilt, lfilter, fftconvolve, resample_poly
from scipy.ndimage import uniform_filter1d, minimum_filter1d, maximum_filter1d

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
SFX_DIR = os.path.join(HERE, 'sfx')


# ---------------------------------------------------------------- basics
def t_(d): return np.arange(int(round(d * SR))) / SR
def db(x): return 10.0 ** (np.asarray(x) / 20.0)
def todb(x): return 20.0 * np.log10(np.maximum(np.abs(x), 1e-12))
def hz(m): return 440.0 * 2 ** ((m - 69) / 12.0)
def _sos(kind, f, o): return butter(o, f, kind, fs=SR, output='sos')
def lp(x, f, o=2): return sosfilt(_sos('low', min(f, SR / 2 - 100), o), x, axis=0)
def hp(x, f, o=2): return sosfilt(_sos('high', f, o), x, axis=0)
def bp(x, lo, hi, o=2): return sosfilt(_sos('band', [lo, min(hi, SR / 2 - 100)], o), x, axis=0)
def lp0(x, f, o=2): return sosfiltfilt(_sos('low', f, o), x, axis=0)   # zero phase (envelopes)


def norm(x, peak=1.0):
    m = np.abs(x).max()
    return x * (peak / m) if m > 0 else x


def fade(x, a=0.002, r=0.01):
    x = np.array(x, dtype=np.float64, copy=True); na, nr = min(len(x), int(a * SR)), min(len(x), int(r * SR))
    if na: x[:na] = (x[:na].T * np.linspace(0, 1, na)).T
    if nr: x[-nr:] = (x[-nr:].T * np.linspace(1, 0, nr)).T
    return x


def stereo(x, pan=0.0):
    """mono -> stereo, constant power, pan -1..1 (0 = centre at unity per side)"""
    if x.ndim == 2: return x
    l, r = np.cos((pan + 1) * np.pi / 4) * 1.41421356, np.sin((pan + 1) * np.pi / 4) * 1.41421356
    return np.stack([x * l, x * r], 1)


def add(buf, x, at, gain_db=0.0, pan=0.0):
    """add mono/stereo x into stereo buf (float32 ok) at time `at` seconds"""
    x = stereo(np.asarray(x, np.float64), pan) * db(gain_db)
    s = int(round(at * SR))
    if s >= len(buf) or s + len(x) <= 0: return
    if s < 0: x = x[-s:]; s = 0
    e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s].astype(buf.dtype)


def env_lin(n, pts):
    """piecewise-linear envelope over n samples from [(t_sec, value), ...]"""
    ts = np.array([p[0] for p in pts]) * SR; vs = np.array([p[1] for p in pts])
    return np.interp(np.arange(n), ts, vs)


# ---------------------------------------------------------------- reverb (seeded noise IR)
def reverb_ir(rt=1.6, predelay=0.015, damp=0.5, seed=3, width=1.0):
    n = int(rt * SR); t = np.arange(n) / SR; r = np.random.default_rng(seed); irs = []
    for c in range(2):
        ir = r.standard_normal(n) * np.exp(-6.9 * t / rt)
        ir = lp(ir, 9000 * (1 - .7 * damp) + 1200, 1)
        ir = np.concatenate([np.zeros(int(predelay * SR)), ir]); irs.append(ir / np.sqrt(np.sum(ir ** 2)))
    ir = np.stack(irs, 1); m = ir.mean(1, keepdims=True)
    return m + (ir - m) * width


def reverb(x, rt=1.6, mix=0.25, predelay=0.015, damp=0.5, seed=3, tail=True):
    x = stereo(np.asarray(x, np.float64)); ir = reverb_ir(rt, predelay, damp, seed)
    if tail: x = np.concatenate([x, np.zeros((len(ir), 2))])
    wet = np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1)
    return x * (1 - mix) + wet * mix * 1.6


def reverb_circular(x, **kw):
    """reverb a loop so the tail wraps around to the start (seamless)"""
    L = len(x); y = reverb(np.concatenate([x, x, x]), tail=False, **kw)
    return y[L:2 * L]


def loop_xfade(x, L, xf):
    """x has >= L+xf samples; returns L samples whose end flows into the start (equal-power crossfade)"""
    out = np.array(x[:L], copy=True); a = np.sin(np.linspace(0, np.pi / 2, xf)) ** 2
    a = a[:, None] if out.ndim == 2 else a
    out[:xf] = out[:xf] * np.sqrt(a) + x[L:L + xf] * np.sqrt(1 - a)
    return out


# ---------------------------------------------------------------- loudness
def k_weight(x):
    b1 = [1.53512485958697, -2.69169618940638, 1.19839281085285]; a1 = [1.0, -1.69065929318241, 0.73248077421585]
    b2 = [1.0, -2.0, 1.0]; a2 = [1.0, -1.99004745483398, 0.99007225036621]
    return lfilter(b2, a2, lfilter(b1, a1, x, axis=0), axis=0)


def block_power(st):
    """K-weighted mean-square per 400 ms block, 100 ms hop (vectorised)"""
    st = st if st.ndim == 2 else st[:, None]
    y = k_weight(np.asarray(st, np.float64)); p = np.sum(y ** 2, axis=1)
    c = np.concatenate([[0.0], np.cumsum(p)]); blk, hop = int(.4 * SR), int(.1 * SR)
    st_ = np.arange(0, len(p) - blk + 1, hop)
    return (c[st_ + blk] - c[st_]) / blk


def lufs(st):
    ms = block_power(st); l = -0.691 + 10 * np.log10(ms + 1e-20); ms = ms[l > -70]
    if not len(ms): return -120.0
    rel = -0.691 + 10 * np.log10(ms.mean()) - 10; l2 = -0.691 + 10 * np.log10(ms + 1e-20)
    return float(-0.691 + 10 * np.log10(ms[l2 > rel].mean()))


def momentary(st):
    """momentary loudness (LUFS) per 100 ms hop"""
    return -0.691 + 10 * np.log10(block_power(st) + 1e-20)


# ---------------------------------------------------------------- limiter (vectorised)
def true_peak_env(st, chunk=SR * 20):
    """per-sample 4x-oversampled peak of a stereo signal"""
    out = np.empty(len(st)); pad = 64
    for i in range(0, len(st), chunk):
        a, b = max(0, i - pad), min(len(st), i + chunk + pad)
        up = np.stack([resample_poly(st[a:b, c].astype(np.float64), 4, 1) for c in range(2)], 1)
        pk = np.abs(up).max(1)[: (b - a) * 4].reshape(-1, 4).max(1)
        out[i:min(len(st), i + chunk)] = pk[i - a: i - a + min(chunk, len(st) - i)]
    return out


def limit(st, ceil_db=-1.5, look=0.004, rel=0.06):
    """look-ahead brickwall on the oversampled peak; gain is a min-filter + box smoothing (never above need)"""
    pk = true_peak_env(st); g = np.minimum(1.0, db(ceil_db) / np.maximum(pk, 1e-9))
    if g.min() >= 1.0: return st, 0.0
    nr = int(rel * SR); nl = int(look * SR)
    g = minimum_filter1d(g, 2 * nr + 1); g = uniform_filter1d(g, nr)           # release smoothing
    g = minimum_filter1d(g, 2 * nl + 1); g = uniform_filter1d(g, nl)           # attack smoothing
    return (st * g[:, None]).astype(st.dtype), float(todb(g.min()))


# ---------------------------------------------------------------- ffmpeg I/O
def decode(path, ch=2):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-ac', str(ch), '-ar', str(SR), '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).copy()


def ffprobe_duration(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=duration',
                        '-of', 'csv=p=0', path], capture_output=True, text=True).stdout.strip()
    return float(r)


def ebur128(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'ebur128=peak=true:framelog=quiet',
                        '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); lra = float(re.findall(r'LRA:\s+(-?[\d.]+) LU', r)[-1])
    tp = float(re.findall(r'Peak:\s+(-?[\d.]+|-inf) dBFS', r)[-1])
    return {'I': I, 'TP': tp, 'LRA': lra}


def write_wav(path, x, subtype='PCM_24'):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    sf.write(path, np.asarray(x, np.float32), SR, subtype=subtype)


def read_sfx(name):
    x, sr = sf.read(os.path.join(SFX_DIR, name), dtype='float64', always_2d=False)
    assert sr == SR, (name, sr)
    return x
