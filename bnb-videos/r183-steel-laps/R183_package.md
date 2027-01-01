# R183 · "Where two steel bars meet": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; beam side view, lap close-up, cut-open load path, right-and-wrong pair, bars seen from above |
| On-screen hook | CHECK THE OVERLAP. |
| Duration | 28.37 s (voice 0.40 to 25.57 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R183_steel-laps_michael.mp4` (12.5 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.15 | Steel bars aren't always long enough. So where do they join? |
| L02 | 4.50 | 8.97 | Two bars are laid side by side for some length. That's called a lap. |
| L03 | 9.37 | 13.64 | The overlap lets one bar pass its load to the next, through the concrete. |
| L04 | 14.09 | 18.69 | If it's too short, or every lap is in one line, that spot can be weak. |
| L05 | 18.99 | 23.25 | Ask your engineer to check the lap length and position before the pour. |
| L06 | 23.75 | 25.57 | Save this for steel checking day. |

## 2. Caption

See `R183_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** how a lap passes load through the concrete | ☐ | |
| V2 | **[VERIFY]** that short laps, or all laps in one line, can be a weak spot. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r183-steel-laps/lines.json r183-steel-laps/audio_michael r183-steel-laps/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: beam from the side (hook), lap close-up, cut-open concrete, two weak cases, bars in the shuttering from above.
- In the hook the bottom-bar lap is drawn near a column, not at mid-span. No rule about lap position is stated. Please confirm it reads correctly.
- L03: the arrows run from one bar, through the concrete, to the next bar, with a pull at both outer ends (V1).
- L05 shows the laps at different places. No lap length or spacing is given.
- The slam lands on "where" (L01), so the join stays on screen long enough to read.
