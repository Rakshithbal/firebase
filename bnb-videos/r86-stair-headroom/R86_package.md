# R86 · "Staircase headroom: mind your head": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (R71 canvas engine): navy grid, Fraunces headline, Plex Mono labels, code-drawn plans and sections, one orange idea per scene, one slam in the hook |
| On-screen hook | CHECK THE HEADROOM. |
| Duration | 26.45 s (voice 0.40 to 23.65 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R86_stair_headroom_michael.mp4` (11.9 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 2.56 | Will you hit your head on your own staircase? |
| L02 | 2.91 | 7.50 | A stair can fit the plan, and still pass too close under a beam or slab. |
| L03 | 7.90 | 11.68 | Check the clear height above every step, not just at the bottom. |
| L04 | 12.13 | 15.98 | Also check the steps feel comfortable, and there's a rail to hold. |
| L05 | 16.28 | 20.36 | Ask your architect to show the stair in section, not just in plan. |
| L06 | 20.86 | 23.65 | Save this before you finalise your staircase. |

## 2. Caption

See `R86_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** headroom and section-drawing advice. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r86-stair-headroom/lines.json r86-stair-headroom/audio_michael r86-stair-headroom/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- No heights, riser or tread sizes are shown; the stair section is illustrative, not a design to copy.
- The person climbing is drawn as a hard hat, a dashed line and a shoe: no figure or face.
