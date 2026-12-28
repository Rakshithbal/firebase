# R110 · "Per square foot or item rate?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Quote Decoded |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint: navy grid, Fraunces headline, sample quotes and a cutaway house, one orange idea per scene, one slam in the hook |
| On-screen hook | KNOW WHAT'S INCLUDED. |
| Duration | 27.40 s (voice 0.40 to 24.60 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R110_sqft_item_rate_michael.mp4` (13.3 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.03 | Per square foot, or item rate? Know what each one hides. |
| L02 | 4.38 | 8.78 | A per square foot rate is simple, but it can leave unclear what's included. |
| L03 | 9.18 | 14.33 | An item rate lists each part, so you can see and check it, but it's longer to read. |
| L04 | 14.78 | 18.64 | Either way, ask for a list of what's in, what's out, and the brands. |
| L05 | 18.94 | 22.03 | Compare two quotes on the same list, not just the rate. |
| L06 | 22.53 | 24.60 | Save this before you compare quotes. |

## 2. Caption

See `R110_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** None. Editor: no rates or prices on screen. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r110-sqft-item-rate/lines.json r110-sqft-item-rate/audio_michael r110-sqft-item-rate/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- As the editor asked, no rates, prices or digits appear on screen. All rate fields are blank. The reel does not say which quote type is better.
- Please check the sample items. In scene 4, IN shows cement, doors, wiring and plumbing; OUT shows furniture, gate, garden and cupboards. The script does not name these; they are examples on a sheet marked as a sample.
- In scene 5, sample Quote B has a "NOT LISTED?" gap where Quote A lists wiring. This is also only an example.
