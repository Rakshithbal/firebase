# R212 · "One tap outside the house": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, Plex Mono kicker, one orange idea per scene, one slam in the hook |
| On-screen hook | ADD ONE TAP OUTSIDE. |
| Duration | 25.86 s (voice 0.40 to 23.05 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R212_outside_tap_michael.mp4` (10.6 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (plumber) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.71 | How will you wash the car? With a bucket from the kitchen? |
| L02 | 4.06 | 8.31 | One tap outside helps with the car, the plants and the front steps. |
| L03 | 8.71 | 12.35 | But it needs a pipe in the wall, and a place for the water to go. |
| L04 | 12.80 | 16.02 | Without a drain, the water sits near your foundation. |
| L05 | 16.32 | 20.46 | Ask your plumber for a tap and a drain, before the outside plaster. |
| L06 | 20.96 | 23.05 | Save this before your plumbing starts. |

## 2. Caption

See `R212_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (plumber)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that an outside tap needs a drain so water doesn't collect near the foundation. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r212-outside-tap/lines.json r212-outside-tap/audio_michael r212-outside-tap/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: house front (hook and L02), wall section with pipe and drain, the same section without a drain, brick wall before plaster.
- The drain pipe falls away from the house and leaves the frame; where it ends is for the plumber to decide.
- L04 shows water soaking toward the foundation. It makes no claim about damage.
