"""Measures reel.wav against ../timing.json. Exit code 1 if anything fails."""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt
H = Path(__file__).resolve().parent; W = H / "reel.wav"; T = json.loads((H.parent / "timing.json").read_text()); EV = T["events"]
sr, RAW = wavfile.read(W); x = RAW.astype(float) / 2**15; bad = []; N = int(round(T["dur"] * 48000)); mono = x.mean(1)
def ok(n, c, v): print(("PASS " if c else "FAIL ") + n, v); c or bad.append(n)
def eb(p, af=""):
    o = subprocess.run(["ffmpeg","-hide_banner","-nostats","-i",str(p),"-af",af+"ebur128=peak=true","-f","null","-"],capture_output=True,text=True).stderr.split("Summary:")[1]
    return [float(re.search(k + r"\s+(-?[\d.]+)", o)[1]) for k in ("I:", "Peak:", "LRA:")]
ok("format", sr == 48000 and RAW.dtype == np.int16 and x.shape == (N, 2), (sr, x.shape)); I, P, R = eb(W); ok("loudness", abs(I + 14.5) <= .5, I); ok("true peak", P < -2, P); print("     loudness range", R)
Im = eb(W, "pan=mono|c0=0.5*c0+0.5*c1,pan=stereo|c0=c0|c1=c0,")[0]; ok("mono fold loss < 2 LU", I - Im < 2, Im)
tmp = os.path.join(tempfile.gettempdir(), "film_check.m4a"); subprocess.run(["ffmpeg","-y","-v","error","-i",str(W),"-c:a","aac","-b:a","192k",tmp]); a = eb(tmp); ok("after AAC 192k peak under -1", a[1] < -1, a[:2]); os.remove(tmp)
phone = sosfiltfilt(butter(4, 300, "high", fs=sr, output="sos"), mono)
def flux(s, hop=96, n=512):
    p = np.pad(s, n // 2); L = np.log1p(200 * np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(p, n)[::hop] * np.hanning(n))) / np.sqrt(n)); f = np.maximum(L[2:] - L[:-2], 0).sum(1); return (np.arange(len(f)) + 1) * hop / sr, f
rms = lambda s, a, b: float(20*np.log10(np.sqrt(np.mean(s[max(0,int(a*sr)):int(b*sr)]**2)) + 1e-9))
HIT = {"temple_bell_strike", "temple_bell_soft", "oar_dip", "lamps_ignite"}; WHOOSH = {"whoosh_past_boat", "whoosh_past_pillars", "whoosh_past_stand"}
tt, fa = flux(mono); _, fp = flux(phone); print("hit                       t      off  phone   >300   rise   side L-R"); seen = {}
for e in EV:
    k = e["kind"]; seen[k] = seen.get(k, -1) + 1; n = e.get("n", 1)
    if k in HIT:
        for i in range(n):
            t = e["t"] + (i * (e["end"] - e["t"]) / (n - 1) if n > 1 else 0); q = np.abs(tt - t) <= (.05 if n > 1 else .07); a, b = [(tt[q][np.argmax(f[q])] - t) * 1000 for f in (fa, fp)]
            lv, pre = rms(phone, t, t+.03), rms(phone, t-.032, t-.002); lr = rms(x[:,0], t, t+.06) - rms(x[:,1], t, t+.06); print(f"{k}.{seen[k]+i:<4}".ljust(24) + f"{t:6.3f} {a:6.1f} {b:6.1f} {lv:6.1f} {lv-pre:6.1f} {lr:6.1f}")
            if max(abs(a), abs(b)) > 33.4: bad.append(f"onset {k}.{i}")
    if k in WHOOSH:                                             # a pass-by has no edge: find where its smoothed level peaks
        t = e["t"]; g = np.convolve(phone[int((t-.4)*sr):int((t+.4)*sr)]**2, np.hanning(2880), "same"); off = (np.argmax(g) / sr - .4) * 1000; lr = rms(x[:,0], t-.05, t+.05) - rms(x[:,1], t-.05, t+.05)
        print(f"{k}.{seen[k]}".ljust(24) + f"{t:6.3f} {off:6.1f}      - {rms(phone,t-.03,t+.03):6.1f} {rms(phone,t-.05,t+.05)-rms(phone,t-.4,t-.25):6.1f} {lr:6.1f}"); sd = e.get("side")
        ok(f"{k}.{seen[k]} peak and side", abs(off) <= 60 and (sd is None or (lr > 1 if sd == "left" else lr < -1)), (round(off), sd))
print("cuts: level 0.4 s before/after, spectrum change dB, click test")
for s0, s1 in zip(T["shots"], T["shots"][1:]):
    c = s1["t"]; spec = lambda a, b: np.array([rms(sosfiltfilt(butter(2, (u, v), "band", fs=sr, output="sos"), mono[int((a-.1)*sr):int((b+.1)*sr)]), .1, .1+b-a) for u, v in ((60,200),(200,600),(600,2000),(2000,8000))])
    d = np.abs(np.diff(x, axis=0)).max(1); z = d[int((c-.12)*sr):int((c+.12)*sr)]; near = d[int((c-.6)*sr):int((c+.6)*sr)]; print(f"  {c:5.1f} {s0['id']}>{s1['id']}".ljust(36), f"{rms(mono,c-.4,c-.05):6.1f} {rms(mono,c+.1,c+.45):6.1f}  ", np.round(spec(c+.12, c+.6) - spec(c-.6, c-.12), 1), f"step {z.max()/near.max():.2f} at {(np.argmax(z)/sr-.12)*1000:+.0f} ms")
Q = [e["t"] for e in EV if e["kind"] == "cut_to_quiet"][0]; wp = [e["t"] for e in EV if e["kind"] == "warm_peak"][0]
ok("drop at the quiet cut > 12 dB", rms(mono, Q-.5, Q) - rms(mono, Q+.2, Q+1.2) > 12, (round(rms(mono,Q-.5,Q),1), round(rms(mono,Q+.2,Q+1.2),1))); ok("warm chord lifts > 10 dB", rms(mono, wp+.05, wp+1) - rms(mono, wp-1.2, wp-.6) > 10, (round(rms(mono,wp-1.2,wp-.6),1), round(rms(mono,wp+.05,wp+1),1)))
lev = np.array([rms(mono, s/4, s/4+.4) for s in range(int(T["dur"]*4)-1)]); top = np.argsort(lev)[::-1][:4] / 4; ok("bell strike and ring hold the loudest 0.4 s", 21 <= top[0] <= 23.2, top)
ok("ends and starts silent", max(abs(RAW[-1]).max(), abs(RAW[0]).max()) <= 3, (RAW[0].tolist(), RAW[-1].tolist()))
print("RMS dB per 0.4 s:"); [print(f"  {s:4.1f} s:", " ".join(f"{rms(mono, s+i*.4, s+i*.4+.4):.0f}" for i in range(10) if s+i*.4 < 44.9)) for s in np.arange(0, 44.5, 4)]
k = 2400; d = 20*np.log10(np.sqrt(np.mean(mono[:N//k*k].reshape(-1, k)**2, 1)) + 1e-9); ok("no digital silence (quietest 50 ms > -60)", d.min() > -60, (round(float(d.min()), 1), "at", round(float(np.argmin(d)*k/sr), 2)))
def split(a, b, fs=((30,120),(120,300),(300,2000),(2000,12000))):
    s = mono[int(a*sr):int(b*sr)]; p = np.abs(np.fft.rfft(s))**2; q = np.fft.rfftfreq(len(s), 1/sr); return [int(round(100*p[(q>=u)&(q<v)].sum()/p.sum())) for u, v in fs]
print("energy % 30-120 / 120-300 / 300-2k / 2k-12k, and level above 300 Hz:"); [print("  ", s["id"].ljust(15), split(s["t"], s["end"]), round(rms(phone, s["t"], s["end"]), 1)) for s in T["shots"]]; print("   bell 21.2-22.2  ", split(21.2, 22.2))
subprocess.run(["ffmpeg","-y","-v","error","-i",str(W),"-lavfi","showspectrumpic=s=1800x700:mode=combined:color=intensity:scale=log:stop=6000:legend=1",str(H/"spectrogram.png")])
print("RESULT:", "FAIL " + str(bad) if bad else "all checks pass"); sys.exit(bool(bad))
