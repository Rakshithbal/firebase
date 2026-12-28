# R77 · "Mortar has a clock": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Site Check |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Engineer's notebook: squared pad, felt-marker drawings of a mortar pan, trowel and clock, page flips, one rubber-stamp slam (MIX WHAT YOU USE. on "ask") |
| On-screen hook | MIX WHAT YOU USE. |
| Duration | 24.13 s (voice 0.40 to 21.34 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R77_mortar_clock_michael.mp4` (18.7 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.86 | Mortar mixed hours ago, still being used? Ask about it. |
| L02 | 4.21 | 9.32 | Once cement mortar starts to set, mixing it again with water doesn't make it fresh. |
| L03 | 9.72 | 11.79 | It can lose strength and bond poorly. |
| L04 | 12.24 | 15.37 | Better to mix smaller batches that get used up quickly. |
| L05 | 15.67 | 18.94 | Ask your engineer how long a mix can be used on your site. |
| L06 | 19.44 | 21.34 | Save this for your next site visit. |

## 2. Caption

See `R77_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that re-tempered mortar loses strength | ☐ | |
| V2 | **[VERIFY]** usable time depends on conditions. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r77-mortar-clock/lines.json r77-mortar-clock/audio_michael r77-mortar-clock/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Duration 24.13 s (target 24.14), 724 frames, 1080x1920, 30 fps. -14.0 LUFS, peak -1.8 dBFS (ebur128 true peak on the MP4). Voice am_michael, ends 21.34 s.
- No usable time is stated: on the "how long" page the clock has a question mark and no hands. In the hook the clock hands run on to show time passing; it has no numerals.
- Reviewer (engineer) please check: re-mixed mortar loses strength and bonds poorly; usable time depends on conditions. The mortar joints on page 2 are drawn thicker than real so the crack and the gap can be seen.
- Word timings are estimated by length, not forced-aligned. Not checked by ear.
