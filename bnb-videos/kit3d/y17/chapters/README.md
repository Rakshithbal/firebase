# Y17 chapter modules (3BHK house plan ideas — engineer review)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13 README (Y09–Y13 framework). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.K` = `buildBHK(W, PLANS)` from `kit/bhk17.js`; plans in `../plans/y17_A|B|C.json` (A long single floor · narrower plot, B wide single floor · wider plot, C two floors · narrower plot).
  Row coords: A x 0..20, B 25..57, C 62..82, depth 0..40 (road at y 0). `env.scrK(i, x, y, z)` projects a plan point of layout i; `K.rc(i, x, y, z)` gives row coords.
- Handles: `houses[i]` (house.js parts: buildIn, ground.windows[k], glowWindows…), `house.lift(p)` (C's upper floor rises and slides out beside C) + `house.up(x,y,z)`,
  `checklist.set(p, n, hi)` (3D board, 7 items), `family.set(i, a, pos, hi)` (3D tags), `paths.{A,B,B2,C,lobby,through,shared}`, `shaft`, `vent.set(a, glow)`, `pipes.long/short`,
  `badDoor.set(p, a)`, `wardrobes.set(wall, p)`, `lofts`, `stairStore`, `utility`, `blockSet(name, p)`, `zones.*` (orange idea / red mistake / teal fix / grey weakness), `cams`.
- `_y17.js`: `glass()` left-third dark-glass card (kicker + 1–2 lines), `chip()` 3D-anchored tag, `pill()` centred pill above captions, `win()` fade window.
- RULES: no plot sizes, room sizes, costs, percentages or rules on screen. "2 or 3?" bathrooms is a question, not a recommendation. Structure / plumbing / drainage → "confirm with your engineer".
  [VERIFY: layouts vs plot widths and setbacks; upper-floor structure from day one; bathroom grouping, stacking, drainage; ventilation — engineer / bye-laws].
