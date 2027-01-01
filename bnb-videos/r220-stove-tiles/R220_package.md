# R220 · "Tile the wall behind your stove": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | OIL CLIMBS THE WALL. |
| Duration | 25.85 s (voice 0.40 to 23.05 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R220_stove-tiles_michael.mp4` (11.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.04 | Look at the wall behind your stove. That's where the oil goes. |
| L02 | 4.39 | 7.84 | Every time you fry something, small drops land on it. |
| L03 | 8.24 | 11.33 | On paint, the oil soaks in and leaves a yellow patch. |
| L04 | 11.78 | 14.93 | On tiles or smooth stone, you can wipe it off. |
| L05 | 15.23 | 20.34 | So tile that wall. Decide how high and how wide before the kitchen is painted. |
| L06 | 20.84 | 23.05 | Save this before you finish your kitchen. |

## 2. Caption

See `R220_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (general guidance only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r220-stove-tiles/lines.json r220-stove-tiles/audio_michael r220-stove-tiles/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: kitchen elevation (hook), side view, painted wall face beside a section, tile and stone close-ups with a section strip, elevation with the tiled area.
- The tiled area covers only the wall behind and beside the stove. Its height and width stay questions, with no sizes shown.
- No flame is drawn. Oil is shown in yellow; orange marks only where it lands.
