# R182 · "Check the column marks before the digging": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; frame elevation, site perspective, drawing-and-site pair, house plan, mark close-up |
| On-screen hook | MATCH THE DRAWING. |
| Duration | 27.62 s (voice 0.40 to 24.82 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R182_column-marks_michael.mp4` (12.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.22 | One column in the wrong place can trouble every floor above it. |
| L02 | 4.58 | 7.76 | The marks on the ground show where each column will stand. |
| L03 | 8.16 | 11.77 | Take the column drawing and walk to each mark, one by one. |
| L04 | 12.22 | 16.88 | Count them. Then check that none falls in a doorway or your parking space. |
| L05 | 17.18 | 22.31 | If something looks wrong, ask your engineer. Don't let anyone shift a mark on their own. |
| L06 | 22.81 | 24.82 | Save this before the digging starts. |

## 2. Caption

See `R182_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a misplaced column affects the floors above | ☐ | |
| V2 | **[VERIFY]** that only the engineer should move a column position. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r182-column-marks/lines.json r182-column-marks/audio_michael r182-column-marks/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: elevation of a frame (hook), perspective of marks turning into columns, sample drawing beside the site, house plan, close-up of one mark.
- The column grid and the house plan are invented samples. The drawing is labelled as a sample, with no sizes or names.
- The hook shows a misplaced column running up through every floor, with marks on the slabs to mean trouble. It is a picture of the idea, not a real failure pattern (V1).
- Boot prints are used for "walk to each mark", with no people.
