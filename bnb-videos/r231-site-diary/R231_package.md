# R231 · "Write one line a day about your site": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, one orange idea per scene, logo end card |
| On-screen hook | ONE LINE. EVERY DAY. |
| Duration | 26.50 s (voice 0.40 to 23.70 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R231_site_diary_michael.mp4` (11.8 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.54 | What happened on your site last Tuesday? Can you remember? |
| L02 | 3.89 | 8.62 | Months later, there's a question about a delay or a delivery. Nobody is sure. |
| L03 | 9.02 | 13.26 | So write one line each day. What was done, what came, and the weather. |
| L04 | 13.71 | 17.25 | Add one photo, taken from the same spot every time. |
| L05 | 17.55 | 21.52 | It helps your engineer, and it makes talks with the contractor calmer. |
| L06 | 22.02 | 23.70 | Save this, and start today. |

## 2. Caption

See `R231_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r231-site-diary/lines.json r231-site-diary/audio_michael r231-site-diary/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: site elevation with a week strip, two site panes, the diary page, a plan with the photo spot, a table in side view.
- The diary and the drawing are invented samples with no dates, amounts or names. Day names appear only as a week strip.
- No people are shown; the last scene uses two chairs and two cups.
