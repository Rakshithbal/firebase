# R130 · "A bottle can tell you about your sand": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Style experiment: light paper bottle study in BNB colours, cutaway bottle with sand and silt settling in motion |
| On-screen hook | THE BOTTLE CHECK. |
| Duration | 25.53 s (voice 0.40 to 22.73 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R130_sand_bottle_michael.mp4` (12.4 MB): -14.1 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.51 | Want a first look at your sand? Take a clear bottle. |
| L02 | 3.86 | 7.38 | Add some sand, fill it with water, shake it, and let it stand. |
| L03 | 7.78 | 12.45 | The sand settles first. Fine silt settles on top, as a separate layer. |
| L04 | 12.90 | 15.98 | If that top layer looks thick, it's worth a question. |
| L05 | 16.28 | 20.15 | Show your engineer, and ask if the sand needs a proper test. |
| L06 | 20.65 | 22.73 | Save this for your next sand delivery. |

## 2. Caption

See `R130_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the bottle check and what the layers show | ☐ | |
| V2 | **[VERIFY]** that it's only a first look, not a lab test. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r130-sand-bottle/lines.json r130-sand-bottle/audio_michael r130-sand-bottle/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

**Style experiment.** This reel is not in the usual navy Blueprint look. It is a light paper "bottle study": the same BNB palette turned inside out (cream paper ground, navy ink, one orange idea per scene), with one large clear bottle that is filled, shaken and left to settle in real motion. Header, captions, the single slam, the save card and the logo-only end card follow the normal rules. The orange logo files are used because the ground is light.

- Order in the bottle: sand at the bottom, silt above it, clear water on top.
- No amounts, waiting time or silt limit is shown. The thin and thick layers are drawn for comparison only, not to scale.
- [VERIFY with your engineer] That a thick top layer is a fair reason to ask, and which proper test they want. The sieve stack stands for "a proper test" in general.
