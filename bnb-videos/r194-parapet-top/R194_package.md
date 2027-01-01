# R194 · "The wall top everyone forgets": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | STYLE EXPERIMENT: a lit 3D scale model in the rain (three.js) under the Blueprint header, headlines and captions; one orange idea per scene, one slam in the hook |
| On-screen hook | COVER THE TOP. |
| Duration | 25.97 s (voice 0.40 to 23.16 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R194_parapet-top_michael.mp4` (28.6 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.89 | Rain falls straight on the top of this wall. Is it covered? |
| L02 | 4.24 | 7.25 | It's the parapet, the low wall around your terrace. |
| L03 | 7.65 | 11.96 | If the top is flat and cracked, water can go down inside the wall. |
| L04 | 12.41 | 15.83 | A cap on top, with a small slope, sends the water off. |
| L05 | 16.13 | 20.37 | Ask your engineer which way it should slope, and how the joints are sealed. |
| L06 | 20.87 | 23.16 | Save this before the terrace work ends. |

## 2. Caption

See `R194_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that water can enter through a cracked parapet top | ☐ | |
| V2 | **[VERIFY]** that a sloped cap helps. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r194-parapet-top/lines.json r194-parapet-top/audio_michael r194-parapet-top/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- **Style experiment.** This reel is not the flat Blueprint drawing. It is a lit 3D scale model in the rain (three.js), under the usual header, headline, captions, BNB colours, one slam and end card. If the owner doesn't like it, it can be redrawn in Blueprint.
- L04: the cap slopes to the outside, so the water drips off clear of the wall. L05 then asks which way it should slope, with a two-way arrow, because the script leaves that to the engineer.
- The cap overhangs the wall on both sides and has a small drip groove under its outer edge. Please confirm this is a fair picture (V2).
- The parapet is drawn as brick with plaster, standing on the slab, with the crack running from the top down inside.
- Rebuild needs `style-samples/10-manual-teardown/three.module.js` in the checkout.
