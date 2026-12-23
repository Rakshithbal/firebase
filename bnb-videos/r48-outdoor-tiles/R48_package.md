# R48 · "Parking and outdoor tiles: don't use indoor tiles here": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R02/R22/R26/R47 engine): paper, Inter + Plex Mono, three.js parking floor (soil, base, mortar bed, tiles) pulling apart on "base", one orange idea per scene, one slam |
| On-screen hook | NOT AN INDOOR TILE. |
| Duration | 31.23 s (voice 0.40 to 28.44 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R48_outdoor_tiles_michael.mp4` (3.5 MB): -14.0 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (tiler or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.60 | Don't use indoor tiles in your parking. Here's why. |
| L02 | 3.95 | 7.07 | Outdoor floors take a car's weight, rain and sun. |
| L03 | 7.47 | 12.80 | They need tiles made for that: an anti-skid surface, and enough thickness for the load. |
| L04 | 13.25 | 17.58 | A smooth indoor tile can crack under a car, or get slippery when wet. |
| L05 | 17.88 | 22.60 | Ask if the tile is meant for parking or outdoor use, and check the box. |
| L06 | 23.10 | 26.02 | And ask your tiler what base it needs underneath. |
| L07 | 26.37 | 28.44 | Save this before you tile outside. |

## 2. Caption

See `R48_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (tiler or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** anti-skid and thickness advice | ☐ | |
| V2 | **[VERIFY]** that indoor tiles can crack under car load. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r48-outdoor-tiles/lines.json r48-outdoor-tiles/audio_michael r48-outdoor-tiles/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
