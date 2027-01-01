# R206 · "One odd step can trip everyone": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js): 3D hook card, four numbered panels, save card, logo end card |
| On-screen hook | MAKE THEM ALL EQUAL. |
| Duration | 28.43 s (voice 0.40 to 25.63 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R206_equal_steps_michael.mp4` (3.2 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.42 | One step is a little taller than the rest. That's the one you'll trip on. |
| L02 | 4.76 | 9.12 | After two or three steps, your feet expect the next one to be the same. |
| L03 | 9.52 | 13.98 | The first and last steps often change, when the floor tiles go in later. |
| L04 | 14.43 | 18.55 | So the tile thickness has to be added in before the steps are made. |
| L05 | 18.85 | 23.01 | Ask your engineer to check every step height, with the tiles included. |
| L06 | 23.51 | 25.63 | Save this before your stairs are cast. |

## 2. Caption

See `R206_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that uneven steps are a trip risk | ☐ | |
| V2 | **[VERIFY]** that floor finishes can change the first and last step. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r206-equal-steps/lines.json r206-equal-steps/audio_michael r206-equal-steps/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Panel 1 uses a plain shoe as an object, no person. The tall step is exaggerated so it is easy to see.
- Panel 2 and 3 show only the floor tile going in, so the change to the first and last step is clear. Stairs usually get their own finish too; panel 4 shows both. Engineer to confirm the picture is fair.
- No step height, tile thickness or other figure is shown.
