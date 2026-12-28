# R106 · "'Approx' in your quote: approximately what?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (r63-photo-pipes engine): pinned and taped sample papers on a cork board, one orange idea per scene, one slam in the hook |
| On-screen hook | APPROX = ASK. |
| Duration | 25.62 s (voice 0.40 to 22.82 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R106_approx_michael.mp4` (42.5 MB): -14.0 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.58 | One small word in your quote can change the final bill: "approx". |
| L02 | 4.93 | 9.40 | When quantities say approximate, the bill follows what's actually used. |
| L03 | 9.80 | 13.29 | Ask how each quantity was worked out, and from which drawing. |
| L04 | 13.74 | 17.06 | Agree how changes will be measured, and who checks them. |
| L05 | 17.36 | 20.46 | Your engineer can check the quantities against the drawing. |
| L06 | 20.96 | 22.82 | Save this before you sign a quote. |

## 2. Caption

See `R106_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). Editor: any quote shown must be a labelled sample. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r106-approx/lines.json r106-approx/audio_michael r106-approx/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes
- For the engineer: the cement-bag drawings (4 dashed outlines on the quote, 6 bags on the bill) are illustrative, not real quantities.
- "Length x height x thickness" and "tape + note, together" are on-screen illustrations; they are not in the voice script.
