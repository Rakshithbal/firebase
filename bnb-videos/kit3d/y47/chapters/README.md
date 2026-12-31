# Y47 chapter modules (Vaastu remedies without demolition — TRADITION topic, presented respectfully, always with the practical reason)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` (flicker rules) and the Y13/Y19/Y31 READMEs (Y09–Y13 framework, M01 navy palette via `kit/navy.js`).
- `env.K` = `buildRemedies(W)` from `kit/remedies47.js` (read its header). It builds on `kit/kitchen31.js` (imported read-only: plot, compound wall, house shell,
  SE kitchen, compass pedestal), so every kitchen31 API is there too (`K.house`, `K.kitchen.*`, `K.compass`, `K.dining`, …). `K.reset()` runs every frame.
  Road side (plan y = 0) = NORTH; the camera looks from the front-right, so the east (x = 3) and south (y = 36) walls show their inner faces.
  Rooms: study (east, middle, with an east window), bedroom (south-west, back-right), bath + guest room (west), living/entrance (front), kitchen (south-east, back-left).
  New APIs: `rooms.walls(h)/glow`, `struct.set(p, xray)/glow/window` (the bedroom wall section that rises with its column + beam), `loadArrows`, `panels.set/dust`,
  `curtain.set(open)`, `light.living/study(a, col)`, `roomsApi.floor(room, a, col)/dark(a)/label(i, text, a, x, y, lift, col)/centre(room)`,
  `bed.place(x, y, θ)/arrow(a, col)`, `ring.set/glow(i)` (8 unlabeled segments around the bed), `beam.set(a, red)`, `desk.place/lamp/screen/arrow`,
  `store` (living shelves) / `heavy` (bedroom cupboard) `.place/glow`, `clutter.set(u)` (0 = scattered at the entrance + NE corner, 1 = on the shelves), `lamp.set(on, dark)`,
  `wc.place/pipe/drips/glow`, `paint.stain(a)/set(u, rollerA)`, `tools.hammer/cutter`, `halo.set` (tap ring), `sign.set(i, p, kind, …)` (3D sign on legs),
  `card.set(i, p, kind, …)` (floating 3D card), `trays.set/notes/glow/lock`, `board.set(p, n, …)` (3D checklist). Headings θ: N 0, E −π/2, S π, W π/2.
- `_y47.js`: left-third dark-glass `card`, `checklist`, `chip` anchored to a plan point, `wordOf`, and the house states `before(K)` (as found: curtain closed, dusty
  window, dark corner, clutter, desk with the window behind, bed under the beam) / `after(K, lvl)` (2 = simple remedies done, 3 = layout tweaks done too).
- RULES: Vaastu is "tradition / traditional guidance / often suggested / many families prefer" — never a promise of luck, health or wealth, never fear-based; every
  direction is paired with the practical reason (light, air, dryness, safety). The bed ring carries no labels and is tagged "illustration only". No deities, faces,
  logos, brands, remedy products, prices, sizes or numbers. Orange = idea, teal = fix, red = a mistake (bed under a beam, light from behind onto the screen,
  breaking / cutting a wall, a rushed new window, moving a WC without planning, fear-based selling).
- Flicker: decals ≥ 0.03 ft proud with polygonOffset; partitions sit 0.02–0.06 ft below the outer walls; the light shafts and the x-ray wall are kept out of the GTAO
  pass (`noAO` in the kit) so they don't get a dark AO cloud.
