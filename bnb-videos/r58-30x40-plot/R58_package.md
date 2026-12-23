# R58 · "30x40 plot: the layout idea most families need": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, plan drawings with no room sizes, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | 30×40: STAIRCASE FIRST. |
| Duration | 33.93 s (voice 0.40 to 31.14 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R58_30x40_plot_michael.mp4` (14.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.94 | A thirty by forty plot, the size many families build on. Decide one thing first. |
| L02 | 6.29 | 9.62 | The staircase. Its position shapes every other room. |
| L03 | 10.02 | 14.79 | Keep the kitchen near the dining area, and the bathrooms close to the water lines. |
| L04 | 15.24 | 18.24 | Plan where the car goes before you fix the front wall. |
| L05 | 18.54 | 23.62 | Check setback and floor rules with your local authority before the plan is drawn. |
| L06 | 24.12 | 28.09 | And ask your architect to show the plan to scale, room by room. |
| L07 | 28.45 | 31.14 | Save this before you plan your thirty by forty. |

## 2. Caption

See `R58_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** layout advice | ☐ | |
| V2 | **[VERIFY]** (local authority) setback and floor rules. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r58-30x40-plot/lines.json r58-30x40-plot/audio_michael r58-30x40-plot/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
