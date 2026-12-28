# R114 · "How long should a house take?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | ASK FOR THE SCHEDULE. |
| Duration | 28.47 s (voice 0.40 to 25.68 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R114_how_long_house_michael.mp4` (22.5 MB): -13.9 LUFS integrated, peak -1.5 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.60 | "How long will my house take?" Here's the honest answer. |
| L02 | 3.95 | 9.00 | It depends on the size, the design, the weather, and how fast decisions are made. |
| L03 | 9.40 | 13.68 | So don't take a single number. Ask for a schedule, stage by stage. |
| L04 | 14.13 | 18.73 | Each stage should have a rough start and finish, and what you must decide by then. |
| L05 | 19.03 | 22.10 | Check it every month with your contractor, and update it. |
| L06 | 22.60 | 25.68 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R114_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (no timeline stated). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r114-how-long-house/lines.json r114-how-long-house/audio_michael r114-how-long-house/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- No durations, dates or month names are shown.
- The script names no stages. Our examples, please confirm: foundation, structure, walls, finishes; and doors, windows and switches as things to decide by the end of the walls stage.
- Loudness (-13.9 LUFS) and peak (-1.5 dBFS) pass, but sit at the edge of the limit.
- Ends on "Comment it" as scripted, so there is no save card.
- Checked from the contact sheet and stills; loudness was measured, but nobody has listened to the audio.
