// S39 · Interior and exterior paint (lead verb TRAVEL, support CUT + PRINT). Script: scripts/M01/part_8.md § S39.
// Station 39 = the paint line: a freshly plastered test wall (left) → a wall sample rides the printed track through three coat
// gates (primer → putty / filler → finish coats), its trailing end cut open so the layers read as hatched steps (CUT) →
// a sample quote printed on the table (PRINT) → the house (right): roof lifted for the rooms inside, then the outside.
// Beats (on the narrator's word via env.tl):
//   S39_1–2   wide hold on the line; paint goes on last
//   S39_3–5   the test wall gets an orange frame: paint starts with the wall · dry / clean / sound chips
//   S39_6–8   fresh plaster darkens (damp), moisture specks + a blank meter-style icon · a paint skin slides on and blisters (red)
//             · the skin goes, the plaster dries, teal "wait until dry · ask your engineer / painter"
//   S39_9–11  chalk-marked crack + hollow patches fill teal · a second crack is painted over, then shows through in red
//   S39_12–16 the wall sample TRAVELs the track; each gate lights orange in turn and lays its coat: primer, putty / filler
//             (sometimes), finish coat 1, finish coat 2 (layers exaggerated, stepped at the cut end)
//   S39_17–18 a sample quote prints on the table: which primer, how many coats → teal ticks "in writing"
//   S39_19–22 roof lifts off; living / kids' / kitchen linings light orange one by one "wipeable"; guest ceiling plate in calm grey
//   S39_23–27 roof drops back; sun arc, rain and dust over the house · red "interior paint outside" · exterior paint skins on (teal)
//             · parapet, sunshades, sills and wall base pulse orange: where water sits or runs, those fail first
//   S39_28–30 a calendar strip prints in front (no months, no dates): dry spell → paint (teal), rains → wait · red monsoon peeling
//   S39_31–33 a sample colour note card prints with an orange frame; teal tick: touch-ups easy
//   S39_34    the camera glides on toward the boundary (S40)
// After `to`: test wall (clean), coated sample on its cart, gates and the painted house with its roof stay; skins, specks, rain,
// prints, frames and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, wallWithOpenings, printPlane, printText, printLine, flowLine, snap, ease, easeOut, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), wheelMat = std('#2B3542', 0.7);
  // true paint colours (no brands): primer near-white, putty off-white, two finish coats warm cream / sand; exterior a deeper sand
  const primerMat = std('#EEEBE4', 0.92), puttyMat = std('#E2DCD0', 0.96), coat1Mat = std('#E6D2AE', 0.7), coat2Mat = std('#DCC398', 0.68);
  const extMat = std('#D3B98F', 0.75), inMat = std('#E9DBC0', 0.72), ceilMat = std('#BDB3A4', 0.9);
  const plasterMat = std(PP.mortar, 0.9); const DRY = new THREE.Color(PP.mortar), DAMP = new THREE.Color('#8F897E');
  const meterScreen = std('#C9D2DA', 0.4); const SCR0 = new THREE.Color('#C9D2DA'), SCR1 = new THREE.Color('#2BB3A8');
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.2, transparent: true, opacity: 0 });
  const rainMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const dustMat = new THREE.MeshStandardMaterial({ color: '#B59B78', roughness: 1, transparent: true, opacity: 0 });
  const sunMat = new THREE.MeshBasicMaterial({ color: '#FFE3A3', transparent: true, opacity: 0 });
  const oPulse = M.orange.clone(); oPulse.transparent = true; oPulse.opacity = 0; oPulse.depthWrite = false;
  const grow = (o, u, axis = 'xyz') => { o.visible = u > 0.001; const s = Math.max(0.001, easeOut(u)); if (axis === 'y') o.scale.set(1, s, 1); else if (axis === 'x') o.scale.set(s, 1, 1); else o.scale.setScalar(s); };
  const op = (mesh, a) => { mesh.visible = a > 0.003; mesh.material.opacity = a; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };
  const ink = (a) => `rgba(21,21,21,${a})`;
  const vplane = (w, h, draw, px = 200) => { const p = printPlane(w, h, draw, { px }); p.rotation.set(0, 0, 0); p.material.opacity = 0; return p; };   // a print standing on a wall face (faces +z)

  // ---------- layout (x offsets from X) ----------
  const PW = -8.0, ZW = -2.2;                    // test wall
  const G = [-3.2, -1.0, 1.2], C0 = -5.0, C1 = 3.0;   // coat gates on the track, cart start / end
  const HX = 7.0, HZ = -2.3;                     // house
  const tm = {
    wall: at('S39_3', 'wall'), dry: at('S39_5', 'dry'), clean: at('S39_5', 'clean'), sound: at('S39_5', 'sound'),
    damp: at('S39_6', 'moisture'), trap: at('S39_7', 'trap'), ready: at('S39_8', 'ready'), ask: at('S39_8'),
    cracks: at('S39_9', 'cracks'), hollow: at('S39_9', 'hollow'), hide: at('S39_10', 'hide'), notfix: at('S39_11', 'not'),
    layers: at('S39_12', 'layers'), three: at('S39_13', 'three'), primer: at('S39_14', 'primer'), putty: at('S39_15', 'putty'), finish: at('S39_16', 'finish'), coats: at('S39_16', 'coats'),
    q1: at('S39_17', 'primer'), q2: at('S39_17', 'coats'), written: at('S39_18', 'written'),
    inside: at('S39_19'), living: at('S39_20', 'living'), kids: at('S39_20', 'rooms', 1), kitchen: at('S39_20', 'kitchen'), cleaned: at('S39_21', 'cleaned'), guest: at('S39_22', 'guest'),
    outside: at('S39_23'), sun: at('S39_24', 'sun'), rain: at('S39_24', 'rain'), dust: at('S39_24', 'dust'), extp: at('S39_25', 'exterior'), intp: at('S39_25', 'interior'),
    spots: at('S39_26', 'look'), parapets: at('S39_26', 'parapets'), sunshades: at('S39_26', 'sunshades'), sills: at('S39_26', 'sills'), bottom: at('S39_26', 'bottom'), fail: at('S39_27', 'fail'),
    timing: at('S39_28'), dryspell: at('S39_29', 'dry'), rains: at('S39_29', 'rains'), monsoon: at('S39_30', 'monsoon'), peeling: at('S39_30', 'peeling'),
    tip: at('S39_31'), names: at('S39_32', 'colour'), product: at('S39_32', 'product'), touch: at('S39_33'), next: at('S39_34'),
  };

  // ---------- test wall: brick core + fresh plaster face ----------
  const pw = new THREE.Group(); pw.position.set(PW, 0, ZW); root.add(pw);
  pw.add(span(-1.6, 1.6, 0, 0.08, -0.3, 0.3, MAT.concrete, 0.015));                  // footing strip
  pw.add(span(-1.5, 1.5, 0.08, 2.0, -0.12, 0.12, MAT.brick, 0.015));
  const plaster = span(-1.5, 1.5, 0.08, 2.0, 0.12, 0.16, plasterMat, 0.01); pw.add(plaster);
  const ZF = 0.165;                                                                    // plaster face (prints sit just in front)
  // orange frame on the wall face (the idea: paint starts with the wall)
  const frame = new THREE.Group(); [[-1.5, 1.5, 0.08, 0.13], [-1.5, 1.5, 1.95, 2.0], [-1.5, -1.45, 0.08, 2.0], [1.45, 1.5, 0.08, 2.0]].forEach(([a, b, c, d]) => frame.add(span(a, b, c, d, 0.17, 0.2, M.orange, 0.005))); pw.add(frame);
  // moisture specks drifting out of the fresh plaster
  const specks = []; { const r = rng(39); for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), waterMat); m.userData.p = [lerp(-1.3, 1.3, r()), lerp(0.25, 1.85, r()), r(), 0.5 + r() * 0.5]; pw.add(m); specks.push(m); } }
  // meter-style icon (no reading): a dark body with a blank screen, pressed to the plaster
  const meter = new THREE.Group(); meter.add(block(0.26, 0.42, 0.08, wheelMat, { r: 0.02, at: V(0, 0, 0) }), block(0.18, 0.14, 0.012, meterScreen, { r: 0.004, at: V(0, 0.08, 0.046) }), block(0.05, 0.08, 0.05, steelMat, { r: 0.01, at: V(-0.06, -0.24, -0.03) }), block(0.05, 0.08, 0.05, steelMat, { r: 0.01, at: V(0.06, -0.24, -0.03) }));
  meter.position.set(0.85, 1.15, 0.27); pw.add(meter);
  // a paint skin that goes on too early (whole face) + blisters
  const skinA = span(-1.48, 1.48, 0.1, 1.98, 0.175, 0.187, inMat, 0.004); pw.add(skinA);
  const blisters = [[-0.9, 1.4], [-0.2, 0.75], [0.45, 1.55], [1.0, 0.6], [-0.55, 0.45]].map(([x, y]) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), inMat); b.rotation.x = Math.PI / 2; b.position.set(x, y, 0.187); pw.add(b); return b; });
  // crack A + two hollow patches (chalk marks), their teal fills; crack C (the one painted over) and its red show-through
  const crackPath = (x, w, h, pts, color, lw) => { x.strokeStyle = color; x.lineWidth = lw; x.lineCap = x.lineJoin = 'round'; x.beginPath(); pts.forEach(([u, v], i) => (i ? x.lineTo(u * w, v * h) : x.moveTo(u * w, v * h))); x.stroke(); };
  const CA = [[0.12, 0.18], [0.17, 0.3], [0.14, 0.42], [0.21, 0.55], [0.18, 0.68], [0.24, 0.8]];
  const PATCH = [[0.42, 0.33, 0.07], [0.58, 0.66, 0.06]];
  const CC = [[0.8, 0.15], [0.76, 0.3], [0.83, 0.44], [0.78, 0.6], [0.85, 0.74], [0.81, 0.86]];
  const marks = vplane(2.96, 1.9, (x, w, h) => { crackPath(x, w, h, CA, 'rgba(48,40,32,0.95)', 5);
    x.setLineDash([10, 8]); x.strokeStyle = 'rgba(238,243,250,0.95)'; x.lineWidth = 4; PATCH.forEach(([u, v, r]) => { x.beginPath(); x.arc(u * w, v * h, r * w, 0, 7); x.stroke(); }); x.setLineDash([]); });
  marks.position.set(0, 1.04, ZF + 0.003); pw.add(marks);
  const fills = vplane(2.96, 1.9, (x, w, h) => { crackPath(x, w, h, CA, 'rgba(43,179,168,0.95)', 9); x.fillStyle = 'rgba(43,179,168,0.55)'; PATCH.forEach(([u, v, r]) => { x.beginPath(); x.arc(u * w, v * h, r * w * 0.92, 0, 7); x.fill(); }); });
  fills.position.set(0, 1.04, ZF + 0.006); pw.add(fills);
  const crackC = vplane(2.96, 1.9, (x, w, h) => crackPath(x, w, h, CC, 'rgba(48,40,32,0.95)', 5)); crackC.position.set(0, 1.04, ZF + 0.004); pw.add(crackC);
  const skinB = span(0.62, 1.46, 0.1, 1.98, 0.178, 0.19, inMat, 0.004); pw.add(skinB);
  const crackR = vplane(2.96, 1.9, (x, w, h) => crackPath(x, w, h, CC, 'rgba(217,58,43,1)', 7)); crackR.position.set(0, 1.04, 0.197); pw.add(crackR);

  // ---------- coat gates over the track ----------
  const gates = G.map((gx) => { const g = new THREE.Group(); g.position.set(gx, 0, 0); root.add(g);
    g.add(span(-0.08, 0.08, 0, 1.75, -0.82, -0.66, MAT.model, 0.02), span(-0.08, 0.08, 0, 1.75, 0.66, 0.82, MAT.model, 0.02));
    const beam = span(-0.1, 0.1, 1.75, 1.9, -0.84, 0.84, MAT.model, 0.02); g.add(beam); g.userData.beam = beam; return g; });
  const gateLabel = ['1 · PRIMER', '2 · PUTTY / FILLER', '3 · FINISH COATS'].map((s, i) => { const p = printText(s, { size: 0.2, weight: 600, spacing: 0.12, color: PAL.ink }); const k = Math.min(1, 1.9 / p.userData.w); p.scale.set(k, k, 1); p.position.set(G[i], 0.005, 1.3); p.material.opacity = 0; root.add(p); return p; });

  // ---------- the wall sample on its cart (TRAVEL) — layers stepped at the trailing (cut) end ----------
  const cart = new THREE.Group(); root.add(cart);
  cart.add(span(-0.75, 0.75, 0.07, 0.14, -0.34, 0.34, timberMat, 0.015));
  [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 18), wheelMat); w.rotation.x = Math.PI / 2; w.position.set(x, 0.07, z); cart.add(w); });
  const SY0 = 0.14, SY1 = 1.14, SX0 = -0.62, SX1 = 0.62;
  cart.add(span(SX0, SX1, SY0, SY1, -0.24, -0.08, MAT.brick, 0.01));                   // brick
  cart.add(span(SX0, SX1, SY0, SY1, -0.08, -0.04, MAT.mortar, 0.008));                 // plaster
  cart.add(span(SX0 - 0.012, SX0 - 0.002, SY0, SY1, -0.24, -0.08, MAT.brickCut, 0.001)); // hatched cut caps (CUT)
  cart.add(span(SX0 - 0.012, SX0 - 0.002, SY0, SY1, -0.08, -0.04, MAT.pccCut, 0.001));
  const layer = (k, mat) => { const z0 = -0.04 + 0.006 + k * 0.034; const piv = new THREE.Group(); piv.position.set(0, SY1, 0); cart.add(piv);
    const m = span(SX0 + 0.14 * (k + 1), SX1, -(SY1 - SY0), 0, z0, z0 + 0.026, mat, 0.004); piv.add(m); return piv; };
  const layers = [layer(0, primerMat), layer(1, puttyMat), layer(2, coat1Mat), layer(3, coat2Mat)];
  const layerT = [tm.primer, tm.putty, tm.finish, tm.coats + 0.45];
  const cartStops = [[tm.layers, C0], [tm.primer - 0.5, G[0]], [tm.putty - 0.5, G[1]], [tm.finish - 0.5, G[2]], [tm.coats + 1.0, C1]];

  // ---------- sample quote printed on the table (PRINT) ----------
  const QX = 3.4, QZ = 2.0, QW = 1.9, QH = 1.25;
  const QROWS = ['PRIMER', 'PUTTY / FILLER', 'FINISH COATS · HOW MANY', 'PRODUCT'];
  const quote = printPlane(QW, QH, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText('PAINT QUOTE', w * 0.07, h * 0.14);
    x.font = `500 ${Math.round(h * 0.06)}px Plex`; QROWS.forEach((s, i) => { const y = h * (0.3 + i * 0.15); x.fillStyle = ink(0.75); x.fillText(s, w * 0.07, y); x.fillStyle = ink(0.25); x.fillRect(w * 0.55, y + 2, w * 0.36, 3); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.94); }, { px: 260, y: 0.005 });
  quote.position.set(QX, 0.005, QZ); quote.material.opacity = 0; root.add(quote);
  const qRow = (i) => V(X + QX + QW * (0.55 + 0.36 - 0.5) + 0.06, 0.01, QZ - QH / 2 + QH * (0.3 + i * 0.15) - 0.02);

  // ---------- the house ----------
  const hs = new THREE.Group(); hs.position.set(HX, 0, HZ); root.add(hs);
  const PH = 0.25, WH = 1.3, WT = PH + WH;
  hs.add(span(-1.85, 1.85, 0, 0.22, -1.45, 1.45, MAT.plinthBase, 0.02), span(-1.62, 1.62, 0.22, PH, -1.22, 1.22, MAT.screed, 0.01));
  // a wall along x (at z = c) or along z (at x = c) from a0..a1, with openings given in house coords along its axis
  const wallAlong = (axis, a0, a1, c, ops, t, mat, y0 = PH, h = WH) => { const mid = (a0 + a1) / 2, len = a1 - a0;
    const lo = ops.filter((o) => o.a1 > a0 && o.a0 < a1).map((o) => ({ x0: Math.max(a0, o.a0) - mid, x1: Math.min(a1, o.a1) - mid, y0: o.y0, y1: o.y1 }));
    const w = wallWithOpenings(len, h, t, lo, mat); if (axis === 'x') w.position.set(mid, y0, c); else { w.rotation.y = -Math.PI / 2; w.position.set(c, y0, mid); } hs.add(w); return w; };
  const OPS = { front: [{ a0: -0.35, a1: 0.15, y0: 0, y1: 0.95 }, { a0: -1.3, a1: -0.8, y0: 0.4, y1: 0.9 }, { a0: 0.8, a1: 1.3, y0: 0.4, y1: 0.9 }],
    back: [{ a0: -0.9, a1: -0.4, y0: 0.45, y1: 0.9 }, { a0: 0.8, a1: 1.2, y0: 0.45, y1: 0.9 }], left: [{ a0: -0.8, a1: -0.3, y0: 0.4, y1: 0.9 }], right: [{ a0: 0.35, a1: 0.8, y0: 0.4, y1: 0.9 }] };
  wallAlong('x', -1.65, 1.65, 1.2, OPS.front, 0.1, MAT.house); wallAlong('x', -1.65, 1.65, -1.2, OPS.back, 0.1, MAT.house);
  wallAlong('z', -1.15, 1.15, -1.6, OPS.left, 0.1, MAT.house); wallAlong('z', -1.15, 1.15, 1.6, OPS.right, 0.1, MAT.house);
  wallAlong('z', -1.15, 1.15, 0.45, [{ a0: 0.3, a1: 0.7, y0: 0, y1: 0.95 }], 0.08, MAT.house);   // partitions (with doorways)
  wallAlong('x', -1.55, 0.41, 0, [{ a0: -0.6, a1: -0.2, y0: 0, y1: 0.95 }], 0.08, MAT.house); wallAlong('x', 0.49, 1.55, 0, [{ a0: 0.8, a1: 1.2, y0: 0, y1: 0.95 }], 0.08, MAT.house);
  // inner paint linings per room (0.012 inside every face), calm cream; living / kids / kitchen light orange in turn
  const room = (x0, x1, z0, z1, ops) => { const g = new THREE.Group(); const e = 0.012, T = 0.01; const add = (w) => { hs.remove(w); g.add(w); };
    add(wallAlong('x', x0, x1, z1 - e, ops.zp || [], T, inMat)); add(wallAlong('x', x0, x1, z0 + e, ops.zn || [], T, inMat));
    add(wallAlong('z', z0 + 2 * e, z1 - 2 * e, x0 + e, ops.xn || [], T, inMat)); add(wallAlong('z', z0 + 2 * e, z1 - 2 * e, x1 - e, ops.xp || [], T, inMat)); hs.add(g);
    const meshes = []; g.traverse((o) => { if (o.isMesh) meshes.push(o); }); return { g, meshes }; };
  const DOORX = [{ a0: 0.3, a1: 0.7, y0: 0, y1: 0.95 }], DZL = [{ a0: -0.6, a1: -0.2, y0: 0, y1: 0.95 }], DZR = [{ a0: 0.8, a1: 1.2, y0: 0, y1: 0.95 }];
  const rooms = {
    living: room(-1.55, 0.41, 0.04, 1.15, { zp: OPS.front, zn: DZL, xn: [], xp: DOORX }),
    kitchen: room(-1.55, 0.41, -1.15, -0.04, { zp: DZL, zn: OPS.back, xn: OPS.left, xp: DOORX }),
    kids: room(0.49, 1.55, 0.04, 1.15, { zp: OPS.front, zn: DZR, xn: DOORX, xp: OPS.right }),
    guest: room(0.49, 1.55, -1.15, -0.04, { zp: DZR, zn: OPS.back, xn: DOORX, xp: OPS.right }),
  };
  const ceiling = span(0.5, 1.54, WT - 0.06, WT - 0.03, -1.14, -0.05, ceilMat, 0.005); hs.add(ceiling);
  // sunshades over front openings, sills under windows
  const shades = [[-1.3, -0.8, 0.9], [-0.35, 0.15, 0.95], [0.8, 1.3, 0.9]].map(([a, b, y]) => { const m = span(a - 0.1, b + 0.1, PH + y + 0.06, PH + y + 0.11, 1.25, 1.58, MAT.concrete, 0.01); hs.add(m); return m; });
  const sills = [[-1.3, -0.8], [0.8, 1.3]].map(([a, b]) => { const m = span(a - 0.05, b + 0.05, PH + 0.35, PH + 0.4, 1.25, 1.36, MAT.concrete, 0.008); hs.add(m); return m; });
  // exterior paint skins (gap ≥ 0.01 outside the walls), grow up the walls
  const extSkin = new THREE.Group(); hs.add(extSkin); { const add = (w) => { hs.remove(w); extSkin.add(w); };
    add(wallAlong('x', -1.674, 1.674, 1.268, OPS.front, 0.012, extMat)); add(wallAlong('x', -1.674, 1.674, -1.268, OPS.back, 0.012, extMat));
    add(wallAlong('z', -1.262, 1.262, -1.668, OPS.left, 0.012, extMat)); add(wallAlong('z', -1.262, 1.262, 1.668, OPS.right, 0.012, extMat)); }
  // roof + parapet (lifted off for the rooms inside)
  const roof = new THREE.Group(); hs.add(roof);
  roof.add(span(-1.72, 1.72, WT, WT + 0.1, -1.32, 1.32, MAT.slab, 0.015));
  const PT = WT + 0.1, PT1 = PT + 0.22; [[-1.72, 1.72, 1.24, 1.32], [-1.72, 1.72, -1.32, -1.24], [-1.72, -1.64, -1.24, 1.24], [1.64, 1.72, -1.24, 1.24]].forEach(([a, b, c, d]) => roof.add(span(a, b, PT, PT1, c, d, MAT.parapet, 0.01)));
  // weak-spot pulses (orange, translucent shells ≥ 0.012 larger than the part)
  const shell = (x0, x1, y0, y1, z0, z1, g = hs) => { const m = span(x0, x1, y0, y1, z0, z1, oPulse, 0.01); m.castShadow = false; g.add(m); return m; };
  const pulses = {
    parapets: [shell(-1.74, 1.74, PT1 - 0.04, PT1 + 0.015, 1.22, 1.34, roof), shell(-1.74, -1.62, PT1 - 0.04, PT1 + 0.015, -1.34, 1.34, roof), shell(1.62, 1.74, PT1 - 0.04, PT1 + 0.015, -1.34, 1.34, roof)],
    sunshades: [[-1.3, -0.8, 0.9], [-0.35, 0.15, 0.95], [0.8, 1.3, 0.9]].map(([a, b, y]) => shell(a - 0.115, b + 0.115, PH + y + 0.045, PH + y + 0.125, 1.25, 1.595)),
    sills: [[-1.3, -0.8], [0.8, 1.3]].map(([a, b]) => shell(a - 0.065, b + 0.065, PH + 0.335, PH + 0.415, 1.25, 1.375)),
    bottom: [shell(-1.7, 1.7, PH - 0.01, PH + 0.12, 1.25, 1.3), shell(-1.7, -1.68, PH - 0.01, PH + 0.12, -1.3, 1.3), shell(1.68, 1.7, PH - 0.01, PH + 0.12, -1.3, 1.3)],
  };
  // weather: rain, a sun arc (dashed, label blue) with a pale disc, dust specks
  const drops = []; { const r = rng(9); for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.3, 0.014), rainMat); d.userData.p = [lerp(-2.4, 2.4, r()), lerp(-1.6, 2.0, r()), r(), 0.8 + r() * 0.5]; hs.add(d); drops.push(d); } }
  const arcPts = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); arcPts.push(V(-2.6 * Math.cos(a), WT + 0.6 + 1.5 * Math.sin(a), 0)); }
  const arc = flowLine(arcPts, { color: PP.label, width: 0.03, dash: 0.12, gap: 0.1, opacity: 0.999 }); hs.add(arc); const arcCurve = new THREE.CatmullRomCurve3(arcPts);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), sunMat); hs.add(sun);
  const dust = []; { const r = rng(17); for (let i = 0; i < 16; i++) { const d = new THREE.Mesh(new THREE.IcosahedronGeometry(0.035, 0), dustMat); d.userData.p = [r(), lerp(PH + 0.2, WT + 0.3, r()), lerp(1.4, 2.2, r()), 0.5 + r() * 0.6]; hs.add(d); dust.push(d); } }

  // ---------- calendar strip (PRINT, no months, no dates) ----------
  const CX = 6.6, CZ = 2.9, CW = 6.4, CH = 0.62, NC = 12;
  const cal = printPlane(CW, CH, (x, w, h) => { x.strokeStyle = 'rgba(143,179,218,0.9)'; x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6); for (let i = 1; i < NC; i++) { x.beginPath(); x.moveTo((w * i) / NC, 3); x.lineTo((w * i) / NC, h - 3); x.stroke(); } }, { px: 200, y: 0.004 });
  cal.position.set(CX, 0.004, CZ); cal.material.opacity = 0; root.add(cal);
  const calSeg = (c0, c1, fill, text, extra) => { const ww = (CW * (c1 - c0)) / NC; const p = printPlane(ww, CH, (x, w, h) => { x.fillStyle = fill; x.fillRect(4, 4, w - 8, h - 8); if (extra) extra(x, w, h);
    x.fillStyle = '#EEF3FA'; x.font = `600 ${Math.round(h * 0.32)}px Plex`; x.textBaseline = 'middle'; x.fillText(text, w * 0.05, h * 0.52); }, { px: 200, y: 0.006 });
    p.position.set(CX - CW / 2 + (CW * (c0 + c1)) / 2 / NC, 0.006, CZ); p.material.opacity = 0; root.add(p); return p; };
  const calDry = calSeg(0, 5, 'rgba(43,179,168,0.55)', 'DRY SPELL → PAINT');
  const calRain = calSeg(6, 12, 'rgba(79,195,247,0.35)', 'RAINS → WAIT', (x, w, h) => { x.strokeStyle = 'rgba(79,195,247,0.95)'; x.lineWidth = 3; for (let i = 0; i < 14; i++) { const u = 0.62 + (i % 7) * 0.05, v = i < 7 ? 0.22 : 0.62; x.beginPath(); x.moveTo(u * w, v * h); x.lineTo(u * w - 6, v * h + h * 0.18); x.stroke(); } });

  // ---------- colour note card (PRINT) with an orange frame ----------
  const NX = 3.6, NZ = 1.9, NW = 1.7, NH = 1.1;          // where the paint quote lay (long gone): the house stays out of the text column
  const note = printPlane(NW, NH, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText('COLOUR NOTE', w * 0.07, h * 0.15);
    x.font = `500 ${Math.round(h * 0.055)}px Plex`; for (let i = 0; i < 3; i++) { const y = h * (0.3 + i * 0.19); x.strokeStyle = ink(0.6); x.lineWidth = 2; x.strokeRect(w * 0.07, y - h * 0.06, h * 0.12, h * 0.12);
      x.fillStyle = ink(0.7); x.fillText('ROOM', w * 0.18, y); x.fillText('COLOUR NAME', w * 0.38, y); x.fillText('PRODUCT', w * 0.7, y); x.fillStyle = ink(0.2); x.fillRect(w * 0.18, y + h * 0.05, w * 0.75, 2); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.94); }, { px: 260, y: 0.005 });
  note.position.set(NX, 0.005, NZ); note.material.opacity = 0; root.add(note);
  const noteFrame = new THREE.Group(); { const x0 = NX - NW / 2 - 0.06, x1 = NX + NW / 2 + 0.06, z0 = NZ - NH / 2 - 0.06, z1 = NZ + NH / 2 + 0.06;
    noteFrame.add(printLine(x0, z0, x1, z0, 0.04, PP.orange, 0.999, 0.006), printLine(x0, z1, x1, z1, 0.04, PP.orange, 0.999, 0.006), printLine(x0, z0, x0, z1, 0.04, PP.orange, 0.999, 0.006), printLine(x1, z0, x1, z1, 0.04, PP.orange, 0.999, 0.006)); }
  root.add(noteFrame);

  function update(t) {
    const on = t >= from, live = on && t < to; const tt = on ? t : -1e9;
    root.visible = on;
    // test wall: present from the start of the window
    pw.visible = on;
    { const a = vis(t, tm.wall, tm.damp, 0.2, 0.3); frame.visible = live && a > 0.5; }
    // dampness: fresh plaster darkens on "moisture", dries on "ready"
    const damp = on ? ease(prog(t, tm.damp - 0.2, 0.8)) * (1 - ease(prog(t, tm.ready, 1.4))) : 0; plasterMat.color.copy(DRY).lerp(DAMP, damp);
    { const a = live ? vis(t, tm.damp, tm.ready + 0.6, 0.4, 0.6) : 0; waterMat.opacity = 0.85 * a;
      specks.forEach((m) => { const [x, y, ph, sp] = m.userData.p; m.visible = a > 0.01; const k = (((t * sp * 0.35 + ph) % 1) + 1) % 1; m.position.set(x + Math.sin(ph * 9 + t) * 0.03, y + k * 0.25, ZF + 0.02 + k * 0.5); m.scale.setScalar(1 - k * 0.6); }); }
    { const a = live ? vis(t, tm.damp + 0.3, tm.cracks, 0.4, 0.4) : 0; meter.visible = a > 0.01; meter.position.z = 0.27 + (1 - a) * 0.4; meterScreen.color.copy(SCR0).lerp(SCR1, ease(prog(t, tm.ready + 0.4, 0.6))); }
    // painting too early: skin slides on across the face, blisters swell, then all of it goes on "ask"
    { const u = live ? ease(prog(t, tm.trap - 0.15, 0.7)) : 0; const gone = ease(prog(t, tm.ask + 0.2, 0.5)); skinA.visible = u > 0.01 && gone < 0.99; skinA.scale.set(Math.max(0.001, u), 1, Math.max(0.001, 1 - gone)); skinA.position.x = -1.48 * (1 - u);
      blisters.forEach((b, i) => { const g = ease(prog(t, tm.trap + 0.55 + i * 0.12, 0.5)) * (1 - gone); b.visible = live && g > 0.01; b.scale.set(g, g, g * 0.6); }); }
    // cracks + hollow patches: chalk marks, then teal fills; fade away on "layers"
    { const out = 1 - ease(prog(t, tm.layers, 0.6)); op(marks, live ? ease(prog(t, tm.cracks - 0.2, 0.5)) * out * (1 - 0.6 * ease(prog(t, tm.hollow + 1.2, 0.6))) : 0);
      op(fills, live ? ease(prog(t, tm.cracks + 0.5, 0.7)) * out * Math.min(1, 0.45 + 0.55 * ease(prog(t, at('S39_9', 'repair'), 0.6))) : 0); }
    // crack C: shown, painted over (skin B drops down), then shows through in red; all gone on "layers"
    { const out = 1 - ease(prog(t, tm.layers - 0.2, 0.5)); op(crackC, live ? ease(prog(t, at('S39_10') - 0.2, 0.4)) * out : 0);
      const u = live ? ease(prog(t, tm.hide - 0.1, 0.6)) : 0; skinB.visible = u > 0.01 && out > 0.01; skinB.scale.set(1, Math.max(0.001, u), Math.max(0.001, out)); skinB.position.y = 1.04 + (1.98 - 1.04) * (1 - u);
      op(crackR, live ? ease(prog(t, tm.notfix - 0.1, 0.5)) * out : 0); }
    // gates: there from the start (white); each beam goes orange while its coat is named
    const gateOn = [[tm.primer - 0.25, tm.putty - 0.25], [tm.putty - 0.25, tm.finish - 0.25], [tm.finish - 0.25, at('S39_17')]];   // calm before 'writing' takes the orange
    gates.forEach((g, i) => { g.visible = on; g.userData.beam.material = live && t >= gateOn[i][0] && t < gateOn[i][1] ? M.orange : MAT.model; });
    gateLabel.forEach((p, i) => op(p, live ? ease(prog(t, tm.three + i * 0.2, 0.5)) * (1 - ease(prog(t, tm.inside, 0.6))) : 0));
    // cart: appears at the start of the line on "layers" (stays parked at its end after the window)
    { let x = cartStops[0][1]; for (let i = 1; i < cartStops.length; i++) x = lerp(x, cartStops[i][1], ease(prog(t, cartStops[i][0], 1.1)));
      const cu = prog(tt, tm.layers - 0.4, 0.5); cart.visible = cu > 0; cart.position.set(x, 0.7 * (1 - easeOut(cu)), 0); if (t >= to) { cart.visible = true; cart.position.set(C1, 0, 0); }
      layers.forEach((l, i) => { const u = prog(tt, layerT[i], 0.7); l.visible = u > 0; l.scale.set(1, Math.max(0.001, ease(u)), 1); }); }
    // quote
    op(quote, live ? ease(prog(t, tm.q1 - 0.5, 0.6)) * (1 - ease(prog(t, tm.inside + 0.4, 0.6))) : 0);
    // house: roof lifts off for the rooms inside, drops back for the outside
    hs.visible = on;
    { const up = ease(prog(t, tm.inside - 0.2, 1.1)) * (1 - ease(prog(t, tm.outside - 0.1, 1.0))); roof.position.y = 3.2 * up; roof.visible = up < 0.98; }
    { const hot = [['living', tm.living], ['kids', tm.kids], ['kitchen', tm.kitchen]]; const off = tm.guest;
      hot.forEach(([k, t0]) => { const m = live && t >= t0 && t < off ? M.orange : inMat; rooms[k].meshes.forEach((o) => (o.material = m)); }); }
    { const u = live ? ease(prog(t, tm.guest + 0.2, 0.6)) * (1 - ease(prog(t, tm.outside - 0.3, 0.4))) : 0; ceiling.visible = u > 0.01; ceiling.position.y = WT - 0.045 + (1 - u) * 0.6; }
    // exterior paint skins grow up the walls on "exterior" (and stay)
    { const u = on ? ease(prog(t, tm.extp - 0.1, 1.0)) : 0; extSkin.visible = u > 0.001; extSkin.scale.set(1, Math.max(0.001, u), 1); extSkin.position.y = PH * (1 - Math.max(0.001, u)); }
    // weak spots pulse orange in the order named; all four together on "fail first"; gone on "timing"
    { const end = tm.timing; const pk = (t0) => (live ? vis(t, t0, end, 0.25, 0.4) : 0); const beat = 0.55 + 0.45 * Math.sin((t - tm.parapets) * 5.0);
      const lvl = { parapets: pk(tm.parapets), sunshades: pk(tm.sunshades), sills: pk(tm.sills), bottom: pk(tm.bottom) }; const peak = Math.max(lvl.parapets, lvl.sunshades, lvl.sills, lvl.bottom);
      oPulse.opacity = 0.75 * beat * (peak > 0 ? 1 : 0); Object.entries(pulses).forEach(([k, arr]) => arr.forEach((m) => { m.visible = lvl[k] > 0.02; })); }
    // weather
    { const ra = live ? vis(t, tm.rain - 0.1, tm.spots, 0.4, 0.6) : 0; rainMat.opacity = 0.75 * ra;
      drops.forEach((d) => { const [x, z, ph, sp] = d.userData.p; d.visible = ra > 0.01; const y = 3.0 - (((t * sp * 2.2 + ph * 3.0) % 3.0) + 3.0) % 3.0; d.position.set(x, y + WT * 0.2, z); }); }
    { const sa = live ? vis(t, tm.sun - 0.2, tm.spots, 0.4, 0.6) : 0; setOp(arc, sa * 0.9); sunMat.opacity = sa; sun.visible = sa > 0.01; sun.position.copy(arcCurve.getPointAt(0.12 + 0.76 * ease(prog(t, tm.sun - 0.2, 6.0)))); }
    { const da = live ? vis(t, tm.dust - 0.1, tm.spots, 0.4, 0.6) : 0; dustMat.opacity = 0.9 * da;
      dust.forEach((d) => { const [ph, y, z, sp] = d.userData.p; d.visible = da > 0.01; const k = (((t * sp * 0.25 + ph) % 1) + 1) % 1; d.position.set(lerp(-2.6, 2.6, k), y + Math.sin(t * 2 + ph * 7) * 0.05, z); }); }
    // calendar strip
    { const out = 1 - ease(prog(t, tm.tip, 0.6)); op(cal, live ? ease(prog(t, tm.timing, 0.6)) * out : 0); op(calDry, live ? ease(prog(t, tm.dryspell, 0.5)) * out : 0); op(calRain, live ? ease(prog(t, tm.rains, 0.5)) * out : 0); }
    // colour note + its orange frame
    { const a = live ? ease(prog(t, tm.tip + 0.3, 0.6)) * (1 - ease(prog(t, tm.next + 0.6, 0.6))) : 0; op(note, a); setOp(noteFrame, live ? vis(t, tm.names, tm.next + 0.3, 0.3, 0.4) : 0); }
  }

  // ---------- 2D callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = (x, y, z) => V(X + x, y, z), Wp = (x, y) => P(PW + x, y, ZW + ZF + 0.02), Hp = (x, y, z) => P(HX + x, y, HZ + z);
    // S39_1–2
    L(Hp(1.0, 1.3, 1.3), { dx: 70, dy: -120 }, 'PAINT GOES ON LAST', { side: 1 }, vis(t, at('S39_1') + 0.4, tm.wall, 0.3, 0.3));
    // S39_3–5 the wall first
    { const a = vis(t, tm.wall + 0.2, tm.damp, 0.3, 0.3); const q = env.proj(Wp(0, 2.15)); env.chip('PAINT STARTS WITH THE WALL', q[0], q[1] - 40, { kind: 'orange', a, align: 'center', size: 24 }); }
    [['dry', 'DRY'], ['clean', 'CLEAN'], ['sound', 'SOUND']].forEach(([k, s], i) => { const a = vis(t, tm[k], tm.damp, 0.25, 0.3); const q = env.proj(Wp(1.55, 1.7 - i * 0.45)); env.chip(s, q[0] + 30, q[1], { a, size: 24 }); env.tick(q[0] + 30 + s.length * 19 + 60, q[1], 14, ease(prog(t, tm[k] + 0.15, 0.4)) * a, COL.teal); });
    // S39_6–8 damp, too early, wait
    L(Wp(-0.7, 1.5), { dx: -30, dy: -120 }, 'FRESH PLASTER · DAMP', { side: -1 }, vis(t, tm.damp + 0.2, tm.trap, 0.3, 0.3));
    L(P(PW + 0.85, 1.25, ZW + 0.32), { dx: 120, dy: -60 }, 'MOISTURE CHECK', { side: 1, sub: 'ICON ONLY · NO READING' }, vis(t, tm.damp + 0.6, tm.trap, 0.3, 0.3));
    { const a = vis(t, tm.trap + 0.5, tm.ask + 0.2, 0.3, 0.3); env.ring(Wp(-0.2, 0.75), t, tm.trap + 0.6, COL.red, 10, 80); L(Wp(-0.2, 0.8), { dx: 120, dy: -170 }, 'PAINTING TOO EARLY', { side: 1, color: COL.red, sub: 'DAMP TRAPPED INSIDE' }, a); }
    L(P(PW + 0.85, 1.4, ZW + 0.32), { dx: 120, dy: -110 }, 'WAIT UNTIL DRY', { side: 1, color: COL.teal, sub: 'ASK YOUR ENGINEER / PAINTER' }, vis(t, tm.ready + 0.2, tm.cracks, 0.3, 0.3));
    // S39_9–11 cracks + patches, the painted-over crack
    L(Wp(-1.0, 1.3), { dx: -40, dy: -150 }, 'FILL THE CRACKS', { side: -1, color: COL.teal }, vis(t, tm.cracks + 0.5, at('S39_10'), 0.3, 0.3));
    L(Wp(-0.25, 1.4), { dx: 60, dy: -190 }, 'REPAIR HOLLOW PATCHES', { side: 1, color: COL.teal, sub: 'CHALK-MARKED' }, vis(t, tm.hollow + 0.3, at('S39_10'), 0.3, 0.3));
    { const a = vis(t, tm.hide + 0.3, tm.layers, 0.3, 0.3); L(Wp(0.95, 1.5), { dx: 90, dy: -150 }, 'PAINT HIDES A CRACK', { side: 1, color: COL.red, sub: t >= tm.notfix ? 'IT DOES NOT FIX IT' : 'FOR A WHILE' }, a); }
    // S39_12–16 the coats, in order
    const lay = [[tm.primer, 'PRIMER', 'HELPS THE PAINT HOLD'], [tm.putty, 'PUTTY / FILLER', 'SOMETIMES · SMOOTH SURFACE'], [tm.finish, 'FINISH COATS', 'THE COATS YOU SEE']];
    lay.forEach(([t0, s, sub], i) => { const t1 = i < 2 ? lay[i + 1][0] : at('S39_17') - 0.1; const a = vis(t, t0 + 0.3, t1 + 0.1, 0.25, 0.25); if (a <= 0) return; L(P(G[i], 1.9, 0), { dx: 60, dy: -110 }, s, { side: 1, num: i + 1, sub }, a); });
    L(P(C0, 1.2, 0), { dx: -20, dy: -150 }, 'WALL SAMPLE', { side: -1, sub: 'LAYERS EXAGGERATED' }, vis(t, tm.layers + 0.3, tm.primer, 0.3, 0.3));
    // S39_17–18 quote
    [[tm.q1, 0, 'WHICH PRIMER?'], [tm.q2, 2, 'HOW MANY FINISH COATS?']].forEach(([t0, r, s], i) => { const a = vis(t, t0 + 0.1, tm.inside, 0.3, 0.3); if (a <= 0) return; const q = env.proj(qRow(r));
      env.tick(q[0], q[1], 16, ease(prog(t, tm.written + i * 0.2, 0.45)) * a, COL.teal); L(q, { dx: 90 + i * 20, dy: -120 - i * 110 }, s, { side: 1 }, a); });
    { const a = vis(t, tm.written + 0.3, tm.inside + 0.3, 0.3, 0.3); const q = env.proj(P(QX - QW / 2, 0.01, QZ - QH / 2)); env.chip('IN WRITING · IN THE QUOTE', q[0] - 20, q[1] - 40, { kind: 'teal', a, align: 'right', size: 24 }); }
    // S39_19–22 rooms
    [[tm.living, 'LIVING', Hp(-0.6, PH + 0.3, 0.7), 'center'], [tm.kids, "CHILDREN'S ROOM", Hp(1.0, PH + 0.3, 0.75), 'left'], [tm.kitchen, 'KITCHEN', Hp(-0.6, PH + 0.6, -0.7), 'right']].forEach(([t0, s, p, al], i) => {
      const a = vis(t, t0 + 0.15, tm.guest, 0.25, 0.3); if (a <= 0) return; const q = env.proj(p); env.chip(s, q[0] + (al === 'left' ? -10 : al === 'right' ? 10 : 0), q[1] + (al === 'right' ? -30 : 0), { kind: 'orange', a, align: al, size: 24 }); });
    L(Hp(-1.55, WT, 0.5), { dx: -40, dy: -150 }, 'WIPEABLE FINISH', { side: -1, sub: 'TOUCHED · WIPED · SPLASHED' }, vis(t, tm.cleaned - 0.2, tm.guest + 0.2, 0.3, 0.3));
    L(Hp(1.0, WT - 0.03, -0.6), { dx: 90, dy: -130 }, 'GUEST ROOM CEILING', { side: 1, sub: 'LESS WEAR' }, vis(t, tm.guest + 0.5, tm.outside, 0.3, 0.3));
    // S39_23–27 outside
    [['sun', 'SUN', Hp(0, WT + 2.3, 0), -60], ['rain', 'RAIN', Hp(-1.8, WT + 1.0, 1.5), -40], ['dust', 'DUST', Hp(1.8, PH + 0.8, 1.9), 0]].forEach(([k, s, p, dy], i) => {
      const a = vis(t, tm[k], tm.extp, 0.25, 0.3); if (a <= 0) return; const q = env.proj(p); env.chip(s, q[0] + 30, q[1] + dy, { a, size: 24 }); });
    { const a = vis(t, tm.intp, tm.spots, 0.25, 0.3); env.chip('INTERIOR PAINT OUTSIDE', 1150, 230, { kind: 'red', a, align: 'center', size: 24 }); env.cross(1150, 230, 20, a * ease(prog(t, tm.intp + 0.3, 0.3)), COL.red); }
    L(Hp(0.8, PH + 0.8, 1.29), { dx: 110, dy: -170 }, 'PAINT MADE FOR OUTSIDE', { side: 1, color: COL.teal, sub: 'EXTERIOR WALLS' }, vis(t, tm.extp + 0.3, tm.spots, 0.3, 0.3));
    const sp = [['parapets', 'PARAPET', Hp(-1.2, PT1 + 0.02, 1.28), { dx: -40, dy: -110 }, -1], ['sunshades', 'SUNSHADE', Hp(-1.05, PH + 1.0, 1.58), { dx: -80, dy: -60 }, -1],
      ['sills', 'WINDOW SILL', Hp(1.05, PH + 0.37, 1.36), { dx: 110, dy: -110 }, 1], ['bottom', 'WALL BASE', Hp(1.3, PH + 0.06, 1.3), { dx: 110, dy: -30 }, 1]];
    sp.forEach(([k, s, p, d, side], i) => L(p, d, s, { side, num: i + 1, sub: t >= tm.fail ? 'FAILS FIRST' : null }, vis(t, tm[k] + 0.2, tm.timing, 0.25, 0.3)));
    // S39_28–30 timing
    { const qd = env.proj(P(CX - CW / 2 + (CW * 2.5) / NC, 0.01, CZ - CH / 2)); L(qd, { dx: 40, dy: -150 }, 'BEFORE THE RAINS', { side: 1, color: COL.teal, sub: 'PAINT THE OUTSIDE IN A DRY SPELL' }, vis(t, tm.dryspell + 0.4, tm.tip, 0.3, 0.3));
      const qr = env.proj(P(CX - CW / 2 + (CW * 9) / NC, 0.01, CZ)); const a = vis(t, tm.monsoon, tm.tip, 0.25, 0.3); env.cross(qr[0], qr[1], 22, a * ease(prog(t, tm.monsoon + 0.2, 0.3)), COL.red);
      L(qr, { dx: 80, dy: -150 }, 'PAINTING INTO THE MONSOON', { side: 1, color: COL.red, sub: t >= tm.peeling ? 'ASKING FOR PEELING' : null }, a);
      env.chip('NO MONTHS · NO DATES', 1820, 170, { a: vis(t, tm.timing + 0.6, tm.tip, 0.3, 0.3), align: 'right', size: 24 }); }
    // S39_31–33 colour note
    { const a = vis(t, tm.names, tm.next + 0.3, 0.3, 0.3); const q = env.proj(P(NX - NW / 2 - 0.1, 0.01, NZ + NH / 2)); env.chip('KEEP THE COLOUR NAMES', q[0] - 20, q[1] + 10, { kind: 'orange', a, align: 'right', size: 24 });
      const a2 = vis(t, tm.product, tm.next + 0.3, 0.3, 0.3); L(P(NX + NW * 0.2, 0.01, NZ - NH * 0.2), { dx: 120, dy: -130 }, 'COLOUR NAME · PRODUCT', { side: 1 }, a2);
      const a3 = vis(t, tm.touch, tm.next + 0.3, 0.3, 0.3); const qt = env.proj(P(NX + NW / 2, 0.01, NZ + NH / 2)); env.tick(qt[0] + 26, qt[1], 18, ease(prog(t, tm.touch, 0.45)) * a3, COL.teal); env.chip('TOUCH-UPS EASY', qt[0] + 56, qt[1], { kind: 'teal', a: a3, size: 24 }); }
  }

  return {
    from, to, update, draw,
    verbs: ['TRAVEL', 'CUT', 'PRINT'],
    keys: [
      K(from, 39, { dx: 0.0, fy: 0.8, fz: -0.6, yaw: -22, pitch: 31, dist: 40, tx: 1200, ty: 560 }),
      K(at('S39_2', 'coat'), 39, { dx: 0.2, fy: 0.8, fz: -0.6, yaw: -22, pitch: 30, dist: 38, tx: 1200, ty: 560 }),
      K(tm.wall - 0.3, 39, { dx: PW, fy: 1.0, fz: ZW + 0.8, yaw: -24, pitch: 22, dist: 18.5, tx: 1180, ty: 590 }),
      K(tm.damp, 39, { dx: PW + 0.2, fy: 1.0, fz: ZW + 0.8, yaw: -22, pitch: 21, dist: 15.5, tx: 1180, ty: 600 }),
      K(at('S39_8') + 0.8, 39, { dx: PW + 0.2, fy: 1.0, fz: ZW + 0.8, yaw: -22, pitch: 21, dist: 15.0, tx: 1180, ty: 600 }),
      K(tm.cracks - 0.3, 39, { dx: PW + 0.1, fy: 1.0, fz: ZW + 0.8, yaw: -20, pitch: 20, dist: 15.5, tx: 1180, ty: 600 }),
      K(at('S39_11') + 0.6, 39, { dx: PW + 0.2, fy: 1.0, fz: ZW + 0.8, yaw: -20, pitch: 20, dist: 15.0, tx: 1180, ty: 600 }),
      K(tm.layers, 39, { dx: (C0 + G[1]) / 2, fy: 0.8, fz: -0.3, yaw: -24, pitch: 27, dist: 20, tx: 1180, ty: 580 }),
      K(tm.primer - 0.4, 39, { dx: G[0], fy: 0.7, fz: 0.0, yaw: -26, pitch: 24, dist: 14.5, tx: 1180, ty: 600 }),
      K(tm.putty - 0.4, 39, { dx: G[1], fy: 0.7, fz: 0.0, yaw: -26, pitch: 24, dist: 14.5, tx: 1180, ty: 600 }),
      K(tm.finish - 0.4, 39, { dx: G[2], fy: 0.7, fz: 0.0, yaw: -26, pitch: 24, dist: 14.5, tx: 1180, ty: 600 }),
      K(tm.q1 - 0.6, 39, { dx: QX - 0.2, fy: 0.3, fz: 1.1, yaw: -20, pitch: 44, dist: 15, tx: 1180, ty: 590 }),
      K(tm.written + 0.8, 39, { dx: QX - 0.2, fy: 0.3, fz: 1.1, yaw: -20, pitch: 45, dist: 14.5, tx: 1180, ty: 590 }),
      K(tm.inside, 39, { dx: HX, fy: 0.6, fz: HZ + 0.4, yaw: -24, pitch: 44, dist: 18.5, tx: 1200, ty: 480 }),
      K(tm.guest, 39, { dx: HX + 0.2, fy: 0.6, fz: HZ + 0.2, yaw: -24, pitch: 46, dist: 17.5, tx: 1200, ty: 480 }),
      K(tm.outside, 39, { dx: HX, fy: 1.2, fz: HZ + 0.8, yaw: -24, pitch: 22, dist: 22, tx: 1180, ty: 610 }),
      K(tm.spots, 39, { dx: HX + 0.1, fy: 1.0, fz: HZ + 1.0, yaw: -22, pitch: 21, dist: 17.5, tx: 1180, ty: 620 }),
      K(at('S39_27') + 0.8, 39, { dx: HX + 0.1, fy: 1.0, fz: HZ + 1.0, yaw: -22, pitch: 21, dist: 17.0, tx: 1180, ty: 620 }),
      K(tm.timing, 39, { dx: CX + 0.3, fy: 0.0, fz: CZ, yaw: -12, pitch: 50, dist: 19, tx: 1220, ty: 560 }),
      K(at('S39_30') + 1.4, 39, { dx: CX + 0.4, fy: 0.0, fz: CZ, yaw: -12, pitch: 50, dist: 18.5, tx: 1220, ty: 560 }),
      K(tm.tip, 39, { dx: NX - 0.2, fy: 0.0, fz: NZ, yaw: -16, pitch: 52, dist: 14.5, tx: 1180, ty: 600 }),
      K(at('S39_33') + 0.6, 39, { dx: NX - 0.2, fy: 0.0, fz: NZ, yaw: -16, pitch: 52, dist: 14, tx: 1180, ty: 600 }),
      K(tm.next, 39, { dx: HX + 2.0, fy: 0.9, fz: -0.8, yaw: -24, pitch: 30, dist: 30, tx: 1190, ty: 580 }),
      K(Math.max(tm.next + 1.3, tl.end('S39_34') - 0.5), 39, { dx: HX + 3.5, fy: 0.9, fz: -0.8, yaw: -24, pitch: 30, dist: 30, tx: 1190, ty: 580 }),
    ],
    heads: [
      [from, 'Paint goes on *last*.', 'A good paint job starts long before the first coat.'],
      [at('S39_3'), 'It starts with the *wall*.', 'Most paint problems begin with the wall, not the paint. Dry, clean and sound.'],
      [at('S39_6'), 'Fresh plaster holds *moisture*.', 'Painting too early can trap that damp inside.'],
      [at('S39_8'), 'Wait until it is *dry*.', 'Ask your engineer or painter when the wall is ready.'],
      [at('S39_9'), 'Fill the *cracks* first.', 'Repair hollow patches. Paint can hide a crack. It does not fix it.'],
      [at('S39_12'), 'The *coats*, in order.', 'A primer, sometimes a putty or filler, then the finish coats.'],
      [at('S39_17'), 'Get it in *writing*.', 'Which primer, and how many finish coats — both in the quote.'],
      [at('S39_19'), 'Inside, room by *room*.', 'Rooms that get touched, wiped and splashed need a finish that can be cleaned.'],
      [at('S39_23'), 'Outside is a different *job*.', 'Sun, rain and dust all year. Ask for paint made for exterior walls.'],
      [at('S39_26'), 'Water spots fail *first*.', 'Parapets, sunshades, window sills and the bottom of the walls.'],
      [at('S39_28'), 'Paint before the *rains*.', 'Paint the outside in a dry spell. Painting into the monsoon is asking for peeling.'],
      [at('S39_31'), 'Keep the colour *names*.', 'Note the colour names and the product. Touch-ups later become easy.'],
      [at('S39_34'), 'Next, the *boundary*.', 'The compound wall, the gate and the outdoor floor.'],
    ],
    figs: [
      [from, 'Station 39 · paint, from wall to finish coat · not to scale'],
      [at('S39_3'), 'The wall before the paint · dry, clean, sound · not to scale'],
      [at('S39_12'), 'Coats in order on a wall sample · layers exaggerated · not to scale'],
      [at('S39_17'), 'Paint quote · sample · not a real document'],
      [at('S39_19'), 'Inside, room by room · roof lifted off · not to scale'],
      [at('S39_23'), 'Outside: where water sits or runs · not to scale'],
      [at('S39_28'), 'Timing: dry spell, then rains · no months, no dates'],
      [at('S39_31'), 'Colour note · sample · not a real document'],
    ],
    notes: [
      [at('S39_6'), at('S39_9'), '[WHEN THE WALL IS READY · ASK YOUR ENGINEER / PAINTER]'],
      [at('S39_13'), at('S39_19'), '[PRIMER · PUTTY · FINISH LAYERING · CONFIRM WITH YOUR PAINTER]'],
      [at('S39_25'), at('S39_28'), '[EXTERIOR VS INTERIOR PAINT · CONFIRM WITH YOUR PAINTER]'],
      [at('S39_29'), at('S39_31'), '[PAINTING BEFORE THE MONSOON · ASK YOUR PAINTER / ENGINEER]'],
    ],
    words: ['wall', 'moisture', 'cracks', 'primer', 'putty', 'finish', 'written', 'cleaned', 'exterior', 'parapets', 'monsoon', 'colour'],
  };
}
