# R92 · "A home your parents can live in, too": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R65 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | EASY FOR EVERY AGE. |
| Duration | 27.09 s (voice 0.40 to 24.29 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R92_parents_home_michael.mp4` (20.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.78 | Building for the long run? Plan for your parents, and for yourself later. |
| L02 | 5.13 | 8.89 | One bedroom with a bathroom on the ground floor helps a lot. |
| L03 | 9.29 | 13.40 | Avoid a step into the bathroom, and choose a floor that's less slippery. |
| L04 | 13.85 | 17.06 | Leave space near the toilet to add a grab bar later. |
| L05 | 17.36 | 21.35 | Talk to your architect about it now. It's harder to change later. |
| L06 | 21.85 | 24.29 | Save this before you finalise your plan. |

## 2. Caption

See `R92_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r92-parents-home/lines.json r92-parents-home/audio_michael r92-parents-home/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The level bathroom entry is drawn with the floor falling gently to a drain. The architect should confirm the waterproofing and how water is kept in.
- The floor is called "less slippery", never "non-slip". The grab bar is shown as a later addition, and its position is only illustrative.
- The house on the first page still has a low entrance step; the script only speaks about the bathroom step.
- No sizes, heights or years are shown. No people or medical images.
