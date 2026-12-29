# R159 · "Test the hinges": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61/R64 engine): hook card over a live 3D model, four-panel manual page, live 3D panels |
| On-screen hook | TEST THE HINGES. |
| Duration | 25.29 s (voice 0.40 to 22.49 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R159_cupboard_hinges_michael.mp4` (3.0 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.44 | Open this cupboard the way you will on a busy morning. |
| L02 | 3.79 | 7.38 | We look at the shutter. But the hinges do the work, every day. |
| L03 | 7.78 | 11.34 | Check that the doors sit level, don't rub, and stay closed. |
| L04 | 11.79 | 14.75 | Pull each drawer all the way out, with some weight in it. |
| L05 | 15.05 | 19.68 | Ask your carpenter which hinges and channels you're getting, and have it in the quote. |
| L06 | 20.18 | 22.49 | Save this before you order your cupboards. |

## 2. Caption

See `R159_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r159-cupboard-hinges/lines.json r159-cupboard-hinges/audio_michael r159-cupboard-hinges/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The cupboard is a plain two-door, two-drawer unit. No brand, price or load figure appears.
- "Shutter" is the local word for a cupboard door, so the door carries that label once.
- The quote is a blank sample, labelled as an illustration, with only fitting names on it.
