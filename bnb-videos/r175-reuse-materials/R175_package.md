# R175 · "Sort it first": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Style experiment: layered paper-cut collage; the old house comes apart into sorted piles in stop-motion steps |
| On-screen hook | SORT IT FIRST. |
| Duration | 29.23 s (voice 0.40 to 26.43 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R175_reuse_materials_michael.mp4` (9.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.59 | "Can I reuse bricks and steel from my old house?" Some of it, maybe. |
| L02 | 4.94 | 9.78 | Whole, clean bricks may be fine for small walls, if your engineer agrees. |
| L03 | 10.18 | 13.74 | Old steel is different. You can't see what it has been through. |
| L04 | 14.19 | 18.03 | Doors, windows and stone may have more life left in them. |
| L05 | 18.33 | 22.85 | Sort it into piles, and show your engineer before any of it goes back in. |
| L06 | 23.35 | 26.43 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R175_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the guidance on reusing bricks and the caution on old steel. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r175-reuse-materials/lines.json r175-reuse-materials/audio_michael r175-reuse-materials/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- **Style experiment.** This reel is not in Blueprint. It is a layered paper-cut collage: the old house is built from cut-paper pieces that come apart into sorted piles, moved in small stop-motion steps. Header, captions, colours, one slam and end card follow the house rules. If the look is not wanted, the same script can be rebuilt in Blueprint.
- "Bent, rusted, overloaded" are examples of what old steel may have been through. Engineer to confirm they are fair.
- The list on the clipboard is a sample with blank lines. The words "may" and "if your engineer agrees" are kept on screen.
