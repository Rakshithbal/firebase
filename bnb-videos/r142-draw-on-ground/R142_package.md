# R142 · "Draw your room on the ground": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Style experiment, chalk on earth: white chalk lines drawn on bare soil seen from above, Fraunces headline, Plex Mono labels, BNB navy and orange, one orange idea per scene, one slam in the hook |
| On-screen hook | WALK YOUR PLAN. |
| Duration | 25.13 s (voice 0.40 to 22.33 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R142_draw-on-ground_michael.mp4` (7.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.36 | Can't picture your house plan? Draw it on the ground. |
| L02 | 3.71 | 7.75 | Take chalk or lime, and mark one room, full size, on your plot. |
| L03 | 8.15 | 11.10 | Walk in through the door. Stand where the bed will be. |
| L04 | 11.55 | 14.94 | A room can feel very different on the ground than on paper. |
| L05 | 15.24 | 19.39 | If something feels tight, tell your architect while it's still just a line. |
| L06 | 19.89 | 22.33 | Save this before you finalise your plan. |

## 2. Caption

See `R142_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r142-draw-on-ground/lines.json r142-draw-on-ground/audio_michael r142-draw-on-ground/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

# R142 notes

**This reel is a style experiment.** It is not in Blueprint. The look is white chalk lines drawn on bare earth, seen from straight above.

- Kept from the house style: header, progress bar, captions, headline type, BNB navy and orange, one slam (on "draw"), and the end card.
- New: brown earth ground, grainy chalk lines that draw themselves, chalk sticks, a tray of lime, string and pegs, and a paper plan lying on the soil.
- No people. Only footprints are shown.
- No sizes are shown. The paper plan is marked "Sample plan", "Sample for illustration" and "Not a real document".
- If the owner prefers it in Blueprint, only the drawings need to change; the voice, captions and timing can stay.
