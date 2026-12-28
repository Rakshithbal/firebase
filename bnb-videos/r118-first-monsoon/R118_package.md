# R118 · "What to check in your first monsoon": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Manual + 3D teardown: hook card with a 3D house in the rain, 4-panel manual page with live 3D terrace and desk panels, one orange idea per scene, one slam, comment card |
| On-screen hook | THE FIRST RAIN TEST. |
| Duration | 27.02 s (voice 0.40 to 24.22 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R118_first_monsoon_michael.mp4` (4.2 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.61 | "We just moved in. What should we check?" Wait for the first heavy rain. |
| L02 | 4.96 | 9.07 | Then walk the house. Look at ceilings, window corners and the terrace. |
| L03 | 9.47 | 12.54 | Check water drains off the terrace, and doesn't stand. |
| L04 | 12.99 | 15.29 | Photograph any damp patch with the date. |
| L05 | 15.59 | 20.64 | Show your contractor while it's still fresh, especially if anything is under warranty. |
| L06 | 21.14 | 24.22 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R118_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r118-first-monsoon/lines.json r118-first-monsoon/audio_michael r118-first-monsoon/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- The script ends on "Got a question? Comment it.", so the last card is a comment card with a speech bubble, not a save card.
- The labels "A PUDDLE? NOTE IT" and "OUTLET PIPE" are ours. No slope, depth or time limit is given.
- The photo date is only the placeholder DD / MM / YYYY. The warranty card has blank fields and is marked "Sample for illustration / Not a real document".
- The contractor is shown by a site helmet; no person appears.
