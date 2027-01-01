# R213 · "Where will the meters go?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | EASY TO READ. DRY. |
| Duration | 28.89 s (voice 0.40 to 26.09 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R213_meter_place_michael.mp4` (11.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician and electricity office) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.87 | Someone has to read your electricity meter. Can they reach it? |
| L02 | 4.22 | 8.60 | If it's inside the house or behind the car, every visit is a problem. |
| L03 | 9.00 | 13.09 | Plan a spot near the gate that's easy to see, and covered from rain. |
| L04 | 13.54 | 17.72 | Keep the water meter separate, so a leak can't reach the electricity. |
| L05 | 18.02 | 23.46 | Ask the electricity office and your electrician where it's allowed, before you build that wall. |
| L06 | 23.96 | 26.09 | Save this before your compound wall. |

## 2. Caption

See `R213_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician and electricity office)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** where a meter may be placed | ☐ | |
| V2 | **[VERIFY]** that it should be dry and away from the water meter. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r213-meter-place/lines.json r213-meter-place/audio_michael r213-meter-place/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: view from the road (hook), two-room pair, gate-side niche in the rain, close-up of two meters, wall still to be built.
- The ticks beside "Electricity office" and "Your electrician" mean "ask them", not that approval was given.
- The meters are generic boxes with no readings or brand. No wiring or open meter is shown.
- Electrician and electricity office: please confirm the gate-side spot and the gap to the water meter (V1, V2).
