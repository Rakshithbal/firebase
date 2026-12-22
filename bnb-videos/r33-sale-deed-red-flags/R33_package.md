# R33 · "3 sale-deed red flags": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (R04/R31 engine, cinematic-film Skia): cork desk, sample papers only, typed-strip captions, numbered red flags, one orange idea per beat, one slam (SALE DEED lands on "deed") |
| On-screen hook | 3 RED FLAGS. |
| Duration | 30.70 s (voice 0.40 to 27.90 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R33_sale_deed_red_flags_michael.mp4` (51.6 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.22 | Three red flags in a sale deed. Check them before you sign. |
| L02 | 4.57 | 9.04 | One. Measurements that don't match the plot on the ground, or the other papers. |
| L03 | 9.44 | 13.82 | Two. A survey number that's different from the khata or the conversion order. |
| L04 | 14.27 | 18.27 | Three. Gaps in the chain of ownership, where earlier deeds are missing. |
| L05 | 18.57 | 21.37 | Any one of these is a reason to stop and ask. |
| L06 | 21.87 | 26.00 | Take the deed, and every related paper, to your advocate first. |
| L07 | 26.35 | 27.90 | Save this before you sign. |

## 2. Caption

See `R33_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that these three are fair red flags | ☐ | |
| V2 | **[VERIFY]** the right papers to cross-check against. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r33-sale-deed-red-flags/lines.json r33-sale-deed-red-flags/audio_michael r33-sale-deed-red-flags/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
