# R217 · "Will this stone stain?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Style experiment: overhead flat-lay (canvas): pale stone, steel bowls, oil, turmeric and lemon on a navy worktop; same BNB header, Fraunces headline, captions, orange accent, one slam and end card as Blueprint |
| On-screen hook | TEST A SAMPLE FIRST. |
| Duration | 27.93 s (voice 0.40 to 25.13 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R217_stone-stain_michael.mp4` (10.2 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (stone dealer or contractor) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.13 | Before you buy that kitchen stone, put a drop of oil on it. |
| L02 | 4.48 | 8.61 | Some stones soak up oil, turmeric and tea. The mark can stay. |
| L03 | 9.01 | 11.73 | Ask the shop for a small piece of the same stone. |
| L04 | 12.18 | 16.39 | Put oil, turmeric and lemon on it. Leave it overnight, then wash it. |
| L05 | 16.69 | 22.65 | If oil leaves a mark, ask about sealing. If lemon leaves a dull spot, choose another stone. |
| L06 | 23.15 | 25.13 | Save this before you buy the stone. |

## 2. Caption

See `R217_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (stone dealer or contractor)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that some stones absorb oil and turmeric | ☐ | |
| V2 | **[VERIFY]** that lemon can dull some stones | ☐ | |
| V3 | **[VERIFY]** that sealing helps with oil but usually not with lemon. | ☐ | |
| V4 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r217-stone-stain/lines.json r217-stone-stain/audio_michael r217-stone-stain/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- **Style experiment (allowed for this reel):** an overhead flat-lay instead of the blueprint sheet. Pale stone, steel bowls, oil, turmeric, tea and lemon lie on a navy worktop, all drawn in code. The header, headline type, captions, BNB orange, single slam and end card are unchanged. If the owner prefers plain Blueprint, this reel can be redrawn.
- The stone is a generic pale stone, not a named type. Results differ from stone to stone.
- L05 links the oil mark to sealing and the lemon spot to choosing another stone. Please confirm that sealing usually doesn't stop lemon marks (V3).
- "Overnight" is the script's own word; no hours are given.
