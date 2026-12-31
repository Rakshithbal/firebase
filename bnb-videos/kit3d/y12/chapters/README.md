# Y12 chapter modules (How to sell construction materials as a dealer — Dealer Desk, business guidance)

Same contract and style as `../../y01/chapters/README.md`, `../../y10/chapters/README.md` and `../../y11/chapters/README.md` (Y09/Y10 framework, flicker fixes).
- `env.S` = `buildShop(W)` from `kit/shop.js`: `shop`, `yard`, `board` (set(p, update)), `house` (set(stage 0..4, grey)), `houses.B / .C` (set(p)),
  `paths.main / .B / .C` (set(p, alpha), at(u)), `orders.set(i, path, u)` (pulse from a house back to the shop), `truck` (set(p, red, alpha), at(u)), cams.
- Bags come from `cement.js` (`bagMesh`, unbranded: type + "GRADE ——" only). Defaults each frame: shop + yard + board + finished house + main path.
- RULES: no prices (the board and bill show "₹ —"), no margins, income or sales numbers. Red = a mistake (surprise extra, late truck), teal = the fix.
  The billing chapter carries "[confirm with a CA]" (what a bill must show is [VERIFY: CA]).
