# R180 · "Plastic tank or concrete tank?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | STYLE EXPERIMENT, isometric cutaway model in daylight (canvas): cream ground, navy ink, BNB orange, Fraunces headline, one orange idea per scene, one slam |
| On-screen hook | FULL TANK, BIG LOAD. |
| Duration | 27.77 s (voice 0.40 to 24.98 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R180_water_tanks_michael.mp4` (11.0 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.00 | Plastic tank or concrete tank on your roof? |
| L02 | 3.35 | 7.54 | A plastic tank is light, quick to set up, and easier to replace. |
| L03 | 7.94 | 13.01 | A concrete tank can be built to your shape, but it's heavy, and needs good waterproofing. |
| L04 | 13.46 | 17.77 | Either way, water is heavy. The roof below has to be designed for it. |
| L05 | 18.07 | 22.38 | Ask your engineer where the tank should sit, before the slab is designed. |
| L06 | 22.88 | 24.98 | Save this before you plan your terrace. |

## 2. Caption

See `R180_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison | ☐ | |
| V2 | **[VERIFY]** that the roof must be designed for a full tank. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r180-water-tanks/lines.json r180-water-tanks/audio_michael r180-water-tanks/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

**Style experiment.** This reel uses a new look: an isometric cutaway model in daylight (cream ground, navy line, BNB orange) instead of the navy Blueprint page. The series line, captions, one slam, orange idea per scene and end card follow the usual rules. If the owner prefers Blueprint, the scenes can be redrawn from the same script and voice.

Tank shapes, frame and load arrows are schematic. No sizes, capacities or weights are shown.
