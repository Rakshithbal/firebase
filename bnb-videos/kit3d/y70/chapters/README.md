# Y70 chapter modules (Construction loans — how stage payments work · Buildpedia; review: optional bank / CA wording check)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md`, `../../y13/chapters/README.md` and `../../y54/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildGuidance(W)` from `kit/guidance24.js` (imported read-only): `plot` outline + `cards[6]` (floating 3D slabs, `paint(key, fn)` + `set(p, [x,y,z], {w,h,rotY,tilt,color})`). Its house and other props stay hidden.
- `env.S` = `buildStageLoan(W)` from `kit/stageloan70.js`: `house` (`set(g 0..6, red)`: footings · plinth · columns · slab · brick walls · finish), `vault` (`set(p, open, glow)`, `door()`, `inside`), `rail` (four example stage tiles + lamps + own-contribution pad; `set({k, st[4] 0 grey/1 orange/2 teal/3 red, lamp[4], padA, padRed, padTeal})`, `tileAt(i)`, `pad()`),
  `stacks[4]` + `stackGo(i, u, o, dest)` (u 0 = inside the vault → 1 on its tile), `own` + `big` stacks (`set(p, pos, {s, count, tint, glow})`), `clipboard` (`set(p, at, tick, red)`), `letter` (sanction letter: `set(p, pos, {stamp, hl, s, rotY, tilt})`), `readyHome`,
  `tray` (letter · plan · estimate · bills: `set(p, ks[4], red[4], teal[4])`, `slot(i)`), `meter` (interest tube: `set(p, lvl 0..4, ghost, glow)`), `lanes` (pre-EMI vs full-EMI lanes: `set(a[2], k[2], {split, glow})`), `monthly` (rent + interest bar: `set(p, ks[3], {red, teal, lens})`),
  `pins` (contractor schedule: `set(a, off, {act, red, redA, teal})`), `gap` (gap bar + teal buffer: `set(a, x0, x1, {glow, fill, fly, from})`), `cams`.
- `_paint.js`: canvas painters for the floating cards (question cards, "see also: EMI video" card, a blank monthly-budget card). All blank, no figures.
- Frame defaults (full.js sceneAt): plot outline + the finished house. Each chapter sets the house stage and raises its own props in `update(t)`.
- Camera keys are spline points (the camera glides between consecutive keys); add a second key with the same framing to hold a shot.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: education only, not financial advice. NO interest rates, loan amounts, margin / contribution percentages, number of stages as fact, release timelines, tax benefits, bank names or logos.
  Stages are examples only (tiles say "EXAMPLE"). Bank-specific statements are [VERIFY: bank / CA]; the close says "confirm the details with your bank or a CA".
  One orange idea per moment, red only for mistakes (stalled house, empty share pad, missing paper, rent + interest overflow, cash gap), teal for fixes (inspection tick, refilled share, bill in the tray, budget, buffer).
