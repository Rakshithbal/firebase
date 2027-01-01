# Y61 chapter modules (Vitrified vs ceramic tiles — what you're paying for · Honest Compare, compare by type, no brands; review: engineer / tile supplier)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y35/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildTiles(W)` from `kit/tiles61.js`: `samples[2]` (ceramic, vitrified: `set({show, split, hideHalves, glow, pores, soak, mode: dense|printed|through, printGlow, chip, chipSame, wet, drops[3], price, t})`, `cut(z)`, `top`, `chipAt`),
  `flips[2].set({show, flip, drop, sink})`, `zones.set({parking, living, kitchen, bathroom, bedroom, balcony}, colour)` + `zones.at(k)`, `props.{fp, chair, scratch, oil, water, wallPanel, coin}`,
  `wallTile.set({show, move, crack, fixed, zone})`, `ramps[2].set({show, tilt, wet, block, slide, flash, scratch, cloth, t})`, `boxes[4].set({show, rot, dx, tick, hi, hi2})`, `pair.set({show, close, gap, teal, edge, spare})`, `checklist` (set + redraw), `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point, `tick`, `cross`).
- RULES: compare by TYPE, never brands; no logos. No prices, water-absorption figures, slip ratings/classes, thicknesses, sizes, grades or standard numbers on screen — all [VERIFY: supplier / engineer].
  Price cards and carton panels are blank. One orange idea per moment, red only for the mistake, teal for the fix.
