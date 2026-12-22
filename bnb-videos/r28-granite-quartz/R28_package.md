# R28 · "Granite or quartz for the kitchen counter?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R14 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one slam (ASK 3 FIRST stamp) |
| On-screen hook | STAINS · HEAT · JOINTS |
| Duration | 30.72 s (voice 0.40 to 27.92 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R28_granite_quartz_michael.mp4` (21.1 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.31 | Granite or quartz for your kitchen counter? Ask three questions before you pay. |
| L02 | 5.66 | 9.51 | One. Stains. What happens when turmeric or oil sits on it? |
| L03 | 9.91 | 13.34 | Two. Heat. Can a hot vessel go straight on it, or not? |
| L04 | 13.79 | 17.82 | Three. Joints. How many will your counter need, and where will they fall? |
| L05 | 18.12 | 22.20 | Ask the supplier for a sample, and test it the way you actually cook. |
| L06 | 22.70 | 25.46 | Compare quotes only after these three are answered. |
| L07 | 25.81 | 27.92 | Save this before you choose your counter. |

## 2. Caption

See `R28_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (the reel makes no material claims). If the editor adds any stain or heat claim, the engineer or supplier must confirm it. | ☐ | Nothing to confirm as built. |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r28-granite-quartz/lines.json r28-granite-quartz/audio_michael r28-granite-quartz/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
