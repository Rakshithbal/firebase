# Y32 chapter modules (How to fix seepage and dampness on walls; review: Engineer)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y21/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildDamp(W)` from `kit/damp32.js`: `front.set(p)` (front walls, 1 = closed house), `outside.set(heap, heapRed, pave, paveRed, puddle, heapBack)`, `dpc.set(a, col)` (glow on the damp-proof layer),
  `wall.set({ rise, tone: stain|red|blue, crumble, leak, leakTone, win, winTone, mould, swath, swathX0, swathX1, bubble, dry })` (one canvas decal on the back wall + the left wall band), `blisters.set(p, x1)`,
  `salt.set(p, rise, skirtOnly)`, `pipe.set(drip, t, path, tone, newJoint)`, `arrows.{ground,pipe,air,rain[3],drain,drain2}.set(a, b, p, col)` (+ `*AB` endpoints), `roller.set(a, x, z, red)`, `taps.at`,
  `tank.set(a, level, mark)`, `cond.set(steam, t, beads, mould)`, `cupboard.set(pull)`, `squares[0|1].set(p, 'front'|'back', k)`, `moist.set(a, dried, sweep)`, `injection.set(p)`, `seal.set(p)`, `fan.set(spin, glow, t)`,
  `checklist.set(p)` + `redraw(key, n)`, `cams` (each has `s0`: chapters scale their `s` overrides by `s / s0`), `at`.
- `env.setCity(v)` also flattens the garden (used for the low plinth views so street trees/lamps don't block the shot).
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–3 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: no brands, coverage rates, cure or drying days, slope figures, costs or statistics on screen. The three types, all signs, the tank/meter check, the plastic-sheet test and every fix type are
  [VERIFY: engineer]; the screen says "[confirm with your engineer]". One orange idea per moment, red only for mistakes, teal for fixes.
