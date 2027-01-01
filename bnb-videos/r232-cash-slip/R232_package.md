# R232 · "Paid in cash? Get it written": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): a plain paper bundle and an OKAY bubble, fading envelopes and diaries, a blank payment slip signed in two copies, a bank record that fills itself, one orange plate slam |
| On-screen hook | NO SLIP, NO PROOF. |
| Duration | 23.86 s (voice 0.40 to 21.06 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R232_cash_slip_michael.mp4` (39.5 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (CA) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.80 | You paid in cash, and he said "okay". Where's the proof? |
| L02 | 4.15 | 7.33 | Small payments are easy to forget, on both sides. |
| L03 | 7.73 | 11.69 | Each time, write a slip. The date, the amount, and what it was for. |
| L04 | 12.14 | 14.90 | Both of you sign it, and you each keep a copy. |
| L05 | 15.20 | 18.77 | When you can, pay through the bank. It keeps the record for you. |
| L06 | 19.27 | 21.06 | Save this before your next payment. |

## 2. Caption

See `R232_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (CA)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** any legal limits on cash payments. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r232-cash-slip/lines.json r232-cash-slip/audio_michael r232-cash-slip/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

The cash is plain blank paper with a band: no currency design, emblem or amount. Signatures are unreadable scribbles. Nothing about a legal limit on cash is shown or said; the CA should decide whether the caption needs a line on it.
