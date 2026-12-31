# Y36 chapter modules (DC conversion in Karnataka explained · Paper Trail; review: advocate (legal), revenue department / local authority for process)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md`, `../../y13/chapters/README.md` and `../../y24/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.G` = `buildConversion(W)` from `kit/conversion36.js`: `field` (the main plot: set(p, morph) — 0 green farm patch with furrows + tufts, 1 sand plot), `pegs` (orange boundary pegs + string line),
  `houseOutline`, `stone` (survey marker, blank plate), `cover` (teal area cover: set(p, frac)), `order` (CONVERSION ORDER · SAMPLE board; redraw(key, hl[3], tick, colour)), `magnifier`,
  `layout` (layout-plan board on an easel; redraw(key, litIndex, litAlpha)), `chain` (four links + plaques; set(p, spin), glow(i, a, colour), end), `docs[3]` / `sq[3]` / `wide[2]` (floating 3D cards:
  set(p, [x,y,z], {w,h,rotY,tilt,color,alpha}), paint(key, fn)) with painters `paintRecord`, `paintAgreement`, `paintOrderCard`, `paintQuestion`, `paintRules`, `paintKhata`, `paintBubble`, `paintPartial`, `paintToken`, `paintChecklist`,
  `dlinks[3]` (teal dotted links: set(a, b, p, alpha, lift)), `padlock` (set(p, pos, open, free)), `stack` (paper stack), `nb` (NEXT DOOR on the sunk neighbour tile, z = `G.NZ`: set(p, cut, red, dim)), `cams`.
- `env.nbHide(true)` hides the toy houses on the left neighbour tile while the unconverted patch stands there (ch4–ch6).
- Frame defaults (full.js sceneAt): nothing raised. Each chapter raises the plot state it needs in `update(t)` (ch0 farm, ch1 morph, ch2+ converted).
- Camera keys are spline points (the camera glides between consecutive keys); add a second key with the same framing to hold a shot.
- `_ui.js`: shared 2D helpers (`note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: general information, not legal advice. NO fees, timelines, section numbers, zone names, survey numbers, real portal/office names (beyond "the revenue department /
  the Deputy Commissioner's office / the local authority"), logos or real maps. Every document says "SAMPLE · NOT A REAL DOCUMENT"; fields are blank lines. Legal statements are [VERIFY: advocate];
  the close says "confirm with an advocate or the revenue department". One orange idea per moment, red only for the trap/mistakes, teal for checks and fixes.
