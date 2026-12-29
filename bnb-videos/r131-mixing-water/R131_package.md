# R131 · "Nobody checks the water": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: bags and drum, three jars, steel-in-concrete section, dirty drum cutaway, sample and clipboard |
| On-screen hook | CHECK THE WATER TOO. |
| Duration | 26.25 s (voice 0.40 to 23.45 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R131_mixing_water_michael.mp4` (13.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.29 | You checked the cement. Did anyone check the water? |
| L02 | 3.64 | 8.00 | Water that's salty, muddy or oily can affect how concrete sets. |
| L03 | 8.40 | 11.58 | Salty water can also be hard on the steel inside. |
| L04 | 12.03 | 15.90 | Look at the drum as well. A dirty one can spoil clean water. |
| L05 | 16.20 | 20.43 | Ask your engineer if your water is fine for the mix, or needs a test. |
| L06 | 20.93 | 23.45 | Save this before the concrete work starts. |

## 2. Caption

See `R131_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that water quality affects setting and steel | ☐ | |
| V2 | **[VERIFY]** when a water test is needed. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r131-mixing-water/lines.json r131-mixing-water/audio_michael r131-mixing-water/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
