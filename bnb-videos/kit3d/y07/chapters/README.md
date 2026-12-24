# Y07 chapter modules (10 mistakes during house construction — one house under construction)

Same contract and style as `../../y01/chapters/README.md` (read it) and `../../y06/chapters/README.md` (this framework is the Y06 one with the site kit). Y07 differences:
- `env.S` = `buildSite(W)` from `kit/site.js` (read its header + `kit3d/demo/site.js` for working camera keys and a time-lapse). Every frame the framework calls `S.reset(); S.timelapse(env.siteProgress(t))`
  — a default construction progress that reaches each chapter's stage as it starts (ch1 0.02, ch2 0.12, ch3 0.30, ch4 0.50, ch5 0.70, ch6 0.90, ch7+ 1.0 = finished).
  Inside your window you may call `S.timelapse(u)` again and then set individual pieces (they override): `pit, soil, drawings, sleeve, footings (+shrink(i,a)), plinth, dpc, damp,
  steel (set(p, cols, grid)), columns, formwork, slab, curing (set(t,a)), walls, services, chase, stackedBaths, misalignedBaths, plaster, tiles, tilesLift, paintBubble, floorPool, upper, house`.
  Objects you add under `S.root` use local (x, z, −y); objects added to `env.stage.scene` use `env.WL(x, y, z)` (plan feet).
- Mistake counter: call `env.counter(n, alpha)` in `update(t)` to show "n / 10" top-right (chapters 1–6 count up on each "Mistake N"; ch8 replays 1→10; ch10 shows 10/10).
- Camera keys `{ s, yaw, pitch, tx, ty, fx, fy, fz }` (focus in plan feet). Whole site `{ s: 30, yaw: -0.55, pitch: 0.9, fx: 15, fy: 18, fz: 6 }`. Close-up keys in the site.js header/demo
  (pit/soil s 70 at (7.5,2.6,1.2); drawings s 70 at (25.5,4.5,3); plinth/damp s 55 at (9,6,4); services/chase s 50 at (20,6,7); finishes mock-up s 75 at (10.2,2.8,1.2); baths s 32 yaw −0.9 at (15,30,12)).
  To frame a plan point at a chosen screen spot, use the stage camera (see `y05/chapters/ch1.js` `aim`) — never a hand-built camera.
- Each mistake: show it in RED (the shortcut), then the fix in TEAL; one card per mistake on the left: "MISTAKE N" + title + one-line fix. Engineer / CA / advocate cards where the script has [VERIFY].
  No loss figures, no prices. "SAMPLE" stamps on any drawing/contract you draw in 2D.
