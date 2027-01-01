# R181 · "Is your house layout square?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; plan, site perspective, right-and-wrong pair, ground section |
| On-screen hook | MEASURE THE DIAGONALS. |
| Duration | 25.79 s (voice 0.40 to 22.99 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R181_square-layout_michael.mp4` (11.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.03 | The lines on your plot look straight. But are the corners square? |
| L02 | 4.38 | 8.35 | Before digging, the house is marked on the ground with pegs and string. |
| L03 | 8.75 | 13.02 | Take a rectangle. Measure corner to corner, one way, then the other way. |
| L04 | 13.47 | 16.64 | If the two lengths don't match, the corners aren't square. |
| L05 | 16.94 | 20.95 | Ask your engineer to check and correct it before the digging starts. |
| L06 | 21.45 | 22.99 | Save this for marking day. |

## 2. Caption

See `R181_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that equal diagonals show square corners on a rectangle, once the opposite sides are also equal | ☐ | |
| V2 | **[VERIFY]** that the layout is checked before digging. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r181-square-layout/lines.json r181-square-layout/audio_michael r181-square-layout/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: plan (hook), perspective of the marked plot, plan with two tapes, not-square / square pair, plan above a ground section.
- L03: both diagonals run corner to corner and the two bars under the plan are the same length, because the shape drawn is a true rectangle.
- L04: the bars are drawn from the real diagonal lengths of each shape. The not-square shape has equal opposite sides, so only its corners are wrong.
- L05 shows pegs being moved to correct the shape, under the engineer's check. The trenches are dashed because the digging has not started.
