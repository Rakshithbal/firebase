# R57 · "20x30 plot: here's a layout idea that works": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, plan drawings with no room sizes, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | 20×30: NO WASTED FLOOR. |
| Duration | 36.37 s (voice 0.40 to 33.57 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R57_20x30_plot_michael.mp4` (16.1 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 6.04 | A twenty by thirty plot. Small, but it can work. Here's the idea that matters most. |
| L02 | 6.39 | 9.66 | On a small plot, every corridor is wasted floor. |
| L03 | 10.06 | 14.60 | Keep the staircase and the bathrooms in one strip, so the rest stays open. |
| L04 | 15.05 | 19.56 | Give the living room and one bedroom the side with the most light and air. |
| L05 | 19.86 | 26.53 | Setback rules decide how much of the plot you can build on. Check them with your local authority first. |
| L06 | 27.03 | 31.21 | Then ask your architect to draw it to scale before anything is built. |
| L07 | 31.56 | 33.57 | Save this if you have a small plot. |

## 2. Caption

See `R57_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the layout advice | ☐ | |
| V2 | **[VERIFY]** (local authority) setbacks. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r57-20x30-plot/lines.json r57-20x30-plot/audio_michael r57-20x30-plot/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
