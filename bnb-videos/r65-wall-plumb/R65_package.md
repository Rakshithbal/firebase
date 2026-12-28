# R65 · "Is your wall straight? Check it with a string": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine): squared pad, felt-marker drawing over a faint pencil under-drawing, a plumb that swings and settles, page flips, one orange idea per page, one rubber-stamp slam (PLUMB IT. on the word lean) |
| On-screen hook | PLUMB IT. |
| Duration | 24.97 s (voice 0.40 to 22.17 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R65_wall_plumb_michael.mp4` (19.4 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.57 | A wall can look straight, and still lean. |
| L02 | 2.92 | 6.33 | Masons check it with a plumb: a weight hanging on a string. |
| L03 | 6.73 | 10.98 | Hold it near the wall. The gap should stay the same from top to bottom. |
| L04 | 11.43 | 15.45 | Ask for this check while the wall is going up, not after the plaster. |
| L05 | 15.75 | 19.78 | If it's off, ask your engineer what to do before more courses go on. |
| L06 | 20.28 | 22.17 | Save this for your next site visit. |

## 2. Caption

See `R65_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the plumb check description. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r65-wall-plumb/lines.json r65-wall-plumb/audio_michael r65-wall-plumb/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- 24.97 s (target: voice end 22.17 + 2.8 = 24.97) · 749 frames · 1080x1920, 30 fps, H.264 + AAC · -14.0 LUFS · peak -1.7 dBFS
- Frame 0 headline is "Looks straight?"; the script's on-screen hook PLUMB IT. arrives as the slam stamp at 2.3 s.
- The hook page is held about 0.4 s into L02 so the stamp stays readable for about a second.
- Lean is exaggerated for clarity. No tolerance, angle or size is shown.
- During page flips the old page's headline passes behind the fixed header for a few frames, as in every notebook reel (shared engine).
- I checked stills and the contact sheet. I did not listen to the audio; loudness and peak are measured only.
- Word times are estimated, not forced-aligned.
- Engineer still has to confirm the plumb check description ([VERIFY]).
