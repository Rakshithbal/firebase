# R41 · "Ask BNB #7: How do I check a contractor before hiring?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | SEE THEIR LAST HOUSE. |
| Duration | 28.75 s (voice 0.40 to 25.95 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R41_check_contractor_michael.mp4` (19.1 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.73 | A question we hear a lot: how do I check a contractor before hiring? |
| L02 | 5.08 | 9.13 | Ask to see two or three houses they've finished, not just photos. |
| L03 | 9.54 | 14.60 | Talk to those owners. Did the work finish as promised? How were problems handled? |
| L04 | 15.05 | 19.53 | Look at the details: the wall finish, tile joints, and bathroom slopes. |
| L05 | 19.83 | 22.37 | And ask for a written quote before you decide. |
| L06 | 22.87 | 25.95 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R41_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r41-check-contractor/lines.json r41-check-contractor/audio_michael r41-check-contractor/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
