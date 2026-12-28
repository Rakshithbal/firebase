# R76 · "Fill the ground floor in layers, not in one go": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R57-R60 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, cut-open foundation sections with loose and compacted filling, a tamping rammer, a sinking and cracking floor; sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | LAYER BY LAYER. |
| Duration | 28.47 s (voice 0.40 to 25.67 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R76_fill_layers_michael.mp4` (13.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.17 | A ground floor can sink later if the filling under it is rushed. |
| L02 | 4.52 | 9.30 | The space inside the foundation is filled with soil before the floor goes on. |
| L03 | 9.70 | 14.14 | It should go in layers, each one pressed down well, not dumped all at once. |
| L04 | 14.59 | 18.49 | Loose filling can settle over time, and the floor can crack with it. |
| L05 | 18.79 | 23.14 | Ask your engineer how it will be filled and compacted, and watch it happen. |
| L06 | 23.64 | 25.67 | Save this before the floor goes in. |

## 2. Caption

See `R76_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** layered filling and compaction | ☐ | |
| V2 | **[VERIFY]** that loose fill can settle and crack the floor. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r76-fill-layers/lines.json r76-fill-layers/audio_michael r76-fill-layers/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 28.47 s (target voice end 25.67 + 2.8 = 28.47) · 854 frames in the MP4 (expected 854.1) · -13.9 LUFS (ebur128) · true peak -1.71 dBTP · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: LAYER BY LAYER. Slam on "sink" (1.56 s): the floor drops and cracks.
- For the reviewer: four layers are drawn as an example; no layer count or thickness is stated. The sag, gap and cracks are exaggerated to be readable. L04 shows a gap opening under the floor before it cracks ("Gap opens up" is on screen, not in the voice). The rammer is a generic machine, working on its own (no person). Watering the soil is not shown or mentioned.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
