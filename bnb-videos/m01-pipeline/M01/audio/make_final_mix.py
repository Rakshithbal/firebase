#!/usr/bin/env python3
"""M01 final mix for one part:  python make_final_mix.py N   (N = 1..9, or partN)

Reads   bnb-kit-y10/bnb-videos/m01/partN/{timing.json, audio_full.m4a}  (never modified)
        bnb-kit-y10/bnb-videos/kit3d/m01/chapters/sNN.js                 (on-screen events -> SFX cues)
        M01/audio/sfx/*.wav                                               (python make_sfx.py)
Writes  m01/partN/audio_final.m4a   (AAC 256k, 48 kHz, same sample count as audio_full.m4a)
        m01/partN/cues_final.json   (every placed sound: time, file, gain, pan, source line, + measurements)

Layers added on top of the narration track
  sfx   UI ticks / pops / highlight / stamp / number-land / snap / camera whoosh / mistake buzz (red) / fix chime (teal),
        placed from the chapter code on the narrator's word; opener whoosh-in, riser, soft impact at the dissolve;
        a dissolve tone at the end of each 6 s segment shot.                  ducked 3 dB under the voice
  amb   per-part site ambience (wind, birds, distant traffic, faint tools, rain in part 6) over the opener (0..open)
        and swelling around each segment start (6 s shot).                       ducked 9 dB under the voice
  music act pad (acts 1-3), on the same D-major chord grid as the bed already inside audio_full.m4a.   ducked 6 dB
  room  room tone, very low, table sections.
Master: gain to -14 LUFS, oversampled look-ahead limiter at -1.5 dBTP, then ffmpeg loudnorm two-pass (linear) to
-14 LUFS / -1.5 dBTP, AAC 256k. Checked after encoding: I = -14 +/- 0.5, TP <= -1.0, duration within 1 frame.

Voice options (for a later re-voice, e.g. ElevenLabs):
  --narration PATH   use another narration file instead of partN/audio_full.m4a (timing.json must match it)
  --dry              the narration is a dry voice stem (no bed inside): music is raised to the full bed level
  --out NAME         output file name in partN/ (default audio_final.m4a)
"""
import argparse, json, os, re, subprocess, sys, time
import numpy as np
from mixlib import (SR, SFX_DIR, db, todb, lp, hp, bp, add, env_lin, lufs, momentary, limit, decode, ffprobe_duration,
                    ebur128, write_wav, read_sfx, stereo)

BNB = r'F:\Users\Dell-PC\Downloads\Desktop\bnb'
M01P = os.path.join(BNB, r'bnb-kit-y10\bnb-videos\m01')
CHAP = os.path.join(BNB, r'bnb-kit-y10\bnb-videos\kit3d\m01\chapters')
HERE = os.path.dirname(os.path.abspath(__file__))

# ------------------------------------------------------------------ levels
# one-shots: target PEAK dBFS before mastering (files are normalised to -1 dBFS); the master moves everything by
# the same gain (usually < 1 dB), so these stay ~20 dB under the voice peaks.
PEAK = {'tick': -28, 'pop': -27, 'highlight': -29, 'stamp': -24, 'land': -24, 'snap': -33, 'whoosh': -33,
        'mistake': -27, 'fix': -27, 'whoosh_in': -26, 'riser': -22, 'impact': -18, 'dissolve': -28}
FILES = {'tick': ['ui_tick_1.wav', 'ui_tick_2.wav', 'ui_tick_3.wav'], 'pop': ['ui_pop_1.wav', 'ui_pop_2.wav'],
         'highlight': ['ui_highlight.wav'], 'stamp': ['ui_stamp.wav'], 'land': ['ui_land.wav'],
         'snap': ['ui_snap_1.wav', 'ui_snap_2.wav'], 'whoosh': ['whoosh_transition.wav'], 'mistake': ['mistake_buzz.wav'],
         'fix': ['fix_chime.wav'], 'whoosh_in': ['whoosh_in.wav'], 'riser': ['riser_4s.wav'], 'impact': ['impact_soft.wav'],
         'dissolve': ['dissolve_tone.wav']}
