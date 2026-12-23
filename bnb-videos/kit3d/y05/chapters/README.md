# Y05 chapter modules (Vaastu basics — one 30×40 single-storey 2BHK)

Same contract and style as `../../y01/chapters/README.md` (read it) and `../../y02/chapters/README.md` (single-house framework this one is based on). Y05 differences:
- House: `plans/30x40_y05.json` (cutaway). Road on the plan's y = 0 side = EAST by default; north = plan +x (the x = 30 side), south = x 0, west = y 40.
  Rooms (index: name [x0,y0,x1,y1] zone): 0 Kitchen [1,4,11,14] SE (windows on x=1 and y=4 walls) · 1 Living [11,4,24,14] E (main door on y=4 at x 15–18) · 2 Pooja [24,4,29,9] NE ·
  3 Store [24,9,29,14] · 4 Stairs [1,14,7,25] S · 5 Dining [7,14,24,25] centre · 6 Toilet [24,14,29,20] N · 7 Toilet [24,20,29,25] N · 8 Master bedroom [1,25,15,38] SW (bed at 7,32.6) · 9 Child bedroom [15,25,29,38] NW.
- Tone (IMPORTANT): Vaastu is "traditional guidance many families follow". Practical, respectful. No health/wealth/luck claims, no deity images, no temple imagery, no religious symbols (the kolam is a geometric dot-and-line pattern). Structure, light and air come first.
  Every direction statement is shown as "traditional guidance" / "often suggested" — never as a rule. Put a small "confirm with your consultant" line on direction cards.
- Vaastu pieces in env (from `kit/vaastu.js`; read its header and `kit3d/demo/vaastu.js`):
  `env.rose` (compass ring around the tile: set(p), setAlpha(a), rotate(spin), setNorth(n)), `env.Z` zones 3×3 (reset() is done each frame; glow(name, a, color), grid(a, color), label(name) → plan [x,y], setNorth(n);
  names N NE E SE S SW W NW C), `env.K` kolam at the gate (set(p), setAlpha), `env.RD` road (setSide(s) 0 = y0/east … 1 = x1/north, 2 = y1/west, 3 = x0/south; gatePos()),
  `env.SUMP` (set(p)) at NE front [26.5,1.9], `env.TANK` (set(p), load(a)) at SW [5,34] roof, `env.BEAM` (set(p, red)) over the master bed.
  Also `env.house` (buildHouse parts: buildIn, glowWalls, glowWindows, ground.doors, storeys[0].rooms/furniture, roomCentre), `env.ov` overlays (zone/block/arrow/pipe — opaque floor strips read better than transparent blocks).
- Every frame resets: house fully built, doors resting, compass ring on (north = +x, no spin), zones off, kolam drawn (after 29 s), road on the east side, sump/tank/beam hidden, street very low (0.05) after the opening.
- Camera keys `{ s, yaw, pitch, tx, ty }` as in Y02 (target = plot centre). Whole plot + compass ring: s ≈ 13–16. Room close-up: s 26–34 with `tx/ty` offsets or a free camera (see Y02 chapters for how they zoomed into rooms). LOWER pitch = more top-down.
  Held framings joined by 1–1.5 s glides; slow pushes inside holds. Cards in empty space (left third). Orange = the one idea per moment; red only for mistakes; teal for the good fix.
