# R44 · "Kitchen at 3 budgets": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | SAME KITCHEN. 3 BUDGETS. |
| Duration | 35.17 s (voice 0.40 to 32.37 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R44_kitchen_3_budgets_michael.mp4` (15.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.20 | Same kitchen, three budgets. Here's what actually changes. |
| L02 | 4.55 | 9.56 | Basic: a solid counter, a good sink, and enough plug points where you need them. |
| L03 | 9.96 | 14.68 | Mid: a better counter, tiles that are easier to clean, and more storage. |
| L04 | 15.13 | 20.33 | Premium: modular fittings, built-in appliances, and finishes chosen for looks. |
| L05 | 20.63 | 25.61 | What shouldn't change: the platform height, water points, gas line and ventilation. |
| L06 | 26.11 | 29.91 | Get those right first. Everything else can be upgraded later. |
| L07 | 30.26 | 32.37 | Save this before you plan your kitchen. |

## 2. Caption

See `R44_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None numeric. Engineer to confirm gas line and ventilation advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r44-kitchen-3-budgets/lines.json r44-kitchen-3-budgets/audio_michael r44-kitchen-3-budgets/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
