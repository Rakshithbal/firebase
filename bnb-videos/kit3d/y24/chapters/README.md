# Y24 chapter modules (Guidance value in Karnataka explained · Paper Trail; review: Advocate, sub-registrar office for process)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` and `../../y13/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildGuidance(W)` from `kit/guidance24.js`: `plot`, `house`, `sign` (blank "GUIDANCE VALUE · SAMPLE" board; redraw(key, check) draws a teal tick), `zone` (3 generic area strips + blank area signs),
  `tags[3]` (price tags on stands: set(p, [x,y], h, rotY, swing), redraw(key, label, accent), glow(a), split(k, red, alpha), top), `scale` (set, tilt(-1..1), glow(i, a), panAt(i)),
  `cards[6]` (floating 3D slabs: set(p, [x,y,z], {w,h,rotY,tilt,color}), paint(key, fn)) with painters `paintReceipt` / `paintCalendar`, `site` (generic website board; redraw(key, hl, n)),
  `office` (sub-registrar counter block, no people), `link` (teal dotted line site → office), `deed` (SAMPLE sale deed; redraw(key, scribble, red)), `pen`, `bar` (budget bar + "duty + fee"), `folder`, `cams`.
- Frame defaults (full.js sceneAt): plot outline, house, signboard. Each chapter raises its own props in `update(t)`.
- Camera keys are spline points (the camera glides between consecutive keys); add a second key with the same framing to hold a shot.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: general information, not legal advice. NO guidance values, stamp-duty / fee rates, percentages, section numbers, real portal/app names, logos or real maps.
  Every document says "SAMPLE · NOT A REAL DOCUMENT"; price tags carry only a blank ₹ line. Legal statements are [VERIFY: advocate]; the close says "confirm with an advocate or the sub-registrar office".
  One orange idea per moment, red only for mistakes (lower deal = lower duty?, lower price on paper), teal for fixes (look-up fields, ask an advocate, receipts folder).
