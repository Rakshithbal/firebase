# Y22 chapter modules (Brick calculator — how it works; review: optional light engineer check + BNB tool owner)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y20/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
Review helper: `full.html?cam=<name>` frames one of the kit cameras whenever no chapter key is active.
- `env.C` = `buildBrick(W)` from `kit/brick22.js`: `wall` (set(build, cut, { tint, tk, openTint, openTk, conc })), `bricks` / `openBricks` (instanced brick units), `openBlocks[2]` (window, door glow blocks: set(a, lift, color)),
  `area` (face glow: set(a, holes, color)), `tapes.{length,height}`, `twins` (thin partition, thick outer wall), `hero` (set(a, lift, spin, { tapes[3], shell, color })), `shells` (per-brick mortar shells),
  `truck` (set(a, x, gate, load)), `tumble`, `pile` (broken bricks), `cut` (cut brick + offcut), `orderStack` (set(a, extra1, extra2, extra2Away)), `pallets` (set(n, split, tint, tk), at(i, split)),
  `bigPile` (set(a, spread, color, tk)), boards `calc` (redraw(key, activeField, doneCount, total)) and `orderBoard` (redraw(key, slotsFilled)), `cams`, `at` (anchor dims).
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: the method in words only. No brick sizes, joint thicknesses, wastage percentages, bricks-per-area figures, prices, truck sizes or worked examples; every field reads "you enter".
  One orange idea per moment, red only for mistakes (too few/too many, uncut openings, ft vs m, counted twice, one huge pile), teal for fixes (recalculate, joint shell, once, batches).
