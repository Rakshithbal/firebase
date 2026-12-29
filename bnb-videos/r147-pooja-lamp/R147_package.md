# R147 · "Pooja space: plan for the lamp": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, navy editorial board): Niche elevation, ventilation section pair, clear space round the flame, unit with light, plug and drawer, house plan; Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | PLAN FOR THE LAMP. |
| Duration | 25.96 s (voice 0.40 to 23.16 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R147_pooja_lamp_michael.mp4` (11.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.29 | Planning a pooja space? Think about the lamp too. |
| L02 | 3.64 | 7.51 | A lamp and incense need air, or smoke can mark the ceiling. |
| L03 | 7.91 | 11.24 | Keep curtains and low shelves well away from the flame. |
| L04 | 11.69 | 15.66 | Add a small light, one plug point, and a drawer for oil and wicks. |
| L05 | 15.96 | 20.22 | Follow your family's custom for the place, and tell your architect early. |
| L06 | 20.72 | 23.16 | Save this before you finalise your plan. |

## 2. Caption

See `R147_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r147-pooja-lamp/lines.json r147-pooja-lamp/audio_michael r147-pooja-lamp/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

Drawn with a lamp and a plain niche only: no deity images and no people. The clear space around the flame is shown without any distance, because the script gives none.
