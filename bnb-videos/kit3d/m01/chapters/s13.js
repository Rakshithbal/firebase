// S13 · Elevation and structural drawings — lead verb EXPLODE (teardown), support SNAP + PRINT.
// Script: scripts/M01/part_3.md § S13. Station 13 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S13_1–3   the room plan printed flat on the table (PRINT, read from above) · "a house needs more drawings": the house rises behind
//             the track · two sets named: ELEVATION, then STRUCTURAL (orange chip passes from one to the other)
//   S13_4–9   the elevation, camera square to the front: front + side named · "simple": scattered windows SNAP onto one orange head line ·
//             sunshades slide out (orange while named, sun shadow on the glass) · the colour patchwork settles to one main colour + one
//             brick band
//   S13_10–13 climate detail, close on one sunshade: water runs back under the lip and streaks the wall (red) · a drip edge (teal) and
//             the drops fall clear · windows under shade stay cleaner · "ask your architect to show these on the drawing" (teal)
//   S13_14–18 EXPLODE: the skin goes ghost, the structure lifts apart along Y with ghost guides — footings, columns, beams, slab, each
//             orange on its word, numbered callouts · the steel cage slides out of one column · concrete mix note · structural sheet
//             printed in front = "the rulebook on site"
//   S13_19–24 the key check: the structure drops back inside the ghost skin · a column in the doorway, a beam across a window (red) ·
//             found on site = costs the most · one meeting: column slides beside the door, beam rises above the window (teal)
//   S13_25–26 a dashed orange "future floor" ghost over the slab · tell your engineer now (teal) · designed for it from the start
//   S13_27–28 a stack of drawings SNAPs down in the front row: printed, signed, dated, revision (orange tag) — sample sheets only
//   S13_29    bridge: the camera dollies on toward the approval station
// After its window the station keeps the finished house (clean elevation, sunshades) and the prints + drawing stack; ghosts,
// clashes, rain, callouts and the future-floor ghost are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printText, printLine, snap, explode, ghostGuides, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;

  // ---------- timing ----------
  const T = {
    plan: at('S13_1', 'plan'), house: at('S13_2', 'house'), elev: at('S13_3', 'elevation'), struct: at('S13_3', 'structural'),
    e4: at('S13_4'), front: at('S13_5', 'front'), sides: at('S13_5', 'sides'), simple: at('S13_6', 'simple'),
    line: at('S13_7', 'line'), sun: at('S13_8', 'Sunshades'), colour: at('S13_9', 'colour'), mats: at('S13_9', 'materials'),
    climate: at('S13_10', 'climate'), drip: at('S13_11', 'drip'), stops: at('S13_11', 'stops'), shade: at('S13_12', 'shade'), ask: at('S13_13', 'show'),
    s14: at('S13_14', 'structural'), eng: at('S13_15', 'engineer'),
    foot: at('S13_16', 'footings'), cols: at('S13_16', 'columns'), beams: at('S13_16', 'beams'), slabs: at('S13_16', 'slabs'), sizes: at('S13_16', 'sizes'), steel: at('S13_16', 'steel'),
    mix: at('S13_17', 'mix'), rule: at('S13_18', 'rulebook'),
    key: at('S13_19', 'check'), match: at('S13_20', 'match'),
    col: at('S13_21', 'column'), door: at('S13_21', 'doorway'), beam: at('S13_22', 'beam'), win: at('S13_22', 'window'), site: at('S13_23', 'site'), most: at('S13_23', 'most'),
    meet: at('S13_24', 'meeting'), together: at('S13_24', 'together'),
    floor: at('S13_25', 'floor'), engNow: at('S13_25', 'engineer'), start: at('S13_26', 'start'),
    printed: at('S13_27', 'printed'), signed: at('S13_27', 'signed'), every: at('S13_27', 'every'),
    date: at('S13_28', 'date'), rev: at('S13_28', 'revision'), latest: at('S13_28', 'latest'),
    next: at('S13_29'), approved: at('S13_29', 'approved'),
  };

  // ---------- layout ----------
  const HX = 1.0, HZ = -2.4;                                 // house centre (station-local), front face at z = HZ + 1.5 = -0.9
  const HW = 2.8, HD = 1.5, PL = 0.42, TOP = 2.0, SL = 0.16, WT = 0.22;   // half width / half depth, plinth top, wall top, slab, wall t
  const hp = (x, y, z) => V(X + HX + x, y, HZ + z);         // house-local → world (for leaders)
  const house = new THREE.Group(); house.position.set(HX, 0, HZ); root.add(house);

  // ---- skin (architect's side): plinth, walls, parapet, windows, door, sunshades, colour panels — own transparent materials
  const skinMeshes = [];
  const skinify = (o) => { o.traverse((m) => { if (!m.isMesh) return; m.material = m.material.clone(); m.material.transparent = true; m.userData.calm = m.material; m.userData.base = m.material.opacity; skinMeshes.push(m); }); return o; };
  const skin = new THREE.Group(); house.add(skin);
  const wallMat = std(PP.model, 0.72);
  skin.add(skinify(span(-HW - 0.1, HW + 0.1, 0, PL, -HD - 0.1, HD + 0.1, MAT.plinthBase, 0.02)));
  skin.add(skinify(span(-HW, HW, PL, TOP, HD - WT, HD, wallMat, 0.012)), skinify(span(-HW, HW, PL, TOP, -HD, -HD + WT, wallMat, 0.012)),
    skinify(span(-HW, -HW + WT, PL, TOP, -HD + WT, HD - WT, wallMat, 0.012)), skinify(span(HW - WT, HW, PL, TOP, -HD + WT, HD - WT, wallMat, 0.012)));
  const ys = TOP + SL;                                       // parapet on the slab edge
  skin.add(skinify(span(-HW - 0.15, HW + 0.15, ys, ys + 0.34, HD + 0.05, HD + 0.15, wallMat, 0.01)), skinify(span(-HW - 0.15, HW + 0.15, ys, ys + 0.34, -HD - 0.15, -HD - 0.05, wallMat, 0.01)),
    skinify(span(-HW - 0.15, -HW - 0.05, ys, ys + 0.34, -HD - 0.05, HD + 0.05, wallMat, 0.01)), skinify(span(HW + 0.05, HW + 0.15, ys, ys + 0.34, -HD - 0.05, HD + 0.05, wallMat, 0.01)));
  // windows: frame + dark glass, proud of the front face (z = HD); aligned state: sill 0.95, head 1.6
  const frameMat = std('#E9E4DA', 0.6), glassMat = std('#2E4B68', 0.18, { metalness: 0.15 });
  const mkWin = (w, h) => { const g = new THREE.Group(); g.add(block(w, h, 0.05, frameMat, { r: 0.008, at: V(0, 0, 0.025) }), block(w - 0.1, h - 0.1, 0.056, glassMat, { r: 0.004, at: V(0, 0, 0.028) }),
    block(0.03, h - 0.1, 0.062, frameMat, { r: 0.004, at: V(0, 0, 0.031) })); return skinify(g); };
  const WY = 1.275, WH = 0.65, WW = 0.8;
  const WINS = [{ x: -1.95, dx: 0.06, dy: 0.3, sx: 0.72, sy: 0.85 }, { x: 1.0, dx: -0.12, dy: -0.24, sx: 1.18, sy: 1.15 }, { x: 2.1, dx: 0.08, dy: 0.12, sx: 0.85, sy: 0.7 }];
  const wins = WINS.map((o) => { const g = mkWin(WW, WH); g.position.set(o.x, WY, HD); skin.add(g); return g; });
  const sideWin = mkWin(WW, WH); sideWin.rotation.y = Math.PI / 2; sideWin.position.set(HW, WY, 0.2); skin.add(sideWin);
  const door = skinify(block(0.8, 1.18, 0.04, std(PP.timber, 0.75), { r: 0.01, at: V(-0.85, PL + 0.59, HD + 0.02) })); skin.add(door);
  // sunshades: grow out of the wall (group scale.z), orange while named; drip edge under the middle one's lip
  const shades = WINS.map((o) => { const g = new THREE.Group(); g.position.set(o.x, 1.66, HD); const s = skinify(block(WW + 0.14, 0.06, 0.45, MAT.concrete, { r: 0.008, at: V(0, 0.03, 0.225) })); g.add(s); skin.add(g); return g; });
  const dripCalm = std(PP.concrete, 0.8, { transparent: true }), tealMat = std(PAL.teal, 0.55), redMat = std(PAL.red, 0.6);
  const drip = block(WW + 0.12, 0.022, 0.03, tealMat, { r: 0.004, at: V(0, -0.012, 0.385) }); shades[1].add(drip);
  // colour patchwork (many colours) → one main colour + one brick band
  const PATCH = [[-HW, -1.4, PP.tile], [-1.4, 0.2, PP.timber], [0.2, 1.6, PP.aac], [1.6, HW, PP.brick]];
  const patches = PATCH.map(([x0, x1, c]) => { const m = skinify(span(x0, x1, 0.7, TOP, HD + 0.005, HD + 0.013, std(c, 0.85), 0.004)); skin.add(m); return m; });
  const band = skinify(span(-HW, HW, PL + 0.005, 0.7, HD + 0.004, HD + 0.016, MAT.brick, 0.004)); skin.add(band);
  // water streaks under the lip (the mistake) and drops falling clear (after the drip edge)
  const streakMat = std('#4E463E', 0.95, { transparent: true, opacity: 0 });
  const streaks = [0.55, 1.45].map((x) => { const g = new THREE.PlaneGeometry(0.07, 1); g.translate(0, -0.5, 0); const m = new THREE.Mesh(g, streakMat); m.position.set(x, 1.66, HD + 0.019); house.add(m); return m; });
  const dropMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const drops = []; for (let i = 0; i < 9; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.16, 0.018), dropMat); d.userData.p = [0.58 + (i % 9) * 0.105, (i * 0.37) % 1, 1.1 + (i % 3) * 0.18]; house.add(d); drops.push(d); }

  // ---- structure (engineer's side): footings, columns (with one steel cage), ring beams, slab — exploded along Y
  const conc = std(PP.concrete, 0.8);
  const CXs = [-2.69, 0, 2.69], CZs = [-1.39, 1.39];
  const footG = new THREE.Group(), colG = new THREE.Group(), beamG = new THREE.Group(), slabG = new THREE.Group(); house.add(footG, colG, beamG, slabG);
  CXs.forEach((x) => CZs.forEach((z) => { footG.add(span(x - 0.3, x + 0.3, 0, 0.16, z - 0.3, z + 0.3, conc, 0.02)); colG.add(span(x - 0.09, x + 0.09, 0.16, TOP - 0.01, z - 0.09, z + 0.09, conc, 0.012)); }));
  beamG.add(span(-HW + 0.02, HW - 0.02, 1.8, TOP, HD - 0.19, HD - 0.03, conc, 0.01), span(-HW + 0.02, HW - 0.02, 1.8, TOP, -HD + 0.03, -HD + 0.19, conc, 0.01),
    span(-HW + 0.04, -HW + 0.18, 1.8, TOP, -HD + 0.19, HD - 0.19, conc, 0.01), span(HW - 0.18, HW - 0.04, 1.8, TOP, -HD + 0.19, HD - 0.19, conc, 0.01),
    span(-0.08, 0.08, 1.8, TOP - 0.005, -HD + 0.19, HD - 0.19, conc, 0.01));
  slabG.add(span(-HW - 0.15, HW + 0.15, TOP, TOP + SL, -HD - 0.15, HD + 0.15, MAT.slab, 0.02));
  const structMeshes = (g) => { const a = []; g.traverse((m) => { if (m.isMesh) { m.userData.calm = m.material; a.push(m); } }); return a; };
  const footM = structMeshes(footG), colM = structMeshes(colG), beamM = structMeshes(beamG), slabM = structMeshes(slabG);
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 });
  const cage = new THREE.Group(); { const cx = 2.69, cz = 1.39; [[-0.05, -0.05], [0.05, -0.05], [0.05, 0.05], [-0.05, 0.05]].forEach(([dx, dz]) => cage.add(block(0.018, 1.74, 0.018, steelMat, { r: 0.003, at: V(cx + dx, 0.2 + 0.87, cz + dz) })));
    for (let k = 0; k < 7; k++) { const y = 0.3 + k * 0.25; cage.add(span(cx - 0.062, cx + 0.062, y, y + 0.012, cz + 0.056, cz + 0.068, steelMat, 0.002), span(cx - 0.062, cx + 0.062, y, y + 0.012, cz - 0.068, cz - 0.056, steelMat, 0.002),
      span(cx + 0.056, cx + 0.068, y, y + 0.012, cz - 0.056, cz + 0.056, steelMat, 0.002), span(cx - 0.068, cx - 0.056, y, y + 0.012, cz - 0.056, cz + 0.056, steelMat, 0.002)); } }
  colG.add(cage); const cageM = []; cage.traverse((m) => { if (m.isMesh) cageM.push(m); });
  const GAP = 0.7;
  const guides = ghostGuides([[-HW - 0.15, -HD - 0.15], [HW + 0.15, -HD - 0.15], [HW + 0.15, HD + 0.15], [-HW - 0.15, HD + 0.15]], 0.02, TOP + SL + 3 * GAP, { color: PAL.ink, opacity: 0.4 }); house.add(guides);
  const guideMat = guides.children[0].material;

  // ---- the clash pair (mistake red → fix teal → gone)
  const clashCol = block(0.26, TOP - PL - 0.02, 0.26, redMat, { r: 0.012, at: V(0, PL + (TOP - PL) / 2, HD - 0.08) }); house.add(clashCol);
  const clashBeam = block(1.2, 0.2, 0.28, redMat, { r: 0.012, at: V(1.0, 1.25, HD) }); house.add(clashBeam);

  // ---- the future floor: dashed orange ghost box over the slab
  const ffG = new THREE.Group(); ffG.position.set(0, TOP + SL, 0); house.add(ffG);
  const ffFill = new THREE.Mesh(new THREE.BoxGeometry(2 * HW, 1.75, 2 * HD), new THREE.MeshBasicMaterial({ color: PP.orange, transparent: true, opacity: 0, depthWrite: false })); ffFill.position.y = 0.875; ffG.add(ffFill);
  const ffEdges = new THREE.LineSegments(new THREE.EdgesGeometry(ffFill.geometry), new THREE.LineDashedMaterial({ color: PP.orange, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0 })); ffEdges.position.y = 0.875; ffEdges.computeLineDistances(); ffG.add(ffEdges);

  // ---- alignment line (orange) across the window heads
  const headLine = block(2 * HW + 0.3, 0.025, 0.025, M.orange, { r: 0.004, at: V(0, WY + WH / 2 + 0.03, HD + 0.09) }); house.add(headLine);

  // ---------- prints on the table (front row) ----------
  const ZP = 2.9;
  const plan = printPlane(2.8, 2.0, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.92)'; x.lineWidth = 6; x.strokeRect(8, 8, w - 16, h - 16); x.lineWidth = 3.5;
    x.beginPath(); x.moveTo(w * 0.42, 8); x.lineTo(w * 0.42, h * 0.58); x.moveTo(8, h * 0.58); x.lineTo(w - 8, h * 0.58); x.moveTo(w * 0.7, h * 0.58); x.lineTo(w * 0.7, h - 8); x.moveTo(w * 0.42, h * 0.3); x.lineTo(w - 8, h * 0.3); x.stroke();
    x.strokeStyle = 'rgba(14,36,64,1)'; x.lineWidth = 8; x.beginPath(); x.moveTo(w * 0.15, h - 8); x.lineTo(w * 0.3, h - 8); x.moveTo(w * 0.2, 8); x.lineTo(w * 0.32, 8); x.stroke();
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `500 ${Math.round(h * 0.065)}px Plex`; x.fillText('LIVING', w * 0.08, h * 0.25); x.fillText('BED', w * 0.5, h * 0.2); x.fillText('BED', w * 0.5, h * 0.48);
    x.fillText('KITCHEN', w * 0.08, h * 0.8); x.fillText('BATH', w * 0.76, h * 0.8); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('PLAN · SAMPLE', w * 0.47, h * 0.8); }, { px: 160, y: 0.004 });
  plan.position.set(-6.4, 0.004, ZP); plan.material.opacity = 0; root.add(plan);
  const sPlan = printPlane(2.6, 2.0, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.55)'; x.lineWidth = 2; x.setLineDash([10, 8]); x.strokeRect(10, 10, w - 20, h - 20); x.setLineDash([]);
    const gx = [0.14, 0.5, 0.86], gz = [0.2, 0.66]; x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 4;
    gz.forEach((z) => { x.beginPath(); x.moveTo(w * 0.14, h * z); x.lineTo(w * 0.86, h * z); x.stroke(); }); gx.forEach((g) => { x.beginPath(); x.moveTo(w * g, h * 0.2); x.lineTo(w * g, h * 0.66); x.stroke(); });
    gx.forEach((g) => gz.forEach((z) => { x.fillStyle = 'rgba(238,243,250,0.95)'; x.fillRect(w * g - 9, h * z - 9, 18, 18); x.strokeStyle = 'rgba(143,179,218,0.8)'; x.lineWidth = 2; x.setLineDash([6, 5]); x.strokeRect(w * g - 24, h * z - 24, 48, 48); x.setLineDash([]); }));
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `500 ${Math.round(h * 0.055)}px Plex`; x.fillText('STRUCTURAL · SAMPLE', w * 0.1, h * 0.84); x.font = `500 ${Math.round(h * 0.04)}px Plex`;
    x.fillText('FOOTINGS · COLUMNS · BEAMS · SLAB', w * 0.1, h * 0.92); }, { px: 160, y: 0.004 });
  sPlan.position.set(-3.1, 0.004, ZP); sPlan.material.opacity = 0; root.add(sPlan);

  // ---------- drawing stack (front row, SNAP): sample sheets with a title block ----------
  const SX0 = 6.6, SZ0 = 2.9, paperMat = std('#F3EFE6', 0.9);
  const sheets = [0, 1, 2, 3].map((i) => { const b = block(2.0, 0.025, 1.45, paperMat, { r: 0.005, at: V(SX0, 0.013 + i * 0.03, SZ0) }); b.rotation.y = [0.05, -0.04, 0.07, 0.0][i]; root.add(b); return b; });
  const topPrint = printPlane(1.92, 1.37, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.7); x.lineWidth = 3;
    x.strokeRect(w * 0.08, h * 0.12, w * 0.55, h * 0.55); x.beginPath(); x.moveTo(w * 0.08, h * 0.4); x.lineTo(w * 0.63, h * 0.4); x.moveTo(w * 0.35, h * 0.12); x.lineTo(w * 0.35, h * 0.67); x.stroke();
    x.strokeRect(w * 0.68, h * 0.12, w * 0.26, h * 0.76); [0.3, 0.48, 0.66].forEach((v) => { x.beginPath(); x.moveTo(w * 0.68, h * v); x.lineTo(w * 0.94, h * v); x.stroke(); });
    x.fillStyle = ink(0.75); x.font = `600 ${Math.round(h * 0.06)}px Plex`; x.fillText('DRAWING', w * 0.7, h * 0.22); x.font = `500 ${Math.round(h * 0.05)}px Plex`;
    x.fillText('SIGNED', w * 0.7, h * 0.41); x.fillText('DATE', w * 0.7, h * 0.59); x.fillText('REV', w * 0.7, h * 0.77);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.88); }, { px: 220, y: 0 });
  topPrint.position.set(0, 0.0165, 0); topPrint.material.opacity = 0.999; sheets[3].add(topPrint);

  // ---------- helpers ----------
  const setOpacity = (mesh, a) => { mesh.material.opacity = a; mesh.visible = a > 0.004; mesh.castShadow = a > 0.9; };
  const hotSet = (arr, hot) => arr.forEach((m) => (m.material = hot ? M.orange : m.userData.calm));
  const winU = (t) => ease(prog(t, T.line, 0.8));
  const shadeU = (t) => easeOut(prog(t, T.sun, 0.9));
  const explodeU = (t) => prog(t, T.s14 + 0.5, 1.5) * (1 - prog(t, T.key, 1.2));
  const cageU = (t) => ease(prog(t, T.steel - 0.1, 0.9)) * (1 - ease(prog(t, T.key - 0.4, 0.8)));
  const skinA = (t) => { let a = lerp(1, 0.12, ease(prog(t, T.s14, 0.8))); a = lerp(a, 0.38, ease(prog(t, T.key, 0.8))); return lerp(a, 1, ease(prog(t, at('S13_25'), 0.9))); };
  const fixU = (t) => ease(prog(t, T.together - 0.2, 1.0));
  const clashOut = (t) => 1 - ease(prog(t, at('S13_25'), 0.6));
  const colX = (t) => lerp(-0.85, -1.4, fixU(t)), beamY = (t) => lerp(1.25, 1.74, fixU(t));

  function update(t) {
    root.visible = t >= from;
    if (!root.visible) return;
    // prints
    plan.material.opacity = 0.95 * ease(prog(t, from + 0.3, 0.8));
    sPlan.material.opacity = 0.95 * ease(prog(t, T.eng, 0.8)); sPlan.visible = sPlan.material.opacity > 0.004;
    // house rises on "a house"
    const hu = prog(t, T.house - 0.1, 0.9); house.visible = hu > 0; house.scale.set(1, Math.max(0.001, easeOut(hu)), 1);
    // skin opacity (ghost while the structure is shown)
    const sa = skinA(t);
    skinMeshes.forEach((m) => { m.material = m.userData.calm; setOpacity(m, sa * m.userData.base); });
    // windows: scattered → snap onto the head line
    const wu = winU(t);
    wins.forEach((g, i) => { const o = WINS[i]; g.position.set(o.x + o.dx * (1 - wu), WY + o.dy * (1 - wu), HD);
      g.scale.set(lerp(o.sx, 1, wu), lerp(o.sy, 1, wu), 1); });
    { const a = vis(t, T.line - 0.15, T.sun, 0.3, 0.3); headLine.visible = a > 0.01; headLine.scale.set(Math.max(0.001, ease(prog(t, T.line - 0.15, 0.6))), 1, 1); }
    // sunshades slide out (orange while named)
    const su = shadeU(t); shades.forEach((g) => { g.visible = su > 0.002; g.scale.z = Math.max(0.001, su); });
    if (t >= T.sun && t < T.colour) shades.forEach((g) => hotSet([g.children[0]], true));
    // colour patchwork → one main colour + one material band
    { const pa = 1 - ease(prog(t, T.colour, 0.9)); patches.forEach((m) => setOpacity(m, pa * sa)); const ba = ease(prog(t, T.mats, 0.7)); setOpacity(band, ba * sa); }
    // drip edge (teal fix → calm) + streak (mistake) + drops
    drip.visible = t >= T.drip; drip.scale.x = Math.max(0.001, ease(prog(t, T.drip, 0.5))); drip.material = t < T.s14 ? tealMat : dripCalm; dripCalm.opacity = sa; drip.castShadow = sa > 0.9;
    { const grow = ease(prog(t, T.climate, 1.6)), fadeS = 1 - ease(prog(t, T.stops + 0.2, 1.0)); streakMat.opacity = 0.75 * grow * fadeS * sa; streaks.forEach((m) => { m.visible = streakMat.opacity > 0.01; m.scale.y = Math.max(0.001, grow * 0.95); }); }
    { const ra = vis(t, T.stops, tl.end('S13_12') + 0.6, 0.3, 0.5); dropMat.opacity = 0.85 * ra; const lipZ = HD + 0.45 * su - 0.04;
      drops.forEach((d) => { const [x, ph, sp] = d.userData.p; d.visible = ra > 0.01; const fall = (((t * sp + ph) % 1) + 1) % 1; d.position.set(x, 1.6 - fall * 1.6, lipZ); }); }
    // structure: explode along Y, each layer orange on its word
    const eu = explodeU(t); explode([footG, colG, beamG, slabG], { axis: 'y', gap: GAP, u: eu });
    hotSet(footM, t >= T.foot && t < T.cols); hotSet(colM, t >= T.cols && t < T.beams); hotSet(beamM, t >= T.beams && t < T.slabs); hotSet(slabM, t >= T.slabs && t < T.steel);
    { const cu = cageU(t); cage.position.z = 1.0 * cu; cageM.forEach((m) => (m.material = t >= T.steel && t < T.mix ? M.orange : steelMat)); }
    { const ga = ease(eu) * 0.45; guideMat.opacity = ga; guides.visible = ga > 0.01; }
    // clashes: red on their words, teal + moved on "together", gone with the next beat
    { const co = clashOut(t); const u1 = prog(t, T.col, 0.55); clashCol.visible = u1 > 0 && co > 0.01; snap(clashCol, Math.min(1, u1), { drop: 0.7, settle: 0.02 });
      clashCol.position.x = colX(t); clashCol.scale.set(co, Math.max(0.001, co), co); clashCol.material = fixU(t) > 0.5 ? tealMat : redMat;
      const u2 = prog(t, T.beam, 0.55); clashBeam.visible = u2 > 0 && co > 0.01; clashBeam.position.set(1.0, beamY(t) + 0.7 * (1 - easeOut(Math.min(1, u2 / 0.82))), HD);
      clashBeam.scale.set(Math.max(0.001, co), Math.max(0.001, co), Math.max(0.001, co)); clashBeam.material = fixU(t) > 0.5 ? tealMat : redMat; }
    // future floor ghost
    { const fa = vis(t, T.floor - 0.1, at('S13_27'), 0.6, 0.6); ffFill.material.opacity = 0.045 * fa; ffEdges.material.opacity = 0.95 * fa; ffG.visible = fa > 0.01; ffG.scale.set(1, Math.max(0.001, ease(prog(t, T.floor - 0.1, 0.8))), 1); }
    // drawing stack snaps down
    sheets.forEach((b, i) => { const u = prog(t, at('S13_27') + 0.2 + i * 0.16, 0.5); b.visible = u > 0; snap(b, Math.max(0, u), { drop: 0.9, settle: 0.008 }); });
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader;
    // S13_1–3: plan, then the two sets (orange passes from elevation to structural)
    L(V(X - 6.4 + 0.6, 0.02, ZP - 0.5), { dx: -40, dy: -130 }, 'PLAN · ROOMS FROM ABOVE', { side: -1 }, vis(t, T.plan + 0.2, T.e4, 0.3, 0.4));
    { const a1 = vis(t, T.elev, T.e4 + 0.2, 0.3, 0.4), a2 = vis(t, T.struct, T.e4 + 0.2, 0.3, 0.4);
      L(hp(-1.5, 1.2, HD + 0.05), { dx: -60, dy: -160 }, 'ELEVATION', { side: -1, hot: t < T.struct, sub: 'HOW IT LOOKS' }, a1);
      L(hp(1.8, TOP + SL, HD + 0.15), { dx: 80, dy: -150 }, 'STRUCTURAL', { side: 1, hot: t >= T.struct, sub: 'HOW IT STANDS' }, a2); }
    // S13_4–9: elevation callouts
    L(hp(-2.2, 0.55, HD + 0.05), { dx: -40, dy: -260 }, 'FRONT', { side: -1 }, vis(t, T.front + 0.15, T.simple, 0.3, 0.4));
    L(hp(HW + 0.02, 1.4, 0.8), { dx: 30, dy: -200 }, 'SIDES', { side: 1 }, vis(t, T.sides + 0.15, T.simple, 0.3, 0.4));
    L(hp(HW + 0.1, WY + WH / 2 + 0.03, HD + 0.09), { dx: -40, dy: -230 }, 'WINDOWS LINE UP', { side: -1 }, vis(t, T.line + 0.5, T.sun, 0.3, 0.3));
    L(hp(1.0, 1.7, HD + 0.4), { dx: -60, dy: -240 }, 'SUNSHADE', { side: -1, sub: 'SUN OFF THE GLASS · RAIN OFF THE WALL' }, vis(t, T.sun + 0.5, T.colour, 0.3, 0.3));
    L(hp(-0.4, 1.5, HD + 0.02), { dx: -70, dy: -230 }, 'ONE MAIN COLOUR', { side: -1 }, vis(t, T.colour + 0.6, T.climate, 0.3, 0.4));
    L(hp(1.9, 0.56, HD + 0.02), { dx: -80, dy: 110 }, 'ONE OR TWO MATERIALS', { side: -1 }, vis(t, T.mats + 0.5, T.climate, 0.3, 0.4));
    // S13_10–13: the drip detail (red streak = mistake, teal drip edge = fix)
    { const a = vis(t, T.climate + 0.9, T.stops + 0.6, 0.3, 0.4); if (a > 0) { const q = env.proj(hp(1.45, 1.15, HD + 0.02)); L(q, { dx: 90, dy: -40 }, 'WATER RUNS BACK · STREAKS', { side: 1, color: COL.red }, a); env.cross(q[0] - 2, q[1] + 60, 14, a, COL.red); } }
    { const a = vis(t, T.drip + 0.35, tl.end('S13_12') + 0.3, 0.3, 0.4); if (a > 0) { const q = env.proj(hp(0.62, 1.645, HD + 0.385)); L(q, { dx: -90, dy: -110 }, 'DRIP EDGE', { side: -1, color: COL.teal, sub: 'WATER FALLS CLEAR' }, a); } }
    L(hp(2.05, WY, HD + 0.06), { dx: -60, dy: -190 }, 'UNDER SHADE · STAYS CLEANER', { side: -1 }, vis(t, T.shade + 0.2, at('S13_13'), 0.3, 0.3));
    L(hp(1.0, 1.75, HD + 0.3), { dx: -80, dy: -240 }, 'ARCHITECT · SHOW IT ON THE DRAWING', { side: -1, color: COL.teal }, vis(t, T.ask, at('S13_14'), 0.3, 0.3));
    // S13_14–18: exploded structure callouts
    const eu = ease(explodeU(t));
    L(V(X - 3.1 - 0.9, 0.02, ZP - 0.6), { dx: -40, dy: -110 }, 'FROM YOUR STRUCTURAL ENGINEER', { side: -1, color: COL.teal }, vis(t, T.eng + 0.3, T.foot, 0.3, 0.3));
    const lay = [[T.foot, 'FOOTINGS', hp(0, 0.12, 1.39 + 0.3), 0], [T.cols, 'COLUMNS', hp(2.69, 1.5, -1.39), 1], [T.beams, 'BEAMS', hp(HW - 0.1, 1.95, -0.5), 2], [T.slabs, 'SLAB', hp(HW + 0.15, TOP + SL / 2, -0.9), 3]];
    lay.forEach(([t0, s, p, i], k) => { const a = vis(t, t0 + 0.2, at('S13_18') - 0.2, 0.3, 0.4); if (a <= 0) return; p = p.clone(); p.y += i * GAP * eu;
      const t1 = k < 3 ? lay[k + 1][0] : T.steel; L(p, k ? { dx: 150 + k * 10, dy: -40 - k * 14 } : { dx: 360, dy: -150 }, s, { side: 1, num: k + 1, hot: t >= t0 && t < t1 }, a); });
    { const a = vis(t, T.sizes + 0.2, at('S13_18') - 0.2, 0.3, 0.4); if (a > 0) { const p = hp(2.69, 1.4 + GAP * eu, 1.39 + cageU(t)); L(p, [1440, 850], 'SIZES + STEEL', { side: 1, sub: 'AS DRAWN BY YOUR ENGINEER' }, a); } }
    L(hp(0.6, TOP + SL + 3 * GAP * eu, -1.2), { dx: 60, dy: -90 }, 'CONCRETE MIX · NOTED', { side: 1 }, vis(t, T.mix + 0.1, at('S13_18') - 0.2, 0.3, 0.4));
    L(V(X - 3.1 + 0.8, 0.02, ZP - 0.2), { dx: 80, dy: -120 }, 'THE RULEBOOK ON SITE', { side: 1 }, vis(t, at('S13_18') + 0.8, T.key - 0.9, 0.3, 0.4));
    // S13_19–24: the key check (clashes red, fix teal)
    L(hp(-HW + 0.1, 1.5, HD), { dx: -70, dy: -170 }, "ARCHITECT'S PLAN", { side: -1, sub: 'MUST MATCH' }, vis(t, T.match - 0.6, T.col, 0.3, 0.3));
    L(hp(HW - 0.1, TOP, HD - 0.1), { dx: 80, dy: -150 }, 'STRUCTURAL DRAWINGS', { side: 1, sub: 'MUST MATCH' }, vis(t, T.match - 0.4, T.col, 0.3, 0.3));
    { const a = vis(t, T.door, T.together + 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(hp(colX(t), 1.0, HD + 0.06)); L(q, { dx: -60, dy: -170 }, 'COLUMN IN THE DOORWAY', { side: -1, color: COL.red }, a); env.cross(q[0], q[1] + 40, 14, a, COL.red); } }
    { const a = vis(t, T.win, T.together + 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(hp(1.4, beamY(t), HD + 0.05)); L(q, { dx: 30, dy: -150 }, 'BEAM ACROSS A WINDOW', { side: 1, color: COL.red }, a); env.cross(q[0] - 40, q[1] + 30, 14, a, COL.red); } }
    env.chip('FOUND ON SITE · COSTS THE MOST', 1180, 300, { kind: 'red', a: vis(t, T.site, T.meet, 0.3, 0.4), size: 18 });
    { const a = vis(t, T.meet, at('S13_25'), 0.3, 0.4); env.chip('ARCHITECT + ENGINEER · ONE MEETING', 1180, 300, { kind: 'teal', a, size: 18 });
      const k = ease(prog(t, T.together + 0.8, 0.5)) * a; if (k > 0) { const q1 = env.proj(hp(-1.4, 1.2, HD + 0.1)), q2 = env.proj(hp(1.0, 1.95, HD + 0.1)); env.tick(q1[0], q1[1] - 50, 18, k, COL.teal); env.tick(q2[0], q2[1] - 40, 18, k, COL.teal); } }
    // S13_25–26: future floor
    L(hp(-HW, TOP + SL + 1.75, HD), { dx: -60, dy: -90 }, 'FUTURE FLOOR?', { side: -1, hot: true }, vis(t, T.floor + 0.3, at('S13_27'), 0.3, 0.4));
    L(hp(HW, TOP + SL + 0.9, HD), [1600, 300], 'TELL YOUR ENGINEER NOW', { side: -1, color: COL.teal, sub: 'DESIGNED FOR IT FROM THE START' }, vis(t, T.engNow, at('S13_27'), 0.3, 0.4));
    // S13_27–28: the drawing set on site
    { const top = V(X + SX0 - 0.6, 0.15, SZ0 - 0.4); L(top, { dx: -80, dy: -150 }, 'PRINTED · SIGNED', { side: -1, sub: 'EVERY DRAWING, ON SITE' }, vis(t, T.signed + 0.1, T.next + 0.4, 0.3, 0.4));
      const q = env.proj(V(X + SX0 + 0.7, 0.15, SZ0 - 0.1)); env.chip('DATE · REV', q[0] + 40, q[1] - 110, { kind: 'orange', a: vis(t, T.date, T.next + 0.4, 0.3, 0.4), size: 20 });
      const a3 = vis(t, T.latest, T.next + 0.4, 0.3, 0.4); if (a3 > 0) { env.chip('LATEST VERSION', q[0] + 40, q[1] - 56, { kind: 'teal', a: a3, size: 18 }); } }
  }

  return {
    from, to, update, draw,
    verbs: ['EXPLODE', 'SNAP', 'PRINT'],
    keys: [
      K(from, 13, { dx: -1.8, fy: 0.6, fz: 0.2, yaw: -22, pitch: 33, dist: 30, tx: 1190, ty: 580 }),
      K(T.plan, 13, { dx: -6.0, fy: 0.0, fz: ZP - 0.1, yaw: -16, pitch: 50, dist: 15, tx: 1190, ty: 560 }),
      K(T.house, 13, { dx: -1.6, fy: 0.7, fz: 0.0, yaw: -22, pitch: 31, dist: 26, tx: 1190, ty: 590 }),
      K(T.e4, 13, { dx: HX + 0.1, fy: 1.25, fz: HZ + 1.5, yaw: -6, pitch: 9, dist: 12.5, tx: 1190, ty: 560 }),
      K(T.line, 13, { dx: HX + 0.2, fy: 1.25, fz: HZ + 1.5, yaw: -6, pitch: 9, dist: 11.2, tx: 1190, ty: 560 }),
      K(T.colour, 13, { dx: HX + 0.1, fy: 1.2, fz: HZ + 1.5, yaw: -10, pitch: 11, dist: 12.5, tx: 1190, ty: 560 }),
      K(T.climate, 13, { dx: HX + 1.0, fy: 1.3, fz: HZ + 1.9, yaw: -26, pitch: 8, dist: 7.6, tx: 1280, ty: 540 }),
      K(at('S13_12'), 13, { dx: HX + 1.4, fy: 1.3, fz: HZ + 1.7, yaw: -24, pitch: 9, dist: 9.2, tx: 1260, ty: 550 }),
      K(at('S13_13'), 13, { dx: HX + 0.1, fy: 1.2, fz: HZ + 1.5, yaw: -12, pitch: 12, dist: 13, tx: 1190, ty: 560 }),
      K(at('S13_14'), 13, { dx: HX - 0.5, fy: 1.9, fz: HZ, yaw: -28, pitch: 24, dist: 21, tx: 1190, ty: 600 }),
      K(T.eng, 13, { dx: HX - 2.2, fy: 1.4, fz: HZ + 2.0, yaw: -24, pitch: 31, dist: 24, tx: 1190, ty: 590 }),
      K(T.foot - 0.3, 13, { dx: HX, fy: 2.1, fz: HZ, yaw: -28, pitch: 22, dist: 24.5, tx: 1240, ty: 560 }),
      K(T.steel - 1.4, 13, { dx: HX, fy: 2.1, fz: HZ, yaw: -28, pitch: 22, dist: 24, tx: 1240, ty: 560 }),
      K(T.steel - 0.2, 13, { dx: HX + 1.3, fy: 1.7, fz: HZ + 0.9, yaw: -26, pitch: 20, dist: 15.5, tx: 1190, ty: 600 }),
      K(T.mix, 13, { dx: HX, fy: 2.2, fz: HZ, yaw: -28, pitch: 24, dist: 24, tx: 1240, ty: 560 }),
      K(at('S13_18') - 0.4, 13, { dx: HX, fy: 2.2, fz: HZ, yaw: -28, pitch: 24, dist: 23.6, tx: 1240, ty: 560 }),
      K(at('S13_18') + 1.0, 13, { dx: HX - 2.8, fy: 0.9, fz: HZ + 2.6, yaw: -24, pitch: 38, dist: 24, tx: 1190, ty: 590 }),
      K(T.key - 1.3, 13, { dx: HX - 2.8, fy: 0.9, fz: HZ + 2.6, yaw: -24, pitch: 38, dist: 23.6, tx: 1190, ty: 590 }),
      K(T.key, 13, { dx: HX, fy: 1.1, fz: HZ + 0.5, yaw: -22, pitch: 20, dist: 16, tx: 1190, ty: 590 }),
      K(T.col - 0.2, 13, { dx: HX - 0.3, fy: 1.1, fz: HZ + 1.2, yaw: -14, pitch: 14, dist: 12.5, tx: 1190, ty: 580 }),
      K(T.most, 13, { dx: HX, fy: 1.1, fz: HZ + 0.8, yaw: -18, pitch: 18, dist: 15, tx: 1190, ty: 590 }),
      K(T.together + 1.5, 13, { dx: HX, fy: 1.1, fz: HZ + 0.8, yaw: -18, pitch: 18, dist: 14.5, tx: 1190, ty: 590 }),
      K(T.floor - 0.4, 13, { dx: HX, fy: 2.2, fz: HZ, yaw: -24, pitch: 22, dist: 21, tx: 1220, ty: 600 }),
      K(at('S13_27') - 0.5, 13, { dx: HX, fy: 2.2, fz: HZ, yaw: -24, pitch: 22, dist: 20.4, tx: 1220, ty: 600 }),
      K(at('S13_27') + 1.0, 13, { dx: SX0 - 0.3, fy: 0.2, fz: SZ0 - 0.2, yaw: -16, pitch: 56, dist: 11.8, tx: 1180, ty: 560 }),
      K(T.latest, 13, { dx: SX0 - 0.3, fy: 0.2, fz: SZ0 - 0.2, yaw: -16, pitch: 56, dist: 11.2, tx: 1180, ty: 560 }),
      K(T.next, 13, { dx: 7.5, fy: 0.7, fz: -0.6, yaw: -22, pitch: 30, dist: 28, tx: 1190, ty: 580 }),
    ],
    heads: [
      [from, 'More than one *plan*.', 'The plan shows the rooms from above. A house needs more drawings.'],
      [T.elev - 0.2, 'Elevation and *structure*.', 'Two sets matter a lot at this stage.'],
      [at('S13_4'), 'The *elevation*: the outside.', 'The front, and often the sides.'],
      [at('S13_6'), 'Keep it *simple*.', 'Windows line up. Sunshades over the glass. One main colour, one or two materials.'],
      [at('S13_10'), 'Details that shed *rain*.', 'A drip edge under a projection keeps streaks off the wall.'],
      [at('S13_14'), 'Now the *structure*.', 'Drawn by your structural engineer.'],
      [T.foot - 0.2, 'What holds it *up*.', 'Footings, columns, beams and slabs, with sizes and the steel inside.'],
      [at('S13_18'), 'The rulebook on *site*.'],
      [at('S13_19'), 'The key *check*.', "The architect's plan and the structural drawings must match."],
      [at('S13_21'), 'Spot the *clash*.', 'Found on site, these cost the most to fix.'],
      [at('S13_24'), 'One meeting, both *sets*.', 'The architect and the engineer go through them together.'],
      [at('S13_25'), 'Plan the *future* floor.', 'Tell your engineer now. Design for it from the start.'],
      [at('S13_27'), 'Signed, dated, *latest*.', 'A printed, signed copy of every drawing on site.'],
      [at('S13_29'), 'Next: plan *approval*.'],
    ],
    figs: [
      [from, 'Plan, elevation and structure · sample drawings · not to scale'],
      [at('S13_4'), 'Front elevation · windows, sunshades, one colour · not to scale'],
      [at('S13_10'), 'Drip edge under a projection · not to scale'],
      [at('S13_14'), 'Structure exploded: footings, columns, beams, slab · not to scale'],
      [at('S13_19'), 'Plan vs structure: two clashes, one fix · not to scale'],
      [at('S13_25'), 'A future floor is designed in from the start · not to scale'],
      [at('S13_27'), 'The drawing set on site · sample sheets'],
    ],
    notes: [
      [at('S13_10') + 0.4, at('S13_14'), '[CONFIRM DRIP EDGE + SHADING DETAILS WITH YOUR ARCHITECT / ENGINEER]'],
      [at('S13_15') + 0.4, at('S13_19'), '[WHAT YOUR DRAWINGS SHOW · CONFIRM WITH YOUR ENGINEER]'],
      [at('S13_25') + 0.4, at('S13_27'), '[CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['elevation', 'structural', 'simple', 'drip', 'footings', 'columns', 'beams', 'slabs', 'rulebook', 'match', 'together', 'floor', 'signed', 'approved'],
  };
}
