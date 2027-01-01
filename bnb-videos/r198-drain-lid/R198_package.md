# R198 · "Don't tile over this lid": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | KEEP IT REACHABLE. |
| Duration | 29.33 s (voice 0.40 to 26.54 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R198_drain-lid_michael.mp4` (13.4 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.80 | Somewhere in your yard there's a lid nobody likes. Don't tile over it. |
| L02 | 5.15 | 8.85 | Under it is a drain chamber. The pipes from your house meet there. |
| L03 | 9.24 | 12.92 | When a drain blocks, that's where the plumber opens it and clears it. |
| L04 | 13.37 | 17.86 | Cover it with tiles or a planter, and someone has to break the floor first. |
| L05 | 18.16 | 23.84 | Ask for a lid that matches the floor and still lifts out. And mark every chamber on your plan. |
| L06 | 24.34 | 26.54 | Save this before your yard is tiled. |

## 2. Caption

See `R198_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** what a drain chamber is for | ☐ | |
| V2 | **[VERIFY]** that its lid must stay reachable. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r198-drain-lid/lines.json r198-drain-lid/audio_michael r198-drain-lid/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: yard in perspective (hook), section through the chamber, the same section with a blockage, covered-and-broken pair, lid lifting out over a yard plan.
- Two house pipes enter the chamber (one from the left, one seen end-on) and one pipe leaves it, lower down. The label says "Goes out here", not sewer or soak pit, because that differs by plot.
- The yard plan is a sample and is labelled so. The chamber positions are for illustration.
