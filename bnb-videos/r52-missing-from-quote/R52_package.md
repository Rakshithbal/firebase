# R52 · "What's missing from this quote?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31-R33/R42 engine, cinematic-film Skia): cork desk, sample quote only, typed-strip captions, one orange idea per beat, one slam (the SAMPLE QUOTE lands on "quote") |
| On-screen hook | WHAT'S NOT WRITTEN? |
| Duration | 25.16 s (voice 0.40 to 22.36 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R52_missing_from_quote_michael.mp4` (41.7 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.37 | What's missing from this quote? Often, the things no one thinks to write. |
| L02 | 4.72 | 6.66 | Curing. Who does it, and for how long? |
| L03 | 7.06 | 10.31 | Scaffolding. Who provides it, and is it in the price? |
| L04 | 10.76 | 13.58 | Debris removal. Who clears the site, and when? |
| L05 | 13.88 | 16.93 | Water and electricity for the site. Who pays? |
| L06 | 17.43 | 20.45 | Ask about each one, and get the answers written in. |
| L07 | 20.80 | 22.36 | Save this before you sign. |

## 2. Caption

See `R52_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (no numbers; the curing duration is left for the engineer). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r52-missing-from-quote/lines.json r52-missing-from-quote/audio_michael r52-missing-from-quote/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
