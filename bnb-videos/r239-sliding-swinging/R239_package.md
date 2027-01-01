# R239 · "Sliding or swinging windows?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): front elevations with the open part filled in, views from above, a cut across the sliding track with its drain hole, a house plan with one window of each kind |
| On-screen hook | HALF OPEN OR FULL? |
| Duration | 30.40 s (voice 0.40 to 27.61 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R239_sliding_swinging_michael.mp4` (14.4 MB): -13.9 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (window supplier or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.47 | Sliding window or swinging window? Look at how much it opens. |
| L02 | 4.82 | 9.35 | A sliding window usually opens only half. But it takes no space. |
| L03 | 9.75 | 14.56 | A swinging one opens fully and brings in more air. But it needs room to swing. |
| L04 | 15.01 | 20.15 | Sliding tracks collect dust and rain, so check that the track has drain holes. |
| L05 | 20.45 | 25.05 | Use them by room. Swinging where you need air, sliding where space is tight. |
| L06 | 25.55 | 27.61 | Save this before you order windows. |

## 2. Caption

See `R239_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (window supplier or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison | ☐ | |
| V2 | **[VERIFY]** that sliding tracks need drain holes. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r239-sliding-swinging/lines.json r239-sliding-swinging/audio_michael r239-sliding-swinging/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
