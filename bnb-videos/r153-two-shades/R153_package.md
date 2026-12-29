# R153 · "Same tile, two shades": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | STYLE EXPERIMENT, daylight flat-lay (canvas, pale work table seen from above): tiles laid out, two batches meeting, box label close-up, shop and site check, tiles side by side on the floor; same BNB header, Fraunces headline, Plex Mono kicker, Inter captions, one orange idea per scene, one slam, navy end card |
| On-screen hook | MATCH THE BOXES. |
| Duration | 25.97 s (voice 0.40 to 23.18 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R153_two_shades_michael.mp4` (5.1 MB): -13.9 LUFS integrated, peak -1.6 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (tile dealer or contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.58 | Same tile, same name, and still two different shades. |
| L02 | 3.93 | 8.12 | Tiles are made in batches, and the colour can change a little between them. |
| L03 | 8.52 | 11.51 | The shade and batch are usually printed on the box. |
| L04 | 11.96 | 15.59 | Match every box at the shop, and again when they reach your site. |
| L05 | 15.89 | 20.69 | Before fixing, lay a few from different boxes side by side, in daylight. |
| L06 | 21.19 | 23.18 | Save this for tile delivery day. |

## 2. Caption

See `R153_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (tile dealer or contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that shade and batch are usually printed on the box. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r153-two-shades/lines.json r153-two-shades/audio_michael r153-two-shades/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

STYLE EXPERIMENT: this reel is not in the Blueprint look. It is an overhead flat-lay of tiles and plain boxes in soft daylight, so the small shade difference can be seen. Header, captions, BNB navy and orange, one slam and the navy end card are kept. The boxes carry no brand names; the label is marked Sample and shows no numbers.
