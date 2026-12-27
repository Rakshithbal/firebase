# BNB video work: handoff for a fresh session (22 Dec 2026)

Read this first. It replaces the memory of the long cloud session that did this work.

## Where things are
- Repo `rakshithbal/firebase`, branch **`ccr-9834b4be-twc5oq`**. Everything below is under `bnb-videos/`.
- Brand rules (apply to every video): education only; **never invent prices, rates, grades, curing days, legal rules or statistics** (write `[VERIFY: what + who confirms]` instead); no faces; no logos except BNB; orange `#EF4B06` for one idea per scene; one "slam" per film; clean BNB logo end card in the last ~2.8 s; captions in the lower band; the BNB mark top-right. Legal, loan and structural content tells viewers to confirm with their engineer, advocate, CA or local authority.
- The user's standing rule: **before building a new video, say exactly what you'll do and get permission.**

## Done
- **21 English reels** (Prompt Pack numbering R01–R21), all in `r01-…` to `r21-…`, each with `out/*.mp4`, `*_caption.txt` and `*_package.md` (the [VERIFY] lists). 19 use the Kokoro Michael voice; R09 and R17 use ElevenLabs Ruhaan.
- **YouTube Shorts titles and descriptions** for the 21 reels: `youtube/BNB_YouTube_Shorts_titles_descriptions.md`.
- **Hindi scripts for R01–R21**: `scripts/BNB_Hindi_scripts_R01-R21.md` plus `lines_hi.json` in each reel folder.
- **8 Hindi reels in Ruhaan**: R01, R02, R03, R04, R06, R11, R14, R21 (`out/*_ruhaan_hi.mp4`). Hindi captions, short English labels.
- **30 new reel scripts R22–R60** (Reels & YouTube Master numbering, English + Hindi): `scripts/BNB_Reels_R22-R60_scripts.md`. Skipped as asked: R53–R56. Already covered by our set: R23, R27, R29, R30, R34.
- **Style inventory**: `STYLE_INVENTORY.md`.

## Open
1. ~~13 Hindi reels left~~ **DONE 26 Dec**: all 21 Hindi reels exist (`out/*_ruhaan_hi.mp4`). New per-engine Hindi builds: `r05-curing-v2/build_hi.sh` (HyperFrames, `tools/gen_hi.py`), `r10/r15/r20 build_hi.sh` (loan-lens/blueprint lib.js cue lookups), `r09/r16/r17 build_hi.sh`, `r12-encumbrance/build.sh` + swap (scene.py uses exact Hindi cue times). Cue maps: `cue_hi.json` per reel. AAC can overshoot true peak: R10/R13/R20 builds add a gentle alimiter.
2. **Build the 30 new reels R22–R60** from the scripts file.
3. **YouTube: 60 long videos Y01–Y60 + 120 Shorts** (list in `BUYNBUILD_Reels_and_YouTube_Master.xlsx`, sheets "YouTube (60)" and "YouTube Shorts (120)"). None made yet. Agreed so far:
   - Start with **Y01 "20x30 house plan — best layout ideas"**, then go in order.
   - Per video: script, then user approval, then build at 16:9.
   - Use a **free Kokoro Michael draft voice** to time the visuals; swap in the final voice later with the re-timing tools.
   - **Final voice (user, 22 Dec): ElevenLabs Ruhaan** once the subscription is bought. Until then, free voices only.
   - **Style decided 22 Dec: A, isometric 3D cut-away** (sample `yt01-samples/out/Y01_sample_A_isometric.mp4`, engine `yt01-samples/A_isometric.js`). Earlier note: Recommendation: Vox-style editorial explainer as the main look, blueprint scenes for plans, cinematic evidence-board moves for hooks and story videos. Next step: 20–30 s Y01 style samples for the user to pick from.
   - An existing 16:9 blueprint hook test is in `yt01-hook/`.
   - Estimated throughput: about 2–3 long videos per 5-hour session.

