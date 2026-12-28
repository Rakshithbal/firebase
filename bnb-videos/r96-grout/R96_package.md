# R96 · "Grout: what fills the joints matters": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js + canvas): hook card with one slam, four-panel manual page with camera zooms, live 3D panels, save card, logo end card |
| On-screen hook | ASK ABOUT THE GROUT. |
| Duration | 28.20 s (voice 0.40 to 25.40 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R96_grout_michael.mp4` (4.3 MB): -14.0 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (tiler) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.56 | Your tiles are only as good as the lines between them. |
| L02 | 3.91 | 8.46 | Grout fills the joints. Poor grout can stain, crack, or let water in. |
| L03 | 8.86 | 13.52 | Ask which grout will be used, especially in bathrooms and kitchen counters. |
| L04 | 13.97 | 18.25 | Check the joints are filled fully, evenly, and cleaned before they set. |
| L05 | 18.55 | 22.76 | Ask your tiler which type suits wet areas, and how to keep it clean. |
| L06 | 23.26 | 25.40 | Save this before the tiling starts. |

## 2. Caption

See `R96_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (tiler)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** grout types for wet areas | ☐ | |
| V2 | **[VERIFY]** that poor grout can let water in. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r96-grout/lines.json r96-grout/audio_michael r96-grout/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- No grout type is named, because the script doesn't name one. Panel 4 poses it as a question for the tiler.
- The section in panel 1 (tile, joint, bed) is schematic and not to scale. "What poor grout can do" shows stain, crack and water in as possibilities.
- Panel 3 shows one half-filled joint to look for, then the surface being wiped with a sponge before the grout sets.
- Checked from stills, the contact sheet and measured loudness. Nobody has listened to or watched the full video yet.
