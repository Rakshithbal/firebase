# R119 · "Solid blocks or hollow blocks?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Honest Compare |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, blocks, balance, wall section and house plan drawn in code, typed-strip captions, one stamp slam |
| On-screen hook | DIFFERENT JOBS. |
| Duration | 30.90 s (voice 0.40 to 28.11 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R119_solid_hollow_michael.mp4` (52.0 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.49 | Solid blocks or hollow blocks? The hollow one isn't automatically weaker. |
| L02 | 5.84 | 9.82 | Hollow blocks are lighter, so walls put less load on the structure. |
| L03 | 10.22 | 15.03 | Solid blocks are heavier, and can be easier for fixing heavy things to the wall. |
| L04 | 15.48 | 19.96 | Which one suits your walls depends on the design and where the wall is. |
| L05 | 20.26 | 25.57 | Ask your engineer, and check the blocks that arrive are well made, with clean edges. |
| L06 | 26.07 | 28.11 | Save this before you order blocks. |

## 2. Caption

See `R119_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the comparison (load, fixing) | ☐ | |
| V2 | **[VERIFY]** that the choice depends on design. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r119-solid-hollow/lines.json r119-solid-hollow/audio_michael r119-solid-hollow/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- For the engineer, L02: the balance shows a hollow block lighter than a solid one of the same outer size, and the arrows show a hollow-block wall putting less load on the frame. Arrow sizes are illustrative; no weights or strengths are shown.
- L03: a heavy cupboard is anchored into a cut-through solid wall, tagged "Can be easier for fixing". The hedge from the script is kept; the anchors are generic.
- L04: the sample plan puts question marks on the walls and never says which block goes where. It is labelled "Sample plan · for illustration · not a real document".
- L05: a clean solid and a clean hollow block are ticked, a chipped and cracked one is crossed.
- The stamp reads "Not automatically weaker", keeping the script's wording. Slam: 4.99 s, on "weaker".
