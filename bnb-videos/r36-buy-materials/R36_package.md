# R36 · "Ask BNB #2: Should I buy materials myself?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | WHO BUYS THE MATERIAL? |
| Duration | 35.70 s (voice 0.40 to 32.91 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R36_buy_materials_michael.mp4` (22.1 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 6.11 | A question we hear a lot: should I buy materials myself, or let the contractor buy? |
| L02 | 6.46 | 13.79 | Buying yourself gives you control over what you get and the bills, but takes your time and needs checking at every delivery. |
| L03 | 14.19 | 19.94 | Letting the contractor buy saves effort, but then the quality and quantity must be written in the quote. |
| L04 | 20.39 | 27.05 | Either way works if three things are clear: who buys what, which grade or type, and how it's checked on site. |
| L05 | 27.35 | 29.33 | Write that down before work starts. |
| L06 | 29.83 | 32.91 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R36_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r36-buy-materials/lines.json r36-buy-materials/audio_michael r36-buy-materials/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
