# R205 · "Will the sofa go up the stairs?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | MEASURE THE TURN. |
| Duration | 24.00 s (voice 0.40 to 21.21 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R205_sofa_stairs_michael.mp4` (10.3 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.25 | Your new sofa is here. Can it go up your stairs? |
| L02 | 3.60 | 6.84 | The straight part is easy. It gets stuck at the turn. |
| L03 | 7.24 | 11.06 | A bed, a fridge and a wardrobe all have to come the same way. |
| L04 | 11.51 | 14.55 | On the plan, trace the path from the gate to each room. |
| L05 | 14.86 | 18.37 | Check the gate, the door, the landing, and the height above the turn. |
| L06 | 18.87 | 21.21 | Save this before your staircase is built. |

## 2. Caption

See `R205_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r205-sofa-stairs/lines.json r205-sofa-stairs/audio_michael r205-sofa-stairs/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: staircase view (hook), top view of the stairs, room view, ground-floor plan, section from gate to landing.
- The stair, plan and furniture are invented samples. No sizes or heights are shown; the double arrows mark what to measure.
