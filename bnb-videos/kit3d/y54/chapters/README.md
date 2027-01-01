# Y54 chapter modules (Home loan EMI calculator explained · Buildpedia; review: optional bank / CA wording check)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md`, `../../y13/chapters/README.md` and `../../y50/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildGuidance(W)` from `kit/guidance24.js` (imported read-only): `plot`, `house` (cream house, back right), `cards[6]` (floating 3D slabs, `paint(key, fn)` + `set(p, [x,y,z], {w,h,rotY,tilt,color})`). Its other props stay hidden.
- `env.E` = `buildEmi(W)` from `kit/emi54.js`: `calc` (calculator slab, `set(p, lit[3], ang[3], screenGlow)`, `dialAt(i)`), `rail` (timeline rail + monthly EMI blocks, interest orange / principal teal; `set({k, n, len, h, f0, f1, glow, hl, endA})`, `blockAt(i)`, `end()`, `mid()`),
  `one` (single block fed out of the calculator, `set(p, pos, split)`), `balance` (column, `set(p, frac, glow)`), `flyer` (prepayment block), `gauges[2]` (needle, no scale; [1] has a padlock: `set(p, v, glow, lock)`), `coinStack` (`set(p, n, color, glow)`),
  `lever` (`set(p, pull, glow)`, `knob()`), `budget` (monthly tray: fixed · school fees · running the house · EMI · emergency; `set(p, ks[5], {emiLen, spill, red, glow, freeA})`, `at(i)`, `freeAt()`), `cams`.
- `_paint.js`: canvas painters for the floating cards (repayment schedule with bars only, offer A "rate" / offer B "total repaid + fees", question cards, a "watch next: construction loans" card). All blank, no figures.
- Frame defaults (full.js sceneAt): plot outline + house. Each chapter raises its own props in `update(t)`.
- Camera keys are spline points (the camera glides between consecutive keys); add a second key with the same framing to hold a shot.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: education only, not financial advice. NO interest rates, loan amounts, sample EMIs, worked examples, percentages, tax benefits, bank names, logos or prepayment-charge rules stated as fact.
  The formula is described in words only. Bank-specific statements are [VERIFY: bank / CA]; the close says "confirm with your bank or a CA".
  One orange idea per moment, red only for mistakes (tenure trap, headline-rate-only offer, EMI overfilling the budget), teal for fixes (principal, shorter tenure, total repaid + fees, room left).
