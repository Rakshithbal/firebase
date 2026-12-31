# Y34 chapter modules (Cement calculator — how it works; review: BNB tool owner confirms the method; optional light engineer check of the wording)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y22/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
Review helper: `full.html?cam=<name>` frames one of the kit cameras whenever no chapter key is active.
- `env.C` = `buildCementCalc(W)` from `kit/cementcalc34.js`: the three jobs `plaster` (set(skin)), `course` (set(build, jointGlow, color)), `slab` (set(fill, set)); `bags3` (one bag dropping in front of each job),
  `tapes.{pLen,pHgt,pThk,bLen,bHgt,sLen,sWid,sDep}`, `volumes` (set(a, rise, dry): wet block per job + dry ghost), `mixBox` (set(a, pack, water, pour, ghost): loose grains → packed, shrinking box, dry ghost),
  `parts.{sand,stone,rich}` (cube rows; set(p, cementGlow)), `share` (set(a, split, glow, rich, stone)), `bagPile` (set(n, { ghost, full, pallet, cover, extra, tint, tk })), `heroBag` (big upright bag, label "weight: on the bag"),
  `torn` (set(a, split)), `mortarDrops`, `damp` (set(a, hard)), boards `calc` (redraw(key, job, active, done, total)) and `quote` (redraw(key, split, results, flag)), `cams`, `at` (anchor dims).
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–3 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: the method in words only. No dry-volume factor, mix ratios, plaster or joint thicknesses, bag weights, bags-per-area, wastage percentages, prices or worked examples;
  every value reads "you enter", "on the bag" or "ask your engineer". The parts row fades its sand/stone cubes into ghosts so no ratio can be read.
  One orange idea per moment, red only for mistakes (vague quote line, torn bags, damp ground, "not a guess / not one you remember"), teal for fixes (dry volume, engineer, storage, split quote lines).
