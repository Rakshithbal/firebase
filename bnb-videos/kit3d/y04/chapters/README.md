# Y04 chapter modules (modern front elevation ideas — one closed G+1 house)

Same contract and style as `../../y01/chapters/README.md` (read it) and the Y02/Y03 READMEs. Y04 differences:
- The subject is ONE closed G+1 house from `kit/elevation.js` (read its header + `kit3d/demo/elev.js` for a working sequence). `env.H` = buildElevationHouse result:
  `H.windows[i].set(misalign)`, features with `.set(p)`: `H.chajjas, H.fins, H.cladding, H.jaali, H.balcony, H.parapetDrip, H.clutter, H.streaks`, `H.panelLift.set(p, red)`,
  `H.paint(main, accent)`, lights `H.lights.wallWash / finUplights / entrance .set(p)`, `H.front.levels = { ground: 1.5, first: 11.5, roof: 21.6 }`, front face at plan y = 5.
  Windows: column A x 16–20.5, column B x 22.5–27, both floors; stair bay with tall slot window on the left (x ≈ 2–8); entrance/door ≈ x 10–14.
- Plan feet: plot 30×40, `env.WL(x, y, z)` (z = height in ft) → world; `env.scr(x, y, z)` → screen.
- Extra env: `env.sun(u)` (0 = morning/right … 1 = evening/left; default 0.8; for strong visible shadow lines on the wall use 0.85–0.92), `env.arc.sun.setAlpha(a)` shows the sun arc,
  `env.rain(a)` (0..1), `env.night(n)` (0..1 dusk → night; pair with H.lights.*), `env.roWall.wall.set(t, a)` red water running down a wall, `env.roDrip.drip.set(t, a)` teal drops thrown clear by a drip edge.
- Every frame resets: daylight sun 0.8, dry, not night, street low (0.3), all lights off, no streaks/panelLift/clutter, windows aligned, paint '#F4EBDD' / '#3E2C22'.
  The FEATURES (chajjas, fins, cladding, jaali, balcony, parapetDrip) are OFF before tl.start('S3_1') - 0.4 and ON (1) after it — chapters 0–2 build them up; later chapters may switch some off inside their window.
- Camera keys: `{ s, yaw, pitch, tx, ty, fx, fy, fz }`; default `{ s: 25, yaw: -0.42, pitch: 1.12, tx: 960, ty: 640, fx: 15, fy: 5, fz: 11.5 }` (front 3/4 view, whole house).
  Detail close-ups: s 45–70 with fx/fz on the detail (e.g. a window chajja at fx 18, fz 9). Side/orbit: change yaw (−1.2 … 0.3). LOWER pitch = more top-down; keep pitch ≥ 1.0 for front views.
  Held framings joined by 1–1.5 s glides; slow pushes inside holds. Cards in empty space (left third usually: frame the house right with tx ≈ 1150–1250).
- Orange #EF4B06 for the one idea per moment, red #D93A2B only for mistakes, teal for the good fix (as in Y02/Y03). No prices, no brands, no durability numbers.
