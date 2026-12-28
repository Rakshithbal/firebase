"""Review a Short: probe stills at each scene start (first frame) and each line end, plus a 16-frame contact sheet.
python review.py en S01  -> ../review/probes/<S>_probes.png, <S>_contact16.png, and a length check (planned vs actual)."""
import json, os, re, sys, subprocess, glob
lang, S = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__))
row = [l for l in open(os.path.join(H, '..', 'SCENES.md'), encoding='utf-8') if l.startswith(f'| {S} ')][0]
ids = [x.strip().rstrip('?*') for x in row.split('|')[4].split('·')]
mp4 = glob.glob(os.path.join(H, '..', 'shorts', lang, f'{S}_*.mp4'))[0]; OUT = os.path.join(H, '..', 'review', 'probes'); os.makedirs(OUT, exist_ok=True)
pts = []; t0 = 0.0; planned = 0.0
for sid in ids:
    T = json.load(open(os.path.join(H, f'scenes_{lang}', 'timing', f'{sid}.json'))); sc = T['scenes'][0]
    real = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(H, '..', 'scenes', lang, f'{sid}.mp4')], capture_output=True, text=True).stdout)
    pts.append((t0 + 0.02, f'{sid} start'))
    for w in sc['words']:
        if re.search(r'[.?!]$', w['w']): pts.append((t0 + w['e'] + 0.05, f'{sid} end "{w["w"]}"'))
    t0 += real; planned += T['total']
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout)
tmp = os.path.join(OUT, f'_{S}'); os.makedirs(tmp, exist_ok=True)
def grab(t, i, label, w=270):
    lab = label.replace("'", "").replace('"', '').replace(':', ' ')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{min(t, dur - 0.04):.3f}', '-i', mp4, '-frames:v', '1', '-vf',
                    f"scale={w}:-1,drawtext=text='{t:.2f}s {lab}':x=6:y=h-30:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.7", f'{tmp}/p{i:03d}.png'], check=True)
for i, (t, l) in enumerate(pts): grab(t, i, l)
cols = 8; rows = (len(pts) + cols - 1) // cols
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '1', '-i', f'{tmp}/p%03d.png', '-vf', f'tile={cols}x{rows}:padding=4:color=black', '-frames:v', '1', os.path.join(OUT, f'{S}_probes.png')], check=True)
for f in glob.glob(f'{tmp}/*'): os.remove(f)
for i in range(16): grab(0.3 + i * (dur - 0.6) / 15, i, f'{i+1}/16', 240)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', '1', '-i', f'{tmp}/p%03d.png', '-vf', 'tile=8x2:padding=4:color=black', '-frames:v', '1', os.path.join(OUT, f'{S}_contact16.png')], check=True)
for f in glob.glob(f'{tmp}/*'): os.remove(f)
os.rmdir(tmp)
r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', mp4, '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]; P = re.findall(r'Peak:\s+(-?[\d.]+)', r)[-1]
print(f'{S}: {len(pts)} probes; length {dur:.2f}s vs planned {planned:.2f}s (diff {dur-planned:+.2f}); {I} LUFS, TP {P} dBTP')
