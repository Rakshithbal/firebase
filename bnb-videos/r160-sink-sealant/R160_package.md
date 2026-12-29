# R160 · "The thin line around your sink": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy drafting paper, white line drawings in section, plan and elevation, one orange idea per scene, captions locked to the voice |
| On-screen hook | SEAL THE GAP. |
| Duration | 25.90 s (voice 0.40 to 23.08 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R160_sink_sealant_michael.mp4` (10.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.23 | See the thin line where the counter meets the wall? |
| L02 | 3.58 | 7.07 | Water can slip in there, and around sinks and basins too. |
| L03 | 7.47 | 11.90 | A flexible sealant closes the gap, and can move a little without cracking. |
| L04 | 12.35 | 15.60 | The surface should be clean and dry before it goes on. |
| L05 | 15.90 | 20.82 | Ask your contractor for one unbroken line, and redo it when it starts to peel. |
| L06 | 21.32 | 23.08 | Save this for your kitchen check. |

## 2. Caption

See `R160_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what sealant does and that the surface should be clean and dry. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r160-sink-sealant/lines.json r160-sink-sealant/audio_michael r160-sink-sealant/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
