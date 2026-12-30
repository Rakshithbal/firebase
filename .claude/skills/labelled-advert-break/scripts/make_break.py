"""P9 from any two clips:  python make_break.py my_break.json
Story plays to stop_at, freezes and darkens, the advert plays under an honest label with a live countdown, then the story goes on from the same frame.
Needs ffmpeg, numpy and Pillow. Paths in the JSON are relative to the JSON file. Nothing is downloaded."""
import json, math, os, subprocess as sp, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.io import wavfile

W, H, FPS, SR = 1080, 1920, 30, 48000
cfg_path = os.path.abspath(sys.argv[1]); base = os.path.dirname(cfg_path); C = json.load(open(cfg_path, encoding="utf8")); P = lambda p: p if os.path.isabs(p) else os.path.join(base, p)
def dur(p): return float(sp.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]))
story, advert = P(C["story"]), P(C["advert"]); LEN, OFF = C.get("break_seconds", 6), C.get("advert_from", 0)
if LEN != int(LEN) or LEN < 2: sys.exit("break_seconds must be a whole number, 2 or more, so the countdown is true")
nS = round(C["stop_at"] * FPS); nH = round(C.get("hold_seconds", .4) * FPS); nB = int(LEN) * FPS; dS = dur(story)
if C["stop_at"] >= dS - 1: sys.exit(f"stop_at is too close to the end: the story is {dS:.1f} s long and must still pay off")
if dur(advert) - OFF < LEN - .05: sys.exit(f"The advert has only {dur(advert) - OFF:.1f} s from that point; the break needs {LEN} s")
nR = 8; T0 = nS + nH; T1 = T0 + nB  # frames: the break is [T0, T1), the story starts again at T1 and rests nR frames
FIT = f"fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},setsar=1"
def frames(path, start=0, n=None):
    q = sp.Popen(["ffmpeg", "-v", "error", "-ss", str(start), "-i", path, "-vf", FIT, "-an", *(["-frames:v", str(n)] if n else []), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=sp.PIPE)
    while True:
        b = q.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    q.stdout.close(); q.wait()
def font(size, bold=True):
    for f in (C.get("font"), "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/seguisb.ttf", "C:/Windows/Fonts/arialbd.ttf"):
        if f and os.path.exists(f): return ImageFont.truetype(f, size)
    sys.exit("No font found: set \"font\" in the JSON to a .ttf file")
F1, F2, F3 = font(46), font(38, False), font(58); ACC = C.get("accent", "#FF8A1E"); TOP, BOT = C.get("label_top", "Advert break"), C.get("label_bottom", "Story returns in")
LW = max(420, int(max(F1.getlength(TOP), F2.getlength(BOT))) + 36 + 170); LH = 132
if LW > 900: sys.exit("The label words are too long: keep each line under about 28 letters")
def label(left):
    """left = seconds until the story is back. The number is rounded up, the ring is exact."""
    k = 3; im = Image.new("RGBA", (LW * k, LH * k)); d = ImageDraw.Draw(im); d.rounded_rectangle((0, 0, LW * k - 1, LH * k - 1), 30 * k, fill=(17, 20, 26, 238)); cx, cy, r = (LW - 76) * k, LH * k // 2, 48 * k; box = (cx - r, cy - r, cx + r, cy + r)
    d.arc(box, 0, 360, fill=(255, 255, 255, 50), width=9 * k)
    if left > 0: d.arc(box, -90, -90 + 360 * left / LEN, fill=ACC, width=9 * k)
    im = im.resize((LW, LH), Image.LANCZOS); d = ImageDraw.Draw(im); d.text((36, 60), TOP, font=F1, fill=ACC, anchor="ls"); d.text((36, 108), BOT, font=F2, fill="white", anchor="ls"); d.text((LW - 76, LH // 2 + 1), str(math.ceil(left - 1e-6)), font=F3, fill="white", anchor="mm"); return im
def put_label(f, n):
    a = min(1, (n - T0 - round(C.get("label_after", 0) * FPS) + 1) / 6) if n < T1 else 1 - max(0, n - T1 - nR) / 6
    if a <= 0: return f
    a = 1 - (1 - a) ** 3; im = label(max(0, (T1 - n) / FPS)); im.putalpha(im.getchannel("A").point(lambda v: int(v * a))); y = 268 - int((1 - a) * 36); g = Image.fromarray(f); g.paste(im, ((W - LW) // 2, y), im); return np.asarray(g)
sm = lambda x: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, x)))
def dim(f, k):
    if k <= 0: return f
    x = f.astype(np.float32); g = x @ np.array([.2126, .7152, .0722], np.float32); return np.clip((x + (g[..., None] - x) * .5 * k) * (1 - .45 * k), 0, 255).astype(np.uint8)
tmp = tempfile.mkdtemp(prefix="p9_"); vid = os.path.join(tmp, "v.mp4"); enc = sp.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", vid], stdin=sp.PIPE)
n = 0
def out(f):
    global n; enc.stdin.write(f.tobytes()); n += 1
S = frames(story); last = None
for _ in range(nS): last = next(S); out(last)
for i in range(nH): out(dim(last, sm((i + 1) / 7)))
for f in frames(advert, OFF, nB): out(put_label(f, n))
while n < T1: out(put_label(f, n))                       # one frame short after resampling: repeat it
for i in range(nR): out(put_label(dim(last, 1 - sm((i + 1) / nR)), n))
for f in S: out(put_label(f, n))
enc.stdin.close(); enc.wait(); N = n
# ---- sound: story / silence / advert / story
def pcm(p, ss=0):
    try: b = sp.check_output(["ffmpeg", "-v", "error", "-ss", str(ss), "-i", p, "-vn", "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], stderr=sp.DEVNULL)
    except sp.CalledProcessError: b = b""
    return np.frombuffer(b, np.float32).reshape(-1, 2).copy()
at = lambda k: round(k * SR / FPS); m = np.zeros((at(N), 2), np.float32); a = pcm(story); b = pcm(advert, OFF)[:at(nB)]; rms = lambda x: float(np.sqrt(np.mean(x ** 2) + 1e-12)) if len(x) else 1e-6
def lay(x, k, fi, fo): 
    x = x[:max(0, len(m) - at(k))].copy()
    if not len(x): return
    i, o = min(int(fi * SR), len(x)), min(int(fo * SR), len(x)); x[:i] *= np.linspace(0, 1, i)[:, None]; x[len(x) - o:] *= np.linspace(1, 0, o)[:, None]; m[at(k):at(k) + len(x)] += x
if rms(b) > 1e-4 and rms(a[:at(nS)]) > 1e-4: b *= min(4, 1.12 * rms(a[:at(nS)]) / rms(b))    # the break is a little louder than the story, never quieter
lay(a[:at(nS)], 0, 0, .012); lay(b, T0, .01, .02); lay(a[at(nS):], T1 + nR, .12, .05)
if C.get("ticks", True):
    t = np.arange(int(.05 * SR)) / SR; tick = (np.sin(2 * np.pi * 1900 * t) * np.exp(-t / .007) + .6 * np.sin(2 * np.pi * 820 * t) * np.exp(-t / .01)).astype(np.float32); g = .35 * max(rms(a), .03)
    for s in range(int(LEN)): i = at(T0 + s * FPS); m[i:i + len(t)] += (tick * g * (1 if s < LEN - 3 else 1.7))[:, None]
wav = os.path.join(tmp, "a.wav"); wavfile.write(wav, SR, m); r = sp.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "loudnorm=I=-14.5:TP=-2.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr; J = json.loads(r[r.rindex("{"):r.rindex("}") + 1]); silent = J["input_i"] == "-inf"
ln = "anull" if silent else f"loudnorm=I=-14.5:TP=-2.5:LRA=11:measured_I={J['input_i']}:measured_TP={J['input_tp']}:measured_LRA={J['input_lra']}:measured_thresh={J['input_thresh']}:offset={J['target_offset']}:linear=true"
dst = P(C.get("out", "break.mp4")); sp.check_call(["ffmpeg", "-v", "error", "-y", "-i", vid, "-i", wav, "-c:v", "copy", "-af", ln, "-ar", str(SR), "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", dst])
for f in (vid, wav): os.remove(f)
os.rmdir(tmp); print(f"{dst}\n{N / FPS:.2f} s | story stops {nS / FPS:.2f} | break {T0 / FPS:.2f} to {T1 / FPS:.2f} | story moves again {(T1 + nR) / FPS:.2f}")
