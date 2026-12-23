# Y03 chapter modules (2BHK ideas — three 20×30 layouts side by side)

Same contract and style as `../../y01/chapters/README.md` and `../../y02/chapters/README.md` — read both. Y03 differences:
- Three layouts in a row, each on its own hero tile: A = `plans/20x30_2bhk.json` (straight line), B = `plans/20x30_y03_B.json` (side passage),
  C = `plans/20x30_y03_C.json` (open core). Read `plans/README_y03.md` and the JSON files for room rectangles/doors.
- Row coordinates: plot A spans x 0..20, B 27..47, C 54..74 (`env.XO = [0, 27, 54]`), y 0..30 (y = 0 road side). `env.WL(x,y,z)` = row coords,
  `env.WLi(i, x, y, z)` = layout i's own plan coords; `env.scri(i, x, y, z)` → screen. `env.houses[i]` (buildHouse parts: buildIn, glowWalls, glowWindows,
  ground.doors, storeys[0].rooms/furniture, roomCentre, trees, root), `env.ov[i]` = overlays for layout i, `env.tileRoots[i]` = that plot's tile group (drop/lift it).
- Camera keys accept `fx, fy` = focus point in ROW plan coords (default 37,15 = the middle plot). Whole row: `{ s: 7–9, fx: 37 }`. One layout: `{ s: 14–18, fx: XO[i] + 10 }`.
  Room close-up: `{ s: 26–34, fx/fy on the room centre }`. Pan between layouts by changing fx between two HOLDs (0.8–1.5 s glide). LOWER pitch = more top-down.
- Every frame resets: all three houses fully built, tiles in place, doors resting nearly closed, no glow, street at 0.3. Override only inside your window.
- Label layouts "A · straight line", "B · side passage", "C · open core" with dark-glass tags/cards; cards in empty space; nothing over the part being discussed.
