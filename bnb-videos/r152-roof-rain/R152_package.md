# R152 · "Your roof can collect rain. Plan the pipes now": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, navy editorial board): House section in the rain, section with tank and recharge pit, trench pair, close-up of the first-rain leg and filter, site plan with a rules sheet; Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | KEEP THE RAIN. |
| Duration | 26.00 s (voice 0.40 to 23.21 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R152_roof_rain_michael.mp4` (12.1 MB): -13.9 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.86 | Every monsoon, your roof collects water. Where will it go? |
| L02 | 4.21 | 8.35 | With the right pipes, it can fill a tank, or soak back into the ground. |
| L03 | 8.75 | 11.83 | It's easier to plan before the pipes and paving are done. |
| L04 | 12.28 | 16.37 | It needs a filter, and a way to let the first dirty rain run off. |
| L05 | 16.67 | 20.61 | Ask your engineer what suits your plot, and check your local rules. |
| L06 | 21.11 | 23.21 | Save this before you plan your terrace. |

## 2. Caption

See `R152_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the filter and first-rain points | ☐ | |
| V2 | **[VERIFY]** (local authority) any rainwater rules. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r152-roof-rain/lines.json r152-roof-rain/audio_michael r152-roof-rain/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

For the engineer: the filter layers, the first-rain leg and the pit are shown only as ideas. No sizes, capacities or legal claims are given.
