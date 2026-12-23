# Y02 chapter modules (30×40 G+1 duplex)

Same contract and style rules as `../../y01/chapters/README.md` — read it first. Differences in Y02:
- `y02/full.js` has NO built-in opening: `ch0.js` is the opening (0–~33 s) and owns the tile drop-in, plot rise, size tags, the "1200 sq ft" card,
  the ground floor building, the upper floor lifting off, and the "30×40 Duplex" title.
- Plot is 30 × 40 ft (`env.PW`, `env.PD`). Plan `plans/30x40_duplex_y02.json`, two storeys (`env.house.storeys[0]` ground, `[1]` first floor = `env.upper`).
  Ground rooms: Living [2,5,17,18], Stairs [17,5,28,13], Kitchen [2,18,14,27], Dining [14,13,28,27], Bedroom [2,27,16,37], Toilet [16,27,28,37].
  First floor rooms (same walls): Bedroom [2,5,17,18] (front), Stairs, Bedroom [2,18,14,27], Lounge [14,13,28,27], Bedroom [2,27,16,37], Toilet [16,27,28,37] (stacked over the ground toilet).
  Ground doors: 0 front (6,5) horizontal, 1 (17,8) vertical, 2 (7,18) horizontal, 3 (8,27) horizontal, 4 (16,31) vertical.
- Every frame the framework resets to: house fully built (both storeys), upper storey seated (`env.upper.group.position.y = env.upperY0`),
  tile in place (`env.tileRoot.position.y = 1.6*FT`, rotation 0, scale 1), city at full height, doors resting nearly closed, no glow.
  Your `update(t)` then overrides ONLY inside your window. So you never need to restore state for the next chapter.
- Lift-off (used often in this script): `env.upper.group.position.y = env.upperY0 + k * env.FT` (k ≈ 10–14 ft floats the first floor above the ground floor so both read).
  Build/hide parts with `env.house.buildIn(t, beats)` (`beats.storeyDelay` delays the upper storey) or set `S.group.visible`.
- Camera: `keys` (HOLD framings) for your window; optional free camera for a moment: set `env.free = { pos, look, fov }` in update (rarely — keep the held-framing style).
  `env.rig(t)` gives the rig pose. In setCam a LOWER pitch = more top-down. A 30×40 two-storey house is bigger than Y01's: typical whole-house framing `s ≈ 13–17`, room close-up `s ≈ 26–34`.
- Keep the street low (`env.setCity(0.3)`) whenever the near neighbour would cover the house; cards in empty screen space, never over the part being discussed; tags never overlap each other.