## First task for the new session
1. **Analyse these 6 Instagram reels** the user shared as style references (22 Dec):
   - https://www.instagram.com/reel/DhMXuGrhqJv/
   - https://www.instagram.com/reel/DhNb6VLowge/
   - https://www.instagram.com/reel/DhI0IThB-Xo/
   - https://www.instagram.com/reel/DhNZ83aBimc/
   - https://www.instagram.com/reel/DhOVCesNvnF/
   - https://www.instagram.com/reel/DhIry17Np_n/

   Download them on the user's PC (Instagram is usually blocked from the cloud). Pull key frames, and transcribe if there's speech. For each reel, describe its look, format, pacing, text style and audio. Say whether it suits BNB YouTube (16:9) and reels. Add the findings to `STYLE_INVENTORY.md`.
2. **Then propose the YouTube style.** Combine those findings with section 4b of `STYLE_INVENTORY.md`: on 3 Dec the user's own ranking made isometric 3D house and instruction manual the BNB hero styles, and a Vox-style cement video and the map-reels Remotion project already exist on the PC.
3. **Make three 20–30 s, 16:9 Y01 opening samples** (isometric 3D, blueprint extending `yt01-hook/`, Vox-style editorial) with a free Kokoro draft voice. Ask the user before building.

## How the tools work
- **Styles and engines:**
  - Notebook: `tools/notebook/` (engine.js, render.mjs, make_audio.py).
  - Blueprint: `r03`, `r11` (canvas + Playwright, `render.mjs`).
  - Manual + teardown: `r02` (three.js).
  - Document board: `r04`, `r06` (skia-python `render.py` + `scene.py`, which uses the cinematic-film engine in `.claude/skills/cinematic-film`).
- **English voice:** `tools/make_vo_voice.py <reel>/lines.json <reel>/audio_michael <reel>/timing_michael.json --voice am_michael` (Kokoro via Lemo-Opuscar `core/tts/tts.py`).
- **Hindi or any re-voice:**
  - `tools/make_hi_timing.py <reel>` takes `lines_hi.json`, `cue_hi.json` (maps English cue words to Hindi words, with `word#k` for the k-th occurrence) and `audio_ruhaan_hi/{ruhaan.mp3,words.json}`. It writes `timing_hi.json` (with `cue`, a `warp` map for hard-coded scene times, and `video_total`) and `narration.wav`.
  - Builds:
    - **Notebook reels:** `sh <reel>/build_hi.sh`. Wrap hard-coded `scene(N)` calls and `END` in `TW()`.
    - **Blueprint and manual reels:** `python3 tools/hi_patch.py <reel>`, then `bash tools/build_hi_swap.sh <reel> <EN_out> <HI_out> [contact_en contact_hi]`. Set `HI_SED` to change a hard-coded `TOTAL`.
    - **Document-board reels:** `python3 tools/hi_patch_board.py <reel>` (shaped Hindi captions via PIL/raqm), then the swap build.
  - Contact sheet: `sh tools/contact.sh in.mp4 out.png`.
- **Audio:** master to -14 LUFS with a two-pass loudnorm, true peak at or below -1.5 dBTP.
- **Fonts:** Devanagari is `style-samples/fonts/NotoDeva-*.woff`. Kalam (notebook captions) also covers Devanagari.

## Setup on a fresh machine (Linux / WSL)
- Node 22 + Playwright Chromium, FFmpeg, Python 3.
- Clone `github.com/lemomo-ai/lemo-opuscar` and link it as `/root/lemo-opuscar` (scripts expect that path). Make `/root/lemo-opuscar/.venv` with `numpy scipy soundfile numba`. Lemo-Opuscar is MIT and CC-BY-NC-4.0: check the licence for commercial use.
- Skia venv: `pip install skia-python numpy pillow scipy` (needs `libegl1`). R04 and R06 `build.sh` read `VENV`; set it to your venv.
- `ffmpeg` and `ffprobe` must also be reachable at `~/.local/bin/` (some scripts use that path).
- Kokoro voices are downloaded by Lemo-Opuscar's voice setup (`sh plugin/skills/lemo-opuscar/scripts/setup.sh deps voice music`).

