# R200 · "Where do you turn the water off?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | FIND THE VALVE. |
| Duration | 25.30 s (voice 0.40 to 22.51 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R200_water-valve_michael.mp4` (11.3 MB): -13.9 LUFS integrated, peak -1.5 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.43 | A tap breaks at night. Where do you turn the water off? |
| L02 | 3.78 | 7.18 | If you don't know, the whole tank can empty into your house. |
| L03 | 7.58 | 11.00 | Ask for a valve for each bathroom and one for the kitchen. |
| L04 | 11.45 | 15.46 | Then you can close one place, and the rest of the house still has water. |
| L05 | 15.76 | 19.52 | Put them where a hand can reach, and write a label on each one. |
| L06 | 20.02 | 22.51 | Save this before your plumbing is closed up. |

## 2. Caption

See `R200_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that separate valves can close one bathroom or the kitchen while the rest still has water. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r200-water-valve/lines.json r200-water-valve/audio_michael r200-water-valve/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: bathroom at night (hook), house section with the tank draining, pipe diagram, house section with one line shut, close-up of labelled valves beside a door for height.
- Each bathroom and the kitchen has its own pipe down from the tank, with one valve on it. Please confirm this is a fair picture (V1).
- A lever along the pipe means open, across the pipe means closed.
- The dashed line in L05 only means "at hand height". No height is given.
