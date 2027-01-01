# R222 · "Why bathroom doors rot from the bottom": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js): 3D hook card with a lens, four numbered panels, save card, logo end card |
| On-screen hook | PROTECT THE BOTTOM. |
| Duration | 28.36 s (voice 0.40 to 25.56 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R222_bathroom_door_michael.mp4` (4.4 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (contractor or carpenter) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.35 | Look at the bottom of an old bathroom door. That's where it starts. |
| L02 | 4.70 | 8.65 | Water splashes there every day, and the bottom edge soaks it up. |
| L03 | 9.05 | 13.22 | Wood can swell, peel and go soft. Then the door stops closing. |
| L04 | 13.67 | 19.03 | Ask for a door made for wet places, with every edge sealed, even the bottom one. |
| L05 | 19.33 | 22.84 | And keep a small gap below it, so it doesn't stand in water. |
| L06 | 23.34 | 25.56 | Save this before you order the doors. |

## 2. Caption

See `R222_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (contractor or carpenter)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that the bottom edge soaks up water first | ☐ | |
| V2 | **[VERIFY]** that sealing every edge helps. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r222-bathroom-door/lines.json r222-bathroom-door/audio_michael r222-bathroom-door/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The damage on the old door is exaggerated so it can be seen on a phone.
- In panel 1 the orange patch shows water climbing into the wood from the bottom edge. Contractor to confirm this is a fair picture (V1).
- Panel 4 is a section: the bathroom floor slopes away from the door and water collects at the low end. No gap size or slope is given.
