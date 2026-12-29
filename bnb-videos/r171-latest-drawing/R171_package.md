# R171 · "Which drawing is your site using?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): corkboard hook, taped sample papers and code-drawn site objects, typed captions, one orange idea per scene, one slam |
| On-screen hook | LATEST DRAWING ONLY. |
| Duration | 23.50 s (voice 0.40 to 20.71 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R171_latest_drawing_michael.mp4` (38.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.30 | Which drawing is your site using? The latest one? |
| L02 | 3.65 | 7.18 | Plans change. But the old print often stays on site. |
| L03 | 7.58 | 10.03 | Then a wall can go up where it used to be. |
| L04 | 10.48 | 15.27 | Ask your architect to put a date on every drawing, and take the old ones away. |
| L05 | 15.56 | 18.31 | Keep one set on site, and the same set with you. |
| L06 | 18.81 | 20.71 | Save this for your next site visit. |

## 2. Caption

See `R171_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r171-latest-drawing/lines.json r171-latest-drawing/audio_michael r171-latest-drawing/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
