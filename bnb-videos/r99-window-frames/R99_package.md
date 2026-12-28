# R99 · "Window frames: what to check": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js + canvas): hook card with one slam, four-panel manual page with camera zooms, live 3D panels, save card, logo end card |
| On-screen hook | IT SHOULD CLOSE TIGHT. |
| Duration | 26.23 s (voice 0.40 to 23.43 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R99_window_frames_michael.mp4` (3.6 MB): -14.0 LUFS integrated, peak -1.5 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.33 | UPVC, aluminium or wood? Whatever you choose, check these first. |
| L02 | 4.68 | 8.52 | The window should open smoothly and close tight, with no gaps. |
| L03 | 8.92 | 12.53 | Look at the seals and locks, and how the frame meets the wall. |
| L04 | 12.97 | 16.92 | Ask how rain is kept out at the bottom, and how the gap is sealed. |
| L05 | 17.22 | 20.87 | Ask your contractor which suits your budget, the weather and upkeep. |
| L06 | 21.37 | 23.43 | Save this before you order windows. |

## 2. Caption

See `R99_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r99-window-frames/lines.json r99-window-frames/audio_michael r99-window-frames/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Panel 3 is a generic, not-to-scale section of the bottom of a window (sloping sill, drip, sealant). The script has no [VERIFY] items, but a quick technical look at this drawing is worthwhile.
- UPVC, aluminium and wood are shown as equals, with the same questions for budget, weather and upkeep. No winner is suggested.
- The 3D window has a sunshade above it, to match R80. This script doesn't mention one.
- Audio peak is -1.5 dBFS, exactly at the brief's limit.
- Checked from stills, the contact sheet and measured loudness. Nobody has listened to or watched the full video yet.
