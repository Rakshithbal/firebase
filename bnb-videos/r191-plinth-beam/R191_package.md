# R191 · "The beam near the ground": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; house elevation, beam plan, two-column elevation, settlement pair, beam section |
| On-screen hook | TIES IT TOGETHER. |
| Duration | 27.03 s (voice 0.40 to 24.24 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R191_plinth-beam_michael.mp4` (11.7 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.13 | There's a beam near the ground that most owners never ask about. |
| L02 | 4.48 | 8.59 | It's the plinth beam. It runs around the house, between the columns. |
| L03 | 8.99 | 13.20 | It ties the columns together, and your ground floor walls stand on it. |
| L04 | 13.64 | 17.79 | If the soil settles unevenly, it can help the walls stay together. |
| L05 | 18.09 | 21.95 | Ask your engineer to check its steel and shuttering before the pour. |
| L06 | 22.45 | 24.24 | Save this before your walls start. |

## 2. Caption

See `R191_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what a plinth beam does | ☐ | |
| V2 | **[VERIFY]** that it can help when soil settles unevenly. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r191-plinth-beam/lines.json r191-plinth-beam/audio_michael r191-plinth-beam/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: house elevation (hook), plan of the beams, two columns with a wall rising, without-and-with pair, beam cut across before the pour.
- The beam sits just above the ground, between the columns, with the walls on top of it.
- L04 compares the same uneven settlement with and without the beam. The movement is exaggerated, and the screen says "can help", as the script does (V2).
- L05 shows bars, a ring, cover blocks, side boards and a lean concrete bed. The bar count is only illustrative and is not a design.
- The slam lands on "near" (L01), so the tag and the word "ground" arrive together.
