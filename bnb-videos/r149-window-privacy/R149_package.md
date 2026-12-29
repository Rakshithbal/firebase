# R149 · "Your window, their window": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, navy editorial board): Section between two houses, house plan with a blank next door, neighbour elevation, three small fixes in plan and section, marked plan; Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | DRAW NEXT DOOR TOO. |
| Duration | 25.20 s (voice 0.40 to 22.40 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R149_window_privacy_michael.mp4` (10.7 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.66 | Your new bedroom window may face straight into your neighbour's. |
| L02 | 4.01 | 7.91 | On paper, you won't notice. The plan only shows your house. |
| L03 | 8.31 | 11.56 | So stand on your plot, and note where their windows are. |
| L04 | 12.01 | 15.93 | You can shift yours a little, raise it, or turn it to another side. |
| L05 | 16.23 | 19.65 | Ask your architect to mark next door's windows on your plan. |
| L06 | 20.15 | 22.40 | Save this before you fix your windows. |

## 2. Caption

See `R149_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r149-window-privacy/lines.json r149-window-privacy/audio_michael r149-window-privacy/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
