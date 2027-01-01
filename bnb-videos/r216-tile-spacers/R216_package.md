# R216 · "The small plastic piece between your tiles": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js): 3D hook card, four numbered panels, save card, logo end card |
| On-screen hook | SAME GAP EVERYWHERE. |
| Duration | 27.85 s (voice 0.40 to 25.05 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R216_tile_spacers_michael.mp4` (4.1 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (tile contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.22 | This tiny piece of plastic can make your floor look neat, or not. |
| L02 | 4.58 | 8.61 | It's a tile spacer. It keeps the same gap between every tile. |
| L03 | 9.01 | 13.51 | Without it, the gaps change a little each time, and the lines start to bend. |
| L04 | 13.96 | 17.06 | The gap also gives the grout a proper place to fill. |
| L05 | 17.36 | 22.41 | Ask your tiler to use spacers, and look along the lines before the grout goes in. |
| L06 | 22.91 | 25.05 | Save this before your tiling starts. |

## 2. Caption

See `R216_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (tile contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what spacers do | ☐ | |
| V2 | **[VERIFY]** that the gap gives grout a proper place to fill. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r216-tile-spacers/lines.json r216-tile-spacers/audio_michael r216-tile-spacers/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The gaps in panel 2 are drawn wider and more uneven than real life so the bend is easy to see.
- Cross spacers are shown sitting at the tile corners. Your tiler may use another type. Spacers are usually taken out or kept below the surface before grouting; the script does not cover this, so it is not shown.
- No tile size, gap width or brand is shown.
