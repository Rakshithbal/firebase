# R197 · "Thick plaster can hide a crooked wall": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | WHY SO THICK? |
| Duration | 23.63 s (voice 0.40 to 20.85 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R197_thick-plaster_michael.mp4` (10.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.69 | If the plaster is very thick in one place, ask why. |
| L02 | 4.04 | 6.36 | It may be hiding a wall that isn't straight. |
| L03 | 6.76 | 10.92 | Put on too thick in one go, plaster can sag, crack or come loose. |
| L04 | 11.37 | 14.85 | Check the wall with a string before the plaster, not after it. |
| L05 | 15.15 | 18.34 | If it's out of line, ask your engineer how to correct it. |
| L06 | 18.84 | 20.85 | Save this before plastering starts. |

## 2. Caption

See `R197_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that very thick plaster in one go can sag, crack or come loose | ☐ | |
| V2 | **[VERIFY]** that the wall should be checked first. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r197-thick-plaster/lines.json r197-thick-plaster/audio_michael r197-thick-plaster/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: wall section (hook), front view with a lens, three-step faults in section, wall seen from above with a string, wall in 3D view.
- The wall's bulge is drawn larger than life so it reads on a phone.
- L04 uses a tight horizontal string with the gap to the wall shown behind it. Please confirm it as a fair check before plastering.
