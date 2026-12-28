# R113 · "Talk to your neighbour before you build": publishing package

| | |
|---|---|
| Brand | BUYNBUILD (BNB) · Hubballi-Dharwad |
| Series | Paper Trail |
| Format | Instagram reel / YouTube Short, 9:16, 1080×1920, 30 fps, H.264 yuv420p + AAC 48 kHz |
| Style | Document board (cinematic-film Skia engine): cork desk hook, dark desk after, neighbour elevation, ground section, plot plan, phone and photo prints drawn in code, typed-strip captions, one speech-bubble slam |
| On-screen hook | TALK FIRST. |
| Duration | 25.12 s (voice 0.40 to 22.32 s, then the BNB logo end card) |
| Voice | Kokoro **am_michael**, speed 1.0; word times in `timing_michael.json` are **estimated by word length**, not forced-aligned |
| Master | `out/R113_talk_to_neighbour_michael.mp4` (41.7 MB): -14.0 LUFS integrated, peak -1.9 dBFS (ebur128 on the MP4) |
| Status | **Blocked until the reviewer (advocate) ticks Section 3.** |

## 1. Script (`lines.json`, verbatim from `scripts/BNB_Reels_R61-R120_scripts.md`)

| Line | Start | End | Voiceover |
|---|---|---|---|
| L01 | 0.40 | 3.94 | Building right next to your neighbour's wall? Talk to them first. |
| L02 | 4.29 | 7.79 | Digging, dust and water can affect their side, and tempers. |
| L03 | 8.19 | 11.40 | Agree where your boundary is, and whose wall is whose. |
| L04 | 11.85 | 15.16 | Take photos of their wall before you start, and share them. |
| L05 | 15.46 | 19.87 | If anything is unclear, ask an advocate or your local authority. |
| L06 | 20.37 | 22.32 | Save this before you start digging. |

## 2. Caption

See `R113_caption.txt` (caption from the scripts file + an education-only line).

## 3. Reviewer checklist (advocate)

Do not publish until every line is ticked. Education only.

| # | Statement | OK? | Note |
|---|---|---|---|
| V1 | **[VERIFY]** that photos before starting help in disputes; no legal rules stated. | ☐ | |
| V2 | No numbers, prices, rates, legal rules or brands stated as fact; no faces; no logos except BNB. | ☐ | |

**Sign-off:** Reviewer ____________ · Role ____________ · Date ____________ · Changes ____________

## 4. Files and rebuild

`scene.py` (beats locked to spoken words), `render.py`, `qd_kit.py`, `audio/make_audio.py` (original synthesized music + SFX), `build.sh` (audio → two-pass loudnorm → frames → encode → contact sheet). Rebuild: `bash build.sh`. Voice: `python3 tools/make_vo_voice.py r113-talk-to-neighbour/lines.json r113-talk-to-neighbour/audio_michael r113-talk-to-neighbour/timing_michael.json --voice am_michael`.

## 5. Credits

Voice: Kokoro TTS (am_michael). Visuals: code-drawn (canvas / three.js). Music and SFX: original, synthesized. Fonts: Inter, IBM Plex Mono, Fraunces (OFL). Logo: BUYNBUILD brand files.

## 6. Notes

- For an engineer as well as the advocate: the L02 ground section shows a pit near the neighbour's footing with water moving towards it. No damage, depth or safe distance is shown or implied.
- L03 shows an existing compound wall on the boundary line, tagged "WHOSE?". It is left open on purpose; the reel does not say who owns a shared wall.
- L04 rings a small crack that is already in the neighbour's wall, as the thing worth photographing before work starts. The reel does not claim photos settle a dispute (see V1).
- The card lines "Can explain your papers" (advocate) and "Ask the office" (local authority), and the hook card "We're building next door", are ours, not from the script.
- "Drawings for illustration · not a real site or document" stays on screen. No people, faces, measurements or legal rules.
- Slam: 2.85 s, on "Talk".
