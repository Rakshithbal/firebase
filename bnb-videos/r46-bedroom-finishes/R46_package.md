# R46 · "Bedroom finishes that last": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | FLOOR · PAINT · SWITCHES |
| Duration | 33.46 s (voice 0.40 to 30.66 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R46_bedroom_finishes_michael.mp4` (22.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.59 | Bedroom finishes that still look good years later. Check three things. |
| L02 | 4.94 | 8.47 | Floor. Pick something easy to clean and comfortable underfoot. |
| L03 | 8.87 | 13.74 | Paint. Ask for a washable finish near the bed and the switches, where hands touch. |
| L04 | 14.19 | 18.89 | Switches. Put them where you need them: by the bed, the door and the study table. |
| L05 | 19.19 | 24.79 | Mark switch and socket points on the wall before wiring, so nothing has to be added later. |
| L06 | 25.29 | 28.06 | Small choices, but you'll use them every day. |
| L07 | 28.41 | 30.66 | Save this before you finish your bedroom. |

## 2. Caption

See `R46_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (no product claims). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r46-bedroom-finishes/lines.json r46-bedroom-finishes/audio_michael r46-bedroom-finishes/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
