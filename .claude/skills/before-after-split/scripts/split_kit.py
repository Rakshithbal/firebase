"""Before/after split for any subject.  Two inputs in, one finished vertical video out.

  python split_kit.py BEFORE AFTER --out name.mp4 [--labels Before After] [--preset story|short|tease] [--dur 11.5]
                      [--turn] [--align] [--push 1.06] [--handle .60] [--accent #FFF6E6] [--sound auto|none|file.wav]
                      [--before-sound a.wav] [--after-sound b.wav] [--stills 0,3,9]

BEFORE / AFTER can each be a video, a photo, or a folder of frames (f0000.png ...). Both are fitted to 1080x1920 the same way.
--turn   the line lies flat and moves up/down (use it for tall subjects; "before" is on top)
--align  photos shot by hand: finds shared details and bends "before" onto "after" so edges meet at the line
--push   slow shared zoom, so two still photos still feel filmed
"""
import argparse, glob, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from concurrent.futures import ThreadPoolExecutor
W, H, FPS = 1080, 1920, 30
# line place over time, both 0..1. 0.5 = middle; below 0 = the "after" fills the picture. Every key is a soft stop.
PRESETS = {
  'story': [[0, .50], [.078, .52], [.217, .735], [.287, .74], [.496, .262], [.565, .258], [.670, .47], [.70, .475], [.804, -.05]],   # look at both sides, then reveal (8-14 s)
  'short': [[0, .50], [.12, .56], [.30, .56], [.44, .40], [.55, .40], [.64, .50], [.68, .50], [.80, -.05]],                                # small nudges, quick reveal (3-6 s)
  'tease': [[0, 1.05], [.10, 1.05], [.34, .62], [.46, .60], [.60, .30], [.70, .33], [.86, -.05]] }                                       # starts all "before" (5-9 s)
class Line:
    def __init__(s, keys, dur): s.k = [[a * dur, b] for a, b in keys]; s.end = s.k[-1][0]; s.go = s.k[-2][0]
    def at(s, t):
        for (a, x), (b, y) in zip(s.k, s.k[1:]):
            if t <= b: u = max(0, (t - a) / (b - a)); u = u*u*u*(u*(u*6-15)+10) if b - a > 1 else u*u*(3-2*u); return x + (y - x) * u
        return s.k[-1][1]
def font(px):
    for f in ('Poppins-SemiBold.ttf', 'seguisb.ttf', 'arialbd.ttf'):
        try: return ImageFont.truetype(f if os.path.exists(f) else 'C:/Windows/Fonts/' + f, px)
        except OSError: pass
    return ImageFont.load_default(px)
def fit(im):
    k = max(W / im.width, H / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); x, y = (im.width - W) // 2, (im.height - H) // 2; return im.crop((x, y, x + W, y + H))
class Source:
    """Frames by number. A photo repeats; a video or folder holds its last frame if it is shorter than the film."""
    def __init__(s, p, n):
        s.still = None; s.p = None; s.files = None; s.last = None; s.i = -1
        if os.path.isdir(p): s.files = sorted(glob.glob(p + '/*.png') + glob.glob(p + '/*.jpg')); s.n = len(s.files)
        elif p.lower().endswith(('.png', '.jpg', '.jpeg', '.webp', '.bmp')): s.still = np.asarray(fit(Image.open(p).convert('RGB')), np.float32)
        else: s.p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'fps={FPS},scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H}', '-frames:v', str(n), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    def next(s):
        s.i += 1
        if s.still is not None: return s.still
        if s.files: return np.asarray(fit(Image.open(s.files[min(s.i, s.n - 1)]).convert('RGB')), np.float32)
        b = s.p.stdout.read(W * H * 3)
        if len(b) == W * H * 3: s.last = np.frombuffer(b, np.uint8).reshape(H, W, 3).astype(np.float32)
        if s.last is None: sys.exit('could not read a video input')
        return s.last
