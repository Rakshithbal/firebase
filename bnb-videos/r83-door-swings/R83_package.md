# R83 · "Doors that hit each other": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: door-swing plans with moving leaves and arcs, a three-panel clash check, a door-and-switch front view and a sample floor plan with a room checklist; sequential scene changes, one slam |
| On-screen hook | DRAW EVERY SWING. |
| Duration | 26.93 s (voice 0.40 to 24.14 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R83_door_swings_michael.mp4` (12.4 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.92 | Two doors, one corner, and they hit each other every day. |
| L02 | 4.27 | 7.61 | On the plan, every door should show the arc it swings through. |
| L03 | 8.01 | 12.56 | Check that no door hits another, blocks a switch, or bangs into furniture. |
| L04 | 13.01 | 16.79 | Think about which way it opens, and where the switch sits beside it. |
| L05 | 17.09 | 21.20 | Ask your architect to mark every swing, and check them room by room. |
| L06 | 21.70 | 24.14 | Save this before you finalise your plan. |

## 2. Caption

See `R83_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r83-door-swings/lines.json r83-door-swings/audio_michael r83-door-swings/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 26.93 s (target 26.94: voice end 24.14 + 2.8) · 808 frames · 1080x1920, 30 fps, H.264 + AAC · -13.9 LUFS · true peak -1.7 dBTP
- Slam: two door leaves meet, THEY HIT, on "hit".
- Notes: the first full build peaked at -0.9 dBTP after AAC (one door swish on top of the first word). I softened that sound in audio/make_audio.py and swapped only the audio track; the picture was stream-copied, and build.sh with the current sources gives the same mix settings. L04 only says to think about where the switch sits; the drawing goes one step further and shows it on the handle side, with the spot behind the door crossed out (common practice, worth a glance from the reviewer). The script has no [VERIFY] items. The script estimates ~24 s; the voice makes it 26.9 s.
- Checked: probe stills of every scene and the final contact sheet. Not verified: I did not listen to the audio (levels measured only).
