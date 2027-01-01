# R186 · "New concrete on old concrete": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (three.js): 3D hook card, four numbered panels, save card, logo end card |
| On-screen hook | CLEAN IT FIRST. |
| Duration | 26.16 s (voice 0.40 to 23.36 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R186_clean_joint_michael.mp4` (4.6 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.43 | New concrete doesn't grip a dusty surface well. |
| L02 | 3.78 | 7.26 | Your column starts on concrete that has already hardened. |
| L03 | 7.66 | 11.22 | Dust, mud or loose bits in between can leave a weak joint. |
| L04 | 11.67 | 15.44 | So that surface should be rough, clean and free of loose pieces. |
| L05 | 15.73 | 21.00 | Look inside the shuttering before the pour, and ask your engineer if the joint is ready. |
| L06 | 21.50 | 23.36 | Save this before your next pour. |

## 2. Caption

See `R186_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that dust or loose material weakens the joint | ☐ | |
| V2 | **[VERIFY]** that the old surface should be rough and clean. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r186-clean-joint/lines.json r186-clean-joint/audio_michael r186-clean-joint/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The hook shows a lump of new concrete landing on a dusty surface. It is a picture of the idea, not of how a column is poured.
- Panel 2 is a section through the joint. The dust layer is drawn thicker than real life so it can be seen.
- Panel 3 shows a wire brush cleaning a roughened surface. The script names no tool or method. Engineer to confirm this is a fair picture.
- Panel 4 looks down into the column shuttering with a light on the joint.
