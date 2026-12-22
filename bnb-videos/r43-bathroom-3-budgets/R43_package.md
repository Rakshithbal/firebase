# R43 · "Bathroom at 3 budgets": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (R11/R24 engine): navy grid, Fraunces headline, Plex Mono kicker, Inter captions, sequential scene changes, one orange idea per scene, one slam |
| On-screen hook | SAME BATHROOM. 3 BUDGETS. |
| Duration | 39.03 s (voice 0.40 to 36.24 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R43_bathroom_3_budgets_michael.mp4` (17.3 MB): -13.9 LUFS integrated, peak -1.5 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R22-R60_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.24 | Same bathroom, three budgets. Here's what actually changes. |
| L02 | 4.59 | 11.63 | At the basic level, the focus is function: a proper floor slope, a good floor trap, and fittings that don't leak. |
| L03 | 12.03 | 18.22 | At mid level, you usually get better finishes, tiles that are easier to clean, and better fittings. |
| L04 | 18.67 | 25.26 | At premium level, it's mostly looks and comfort: larger tiles, concealed fittings, extra features. |
| L05 | 25.56 | 30.63 | But some things shouldn't change with budget: waterproofing, slope, and testing the plumbing. |
| L06 | 31.13 | 33.69 | Spend there first. Upgrade the looks later. |
| L07 | 34.04 | 36.24 | Save this before you plan your bathroom. |

## 2. Caption

See `R43_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None numeric (no prices shown). Engineer to confirm the "shouldn't change with budget" list. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r43-bathroom-3-budgets/lines.json r43-bathroom-3-budgets/audio_michael r43-bathroom-3-budgets/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
