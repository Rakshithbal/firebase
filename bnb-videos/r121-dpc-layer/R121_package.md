# R121 · "DPC: the thin layer that blocks ground damp": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: wall elevation with the layer slamming in, house section, a without/with pair of walls with rising damp, an angled view of the whole plinth, an exploded corner; sequential scene changes, one slam |
| On-screen hook | BLOCK IT EARLY. |
| Duration | 30.43 s (voice 0.40 to 27.64 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R121_dpc_layer_michael.mp4` (13.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.48 | There's a thin layer in your wall you'll never see again. |
| L02 | 3.83 | 9.43 | It's called the D-P-C, the damp-proof course. It sits at plinth level, under the walls. |
| L03 | 9.83 | 14.69 | Moisture from the ground can climb up through bricks. This layer is there to block it. |
| L04 | 15.14 | 20.22 | Before the walls start, check that it runs the full length, with no gaps or breaks. |
| L05 | 20.52 | 25.34 | Ask your engineer what it's made of on your site, and how it joins at the corners. |
| L06 | 25.84 | 27.64 | Save this before your walls start. |

## 2. Caption

See `R121_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a DPC sits at plinth level and blocks rising moisture | ☐ | |
| V2 | **[VERIFY]** that it should be continuous. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r121-dpc-layer/lines.json r121-dpc-layer/audio_michael r121-dpc-layer/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
