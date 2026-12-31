# Y33 chapter modules (Waterproofing mistakes that cause leaks; review: Engineer)

Same contract and style as `../../y21/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildWaterproof(W)` from `kit/waterproof33.js`: a two-level cut-away house — the room below (front wall cut away), an open terrace (left) and a bathroom floor
  (right) on its roof slab. Floors: `TF` / `BF` tilt groups (`tilt(ax, az)`), `surface.set(crack, hole, repair)`, `coatT` / `coatB` (set(p, tone, k, curl)), `blister`, `roller`, `dust.set(a, t, away, zone)`,
  `edges.set(corner, joint, crack)`, `fillet.set(p, strip)`, `upturn`, `openings.set(pipe, trap, fix)`, `puddles`, `ponding.set(fill, post, drop)`, `patch`, `jugBath`, `below.set(stainA, stainB, dripA, dripB, t)`,
  `tiles.set(terrace, bath)`, `tileStack`, products `tins`, `bucket`, `pour`, `spark`, `jugMix`, `extra`, `sun`, `terraceTin`, `footprints`, `samples.set(p, thick, crack, thinN)`, boards `waitB` / `photoB` / `billB` /
  `warrantyB` / `checklist` (set(p) + redraw), `arrows.{under, tWrong, bWrong, tFix, tFix2, bFix, bFix2, outlet}`, `markers.each([...])`, `outlet`, `cams` (with a `z` zoom factor the chapters' `cam()` applies), `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: no brands, coverage rates, coat thicknesses, cure / waiting times, slope figures, upturn heights or ponding-test durations on screen. Surface prep, edges, slope, testing and
  products are all [VERIFY: engineer]; the screen says "[ask your engineer]" / "[ask your applicator]". One orange idea per moment, red only for mistakes, teal for fixes.
