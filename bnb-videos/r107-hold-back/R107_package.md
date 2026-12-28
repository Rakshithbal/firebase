# R107 · "Hold a small part back until the snags are fixed": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (r63-photo-pipes engine): pinned and taped sample papers on a cork board, one orange idea per scene, one slam in the hook |
| On-screen hook | FIX, THEN FINAL PAY. |
| Duration | 25.69 s (voice 0.40 to 22.89 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R107_hold_back_michael.mp4` (42.8 MB): -14.0 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.94 | Don't release the last payment before the small faults are fixed. |
| L02 | 4.29 | 8.69 | Many owners agree to hold back a small part until snags are cleared. |
| L03 | 9.09 | 13.36 | Write it into the agreement at the start, so it isn't a surprise later. |
| L04 | 13.81 | 17.01 | List what counts as a snag, and the time to fix it. |
| L05 | 17.31 | 20.27 | Agree the details with your contractor, in writing. |
| L06 | 20.77 | 22.89 | Save this before you sign the agreement. |

## 2. Caption

See `R107_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** wording of a retention clause; no amount or percentage is stated. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r107-hold-back/lines.json r107-hold-back/audio_michael r107-hold-back/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes
- For the advocate: please check the on-screen sample clause, "A small part is held back until the snags are fixed". It was written to match the script and is not legal wording.
- The payment strip shows no amount or percentage and is marked not to scale.
- The snag examples (chipped tile, dripping tap, wall crack) are illustrations.
