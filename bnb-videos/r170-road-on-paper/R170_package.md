# R170 · "Is the road to your plot on paper?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | IS THE ROAD ON PAPER? |
| Duration | 24.47 s (voice 0.40 to 21.68 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R170_road_on_paper_michael.mp4` (10.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.04 | You drove up to the plot on a road. Is that road on paper? |
| L02 | 4.39 | 7.48 | Sometimes it's just someone's land that everyone uses. |
| L03 | 7.88 | 11.21 | If it closes one day, how will you reach your own plot? |
| L04 | 11.66 | 14.97 | Look for the road on the layout plan and the plot's sketch. |
| L05 | 15.27 | 19.30 | Ask your advocate to confirm your right to use it, before you pay. |
| L06 | 19.80 | 21.68 | Save this before you buy a plot. |

## 2. Caption

See `R170_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the access-right wording and which papers show the road. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r170-road-on-paper/lines.json r170-road-on-paper/audio_michael r170-road-on-paper/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
