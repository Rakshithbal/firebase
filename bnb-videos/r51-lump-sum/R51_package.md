# R51 · "'Lump sum' lines hide the most": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31-R33/R42 engine, cinematic-film Skia): cork desk, sample quote only, typed-strip captions, one orange idea per beat, one slam (the SAMPLE QUOTE lands on the hook word) |
| On-screen hook | BREAK IT DOWN. |
| Duration | 31.80 s (voice 0.40 to 29.01 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R51_lump_sum_michael.mp4` (53.5 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.75 | "Lump sum." Two words that can hide the most in a quote. |
| L02 | 4.10 | 7.40 | A lump-sum line gives one number for a lot of work. |
| L03 | 7.80 | 12.00 | You can't see what's included, so you can't compare it, or check it later. |
| L04 | 12.45 | 18.20 | Ask your contractor to break big lines into parts: materials, labour and quantities. |
| L05 | 18.50 | 22.28 | Especially for plastering, plumbing, electricals and finishing. |
| L06 | 22.78 | 26.59 | It's not about distrust. It's about knowing what you're paying for. |
| L07 | 26.94 | 29.01 | Save this before you compare quotes. |

## 2. Caption

See `R51_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r51-lump-sum/lines.json r51-lump-sum/audio_michael r51-lump-sum/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
