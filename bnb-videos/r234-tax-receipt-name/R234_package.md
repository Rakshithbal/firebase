# R234 · "Whose name is on the tax receipt?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (Skia cinematic-film engine): an open plot with boundary stones, a plain sample receipt with unreadable names, two names compared, an unpaid slot, all papers to the advocate; the receipt is the one slam |
| On-screen hook | MATCH THE NAMES. |
| Duration | 27.47 s (voice 0.40 to 24.67 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R234_tax_receipt_name_michael.mp4` (46.0 MB): -14.0 LUFS integrated, peak -2.0 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.83 | Before you buy a plot, ask for the property tax receipt. |
| L02 | 4.18 | 7.28 | Whose name is on it? Is it the person selling to you? |
| L03 | 7.68 | 11.61 | If the names don't match, ask why. There may be a simple reason. |
| L04 | 12.06 | 16.73 | Ask if any tax is still unpaid, so it doesn't become your problem later. |
| L05 | 17.03 | 22.12 | A tax receipt alone doesn't prove ownership. Show all the papers to your advocate. |
| L06 | 22.62 | 24.67 | Save this before you pay an advance. |

## 2. Caption

See `R234_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that a tax receipt alone doesn't prove ownership | ☐ | |
| V2 | **[VERIFY]** that unpaid tax can become the buyer's problem. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r234-tax-receipt-name/lines.json r234-tax-receipt-name/audio_michael r234-tax-receipt-name/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

Names and signatures are unreadable pen scribbles. There is no emblem, office name, amount, year or ownership claim on the sample receipt. The advocate should check the two script statements in Section 3 before posting.