## On the user's PC only (cloud sessions can't reach these)
- `G:\Instagram Reels 2026-12-15\`: 55 styles + 6 recipes (`01_STYLE_CATALOG.md`), 61 editing moves (`02_EDITING_STYLES.md`), 5 editing presets.
- `D:\BNB Video Factory`: Gemini pipeline; needs `GEMINI_API_KEY` in its `.env`.
- Spreadsheets (Prompt Pack, Reels & YouTube Master, Social Plans, Ultimate Video Lists) were uploaded to the cloud session; keep copies locally.

## PC GPU render test (22 Dec)
- PC: RTX 3050 Ti Laptop (4 GB), Chrome headless with ANGLE D3D11 uses the NVIDIA GPU.
- Test folder on the PC: `bnb\render-test\` (three.js 0.170 + fonts via npm, `render.mjs`, needs `python -m http.server 8791` in that folder).
- Result: Y01 3D opening, 600 frames in 123 s = **0.21 s/frame** (cloud SwiftShader: 4–9 s/frame, ~20–40x slower). Full 4:39 video ≈ 30 min render + ~3 min x264 encode.
- NVENC encode fails: NVIDIA driver 581.32 is older than ffmpeg 8.1 needs (610+). x264 on CPU works (21 s per 20 s clip). Updating the driver is optional.
- The PC's `gh` is not signed in, so files were copied to the PC directly; the PC `bnb` folder is not a git checkout.
- Plan: build 3D videos in the repo (`y01-3d/`), render finals on the PC.

## Y02–Y10 scripts approved (22 Dec)
- User approved all nine scripts (`scripts/Y02_script.md` … `Y10_script.md`, v2 + lengthened) as a batch. They can now be built on the 3D kit.
- Still needed before posting: the [VERIFY] checks in each script (engineer / advocate / CA / Vaastu consultant), and the final Ruhaan voice once ElevenLabs is bought.
- Next: palette before/after still for the user's OK, then Y01 rebuilt in 3D, then Y02–Y10 builds with PC renders.

## Look decided (22 Dec): vivid
- All ten videos (Y01–Y10) use the kit's **vivid** look: warm sand→terracotta gradient, stronger shadows, glowing BNB orange, teal second accent only for water / pipes / "correct" ticks. It is now the kit default (`createStage({ look: 'vivid' })`). Comparison: `kit3d/demo/palette_golden_vs_vivid.jpg`.

## 23 Dec — Y01 opening style LOCKED: warm tile v3
- Scene: `kit3d/y01/opening_tile20w.js` (page `tile20w.html`). Look `sand` (warm one-colour world, `monoSkin`), city block `kit/city.js` + garden `kit/garden.js` (mirrored, neighbours low-contrast), warm natural interior, hero tile lifted 1.6 ft with orange→red light strip, dark glass panel/cards.
- Camera rules (from the reference isometric explainer): held framings joined by slow pushes; objects move while the camera rests; diamond "portal" into a walk-through with held beats (doorway, corner, passage, bed), crane up and back out; neighbours sink away for the title.
- PC render: `bnb\bnb-kit` (sparse clone of this branch, kit3d only; node_modules copied from render-test). Start `python -m http.server 8790` in `bnb-kit/bnb-videos`, then `sh y01/build_tile20w_pc.sh` in kit3d → `y01/out/Y01_opening_v3_LOCKED_pc.mp4`. 0.49 s/frame on the Intel iGPU (Chrome did not pick the RTX 3050 Ti; forcing it should be faster).
- Final file on the PC: `bnb\Y01_opening_v3_LOCKED.mp4`. Audio `kit3d/y01/audio_0_20.m4a` (draft Kokoro voice; re-voice with Ruhaan later).
- Next: full Y01 (chapters 1–6) in this style, rendered on the PC.

## 23 Dec — Full Y01 v1 rendered (PC)
- `kit3d/y01/full.js` + `full.html`: locked opening + `y01/chapters/ch1..ch6.js` (built by six parallel agents; contract in `chapters/README.md`).
- PC: `bnb\bnb-kit-new` (fresh sparse clone; node_modules from render-test). `GPU=1 HIGH_GPU=1` makes Chrome use the RTX 3050 Ti: 0.24–0.28 s/frame. Render in ≤60 s chunks (PC commands time out at 10 min), frames to `pc_full_frames`, then `sh y01/full_pc_encode.sh`. Frames take ~32 GB: delete after encoding.
- Output: `bnb\Y01_full_v1.mp4` (4:38.9, 1080p, 297 MB, draft Kokoro voice).
- Known small issues: near neighbour large in some ch3/ch4 shots; "Plan now" panel small (~196 s); closing title card left of centre; ch1 ghost car barely visible.
- Pitch note: in setCam a LOWER pitch = more top-down.

## 23 Dec — PAUSED: Y01 v2 full render (resume here)
- All review fixes committed (4f78941). PC kit: `bnb\bnb-kit-v2` (ch5/ch6 updated by curl). Frames: `bnb-kit-v2/bnb-videos/kit3d/pc_full_frames` (partial or empty).
- Resume: start `python -m http.server 8790` in bnb-kit-v2/bnb-videos; render missing frames 0–279 s in ≤31 s pieces with `GPU=1 HIGH_GPU=1 node render.mjs http://127.0.0.1:8790/kit3d/y01/full.html --from A --to B --frames pc_full_frames` (3 parallel agents ≈ 0.27 s/frame each); check 0..8369 complete; `sh y01/full_pc_encode.sh`; copy to `bnb\Y01_full_v2.mp4`; delete frames; stop server.

