# R115 · "Can we live downstairs while building upstairs?": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Ask BNB |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Manual + 3D teardown: hook card with a 3D house and its upper floor under construction, 4-panel manual page with live 3D path and barrier panels, one orange idea per scene, one slam, comment card |
| On-screen hook | SAFETY FIRST. |
| Duration | 30.60 s (voice 0.40 to 27.80 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R115_live_downstairs_michael.mp4` (4.3 MB): -13.9 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 5.62 | "Can we live downstairs while the upper floor is built?" Many families do. Plan for it. |
| L02 | 5.97 | 10.46 | First, your engineer should confirm the structure is designed for that floor. |
| L03 | 10.86 | 15.35 | Keep a separate path for workers and materials, away from your entrance. |
| L04 | 15.80 | 20.64 | Watch for falling material, dust, and water on the slab above your ceiling. |
| L05 | 20.94 | 24.22 | Keep kids away from the stairs and the site, every day. |
| L06 | 24.72 | 27.80 | Got a question? Comment it. We might answer it next. |

## 2. Caption

See `R115_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** safety advice for living below active construction. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r115-live-downstairs/lines.json r115-live-downstairs/audio_michael r115-live-downstairs/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- The engineer should review this one closely: it is safety advice for a family living below active construction. The reel does not say that living there is safe, or that any barrier makes it safe.
- The new floor stays dashed with "?" and "DESIGNED FOR THIS FLOOR?" beside "ENGINEER CONFIRMS FIRST". No loads, distances or days are given.
- The outside stair, the barrier and the marked paths are an example house, not a recommended layout.
- The script ends on "Got a question? Comment it.", so the last card is a comment card with a speech bubble, not a save card.
- The hook card "LIVING DOWNSTAIRS, BUILDING UPSTAIRS?" and the small panel labels are our wording; the script's on-screen hook is SAFETY FIRST.
