# R82 · "Count your plug points before the wiring": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook: squared pad, felt-marker drawings of an extension board, four room sketches and a house plan with orange plug points, page flips, one rubber-stamp slam (COUNT THE PLUGS. on wiring) |
| On-screen hook | COUNT THE PLUGS. |
| Duration | 29.07 s (voice 0.40 to 26.27 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R82_plug_points_michael.mp4` (21.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.37 | Extension boards in every room? That was decided at the wiring stage. |
| L02 | 5.72 | 9.57 | Walk through a normal day in each room, and list what you plug in. |
| L03 | 9.97 | 15.21 | Phone chargers by the bed. The TV wall. The kitchen counter. The study desk. |
| L04 | 15.66 | 19.78 | Mark each point on the plan, and think about where furniture will stand. |
| L05 | 20.08 | 23.61 | Go through it with your electrician before the walls are cut. |
| L06 | 24.11 | 26.27 | Save this before the wiring starts. |

## 2. Caption

See `R82_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r82-plug-points/lines.json r82-plug-points/audio_michael r82-plug-points/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 29.07 s (target 29.07), 872 frames, 1080x1920, 30 fps. -13.9 LUFS, peak -1.7 dBFS (ebur128 true peak on the MP4). Voice am_michael, ends 26.27 s.
- Longer than the script's rough "~25 s" because of the voice; it still meets the voice end + 2.8 s rule.
- The list page adds four example items not in the voice (phone charger, table lamp, laptop, iron). The plan is a sketch: the points on it are examples, not a recommended count or height.
- Word timings are estimated by length, not forced-aligned. Not checked by ear.
