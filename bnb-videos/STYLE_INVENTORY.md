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

## 4b. Found in your local Claude Code chats on the PC (scanned 329 chats, 23 with style lists)
- **Earlier BNB style decision (3 Dec):** the 9 BNB samples were ranked for construction content:
  - **Hero styles:** 02 isometric 3D house and 05 instruction manual.
  - **Series styles:** 07 Swiss data (money) and 03 exploded teardown (comparisons).
  - **Seasonal:** 09 Karnataka heritage.
  - **Niche:** 01 document board, 04 notebook (a cheap workhorse) and 06 local map.
- **Already made on the PC:** a **Vox-style explainer** cement video and a **Remotion** OPC-grades Short. There's also a Remotion **map-reels** project in `bnb\map-reels`, a **takiya 3D** demo, and a **"Zack D Films"-style** cartoon demo (`bnb\zach-pro-demo`). The last one imitates a real creator's look, so don't use it for BNB.
- **Lemo-Opuscar is installed locally** at `F:\lemo-opuscar`: 66 styles, an older version than the 99-style clone here.
- **More libraries counted on 8 Dec:** about 290 styles in total, including **210 HyperFrames scene blocks** and **13 HyperFrames frame presets** (biennale-yellow, cobalt-grid, editorial-forest, bold-poster…), plus ghost-editor with 19 styles and 7 presets (cinematic, clean, editorial, kinetic, launch, meme, pop).
- **civil-reel project (15 Dec), 10 reference formats:** three-way test, isometric step-by-step build, realistic 3D assembly, 3D explainer with word captions, AI construction time-lapse, "comment X for the prompt", drone before/after with overlays, collage documentary, talking head with animated text, catalogue 3D pop-out. Also a finished **"red style"** talking-head recreation (`civil-reel\whats-your-niche-red-style.mp4`).
- **Instagram reference analysis (G:\Instagram Reels 2026-12-15):**
  - Style layers: 12 looks (game-style 3D, X-ray 3D, house cut open, neon blueprint, drone with labels…), 17 formats, 8 presenter types, 8 text styles, 6 CTAs and 4 audio styles.
  - 6 recipes: "What if…" failures, Your site decoded, Same plot two builders, Watch your house get built, Handover proof, "Mistri ji, why…?".
  - 61 editing moves.
- **Other projects (not BNB):**
  - Devi episode: 6 rendered style tests in `G:\devi-episode\style-tests-out` (gilded illumination, shadow puppetry, stained glass, woodcut, paper-cut lightbox, silhouette rhythm), plus a custom Kangra × Pattachitra look.
  - AasaN: glass product render, Swiss motion and Memphis diorama tests, and a clay-3D image design system.

