# R94 · "Where will the inverter live?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook with the lights going out, dark desk after, drawn inverter and battery, ventilated corner, backup and mains-only diagram, floor plan with backup points, electrician checklist, typed-strip captions, one inverter slam |
| On-screen hook | GIVE IT A SPOT. |
| Duration | 26.16 s (voice 0.40 to 23.36 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R94_inverter_spot_michael.mp4` (43.5 MB): -14.0 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.84 | Power cuts happen. Where will your inverter and battery go? |
| L02 | 4.19 | 8.57 | They need a dry, ventilated spot, away from water, kids and heat. |
| L03 | 8.97 | 12.78 | And the wiring should be planned so the right points run on backup. |
| L04 | 13.23 | 17.61 | Decide which lights, fans and sockets need backup, room by room. |
| L05 | 17.91 | 20.69 | Tell your electrician before the wiring starts. |
| L06 | 21.19 | 23.36 | Save this before the wiring starts. |

## 2. Caption

See `R94_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** placement advice | ☐ | |
| V2 | **[VERIFY]** backup circuit planning. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r94-inverter/lines.json r94-inverter/audio_michael r94-inverter/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 26.16 s (target voice end 23.36 + 2.8 = 26.16) · 784 frames (26.16 x 30 = 784.8) · -14.0 LUFS · peak -2.0 dBFS (ebur128 on the MP4) · 1080x1920, 30 fps, H.264 + AAC
- On-screen hook: GIVE IT A SPOT. Slam on "inverter" (2.42 s); the room goes dark on "cuts".
- For the reviewer (electrician, [VERIFY] placement and backup circuits): the wiring scene is an idea diagram (mains feeds the inverter and a mains-only group; the inverter feeds the backup group), not a wiring drawing. Which points are orange on the plan and ticked on the list (hall, bedrooms, kitchen light) is only a sample. "Kids" is shown with toys, no child. No rating, backup time or clearance is shown.
- Not verified: the mix was measured, not listened to. Word times are estimated by length, not forced-aligned.
