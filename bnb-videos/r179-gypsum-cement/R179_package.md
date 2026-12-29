# R179 · "Gypsum or cement plaster?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, large hatched sections, elevations and plans with callouts, one orange idea per scene, one slam |
| On-screen hook | SMOOTH OR TOUGH? |
| Duration | 27.36 s (voice 0.40 to 24.55 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R179_gypsum_cement_michael.mp4` (12.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.66 | Gypsum plaster, or cement plaster? You may end up using both. |
| L02 | 5.01 | 9.27 | Gypsum gives a smooth finish, and usually doesn't need water curing. |
| L03 | 9.67 | 14.50 | But it doesn't like water, so keep it out of bathrooms and off outside walls. |
| L04 | 14.95 | 18.86 | Cement plaster takes longer, but it handles damp and knocks better. |
| L05 | 19.16 | 21.81 | Ask your engineer which one goes on which wall. |
| L06 | 22.31 | 24.55 | Save this before the plastering starts. |

## 2. Caption

See `R179_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison | ☐ | |
| V2 | **[VERIFY]** that gypsum plaster isn't for wet areas or outside walls. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r179-gypsum-cement/lines.json r179-gypsum-cement/audio_michael r179-gypsum-cement/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
