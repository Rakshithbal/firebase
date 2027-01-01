# R201 · "The switch behind the door": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | WHICH SIDE OPENS? |
| Duration | 26.70 s (voice 0.40 to 23.91 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R201_switch-side_michael.mp4` (11.7 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.33 | You open the door in the dark. Where's the switch? Behind the door. |
| L02 | 4.68 | 8.78 | It happens when the switch is marked before the door side is decided. |
| L03 | 9.18 | 12.50 | Draw every door on the plan, with the way it opens. |
| L04 | 12.95 | 16.87 | Then put the switch on the handle side, where your hand lands first. |
| L05 | 17.17 | 21.24 | Walk through the rooms with your electrician before the walls are cut. |
| L06 | 21.74 | 23.91 | Save this before your wiring starts. |

## 2. Caption

See `R201_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r201-switch-side/lines.json r201-switch-side/audio_michael r201-switch-side/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: dark room plan (hook), front view in two steps, full house plan, front view at the door, plan with a walking route.
- The house plan is an invented sample and is labelled so. It shows four doors and no sizes.
- The switch in L04 sits just beyond the handle side of the door frame. The exact distance and height are left to the electrician.
