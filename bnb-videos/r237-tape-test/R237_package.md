# R237 · "Can I paint over old paint?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, one orange idea per scene, logo end card |
| On-screen hook | TRY THE TAPE TEST. |
| Duration | 29.83 s (voice 0.40 to 27.03 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R237_tape_test_michael.mp4` (13.1 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (painting contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.30 | "Can I paint over the old paint?" Sometimes. Try this first. |
| L02 | 4.65 | 8.24 | Press a strip of sticky tape on the wall, and pull it off fast. |
| L03 | 8.64 | 12.18 | If old paint comes off with it, the new coat can peel too. |
| L04 | 12.63 | 18.91 | Then scrape off the loose paint first, with a mask on and children away. Fix damp patches too. |
| L05 | 19.21 | 23.45 | If the tape comes off clean, ask your painter about sanding and primer. |
| L06 | 23.95 | 27.03 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R237_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (painting contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that the tape test is a fair first check | ☐ | |
| V2 | **[VERIFY]** that loose paint must be removed first | ☐ | |
| V3 | **[VERIFY]** the dust precautions for old paint, which may contain lead, including while sanding. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r237-tape-test/lines.json r237-tape-test/audio_michael r237-tape-test/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: wall elevation, press-and-pull pair, section through the wall face, four safety panes, exploded paint layers.
- The mask and scraper are shown as objects, no person. "Children away" is shown as toys outside a shut door.
- Old paint may contain lead. The reviewer should confirm the mask type and dust precautions, also for the sanding step, before posting. The picture shows a simple dust mask and names no type.
