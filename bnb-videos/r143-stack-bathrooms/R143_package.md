# R143 · "Put one bathroom above the other": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono labels, code-drawn sections, plans and elevations, one orange idea per scene, one slam in the hook |
| On-screen hook | STACK THEM. |
| Duration | 24.49 s (voice 0.40 to 21.69 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R143_stack-bathrooms_michael.mp4` (10.9 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect or plumber) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.84 | Two floors, two bathrooms. Where does the upper one go? |
| L02 | 4.19 | 6.78 | Right above the lower one is often simpler. |
| L03 | 7.18 | 10.04 | The pipes can run straight down, with fewer bends. |
| L04 | 10.49 | 14.25 | And if there's ever a leak, it's less likely to be over a bedroom. |
| L05 | 14.55 | 18.75 | Ask your architect to show both floors together, with the pipes marked. |
| L06 | 19.25 | 21.69 | Save this before you finalise your plan. |

## 2. Caption

See `R143_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect or plumber)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that stacking wet areas simplifies the pipe runs. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r143-stack-bathrooms/lines.json r143-stack-bathrooms/audio_michael r143-stack-bathrooms/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
