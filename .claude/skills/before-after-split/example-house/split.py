"""Joins the two passes along the moving line.
python split.py                      -> all frames into out/split
python split.py 0.0,2.9,9 out/st     -> stills (needs out/st0/sT.png and out/st1/sT.png)"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from concurrent.futures import ThreadPoolExecutor
T = json.load(open('timing.json')); W, H, FPS = T['w'], T['h'], T['fps']; K = T['line']; HY = 1150
def line(t):
    """Eased, never overshooting: smooth-step between keys (every key is a soft stop)."""
    for (a, x), (b, y) in zip(K, K[1:]):
        if t <= b:
            u = max(0, (t - a) / (b - a)); u = u*u*u*(u*(u*6-15)+10) if b - a > 1 else u*u*(3-2*u); return x + (y - x) * u
    return K[-1][1]
S = 3
def chip(txt, dark):
    f = ImageFont.truetype('C:/Windows/Fonts/Poppins-SemiBold.ttf', 50 * S); w = int(f.getlength(txt)); pw, ph = w + 60 * S, 88 * S
    im = Image.new('RGBA', (pw, ph)); d = ImageDraw.Draw(im); d.rounded_rectangle((0, 0, pw - 1, ph - 1), ph // 2, fill=(24, 26, 30, 205) if dark else (255, 246, 230, 240)); b = d.textbbox((0, 0), txt, font=f, anchor='lm'); d.text((30 * S, ph // 2 - (b[1] + b[3]) // 2), txt, font=f, anchor='lm', fill=(255, 255, 255, 255) if dark else (44, 32, 20, 255))
    return im.resize((pw // S, ph // S), Image.LANCZOS)
def knob():
    n = 104; im = Image.new('RGBA', (n * S, n * S)); d = ImageDraw.Draw(im); c = n * S // 2; r = 42 * S; d.ellipse((c - r, c - r, c + r, c + r), fill=(255, 255, 255, 255))
    for s in (-1, 1): d.line([(c + s * 11 * S, c - 13 * S), (c + s * 24 * S, c), (c + s * 11 * S, c + 13 * S)], fill=(52, 46, 40, 255), width=6 * S, joint='curve')
    return im.resize((n, n), Image.LANCZOS)
A, B, KN = chip('Before', True), chip('After', False), knob()
sh = Image.new('L', (160, 160)); ImageDraw.Draw(sh).ellipse((36, 40, 124, 128), fill=120); sh = sh.filter(ImageFilter.GaussianBlur(10)); KS = Image.merge('RGBA', [Image.new('L', sh.size)] * 3 + [sh])
def shift(im, fx):
    """sub-pixel horizontal move, so slow slides do not step"""
    a = np.asarray(im, np.float32); p = a.copy(); p[..., :3] *= a[..., 3:] / 255; p = np.pad(p, ((0, 0), (1, 1), (0, 0))); return p[:, 1:] * (1 - fx) + p[:, :-1] * fx
def over(img, im, x, y, k=1.):
    x0 = int(np.floor(x)); p = shift(im, x - x0) * k; h, w = p.shape[:2]; a, b = max(0, x0), min(W, x0 + w)
    if a >= b: return
    q = p[:, a - x0:b - x0]; y = int(round(y)); img[y:y+h, a:b] = img[y:y+h, a:b] * (1 - q[..., 3:] / 255) + q[..., :3]
X = np.arange(W, dtype=np.float32)
def frame(t, a, b):
    x = line(t) * W; cov = np.clip(X + 1 - x, 0, 1)[None, :, None]; out = b if a is None else a * (1 - cov) + b * cov
    if x < -60: return out
    d = np.abs(X + .5 - x); out = out * (1 - .30 * np.exp(-(d / 13) ** 2))[None, :, None]; ln = np.clip(3.5 - d + .5, 0, 1)[None, :, None]; out = out * (1 - ln) + 255 * ln
    over(out, KS, x - 80, HY - 80 + 2); over(out, KN, x - 52, HY - 52)
    l0, l1 = T['labels_out']; u = np.clip((t - l0) / (l1 - l0), 0, 1); k = 1 - u*u*(3-2*u)
    if k > 0: over(out, A, x - 34 - A.width, 300, k); over(out, B, x + 34, 300, k)
    return out
rd = lambda p: np.asarray(Image.open(p).convert('RGB'), np.float32)
def save(o, p): Image.fromarray(np.clip(o + .5, 0, 255).astype(np.uint8)).save(p, compress_level=1)
if __name__ == '__main__':
    if len(sys.argv) > 1:
        os.makedirs(sys.argv[2], exist_ok=True)
        for s in sys.argv[1].split(','): t = float(s); n = f's{t:.2f}.png'; save(frame(t, rd('out/st0/' + n), rd('out/st1/' + n)), f'{sys.argv[2]}/{n}')
    else:
        os.makedirs('out/split', exist_ok=True); N = round(T['dur'] * FPS)
        def go(i): n = f'f{i:04d}.png'; t = i / FPS; save(frame(t, rd('out/before/' + n) if line(t) * W > -60 else None, rd('out/after/' + n)), 'out/split/' + n)
        with ThreadPoolExecutor(5) as p: list(p.map(go, range(N)))
        print(N, 'frames; line leaves the picture at', next(i for i in range(N) if line(i / FPS) * W < -60) / FPS)
