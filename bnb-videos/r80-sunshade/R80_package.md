# R80 · "Every window needs a sunshade": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js + canvas): hook card with one slam, four-panel manual page with camera zooms, live 3D panels, save card, logo end card |
| On-screen hook | SHADE EVERY WINDOW. |
| Duration | 25.79 s (voice 0.40 to 22.99 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R80_sunshade_michael.mp4` (5.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.50 | A window without a sunshade lets in more than light. |
| L02 | 3.85 | 8.30 | A small projection above it keeps rain off the frame, and cuts harsh sun. |
| L03 | 8.70 | 12.60 | Without one, rain runs down the wall and can leak around the frame. |
| L04 | 13.04 | 16.66 | It's cast with the lintel, so it has to be in the plan early. |
| L05 | 16.96 | 20.44 | Ask your engineer about the right depth for each side of the house. |
| L06 | 20.94 | 22.99 | Save this before the lintel goes up. |

## 2. Caption

See `R80_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that sunshades are cast with the lintel | ☐ | |
| V2 | **[VERIFY]** leak wording. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r80-sunshade/lines.json r80-sunshade/audio_michael r80-sunshade/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The hook deliberately shows a window with no sunshade. The orange dashes mark the missing one.
- Panel 3 shows the lintel and sunshade as one piece of concrete with shuttering and props below. The steel is only a simple indication, not a reinforcement detail. Please confirm "cast with the lintel" for your site practice.
- The shape, slope and depth of the sunshade are illustrative. No size is stated, and no side of the house is said to need more.
- "Can leak at the frame" is worded as a possibility, as in the script.
- Checked from stills, the contact sheet and measured loudness (-13.9 LUFS, at the edge of the allowed range). Nobody has listened to or watched the full video yet.
