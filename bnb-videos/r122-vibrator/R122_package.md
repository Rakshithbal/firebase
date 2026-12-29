# R122 · "Shake the air out": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Instruction manual + 3D teardown (R61/R64 engine): hook card over a cut-open 3D beam mould, four-panel manual page, live 3D panels |
| On-screen hook | SHAKE THE AIR OUT. |
| Duration | 25.89 s (voice 0.40 to 23.09 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R122_vibrator_michael.mp4` (4.7 MB): -13.9 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.19 | Concrete doesn't fill every corner by itself. |
| L02 | 3.54 | 6.53 | Air stays trapped inside it, and around the steel. |
| L03 | 6.92 | 11.51 | That's the vibrator's job. It shakes the concrete, and the bubbles rise out. |
| L04 | 11.96 | 16.41 | Too little can leave gaps. Too long in one spot can make the stones sink. |
| L05 | 16.71 | 21.09 | Before the pour, ask your engineer who'll run it, and check that it's working. |
| L06 | 21.59 | 23.09 | Save this for slab day. |

## 2. Caption

See `R122_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what vibration does | ☐ | |
| V2 | **[VERIFY]** that too little leaves gaps and too much can separate the mix. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r122-vibrator/lines.json r122-vibrator/audio_michael r122-vibrator/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The mould is drawn cut open along its length so the inside can be seen. On site the shuttering is closed on all sides.
- Panel 3 exaggerates both faults (gaps, sunken stones) so they read on a phone. No vibration time or spacing is stated.
