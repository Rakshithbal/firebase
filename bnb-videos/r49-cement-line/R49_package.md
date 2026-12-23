# R49 · "This one line in your quote decides the cement bill": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31-R33/R42 engine, cinematic-film Skia): cork desk, sample quote only, typed-strip captions, one orange idea per beat, one slam (the SAMPLE QUOTE lands on the hook word) |
| On-screen hook | READ THE CEMENT LINE. |
| Duration | 32.40 s (voice 0.40 to 29.60 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R49_cement_line_michael.mp4` (54.6 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.58 | One line in your quote decides your cement bill. Here's how to read it. |
| L02 | 4.93 | 9.34 | This is a sample quote, made for illustration. Look at the cement line. |
| L03 | 9.74 | 13.97 | If it only says "cement, as required", there's nothing to check later. |
| L04 | 14.42 | 18.63 | A clear line says the type of cement, which work it's for, and the quantity. |
| L05 | 18.93 | 24.24 | Ask your contractor to fill in all three, and to explain how the quantity was worked out. |
| L06 | 24.74 | 27.39 | Then your engineer can check it against the drawing. |
| L07 | 27.74 | 29.60 | Save this before you sign a quote. |

## 2. Caption

See `R49_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** estimating cement quantity from the drawing. Editor: the sample quote must show no real names, rates or brands. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r49-cement-line/lines.json r49-cement-line/audio_michael r49-cement-line/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
