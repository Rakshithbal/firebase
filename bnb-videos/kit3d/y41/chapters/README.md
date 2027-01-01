# Y41 chapter modules (Vaastu for plot selection — TRADITION topic, presented respectfully, always with the practical reason)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y19/Y31 READMEs (Y09–Y13 framework, M01 navy palette via `kit/navy.js`).
- `env.K` = `buildPlots(W)` from `kit/plots41.js` (read its header). `K.reset()` runs every frame. Site 60×40 (`PW = 60` in full.js). Road side (plan y = 0) = NORTH, so east = the x = 0 side, south-west = back-right.
  Plots `K.plots[0..4]` (square, rectangle = chosen `K.P1`, cut corner, extended corner, widening): `set(p)`, `glow(a, color)`, `tilt(rx, rz, lift, dz)`, `fade(a)`, `onTop(x, y, dz)` (plan point on a tilted top).
  `widen.set`, `rooms.set(a1, a4, glow)` + `rooms.slivers(a)`, `buildable.set(a)` + `buildable.strip(a, tree, car)`, `water4.set(h, a)`, `roads.front/side/stem.set(p, top, slide)`, `gate.set`,
  `flow(pool, a, t, pts, opts)` with `beads` (plot-1 local) / `beadsR` (root), `slopeArrow.set(a, from, to)`, `drain.set(a, glow)`, `neighbour.set/flood(h, a)`, `fill.set(drop, spread)`, `headlights.set(a, carY, sweep, glare)`,
  `arrows.put`, `puffs.set`, `docs.set(p, states, x, y, rotY, S, n)` (state 0 blank, 1 teal tick, 2 grey "ask your advocate", 3 orange tick, 4 doubtful "?"), `services.set(p, glow[3], x, y, S)`, `soilCore.set(p, glow, x, y, S)`,
  `htline.set(p, red)`, `tower.set(p, glowTop, x, y, rotY, S)`, `advance.set(p, consultant, advocate, x, y, rotY, S)`, `sign/sign2.set(p, 'engineer'|'consultant'|'dc'|'architect'|'exact', x, y, rotY, S)`, `layout.set(p, solid, …)`, `board.set(p, rowsTicked, …)`, `compass.set/north`.
  Camera presets `K.cams.wide / row / plot1 / compass / front` (chapters override s/fx/fy; close-ups need s ≈ 40–65).
- `_y41.js`: left-third dark-glass `card`, `checklist`, `chip` anchored to a plan point, `wordOf` (word times with a console warning when missing).
- RULES: Vaastu is "tradition / traditional guidance / generally / usually" — never a promise of luck, health or wealth, never fear-based; every shape/slope/road statement is paired with the practical reason
  (usable area, drainage, safety, light and air). No deities, faces, logos, brands, real maps, prices, sizes, levels, distances or legal rules. Orange = idea, teal = fix, red = a mistake
  (road higher than the plot, water from neighbours, flooding, headlights at the gate, high-tension line, doubtful title, standing water).
