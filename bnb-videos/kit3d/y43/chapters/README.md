# Y43 chapter modules (Steel calculator — how it works; review: BNB tool owner + light engineer check)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y22/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
Review helper: `full.html?cam=<name>` frames one of the kit cameras whenever no chapter key is active.
- `env.C` = `buildSteelCalc(W)` from `kit/steelcalc43.js`: `loose` (bars of three thicknesses: set(a, roll)), `schedule` (SAMPLE bar schedule board: set(a, { lit, merged, split }, at), rowPt, b),
  `section` (bar end → glowing circle → diameter line → square → 1 m segment: set(a, open, line, sq, stretch)), `segTag` (blank kg/m tag), `twins` (thin vs thick bar + tags: set(a, a2, tagA, swell)),
  `longBar` (bar + tape: set(a, tape)), `lap` (overlap + bend with orange glow: set(a, glow)), `bundles` (three bundles by thickness: set(a[3], merge, tags, totalA, { glow, totalGlow, x, y })),
  `gate`, `truck` (set(a, drive)), `weigh` (scale + sample bar + tape: set(a, tape, move, read, cut)), `tags2` (scale / calculator blank tags: set(a, close, low)), `slip` + `pen`,
  `quotes` (three SAMPLE quote cards + bar columns + teal reference rod: set(a[3], conv[3], ref, flags[3])), `calc` (generic BNB Steel Calculator card: set(a, ticks)), `arc` (schedule → scale), `cams`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point, `pill`).
- RULES: the only formula on screen is the word headline "diameter × diameter ÷ 162 = kg per metre" [VERIFY: BNB tool owner / engineer]. No worked example, no weight per
  metre for any size, no bar sizes, no allowed-variation percentages, no prices, no truck or bundle sizes: every tag is blank, every value is "the one you enter" or "from your engineer".
  One orange idea per moment, red only for mistakes (merged diameters, big shortfall), teal for fixes (split rows, close reading, the yardstick, the engineer).
