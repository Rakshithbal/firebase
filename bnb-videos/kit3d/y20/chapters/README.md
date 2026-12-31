# Y20 chapter modules (How to fix wall cracks — types and causes; review: Engineer)

Same contract and style as `../../y01/chapters/README.md` and `../../y13/chapters/README.md` (Y09/Y10 framework, flicker fixes). Palette: M01 Navy studio (`kit/navy.js`, default; `?pal=warm` for the old look).
- `env.C` = `buildCracks(W)` from `kit/cracks20.js`: `wall`, `door` (tilt), crack decals `hairline` / `diagonal` / `horizontal` (set(p, color, alpha, widthMul)), `newLines`, `comeback` (fill, red),
  `joint` (line, reveal, mesh, meshFront), `filler`, `roller` (set, paint), boards `calendar` / `checklist` (set + redraw(key, k)), `samples[3]`, `helmet`, `causes.{curing,heat,joint,damp,soil,load,roots}` (3D arrows),
  `pressure[4]`, `stuck`, `sun`, `damp`, `load`, `tree`, `pencil`, `marks` (set(a, b, date), ext), `phone`, `cams`, `at` (anchor points).
- `_ui.js`: shared 2D helpers (+ `note` = dark-glass card with kicker and 1–2 lines on the left third, `chip` = tag anchored to a 3D point).
- RULES: no crack widths, sizes, costs or product names. Which cracks are serious is [VERIFY: engineer]; the video always says "get an engineer to look at diagonal, horizontal or widening cracks". No DIY structural repair.
  One orange idea per moment, red only for mistakes (pressure, paint-over, comes back, DIY structural), teal for fixes (filler, mesh strip).
