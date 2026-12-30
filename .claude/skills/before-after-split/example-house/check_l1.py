"""Checks: every joined frame (black, frozen, flicker, jumps), then how well the two sides line up."""
import json, sys, numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor as P
from split import line, T
N = round(T['dur'] * T['fps']); g = lambda d: (lambda i: cv2.resize(cv2.imread(f'out/{d}/f{i:04d}.png'), (270, 480), interpolation=cv2.INTER_AREA).astype(np.float32))
with P(6) as p: f = list(p.map(g('split'), range(N)))
D = lambda a, b: float(np.abs(f[a] - f[b]).mean()); m = [0] + [D(i, i - 1) for i in range(1, N)]
print(N, 'frames | black', [i for i in range(N) if f[i].mean() < 12], '| frozen', [i for i in range(1, N) if m[i] < .03])
print('flicker', [(i, round(m[i], 1)) for i in range(1, N - 1) if min(m[i], m[i+1]) > .8 and D(i-1, i+1) < .6 * min(m[i], m[i+1])]); print('jumps', [(i, round(m[i], 1)) for i in range(2, N - 1) if m[i] > 2 * max(m[i-1], m[i+1], .8)]); print('biggest frame change', max((round(x, 1), i) for i, x in enumerate(m)))
# side match: slide the edge picture of one side over the other (up to 14 px each way) and find where they agree best.
# 1 to 3 px is normal when the sun sits on opposite sides: it lights opposite edges of every joint (red channel shifts, blue does not).
# A made-up 4 px shift is measured too, to prove the method can see a mismatch.
R = 14; BOX = (60, 480, 1020, 1330)
def e(p):
    im = cv2.GaussianBlur(cv2.cvtColor(cv2.imread(p), cv2.COLOR_BGR2GRAY)[BOX[1]:BOX[3], BOX[0]:BOX[2]].astype(np.float32), (0, 0), 1.5)
    q = np.hypot(cv2.Sobel(im, 5, 1, 0), cv2.Sobel(im, 5, 0, 1)); q = q / (cv2.GaussianBlur(q, (0, 0), 25) + 4); return np.minimum(q, 4).astype(np.float32)
def peak(a, b):
    r = cv2.matchTemplate(b, a[R:-R, R:-R], cv2.TM_CCOEFF_NORMED); _, v, _, (x, y) = cv2.minMaxLoc(r); far = np.ones_like(r, bool); far[max(0, y-4):y+5, max(0, x-4):x+5] = False
    return x - R, y - R, v, float(r[far].max())
def sh(i): a, b = (e(f'out/{d}/f{i:04d}.png') for d in ('before', 'after')); return (i, *peak(a, b), *peak(a, np.roll(b, (3, 4), (0, 1)))[:2])
M = [i for i in range(0, N, 10) if line(i / T['fps']) * T['w'] > -60]
with P(4) as p: s = list(p.map(sh, M))
print('side shift px: worst', max(max(abs(q[1]), abs(q[2])) for q in s), 'over', len(s), 'frames | agreement', round(min(q[3] for q in s), 2), 'to', round(max(q[3] for q in s), 2), 'against next best', round(max(q[4] for q in s), 2))
print('made-up shift of (4, 3) read as', sorted({q[5:] for q in s})); print([(q[0], q[1], q[2], round(q[3], 2), round(q[4], 2)) for q in s][::4])
