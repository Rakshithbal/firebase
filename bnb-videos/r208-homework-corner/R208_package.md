# R208 · "Plan a corner for homework": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | LIGHT FROM THE SIDE. |
| Duration | 26.63 s (voice 0.40 to 23.83 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R208_homework_corner_michael.mp4` (10.9 MB): -13.9 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.81 | Where will the homework happen in your new house? |
| L02 | 3.16 | 8.23 | In many homes, it's the bed or the dining table, because nobody planned a place. |
| L03 | 8.63 | 11.47 | A small table near a window is enough to start. |
| L04 | 11.92 | 16.80 | Light from the side is better. From behind, your own shadow falls on the page. |
| L05 | 17.09 | 21.09 | Add a plug point, a shelf, and some distance from the television. |
| L06 | 21.59 | 23.83 | Save this before you plan the bedrooms. |

## 2. Caption

See `R208_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r208-homework-corner/lines.json r208-homework-corner/audio_michael r208-homework-corner/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: room view (hook), bed and dining-table pair, table elevation, top-view light pair, finished corner.
- No person is drawn. In the top view the chair carries a plain circle marked YOU so the shadow makes sense.
