# R42 · "Ask BNB #8: What papers should I keep after the house is built?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31-R33 engine, cinematic-film Skia): cork desk, sample papers only, typed-strip captions, one orange idea per beat, one slam (HOUSE FILE lands on "keep") |
| On-screen hook | KEEP THIS FILE. |
| Duration | 33.30 s (voice 0.40 to 30.50 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R42_papers_to_keep_michael.mp4` (56.1 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.05 | A question we hear a lot: what papers should I keep after the house is built? |
| L02 | 5.41 | 9.60 | Keep the approved plan, and any completion or occupancy papers. |
| L03 | 10.00 | 13.38 | Keep the property papers, the khata and tax receipts. |
| L04 | 13.84 | 18.88 | Keep the bills and warranties for materials, pumps, fittings and appliances. |
| L05 | 19.18 | 22.53 | Store them in one file, with a digital copy too. |
| L06 | 23.03 | 27.07 | Your advocate can tell you which papers matter most for your property. |
| L07 | 27.42 | 30.50 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R42_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the list of papers, and the correct names for completion and occupancy papers locally. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r42-papers-to-keep/lines.json r42-papers-to-keep/audio_michael r42-papers-to-keep/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
