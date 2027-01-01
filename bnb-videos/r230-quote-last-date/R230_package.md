# R230 · "How long is your quote good for?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): quote, blank calendar and cement bag, a magnifier on the small print, steel and cement with moving arrows, a half-built house, an agreement against a phone, one orange plate slam |
| On-screen hook | CHECK THE LAST DATE. |
| Duration | 24.92 s (voice 0.40 to 22.12 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R230_quote_last_date_michael.mp4` (41.3 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.59 | You said yes to a quote. But is that price still good? |
| L02 | 3.94 | 7.43 | Many quotes have a last date, in small letters at the bottom. |
| L03 | 7.83 | 12.28 | After that date, the price can change. Steel and cement prices move. |
| L04 | 12.73 | 16.03 | Ask what happens if prices change halfway through the work. |
| L05 | 16.33 | 19.87 | Get that answer written in the agreement, not only on the phone. |
| L06 | 20.37 | 22.12 | Save this before you say yes. |

## 2. Caption

See `R230_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None (process advice only). | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r230-quote-last-date/lines.json r230-quote-last-date/audio_michael r230-quote-last-date/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.
