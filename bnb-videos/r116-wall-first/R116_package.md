# R116 · "Ask BNB #11: Should I build the compound wall first?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, plot plan, truck, excavator, gate and boundary string drawn in code, typed-strip captions, one stamp slam |
| On-screen hook | WALL FIRST? CHECK THIS. |
| Duration | 29.17 s (voice 0.40 to 26.38 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R116_wall_first_michael.mp4` (48.9 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.09 | "Should I build the compound wall first?" It can help, if you check two things. |
| L02 | 5.44 | 9.60 | A wall early can protect materials and mark your boundary clearly. |
| L03 | 10.00 | 14.21 | But make sure trucks and machines can still get in, through a wide enough gate. |
| L04 | 14.66 | 19.28 | And confirm the boundary is marked correctly before the wall goes up. |
| L05 | 19.58 | 22.80 | Ask your engineer what suits your plot and your schedule. |
| L06 | 23.30 | 26.38 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R116_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r116-wall-first/lines.json r116-wall-first/audio_michael r116-wall-first/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- The plot plan, site sketch and schedule are generic samples: "Sample sketch · for illustration · not a real document" stays on screen, and the plans say "not to scale". No widths, distances or dates are shown.
- For the engineer: the schedule shows the wall in two possible places on purpose, so it does not recommend building it first or last. The gate is shown as "wide enough", with no dimension.
- The last scene is a comment prompt ("Got a question? Comment it"), as in the script, not a save card.
- Slam: 4.04 s, on "check".
