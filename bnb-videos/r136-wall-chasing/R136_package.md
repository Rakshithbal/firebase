# R136 · "Cutting a wall for wires? Mind the direction": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | UP AND DOWN, NOT ACROSS. |
| Duration | 27.03 s (voice 0.40 to 24.24 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R136_wall-chasing_michael.mp4` (11.5 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.58 | Cutting a wall for wires? The direction matters. |
| L02 | 3.92 | 8.28 | A long sideways cut can weaken a wall more than a short upright one. |
| L03 | 8.68 | 12.98 | So plan the wires to run up and down, from the ceiling or the floor. |
| L04 | 13.43 | 18.07 | Ask for a cutting machine, not a hammer. And leave columns and beams alone. |
| L05 | 18.37 | 21.58 | Ask your engineer how deep a cut your wall can take. |
| L06 | 22.08 | 24.24 | Save this before the wiring starts. |

## 2. Caption

See `R136_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that long horizontal cuts weaken a wall more | ☐ | |
| V2 | **[VERIFY]** that depth limits depend on the wall. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r136-wall-chasing/lines.json r136-wall-chasing/audio_michael r136-wall-chasing/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