PRIO = {'mistake': 9, 'fix': 8, 'stamp': 7, 'land': 6, 'highlight': 5, 'pop': 4, 'tick': 3, 'snap': 2, 'whoosh': 1}
MINGAP = {'mistake': 2.0, 'fix': 2.0, 'stamp': 0.8, 'land': 0.7, 'highlight': 1.2, 'pop': 0.6, 'tick': 0.5, 'snap': 1.2, 'whoosh': 5.0}
GLOBAL_GAP = 0.3
# loops (files are -30 LUFS): absolute LUFS of the layer before ducking / mastering
AMB_OPEN = -29.0     # opener ambience, main layer (others are offsets below it)
AMB_SEG = -31.0       # segment-start swell
MUSIC_BED = -33.0     # act pad under the table (premixed narration already carries a bed at about -27 LUFS)
MUSIC_BED_DRY = -27.0 # with --dry (no bed in the narration)
MUSIC_OPEN_LIFT = 4.0 # dB extra over the opener
ROOM = -54.0
DUCK = {'sfx': 3.0, 'amb': 9.0, 'music': 6.0}
TARGET_I, TARGET_TP_LN = -14.0, -1.5

# per-part opener ambience (Blender opener moods): layer -> dB offset relative to AMB_OPEN
PRESET = {
    1: {'amb_wind.wav': 0, 'amb_cc0_birds_day.wav': -2, 'amb_birds_synth.wav': -7, 'amb_traffic_far.wav': -9},            # dawn, empty plot
    2: {'amb_wind.wav': -1, 'amb_cc0_birds_day.wav': -3, 'amb_traffic_far.wav': -6, 'amb_tools_far.wav': -14},            # morning survey, breeze
    3: {'amb_cc0_birds_day.wav': -2, 'amb_traffic_far.wav': -5, 'amb_wind.wav': -4, 'amb_tools_far.wav': -11},           # late morning, approvals
    4: {'amb_tools_far.wav': -3, 'amb_traffic_far.wav': -5, 'amb_wind.wav': -5, 'amb_cc0_birds_day.wav': -7},            # site setup
    5: {'amb_tools_far.wav': -4, 'amb_wind.wav': -3, 'amb_cc0_birds_day.wav': -6, 'amb_traffic_far.wav': -7},            # footings, low sun
    6: {'amb_rain_light.wav': 0, 'amb_wind.wav': -2, 'amb_traffic_far.wav': -9, 'amb_cc0_birds_day.wav': -11},           # slab, rain rolls in
    7: {'amb_tools_far.wav': -3, 'amb_traffic_far.wav': -4, 'amb_cc0_birds_day.wav': -7, 'amb_wind.wav': -6},            # brick shell, afternoon
    8: {'amb_cc0_birds_day.wav': -2, 'amb_wind.wav': -4, 'amb_traffic_far.wav': -6, 'amb_tools_far.wav': -10},           # golden hour, finishes
    9: {'amb_cc0_birds_dusk.wav': 0, 'amb_traffic_far.wav': -6, 'amb_wind.wav': -7},                                     # dusk finale
}


# ------------------------------------------------------------------ chapter parsing
def make_tl(T):
    Ls = {l['id']: l for l in T['lines']}
    nrm = lambda s: re.sub(r"[^a-z0-9']", '', str(s).lower())
    def need(i):
        if i not in Ls: raise KeyError(i)
        return Ls[i]
    def word(i, w=None, nth=0):
        if w is None: return need(i)['start']
        ws = [x for x in need(i)['words'] if nrm(x['w']) == nrm(w)]
        return ws[min(int(nth), len(ws) - 1)]['s'] if ws else need(i)['start']
    def word_end(i, w, nth=0):
        ws = [x for x in need(i)['words'] if nrm(x['w']) == nrm(w)]
        return ws[min(int(nth), len(ws) - 1)]['e'] if ws else need(i)['end']
    return {'at': word, 'tl_start': lambda i: need(i)['start'], 'tl_end': lambda i: need(i)['end'], 'tl_word': word,
            'tl_wordEnd': word_end, 'max': max, 'min': min}


SAFE = re.compile(r"^[\w\s\.\+\-\*/\(\),\[\]'\"]*$")


