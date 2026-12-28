# R75 · "Don't cut the steel to fit a pipe": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook: squared pad, felt-marker drawings, steel bars in ink and the pipe in blue, page flips, one rubber-stamp slam (NOT THE STEEL. on "bars") |
| On-screen hook | MOVE THE PIPE, NOT THE STEEL. |
| Duration | 23.80 s (voice 0.40 to 21.01 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R75_dont_cut_steel_michael.mp4` (20.5 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.32 | A pipe in the way of the steel? Don't let anyone cut the bars. |
| L02 | 4.67 | 7.19 | Every bar in the drawing is there for a reason. |
| L03 | 7.59 | 11.51 | Cutting or bending them on site to fit a pipe can weaken that part. |
| L04 | 11.96 | 15.48 | Plan pipe and conduit routes before the steel is tied. |
| L05 | 15.79 | 18.47 | If there's a clash, stop and ask your engineer. |
| L06 | 18.97 | 21.01 | Save this before the plumbing starts. |

## 2. Caption

See `R75_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that cutting bars can weaken a member | ☐ | |
| V2 | **[VERIFY]** planning routes before tying steel. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r75-dont-cut-steel/lines.json r75-dont-cut-steel/audio_michael r75-dont-cut-steel/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 23.80 s (target 23.81), 714 frames, 1080x1920, 30 fps. -14.0 LUFS, peak -1.8 dBFS (ebur128 true peak on the MP4). Voice am_michael, ends 21.01 s.
- On-screen hook is split: "MOVE THE PIPE," is written from frame 0 and "NOT THE STEEL." is the stamp.
- Reviewer (engineer) please check: that cutting or bending bars can weaken a member; planning routes before tying steel. The drawings are sketches: no bar sizes, spacing or cover shown; the plan page is labelled "sample".
- Word timings are estimated by length, not forced-aligned. Not checked by ear.
