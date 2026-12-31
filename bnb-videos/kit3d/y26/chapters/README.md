# Y26 chapter modules (How to sell online as a material dealer — Dealer Desk, business guidance)

Same contract as the Y11–Y14 READMEs (`../../y01/chapters/README.md`, flicker rules `../../y10/chapters/README.md`). Palette M01 Navy studio (`kit/navy.js`),
depth drift + chapter sweeps (full.js). **3D-first**: the props are 3D objects (phone, laptop, catalogue tiles, profile card, bubbles, pins, ring, truck).
- `env.D` = `buildDealerOnline(W)` from `kit/dealeronline26.js`:
  - `D.S` = the Y12 shop kit (`kit/shop.js`, imported read-only): `shop`, `yard`, `house` (staged; full.js sets it finished, 4), `houses.B/C`, `paths.main/B/C`, `truck`, `cams`.
  - `phone` (set(p), paint(key, fn) = live 540×1080 screen, at(u, v) → plan point), `laptop` (set(p, open), paint = live 1024×640 screen, at(u, v)),
    `cards[0..13]` (floating 3D slabs: set(p, [x,y,z], {w,h,rotY,tilt,roll,scale,color}), paint(key, fn) = 512×512 face),
    `pins[0..2]` (set(p, pos, pulse, lit); 0 = this shop, orange; 1–2 = other generic shops, cream) with `PINAT.shop/A/B`,
    `ripple.set(i, u, pos, col, R)` (search pulse), `area.set(p, R)` (teal delivery-area ring), `cams`.
- `_screen.js`: generic painters — phone `search(k, mine)`, `profile(k)`, `chat(s)`, `onTheWay`; laptop `catalogue(n)`; card `face(...)` kinds
  text, prod (drawn product + label + type/size + unit chip), profile, bubble, review, quote, note, cal; `CATS` (7 categories + units, no numbers).
- `_hl.js`: short headline card (kicker + one line). `_ui.js`: shared helpers.
- Every chapter paints the screens it shows inside its own window (chunked renders start mid-video; nothing may rely on an earlier chapter's paint).
- RULES: no platform names, logos, real app screens or real maps; no prices (blank lines / "₹ —"), no sales, order, review or reach numbers; no faces.
