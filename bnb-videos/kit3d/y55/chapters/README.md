# Y55 chapter modules (Common property scams in Hubballi-Dharwad · Paper Trail; review: Advocate, sub-registrar office / revenue department for record checks)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` and `../../y44/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildScams(W)` from `kit/scams55.js` (imports painters read-only from `kit/ec44.js`): `outline`, `plot` (set(p, teal), top()), `path` (walking dots around the pegs; set(p)),
  `cases[4]` (red warning cases: fake papers · double sale · unconverted · pressure; set(rise, open, {dim, soft, pulse}), top()), `cards[8]` (portrait) + `wide[6]` (landscape) 3D cards
  (paint(key, fn), set(p, [x,y,z], {w, rotY, tilt, roll, color, alpha}), top(), at(u, v)) with painters `paint.{deed, agreement, ec, declaration, conversion, grey, token, bubble, slow, papers}`,
  `pawns[2]` (faceless ghost pawns; set(p, pos, {state: ghost|red|teal|grey, scale, alpha})), `offices[2]` (SUB-REGISTRAR OFFICE, REVENUE DEPARTMENT; no people), `links[2]`, `magnifier`,
  `miniRail` (set(p, ghost, t), ghostAt()), `neighbour` (set(p, bubble, t)), `farm` (set(p, red, teal, pulse)), `layout` (easel board; set(p, hl), hlAt()), `clock` (set(p, angle, teal, pulse)),
  `token` (card on a spring + padlock; set(p, stretch, locked, lockA), lock()), `desk`, `papers`, `receipts`, `bankPipe` (set(p, flow, seal, t)), `cams`.
- `_ui.js`: shared 2D helpers (`note`, `chip`, `pill`, `tick`, `cross`).
- Frame defaults (full.js sceneAt): tile outline, the plot with its pegs, the four closed red cases. Each chapter opens its own case and raises its props in `update(t)`; ch5/ch6 dim the cases to flat grey plinths.
- RULES: general information, not legal advice. NO fees, timelines, numbers, section numbers, statistics, real portal / office / layout / developer / person names, logos, faces or real maps.
  Every document is blank and says "SAMPLE · NOT A REAL DOCUMENT". Legal statements are [VERIFY: advocate]; scams are "patterns buyers report"; the close says "confirm everything with an advocate".
  One orange idea per moment, red only for the scam patterns (edited field, not the owner, second buyer, may not show, unconverted, pressure lines), teal for fixes (originals + ID, records, EC, declaration, conversion order, layout, padlock, bank, receipts).
