# Y44 chapter modules (Encumbrance certificate online in Karnataka · Paper Trail; review: Advocate, sub-registrar office for process)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` and `../../y24/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildEC(W)` from `kit/ec44.js`: `plot` (set(p, teal)), `house`, `rail` (set(p, teal), at(u, dz)), `blocks[6]` + `blockU` (sale, mortgage, release, gift, sale, mortgage; set(p, u, {state, pulse, drift, tip, alpha}), below()),
  `oldBlock` ("OLD NO."), `period` (orange sleeve; set(p, u0, u1), at(i)), `gap` (red "not shown"; set(p, pulse, soft), mid), `ghosts[4]` (set(p, [x,y,z], {rot})), `owner` (token; set(p, u, label, accent)),
  `ec` (SAMPLE EC board; redraw(key, rows, hl, hlCol, propTick, perTick, types), row(i), prop(), per()), `portal` (generic portal board; redraw(key, n, hl, paid, per), field(i), button()),
  `office` (sub-registrar counter block, no people; ledgers()), `link`, `magnifier`, `stone` (survey marker; set(p, split)), `padlock` (set(p, pos, open, free, scale)), `cards[6]` + painters `paint.{nil, miniEC, deed, land, pay, good}`, `stamp`, `cams`.
- `_ui.js`: shared 2D helpers (`note`, `chip`, `pill`, `tick`, `cross`) + `railAll(env, p, {st, drop, teal, pulse, t})` (rail + six blocks in one call).
- Frame defaults (full.js sceneAt): plot outline + house. Each chapter raises its own props in `update(t)`.
- RULES: general information, not legal advice. NO fees, processing times, years of digitised records, form or section numbers, real portal or app names, logos, real maps or survey numbers.
  Every document says "SAMPLE · NOT A REAL DOCUMENT" (the portal board says "SAMPLE SCREEN · NOT A REAL SITE"). Legal statements are [VERIFY: advocate]; the close says "confirm with an advocate or the sub-registrar office".
  One orange idea per moment, red only for problems (open loan?, not shown gap, old number), teal for fixes (fields, matching release, chain connects, loan closed, advocate check).
