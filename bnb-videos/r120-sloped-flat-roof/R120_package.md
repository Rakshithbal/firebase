# R120 · "Sloped roof or flat roof?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, house elevations and roof sections, one orange idea per scene, one slam in the hook |
| On-screen hook | HOW WILL YOU USE IT? |
| Duration | 31.15 s (voice 0.40 to 28.35 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R120_sloped_flat_roof_michael.mp4` (14.4 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.17 | Sloped roof or flat roof? It depends on how you'll use it. |
| L02 | 4.51 | 10.55 | A flat roof gives you a terrace: for drying clothes, a water tank, solar, or a future floor. |
| L03 | 10.95 | 14.91 | But it needs a good slope to its drains, and care to keep water out. |
| L04 | 15.36 | 20.32 | A sloped roof sheds rain quickly, but gives you less usable space on top. |
| L05 | 20.62 | 24.93 | Ask your architect which suits your plans, your weather and local rules. |
| L06 | 25.43 | 28.35 | Save this before you finalise your elevation. |

## 2. Caption

See `R120_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison | ☐ | |
| V2 | **[VERIFY]** local rules mention. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r120-sloped-flat-roof/lines.json r120-sloped-flat-roof/audio_michael r120-sloped-flat-roof/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The architect or engineer should check scene 3 (flat roof section): slab, sloped screed, waterproof layer turned up the parapet, tiles, then an outlet through the parapet to a downpipe. The slope is drawn too steep on purpose and labelled "Drawn steeper to show it"; no ratio is shown.
- In scene 2 the dashed future floor appears above the clothes line, tank and solar panels. In real life those would have to move before a floor is built. The voice says "or", so they are shown as options, not all at once.
- The reel does not say which roof is better. The three ticks in scene 5 are on plans, weather and local rules.
