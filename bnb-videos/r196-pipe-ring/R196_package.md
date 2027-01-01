# R196 · "The ring around the bathroom pipe": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | SEAL AROUND IT. |
| Duration | 26.50 s (voice 0.40 to 23.71 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R196_pipe-ring_michael.mp4` (12.4 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.81 | Damp patch under the bathroom? Look where the pipe goes through. |
| L02 | 4.16 | 8.38 | The pipe passes through a hole in the slab. There's a gap all around it. |
| L03 | 8.78 | 12.53 | If that gap is filled badly, water can follow the pipe down. |
| L04 | 12.98 | 16.71 | Before tiling, look at every pipe from above and from below. |
| L05 | 17.01 | 20.66 | Ask your plumber what fills the gap, and how it's waterproofed. |
| L06 | 21.16 | 23.71 | Save this before the bathroom tiles go in. |

## 2. Caption

See `R196_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that the gap around a pipe is a common leak point | ☐ | |
| V2 | **[VERIFY]** that it must be filled and waterproofed. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r196-pipe-ring/lines.json r196-pipe-ring/audio_michael r196-pipe-ring/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: looking up at the ceiling (hook), plan lined up with a section, large section, view from above with view from below, parts dropping into place.
- The gap is drawn as a ring around the pipe, through the full slab.
- L05 shows the waterproofing turned up around the pipe. The labels ask what is used; no material is named. Please confirm the turn-up (V2).