def js2py(e):
    e = e.strip()
    e = e.replace('Math.max', 'max').replace('Math.min', 'min').replace('tl.start', 'tl_start').replace('tl.end', 'tl_end')
    e = e.replace('tl.wordEnd', 'tl_wordEnd').replace('tl.word', 'tl_word')
    e = re.sub(r'\bfrom\b', '_from', e)
    e = re.sub(r'\b([A-Za-z_]\w*)\.([A-Za-z_]\w*)\b', r'\1__\2', e)
    return e


def ev(e, ns):
    if not e or not SAFE.match(e): return None
    try:
        v = eval(js2py(e), {'__builtins__': {}}, ns)
    except Exception:
        return None
    return v


def grab(src, p):
    """expression starting at p, up to a top-level , ; ) ] } or newline"""
    d = 0; i = p; q = None
    while i < len(src):
        c = src[i]
        if q:
            if c == q: q = None
        elif c in '\'"`': q = c
        elif c in '([{': d += 1
        elif c in ')]}':
            if d == 0: break
            d -= 1
        elif d == 0 and c in ',;\n': break
        i += 1
    return src[p:i]


def split_args(s):
    out, d, cur, q = [], 0, '', None
    for c in s:
        if q:
            cur += c
            if c == q: q = None
            continue
        if c in '\'"`': q = c
        elif c in '([{': d += 1
        elif c in ')]}': d -= 1
        if c == ',' and d == 0: out.append(cur.strip()); cur = ''
        else: cur += c
    if cur.strip(): out.append(cur.strip())
    return out


def call_text(line, p):
    """text between the '(' at p and its matching ')'"""
    d = 0; q = None
    for i in range(p, len(line)):
        c = line[i]
        if q:
            if c == q: q = None
            continue
        if c in '\'"`': q = c
        elif c == '(': d += 1
        elif c == ')':
            d -= 1
            if d == 0: return line[p + 1:i]
    return line[p + 1:]


def collect_vars(src, base):
    ns = dict(base); ns.update({'i': 0, 'k': 0, 'j': 0, 'n': 0})
    for _ in range(3):
        for m in re.finditer(r'(?<![\w.$])([A-Za-z_]\w*)\s*=(?![=>])', src):
            name = m.group(1)
            if name in ('t', 'tt', 'u', 'a', 'o', 'i', 'k'): continue
            e = grab(src, m.end()).strip()
            if e.startswith('{'):
                body = e[1:e.rfind('}')] if '}' in e else e[1:]
                for item in split_args(body):
                    mm = re.match(r'([A-Za-z_]\w*)\s*:\s*(.+)$', item, re.S)
                    if mm:
                        v = ev(mm.group(2), ns)
                        if isinstance(v, (int, float)): ns[name + '__' + mm.group(1)] = float(v)
            elif e.startswith('['):
                body = e[1:e.rfind(']')] if ']' in e else e[1:]
                vals = [ev(x, ns) for x in split_args(body)]
                if vals and all(isinstance(v, (int, float, str)) for v in vals): ns[name] = vals
            else:
                v = ev(e, ns)
                if isinstance(v, (int, float)) and not isinstance(v, bool): ns[name] = float(v)
    return ns


def first_time(text, ns, fns=('vis', 'prog')):
    for m in re.finditer(r'\b(%s)\(\s*t\w*\s*,' % '|'.join(fns), text):
        v = ev(grab(text, m.end()).strip(), ns)
        if isinstance(v, (int, float)): return float(v), m.group(1)
    return None, None


NUMRE = re.compile(r"'[^']*(\d|₹|%)[^']*'")


