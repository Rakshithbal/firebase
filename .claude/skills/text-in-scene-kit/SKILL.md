---
name: text-in-scene-kit
description: Four finished, renderable on-screen text styles where the words belong to the picture, built in Blender with sound - X6 a counter board in a real 3D place that climbs by one for every object that passes, X9 a comment box that types the keyword while a glowing hero reacts when it is sent, X12 words built into one 3D street as wall paint, bulb sign, bunting, roof letters and road marking, X15 a small white line over key words engraved in a copper plate. Use when the user wants one of these made from scratch in 3D or code, asks for a counter on a sign, a "comment WORD" ending, words painted or lit inside a place, or an engraved plate caption. For adding X6, X9, X12 or X15 to the user's own filmed clips, use the matching edit-x skill instead.
---

# Text in scene kit

Four vertical styles (1080x1920, 30 fps, 9.5 to 10.5 s) with their own sound. Everything is made by code: no footage, no downloads.

**Subject:** ask for it, or use a neutral one. Do not assume Buy n Build.

| Code | Use it for | Scene file | Words to change |
|---|---|---|---|
| X6 | one number people should remember | `x6_counter.py` | `START, GOAL, HEAD, PAYOFF` at the top |
| X9 | last 5 to 10 s: "comment WORD" | `x9_bloom.py` + `ui()` in `overlay.py` | `WORD`, `KEYS`, the `rise(...)` lines |
| X12 | a lyric, invitation or short line | `x12_street.py`, `tex.py` | painted words in `tex.py`; `SIGN, FLAGS, ROOF` |
| X15 | facts told over short shots | `x15_glass.py` + `X15` list in `overlay.py` | the `X15` list: shot, start, end, small line, key words |

Read the matching part of `references/recipes.md` first: timing, numbers and mistakes.

## Make one

1. Copy `kit/` to a work folder and work there.
2. Change words and subject. Painted words or digits changed? Run `python tex.py`.
3. Stills first, half size: `F:/blender.exe -b --factory-startup -P x6_counter.py -- --stills 0.5,4,9 --pct 50 --out out/x6`, then `python overlay.py X6 --still 0.5,4,9` for the finished look (`out/X6_0120.png` and so on). X15 also needs `--shot sand`, `fire` or `glass`, and writes to `out/x15_<shot>` by itself. Show the user, then delete these half-size frames before the full render.
4. Full render in the background: `bash render_all.sh X6`. It skips finished frames, so it can be stopped and restarted. **After any change to a scene, delete that scene's old frames first**, or old and new frames get mixed.
5. `python overlay.py X6`, `python sound.py X6`, `python check.py X6`. The result is `out/X6.mp4`.
   Then `python streaks.py X6` (thin marks that last one frame) and `python look.py X6 0.5,4,9` (contact sheet, `out/look_X6.jpg`).
6. Look at real frames at full size, above all every word. `check.py` cannot read spelling.

Needs Blender 5.x with an OptiX card, ffmpeg, and Python with numpy, scipy, cv2 and PIL. Set another Blender path with `BLENDER=...`.

## Times on an RTX 3050 Ti (4 GB)

One frame at full size takes 2 to 10 s. **Run one render at a time:** two at once was slower in total (12 s a frame each, against under 5 s alone). 24 samples looked the same as 40 in close crops.

## Rules

- Lettering inside x 65 to 1015 and y 220 to 1500, unless the word is part of the place and is read again in a wider view.
- Coloured light: keep emission strength near 1 to 3. Higher values turn red to pink and orange to cream.
- Looping particles (dust, petals): call `hide_wraps(...)` after keying them. Without it, motion blur draws the jump back to the start as a long streak for one frame. `streaks.py` finds these; fast real movement also shows up, so look at the frame.
- Sound events in `sound.py` repeat the picture times. Move both together.
- Real facts only on plates and counters. Invented numbers must be plainly fictional.
- X9: only promise what will really be sent. No app logos.
- The fonts in `kit/fonts` are open licence (Google Fonts).
