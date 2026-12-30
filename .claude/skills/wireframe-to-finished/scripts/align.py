"""Proves that the two views line up: python align.py <folder with the line view alone> <folder with the finished view alone> <out.jpg>
Render them first:  node render.mjs --stills 4.8,6 --view wire --out out/aw   and   --view final --out out/af
Measures the shift between the edges of both pictures (0,0 = exact) and saves an overlay to look at."""
import sys, glob, os, numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G, gaussian_gradient_magnitude as E
a, b, o = sys.argv[1:4]; rows = []
for p in sorted(glob.glob(a + '/*.png')):
    w = np.asarray(Image.open(p).convert('L'), float); fi = Image.open(os.path.join(b, os.path.basename(p))).convert('RGB'); f = np.asarray(fi.convert('L'), float)
    x = E(w, 1.2); y = np.minimum(E(f, 1.2), 12); x -= G(x, 25); y -= G(y, 25); h = np.hanning(x.shape[0])[:, None] * np.hanning(x.shape[1])[None]; c = np.fft.ifft2(np.fft.fft2(x * h).conj() * np.fft.fft2(y * h)).real; r = 24; q = np.roll(np.roll(c, r, 0), r, 1)[:2 * r + 1, :2 * r + 1]; j, i = np.unravel_index(q.argmax(), q.shape)
    print(os.path.basename(p), 'shift x,y in pixels:', i - r, j - r); l = np.clip((w - 60) / 150, 0, 1)[..., None]; rows.append((np.asarray(fi) * .45 * (1 - l) + np.array([90, 255, 235]) * l).astype(np.uint8))
Image.fromarray(np.concatenate(rows, 1)).save(o, quality=92)
