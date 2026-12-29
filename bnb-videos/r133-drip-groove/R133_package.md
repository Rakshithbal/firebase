# R133 · "The small groove under your sunshade": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: sunshade section with lens, water path, tip close-up, wall pair, now and later strips |
| On-screen hook | LET IT DRIP. |
| Duration | 26.43 s (voice 0.40 to 23.63 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R133_drip_groove_michael.mp4` (12.2 MB): -14.1 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.03 | Look under your sunshade. Is there a thin groove near the edge? |
| L02 | 4.38 | 8.39 | Rainwater can cling to the bottom, and run back towards the wall. |
| L03 | 8.79 | 11.87 | The groove breaks that path, so the water drips off. |
| L04 | 12.32 | 15.57 | Without it, the wall below can stay damp and get stained. |
| L05 | 15.87 | 20.98 | Ask your engineer about it before the sunshade is finished. Adding it later is harder. |
| L06 | 21.48 | 23.63 | Save this before your sunshades go up. |

## 2. Caption

See `R133_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what a drip groove does and when it's made. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r133-drip-groove/lines.json r133-drip-groove/audio_michael r133-drip-groove/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
