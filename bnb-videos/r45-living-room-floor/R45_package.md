# R45 · "Living room floor: what changes as the price goes up": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | SIZE · FINISH · MATCH |
| Duration | 34.70 s (voice 0.40 to 31.90 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R45_living_room_floor_michael.mp4` (15.3 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (tiler or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.08 | Living room floor. What changes as the price goes up? |
| L02 | 4.43 | 9.46 | Mostly three things: tile size, surface finish, and how well the tiles match. |
| L03 | 9.86 | 14.89 | Bigger tiles mean fewer joints, but need a very level base and careful laying. |
| L04 | 15.34 | 19.83 | Glossy finishes look rich, but can show scratches and get slippery when wet. |
| L05 | 20.13 | 25.10 | And better grades usually mean more even size and colour from tile to tile. |
| L06 | 25.60 | 29.52 | Ask your tiler what base the tile size needs, before you buy. |
| L07 | 29.87 | 31.90 | Save this before you pick your floor. |

## 2. Caption

See `R45_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (tiler or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the big-tile base requirement | ☐ | |
| V2 | **[VERIFY]** the "better grade = more consistent" claim. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r45-living-room-floor/lines.json r45-living-room-floor/audio_michael r45-living-room-floor/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
