# R87 · "Planning an AC? Decide where it goes now": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, drawn bedroom wall, wall section with power point, pipe hole and drain, balcony with the outdoor unit, marked floor plan and raw brick wall, typed-strip captions, one AC slam |
| On-screen hook | PLAN THE AC SPOT. |
| Duration | 26.53 s (voice 0.40 to 23.73 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R87_ac_spot_michael.mp4` (44.2 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.92 | No AC now? Plan for one anyway. |
| L02 | 3.27 | 8.15 | It needs a power point, a pipe hole to the outside, and a drain for the water. |
| L03 | 8.55 | 12.72 | Plus a spot outside for the outdoor unit, that someone can reach. |
| L04 | 13.17 | 17.18 | Mark the wall in each bedroom, and leave the sleeve and point ready. |
| L05 | 17.48 | 21.07 | Tell your electrician and plumber before the walls are plastered. |
| L06 | 21.57 | 23.73 | Save this before the wiring starts. |

## 2. Caption

See `R87_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the AC point requirements. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r87-ac-spot/lines.json r87-ac-spot/audio_michael r87-ac-spot/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 26.53 s (target voice end 23.73 + 2.8 = 26.53) · 795 frames (26.53 x 30 = 795.9) · -14.0 LUFS · peak -1.9 dBFS (ebur128 on the MP4) · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: PLAN THE AC SPOT. Slam on "one" (2.02 s): the indoor AC lands in the dashed spot.
- For the reviewer (electrician, [VERIFY] AC point requirements): the wall section shows the hole sloping down to the outside, with the drain hose sharing it and running down to a gully. The power point is a generic 3-pin socket beside the unit. The outdoor unit is drawn on a balcony floor; the script only says "a spot outside". No rating, size, height or distance is shown.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
