# R225 · "Don't clean new tiles with acid": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | TRY WATER FIRST. |
| Duration | 26.95 s (voice 0.40 to 24.15 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R225_no-acid_michael.mp4` (12.0 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (tile contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.95 | Cement marks on your new tiles? Don't reach for the acid. |
| L02 | 4.30 | 8.95 | Acid can eat into the grout, and it can dull some tiles and metal fittings. |
| L03 | 9.35 | 11.89 | Its fumes can hurt you in a closed bathroom. |
| L04 | 12.34 | 17.08 | Start with water, a soft scrubber, and a cleaner with no acid on its label. |
| L05 | 17.38 | 22.12 | Try it in one hidden corner first, and ask your tiler what's safe for your tile. |
| L06 | 22.62 | 24.15 | Save this for cleaning day. |

## 2. Caption

See `R225_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (tile contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that acid can damage grout, some tiles and metal fittings | ☐ | |
| V2 | **[VERIFY]** that acid fumes are harmful. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r225-no-acid/lines.json r225-no-acid/audio_michael r225-no-acid/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: tiled wall with cement marks (hook), section of tile and grout with a metal tap, closed-bathroom section, three-item line-up, bathroom corner view.
- Safety reel: calm and factual. No injury, no people, no mixing of cleaners. The acid bottle is unbranded.
- Fumes are drawn as plain grey lines. The reel gives no acid strength, mixing or dosing advice.
- "No acid on its label" follows the script; the tiler should confirm a suitable cleaner type for the tile (V1).
