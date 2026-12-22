# R40 · "Ask BNB #6: Engineer and a site supervisor?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | WHO'S ON SITE? |
| Duration | 33.23 s (voice 0.40 to 30.43 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R40_engineer_supervisor_michael.mp4` (20.8 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.93 | A question we hear a lot: if I have an engineer, do I also need a site supervisor? |
| L02 | 6.28 | 10.89 | They do different jobs. The engineer designs, and checks the key stages. |
| L03 | 11.29 | 16.81 | A supervisor is on site more often, watching the daily work, materials and labour. |
| L04 | 17.26 | 22.57 | On a small house, one person may do both. But someone must check the work regularly. |
| L05 | 22.87 | 26.85 | Ask who will be on site, how often, and who signs off each stage. |
| L06 | 27.35 | 30.43 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R40_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (roles described in general terms). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r40-engineer-supervisor/lines.json r40-engineer-supervisor/audio_michael r40-engineer-supervisor/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
