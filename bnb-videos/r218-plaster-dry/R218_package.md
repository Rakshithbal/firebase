# R218 · "New plaster isn't ready for paint": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Finish Line |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | LET THE WALL DRY. |
| Duration | 26.72 s (voice 0.40 to 23.92 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R218_plaster-dry_michael.mp4` (11.8 MB): -13.9 LUFS integrated, peak -1.7 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (painting contractor or engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.35 | The plaster looks dry. That doesn't mean it is. |
| L02 | 3.71 | 8.38 | The surface dries first. Inside, the wall can still be holding water. |
| L03 | 8.79 | 13.50 | Paint over it too early, and that water pushes out as bubbles and patches. |
| L04 | 13.95 | 17.94 | Look for dark spots, and feel whether the wall is cold and damp. |
| L05 | 18.24 | 21.48 | Ask your painter to check that it's dry before the first coat. |
| L06 | 21.98 | 23.92 | Save this before the painters come. |

## 2. Caption

See `R218_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (painting contractor or engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that paint on damp plaster can bubble or patch | ☐ | |
| V2 | **[VERIFY]** that dark or cold spots can show damp. | ☐ | |
| V3 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r218-plaster-dry/lines.json r218-plaster-dry/audio_michael r218-plaster-dry/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: wall elevation with a lens (hook), wall section, painted face beside a paint-film section, elevation with dark spots and a hand, two-step sequence.
- The plaster layer is drawn much thicker than real so the dry face and the damp inside can be seen.
- No drying time is stated. A hand is shown (no person, no face).