## 23 Dec — Y01 v2 DONE (supersedes the PAUSED note above)
- `bnb\Y01_full_v2.mp4` on the PC: 4:38.9, 1080p, audio, 290 MB. All review fixes in (overlaps, room zooms, corridor/passage, real doors, readable cards, low neighbours, centred close).
- Frames deleted, server stopped. PC kit: `bnb\bnb-kit-v2`.
- PC allows max 4 concurrent commands from this session: use ≤4 render agents (≈0.3 s/frame each in parallel).

## 23 Dec — Y02 v1 DONE (30x40 G+1 duplex)
- `bnb\Y02_full_v1.mp4` on the PC: 5:31, 1080p, draft Kokoro voice + mix, 314 MB. Frames deleted, server stopped.
- Sources: `bnb-videos/y02/` (lines.json, make_vo.py, make_audio.py, timing.json), `kit3d/y02/` (full.js framework where every part incl. the opening is a chapter module ch0–ch7, chapters/README.md, audio_full.m4a, full_pc_encode.sh), plan `kit3d/plans/30x40_duplex_y02.json` (bedrooms + lounge upstairs, stacked toilet).
- Kit: `buildCity(W, {pw, pd})` / `buildGarden(W, {pw, pd})` now scale to any plot size.
- PC kit for Y02: `bnb\bnb-kit-y02` (node_modules lives here now).
- Workflow that worked: 8 chapter agents in parallel (cloud stills) → PC review sheet (still every 2 s, ~1 min) → 1 fix agent → 4 PC render agents (≈0.3 s/frame each) → encode.

## 23 Dec — Y03 v1 DONE (2BHK ideas, three 20×30 layouts side by side)
- `bnb\Y03_full_v1.mp4` on the PC: 5:06, 1080p, draft Kokoro voice + mix, 306 MB. Frames deleted, server stopped.
- Code: `kit3d/y03/` (full.js = three houses on three tiles at x 0/27/54 ft, camera keys take fx/fy focus; chapters ch0–ch7). Plans: `kit3d/plans/20x30_y03_B.json` (side passage), `20x30_y03_C.json` (open core), README_y03.md.
- Fix found in review: GTAO pass left a dark speck on open ground in ch6 framings (even with the scene hidden) → ch6 fades AO to 0 in its window.
- PC kit for Y03: `bnb\bnb-kit-y03` (node_modules lives here now).
- Next: Y04 (script approved). User may send fixes after watching Y01 v2 / Y02 v1 / Y03 v1. Re-voice with ElevenLabs Ruhaan later.

## 23 Dec — Y04 v1 DONE (modern front elevation ideas)
- `bnb\Y04_full_v1.mp4` on the PC: 5:41, 1080p, draft Kokoro voice + mix, 381 MB. Frames deleted, server stopped.
- New kit: `kit3d/kit/elevation.js` (closed G+1 house; chajjas, fins, cladding, jaali, balcony, parapetDrip, clutter, streaks, panelLift, paint, night lights; sunArc, rain, runoff).
- Code: `kit3d/y04/` (full.js: features off before ch3, on after; env.sun/night/rain; sun light leans toward the road so facade shadows read). Chapters ch0–ch8.
- PC kit for Y04: `bnb\bnb-kit-y04` (node_modules lives here now).
- Next: Y05 (script approved).

