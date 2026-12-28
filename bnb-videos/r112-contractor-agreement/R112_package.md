# R112 · "What your contractor agreement should cover": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, sample agreement pages, house plan, stage cards and clause slips drawn in code, typed-strip captions, one page slam |
| On-screen hook | PUT IT IN WRITING. |
| Duration | 25.77 s (voice 0.40 to 22.98 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R112_contractor_agreement_michael.mp4` (42.7 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.60 | A handshake isn't an agreement. Put these in writing. |
| L02 | 3.95 | 7.96 | The scope of work, with the drawings and the material list attached. |
| L03 | 8.36 | 11.82 | The payment stages, and what must be done before each one. |
| L04 | 12.27 | 17.10 | How extra work is priced, how long the job takes, and who fixes defects. |
| L05 | 17.40 | 20.05 | Have an advocate look it over before you sign. |
| L06 | 20.55 | 22.98 | Save this before you sign with a contractor. |

## 2. Caption

See `R112_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** the list of agreement contents. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r112-contractor-agreement/lines.json r112-contractor-agreement/audio_michael r112-contractor-agreement/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- For the advocate: the scope items (structure, walls, plumbing, electrical, tiles, painting), the material list and the four payment stages (foundation, walls, roof slab, finishes) are illustrative examples drawn for the reel; they are not in the script. No amounts, percentages, dates or legal rules are shown.
- The agreement pages are samples: "Sample agreement · for illustration · not a real document" stays on screen, and the signature lines are left empty.
- Slam: 3.11 s, on "writing".
