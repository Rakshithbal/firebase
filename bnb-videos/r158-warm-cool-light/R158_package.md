# R158 · "Warm light or cool light? Try one first": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | STYLE EXPERIMENT (not Blueprint): one painted room multiplied by a light map, so real warm and cool light falls on the walls and furniture; BNB header, captions, colours and end card kept |
| On-screen hook | TRY ONE FIRST. |
| Duration | 24.70 s (voice 0.40 to 21.89 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R158_warm_cool_light_michael.mp4` (7.0 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.01 | Same room, two bulbs, two different moods. |
| L02 | 3.36 | 8.54 | Warm light looks yellowish, and feels calm. Cool light looks whiter, and feels bright. |
| L03 | 8.94 | 12.28 | You may want one for the bedroom, and the other for the kitchen. |
| L04 | 12.73 | 15.15 | Mixing both in one room can look patchy. |
| L05 | 15.45 | 19.28 | Read the box, and try one at home before you buy the full set. |
| L06 | 19.78 | 21.89 | Save this before you buy your lights. |

## 2. Caption

See `R158_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (general guidance only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r158-warm-cool-light/lines.json r158-warm-cool-light/audio_michael r158-warm-cool-light/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

# R158 notes: this reel is a style experiment

It does not use the Blueprint look. One painted room is drawn in plain colours, then multiplied by a
light map, so the warm and cool light really changes the wall, sofa, floor and plant.

- Kept from the brand system: header, progress bar, captions, headline type, BNB navy and orange, one slam
  (on "two", when half the room switches to the other bulb), the save card and the logo end card.
- Changed: no grid paper and no white line drawing. The background is a dark navy fade.
- The bulb box is a sample. No wattage, colour temperature figure, brand or price is shown.
- To go back to Blueprint, rebuild from the r71-boundary engine with line drawings of the same five scenes.
