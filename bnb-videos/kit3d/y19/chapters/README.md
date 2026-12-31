# Y19 chapter modules (Vaastu for the main entrance / door — TRADITION topic, presented respectfully and neutrally)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13 README (Y09–Y13 framework, M01 navy palette via `kit/navy.js`).
- `env.E` = `buildEntrance(W)` from `kit/entrance19.js` (read its header). `E.reset()` runs every frame. Pieces: `gate.set(x, open)`, `door.set(x, width, on)` + `open/glow/marker/lamp/lock/grille`,
  `side` (porch door on the right wall, local X = plan y − 6.6), `steps.glow`, `swing.set`, `porch.set`, `roof.set`, `segments.set/glow(i)` (8 equal parts, never labelled),
  `path.set/set2(p, pts, color)` + `path.route(gateX, doorX, insideY)`, `glowPool`, `obstacles.set(pole, tree, x)`, `shoes`, `rain.set(a, t)`, `corridor.set/bright`, `cut.set`, `sign.set(p, 'consultant'|'engineer'|'plan', x, y, rotY)`,
  `compass.set(p)` / `compass.north(n, spin)` (road side: E 0, S π/2, W π, N −π/2). Camera presets `E.cams.wide / front / door / doorIn / top / compass / porch / road`.
- `_y19.js`: left-third dark-glass `card`, `checklist`, and `chip` anchored to a plan point.
- The tile is deeper on the road side (front margin 15 ft) and its top sits at z = −0.35; the road lies on the tile.
- RULES: Vaastu is "tradition / traditional guidance / many families prefer / in this view" — never a promise of luck, health or wealth, never fear-based, never engineering fact.
  No charts: the side segments carry no labels or counts and the lit ones are tagged "illustration only". No deities, temples, faces, logos, prices or numbers. "Ask a Vaastu consultant"
  for placements; "architect" for plan changes; "engineer" for any new wall opening. Orange = idea, teal = fix, red = a forced door / a new opening without an engineer.
