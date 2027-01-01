# R221 · "The light above your bathroom mirror": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | LIGHT FROM BOTH SIDES. |
| Duration | 28.55 s (voice 0.40 to 25.75 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R221_mirror-light_michael.mp4` (11.7 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.42 | Your bathroom light is behind you. So the mirror shows a shadow. |
| L02 | 4.77 | 8.94 | A single light in the middle of the ceiling lights your back, not your front. |
| L03 | 9.34 | 13.68 | Light near the mirror works better, from both sides or from just above it. |
| L04 | 14.13 | 16.91 | It needs a wire in the wall, at the right height. |
| L05 | 17.21 | 22.71 | Tell your electrician before the tiles go up, and ask for a light made for damp places. |
| L06 | 23.21 | 25.75 | Save this before your bathroom tiles go in. |

## 2. Caption

See `R221_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a bathroom needs a light made for damp places | ☐ | |
| V2 | **[VERIFY]** that the wire goes in before the tiles. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r221-mirror-light/lines.json r221-mirror-light/audio_michael r221-mirror-light/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: mirror elevation (hook), section through the bathroom, two-option pair, opened wall, before-and-after-tiles sequence with a sealed fitting.
- No person is shown: the mirror has light and a plain dark outline with no features, and the section uses a plain block marked "You stand here".
- No wiring diagram, height or safety rating is given. The electrician decides the fitting, its position and its distance from water (V1).
