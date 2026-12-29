# R138 · "Measure your door frame corner to corner": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | CORNER TO CORNER. |
| Duration | 25.20 s (voice 0.40 to 22.41 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R138_door-frame_michael.mp4` (11.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or carpenter) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.14 | A door that sticks can start with a crooked frame. |
| L02 | 3.49 | 7.39 | First, check that the frame stands straight, with a plumb or a level. |
| L03 | 7.79 | 11.62 | Then measure corner to corner, both ways. The two should match. |
| L04 | 12.07 | 15.42 | Check it before the frame is fixed, and once again after. |
| L05 | 15.72 | 19.48 | If it's off, ask your contractor to set it right before the plaster. |
| L06 | 19.98 | 22.41 | Save this before your door frames go in. |

## 2. Caption

See `R138_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or carpenter)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that matching diagonals show a square frame. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r138-door-frame/lines.json r138-door-frame/audio_michael r138-door-frame/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