def parse_chapter(path, T, n):
    src = open(path, encoding='utf-8').read(); base = make_tl(T)
    lines_n = [l for l in T['lines'] if int(l['sec']) == n]
    if not lines_n: return [], []
    base['_from'] = lines_n[0]['start'] - 0.4; base['to'] = T['endcard']
    ns = collect_vars(src, base); ev_out = []; keys = []; fname = os.path.basename(path)
    for ln, line in enumerate(src.split('\n'), 1):
        s = line.strip()
        if s.startswith('//'): continue
        low = line.lower(); is_stamp = 'stamp' in low; is_count = 'count' in low
        line_t, _ = first_time(line, ns)
        def push(tm, typ, how):
            if isinstance(tm, (int, float)) and not isinstance(tm, bool): ev_out.append({'t': round(tm, 3), 'type': typ, 'src': '%s:%d' % (fname, ln), 'how': how})
        for m in re.finditer(r'env\.ring\(', line):
            a = split_args(call_text(line, m.end() - 1))
            tm = ev(a[2], ns) if len(a) > 2 else None; col = a[3] if len(a) > 3 else ''
            typ = 'fix' if 'teal' in col else 'mistake' if 'red' in col else 'highlight'
            push(tm if isinstance(tm, (int, float)) else line_t, typ, 'ring')
        for m in re.finditer(r'env\.(tick|cross)\(', line):
            ct = call_text(line, m.end() - 1); tm, _ = first_time(ct, ns); tm = tm if tm is not None else line_t
            if m.group(1) == 'cross': push(tm, 'mistake', 'cross')
            else: push(tm, 'mistake' if 'COL.red' in ct else 'fix' if ('teal' in ct or len(split_args(ct)) < 5) else 'tick', 'tick')
        for m in re.finditer(r'env\.chip\(', line):
            ct = call_text(line, m.end() - 1); tm, _ = first_time(ct, ns); tm = tm if tm is not None else line_t
            a = split_args(ct); txt = a[0] if a else ''
            typ = 'fix' if "kind: 'teal'" in ct else 'mistake' if "kind: 'red'" in ct else 'land' if NUMRE.search(txt) else 'pop'
            push(tm, typ, 'chip')
        for m in re.finditer(r'(?<![\w.])(?:L|env\.leader)\(', line):
            ct = call_text(line, m.end() - 1); tm, _ = first_time(ct, ns); tm = tm if tm is not None else line_t
            strs = re.findall(r"'[^']*'", ct)
            typ = 'mistake' if 'COL.red' in ct else 'land' if any(NUMRE.match(x) for x in strs) else 'tick'
            push(tm, typ, 'leader')
        for m in re.finditer(r'(?<![\w.])pop\(', line):
            if re.match(r'\s*\(\s*o\s*,\s*t\s*,\s*t0', line[m.end() - 1:]): continue       # the helper definition
            a = split_args(call_text(line, m.end() - 1))
            tm = ev(a[2], ns) if len(a) > 2 else None
            if isinstance(tm, (int, float)): push(tm, 'stamp' if is_stamp else 'snap', 'pop')
        if (is_stamp or is_count) and line_t is not None and not re.search(r'(?<![\w.])pop\(', line):
            push(first_time(line, ns, ('prog',))[0], 'stamp' if is_stamp else 'land', 'prog')
        for m in re.finditer(r'(?<![\w.])(K|KT)\(', line):
            a = split_args(call_text(line, m.end() - 1))
            if not a: continue
            tm = ev(a[0], ns); prm = ' '.join(a[1:])
            if not isinstance(tm, (int, float)): continue
            g = lambda k: (lambda mm: float(mm.group(1)) if mm else None)(re.search(r'\b%s:\s*(-?[\d.]+)' % k, prm))
            dxm = re.search(r'\bdx:\s*([^,}]+)', prm)
            keys.append({'t': float(tm), 'dist': g('dist'), 'yaw': g('yaw'), 'pitch': g('pitch'), 'dx': dxm.group(1).strip() if dxm else None,
                         'src': '%s:%d' % (fname, ln)})
    return ev_out, keys


def camera_whooshes(keys):
    out = []; keys = sorted(keys, key=lambda k: k['t'])
    for A, B in zip(keys, keys[1:]):
        gap = B['t'] - A['t']
        if gap < 0.5: continue
        big = False
        if A['dist'] is not None and B['dist'] is not None and abs(B['dist'] - A['dist']) >= 8: big = True
        if A['yaw'] is not None and B['yaw'] is not None and abs(B['yaw'] - A['yaw']) >= 10: big = True
        try:
            if A['dx'] is not None and B['dx'] is not None and abs(float(B['dx']) - float(A['dx'])) >= 3: big = True
        except ValueError:
            pass
        if big:
            glide = min(max(gap, 1.2), 4.0)
            out.append({'t': round(B['t'] - glide / 2 - 0.65, 3), 'type': 'whoosh', 'src': B['src'], 'how': 'camera glide %.1fs' % glide})
    return out


