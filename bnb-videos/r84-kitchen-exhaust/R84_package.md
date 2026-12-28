# R84 · "Plan the kitchen exhaust before the walls go up": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R65 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | PLAN THE EXHAUST. |
| Duration | 27.03 s (voice 0.40 to 24.24 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R84_kitchen_exhaust_michael.mp4` (21.0 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.12 | Where will your kitchen smoke go? |
| L02 | 2.47 | 7.66 | A chimney or exhaust fan needs an opening to the outside, and a power point. |
| L03 | 8.06 | 12.96 | Planned early, it's a neat hole in the wall. Later, it means breaking tiles. |
| L04 | 13.41 | 18.14 | Mark where the stove goes, and keep the outlet on an outside wall above it. |
| L05 | 18.44 | 21.63 | Tell your contractor before the kitchen walls are plastered. |
| L06 | 22.13 | 24.24 | Save this before you plan your kitchen. |

## 2. Caption

See `R84_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r84-kitchen-exhaust/lines.json r84-kitchen-exhaust/audio_michael r84-kitchen-exhaust/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The exhaust fan is shown as a small margin sketch, an alternative to the chimney; it is not fitted into the wall drawing.
- The power point is drawn to the side of the stove. Its exact position is for the electrician to decide; no sizes or heights are shown.
