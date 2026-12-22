# R31 · "Your plot may still be farmland on paper": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04 engine, cinematic-film Skia): cork desk, sample papers only, typed-strip captions, one orange idea per beat, one slam (LAND RECORD lands on "farmland") |
| On-screen hook | FARMLAND ON PAPER? |
| Duration | 34.13 s (voice 0.40 to 31.33 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R31_farmland_on_paper_michael.mp4` (57.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.92 | Your plot may still be farmland, on paper. |
| L02 | 3.27 | 7.97 | Farmland usually needs a conversion order before a house can be built on it. |
| L03 | 8.37 | 11.98 | Without the right order, plan approval and loans can get stuck. |
| L04 | 12.43 | 16.06 | So before any token, ask the seller for the conversion order. |
| L05 | 16.36 | 20.21 | Check that the survey number and area match your sale agreement. |
| L06 | 20.71 | 24.26 | Then take every paper to your advocate before money moves. |
| L07 | 24.61 | 29.05 | General guidance. Your advocate confirms what applies to your plot. |
| L08 | 29.45 | 31.33 | Save this before you buy a plot. |

## 2. Caption

See `R31_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the conversion requirement in Karnataka and its correct name | ☐ | |
| V2 | **[VERIFY]** its effect on plan approval and loans | ☐ | |
| V3 | **[VERIFY]** which papers to match. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r31-farmland-on-paper/lines.json r31-farmland-on-paper/audio_michael r31-farmland-on-paper/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
