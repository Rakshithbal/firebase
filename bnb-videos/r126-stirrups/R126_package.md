# R126 · "Check the rings": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61/R64 engine): hook card over a 3D steel cage, four-panel manual page, live 3D panels |
| On-screen hook | CHECK THE RINGS. |
| Duration | 26.17 s (voice 0.40 to 23.37 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R126_stirrups_michael.mp4` (4.0 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.75 | These small steel rings do a big job. |
| L02 | 3.10 | 7.73 | They're called stirrups. They wrap around the long bars in columns and beams. |
| L03 | 8.13 | 11.80 | They hold those bars in place, and add strength of their own. |
| L04 | 12.25 | 16.61 | The gap between them is on the drawing. It may be closer near the ends. |
| L05 | 16.91 | 20.56 | Check that gap with your engineer, before the shuttering closes. |
| L06 | 21.06 | 23.37 | Save this before your next column goes up. |

## 2. Caption

See `R126_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what stirrups do | ☐ | |
| V2 | **[VERIFY]** that spacing is on the drawing and may be closer near the ends. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r126-stirrups/lines.json r126-stirrups/audio_michael r126-stirrups/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Rings are drawn around the outside of the long bars, with both ends hooked in at a corner.
- Panel 2 shows bars bowing out without rings. It is exaggerated on purpose. Engineer to confirm the picture is fair.
- The gap is shown closer near the ends, as the line says "may be". No spacing figure appears, and the sample drawing has blank lines.
