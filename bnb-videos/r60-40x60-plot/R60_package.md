# R60 · "40x60 plot: don't waste the extra space": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, plan drawings with no room sizes, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | SPACE ≠ BIG ROOMS. |
| Duration | 36.03 s (voice 0.40 to 33.23 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R60_40x60_plot_michael.mp4` (15.7 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.55 | A forty by sixty plot. More space, and more ways to waste it. |
| L02 | 4.90 | 9.58 | Bigger rooms aren't always better. They cost more to build, light and maintain. |
| L03 | 9.98 | 16.27 | Use the extra space where it changes daily life: light, air, storage and an open area. |
| L04 | 16.72 | 21.88 | Plan the garden, parking and any future extension together, not one at a time. |
| L05 | 22.18 | 26.34 | Check setback and coverage rules with your local authority first. |
| L06 | 26.84 | 30.58 | Then ask your architect to show you how each room will be used. |
| L07 | 30.93 | 33.23 | Save this before you plan a large plot. |

## 2. Caption

See `R60_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** layout advice | ☐ | |
| V2 | **[VERIFY]** (local authority) setback and coverage rules. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r60-40x60-plot/lines.json r60-40x60-plot/audio_michael r60-40x60-plot/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
