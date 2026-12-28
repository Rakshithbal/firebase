# R109 · "'Or equivalent': equivalent to what?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (r63-photo-pipes engine): pinned and taped sample papers on a cork board, one orange idea per scene, one slam in the hook |
| On-screen hook | EQUIVALENT TO WHAT? |
| Duration | 25.39 s (voice 0.40 to 22.59 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R109_or_equivalent_michael.mp4` (42.0 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.34 | Two words in your quote can swap your materials: "or equivalent". |
| L02 | 4.69 | 7.87 | It means a different product can be used, if it's "similar". |
| L03 | 8.27 | 12.14 | But similar to whom? Agree on what counts, before work starts. |
| L04 | 12.59 | 16.50 | Ask that any swap is shown to you first, and agreed in writing. |
| L05 | 16.80 | 20.23 | Your engineer can tell you if the swap is really equal. |
| L06 | 20.73 | 22.59 | Save this before you sign a quote. |

## 2. Caption

See `R109_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). Editor: no real brand names on screen. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r109-or-equivalent/lines.json r109-or-equivalent/audio_michael r109-or-equivalent/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes
- For the engineer: the "what counts as equal" list (size, material, finish, warranty) is an on-screen illustration; it is not in the voice script. Please check that it is a sensible list.
- Product A and Product B are generic sample taps, with no brand named.