def align(a, b):
    import cv2
    g = [cv2.cvtColor(x.astype(np.uint8), cv2.COLOR_RGB2GRAY) for x in (a, b)]; o = cv2.SIFT_create(6000); (k0, d0), (k1, d1) = (o.detectAndCompute(x, None) for x in g)
    m = [p for p, q in cv2.BFMatcher().knnMatch(d0, d1, k=2) if p.distance < .75 * q.distance]
    if len(m) < 25: sys.exit(f'--align: only {len(m)} shared details found; the two pictures differ too much. Shoot from the same spot or line them up by hand.')
    M, ok = cv2.findHomography(np.float32([k0[p.queryIdx].pt for p in m]), np.float32([k1[p.trainIdx].pt for p in m]), cv2.RANSAC, 4); n = int(ok.sum())
    q = np.float32([k0[p.queryIdx].pt for p in m])[ok.ravel() > 0]; r = np.float32([k1[p.trainIdx].pt for p in m])[ok.ravel() > 0]; e = np.linalg.norm(cv2.perspectiveTransform(q[None], M)[0] - r, axis=1)
    if n < 20: sys.exit(f'--align: only {n} details agree; not safe to use.')
    k = 1.   # zoom both a little if bending left an empty border
    full = cv2.warpPerspective(np.ones((H, W), np.uint8), M, (W, H))
    while k < 1.4:
        cw, ch = int(W / k / 2) - 2, int(H / k / 2) - 2
        if full[H//2-ch:H//2+ch, W//2-cw:W//2+cw].all(): break
        k += .01
    if k >= 1.4: sys.exit('--align: the two pictures overlap too little.')
    print(f'aligned on {n} shared details, average miss {e.mean():.1f} px, both zoomed {k:.2f}x'); return (lambda x: cv2.warpPerspective(x, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)), k
def hexc(s): s = s.lstrip('#'); return tuple(int(s[i:i+2], 16) for i in (0, 2, 4))
class Look:
    def __init__(s, labels, accent, turn, handle):
        q = 3; s.turn, s.hy = turn, handle; s.a, s.b = s.chip(labels[0], (24, 26, 30, 205), (255, 255, 255, 255)), s.chip(labels[1], hexc(accent) + (242,), (40, 30, 20, 255) if sum(hexc(accent)) > 380 else (255, 255, 255, 255))
        n = 104; c = n * q // 2; r = 42 * q; im = Image.new('RGBA', (n * q, n * q)); d = ImageDraw.Draw(im); d.ellipse((c - r, c - r, c + r, c + r), fill=(255,) * 4)
        for g in (-1, 1): d.line([(c + g * 11 * q, c - 13 * q), (c + g * 24 * q, c), (c + g * 11 * q, c + 13 * q)], fill=(52, 46, 40, 255), width=6 * q, joint='curve')
        s.k = (im.rotate(90) if turn else im).resize((n, n), Image.LANCZOS); m = Image.new('L', (160, 160)); ImageDraw.Draw(m).ellipse((36, 40, 124, 128), fill=120); s.sh = Image.merge('RGBA', [Image.new('L', m.size)] * 3 + [m.filter(ImageFilter.GaussianBlur(10))])
    @staticmethod
    def chip(txt, bg, fg):
        q = 3; f = font(50 * q); pw, ph = int(f.getlength(txt)) + 60 * q, 88 * q; im = Image.new('RGBA', (pw, ph)); d = ImageDraw.Draw(im); d.rounded_rectangle((0, 0, pw - 1, ph - 1), ph // 2, fill=bg); b = d.textbbox((0, 0), txt, font=f, anchor='lm'); d.text((30 * q, ph // 2 - (b[1] + b[3]) // 2), txt, font=f, anchor='lm', fill=fg); return im.resize((pw // q, ph // q), Image.LANCZOS)
    @staticmethod
    def over(img, im, x, y, k=1.):
        """sub-pixel in both directions, so slow slides glide instead of stepping"""
        x0, y0 = int(np.floor(x)), int(np.floor(y)); fx, fy = x - x0, y - y0; p = np.asarray(im, np.float32).copy(); p[..., :3] *= p[..., 3:] / 255; p = np.pad(p, ((1, 1), (1, 1), (0, 0)))
        p = p[:, 1:] * (1 - fx) + p[:, :-1] * fx; p = (p[1:] * (1 - fy) + p[:-1] * fy) * k; h, w = p.shape[:2]; a, b, c, d = max(0, x0), min(W, x0 + w), max(0, y0), min(H, y0 + h)
        if a < b and c < d: q = p[c - y0:d - y0, a - x0:b - x0]; img[c:d, a:b] = img[c:d, a:b] * (1 - q[..., 3:] / 255) + q[..., :3]
    def frame(s, a, b, x, fade):
        L = H if s.turn else W; p = x * L
        if p < -60: return b
        X = np.arange(L, dtype=np.float32); sh = (lambda v: v[:, None, None]) if s.turn else (lambda v: v[None, :, None]); c = sh(np.clip(X + 1 - p, 0, 1)); o = a * (1 - c) + b * c
        d = np.abs(X + .5 - p); o *= sh(1 - .30 * np.exp(-(d / 13) ** 2)); ln = sh(np.clip(4 - d, 0, 1)); o = o * (1 - ln) + 255 * ln; cx, cy = (W * s.hy, p) if s.turn else (p, H * s.hy)
        s.over(o, s.sh, cx - 80, cy - 78); s.over(o, s.k, cx - 52, cy - 52)
        if fade > 0:
            if s.turn: s.over(o, s.a, 70, p - 34 - s.a.height, fade); s.over(o, s.b, 70, p + 34, fade)
            else: s.over(o, s.a, p - 34 - s.a.width, 300, fade); s.over(o, s.b, p + 34, 300, fade)
        return o
def zoom(im, k):
    if abs(k - 1) < 1e-5: return im
    import cv2; return cv2.warpAffine(im, np.float32([[k, 0, W / 2 * (1 - k)], [0, k, H / 2 * (1 - k)]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def main():
    p = argparse.ArgumentParser(); p.add_argument('before'); p.add_argument('after'); p.add_argument('--out', default='split.mp4'); p.add_argument('--labels', nargs=2, default=['Before', 'After']); p.add_argument('--preset', default='story', choices=PRESETS); p.add_argument('--keys', help='own line keys as JSON, times 0..1'); p.add_argument('--dur', type=float, default=11.5)
    p.add_argument('--turn', action='store_true'); p.add_argument('--align', action='store_true'); p.add_argument('--push', type=float, default=1.); p.add_argument('--handle', type=float, default=.60); p.add_argument('--accent', default='#FFF6E6'); p.add_argument('--sound', default='auto'); p.add_argument('--before-sound'); p.add_argument('--after-sound'); p.add_argument('--stills'); o = p.parse_args()
    for t in o.labels:
        if len(t.split()) > 2 or len(t) > 12: sys.exit(f'label "{t}" is too long: two short words at most, 12 letters')
    ln = Line(json.loads(o.keys) if o.keys else PRESETS[o.preset], o.dur); N = round(o.dur * FPS); look = Look(o.labels, o.accent, o.turn, o.handle); A, B = Source(o.before, N), Source(o.after, N); warp = None; z = 1.; want = {round(float(x) * FPS) for x in o.stills.split(',')} if o.stills else None; stem = os.path.splitext(o.out)[0]
    def fade(t): u = np.clip((t - (ln.go - .05)) / .35, 0, 1); f = 1 - u*u*(3-2*u); w = max(look.a.width, look.b.width) + 60; x = ln.at(t) * (H if o.turn else W); L = H if o.turn else W; m = 130 if o.turn else w; return float(f * np.clip(min(x - m * .75, L - m * .75 - x) / (m * .25), 0, 1))
    def job(i, a, b):
        t = i / FPS; k = z * (1 + (o.push - 1) * i / N); r = look.frame(zoom(a, k), zoom(b, k), ln.at(t), fade(t)); return np.clip(r + .5, 0, 255).astype(np.uint8)
    enc = None
    if not want:
        snd = None if o.sound == 'none' else o.sound
        if o.sound == 'auto': from split_sound import make; snd = stem + '_sound.wav'; make(snd, ln, o.dur, o.before_sound, o.after_sound)
        c = '-color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart'.split()
        enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-'] + (['-i', snd, '-c:a', 'aac', '-b:a', '256k', '-t', str(o.dur)] if snd else []) + ['-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-maxrate', '18M', '-bufsize', '36M'] + c + [o.out], stdin=subprocess.PIPE)
    with ThreadPoolExecutor(4) as ex:
        q = []
        def drain():
            i, f = q.pop(0); r = f.result()
            if want: Image.fromarray(r).save(f'{stem}_{i / FPS:.2f}.png')
            else: enc.stdin.write(r.tobytes())
        for i in range(N):
            a, b = A.next(), B.next()
            if o.align and warp is None: warp, z = align(a, b)
            if want and i not in want: continue
            q.append((i, ex.submit(job, i, warp(a) if warp else a, b)))
            if len(q) > 6: drain()
        while q: drain()
    for s in (A, B):
        if s.p: s.p.stdout.close(); s.p.wait()
    if enc: enc.stdin.close(); enc.wait(); print('ready:', o.out, f'| "after" fills the picture at {ln.end:.1f} s of {o.dur} s')
if __name__ == '__main__': main()
