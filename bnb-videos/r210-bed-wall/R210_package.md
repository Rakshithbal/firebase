# R210 · "Give the bed one full wall": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | DRAW THE BED FIRST. |
| Duration | 27.53 s (voice 0.40 to 24.74 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R210_bed_wall_michael.mp4` (12.2 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.51 | Look at your bedroom plan. Which wall is for the bed? |
| L02 | 3.86 | 9.52 | One wall has the door, one has the window, one has the bathroom, one has the wardrobe. |
| L03 | 9.92 | 12.88 | Now the bed blocks something, every single day. |
| L04 | 13.33 | 17.68 | So draw the bed first, on one full wall, with space to walk around it. |
| L05 | 17.98 | 21.59 | Then place the doors, the window and the plug points around it. |
| L06 | 22.09 | 24.74 | Save this before you freeze your bedroom plan. |

## 2. Caption

See `R210_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r210-bed-wall/lines.json r210-bed-wall/audio_michael r210-bed-wall/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: bedroom plan (hook), four wall elevations, plan with the blocked door, plan with the bed first, bed wall seen from inside (door and window on the side walls, only bed, side tables and plug points on the bed wall).
- The bedroom is an invented sample with no sizes.
