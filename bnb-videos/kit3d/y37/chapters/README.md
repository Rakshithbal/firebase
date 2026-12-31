# Y37 chapter modules (How to become a verified seller online — Dealer Desk, trust + verification)

Same contract as the Y11–Y14 READMEs (`../../y01/chapters/README.md`, flicker rules `../../y10/chapters/README.md`). Palette M01 Navy studio (`kit/navy.js`),
depth drift + chapter sweeps (full.js). **3D-first**: the props are 3D objects (phone, shield badge, listing cards, SAMPLE document cards, file box, bank box + coin, pin, bubbles, arcs, strips).
- `env.D` = `buildVerified(W)` from `kit/verified37.js`, which wraps `buildDealerOnline(W)` (`kit/dealeronline26.js`, read-only) and adds:
  - everything of the Y26 kit: `D.S` (Y12 yard via shop.js: shop, yard, house, houses.B/C, paths, truck, cams), `phone` (live 540×1080 screen, `at(u, v, d)`), `cards[0..13]`, `pins`, `PINAT`, `ripple`, `area`.
  - `badge.set(p, pos, {scale, rotY, tilt, roll, fill 0..1 grey→teal (tick at 1), dim 0..1})` — generic verification shield, no platform look.
  - `box.set(p)` + `box.mouth` (open "PAPERS" file box, front-left), `bank.set(p, coin)` (bank box with slot, front-left), `arcs[0..2].set(u, a, b, {col, h})` (dotted 3D arcs),
    `strips[0..2]` (3.2:1 slabs, 1024×320 face), `onCard(pos, rotY, dx, dz, dn)` (a point on a card's face, to stamp the badge), `cams.box`, `cams.bank`.
- `_screen.js`: Y26 painters (copied) + Y37: phone `listing({badge, k, prod})`, `code(s)` (dots, never digits); card faces `doc({title, name, nameCol, date, strike})` (SAMPLE watermark),
  `shopPhoto`, `listCard({prod, unit, k, badge, tag, tagCol, edge, noSlot})`; strips `incl(k)`, `stripText(kicker, title, col)`.
- `_hl.js`: short headline card. `_ui.js`: shared helpers.
- Every chapter paints the screens it shows inside its own window (chunked renders start mid-video). ch1 and ch2 hide the phone (`D.phone.set(0)`).
- RULES: no platform names, logos, real app screens or real maps; no prices (only "₹ —"), fees, sales, review or ranking numbers; no promise that a badge brings orders;
  documents are SAMPLE cards with blank lines (the shop name "Lakshmi/Laxmi Traders" is a generic spelling example); no faces.
