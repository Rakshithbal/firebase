# R185 · "The clear tube that checks your levels": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; room section, tube close-up, house section, magnified bubble, three-room cutaway |
| On-screen hook | WATER FINDS THE LEVEL. |
| Duration | 28.37 s (voice 0.40 to 25.57 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R185_water-level_michael.mp4` (12.0 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.93 | This simple tube of water can show if your floor is level. |
| L02 | 4.28 | 10.25 | It's a clear pipe of water, open at both ends. Hold them up, and the water settles at the same height. |
| L03 | 10.65 | 14.12 | So the mason can mark the same level on two far walls. |
| L04 | 14.57 | 18.79 | Check that there are no air bubbles inside. They can give a wrong level. |
| L05 | 19.09 | 22.99 | Ask to see the level marks in every room before the floor is laid. |
| L06 | 23.49 | 25.57 | Save this before the flooring starts. |

## 2. Caption

See `R185_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** how a water level tube works, with both ends open | ☐ | |
| V2 | **[VERIFY]** that air bubbles can give a wrong reading. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r185-water-level/lines.json r185-water-level/audio_michael r185-water-level/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: section of a sloping floor (hook), tube close-up, section between two far walls, magnified bubble, three-room cutaway.
- The water is at the same height in both ends in every scene except L04, where a trapped bubble is shown giving a wrong level (V2).
- L02: one end is raised and the water still settles on the same line.
- The slam lands on "show" (L01), so the level line stays on screen long enough to read.
