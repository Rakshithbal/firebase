# M01 — render on the PC (desktop-bjldh1s)

Everything below runs in `F:\Users\Dell-PC\Downloads\Desktop\bnb\bnb-kit-y10` (Git Bash). With `bnb\.claude\settings.local.json` = `bnb\bnb_render_allowlist.json`, none of it prompts.

## 0. Update the kit (once)
```
cd /f/Users/Dell-PC/Downloads/Desktop/bnb/bnb-kit-y10
git sparse-checkout add '/bnb-videos/m01/*' '/bnb-videos/blender/*'
git fetch -q --depth 1 origin ccr-9834b4be-twc5oq && git checkout -q -f FETCH_HEAD
cd bnb-videos && (python -m http.server 8790 --bind 127.0.0.1 > ../server.log 2>&1 &)
```

## 1. Table scenes (three.js), one part at a time — 4 renders in parallel
Each part is ~550–580 s. Split it into 4 chunks (e.g. part 1: 0–145, 145–290, 290–435, 435–end):
```
cd /f/Users/Dell-PC/Downloads/Desktop/bnb/bnb-kit-y10/bnb-videos/kit3d
GPU=1 HIGH_GPU=1 node render.mjs "http://127.0.0.1:8790/kit3d/m01/full.html?part=1" --from 0 --to 145 --frames m01_p1
```
Check: frames 0…N with none missing. Encode with the part's audio:
```
ffmpeg -y -framerate 30 -i m01_p1/f%05d.png -i ../m01/part1/audio_full.m4a -map 0:v -map 1:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart /f/Users/Dell-PC/Downloads/Desktop/bnb/M01/M01_part1_table.mp4
```
Expected: ~0.2–0.3 s/frame → ~17,000 frames per part → ~20–25 min per part with 4 in parallel.

## 2. Blender cinematic openers
See `bnb-videos/blender/README.md` (9 shots, ≤120-frame chunks, ~2–3 s/frame, ~1.6–2.4 h total). Output: `bnb\blender_m01\<name>\`. Check the first frames of each shot for haze, orange and the end grade before rendering all.

## 3. Assemble each part
Opener (Blender, 10–12 s) replaces the first `timing.open` seconds of the table render (the calm navy hold), then the table render continues to the end card:
```
ffmpeg -i opener.mp4 -ss <open> -i M01_partN_table.mp4 … concat (re-encode), audio from M01_partN_table.mp4 offset 0
```
(The audio already contains the opener lead-in silence/music, so keep the table file's audio for the whole part.)

## 4. Cuts
- 9 × ~9.5-min parts = the assembled parts.
- 3 acts = parts 1–3, 4–6, 7–9 joined.
- 90-min master = all 9 joined.
- 6-min cuts = 3 consecutive segments (segment boundaries from `m01/partN/timing.json` `secs`), with a short intro card + end card.
- Shorts: 9:16 crops of ~30 s beats (plan in each segment's **Shorts** list in `scripts/M01/part_N.md`).
