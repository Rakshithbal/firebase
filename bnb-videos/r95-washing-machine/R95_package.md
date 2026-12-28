# R95 · "Give the washing machine a real place": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook (tools/notebook engine, R65 overrides): squared pad, felt-marker drawing, Kalam captions, page flips, one orange idea per page, one rubber-stamp slam |
| On-screen hook | WATER · DRAIN · POWER. |
| Duration | 28.00 s (voice 0.40 to 25.21 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R95_washing_machine_michael.mp4` (20.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.72 | Where will the washing machine go? "Somewhere" isn't a plan. |
| L02 | 4.07 | 9.09 | It needs three things in one spot: a water tap, a drain and a power point. |
| L03 | 9.49 | 13.00 | Miss one, and you get pipes across the floor and wet wires. |
| L04 | 13.45 | 18.35 | Pick the spot near where clothes will dry, and keep the floor sloped to the drain. |
| L05 | 18.65 | 22.27 | Show it on the plan, so the plumber and electrician both know. |
| L06 | 22.77 | 25.21 | Save this before you finalise your plan. |

## 2. Caption

See `R95_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (planning advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r95-washing-machine/lines.json r95-washing-machine/audio_michael r95-washing-machine/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- The floor slope is exaggerated so it can be seen. No slope figure is shown; the plumber sets it.
- The floor plan is a simple sketch: the utility room has no outside door drawn.
- The extension board in the puddle shows the hazard, not a way to do it.
- The stamp lands on "isn't" so there is time to read it.
