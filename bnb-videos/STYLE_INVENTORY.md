# BNB video style inventory (scouted 22 Dec 2026)

Every video style found across this repo, the skills and libraries used in these cloud sessions, and your other Claude sessions.

## 1. BNB house styles: built and used in finished reels (5)

| # | Style | Look | Used in | Code |
|---|---|---|---|---|
| 1 | Engineer's notebook | Hand-drawn felt-marker pad, page flips, rubber stamp | R01, R08, R13, R14, R21 | `tools/notebook/` |
| 2 | Manual + teardown | Instruction-manual pages + Three.js 3D cut-aways | R02, R07, R09, R18 | `r02-slab-day/`, `style-samples/10-manual-teardown/` |
| 3 | Editorial blueprint | Navy blueprint board, serif headlines, one orange idea | R03, R11, R16, R17, R19 · **YT01 16:9 hook test** | `r03-paint-compare/`, `yt01-hook/` |
| 4 | Document board (Paper Trail) | Cork/paper board, sample documents, pen marks, sticky notes | R04, R06, R12 | `r04-ekhata/` + cinematic-film engine |
| 5 | BNB editorial video (R05 v2) | NYT/Bloomberg-style explainer on a navy grid (HyperFrames), 9:16 **and 16:9** | R05 (also R10, R15, R20 on the hand-built blueprint pipeline) | `r05-curing-v2/`, skill `skills/bnb-editorial-video` |

## 2. Style samples in the repo (10, with sample MP4s)
`style-samples/out/`: 01 document board · 02 isometric house · 03 teardown · 04 engineer's notebook · 05 instruction manual · 06 local map · 07 data-Swiss · 08 tilt-shift diorama · 09 Karnataka heritage · 10 manual + teardown · plus a 9-style showreel (`BNB_style_reel_9_styles.mp4`).

## 3. Style libraries and skills

| Source | Styles | Status here |
|---|---|---|
| **Lemo-Opuscar** | **99 film styles**: blueprint, teardown, instruction-manual, map-explainer, satellite-briefing, briefing-board, visual-investigation, iso-infographic, white-model, halftone-dossier, newsreel, news-package, dark-documentary, whiteboard, sketchnote, chalkboard, dataviz, data-physical, transit-map, tilt-shift, isometric-picture-book, paper-popup, papercut-red, watercolor, ink-wash, woodcut, risograph, swiss-motion, kino-montage, lidar-survey, security-xray, thermal-camera, comic-history, manga-panels, pixel-rpg… | Cloned this session (`/home/user/lemomo-ai/lemo-opuscar`). Licence MIT **and CC-BY-NC-4.0**: check before paid client work |
| **style-presets** (ours) | 55 recipes mapped to Lemo-Opuscar | `claude-skills-catalog/style-presets/` |
| **cinematic-film** | Documentary "evidence board": one continuous camera over photos, documents, maps, big numbers | Installed (`.claude/skills/cinematic-film`) |
| **vox-explainer** | Vox-style editorial explainer: paper textures, highlighter, cut-outs, maps | Used in earlier sessions; not installed in this new container (reinstallable) |
| explainer-default / engaging / high-energy | Three explainer pacing presets | Earlier sessions; reinstallable |
| explainer-video-skills | Whiteboard, isometric, diagram animation, "wrapped" recap, explainer | Earlier sessions; reinstallable |
| anidoodle | 32 doodle/drawn styles | Earlier sessions; reinstallable |
| huashu-art-motion | 36 styles + 16 recipes + 9 explainer types | Earlier sessions; reinstallable |
| manim | 3Blue1Brown-style math/diagram animation | Earlier sessions; reinstallable |
| HyperFrames, Remotion, GSAP, Three.js, motion-design, klik, title-sequence-3d, animated-chart, apple-launch-film, gbro-collage-broll, story-animator, motion-graphic | Engines and packs to build any of the above | Earlier sessions; reinstallable |

## 4. In your other Claude sessions (on your PC, not reachable from this cloud session)
- **"Instagram reels collection"** (15 Dec, your PC, `G:\Instagram Reels 2026-12-15\`): from 37 reference reels it saved **55 adoptable styles + 6 recipes** (`01_STYLE_CATALOG.md`), **61 editing moves** in 7 groups, each with a reference clip (`02_EDITING_STYLES.md`), and **5 editing presets** (for example A "site-rules explainer" and D "build timelapse").
- **"Video frame-by-frame review"** (15 Dec): a "red style" recreation of a reference reel.
- **"BNB Video Factory"** (`D:\BNB Video Factory`): a Gemini-based build pipeline that has been blocked on a missing `GEMINI_API_KEY` since 16 Dec.
- **"Ad film creation skills"**: an ad-film plan (shop and factory films), not a style library.
- Not checked: older sessions beyond the newest 50.

The PC folders (`VAASTU`, `bnb`, `banda baja bandhook` on DESKTOP-BJLDH1S) are in your Remote Control list but aren't offered to cloud sessions, so this session can't open them.

## 5. Shortlist for the 60 YouTube videos (16:9)
1. **Vox-style editorial explainer** as the channel's main look (legal, money, calculators, mistakes, repairs)
2. **Editorial blueprint** for house plans, elevation, Vaastu, facing (YT01 hook already built)
3. **Cinematic evidence board** for hooks and story videos (scams, NRI checks, buying checklist)
4. **Manual + teardown** 3D cut-aways for leaks, cracks, waterproofing, foundations, steel
5. **Document board** for khata, EC, DC conversion, registration
6. From Lemo-Opuscar, worth sampling: `map-explainer` (Hubballi-Dharwad context), `visual-investigation` / `briefing-board` (scams), `iso-infographic` / `white-model` (plans in 3D), `dataviz` (calculators, EMI)
