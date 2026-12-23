"""Assemble the 50 Shorts from the scene clips.
python assemble.py en [S01 S02 ...]   -> ../shorts/<lang>/<S>_<topic>.mp4 + <S>_caption.txt
- Video: scene clips joined in recipe order (QZ: B gets a "YES / NO ?" badge, C an "ANSWER" tag).
- Audio: the clips' voice+SFX, plus a light comedy music bed across the whole Short (it stops on stingers), mastered to -14 LUFS / TP <= -1.5."""
import json, os, re, sys, subprocess, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR
lang = sys.argv[1]; want = sys.argv[2:]
SC = os.path.join(HERE, '..', 'scenes', lang); OUT = os.path.join(HERE, '..', 'shorts', lang); TMP = os.path.join(HERE, f'_asm_{lang}')
os.makedirs(OUT, exist_ok=True); os.makedirs(TMP, exist_ok=True)
FONT = os.path.join(HERE, '..', '..', 'style-samples', 'fonts', 'Oswald.ttf')
rows = [l for l in open(os.path.join(HERE, '..', 'SCENES.md'), encoding='utf-8') if re.match(r'^\| S\d\d ', l)]
lines = json.load(open(os.path.join(HERE, f'lines_all_{lang}.json')))
def ff(*a): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
VENC = ['-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', '30']
def badge(src, dst, text, y, w, x=None):
    bx = f'(iw-{w})/2' if x is None else str(x); tx = '(w-tw)/2' if x is None else f'{x}+({w}-tw)/2'
    vf = (f"drawbox=x={bx}:y={y}:w={w}:h=96:color=white@0.95:t=fill,"
          f"drawtext=fontfile='{FONT}':text='{text}':fontsize=64:fontcolor=0x1b2533:x={tx}:y={y}+14")
    ff('-i', src, '-vf', vf, *VENC, '-c:a', 'copy', dst)
def music_bed(total, gaps, g_start):
    N = int(round(total * SR)); m = np.zeros((N, 2)); B = 60 / 112
    CH = [(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])]
    MEL = [72, 76, 79, 76, 74, 72, 69, 72, 72, 77, 76, 72, 71, 74, 79, 74]
    def add(x, at, g=1.0, pan=0.0):
        if x.ndim == 2:
            s = int(round(at * SR)); e = min(N, s + len(x)); m[s:e] += x[:e - s] * g
        else: A.add(m, x, at, g, pan)
    i = 0; t = 0.0
    while t < g_start + 0.2:
        if not any(a - 0.05 <= t < b + 0.1 for a, b in gaps):
            bass, ch = CH[(i // 8) % 4]
            if i % 2 == 0: add(A.bass_note(bass, B * 1.6, .55), t)
            if i % 2 == 1: [add(A.soft_pluck(mm, B * .9, .22), t, pan=p) for mm, p in zip(ch, (-.3, 0, .3))]
            add(A.soft_pluck(MEL[i % 16], B * .7, .30), t, pan=.15); add(A.shaker(.35), t + B / 2, pan=-.2)
            if i % 4 == 0: add(A.soft_kick(.5), t)
        i += 1; t = i * B / 2
    for mm in (60, 64, 67, 72): add(A.pad_voice(mm, max(1.0, total - g_start - .4), .3, 1.5), g_start + .2, .25)
    return m
def caption(S, topic, order, ids):
    T = topic.split(' ', 1); tid, name = T[0], T[1]; b, c, e = lines[f'{tid}-B'], lines[f'{tid}-C'], lines[f'{tid}-E']
    title = {'CL': f'{name}: the mistake to avoid', 'QZ': f'Quick quiz: would you do this? ({name})', 'CO': f'How did this happen? {name}'}[order]
    title = (title if len(title) <= 60 else title[:57].rstrip() + '…') + ' #Shorts'
    return f"""=== YOUTUBE SHORTS · {S} · {tid} · {order} ===
Title: {title}

Description:
"{b}"
{c}

What to do instead:
{e}

Save this. Send it to someone building a house.

General guidance for education only. Confirm details with your engineer.
BUYNBUILD (BNB): building better futures in Hubballi-Dharwad.

#HouseConstruction #HubballiDharwad #BUYNBUILD #HomeBuilding #ConstructionTips #Shorts

Scenes: {' · '.join(ids)}
"""
for r in rows:
    cells = [x.strip() for x in r.strip().strip('|').split('|')]; S, topic, order, seq = cells
    if want and S not in want: continue
    ids = [x.strip() for x in seq.split('·')]; clips = []
    for x in ids:
        sid = x.rstrip('?*'); src = os.path.join(SC, f'{sid}.mp4')
        if x.endswith('?'): dst = os.path.join(TMP, f'{sid}_quiz.mp4'); badge(src, dst, 'YES / NO ?', 1430, 420) if not os.path.exists(dst) else None; src = dst
        elif x.endswith('*'): dst = os.path.join(TMP, f'{sid}_answer.mp4'); badge(src, dst, 'ANSWER', 70, 300, 80) if not os.path.exists(dst) else None; src = dst
        clips.append((sid, src, dur(src)))
    lst = os.path.join(TMP, f'{S}.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for _, p, _ in clips))
    vid = os.path.join(TMP, f'{S}_v.mp4'); ff('-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', vid)
    va = os.path.join(TMP, f'{S}_a.wav'); ff('-i', vid, '-vn', '-ac', '1', '-ar', str(SR), '-c:a', 'pcm_s24le', va)
    total = sum(d for _, _, d in clips); starts = np.cumsum([0] + [d for _, _, d in clips])[:-1]
    gaps = [(s, s + d) for (sid, _, d), s in zip(clips, starts) if sid.startswith('D')]
    g_start = [s for (sid, _, _), s in zip(clips, starts) if sid.startswith('G')][0]
    mus = music_bed(total, gaps, g_start)
    mix = os.path.join(TMP, f'{S}_mix.wav'); A.master(va, mus, np.zeros_like(mus), mix, total, music_lu=-15, sfx_lu=-30, duck_db=7)
    name = re.sub(r'[^A-Za-z0-9]+', '_', topic.split(' ', 1)[1]).strip('_').lower()[:32]
    out = os.path.join(OUT, f'{S}_{topic.split()[0]}_{order}_{name}.mp4')
    ff('-i', vid, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', out)
    open(out.replace('.mp4', '_caption.txt'), 'w').write(caption(S, topic, order, ids))
    print(S, order, round(total, 2), os.path.basename(out))
