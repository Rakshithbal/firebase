# R151 · "No lift today? Leave a place for one": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, navy editorial board): House section, stair elevation, floors pulled apart in 3D, the space used as a store, framing plan with beams round the opening; Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | LEAVE THE SPACE. |
| Duration | 26.43 s (voice 0.40 to 23.64 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R151_lift_space_michael.mp4` (11.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.00 | Not adding a lift today? You can still leave a place for one. |
| L02 | 4.34 | 7.39 | Stairs that feel easy now may not feel easy later. |
| L03 | 7.79 | 12.30 | A lift needs the same clear spot on every floor, one above the other. |
| L04 | 12.76 | 15.85 | Until then, that space can work as a small store. |
| L05 | 16.14 | 20.70 | Ask your engineer now, because the slabs and beams around it need planning. |
| L06 | 21.20 | 23.64 | Save this before you finalise your plan. |

## 2. Caption

See `R151_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a future lift needs an aligned space and structural planning. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r151-lift-space/lines.json r151-lift-space/audio_michael r151-lift-space/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

For the engineer: the framing plan shows only the idea (an opening with beams on all four sides). It is not a design. The stair scene shows no person, only the steps and a walking stick.
