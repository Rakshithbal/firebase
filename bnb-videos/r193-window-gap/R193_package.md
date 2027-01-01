# R193 · "Rain comes in around the window": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | SEAL THE GAP. |
| Duration | 25.77 s (voice 0.40 to 22.97 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R193_window-gap_michael.mp4` (12.2 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (contractor or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.21 | The window is shut. So how is rain getting in? |
| L02 | 3.56 | 7.78 | Often it isn't the glass. It's the gap between the frame and the wall. |
| L03 | 8.18 | 11.36 | Filling it with only a little cement can leave cracks later. |
| L04 | 11.81 | 15.70 | Ask how the gap will be filled, and what seals the outside edge. |
| L05 | 16.00 | 20.22 | After fixing, spray water from outside and look for damp inside. |
| L06 | 20.72 | 22.97 | Save this before your windows are fixed. |

## 2. Caption

See `R193_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (contractor or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that the frame gap is a common leak point | ☐ | |
| V2 | **[VERIFY]** that a water spray is a fair check. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r193-window-gap/lines.json r193-window-gap/audio_michael r193-window-gap/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: inside elevation (hook), cut seen from above, close-up lens, parts sliding together, side cut with spray and lens.
- L03 shows only a thin plug of cement at the outside with a hollow behind it. L04 shows the gap filled through the full depth, with a seal on the outside edge. Neither material is named: the labels ask the question, as the script does.
- V1: please confirm the gap drawn on both sides of the frame is a fair picture of the leak point.
