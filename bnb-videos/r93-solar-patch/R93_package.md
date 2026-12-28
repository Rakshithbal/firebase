# R93 · "Leave room on the terrace for solar": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, 3D terrace drawing seen from above with sun and shadows worked out for Karnataka, south-facing panels, sliding tank and stair room, pipe for the wires, installer checks on a sample plan; sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | KEEP A SUNNY PATCH. |
| Duration | 28.60 s (voice 0.40 to 25.79 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R93_solar_patch_michael.mp4` (14.5 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (solar installer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.28 | Thinking about solar panels someday? Keep a patch of terrace free. |
| L02 | 4.63 | 9.14 | Panels need open sun for most of the day, with nothing casting shade. |
| L03 | 9.54 | 14.17 | A water tank, staircase room or parapet in the wrong spot can shade them. |
| L04 | 14.62 | 18.99 | Plan the tank and stair room on one side, and leave a pipe for the wires. |
| L05 | 19.29 | 23.19 | Ask a solar installer to look at the plan before the terrace is built. |
| L06 | 23.69 | 25.79 | Save this before you plan your terrace. |

## 2. Caption

See `R93_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (solar installer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** shading and wiring-pipe advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r93-solar-patch/lines.json r93-solar-patch/audio_michael r93-solar-patch/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Sun and shadows are calculated for a latitude of about 15 degrees north, with north marked on every terrace drawing. Panels tilt to face south. Scene 2 is a March/September day (sun rises east, crosses slightly south, sets west). Scenes 3, 4 and 6 use a low December afternoon sun, the long-shadow case, labelled "Low sun" on screen without the month.
- Around May to July the midday sun in Karnataka is slightly north, so a tank or stair room on the north side can throw a short shadow south at noon. The reel does not show this; the voice only says "one side". The solar installer should confirm the side for each house.
- The number of panels, the row gap, the tilt and the terrace size are drawing choices only. Nothing on screen or in the voice states them.
- The orange pipe is an idea drawing: panels, a sleeve through the slab by the parapet, then down the wall to a small box with a lightning mark. Pipe size, waterproofing round the opening, earthing and the real route are not shown.
- Scene 5 shows three checks (shade, space, pipe). They sum up the script; the voice does not list them.
