# R188 · "It rained on your sand": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; sand heap with lens, grain close-ups, mixer cut open with a water gauge, set-concrete pair, covered heap |
| On-screen hook | WET SAND HIDES WATER. |
| Duration | 24.86 s (voice 0.40 to 22.05 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R188_wet-sand_michael.mp4` (12.2 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.68 | It rained last night. Now your sand is hiding water. |
| L02 | 4.03 | 6.89 | Wet sand brings its own water into the concrete. |
| L03 | 7.29 | 11.96 | If the mixer gets the usual water on top of that, the mix can turn too wet. |
| L04 | 12.41 | 15.03 | And too much water can make the concrete weaker. |
| L05 | 15.33 | 19.85 | Cover the sand. If it's wet, ask your engineer how much water to add. |
| L06 | 20.35 | 22.05 | Save this for the rainy season. |

## 2. Caption

See `R188_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that wet sand adds water to the mix | ☐ | |
| V2 | **[VERIFY]** that extra water can weaken concrete. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r188-wet-sand/lines.json r188-wet-sand/audio_michael r188-wet-sand/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: sand heap with a lens (hook), dry and wet grains close up, mixer cut open beside a water gauge, set-concrete pair, covered heap.
- The gauge has no numbers. "Enough" is a dashed line, and the part above it means too much water.
- L04: the gaps left by extra water are drawn much larger than they really are (V2).
- L05 leaves the amount of water as a question for the engineer.
