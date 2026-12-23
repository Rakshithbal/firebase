# R50 · "Steel quantity: check it against the drawing": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31-R33/R42 engine, cinematic-film Skia): cork desk, sample quote only, typed-strip captions, one orange idea per beat, one slam (the SAMPLE QUOTE lands on the hook word) |
| On-screen hook | STEEL: QUOTE vs DRAWING |
| Duration | 33.62 s (voice 0.40 to 30.82 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R50_steel_quantity_michael.mp4` (56.7 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.72 | Is the steel in your quote close to what your drawing needs? You can ask. |
| L02 | 5.07 | 10.11 | Steel is usually quoted by weight. The drawing shows the bars that are needed. |
| L03 | 10.51 | 15.55 | Your engineer can work out an estimate from the drawing, called a bar bending schedule. |
| L04 | 16.00 | 19.00 | Ask for it, and compare it with the quantity in the quote. |
| L05 | 19.30 | 25.67 | A big gap either way is worth a question. Too little can be a safety problem. Too much is your money. |
| L06 | 26.17 | 28.55 | Then check deliveries against what's billed. |
| L07 | 28.90 | 30.82 | Save this before you order steel. |

## 2. Caption

See `R50_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the bar bending schedule description and its use for estimates. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r50-steel-quantity/lines.json r50-steel-quantity/audio_michael r50-steel-quantity/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
