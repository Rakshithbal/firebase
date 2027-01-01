# R195 · "The terrace corner that leaks": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | ROUND THE CORNER. |
| Duration | 26.87 s (voice 0.40 to 24.07 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R195_terrace-corner_michael.mp4` (12.3 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.71 | Terraces often leak here, where the floor meets the wall. |
| L02 | 4.06 | 8.37 | Two surfaces meet at a sharp corner, and a thin crack can open there. |
| L03 | 8.77 | 12.19 | So masons fill that corner with a smooth, rounded edge. |
| L04 | 12.63 | 17.31 | Waterproofing can then go over the curve and up the wall, without a sharp bend. |
| L05 | 17.61 | 20.99 | Ask for it before the waterproofing starts, on every side. |
| L06 | 21.49 | 24.07 | Save this before your terrace is waterproofed. |

## 2. Caption

See `R195_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that the floor-to-wall corner is a common leak point | ☐ | |
| V2 | **[VERIFY]** that a rounded edge helps the waterproofing. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r195-terrace-corner/lines.json r195-terrace-corner/audio_michael r195-terrace-corner/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: cut-away terrace in 3D view (hook), section, corner pulled out in depth, wrong-and-right pair, terrace plan.
- L03: the rounded fill is a hollow (concave) curve in the corner where the floor meets the wall.
- L05: the rounded edge is shown along all parapet sides and along the stair room walls, with a break at the stair door. Please confirm.
