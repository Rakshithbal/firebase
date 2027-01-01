# Y57 chapter modules (Property buying checklist for Hubballi-Dharwad · Paper Trail; review: Advocate (legal), local authority for approvals, bank for loan readiness)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` and `../../y55/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildChecklist(W)` from `kit/checklist57.js` (imports painters read-only from `kit/ec44.js`): `outline`, `road` (road strip + street drain), `puddle` (set(spread, teal)), `plot` (set(p, teal), top()),
  `path` (orange site-check dots + walker; set(u, hideWalker), stopU(i)), `neighbourWall` (set(p, over)), `tape` (3D tape measure on the left boundary; set(p, ext), end(e)),
  `board` (the 3D checklist board: rows Documents · Site · Approvals · Loan · Red flags; set(p, {show, tick, flag, hl, shake}, t), row(i, u), top()), `cards[8]` (portrait) + `wide[5]` (landscape)
  3D cards (paint(key, fn), set(p, [x,y,z], {w, rotY, tilt, roll, color, alpha, scale}), top(), at(u, v)) with painters `paint.{doc, photo, agreement, bubble, flag, token, small}`,
  `docFolder` / `loanFolder` (set(p, pos, open, rotY, fill)), `magnifier`, `layout` (easel board; set(p, hl, road), hlAt(), lens()), `stamp` (set(p, press)), `builtHouse` (set(p, ghost, extra, pulse)),
  `bank` (generic counter, no logo/people; set(p, lamp0, lamp1), lamp(i)), `desk` (advocate desk, no people), `cams`.
- Board state: full.js ticks row i at `env.tickAt[i]` (set by chapter i+1 at construction); a chapter may set `env.boardSt = {p, show, hl, flag, shake}` in update(t) for its window.
- `_ui.js`: shared 2D helpers (`note`, `chip`, `pill`, `tick`, `cross`).
- Frame defaults (full.js sceneAt): tile outline, road + drain, the plot with its pegs, the neighbour wall, the advocate desk, the board (rows ticked so far); after ch1 the DOCUMENTS folder rests on the desk.
- RULES: general information, not legal advice. NO fees, timelines, numbers, section numbers, loan amounts, rates, eligibility limits, real portal / office / layout / bank / person names, logos, faces or real maps.
  Every document is blank and says "SAMPLE · NOT A REAL DOCUMENT". Legal statements are [VERIFY: advocate]; approvals [VERIFY: local authority]; loans [VERIFY: bank]; the close says "confirm everything with an advocate".
  One orange idea per moment, red only for problems (standing water, wall over the line, extra room not on the plan, bank won't lend, empty box / red flags), teal for the fixes and ticks.
