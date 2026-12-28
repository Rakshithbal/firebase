# R90 · "Will your car fit, with the doors open?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (R71 canvas engine): navy grid, Fraunces headline, Plex Mono labels, code-drawn plans and sections, one orange idea per scene, one slam in the hook |
| On-screen hook | MEASURE THE CAR. |
| Duration | 25.00 s (voice 0.40 to 22.21 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R90_car_doors_michael.mp4` (11.6 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.74 | The car fits in the parking. Can you open its doors? |
| L02 | 4.09 | 8.54 | Measure your car, and the space you need to open the doors and walk around it. |
| L03 | 8.94 | 11.70 | Think about the next car too, which may be bigger. |
| L04 | 12.14 | 16.07 | Check the gate width, the turn from the road, and any column in the way. |
| L05 | 16.38 | 19.58 | Give these to your architect before the plan is drawn. |
| L06 | 20.08 | 22.21 | Save this before you plan your parking. |

## 2. Caption

See `R90_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r90-car-doors/lines.json r90-car-doors/audio_michael r90-car-doors/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- No car, door, gate or parking sizes are shown: length, width and gate width all carry a question mark.
- The cars are generic shapes with no brand; the turn and the column position are illustrative.
