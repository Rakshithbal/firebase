# R88 · "Draw the wardrobes on the plan": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R65 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | DRAW THE STORAGE. |
| Duration | 25.92 s (voice 0.40 to 23.12 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R88_wardrobes_michael.mp4` (19.7 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.18 | Where will the wardrobe go? Decide before the walls go up. |
| L02 | 4.53 | 8.44 | A room can be big, and still have no clear wall for storage. |
| L03 | 8.84 | 11.99 | Windows, doors and switches can take every wall. |
| L04 | 12.45 | 17.32 | Draw the wardrobes on the plan, and keep that wall free of windows and points. |
| L05 | 17.62 | 20.18 | Check the doors can open fully in front of it. |
| L06 | 20.68 | 23.12 | Save this before you finalise your plan. |

## 2. Caption

See `R88_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r88-wardrobes/lines.json r88-wardrobes/audio_michael r88-wardrobes/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Page 2 tries an orange wardrobe in the room and crosses the walls it can't use; page 3 tints the taken walls orange. Both show the same idea: no clear wall.
- The room plans are illustrative. No sizes are shown.
