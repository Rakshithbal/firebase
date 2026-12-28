# R100 · "Why putty comes before paint": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14/R28/R35 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | SMOOTH FIRST, THEN PAINT. |
| Duration | 25.10 s (voice 0.40 to 22.31 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R100_putty_before_paint_michael.mp4` (18.2 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (painter) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.48 | Smooth walls start before the paint. |
| L02 | 2.83 | 7.51 | Putty fills small dents and pores in the plaster, so the surface is even. |
| L03 | 7.91 | 10.12 | Paint on a rough wall shows every bump. |
| L04 | 10.57 | 15.67 | Ask how many coats of putty and primer are in the quote, and check the wall is sanded. |
| L05 | 15.97 | 19.72 | Run your hand over it in side light before the paint goes on. |
| L06 | 20.22 | 22.31 | Save this before the painting starts. |

## 2. Caption

See `R100_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (painter)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** putty's purpose. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r100-putty-before-paint/lines.json r100-putty-before-paint/audio_michael r100-putty-before-paint/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The dents in the wall section are drawn larger than life so they read on screen.
- The sample quote shows "?" for the coat counts; no numbers are stated.
- Checked from the contact sheet and stills; loudness was measured, but nobody has listened to the audio.
