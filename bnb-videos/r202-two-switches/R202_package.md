# R202 · "One light, two switches": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas, R136 and R156 engine): navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | TOP AND BOTTOM. |
| Duration | 29.57 s (voice 0.40 to 26.78 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R202_two-switches_michael.mp4` (12.9 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (electrician) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.94 | You climb the stairs in the light. Then how do you switch it off? |
| L02 | 4.29 | 8.39 | With one switch downstairs, you walk back down, or leave it on all night. |
| L03 | 8.79 | 13.42 | Two switches can work the same light, one at the bottom and one at the top. |
| L04 | 13.87 | 18.45 | The same idea helps in a bedroom, one at the door and one near the bed. |
| L05 | 18.75 | 24.11 | It needs extra wire in the wall, so tell your electrician before the wiring starts. |
| L06 | 24.61 | 26.78 | Save this before your wiring starts. |

## 2. Caption

See `R202_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (electrician)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that two-way switching needs extra wire planned before the wiring. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r202-two-switches/lines.json r202-two-switches/audio_michael r202-two-switches/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: stairwell section at night (hook), side-by-side pair, stairwell with two switches, bedroom plan, wall opened up.
- L05 is not a wiring diagram. It shows one extra pipe running up from the door switch, across the ceiling slab and down to the bed switch. Routes and connections are left to the electrician.
