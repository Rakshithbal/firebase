# R174 · "Check the bones first": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (R70/R71 engine): front elevation, section with lens, exploded frame, column close-up, comparison sheets |
| On-screen hook | CHECK THE BONES FIRST. |
| Duration | 28.53 s (voice 0.40 to 25.74 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R174_renovate_rebuild_michael.mp4` (13.1 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.79 | "Should I renovate the old house, or build new?" Check its bones first. |
| L02 | 5.14 | 10.42 | Ask an engineer to look at the foundation, the columns, the slab and any cracks. |
| L03 | 10.82 | 14.27 | If they're sound, you may be able to keep a lot of the house. |
| L04 | 14.72 | 18.08 | If they're weak, new tiles and paint will only cover it. |
| L05 | 18.38 | 22.16 | Then compare both in writing, and count where you'll live meanwhile. |
| L06 | 22.66 | 25.74 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R174_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a structural check comes first and what it should cover. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r174-renovate-rebuild/lines.json r174-renovate-rebuild/audio_michael r174-renovate-rebuild/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: front elevation with the frame showing through (hook), section with a lens, exploded 3D-style view, close-up with a lens, side-by-side sample sheets.
- The house, the cracks and the weak column are invented examples, not a real building. The weak column shows bars exposed by broken concrete; please confirm it is a fair picture of "weak" (V1).
- The exploded view shows the frame kept and the doors, windows, tiles and paint renewed. The voice says "you may be able to keep a lot of the house", so nothing is promised.
- Both sheets are marked as samples; the entries are pen squiggles, with no amounts or durations.
