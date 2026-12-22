# R32 · "Mother deed: the paper most buyers never ask for": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31 engine, cinematic-film Skia): cork desk, sample papers only, typed-strip captions, one orange idea per beat, one slam (MOTHER DEED lands on "mother") |
| On-screen hook | WHO OWNED IT BEFORE? |
| Duration | 36.83 s (voice 0.40 to 34.04 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R32_mother_deed_michael.mp4` (62.6 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.54 | There's one paper most plot buyers never ask for: the mother deed. |
| L02 | 4.89 | 8.91 | It shows how the property came to the seller, and who owned it before. |
| L03 | 9.31 | 13.09 | Together with the earlier deeds, it shows the chain of ownership. |
| L04 | 13.54 | 18.56 | Look for gaps. If the chain jumps, or a name doesn't connect, stop and ask why. |
| L05 | 18.86 | 23.10 | Ask for copies of every deed in the chain, not just the latest one. |
| L06 | 23.60 | 27.57 | Then let your advocate check the full chain before any money moves. |
| L07 | 27.92 | 31.65 | General guidance. Your advocate confirms what applies. |
| L08 | 32.05 | 34.04 | Save this before you pay a token. |

## 2. Caption

See `R32_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the definition of "mother deed" | ☐ | |
| V2 | **[VERIFY]** how far back the chain should be checked. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r32-mother-deed/lines.json r32-mother-deed/audio_michael r32-mother-deed/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
