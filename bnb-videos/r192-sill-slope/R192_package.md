# R192 · "Which way does your window sill slope?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; sill section, two-fault pair, slope close-up, view from the room, test-then-fit section |
| On-screen hook | SLOPE IT OUT. |
| Duration | 26.03 s (voice 0.40 to 23.24 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R192_sill-slope_michael.mp4` (10.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.65 | Rain sits on your window sill. Which way will it go? |
| L02 | 4.00 | 8.56 | If the sill is flat, or slopes inside, water can creep into the wall. |
| L03 | 8.96 | 12.39 | A small slope to the outside sends it away from the room. |
| L04 | 12.84 | 15.68 | To check, pour a little water on the sill and watch it. |
| L05 | 15.98 | 20.59 | Do this before the window is fixed, and ask for a fix if it runs inside. |
| L06 | 21.09 | 23.24 | Save this before your windows go in. |

## 2. Caption

See `R192_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a sill should slope to the outside | ☐ | |
| V2 | **[VERIFY]** that a flat or inward slope can let water into the wall. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r192-sill-slope/lines.json r192-sill-slope/audio_michael r192-sill-slope/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: section through the sill (hook), flat and inward pair, close-up of the right slope, view from the room with the water test, section with the window waiting.
- Outside is on the left in every section. The right sill falls to the outside (V1).
- "Groove under the edge" in L03 is a common detail drawn under the outer edge. It is not in the script, so please confirm it can stay.
- The slope and the damp patch are exaggerated so they can be seen.
- The slam lands on "which" (L01), so the arrows stay on screen long enough to read.
