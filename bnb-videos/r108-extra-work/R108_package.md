# R108 · "Extra work? Get it in writing first": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (r63-photo-pipes engine): pinned and taped sample papers on a cork board, one orange idea per scene, one slam in the hook |
| On-screen hook | PRICE BEFORE WORK. |
| Duration | 25.30 s (voice 0.40 to 22.51 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R108_extra_work_michael.mp4` (41.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.76 | "Small change, no problem." Then the bill arrives. |
| L02 | 4.11 | 7.46 | Any change from the plan or the quote is extra work. |
| L03 | 7.86 | 11.70 | Before it starts, write down what's changing, and what it will cost. |
| L04 | 12.15 | 15.23 | Both of you sign it, even if it's a simple note. |
| L05 | 15.53 | 19.70 | Keep all these notes together. They make the final bill easy to check. |
| L06 | 20.20 | 22.51 | Save this before you change anything on site. |

## 2. Caption

See `R108_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r108-extra-work/lines.json r108-extra-work/audio_michael r108-extra-work/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes
- For the engineer: the extras shown (one wall, kitchen shelf, kitchen window, switch) are illustrations. All rupee amounts are left blank.