## 4c. Six Instagram reference reels (analysed 22 Dec)
Downloaded on the PC to `bnb\ig-refs-2212\` (MP4 + info JSON + contact sheets in `sheets\`). All are 9:16.

| Reel | Creator · length | Look and format | Pacing | Text | Audio | For BNB |
|---|---|---|---|---|---|---|
| DhMXuGrhqJv | Abhishek Prabhu · 16 s | Parchment background; one small isometric pixel-art object at a time (dosa, Corner House, vada, RCB shirt, auto, Nandi, filter kaapi, umbrella in rain, Bob's Bar) that morphs into the next. "Pieces of Bangalore" | ~1 object per second, no cuts, morph transitions | None on screen | Music only | **Yes, strongly.** Cheap to make, very local. Use as a "Hubballi-Dharwad / home-building items" icon montage, or as section dividers in YouTube (materials, tools, rooms). Works in 16:9 with objects on a shelf or a row. Our art, our objects only |
| DhNb6VLowge | Varun Mahaan · 39 s | 3D reindeer scene on a frozen lake, cut with flat navy UI cards (prompt box, grid of "?" boxes, easing-curve chip, numbered list, comment box). Before/after: cheap vs directed | Fast: a cut every ~3 s | Big bold sans, 2–4 words per line, one key word in yellow; centred near top | Voice-over + SFX | **Yes.** The "UI card + real scene" mix and the one-yellow-word captions match our orange-one-idea rule. Good for YouTube explainers (checklists, "1 · 2 · 3") and the comment-keyword CTA for reels |
| DhI0IThB-Xo | Briar Cochran · 60 s | Podcast talking head, letterboxed in black; yellow two-line headline on top ("Content Strategist: This is how…") | Static camera, no cuts | One or two words per caption, small white, lower centre | Speech | **No for visuals** (needs a face; BNB is faceless). Keep only the idea: a fixed two-line "who + what" headline bar |
| DhNZ83aBimc | Late Matcha Studios · 100 s · 1.6M likes | Original 3D animated story: simple cartoon characters in a painterly 3D landscape; drone reveal of a heart-shaped forest at the end. Hindi narration | Slow, 8–10 scenes, long camera moves | One bold word at a time, centre | Hindi storytelling voice + soft music | **Story idea yes, look no.** The "secret only seen from the sky" reveal suits a BNB story video (a plot, a house, an aerial reveal). Don't copy their characters or look; their caption says re-uploading/copying is forbidden |
| DhOVCesNvnF | Architect and interior design · 39 s | "Why doesn't this brick ceiling collapse?" Jack-arch build: 3D cut-away of I-beams + brick arch on navy, then AI-realistic build stages (beams lifted, formwork, bricks, concrete), arrows showing load going sideways, ends on a finished loft | Medium: 4–5 big shots, slow pushes | Bold white captions, key word in yellow | Voice-over + build SFX | **Yes, closest to BNB.** Question hook → 3D cut-away → build steps → force arrows → finished room. Perfect for "how it works" videos (slab, lintel, foundation, waterproofing). Our version: 3D (three.js teardown engine) rather than AI-realistic footage, so no fake people |
| DhIry17Np_n | Oren John · 41 s | Talking head with fast cut-aways to many photos; serif magazine title card ("The Character Era of Personal Brand") | Very fast: ~30 cuts in 41 s | Serif title; tiny white subtitles | Speech | **Partly.** No faces for BNB. Take the advice in it: a signature look plus a signature series. And the serif magazine title card |

**What the six say together**
1. One look per series, repeated (Prabhu's pixel objects, the jack-arch cut-aways).
2. Question hook in the first second, then the answer is *shown*, not just said.
3. Captions: big, few words, one coloured key word (BNB = orange).
4. 3D cut-away + force arrows is the strongest way to explain structure.
5. Faceless works (3 of 6 are faceless; the most-liked one is fully animated).

## 4d. Full master list (checked on the PC, 22 Dec): about 520 styles and moves
| Source (where) | Count | Names |
|---|---|---|
| BNB house styles (repo) | 5 | notebook, manual + teardown, editorial blueprint, document board, BNB editorial video |
| BNB style samples (repo `style-samples/`) | 10 | document board, isometric house, teardown, notebook, instruction manual, local map, Swiss data, tilt-shift, Karnataka heritage, manual + teardown |
| Today's 6 reels (`bnb\ig-refs-2212`) | 6 | pixel objects on parchment, 3D scene + UI cards, 3D cut-away + force arrows, 3D story with aerial reveal, headline-bar talking head, magazine cut-aways |
| Instagram reels collection (`G:\Instagram Reels 2026-12-15`, copy in `bnb\hooks`) | 12 looks, 17 formats, 8 presenter modes, 8 text systems, 6 CTAs, 4 audio, 6 recipes | Looks: game-engine 3D, photoreal/AI, X-ray glass, flat vector, 2D cutaway dollhouse, stick figure, watercolour isometric, neon blueprint, editorial print, soft 3D UI cards, footage + tracked labels, abstract motion |
| Editing moves (same folder, `02_EDITING_STYLES.md`) | 61 moves + 5 presets | e.g. metronome cuts, real→CGI match cut, whip-blur, FPV dive, same-angle stage swap, 2D plan→3D extrude, aerial push onto plot, pull-out reveal, before/after split, kinetic slams, word-pop captions, 3D-tracked text, count-up counter, fake comment box, HUD leader lines, hand-drawn circle, budget bar, drone plot outline, per-floor labels |
| civil-reel (`bnb\civil-reel`) | 10 formats + red style | three-way test, isometric step build, realistic 3D assembly, 3D explainer with word captions, AI time-lapse, "comment X", drone before/after, collage documentary, talking head + text, catalogue 3D pop-out |
| Lemo-Opuscar (`F:\lemo-opuscar\styles`) | 99 | blueprint, teardown, instruction-manual, assembly-line-diagram, precise-mechanism, white-model, iso-infographic, isometric-picture-book, brick-toy, lidar-survey, security-xray, thermal-camera, microscope, whiteboard, chalkboard, sketchnote, marker-paper, ipad-sketch, stick-explainer, flat-space-explainer, pictogram-motion, telestrator, hardcore-info, living-screencast, spreadsheet, dark-keynote, dataviz, data-physical, map-explainer, satellite-briefing, transit-map, countdown, swiss-motion, bauhaus-shapes, briefing-board, visual-investigation, halftone-dossier, archive-lighttable, news-package, caption-news, newsreel, dark-documentary, kino-montage, spy-titles, text-flash-cuts, tilt-shift, memphis-diorama, lowpoly-island, glass-product, hologram-hud, desktop-flythrough, hd-2d, pip-simulation, paper-popup, papercut-red, vintage-collage, crayon-book, crayon-world, colored-pencil, urban-sketch, pen-plotter, one-line, watercolor, ink-wash, impasto, woodcut, engraving, risograph, silkscreen-poster, ukiyoe, stained-glass, gilded-illumination, firefly-pointillism, art-deco, pop-art, cel-anime-80s, manga-panels, comic-history, rubber-hose, midcentury-toon, scifi-toon, pixel-rpg, microgame, game-show, ascii-crt, one-bit-dither, oscilloscope-math, circuit-board, neon-tubes, scratch-film, silent-film, double-exposure, shadow-puppet, silhouette-rhythm, paper-lantern, flow-field, backrooms, city-symphony, printed-long-take |
| style-recipes skill (PC) | 55 | Woodblock, Risograph, Swiss, Bauhaus, Memphis, Pop Art, Editorial, Minimalism, Maximalism, Neobrutalism, Ransom Note, Victorian, Handwritten, Kinetic Type, Minimal Essay Mono, Sumi Ink, Watercolour Sticker, Paper Collage, Paper-Cut, Madhubani, Rajasthani Miniature, Line Art, Glow Sketch, Chalkboard, Graffiti, Bohemian, 1930s Cartoon, Noir Comic, Comic Art, Flat Vector, Clay 3D, Clay Diorama, Knitted Puppet, Brick Toy, Pixel Art, PS2, CRT Vector, Y2K Chrome, Synthwave, Vaporwave, Glitch, Retro, Glassmorphism, Futuristic, Cyberpunk, Aurora, Particles, Surreal, Isometric, Low Poly, CGI Motion, 3D Explainer, 3D Data Chart, 3D Medical Explainer, Glowing Atom |
| huashu-art-motion (PC) | 53 art-history recipes | cave, Egypt, Greek, Roman, Gothic, Renaissance, Impressionism, post-Impressionism, Nouveau, Cubism, Bauhaus, Pop, 8-bit, raytrace, 2026, ink, Klimt, Munch, Dunhuang, Kusama, Constructivism, Dalí, Hopper, Ghibli, vaporwave, Kirby, Monet, Seurat, Matisse, Haring, Rembrandt, rubber-hose, shadow puppet, Shinkai, Picasso blue, Rick & Morty, Giotto, Piero, Raphael, Michelangelo, Guardi, Lorenzetti, Cortona, Renoir, Pissarro, Sisley, Gauguin, Chagall, Ma Yuan, Persian miniature, South Park, Pixar |
| HyperFrames (PC plugin) | 13 looks + 210 scene blocks | looks: biennale-yellow, blue-professional, bold-poster, cobalt-grid, code-editorial, daisy-days, editorial-forest, fire-orange, graph-paper, hand-drawn, ink-black, solar-yellow, warm-stone. Blocks: transitions (14 families), lower thirds (12), carousels (30), maps (US, world, flight), charts, flowcharts, liquid glass, VFX, social cards… |
| ghost-editor (PC) | 7 styles + 18 recipes | cinematic, clean, editorial, kinetic, launch, meme, pop · caption-news, clean-os, data-story, explainer-vector, halftone-dossier, hologram-hud, kinetic-doc, news-package, pov-montage, product-page, result-podcast, seoul-list, stan-style, step-deck, swiss-grid, tactile-paper, telestrator, whiteboard |
| OpenMontage (`F:\skills`) | 5 | anime-ghibli, clean-professional, flat-motion-graphics, minimalist-diagram, premium-minimalist |
| claude-animation-skills (`F:\skills`) + single skills | ~20 | breakdown, graph, low-poly, map-route, minecraft, minimalistic-graphics, stick-figure, whiteboard-animation, isometric-animation, kinetic-typography, vox-explainer, explainer-default / engaging / high-energy, wrapped-video, title-sequence-3d, apple-launch-film, gbro-collage-broll, anidoodle (3 house styles: almond-blossom, pastel-blotch, quiet-scrapbook) |
| Devi episode (`G:\devi episode`) | 7 | gilded illumination, shadow puppetry, stained glass, woodcut, paper-cut lightbox, silhouette rhythm, Kangra × Pattachitra |
| VAASTU (`E:\refer\VAASTU`) | 0 libraries | Devi Bhagavatam film project, AasaN projects, a cinematic-film demo clip. No new style list |
| daniel (`G:\daniel`) | 0 libraries | Daniel Classes brand docs, 60-video campaign guide, anime-style brand images. No new style list |

**Don't use for BNB (they copy a real creator or channel):** zach-d-films, zach-3d-films, kurzgesagt, dan-koe, and the Rick & Morty, South Park, Pixar, Ghibli and Kirby recipes. Lemo-Opuscar is partly CC-BY-NC: check the licence before paid work.

## 5. Shortlist for the 60 YouTube videos (16:9)
1. **Vox-style editorial explainer** as the channel's main look (legal, money, calculators, mistakes, repairs)
2. **Editorial blueprint** for house plans, elevation, Vaastu, facing (YT01 hook already built)
3. **Cinematic evidence board** for hooks and story videos (scams, NRI checks, buying checklist)
4. **Manual + teardown** 3D cut-aways for leaks, cracks, waterproofing, foundations, steel
5. **Document board** for khata, EC, DC conversion, registration
6. From Lemo-Opuscar, worth sampling: `map-explainer` (Hubballi-Dharwad context), `visual-investigation` / `briefing-board` (scams), `iso-infographic` / `white-model` (plans in 3D), `dataviz` (calculators, EMI)
