# R35 · "Ask BNB #1: Can I add another floor later?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one slam (ASK FIRST stamp on "safe") |
| On-screen hook | ADD A FLOOR LATER? |
| Duration | 30.30 s (voice 0.40 to 27.51 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R35_add_floor_later_michael.mp4` (20.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (structural engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.88 | A question we hear a lot: can I add another floor later? |
| L02 | 4.23 | 8.61 | It depends on how your foundation, columns and beams were designed. |
| L03 | 9.01 | 12.41 | A structure designed for one floor may not be safe for two. |
| L04 | 12.86 | 18.05 | So if you might build up later, tell your engineer now, before the design is made. |
| L05 | 18.35 | 23.93 | If the house is already built, ask a structural engineer to check before you add anything. |
| L06 | 24.43 | 27.51 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R35_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (structural engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the full answer. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r35-add-floor-later/lines.json r35-add-floor-later/audio_michael r35-add-floor-later/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
