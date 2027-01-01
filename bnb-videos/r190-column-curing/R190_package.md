# R190 · "Your columns are thirsty too": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels; slab and column elevation, wet-and-dry pair, slab-and-column pair, wrapping sequence, questions with a blank list |
| On-screen hook | WRAP IT. WET IT. |
| Duration | 27.86 s (voice 0.40 to 25.06 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R190_column-curing_michael.mp4` (12.6 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.88 | Everyone waters the slab. Who's watering the columns? |
| L02 | 4.23 | 8.47 | New concrete needs to stay wet for some time, to gain its strength. |
| L03 | 8.87 | 12.89 | On a slab, water can sit. On a column, it just runs down. |
| L04 | 13.35 | 17.45 | So columns are often wrapped in wet cloth or sacks, and kept wet. |
| L05 | 17.75 | 21.93 | Ask your engineer how long to keep it on, and who'll wet it every day. |
| L06 | 22.43 | 25.06 | Save this for when the column shuttering comes off. |

## 2. Caption

See `R190_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that columns need curing like slabs | ☐ | |
| V2 | **[VERIFY]** that wet cloth or sacks are a fair method. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r190-column-curing/lines.json r190-column-curing/audio_michael r190-column-curing/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: columns on a wet slab (hook), kept-wet and dried pair, slab and column pair, wrapping sequence, wrapped column with two questions.
- The strength bars in L02 only show more and less. They carry no percentage and no number of days. Please confirm that reads fairly (V1).
- The watering list is a labelled sample with blank lines and no dates or names.
- The slam lands on "watering" (L01), so the tag stays on screen long enough to read.
