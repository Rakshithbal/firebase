# Y06 chapter modules (how to fix a leaking terrace — one house, roof terrace is the hero)

Same contract and style as `../../y01/chapters/README.md` (read it) and `../../y04/chapters/README.md` (this framework is the Y04 one with the terrace kit). Y06 differences:
- `env.TR` = `buildTerrace(W)` from `kit/terrace.js` (read its header + `kit3d/demo/terrace.js` for a working sequence). The framework calls `TR.reset()` every frame; set pieces in your `update(t)`:
  `TR.cutaway.set(p)`, `TR.stain.set(p)`, `TR.outlets.{pos, block(p), guard(p), set(p)}`, `TR.crack.{pts, set(p), open(a), seal(p)}`, `TR.parapetJoint.set(p)`, `TR.pipe.{pos, set(p), collar(p)}`,
  `TR.ponding.set(level, 'puddles'|'full')`, `TR.seep.set(t, a)`, `TR.drainFlow.set(t, a)`, `TR.layers.set(p)`, `TR.layers.peel(p, red)`, `TR.dust.set(p)`, `TR.pots.set(p)`, `TR.pots.lift(p)`, `TR.ceilingCheck.set(p, ok)`.
  Levels: floor 0.5, slab bottom 10, slab top 10.9, parapet top 13.9; footprint [3,5,27,33]; section face (cut-away) at plan y = 17.
  Plan coords: outlets (8,32.5) (22,32.5) (26.5,26); crack (18,17)→(18.9,25.2) on z 10.9; pipe (12,27); stain on ceiling (7,21,9.98) and back wall (9.5,32.5,6.4); puddles (17.5,20) (11,24.5) (21.5,29.5) (7.5,30.5).
- Extra env: `env.rain(a)` (0..1) for rain, `env.night(n)`. Street rests low (0.3).
- Camera keys `{ s, yaw, pitch, tx, ty, fx, fy, fz }` (focus in plan feet). Default terrace view `{ s: 34, yaw: -0.5, pitch: 0.95, fx: 15, fy: 23, fz: 10.9 }`.
  Cut-away view (section + room below): `{ s: 36, yaw: -0.62, pitch: 1.2, fx: 14, fy: 20, fz: 7 }`. Close-ups s 50–70 on the detail. LOWER pitch = more top-down. A ceiling close-up needs a low/inside view — you may use `env.free = { pos, look, fov }` (world coords via env.WL) for a moment inside the room looking up.
- The damp stain was not yet verified on a still — chapter 0 must confirm it shows (fix kit placement only if truly needed, and say so).
- No slope figures, product names, test durations. Specialist/engineer cards where the script has [VERIFY]. Orange = idea, red = mistake, teal = fix/good.
