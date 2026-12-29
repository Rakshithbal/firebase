# R124 · "The lintel needs something to sit on": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint: door elevation with the beam dropping onto both walls, load arrows, exploded view of the two resting places, a right/wrong pair with a corner crack, a close-up of one end; sequential scene changes, one slam |
| On-screen hook | CHECK BOTH ENDS. |
| Duration | 26.82 s (voice 0.40 to 24.02 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R124_lintel_bearing_michael.mp4` (11.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.40 | The beam over your door needs something to sit on. |
| L02 | 3.75 | 7.28 | It's called a lintel. It carries the wall above the opening. |
| L03 | 7.68 | 11.73 | Its ends rest on the wall, on both sides of the door or window. |
| L04 | 12.18 | 16.48 | If one side barely touches, cracks can show up near that corner later. |
| L05 | 16.78 | 21.49 | Ask your engineer how far it should rest, and check before more bricks go on. |
| L06 | 21.99 | 24.02 | Save this before the lintels go in. |

## 2. Caption

See `R124_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what a lintel does | ☐ | |
| V2 | **[VERIFY]** that short bearing can lead to cracks. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r124-lintel-bearing/lines.json r124-lintel-bearing/audio_michael r124-lintel-bearing/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