def thin(events, zones):
    """drop cues inside cinematic zones, merge near-duplicates (keep priority), enforce per-type and global gaps"""
    evs = [e for e in events if not any(a <= e['t'] <= b for a, b in zones)]
    evs.sort(key=lambda e: (e['t'], -PRIO[e['type']]))
    merged = []
    for e in evs:
        if merged and e['t'] - merged[-1]['t'] < 0.25 and e['type'] != 'whoosh' and merged[-1]['type'] != 'whoosh':
            if PRIO[e['type']] > PRIO[merged[-1]['type']]: merged[-1] = e
            continue
        merged.append(e)
    kept = []
    for e in sorted(merged, key=lambda e: (-PRIO[e['type']], e['t'])):   # high priority claims time first
        if any(abs(e['t'] - k['t']) < MINGAP[e['type']] for k in kept if k['type'] == e['type']): continue
        if e['type'] != 'whoosh' and any(abs(e['t'] - k['t']) < GLOBAL_GAP for k in kept if k['type'] != 'whoosh'): continue
        kept.append(e)
    return sorted(kept, key=lambda e: e['t'])


# ------------------------------------------------------------------ voice gate / ducking
def voice_gate(T, N):
    fps = 100; nf = int(N / SR * fps) + 2; g = np.zeros(nf)
    for l in T['lines']:
        g[max(0, int((l['start'] - .05) * fps)): int((l['end'] + .1) * fps)] = 1.0
    from scipy.ndimage import maximum_filter1d, minimum_filter1d
    g = minimum_filter1d(maximum_filter1d(g, 45), 45)                     # bridge gaps < 0.45 s
    a, r = np.exp(-1 / (.05 * fps)), np.exp(-1 / (.5 * fps)); out = np.zeros(nf); e = 0.0
    for i, x in enumerate(g):
        c = a if x > e else r; e = c * e + (1 - c) * x; out[i] = e
    return np.interp(np.arange(N) / SR * fps, np.arange(nf), out)       # 0..1 per sample


def loop_into(buf, x, start, end, gain_db, env_pts=None, offset=0.0):
    """tile a loop x over [start, end) seconds with gain and an optional envelope [(t_abs, v), ...]"""
    x = stereo(x); s, e = max(0, int(start * SR)), min(len(buf), int(end * SR))
    if e <= s: return
    L = len(x); o = int(offset * SR) % L; idx = (np.arange(s, e) - s + o) % L
    seg = x[idx] * db(gain_db)
    if env_pts: seg *= env_lin(e - s, [(t - start, v) for t, v in env_pts])[:, None]
    buf[s:e] += seg.astype(buf.dtype)


