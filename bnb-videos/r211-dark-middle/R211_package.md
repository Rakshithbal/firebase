# R211 · "The dark room in the middle": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint style experiment (tonal light box): filled dark rooms with real falling light, same navy header, Fraunces headline, captions, one orange idea per scene, one slam in the hook |
| On-screen hook | BRING LIGHT FROM ABOVE. |
| Duration | 31.00 s (voice 0.40 to 28.20 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R211_dark_middle_michael.mp4` (13.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.37 | Houses on both sides. So how does light reach the middle room? |
| L02 | 4.72 | 8.95 | Windows light the front and the back. The middle can stay dark all day. |
| L03 | 9.35 | 13.98 | Light can also come from above, through a small open space or a skylight. |
| L04 | 14.44 | 20.96 | A skylight must keep rain out. An open space needs a drain. Both must be safe to walk near. |
| L05 | 21.26 | 25.63 | Ask your architect early, because the slab has to be designed around it. |
| L06 | 26.13 | 28.20 | Save this before you freeze your plan. |

## 2. Caption

See `R211_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that an opening for light must be planned with the slab design | ☐ | |
| V2 | **[VERIFY]** the drain and the safety edge | ☐ | |
| V3 | **[VERIFY]** (local authority) any rules for open spaces. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r211-dark-middle/lines.json r211-dark-middle/audio_michael r211-dark-middle/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- STYLE EXPERIMENT: a tonal "light box" version of Blueprint. Rooms are filled dark planes, and the light is soft beams that fall and spread on the floor. Header, captions, colours, one slam, save card and end card are the standard ones.
- Drawing types: cross-section between two neighbours (hook), long section front to back, the same section with the roof opened, skylight and open-space close-ups, slab seen from above.
- L04: the skylight is raised on a kerb and sloped, the open-space floor falls to a drain, and both have a guard rail. Architect or engineer: please confirm (V1, V2).
- L05: the grid on the slab stands for the steel in general. It isn't a bar layout.
