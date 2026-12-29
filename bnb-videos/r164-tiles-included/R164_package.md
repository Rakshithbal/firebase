# R164 · "Tiles included? Up to how much?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): corkboard hook, taped sample papers and code-drawn site objects, typed captions, one orange idea per scene, one slam |
| On-screen hook | INCLUDED UP TO WHAT? |
| Duration | 25.20 s (voice 0.40 to 22.40 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R164_tiles_included_michael.mp4` (41.8 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.31 | "Tiles included." Included up to how much? |
| L02 | 3.65 | 8.04 | Some quotes set an allowance: a fixed amount for things you'll choose later. |
| L03 | 8.44 | 11.26 | If your choice costs more, you pay the difference. |
| L04 | 11.71 | 16.29 | Ask for the allowance on tiles, fittings, lights and doors, in writing. |
| L05 | 16.59 | 20.04 | Then visit a shop, and see what that amount really buys. |
| L06 | 20.54 | 22.40 | Save this before you sign a quote. |

## 2. Caption

See `R164_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r164-tiles-included/lines.json r164-tiles-included/audio_michael r164-tiles-included/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
