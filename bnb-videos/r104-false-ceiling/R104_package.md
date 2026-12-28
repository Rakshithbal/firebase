# R104 · "False ceiling: plan the lights first": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, room sections and a ceiling plan, one orange idea per scene, one slam in the hook |
| On-screen hook | LIGHTS FIRST. |
| Duration | 27.52 s (voice 0.40 to 24.72 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R104_false_ceiling_michael.mp4` (12.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.98 | Planning a false ceiling? Draw the lights before it goes up. |
| L02 | 4.33 | 8.92 | Wiring, light holes and fan hooks all go in before the boards are closed. |
| L03 | 9.32 | 12.89 | Moving one light later can mean cutting and patching the ceiling. |
| L04 | 13.34 | 17.92 | Mark every light, fan and AC vent on a ceiling plan, room by room. |
| L05 | 18.22 | 21.83 | Agree it with your electrician and ceiling contractor together. |
| L06 | 22.33 | 24.72 | Save this before the false ceiling starts. |

## 2. Caption

See `R104_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r104-false-ceiling/lines.json r104-false-ceiling/audio_michael r104-false-ceiling/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The script has no [VERIFY] items, but an electrician should glance at the drawings: the fan hangs from a hook fixed to the concrete slab, and its rod passes through the false ceiling boards. The voice does not say this.
- The ceiling plan is a sample layout. The number and position of lights, fans and AC vents are only for illustration.
