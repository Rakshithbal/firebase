# R25 · "Vitrified or ceramic tiles: what are you paying for?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | PAY FOR THE ROOM. |
| Duration | 36.92 s (voice 0.40 to 34.12 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R25_vitrified_ceramic_michael.mp4` (16.4 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or tiler) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.46 | Vitrified or ceramic? Same look in the showroom. Very different on your floor. |
| L02 | 5.81 | 13.31 | Vitrified tiles are usually denser and soak up less water. Ceramic tiles are usually lighter and softer. |
| L03 | 13.71 | 18.30 | So think room by room. Where do people walk most? Where does water fall? |
| L04 | 18.75 | 23.69 | Busy floors and wet areas need a tougher tile. A wall behind a cupboard doesn't. |
| L05 | 23.99 | 28.63 | Ask what each tile is meant for, floor or wall, and check it on the box. |
| L06 | 29.13 | 31.97 | Then pay for what the room needs, not for the name. |
| L07 | 32.32 | 34.12 | Save this before tile shopping. |

## 2. Caption

See `R25_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or tiler)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the "usually denser, absorbs less water" comparison | ☐ | |
| V2 | **[VERIFY]** floor/wall use marked on boxes. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r25-vitrified-ceramic/lines.json r25-vitrified-ceramic/audio_michael r25-vitrified-ceramic/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
