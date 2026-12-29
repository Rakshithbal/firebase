# R146 · "What does a visitor see from your door?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, navy editorial board): Elevation through the open door, house plan with view lines, ruler on the drawing, two fixes side by side, paper against masonry; Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam |
| On-screen hook | CHECK THE VIEW IN. |
| Duration | 26.03 s (voice 0.40 to 23.23 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R146_view_from_door_michael.mp4` (10.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.60 | Open your front door. What does a visitor see first? |
| L02 | 3.95 | 7.35 | In some plans, it's straight into the kitchen, or a bedroom. |
| L03 | 7.75 | 12.03 | Put a ruler on the plan, and draw a line in from the door. That's the view. |
| L04 | 12.48 | 15.97 | A small screen wall, or shifting one door, can change it. |
| L05 | 16.27 | 20.29 | Ask your architect now, while moving a door only takes a pencil. |
| L06 | 20.79 | 23.23 | Save this before you finalise your plan. |

## 2. Caption

See `R146_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r146-view-from-door/lines.json r146-view-from-door/audio_michael r146-view-from-door/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
