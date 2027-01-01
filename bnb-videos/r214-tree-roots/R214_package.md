# R214 · "Planting a tree? Mind the roots": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Plot to Plan |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | BNB editorial blueprint (canvas): navy grid, Fraunces headline, Plex Mono labels, Inter captions; large drawn sections, plans and close-ups, one orange idea per scene, one slam in the hook |
| On-screen hook | THINK BELOW THE GROUND. |
| Duration | 27.86 s (voice 0.40 to 25.06 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R214_tree-roots_michael.mp4` (13.1 MB): -13.9 LUFS integrated, peak -1.8 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (engineer or nursery) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R181-R240_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 4.53 | That small plant will be a big tree one day. Where will its roots go? |
| L02 | 4.88 | 8.39 | Some trees spread wide below the ground, looking for water. |
| L03 | 8.79 | 13.50 | They can lift paving, enter old pipe joints, or crowd the compound wall. |
| L04 | 13.95 | 18.14 | So before you plant, mark the pipes, the sump and the walls on a plan. |
| L05 | 18.45 | 22.96 | Ask a nursery how wide that tree grows, and keep it well away from them. |
| L06 | 23.46 | 25.06 | Save this before you plant. |

## 2. Caption

See `R214_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (engineer or nursery)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that some tree roots can lift paving, enter pipe joints and affect walls. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`index.html` / `scene.js` (pure `renderAt(t)`, beats locked to spoken words), `render.mjs`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r214-tree-roots/lines.json r214-tree-roots/audio_michael r214-tree-roots/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## Notes

- Drawing types used: ground section (hook), plan from above, three close-up sections, marked plot plan, section with the clear gap.
- The plot plan is an invented sample and says so on screen. No spread, depth or distance is given: "How wide?" stays a question.
- L03 keeps the script's "can": paving lifting, a root in an old pipe joint and a root crowding the wall are examples, not a claim about every tree. Please confirm the three pictures (V1).
