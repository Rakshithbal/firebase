# R178 · "Wooden or steel door frames?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, large hatched sections, elevations and plans with callouts, one orange idea per scene, one slam |
| On-screen hook | WHERE IS IT GOING? |
| Duration | 27.85 s (voice 0.40 to 25.05 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R178_door_frames_michael.mp4` (12.1 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.67 | Wooden door frame, or steel? Look at where it's going. |
| L02 | 4.01 | 9.06 | Wood looks warm and is easy to work with, but needs care against termites and damp. |
| L03 | 9.46 | 13.87 | Steel doesn't feed termites, but it can rust if its coating is damaged. |
| L04 | 14.32 | 17.85 | For bathrooms, ask about frames made to handle water. |
| L05 | 18.15 | 22.17 | Ask your contractor what suits each door, and how it's held in the wall. |
| L06 | 22.67 | 25.05 | Save this before you order door frames. |

## 2. Caption

See `R178_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison (termites, damp, rust). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r178-door-frames/lines.json r178-door-frames/audio_michael r178-door-frames/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
