# R233 · "A warranty needs a bill": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, one orange idea per scene, logo end card |
| On-screen hook | KEEP THE BILL. |
| Duration | 27.60 s (voice 0.40 to 24.80 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R233_keep_bill_michael.mp4` (12.3 MB): -14.0 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.87 | Your new pump stopped. The shop asks for the bill. Where is it? |
| L02 | 4.22 | 8.97 | A warranty card alone may not be enough. They may need the bill and the date. |
| L03 | 9.37 | 14.45 | Pumps, heaters, taps, switches, waterproofing. Ask for the paper on the same day. |
| L04 | 14.90 | 18.31 | Get the card filled and stamped at the shop, before you leave. |
| L05 | 18.61 | 22.12 | Take a photo of both, because printed bills can fade. |
| L06 | 22.62 | 24.80 | Save this before you buy your fittings. |

## 2. Caption

See `R233_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r233-keep-bill/lines.json r233-keep-bill/audio_michael r233-keep-bill/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types: pump in side view, shop counter pair, section through a house, a card close-up, a before-and-after of the printed bill.
- Bills and cards are invented samples with no dates, amounts, shop names or brands. Scribbles stand in for writing.
- The script says the shop "may" ask for the bill; the picture keeps that.
