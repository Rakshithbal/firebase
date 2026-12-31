# Y31 chapter modules (Vaastu for the kitchen — TRADITION topic, presented respectfully, always with the practical reason)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y19 READMEs (Y09–Y13 framework, M01 navy palette via `kit/navy.js`).
- `env.K` = `buildKitchen(W)` from `kit/kitchen31.js` (read its header). `K.reset()` runs every frame. Road side (plan y = 0) = NORTH, so the house's south-east corner is back-left.
  House: `house.walls(h)` (cut-away 2.2 → full 7.5), `house.setDoor(x)`, `house.open`, `roof.set`, `corners.mark('SE'|'NE'|'NW'|'SW'|'MID', a, color, fill)`, `toilet.set`, `dining.set(p, x, y)`,
  `screen.set`, `sight.set(p, pts, color)`, `drains.set/set2/chamber`, `upper.set(p, u)` + `upper.stack(red, teal)` (ghost upper floor), `sign.set(p, 'consultant'|'supplier'|'options'|'remedies', x, y, rotY, S)`,
  `board.set(p, rowsTicked, x, y, rotY, S)` (3D checklist), `compass.set(p)` / `compass.north(spin)`.
  Kitchen (`K.kitchen`, local lx from its east wall, ly from its north wall): `at(x, y)` / `corner(k)`, `walls(h)` (2.8 = plan block, 7.56 = full cut-away), `glow(a, color)`, `door.set(c, w)`,
  `stove.place/set(u)/flame/pot`, `sink.place/drip`, `gas.cylGlow/valve/line`, `drain.set(p, glow, color, xray)`, `platform.glow`, `exhaust.set/glow/ductIn/ductOut/steam/smoke`, `window2.set`,
  `curtain.set`, `lightShaft.set(a, sweep)`, `ring.set/glow(i)` (8 unlabeled segments, i = bearing/45°), `arrow.atStove(a)`, `arrows.put`, `drops.put`, `socket.glow`, `pend.set`, `bar`, `shadow`, `stretch`, `toPlan(lx, ly, z)`.
  Camera presets `K.cams.wide / house / top / kitchen / counter / window / compass / ghost` (kitchen presets are for the SE corner; `_y31.kc()` re-centres them).
- `_y31.js`: left-third dark-glass `card`, `checklist`, `chip` anchored to a plan point, `wordOf` (word times with a console warning when missing), `kc`.
- RULES: Vaastu is "tradition / traditional guidance / often suggested / many families prefer" — never a promise of luck, health or wealth, never fear-based; every direction is paired with the
  practical reason (light, air, safety, hygiene, plumbing). The ring segments carry no labels or element symbols; the lit one is tagged "illustration only". No deities, faces, logos, brands,
  prices, sizes or numbers. Orange = idea, teal = fix, red = a mistake (toilet over the kitchen, line from the main door, splashes at the flame, duct into an inner shaft, a forced windowless kitchen).