# ------------------------------------------------------------------ main
def main():
    ap = argparse.ArgumentParser(); ap.add_argument('part'); ap.add_argument('--narration'); ap.add_argument('--dry', action='store_true')
    ap.add_argument('--out', default='audio_final.m4a'); args = ap.parse_args()
    t0 = time.time(); n = int(re.sub(r'\D', '', args.part)); P = os.path.join(M01P, 'part%d' % n)
    T = json.load(open(os.path.join(P, 'timing.json'))); OPEN = float(T['open']); END = float(T['endcard'])
    secs = sorted((int(k), float(v)) for k, v in T['secs'].items()); act = (n - 1) // 3 + 1
    narr_path = args.narration or os.path.join(P, 'audio_full.m4a')
    out_path = os.path.join(P, args.out); assert os.path.abspath(out_path) != os.path.abspath(narr_path)
    V = decode(narr_path); N = len(V); DUR = N / SR
    print('part %d: %d samples (%.3f s), open %.1f, segments %s, act %d' % (n, N, DUR, OPEN, [s for s, _ in secs], act))

    gate = voice_gate(T, N)
    SFX = np.zeros((N, 2), np.float32); AMB = np.zeros((N, 2), np.float32); MUS = np.zeros((N, 2), np.float32); RM = np.zeros((N, 2), np.float32)
    cache = {}
    def snd(f):
        if f not in cache: cache[f] = read_sfx(f)
        return cache[f]
    cues = []; rr = np.random.default_rng(n)
    def place(typ, tm, src, how, pan=None, var=None):
        files = FILES[typ]; f = files[var % len(files)] if var is not None else files[int(rr.integers(len(files)))]
        x = snd(f); pk = float(np.abs(x).max()); gdb = PEAK[typ] - todb(pk)
        p = float(rr.uniform(-.2, .2)) if pan is None else pan
        add(SFX, x, tm, gdb, p)
        cues.append({'t': round(tm, 3), 'type': typ, 'file': f, 'gain_db': round(float(gdb), 2), 'peak_dbfs_premaster': PEAK[typ],
                     'pan': round(p, 2), 'bus': 'sfx', 'src': src, 'how': how})

    # ---- cinematic: opener
    place('whoosh_in', 0.0, 'opener', 'whoosh into the opener', 0.0)
    rz = snd('riser_4s.wav'); place('riser', OPEN - len(rz) / SR - 0.02, 'opener', 'riser into the dissolve', 0.0)
    place('impact', OPEN - 0.02, 'opener', 'soft impact at the dissolve to the table', 0.0)
    layers = []
    open_env = [(0, 0), (1.6, 1), (OPEN - .4, 1), (OPEN + .5, .45), (OPEN + 2.6, 0)]
    for f, off in PRESET[n].items():
        g = AMB_OPEN + off - (-30.0)
        loop_into(AMB, snd(f), 0, OPEN + 2.7, g, open_env, offset=7.3 * n)
        layers.append({'bus': 'amb', 'file': f, 'start': 0, 'end': round(OPEN + 2.7, 2), 'lufs_premaster': AMB_OPEN + off, 'env': open_env, 'why': 'opener ambience'})
    # ---- cinematic: segment shots (6 s at each segment start after the first; the opener covers the first)
    zones = [(0, OPEN + 0.3), (END - 0.2, 1e9)]
    for k, (sec, s0) in enumerate(secs):
        if k == 0: continue
        zones.append((s0 - 0.6, s0 + 6.3)); seg_env = [(s0 - 1.4, 0), (s0 - .3, 1), (s0 + 6.0, 1), (s0 + 7.6, 0)]
        for f, off in PRESET[n].items():
            loop_into(AMB, snd(f), s0 - 1.4, s0 + 7.6, AMB_SEG + off + 30.0, seg_env, offset=11.9 * sec)
            layers.append({'bus': 'amb', 'file': f, 'start': round(s0 - 1.4, 2), 'end': round(s0 + 7.6, 2), 'lufs_premaster': AMB_SEG + off,
                           'env': [(round(a, 2), b) for a, b in seg_env], 'why': 'segment S%02d shot ambience' % sec})
        place('dissolve', s0 + 6.0 - 0.08, 'segment S%02d' % sec, 'tone at the 6 s shot dissolve', 0.0)

    # ---- chapter cues
    raw = []; nkeys = 0
    for sec, _ in secs:
        path = os.path.join(CHAP, 's%02d.js' % sec)
        if not os.path.exists(path): print('  missing', path); continue
        e, keys = parse_chapter(path, T, sec); raw += e; raw += camera_whooshes(keys); nkeys += len(keys)
    raw = [e for e in raw if 0 <= e['t'] <= END]
    kept = thin(raw, zones)
    from collections import Counter
    print('  chapter events: %d raw (%d camera keys) -> %d cues %s' % (len(raw), nkeys, len(kept), dict(Counter(e['type'] for e in kept))))
    for e in kept: place(e['type'], e['t'], e['src'], e['how'])

    # ---- music bed: act pad, tiled on the chord grid from t=0
    pad = snd('pad_act%d.wav' % act); kit = json.load(open(os.path.join(SFX_DIR, 'kit.json'))); Lx = kit['_grid']['pad_loop_seconds']
    bed = MUSIC_BED_DRY if args.dry else MUSIC_BED
    m_env = [(0, 0), (2.0, db(MUSIC_OPEN_LIFT)), (OPEN, db(MUSIC_OPEN_LIFT)), (OPEN + 3, 1), (END, 1), (min(DUR, END + 2.2), 0), (DUR, 0)]
    k = 0
    while k * Lx < DUR:
        s = int(round(k * Lx * SR)); e = min(N, s + len(pad)); MUS[s:e] += (pad[:e - s] * db(bed + 30.0)).astype(np.float32); k += 1
    MUS *= env_lin(N, m_env)[:, None].astype(np.float32)
    layers.append({'bus': 'music', 'file': 'pad_act%d.wav' % act, 'start': 0, 'end': round(min(DUR, END + 2.2), 2), 'lufs_premaster': bed,
                   'env_db': [(a, round(float(todb(max(v, 1e-6))), 1)) for a, v in m_env], 'why': 'act %d music bed, loop %.3f s on the 84 bpm grid' % (act, Lx)})
    loop_into(RM, snd('room_tone.wav'), OPEN, END, ROOM + 30.0, [(OPEN, 0), (OPEN + 2, 1), (END - 1, 1), (END, 0)])
    layers.append({'bus': 'room', 'file': 'room_tone.wav', 'start': OPEN, 'end': END, 'lufs_premaster': ROOM, 'why': 'room tone'})

    # ---- ducking + sum
    for buf, bus in ((SFX, 'sfx'), (AMB, 'amb'), (MUS, 'music')):
        buf *= db(-DUCK[bus] * gate)[:, None].astype(np.float32)
    ADD = SFX + AMB + MUS + RM
    MIX = V.astype(np.float64) + ADD
    pre_I = lufs(MIX); g = TARGET_I - pre_I; MIX *= db(g)
    MIX, gr = limit(MIX, TARGET_TP_LN - 0.5); print('  pre-master %.2f LUFS, gain %+.2f dB, limiter max GR %.2f dB' % (pre_I, g, gr))
    # the output carries exactly the container duration of the narration file (its decoded length can be a few samples longer)
    d_full = ffprobe_duration(narr_path); N_out = int(round(d_full * SR))
    if N_out > len(MIX): MIX = np.concatenate([MIX, np.zeros((N_out - len(MIX), 2))])
    tmp = os.path.join(P, '_mix_tmp.wav'); tmp2 = os.path.join(P, '_mix_tmp_ln.wav'); write_wav(tmp, MIX[:N_out], 'FLOAT'); del MIX

    # ---- loudnorm two-pass (to a WAV, then AAC: loudnorm inside the AAC chain breaks the MP4 edit-list duration)
    ln = 'loudnorm=I=%.1f:TP=%.1f:LRA=20' % (TARGET_I, TARGET_TP_LN)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', tmp, '-af', ln + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m1 = json.loads(r[r.rfind('{'):r.rfind('}') + 1])
    tp_target = TARGET_TP_LN
    for attempt in range(3):
        ln2 = ('loudnorm=I=%.1f:TP=%.1f:LRA=20:measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s:linear=true:print_format=json'
               % (TARGET_I, tp_target, m1['input_i'], m1['input_tp'], m1['input_lra'], m1['input_thresh'], m1['target_offset']))
        r2 = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-y', '-i', tmp, '-af', ln2 + ',aresample=48000', '-c:a', 'pcm_f32le', '-ar', '48000',
                             '-ac', '2', tmp2], capture_output=True, text=True).stderr
        m2 = json.loads(r2[r2.rfind('{'):r2.rfind('}') + 1])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp2, '-af', 'atrim=end_sample=%d' % N_out, '-c:a', 'aac', '-b:a', '256k', '-ar', '48000',
                        '-ac', '2', '-movflags', '+faststart', out_path], check=True)
        meas = ebur128(out_path)
        if meas['TP'] <= -1.0 and abs(meas['I'] - TARGET_I) <= 0.5: break
        tp_target -= 0.5; print('  retry: measured', meas)
    os.remove(tmp); os.remove(tmp2)

    # ---- checks
    d_final = ffprobe_duration(out_path)
    Y = decode(out_path); n_final = len(Y); del Y
    frame = 1 / float(T.get('fps', 30))
    checks = {'duration_audio_full_s': d_full, 'duration_audio_final_s': d_final, 'duration_diff_ms': round((d_final - d_full) * 1000, 2),
              'samples_audio_full_decoded': N, 'samples_audio_final_decoded': n_final,
              'duration_ok_within_1_frame': abs(d_final - d_full) <= frame and abs(n_final - N) <= frame * SR,
              'lufs_I': meas['I'], 'true_peak_dbtp': meas['TP'], 'LRA': meas['LRA'], 'loudnorm_type': m2.get('normalization_type'),
              'lufs_ok': abs(meas['I'] - TARGET_I) <= 0.5, 'tp_ok': meas['TP'] <= -1.0}

    # ---- listen-check by analysis (stems at the same master gain)
    sp = gate > 0.5; band = lambda x: bp(x.astype(np.float64).mean(1), 300, 3400)
    vb, ab = band(V), band(ADD)
    def rms_db(x, msk): return float(10 * np.log10(np.mean(x[msk] ** 2) + 1e-20))
    hop = SR // 10; nfr = N // hop
    vf = 10 * np.log10(np.add.reduceat(vb[:nfr * hop] ** 2, np.arange(0, nfr * hop, hop)) / hop + 1e-20)
    af = 10 * np.log10(np.add.reduceat(ab[:nfr * hop] ** 2, np.arange(0, nfr * hop, hop)) / hop + 1e-20)
    spf = sp[:nfr * hop:hop]; spf = spf & (vf > np.median(vf[spf]) - 15)     # voiced frames (not the word gaps inside the gate)
    marg = (vf - af)[spf]
    Vm, Sm = momentary(V), momentary(SFX)
    cue_marg = []
    for c in cues:
        if c['type'] in ('whoosh_in', 'riser', 'impact'): continue
        i = int(c['t'] * 10)
        if 0 <= i < len(Sm): cue_marg.append(float(np.max(Vm[max(0, i - 3):i + 5]) - np.max(Sm[max(0, i - 1):i + 6])))
    analysis = {
        'note': 'narration = audio_full.m4a as delivered (voice + its original bed); added = all new layers after ducking. Band 300-3400 Hz.',
        'speech_band_narration_minus_added_db': round(rms_db(vb, sp) - rms_db(ab, sp), 2),
        'speech_frames_narration_dominant_by_10db_pct': round(100 * float(np.mean(marg >= 10)), 1),
        'speech_frames_margin_db_p5_p50': [round(float(np.percentile(marg, 5)), 1), round(float(np.percentile(marg, 50)), 1)],
        'lufs_premaster': {'narration': round(lufs(V), 2), 'added_total': round(lufs(ADD), 2), 'sfx_bus': round(lufs(SFX), 2),
                           'amb_bus': round(lufs(AMB), 2), 'music_bus': round(lufs(MUS), 2), 'mix': round(pre_I, 2)},
        'ui_cue_loudness_below_voice_db_median_min': [round(float(np.median(cue_marg)), 1), round(float(np.min(cue_marg)), 1)] if cue_marg else None,
        'opener_lufs_premaster': {'narration_track_0_open': round(lufs(V[:int(OPEN * SR)]), 2), 'added_0_open': round(lufs(ADD[:int(OPEN * SR)]), 2)},
    }
    sheet = {'part': n, 'act': act, 'made': time.strftime('%Y-%m-%d %H:%M'), 'narration': narr_path, 'output': out_path,
             'dry_voice_mode': bool(args.dry), 'timing': {'open': OPEN, 'secs': dict((str(a), b) for a, b in secs), 'endcard': END, 'total': T['total']},
             'cinematic_zones': [[round(a, 3), round(b, 3)] for a, b in zones if b < 1e8],
             'levels': {'peak_dbfs_premaster': PEAK, 'amb_open_lufs': AMB_OPEN, 'amb_seg_lufs': AMB_SEG, 'music_bed_lufs': bed,
                        'room_lufs': ROOM, 'duck_db': DUCK, 'master': {'pre_gain_db': round(g, 2), 'limiter_gr_db': round(gr, 2),
                        'loudnorm_pass1': m1, 'loudnorm_pass2': m2}},
             'checks': checks, 'analysis': analysis, 'layers': layers, 'cues': sorted(cues, key=lambda c: c['t'])}
    json.dump(sheet, open(os.path.join(P, 'cues_final.json'), 'w'), indent=1, default=float)
    print('  ->', out_path); print('  checks', json.dumps(checks)); print('  analysis', json.dumps(analysis)); print('  %.0f s' % (time.time() - t0))


if __name__ == '__main__':
    main()
