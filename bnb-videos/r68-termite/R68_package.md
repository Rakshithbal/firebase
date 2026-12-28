# R68 · "Termite treatment comes before the floor": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: cut-open ground-floor sections with a spray lance, a treated layer and the floor dropping in, then a sample quote and a treatment record; sequential scene changes, one slam |
| On-screen hook | BEFORE THE FLOOR. |
| Duration | 25.46 s (voice 0.40 to 22.66 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R68_termite_michael.mp4` (12.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or pest-control specialist) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.44 | Termites don't wait for you to move in. |
| L02 | 2.79 | 7.77 | Anti-termite treatment is usually done in the ground, before the floor is laid. |
| L03 | 8.17 | 11.74 | Once the floor is in, doing it properly gets much harder. |
| L04 | 12.19 | 16.06 | Ask if it's in your quote, which stage it happens at, and who does it. |
| L05 | 16.36 | 20.07 | Ask your engineer whether your site needs it, and keep the record. |
| L06 | 20.57 | 22.66 | Save this before the flooring starts. |

## 2. Caption

See `R68_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or pest-control specialist)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that treatment is done before flooring | ☐ | |
| V2 | **[VERIFY]** that it's harder afterwards. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r68-termite/lines.json r68-termite/audio_michael r68-termite/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
