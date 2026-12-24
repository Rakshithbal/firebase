# Y08 chapter modules (cost calculator explained — massing model beside calculator cards)

Same contract and style as `../../y01/chapters/README.md` (read it) and `../../y07/chapters/README.md` (this framework is the Y07 one with the massing kit). Y08 differences:
- `env.M` = `buildMassing(W)` from `kit/massing.js` (read its header + `kit3d/demo/massing.js`). The framework calls `M.reset()` every frame (area 0.6, 2 floors, basic finish, no split/ghost, add-ons hidden).
  In your update set: `M.setArea(a)` 0..1, `M.setFloors(f)` 1..3 (continuous), `M.setFinish(q)` 0..1, `M.split.set(p)` (+ `split.color(i)`, `split.name(i)`, `split.bandCentre(i)` for labels),
  `M.ghost.set(p)`, add-ons `M.plotTag / wall / sump / borewell / interiors / fees .set(p)` with `.pos` anchors, `M.topCentre()`, `M.footprint()`.
  Objects added under `M.root` use local (x, z, −y); objects in `env.stage.scene` use `env.WL(x, y, z)`.
- THE RULE: no real rates, prices or currency amounts anywhere. Range bars and stacked bars are drawn with labels only; if a number is unavoidable, it must be clearly fake and carry a "demo values" tag.
  Calculator UI = dark-glass cards in the left half (inputs as pill controls: Area slider, Floors stepper, City dropdown showing "Your city", Finish selector basic · standard · premium).
- Camera keys `{ s, yaw, pitch, tx, ty, fx, fy, fz }`. Default `{ s: 17, yaw: -0.55, pitch: 0.86, tx: 1200, ty: 600, fx: 15, fy: 18, fz: 9 }` (house right of centre, cards on the left).
  Front-setback add-ons close-up `{ s: 40, yaw: -0.4, pitch: 0.95, fx: 15, fy: 2, fz: 1.5 }` (verify it).
- Orange = the idea in focus; red = a missing / suspicious item; teal = good / matched.
