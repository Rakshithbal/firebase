# R227 · ""Two coats of paint." Is that all?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): painted wall and roller hook, a wall peeled back step by step, a step list with a blank product column, a room with a covered floor, one orange plate slam |
| On-screen hook | WHAT COMES BEFORE? |
| Duration | 27.43 s (voice 0.40 to 24.63 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R227_two_coats_michael.mp4` (45.6 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (painting contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.45 | "Two coats of paint", says the quote. What's under them? |
| L02 | 3.80 | 8.79 | A good paint job has steps before the colour. Cleaning, putty, sanding, primer. |
| L03 | 9.19 | 13.35 | If only the coats are written, the rest may be skipped, or charged later. |
| L04 | 13.80 | 17.40 | Ask for every step in the quote, with the name of the product. |
| L05 | 17.70 | 21.73 | And ask who'll cover the floor, and who'll touch up the marks at the end. |
| L06 | 22.23 | 24.63 | Save this before you say yes to a painter. |

## 2. Caption

See `R227_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (painting contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the steps that usually come before the colour coats. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r227-two-coats/lines.json r227-two-coats/audio_michael r227-two-coats/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
