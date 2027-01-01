# R199 · "Count boxes, not shovels": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | MEASURE EVERY BATCH. |
| Duration | 26.90 s (voice 0.40 to 24.09 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R199_measuring-box_michael.mp4` (12.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.40 | How much sand is one shovel? Nobody knows. |
| L02 | 3.75 | 8.70 | One is full, the next is half. So every batch of concrete comes out different. |
| L03 | 9.10 | 13.43 | A measuring box fixes that. Fill it, level the top, and empty it. |
| L04 | 13.88 | 17.12 | Now each batch gets the same sand and the same stone. |
| L05 | 17.42 | 21.57 | Ask your engineer for the number of boxes, and write it near the mixer. |
| L06 | 22.07 | 24.09 | Save this before the mixing starts. |

## 2. Caption

See `R199_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a measuring box gives a more even mix than shovels | ☐ | |
| V2 | **[VERIFY]** that the engineer gives the number of boxes. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r199-measuring-box/lines.json r199-measuring-box/audio_michael r199-measuring-box/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: shovel over a sand pile (hook), two shovels over three batches, one box in three steps (fill, level, empty), same-box grid, mixer with a board.
- No counts or proportions are shown. The board has blank lines and a pen scribble, and is labelled as a sample.
- L02: the three batches differ for illustration only; the layers are not a recommended mix.
