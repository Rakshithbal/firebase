# R236 · "What about the gap between two houses?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, one orange idea per scene, logo end card |
| On-screen hook | DON'T FORGET THE GAP. |
| Duration | 31.69 s (voice 0.40 to 28.89 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R236_house_gap_michael.mp4` (14.0 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.28 | "My wall is close to my neighbour's wall. Is the gap a problem?" It can be. |
| L02 | 5.63 | 9.86 | Rain falls into that narrow gap, and nobody can reach it later. |
| L03 | 10.26 | 14.04 | Water and rubbish collect there, and both walls can turn damp. |
| L04 | 14.49 | 18.89 | Plaster your side while you can still reach it, and ask how to cover the top. |
| L05 | 19.19 | 25.31 | Before that wall goes up, talk to your neighbour, and ask your local authority how much gap to leave. |
| L06 | 25.81 | 28.89 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R236_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a narrow gap can make both walls damp | ☐ | |
| V2 | **[VERIFY]** how the top may be covered | ☐ | |
| V3 | **[VERIFY]** (local authority) the open space needed at the side. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r236-house-gap/lines.json r236-house-gap/audio_michael r236-house-gap/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: street elevation, section through both houses, close-up of the gap, two-step pair, plan of both plots.
- The damp patches and the gap width are drawn larger than life so they can be seen. No gap size is shown anywhere.
- The cover over the gap is only a question ("Ask how"); the sketch is not a detail to build from. Covering a shared gap may need the neighbour and the engineer to agree.
