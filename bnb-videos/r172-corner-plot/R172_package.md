# R172 · "Is a corner plot better?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | CORNER PLOT? CHECK THIS. |
| Duration | 29.53 s (voice 0.40 to 26.75 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R172_corner_plot_michael.mp4` (13.4 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect or local authority) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.16 | "Is a corner plot better?" It can be. Check two things first. |
| L02 | 4.51 | 9.28 | Two open sides can mean more light, more air, and more choice for the gate. |
| L03 | 9.68 | 14.32 | But you may have to leave space along both roads, so the house can get smaller. |
| L04 | 14.77 | 18.21 | And two roads can bring more noise and more compound wall. |
| L05 | 18.51 | 23.17 | Check that plot's rules with your local authority, before you pay extra for it. |
| L06 | 23.67 | 26.75 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R172_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect or local authority)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that corner plots may need space left on both road sides. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r172-corner-plot/lines.json r172-corner-plot/audio_michael r172-corner-plot/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
