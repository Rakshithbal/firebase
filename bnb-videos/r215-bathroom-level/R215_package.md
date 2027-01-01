# R215 · "Keep the bathroom floor a little lower": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | KEEP WATER INSIDE. |
| Duration | 26.13 s (voice 0.40 to 23.34 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R215_bathroom-level_michael.mp4` (11.6 MB): -14.0 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (architect or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.10 | Why is there water outside your bathroom door? |
| L02 | 3.45 | 7.33 | If both floors are at the same level, water walks out easily. |
| L03 | 7.73 | 11.40 | A bathroom floor is usually kept a little lower than the room. |
| L04 | 11.85 | 15.15 | But not a big step, because someone can trip on it at night. |
| L05 | 15.45 | 20.31 | Ask your architect how much lower, and for an easy edge if parents live with you. |
| L06 | 20.81 | 23.34 | Save this before the bathroom slab is cast. |

## 2. Caption

See `R215_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (architect or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that bathroom floors are usually kept slightly lower | ☐ | |
| V2 | **[VERIFY]** that it must be planned before the slab. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r215-bathroom-level/lines.json r215-bathroom-level/audio_michael r215-bathroom-level/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: plan (hook), section at the doorway with both floors level, the same section with the bathroom lower, big-step and small-step pair, threshold close-up, formwork section on the save card.
- The bathroom floor is always the lower one. No drop is given: "How much?" stays a question for the architect.
- The sloped "easy edge" in L05 is one example drawn on the bathroom side; the architect decides its slope, finish and side. Please confirm (V1).
- The step is drawn larger than life so it can be read on a phone.
