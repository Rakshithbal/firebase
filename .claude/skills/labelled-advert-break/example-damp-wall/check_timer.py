"""Countdown check: reads the number out of the finished video by matching it to digits drawn at the right time, and compares with the clock."""
import json, math, subprocess as sp, sys
import numpy as np
T = json.load(open('timing.json')); v = sys.argv[1]; W, H, F = 1080, 1920, 30; a, b = round(T['break0'] * F), round(T['break1'] * F)
raw = sp.check_output(['ffmpeg', '-v', 'error', '-i', v, '-vf', f"select='between(n,{a-1},{b+9})',crop=70:70:709:299,format=gray", '-fps_mode', 'passthrough', '-f', 'rawvideo', '-']); f = np.frombuffer(raw, np.uint8).reshape(-1, 70, 70).astype(float)
ref = {k: f[1 + (6 - k) * F + 15] for k in range(6, 0, -1)}; ref[0] = f[1 + b - a + 3]; bad = []; changes = []; prev = None
for i in range(b - a + 8):
    x = f[1 + i]; want = max(0, math.ceil((b - a - i) / F - 1e-9)); got = min(ref, key=lambda k: np.abs(ref[k] - x).mean())
    if got != want and i > 5: bad.append((a + i, want, got))
    if got != prev and i > 5: changes.append((round((a + i) / F, 3), got)); prev = got
print('number shown changes at', changes); print('frames where the number is wrong:', bad)
