# R24 · "River sand or M-sand? Check the load, not the name": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | CHECK THE LOAD, NOT THE NAME. |
| Duration | 36.37 s (voice 0.40 to 33.57 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R24_river_sand_msand_michael.mp4` (16.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.36 | River sand or M-sand? The better question is: is this load good enough? |
| L02 | 5.71 | 10.30 | River sand comes from riverbeds. M-sand is made by crushing stone. |
| L03 | 10.70 | 15.56 | Either one can be good, or poor. It depends on the load that reaches your site. |
| L04 | 16.01 | 20.09 | Ask how clean it is. Too much silt or dust can weaken the mix. |
| L05 | 20.39 | 27.69 | Ask your engineer which sand suits each job, like concrete, plaster or blockwork, and how to check it on site. |
| L06 | 28.19 | 31.07 | Then check every load, not just the first one. |
| L07 | 31.41 | 33.57 | Save this before your next sand order. |

## 2. Caption

See `R24_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the two definitions | ☐ | |
| V2 | **[VERIFY]** that silt or dust can weaken the mix | ☐ | |
| V3 | **[VERIFY]** site checks for sand. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r24-river-sand-msand/lines.json r24-river-sand-msand/audio_michael r24-river-sand-msand/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
