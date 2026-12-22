# R47 · "Exterior paint that survives the monsoon": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R02/R22/R26 engine): paper, Inter + Plex Mono, three.js wall with plaster, primer and paint layers pulling apart, one orange idea per scene, one slam |
| On-screen hook | PAINT FOR THE RAIN. |
| Duration | 33.22 s (voice 0.40 to 30.07 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R47_exterior_paint_michael.mp4` (3.8 MB): -14.0 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (painter or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.84 | Your outside walls take every monsoon. Ask for paint that can too. |
| L02 | 5.19 | 11.44 | Exterior and interior paints are made for different jobs. Ask for one meant for outside walls. |
| L03 | 11.84 | 16.52 | The wall must be dry and sound before painting, and cracks should be filled first. |
| L04 | 16.98 | 20.70 | Ask about the primer, and how many coats the painter will apply. |
| L05 | 21.00 | 24.62 | Get the product, primer and number of coats written in the quote. |
| L06 | 25.12 | 27.65 | And paint before the rains, not during them. |
| L07 | 28.00 | 30.07 | Save this before you paint outside. |

## 2. Caption

See `R47_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (painter or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** prep steps, primer and coats advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r47-exterior-paint/lines.json r47-exterior-paint/audio_michael r47-exterior-paint/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
