# R166 · "Is tax inside that total?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia, cinematic-film engine): corkboard hook, taped sample papers and code-drawn site objects, typed captions, one orange idea per scene, one slam |
| On-screen hook | TAX IN OR OUT? |
| Duration | 25.60 s (voice 0.40 to 22.80 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R166_tax_in_total_michael.mp4` (42.6 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (CA) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.93 | Two quotes, same total. But is the tax inside both? |
| L02 | 4.28 | 8.02 | Look for the small words: "inclusive", or "taxes extra". |
| L03 | 8.42 | 10.81 | If nothing is written, ask. Don't assume. |
| L04 | 11.27 | 15.03 | Ask both for a total with everything in it, and then compare. |
| L05 | 15.33 | 20.23 | Ask for a proper bill as well. If the tax part isn't clear, ask your C-A. |
| L06 | 20.73 | 22.80 | Save this before you compare quotes. |

## 2. Caption

See `R166_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (CA)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the general wording on tax-inclusive and tax-extra quotes. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r166-tax-in-total/lines.json r166-tax-in-total/audio_michael r166-tax-in-total/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