## 24 Dec — Y05 v1 DONE (Vaastu basics)
- `bnb\Y05_full_v1.mp4` on the PC: 5:36, 1080p, draft Kokoro voice + mix, 322 MB. Frames deleted, server stopped.
- New kit: `kit3d/kit/vaastu.js` (compassRose, zones 3×3, kolam, road sides, sump, overheadTank, beam) + plan `plans/30x40_y05.json` (road = east on y=0; north = +x).
- Code: `kit3d/y05/` (full.js from y02's single-house framework + Vaastu pieces; chapters ch0–ch9). Tone: traditional guidance, practical first; every direction = [VERIFY] consultant.
- Lesson: frame room close-ups with the real stage camera (ch1's `aim`), not a hand-built camera (ch8 fix).
- PC kit for Y05: `bnb\bnb-kit-y05` (node_modules lives here now).
- Next: Y06 (script approved).

## 24 Dec — Y06 v1 DONE (leaking terrace)
- `bnb\Y06_full_v1.mp4` on the PC: 3:02, 1080p, draft Kokoro voice + mix, 171 MB. Frames deleted, server stopped.
- New kit: `kit3d/kit/terrace.js` (cut-away, stain, seep, outlets block/guard, crack open/seal, parapetJoint, pipe collar, ponding, drainFlow, layers + peel, dust, pots/stands, ceilingCheck).
- Code: `kit3d/y06/` (full.js from y04's with the terrace kit; chapters ch0–ch7). The damp stain only reads from inside the room (env.free low camera) — the slab hides it from above.
- PC kit for Y06: `bnb\bnb-kit-y06` (node_modules lives here now).
- Next: Y07 (script approved).

## 24 Dec — Y07 v1 DONE (10 construction mistakes)
- `bnb\Y07_full_v1.mp4` on the PC: 6:06, 1080p, draft Kokoro voice + mix, 372 MB. Frames deleted, server stopped.
- Kit: `kit3d/kit/site.js` (construction stages + mistake pieces, timelapse(u)). Code: `kit3d/y07/` (full.js: default site progress per chapter, env.counter(n) "MISTAKES n/10"; chapters ch0–ch10).
- Lessons: define env helpers BEFORE chapters load (a chapter reading one at creation is silently dropped); site.js sleeve faces −x (frame it from yaw ≈ +1.0).
- PC kit for Y07: `bnb\bnb-kit-y07` (node_modules lives here now).
- Next: Y08 (script approved), then Y09, Y10.

## 24 Dec — Y08 v1 DONE (cost calculator explained)
- `bnb\Y08_full_v1.mp4` on the PC: 3:06, 1080p, draft Kokoro voice + mix, 144 MB. Frames deleted, server stopped.
- Kit: `kit3d/kit/massing.js` (setArea/setFloors/setFinish, split bands, ghost, add-ons). Code: `kit3d/y08/` (chapters ch0–ch7). No real rates on screen; "demo values" labels; link pill buynbuild.blog/cost-calculator in ch7.
- [VERIFY]: BNB team to check inputs/outputs/inclusions against the live calculator.
- PC kit for Y08: `bnb\bnb-kit-y08` (node_modules lives here now).
- Next: Y09 (script approved), then Y10.

## 24 Dec — Y09 v1 DONE (cement by type, no brands)
- `bnb\Y09_full_v1.mp4` on the PC: 5:01, 1080p, draft Kokoro voice + mix, 322 MB. Frames deleted, server stopped.
- Kit: `kit3d/kit/cement.js` (unbranded bags OPC/PPC/PSC, pallet/stack/cover, ground/tooHigh/lumpy/torn, fifo, mixer/measure/extraWater, truck/rmc/ticket, register) + site.js.
- Code: `kit3d/y09/` (chapters ch0–ch9). Every use/grade/storage/curing line = [VERIFY] engineer / IS codes.
- PC kit for Y09: `bnb\bnb-kit-y09` (node_modules lives here now).
- Next: Y10 (script approved) — the last of the ten.

## 25 Dec — Y09 v2 (flicker fixed)
- `bnb\Y09_full_v2.mp4` on the PC: 5:01, 319 MB. Fixes: plaster wraps into window openings + glass/bag labels polygonOffset (z-fighting); every frame = jittered
  sub-frames (3 static, 8 with full-frame shutter when moving) so bricks/labels don't strobe; min 1.2 s camera glides; firmer shadow bias.
- Carry these into Y10 (framework: copy y09/full.js renderAt + key sanitiser). Y07 uses the same site kit and may show the window flicker — re-render if the user wants.

## 25 Dec — Y10 v1 DONE (all ten long videos drafted)
- `bnb\Y10_full_v1.mp4` on the PC: 2:56, 145 MB. Khata kit `kit/khata.js` (plot + pegs, SAMPLE khata docs A/B, stamps, paper stack, padlock); framework `y10/full.js` (Y09's, with the flicker fixes); chapters ch0–ch7.
- Flicker scan: avg 56 flickering px/frame (old Y09 worst stretch was ~1000).
- Next: ElevenLabs Ruhaan re-voice for all ten; advocate review of Y10's [VERIFY] list; optional re-render of Y07 with the fixed site kit.

## 25 Dec — Y07 v2 (flicker fixes)
- `bnb\Y07_full_v2.mp4` on the PC: 6:06, 367 MB, 11,010 frames. Same chapters as v1, re-rendered with the fixed site kit (plaster/glass) and the Y09 renderAt + key sanitiser + shadow bias.

## 25 Dec — M01 (90-min master) status
- Plan `youtube/M01_plan.md`; scripts `scripts/M01/part_1..9.md` (45 segments, 13,220 words) — written, NOT yet approved.
- Style NOT final. User wants it "professional, clean and editorial"; decide tomorrow. Proposed mix: warm tile main + document board, manual/teardown, Swiss data, engineer's notebook, editorial blueprint (+ heritage act frames). Lean toward the clean/editorial options (Swiss data, editorial blueprint, R05-v2 editorial) when finalising.
- Y11–Y20 scripts written, awaiting approval.

## 27 Dec — M01 style LOCKED
- Style: **BNB Build Line** (`youtube/BNB_BuildLine_style.md`), palette **B · Navy studio** (`kit3d/buildline/palettes.js`, `?pal=B`). Verb map = `youtube/M01_style_map.md`. Preview: PC `bnb\BuildLine_preview.mp4` (old white palette); colour sheet `kit3d/buildline/out/palettes_sheet.jpg`.
- Next: user approves M01 scripts → voice for 9 parts → full Build Line kits → Part 1.

## 27 Dec — Build Line previews; cinematic = Blender
- PC: `bnb\BuildLine_1min_A_noBlender.mp4`, `bnb\BuildLine_1min_B_Blender.mp4` (60 s each). User chose **Blender** for M01's cinematic shots (hybrid: Blender cinematic + three.js table). Blender scripts on PC in `bnb\blender_preview\`.
- Still pending: user approval of the M01 scripts.

## 27–28 Dec — M01 overnight cloud build (no PC needed)
- **Locked:** BNB Build Line style, palette B Navy studio, Blender for cinematic openers. Michael (Kokoro) draft voice.
- **Done in the cloud:** voice + timing + audio mix for all 9 parts (`m01/partN/`, 84 min of narration); framework `kit3d/m01/full.html?part=N`; all 45 chapters `kit3d/m01/chapters/s01–s45.js`; review passes with contact sheets for parts 1–8 (`kit3d/m01/review/`), part 9 in progress; 9 Blender opener scripts + shared module (`blender/`, built and test-rendered via bpy/Cycles CPU, not yet on the PC).
- **Framework fixes made overnight:** 24 px callouts + navy halo, stronger text-column fade, chapter update errors caught, camera drift capped (long gaps glide over the last 4 s), headline waits for the camera, true brand orange (no tone mapping), deeper palette-B brick.
- **Next (PC):** follow `m01/RENDER.md` — kit update, 9 table renders, Blender openers, assemble, cuts. Copy `bnb\bnb_render_allowlist.json` to `bnb\.claude\settings.local.json` first so renders don't prompt.
- **Known weak spots to check in the first PC renders:** a handful of last fixes per part are syntax-checked only (listed in the review reports); occasional mid-glide frames between stations; leftover dimmed models from neighbouring stations under the text column.
