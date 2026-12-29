# R176 · "Borewell first?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (R70/R71 engine): ground section, front elevation, section with lens, site plan, site view |
| On-screen hook | BOREWELL FIRST? |
| Duration | 27.83 s (voice 0.40 to 25.04 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R176_borewell_first_michael.mp4` (13.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.18 | "Should I dig the borewell before the house?" It's often easier. |
| L02 | 4.53 | 8.08 | The machine is big. Once walls are up, it may not get in. |
| L03 | 8.48 | 11.75 | If you find water, it can help with the building work too. |
| L04 | 12.20 | 16.80 | Mark the spot on your plan first, away from the footings and the septic tank. |
| L05 | 17.10 | 21.46 | Ask your engineer where, and your local authority if you need permission. |
| L06 | 21.96 | 25.04 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R176_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** keeping it away from footings and the septic tank | ☐ | |
| V2 | **[VERIFY]** (local authority) whether permission is needed. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r176-borewell-first/lines.json r176-borewell-first/audio_michael r176-borewell-first/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawings: deep ground section (hook), front view of the machine against two walls, section with a close-up lens, site plan, site view with a sample form.
- The rig, soil layers and water crack are illustrative. Ground on the real site differs; the drawing marks "Water?" with a question mark.
- The site plan and the permission form are samples. No distances, depths or rules are shown. How far the bore should be from footings and the septic tank is for the engineer to say.
- Word timings are estimated from word length, not force-aligned.
