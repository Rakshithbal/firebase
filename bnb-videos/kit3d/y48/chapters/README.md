# Y48 chapter modules (Material buying mistakes to avoid — buyer side; review: Engineer, CA for bill wording)

Same contract and style as `../../y01/chapters/README.md`, `../../y13/chapters/README.md` and `../../y23/chapters/README.md` (Y23 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.S` = `buildMaterials(W)` from `kit/materials48.js`. The kit root is dropped by `S.Z0 = −1.22` onto the tile top (z = 0 is the plot surface); `full.js` projects chips with `WL(x, y, z + S.Z0)` and aims the camera at `fz + S.Z0`.
  Props: `plinth`, `wall` (set(built, gap)), `steel` (set({a, x, y, z, roll, tone, rust, sink})), `steelTag` / `cementTag` (set(a, x, y, z, state 0|'bad'|'ok', text, rot)),
  `cement` (bag stack: set({a, x, y, z, count, drop, tone, lumps, torn, front})), `pallet`, `puddle`, `mud`, `spread`, `zones` (ground decals: set(a, x, y)), `blocks`, `tarpCement`, `tarpSteel`, `base`,
  `sand` / `agg` / `sandSmall` (set(a, x, y, z, squash, tone)), `bricks` (set(a, x, y, count, mess)), `tiles` / `overBoxes` (set(a, x, y, z, count, offShade, rot, mess)), `shelf`, `broken`,
  `marginBricks/Tiles/Cement/Steel` (set(a, x, y, topZ)), boards `marginTag`, `quote`, `tally`, `order`, `slip`, `bill`, `faulty`, `checklist` (set(p, x, y, rot, fold, glow, glowCol) + redraw(key, …)),
  `drawing` (set(a, x, y, rot, unroll, highlight)), `shop` (set(a, x, y, red)), `phone` (set(a, x, y, 'call'|'photo', pulse, snap)), `tray`, `tools`, `truck` (set(a, x, y, drive, 'bags'|'boxes', n, off, leave)),
  `pen`, `tape`, `cash` (set(a, x0, y0, x1, y1, k, z0)), `folder` (set(a, x, y, n, rot)), `table`, `shed`, `LAY` (default site layout), `cams`.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- Chapters: ch0 opening · ch1 wrong grade · ch2 no wastage margin · ch3 careless storage · ch4 unchecked delivery · ch5 no proper bill · ch6 close (checklist). A "MISTAKES n / 5" counter sits under the BNB mark in ch1–ch5.
- RULES: no brands, logos, prices, grades, quantities, weights, sizes, percentages, storage durations or shelf lives anywhere. Grade tags are blank ("as per drawing" / "as per order");
  the drawing says "[as per drawing]"; the margin tag says "[ask your engineer]"; the bill/slip/quote/order are "SAMPLE" with blank values; the cash bundle has no currency marks.
  One orange idea per moment, red only for mistakes, teal for fixes. Flicker: decals ≥ 0.05 ft proud with polygonOffset, stacked boxes keep gaps.
