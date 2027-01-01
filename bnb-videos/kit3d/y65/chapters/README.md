# Y65 chapter modules (Paint types explained — emulsion, distemper and exterior paint · Honest Compare, compare by type, no brands; review: painter / engineer)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y61/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildPaint(W)` from `kit/paint65.js`: `stackA` / `stackB` (wall sections: `set({show, fan, n, hi{i}, blotch, rough, peel, glow, glowCol})`, `top(i)`, `face(i)`; B has no primer),
  `lamp.set(a, x, y)`, `quoteA` / `quoteB` / `calendar` / `quoteC` / `plasterCard` / `checklist` (3D boards: `set(p)` + `redraw(key, n)`), `tins[3]` (distemper · emulsion · exterior: `set({show, x, y, z, tip, pour, pourLen, ring, cross, t})`, `at()`, `home`),
  `dial.set({show, turn})`, `sb.set({show, kind: fin|test, bumps, smudge, hold})` + `patchAt(k)`, `cloth.set({a, x, y, z, smudge, t})`,
  `walls.set({store|child|bath: {kind: dist|emul|bath|raw, paint, tiles, dull, smudge, red, marks, clean, damp, over, dry, fresh, hi, teal, glow, see}})` + `walls.at(k)`, `roof.set({lift})`,
  `ext.set({streak, algae, flake, hiBad, good, clean, crack, fill, roll})` (+ `badAt`, `goodAt`, `crackAt`), `roller.set({a, u})`, `spots.set({beads{}, rings{}})` (parapet · sunshade · ledge), `weather.set({cloud, rain, sun, sunArc, cloudDx, t})`,
  `bubbles.set({a, red})`, `damp.set({arrows{pipe, terrace, ledge, ground}, sealed, seal{}})` (+ `patch`, `src`), `cams`, `at`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card on the left third, `chip` = tag anchored to a 3D point, `tick`, `cross`).
- RULES: compare by TYPE, never brands; tins carry only the type word on a blank label. No prices, coverage figures, coat counts as a rule, drying / curing times or durability claims on screen — all [VERIFY: painter / engineer].
  The calendar has no month names; the new-plaster card says only "ask before the final coat". One orange idea per moment, red only for the mistake, teal for the fix.
