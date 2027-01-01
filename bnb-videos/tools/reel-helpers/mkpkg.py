# usage: mkpkg.py <reel_dir> <R> <title> <style> <mp4> <series>   (reads lines/timing/out; VERIFY + caption from the scripts file)
import json, re, subprocess, sys, os
d, R, title, style, mp4, series = sys.argv[1:7]
sc = (open(os.path.join(d, '..', 'scripts', 'BNB_Reels_R22-R60_scripts.md')).read()+open(os.path.join(d, '..', 'scripts', 'BNB_Reels_R61-R120_scripts.md')).read()+'\n'+open(os.path.join(d, '..', 'scripts', 'BNB_Reels_R121-R180_scripts.md')).read()+'\n'+open(os.path.join(d, '..', 'scripts', 'BNB_Reels_R181-R240_scripts.md')).read())
SRC = 'BNB_Reels_R181-R240_scripts.md' if int(R[1:]) > 180 else 'BNB_Reels_R121-R180_scripts.md' if int(R[1:]) > 120 else 'BNB_Reels_R61-R120_scripts.md' if int(R[1:]) > 60 else 'BNB_Reels_R22-R60_scripts.md'
sec = re.search(r'## ' + R + r' ·.*?(?=\n## R|\Z)', sc, re.S).group(0)
cap = re.search(r'\*\*Caption:\*\* (.*)', sec).group(1).strip()
ver = re.search(r'\*\*\[VERIFY\]\*\* (.*)', sec).group(1).strip()
hook = re.search(r'\*\*On-screen hook:\*\* (.*)', sec).group(1).strip()
T = json.load(open(os.path.join(d, 'timing_michael.json')))
out = os.path.join(d, 'out', mp4)
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout)
m = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', out, '-af', 'ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', m)[-1]; P = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', m)[-1]
mb = os.path.getsize(out) / 1e6
k = cap.index(' #'); edu = '' if 'Education only' in cap else '\n\nEducation only. General guidance; check with ' + os.environ.get('REVIEWER', 'your engineer') + ' before you decide.'; open(os.path.join(d, f'{R}_caption.txt'), 'w').write(cap[:k].strip() + edu + '\n\n' + cap[k:].strip() + '\n')
rows = '\n'.join(f"| {l['id']} | {l['start']:.2f} | {l['end']:.2f} | {l['text']} |" for l in T['lines'])
items = [v.strip() for v in re.split(r' · ', re.sub(r'^\((.*?)\)\s*', '', ver))]
who = re.match(r'^\((.*?)\)', ver); who = who.group(1) if who else 'engineer'
vrows = '\n'.join(f'| V{i+1} | **[VERIFY]** {v} | ☐ | |' for i, v in enumerate(items))
vrows += f'\n| V{len(items)+1} | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |'
FILES = '`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`,' if os.path.exists(os.path.join(d, 'scene.py')) else '`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`,'
md = f"""# {R} · "{title}": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | {series} |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | {style} |
| On-screen hook | {hook} |
| Duration | {dur:.2f} s (voice 0.40 to {T['lines'][-1]['end']:.2f} s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/{mp4}` ({mb:.1f} MB): {I} LUFS integrated, peak {P} dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer ({who}) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/{SRC}`)

| Line | Start | End | Voiceover |
|---|---|---|---|
{rows}

## 2. Caption

See `{R}_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist ({who})

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
{vrows}

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

{FILES} `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py {os.path.basename(os.path.abspath(d))}/lines.json {os.path.basename(os.path.abspath(d))}/audio_michael {os.path.basename(os.path.abspath(d))}/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
"""
nf = os.path.join(d, 'notes.md')   # optional: reviewer notes, copied into the package
if os.path.exists(nf): md += '\n## Notes\n\n' + open(nf).read().strip() + '\n'
open(os.path.join(d, f'{R}_package.md'), 'w').write(md)
print(R, f'{dur:.2f}s', I, P)
