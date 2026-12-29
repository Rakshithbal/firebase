# R137 · "Fill the bathroom floor before you tile it": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | HOLD WATER FIRST. |
| Duration | 25.30 s (voice 0.40 to 22.50 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R137_bathroom-pond-test_michael.mp4` (11.6 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.23 | Bathroom waterproofing done? Test the floor before the tiles. |
| L02 | 4.58 | 7.93 | Block the drain, and let a little water stand on the floor. |
| L03 | 8.33 | 11.94 | Then go to the room below, and look up for any damp patch. |
| L04 | 12.39 | 14.82 | Check the outside of the bathroom walls too. |
| L05 | 15.12 | 19.44 | Ask your engineer how long to hold it, and fix any leak before tiling. |
| L06 | 19.94 | 22.50 | Save this before the bathroom tiles go in. |

## 2. Caption

See `R137_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the standing-water test before tiling | ☐ | |
| V2 | **[VERIFY]** how much water and for how long is the engineer's call. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r137-bathroom-pond-test/lines.json r137-bathroom-pond-test/audio_michael r137-bathroom-pond-test/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
