# R173 · "Ask before you move it": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Blueprint (R70/R71 engine): house plan, section, wall elevation with lens, plan comparison, wall close-up |
| On-screen hook | ASK BEFORE YOU MOVE IT. |
| Duration | 26.27 s (voice 0.40 to 23.48 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R173_move_wall_michael.mp4` (12.3 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R121-R180_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.39 | "Can I move this wall now?" Ask before anyone starts breaking. |
| L02 | 4.74 | 8.51 | Some walls only divide rooms. Some carry the load above. |
| L03 | 8.91 | 11.31 | You often can't tell which is which by looking. |
| L04 | 11.76 | 15.09 | A change from the approved plan may need permission too. |
| L05 | 15.39 | 19.90 | Ask your engineer first. Then get the new drawing and the cost in writing. |
| L06 | 20.40 | 23.48 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R173_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** load-bearing and partition walls in plain words | ☐ | |
| V2 | **[VERIFY]** (local authority) that changes may need permission. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r173-move-wall/lines.json r173-move-wall/audio_michael r173-move-wall/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: plan (hook), section through two floors, wall elevation with a lens, approved/changed plan pair, wall close-up with the paper steps, plan again for the question card.
- The house plan is an invented sample, reused in every plan view. The plans and the cost sheet are marked as samples, with no sizes, amounts or dates.
- Section: the carrying wall stands under the wall above and runs to a footing. The dividing wall stops at the slab and stands on the floor. Please confirm this reads correctly (V1).
- L04 keeps the script's "may need permission"; the ring on screen asks "Permission needed?" and shows no approval stamp.
