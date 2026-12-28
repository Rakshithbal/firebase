# R61 · "Cover blocks: the steel shouldn't touch the ground": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R47/R48 engine): paper, Inter + Plex Mono, three.js slab-on-ground with a steel mesh lifting onto cover blocks, one orange idea per scene, one slam |
| On-screen hook | LIFT THE STEEL. |
| Duration | 29.53 s (voice 0.40 to 26.73 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R61_cover_blocks_michael.mp4` (3.4 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.82 | If the steel is lying flat on the ground, don't pour yet. |
| L02 | 4.17 | 9.47 | Concrete has to wrap the steel on every side. That cover protects it from moisture. |
| L03 | 9.87 | 14.70 | Small cover blocks hold the steel up, off the ground and away from the shuttering. |
| L04 | 15.15 | 20.19 | Look under the mesh before the pour. You should see blocks, spread out, not just a few. |
| L05 | 20.49 | 24.65 | Ask your engineer how much cover the drawing needs, and check it's there. |
| L06 | 25.15 | 26.73 | Save this for your next pour. |

## 2. Caption

See `R61_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that cover protects steel from moisture | ☐ | |
| V2 | **[VERIFY]** that blocks should be spread across the mesh | ☐ | |
| V3 | **[VERIFY]** that the drawing specifies the cover. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r61-cover-blocks/lines.json r61-cover-blocks/audio_michael r61-cover-blocks/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
