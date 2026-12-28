# R97 · "Skirting: the strip that saves your walls": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R65 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | DON'T SKIP THE SKIRTING. |
| Duration | 23.82 s (voice 0.40 to 21.02 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R97_skirting_michael.mp4` (18.0 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.90 | That small strip at the bottom of the wall does a big job. |
| L02 | 4.25 | 7.82 | Skirting protects the paint from mops, water and furniture. |
| L03 | 8.22 | 11.41 | It also hides the gap where the floor meets the wall. |
| L04 | 11.86 | 15.57 | Check it's in your quote, in every room, and how tall it will be. |
| L05 | 15.87 | 18.44 | Make sure it's fixed straight, with neat corners. |
| L06 | 18.94 | 21.02 | Save this before the flooring starts. |

## 2. Caption

See `R97_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r97-skirting/lines.json r97-skirting/audio_michael r97-skirting/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The floor-wall gap in the section drawing is enlarged so it can be seen. No sizes are shown.
- The quote sheet is marked "Sample · for illustration" and has no rates or figures.
- The skirting is drawn as a surface-fixed strip; other types exist.
