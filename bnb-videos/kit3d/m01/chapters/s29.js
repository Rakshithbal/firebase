// S29 · Lintels, sunshades, staircase — lead verb EXPLODE (teardown), support CUT + SNAP.
// Script: scripts/M01/part_6.md § S29. Station 29 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S29_1–3   the walls stage (brick, openings): every opening glows orange ("a gap") · EXPLODE along Y: the wall above the openings lifts
//             off with ghost guides ("something has to carry it") · concrete lintels slide in over each opening (orange) and the wall drops back
//   S29_4–5   one continuous lintel band traces around all four walls (orange, then calm) · engineer decides (teal) · a sample lintel
//             schedule printed in front: size · steel for each (no numbers)
//   S29_6–11  detail wall: bearing ends extend onto the wall on both sides (teal) · a short lintel stopping at the edge flashes red ·
//             door + window frames rise in front and line up under an orange dashed lintel-level line, teal tick on "match"
//   S29_12–17 chajjas grow out at lintel level (orange) · "nothing underneath" = cantilever · CUT through the chajja: main steel near the top,
//             anchored back into the lintel (orange) · red: steel at the bottom, the chajja droops · engineer check (teal) resets it ·
//             top slopes away, teal drip groove, drops fall clear
//   S29_18–23 a stylised stair flight SNAPs in step by step · equal steps tick teal · one uneven step flashes red · orange headroom line up
//             to the beam · teal handrail fixing points
//   S29_24–25 EXPLODE the stair: the steps lift off the waist slab — slab steel, landing support, bars for the next flight (orange in turn) ·
//             engineer before the pour (teal)
//   S29_26–27 everything settles; wide on the station: "who checked all of it?"
// After its window the station keeps the walls with lintel band + chajjas, the detail wall and the settled stair; glows, ghosts, red
// versions, frames, level line, callouts, drops and fixing dots are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printText, flowLine, snap, ghostGuides, secBox, cut, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 }), timberMat = std(PP.timber, 0.78);
  const tealMat = std(COL.teal, 0.55), redMat = std(PAL.red, 0.6);
  const redGhost = new THREE.MeshStandardMaterial({ color: PAL.red, roughness: 0.6, transparent: true, opacity: 0.8 });
  const glowMat = new THREE.MeshBasicMaterial({ color: PP.orange, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const dropMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const meshesOf = (o) => { const a = []; o.traverse((m) => { if (m.isMesh) a.push(m); }); return a; };
  const setMat = (arr, m) => arr.forEach((o) => (o.material = m));

  // ---------- timing ----------
  const T = {
    gap: at('S29_1', 'gap'), carry: at('S29_2', 'carry'), lintel: at('S29_3', 'lintel'), beam3: at('S29_3', 'beam'),
    joined: at('S29_4', 'joined'), cont: at('S29_4', 'continuous'), bandName: at('S29_4', 'band', 1),
    eng5: at('S29_5', 'engineer'), drawing5: at('S29_5', 'drawing'), size: at('S29_5', 'size'),
    checks: at('S29_6', 'checks'), rest: at('S29_7', 'rest'), both: at('S29_7', 'both'), edge: at('S29_7', 'stop'), ask8: at('S29_8', 'engineer'),
    height: at('S29_9', 'height'), levels: at('S29_10', 'levels'), match: at('S29_10', 'match'), frames: at('S29_10', 'frames'), now11: at('S29_11'),
    sun: at('S29_12', 'Sunshades'), chajjas: at('S29_12', 'chajjas'), shade: at('S29_12', 'shade'), nothing: at('S29_13', 'nothing'), cant: at('S29_13', 'cantilevers'),
    c14: at('S29_14'), top: at('S29_14', 'top'), anchored: at('S29_14', 'anchored'), wrong: at('S29_15', 'wrong'), classic: at('S29_15', 'classic'),
    eng16: at('S29_16', 'engineer'), slopes: at('S29_17', 'slopes'), drip: at('S29_17', 'drip'), water: at('S29_17', 'water'),
    stair: at('S29_18', 'staircase'), safety: at('S29_19', 'safety'), step20: at('S29_20', 'step'), hgt20: at('S29_20', 'height'),
    uneven: at('S29_21', 'Uneven'), headroom: at('S29_22', 'headroom'), beam22: at('S29_22', 'beam'), handrail: at('S29_23', 'handrail'),
    s24: at('S29_24'), slab24: at('S29_24', 'slab'), landing: at('S29_24', 'landing'), bars: at('S29_24', 'bars'), structural: at('S29_24', 'structural'),
    eng25: at('S29_25', 'engineer'), pour: at('S29_25', 'pour'), s26: at('S29_26'), who: at('S29_27', 'who'),
  };

  // ================= 1. the walls stage (house) =================
  const HX = -4.6, HZ = -2.5, HW = 2.4, HD = 1.3, WT = 0.18, PL = 0.3, LY = 1.45, LD = 0.18, TOP = 2.1, BEAR = 0.22, GAPY = 0.55;
  const hp = (x, y, z) => V(X + HX + x, y, HZ + z);
  const house = new THREE.Group(); house.position.set(HX, 0, HZ); root.add(house);
  house.add(span(-HW - 0.12, HW + 0.12, 0, PL, -HD - 0.12, HD + 0.12, MAT.plinthBase, 0.02));
  const bandMats = [0, 1, 2, 3].map(() => std(PP.concrete, 0.8));
  // one wall in wall-local coords (x along the wall, z = outward normal), three layers for the teardown
  const mkWall = (len, ops, i) => {
    const g = new THREE.Group(); const lower = new THREE.Group(), lint = new THREE.Group(), upper = new THREE.Group(); g.add(lower, lint, upper);
    const z0 = -WT / 2, z1 = WT / 2; let x = -len / 2, xl = -len / 2; const lintels = [], infill = [], glows = [];
    ops.forEach((o) => {
      if (o.x0 > x) lower.add(span(x, o.x0, PL, LY, z0, z1, MAT.brick, 0.01));
      if (o.y0 > PL) lower.add(span(o.x0, o.x1, PL, o.y0, z0, z1, MAT.brick, 0.01));
      x = o.x1;
      const a = o.x0 - BEAR; if (a > xl) { const m = span(xl, a, LY, LY + LD, z0, z1, MAT.brick, 0.008); lint.add(m); infill.push(m); } xl = o.x1 + BEAR;
      const lt = new THREE.Group(); lt.add(span(o.x0 - BEAR, o.x1 + BEAR, LY, LY + LD, z0 + 0.002, z1 - 0.002, MAT.lintel, 0.01)); lint.add(lt); lintels.push(lt);
      const gl = new THREE.Mesh(new THREE.PlaneGeometry(o.x1 - o.x0, LY - o.y0), glowMat); gl.position.set((o.x0 + o.x1) / 2, (LY + o.y0) / 2, 0); lower.add(gl); glows.push(gl);
    });
    if (x < len / 2) lower.add(span(x, len / 2, PL, LY, z0, z1, MAT.brick, 0.01));
    if (xl < len / 2) { const m = span(xl, len / 2, LY, LY + LD, z0, z1, MAT.brick, 0.008); lint.add(m); infill.push(m); }
    upper.add(span(-len / 2, len / 2, LY + LD, TOP, z0, z1, MAT.brick, 0.01));
    const band = span(-len / 2 - (i % 2 ? 0 : 0.012), len / 2 + (i % 2 ? 0 : 0.012), LY - 0.004, LY + LD + 0.004, z0 - 0.012, z1 + 0.012, bandMats[i], 0.008); g.add(band);
    return { g, lower, lint, upper, lintels, infill, glows, band, ltM: lintels.map((l) => l.children[0]) };
  };
  const SL = 2 * HD - 2 * WT;
  const OPS = [
    [{ x0: -1.7, x1: -1.0, y0: PL }, { x0: -0.4, x1: 0.5, y0: 0.8 }, { x0: 1.0, x1: 1.9, y0: 0.8 }],    // front (door + two windows)
    [{ x0: -0.35, x1: 0.35, y0: 0.8 }],                                                              // right
    [{ x0: -0.5, x1: 0.5, y0: 0.8 }],                                                                // back
    [{ x0: -0.3, x1: 0.3, y0: 0.8 }],                                                                // left
  ];
  const walls = [mkWall(2 * HW, OPS[0], 0), mkWall(SL, OPS[1], 1), mkWall(2 * HW, OPS[2], 2), mkWall(SL, OPS[3], 3)];
  walls[0].g.position.z = HD - WT / 2;
  walls[1].g.position.x = HW - WT / 2; walls[1].g.rotation.y = Math.PI / 2;
  walls[2].g.position.z = -HD + WT / 2; walls[2].g.rotation.y = Math.PI;
  walls[3].g.position.x = -HW + WT / 2; walls[3].g.rotation.y = -Math.PI / 2;
  walls.forEach((w) => house.add(w.g));
  const guides = ghostGuides([[-HW, -HD], [HW, -HD], [HW, HD], [-HW, HD]], PL, TOP + 2 * GAPY, { color: PAL.ink, opacity: 0.4 }); house.add(guides);
  const guideMat = guides.children[0].material;
  // chajjas on the front windows (grow out of the wall at lintel level)
  const hShades = OPS[0].slice(1).map((o) => { const g = new THREE.Group(); g.position.set(0, 0, HD); const m = span(o.x0 - 0.12, o.x1 + 0.12, LY + LD - 0.09, LY + LD, 0, 0.55, MAT.concrete, 0.008); g.add(m); house.add(g); return { g, m }; });
  // sample lintel schedule printed in front of the house
  const sched = printPlane(2.6, 1.7, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('LINTEL SCHEDULE', w * 0.07, h * 0.15);
    x.strokeStyle = ink(0.55); x.lineWidth = 2; const cols = [0.07, 0.4, 0.66, 0.93]; const rows = [0.24, 0.36, 0.5, 0.64, 0.78];
    rows.forEach((r) => { x.beginPath(); x.moveTo(w * 0.07, h * r); x.lineTo(w * 0.93, h * r); x.stroke(); }); cols.forEach((c) => { x.beginPath(); x.moveTo(w * c, h * 0.24); x.lineTo(w * c, h * 0.78); x.stroke(); });
    x.font = `600 ${Math.round(h * 0.05)}px Plex`; x.fillText('OPENING', w * 0.09, h * 0.32); x.fillText('SIZE', w * 0.42, h * 0.32); x.fillText('STEEL', w * 0.68, h * 0.32);
    x.font = `500 ${Math.round(h * 0.05)}px Plex`; ['DOOR', 'WINDOW', 'LINTEL BAND'].forEach((s, i) => { x.fillStyle = ink(0.7); x.fillText(s, w * 0.09, h * (0.45 + i * 0.14)); x.fillStyle = ink(0.16); x.fillRect(w * 0.42, h * (0.42 + i * 0.14), w * 0.2, h * 0.025); x.fillRect(w * 0.68, h * (0.42 + i * 0.14), w * 0.2, h * 0.025); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.042)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.92); }, { px: 220, y: 0.004 });
  sched.position.set(HX + 0.2, 0.004, 2.3); sched.material.opacity = 0; root.add(sched);

  // ================= 2. the detail wall (bearing, height, chajja; a full and a cut version) =================
  const PX = 1.0, PZ = -1.7, PLEN = 4.0, PT = 0.2, WC = 0.8, WX0 = 0.2, WX1 = 1.4, DX0 = -1.5, DX1 = -0.75, SILL = 0.8;
  const pp = (x, y, z) => V(X + PX + x, y, PZ + z);
  const sb = (x0, x1, y0, y1, z0, z1, mat, cap) => { const m = span(x0, x1, y0, y1, z0, z1, mat, 0.006); m.userData.aabb = { min: [x0, y0, z0], max: [x1, y1, z1], mat, capMat: cap }; m.castShadow = m.receiveShadow = true; return m; };
  const CH = { x0: 0.05, x1: 1.55, t: 0.1, d: 0.7 }, SLOPE = 0.05;
  const buildPanel = (doCut) => {
    const g = new THREE.Group(); g.position.set(PX, 0, PZ); root.add(g); const z0 = -PT / 2, z1 = PT / 2, B = MAT.brick, BC = MAT.brickCut, C = MAT.lintel, CC = MAT.concreteCut;
    g.add(sb(-PLEN / 2 - 0.06, PLEN / 2 + 0.06, 0, PL, z0 - 0.06, z1 + 0.06, MAT.plinthBase, CC));
    g.add(sb(-PLEN / 2, DX0, PL, LY, z0, z1, B, BC), sb(DX1, WX0, PL, LY, z0, z1, B, BC), sb(WX1, PLEN / 2, PL, LY, z0, z1, B, BC), sb(WX0, WX1, PL, SILL, z0, z1, B, BC));
    g.add(sb(-PLEN / 2, DX0 - BEAR, LY, LY + LD, z0, z1, B, BC), sb(DX1 + BEAR, WX0 - BEAR, LY, LY + LD, z0, z1, B, BC), sb(WX1 + BEAR, PLEN / 2, LY, LY + LD, z0, z1, B, BC));
    g.add(sb(DX0 - BEAR, DX1 + BEAR, LY, LY + LD, z0, z1, C, CC));
    const core = sb(WX0, WX1, LY, LY + LD, z0, z1, C, CC); g.add(core);
    const ends = [sb(WX0 - BEAR, WX0, LY, LY + LD, z0, z1, C, CC), sb(WX1, WX1 + BEAR, LY, LY + LD, z0, z1, C, CC)]; ends.forEach((e) => g.add(e));
    const fills = [sb(WX0 - BEAR, WX0, LY, LY + LD, z0, z1, B, BC), sb(WX1, WX1 + BEAR, LY, LY + LD, z0, z1, B, BC)]; fills.forEach((e) => g.add(e));
    g.add(sb(-PLEN / 2, PLEN / 2, LY + LD, TOP, z0, z1, B, BC));
    const piv = new THREE.Group(); piv.position.set(0, LY + LD, z1); g.add(piv);
    const slab = sb(CH.x0, CH.x1, -CH.t, 0, 0, CH.d, MAT.concrete, CC); piv.add(slab);
    const groove = sb(CH.x0, CH.x1, -CH.t - 0.014, -CH.t, CH.d - 0.13, CH.d - 0.09, tealMat, tealMat); piv.add(groove);
    if (doCut) cut(g, { axis: 'x', at: WC, keep: 1, capMat: CC });
    return { g, piv, slab, groove, core, ends: ends.filter((e) => e.parent), fills: fills.filter((e) => e.parent) };
  };
  const PA = buildPanel(false), PB = buildPanel(true);
  // full version only: door + window frames (rise in front for the height check), red short lintel ghost, orange lintel-level line
  const frame = (x0, x1, y0, y1) => { const g = new THREE.Group(), t = 0.05; g.add(span(x0, x0 + t, y0, y1, -0.03, 0.03, timberMat, 0.006), span(x1 - t, x1, y0, y1, -0.03, 0.03, timberMat, 0.006), span(x0, x1, y1 - t, y1, -0.03, 0.03, timberMat, 0.006));
    if (y0 > PL + 0.01) g.add(span(x0, x1, y0, y0 + t, -0.03, 0.03, timberMat, 0.006)); return g; };
  const frames = [frame(DX0, DX1, PL, LY), frame(WX0, WX1, SILL, LY)]; frames.forEach((f) => PA.g.add(f));
  const shortL = block(WX1 - WX0, LD, 0.18, redGhost, { r: 0.008, at: V(WC, LY + LD / 2, 0.62) }); PA.g.add(shortL);
  const level = flowLine([V(-PLEN / 2 - 0.3, LY, PT / 2 + 0.05), V(PLEN / 2 + 0.3, LY, PT / 2 + 0.05)], { color: PP.orange, width: 0.03, dash: 0.12, gap: 0.07, opacity: 0.999 }); PA.g.add(level);
  // cut version only: steel in the section plane (just in front of the cap at x = WC), drops that fall clear of the drip groove
  const bx = WC - 0.012, NX = V(1, 0, 0);
  const barTop = flowLine([V(bx, -0.026, CH.d - 0.05), V(bx, -0.026, 0.02), V(bx, -0.026, -0.14), V(bx, -0.15, -0.15)], { color: PP.steel, width: 0.02, dash: 0.04, gap: 0.0001, normal: NX, opacity: 0.999 });
  const barBot = flowLine([V(bx, -0.076, CH.d - 0.05), V(bx, -0.076, -0.1)], { color: PAL.red, width: 0.02, dash: 0.04, gap: 0.0001, normal: NX, opacity: 0.999 });
  PB.piv.add(barTop, barBot);
  [[-0.16, -0.155], [-0.05, -0.155]].forEach(([z, y]) => PB.piv.add(block(0.006, 0.026, 0.026, steelMat, { r: 0.003, at: V(bx, y, z) })));
  const barTopM = barTop.children[0].material;
  const drops = []; for (let i = 0; i < 8; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 0.02), dropMat); d.userData.p = [WC + 0.12 + (i % 4) * 0.16, (i * 0.37) % 1]; PB.g.add(d); drops.push(d); }

  // ================= 3. the stair (snap in, then explode) =================
  const S0 = 6.3, N = 7, R = 0.2, G = 0.4, SZ0 = -2.6, SZ1 = -1.4, ANG = Math.atan2(R, G), LZ0 = -3.8, LTOP = N * R;
  const sp = (x, y, z) => V(X + x, y, z);
  const stairG = new THREE.Group(); root.add(stairG);
  const stepsG = new THREE.Group(); stairG.add(stepsG);
  const steps = []; for (let i = 0; i < N; i++) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, R); sh.lineTo(G, R); sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: SZ1 - SZ0, bevelEnabled: false }); const m = new THREE.Mesh(geo, MAT.concrete); m.castShadow = m.receiveShadow = true;
    m.position.set(S0 + i * G, i * R, SZ0); stepsG.add(m); steps.push(m); }
  const waist = (() => { const L = Math.hypot(N * G, N * R), th = 0.14; const m = block(L, th, SZ1 - SZ0, MAT.concrete, { r: 0.01 }); m.rotation.z = ANG;
    m.position.set(S0 + (N * G) / 2 + (th / 2) * Math.sin(ANG), (N * R) / 2 - (th / 2) * Math.cos(ANG), (SZ0 + SZ1) / 2); stairG.add(m); return m; })();
  const waistSteel = new THREE.Group(); stairG.add(waistSteel);
  { const L = Math.hypot(N * G, N * R) - 0.12; [-0.45, -0.15, 0.15, 0.45].forEach((dz) => { const b = block(L, 0.018, 0.018, steelMat, { r: 0.003 }); b.rotation.z = ANG; b.position.set(S0 + (N * G) / 2 - 0.014 * Math.sin(ANG), (N * R) / 2 + 0.014 * Math.cos(ANG), (SZ0 + SZ1) / 2 + dz); waistSteel.add(b); });
    for (let k = 0; k < 6; k++) { const s = 0.3 + k * 0.5; const b = block(0.018, 0.018, SZ1 - SZ0 - 0.12, steelMat, { r: 0.003 }); b.position.set(S0 + s * Math.cos(ANG) - 0.03 * Math.sin(ANG), s * Math.sin(ANG) + 0.03 * Math.cos(ANG), (SZ0 + SZ1) / 2); waistSteel.add(b); } }
  const waistSteelM = meshesOf(waistSteel);
  const landing = span(S0 + N * G, S0 + N * G + 1.2, LTOP - 0.15, LTOP, LZ0, SZ1, MAT.concrete, 0.012); stairG.add(landing);
  const support = span(S0 + N * G + 0.95, S0 + N * G + 1.2, 0, LTOP - 0.15, LZ0, SZ1, MAT.brick, 0.01); stairG.add(support);
  const supportCalm = support.material;
  const nextBars = new THREE.Group(); stairG.add(nextBars);
  [-3.65, -3.35, -3.05, -2.75].forEach((z) => { const L = 0.9; const b = block(L, 0.022, 0.022, steelMat, { r: 0.003 }); b.rotation.z = -ANG; b.position.set(S0 + N * G - (L / 2) * Math.cos(ANG) + 0.85, LTOP - 0.06 + (L / 2) * Math.sin(ANG), z); nextBars.add(b); });
  const nextBarsM = meshesOf(nextBars);
  const BX = S0 + 4 * G - 0.05; const sBeam = new THREE.Group(); stairG.add(sBeam);
  sBeam.add(span(BX - 0.11, BX + 0.11, 2.9, 3.15, LZ0 - 0.15, SZ1 + 0.2, MAT.concrete, 0.012), span(BX - 0.11, BX + 0.11, 0, 2.9, LZ0 - 0.15, LZ0, MAT.concrete, 0.012), span(BX - 0.11, BX + 0.11, 0, 2.9, SZ1 + 0.05, SZ1 + 0.2, MAT.concrete, 0.012));
  const uneven = span(S0 + 3 * G, S0 + 4 * G, 4 * R, 4 * R + 0.08, SZ0, SZ1, redMat, 0.006); stairG.add(uneven);
  const headLine = flowLine([V(BX, 4 * R + 0.02, -2.0), V(BX, 2.89, -2.0)], { color: PP.orange, width: 0.035, dash: 0.1, gap: 0.06, opacity: 0.999 }); stairG.add(headLine);
  const fixes = [1, 3, 5].map((i) => new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 16), tealMat)); fixes.push(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 16), tealMat));
  fixes.forEach((f, k) => { const i = [1, 3, 5, 7][k]; f.position.set(k < 3 ? S0 + i * G + G / 2 : S0 + N * G + 0.3, k < 3 ? (i + 1) * R + 0.016 : LTOP + 0.016, SZ1 - 0.1); stairG.add(f); });

  // ---------- helpers ----------
  const growY = (o, u) => { o.visible = u > 0.001; o.scale.set(1, Math.max(0.001, easeOut(u)), 1); };
  const pop = (o, t, t0, dur = 0.45, drop = 0.6) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.015 }); };
  const lineA = (l, a) => { l.visible = a > 0.01; l.children.forEach((m) => (m.material.opacity = Math.max(0.001, a))); };
  const explodeU = (t) => ease(prog(t, T.carry - 0.2, 1.0)) * (1 - ease(prog(t, T.lintel + 0.9, 1.1)));
  const lintelIn = (t) => easeOut(prog(t, T.lintel - 0.1, 0.8));
  const bandU = (t, i) => ease(prog(t, T.cont + i * 0.5, 0.7));
  const cutOn = (t) => t >= T.c14 - 0.2 && t < T.stair + 0.6;
  const shadeU = (t) => easeOut(prog(t, T.chajjas - 0.2, 0.9));
  const droop = (t) => SLOPE + 0.2 * ease(prog(t, T.wrong, 0.8)) * (1 - ease(prog(t, T.eng16, 0.8)));
  const stairExU = (t) => ease(prog(t, T.s24 + 0.2, 1.1)) * (1 - ease(prog(t, T.s26, 1.0)));

  function update(t) {
    root.visible = t >= from;
    if (!root.visible) return;
    const after = t >= to;
    // --- walls: openings glow (the gap), upper layer lifts, lintels slide in, the band traces around
    glowMat.opacity = after ? 0 : 0.42 * vis(t, T.gap - 0.2, T.lintel + 0.4, 0.4, 0.5);
    walls.forEach((w) => w.glows.forEach((g) => (g.visible = glowMat.opacity > 0.01)));
    const eu = explodeU(t); walls.forEach((w) => { w.lint.position.y = GAPY * eu; w.upper.position.y = 2 * GAPY * eu; });
    guideMat.opacity = 0.42 * eu; guides.visible = eu > 0.01;
    const li = lintelIn(t), hotL = t >= T.lintel && t < T.cont;
    walls.forEach((w, i) => { const bu = bandU(t, i);
      w.lintels.forEach((l) => { l.visible = li > 0 && bu < 0.999; l.position.z = 1.3 * (1 - li); }); setMat(w.ltM, hotL ? M.orange : MAT.lintel);
      w.infill.forEach((m) => (m.visible = bu < 0.999));
      w.band.visible = bu > 0.001; w.band.scale.set(Math.max(0.001, bu), 1, 1); w.band.material = t >= T.cont && t < T.eng5 ? M.orange : bandMats[i]; });
    // house chajjas
    { const su = shadeU(t); hShades.forEach((s) => { s.g.visible = su > 0.002; s.g.scale.z = Math.max(0.001, su); s.m.material = t >= T.chajjas && t < T.c14 ? M.orange : MAT.concrete; }); }
    // schedule print
    sched.material.opacity = after ? 0 : 0.97 * vis(t, T.drawing5 - 0.2, T.checks + 0.4, 0.6, 0.5); sched.visible = sched.material.opacity > 0.004;

    // --- detail wall
    const showB = !after && cutOn(t); PA.g.visible = t >= T.eng5 - 0.6 && !showB; PB.g.visible = showB;
    { const u = after ? 1 : prog(t, T.eng5 - 0.6, 0.9); PA.g.scale.set(1, Math.max(0.001, easeOut(u)), 1); }
    const bearU = t < T.checks ? 1 : ease(prog(t, T.rest - 0.1, 0.7));
    [PA, PB].forEach((P) => {
      P.ends.forEach((e) => { e.visible = bearU > 0.01; e.scale.set(Math.max(0.001, bearU), 1, 1); e.material = t >= T.rest && t < T.height ? tealMat : MAT.lintel; });
      P.fills.forEach((f) => (f.visible = bearU < 0.999));
      const su = shadeU(t); P.piv.visible = su > 0.002; P.piv.scale.set(1, 1, Math.max(0.001, su)); P.piv.rotation.x = droop(t);
      P.slab.material = t >= T.chajjas && t < T.c14 ? M.orange : (P === PB ? [MAT.concrete, MAT.concreteCut, MAT.concrete, MAT.concrete, MAT.concrete, MAT.concrete] : MAT.concrete);
      P.groove.visible = t >= T.drip - 0.1 && t < T.stair + 0.6 && !after; P.groove.scale.set(1, 1, Math.max(0.001, ease(prog(t, T.drip - 0.1, 0.4))));
    });
    // red short lintel (stops at the edge)
    { const a = after ? 0 : vis(t, T.edge, T.ask8 + 0.3, 0.3, 0.4); shortL.visible = a > 0.01; redGhost.opacity = 0.85 * a * (0.75 + 0.25 * Math.cos((t - T.edge) * 9)); }
    // frames rise in front and line up under the lintel level
    { const u = ease(prog(t, T.levels + 0.3, 1.0)), back = ease(prog(t, T.now11 + 0.3, 0.9)), show = t >= T.levels;
      frames.forEach((f, i) => { f.visible = show; f.position.set(0, -0.5 * (1 - u) + (i ? 0.0 : 0.0), 0.42 * (1 - back) + 0.0); }); }
    lineA(level, after ? 0 : vis(t, T.levels, T.sun, 0.35, 0.4));
    // steel in the cut: near the top (orange) → at the bottom (red, droop) → back at the top (teal) → calm steel
    { const wr = t >= T.wrong && t < T.eng16 + 0.4; barTop.visible = showB && t >= T.top - 0.6 && !wr; barBot.visible = showB && wr;
      barTopM.color.set(t < T.wrong ? PP.orange : t < T.slopes ? COL.teal : PP.steel); }
    { const ra = showB ? vis(t, T.water - 0.2, T.stair, 0.3, 0.4) : 0; dropMat.opacity = 0.9 * ra; const th = SLOPE, y0 = LY + LD, z0 = PT / 2;
      drops.forEach((d) => { const [x, ph] = d.userData.p; d.visible = ra > 0.01; const p = (((t * 0.7 + ph) % 1) + 1) % 1; let y, z;
        if (p < 0.5) { const s = lerp(0.05, CH.d, p / 0.5); y = y0 + 0.012 * Math.cos(th) - s * Math.sin(th); z = z0 + 0.012 * Math.sin(th) + s * Math.cos(th); }
        else { const s = CH.d - 0.11; y = y0 - CH.t - s * Math.sin(th) - 1.1 * ((p - 0.5) / 0.5); z = z0 + s * Math.cos(th); }
        d.position.set(x, y, z); }); }

    // --- stair: snaps in on "staircase", steps lift off on S29_24
    const tt = t; stairG.visible = t >= T.stair - 0.3;
    pop(waist, tt, T.stair - 0.25, 0.45, 0.5); pop(landing, tt, T.stair - 0.1, 0.45, 0.5); pop(support, tt, T.stair - 0.1, 0.45, 0.5);
    { const u = prog(tt, T.safety - 0.6, 0.8); sBeam.visible = u > 0; snap(sBeam, Math.min(1, u), { drop: 0.9, settle: 0.015 }); }
    const ex = stairExU(t);
    steps.forEach((s, i) => { const u = (tt - (T.stair + 0.1 + i * 0.16)) / 0.45; s.visible = u > 0; const y0 = i * R + 0.9 * ex; s.position.y = y0 + (u < 1 ? 0.7 * (1 - easeOut(Math.max(0, u) / 0.82 > 1 ? 1 : Math.max(0, u) / 0.82)) : 0); });
    waistSteel.visible = ex > 0.02; setMat(waistSteelM, t >= T.slab24 && t < T.landing ? M.orange : steelMat);
    support.material = t >= T.landing && t < T.bars ? M.orange : supportCalm;
    nextBars.visible = t >= T.bars - 0.2; nextBars.scale.setScalar(Math.max(0.001, ease(prog(t, T.bars - 0.2, 0.5)))); setMat(nextBarsM, t >= T.bars && t < T.eng25 ? M.orange : steelMat);
    { const a = after ? 0 : vis(t, T.uneven - 0.1, T.headroom, 0.25, 0.4); uneven.visible = a > 0.02; uneven.scale.set(1, Math.max(0.001, a), 1); }
    lineA(headLine, after ? 0 : vis(t, T.headroom, T.s24, 0.3, 0.4)); headLine.scale.set(1, 1, 1);
    fixes.forEach((f, k) => { const u = after ? 0 : ease(prog(t, T.handrail + k * 0.15, 0.35)) * (1 - ease(prog(t, T.s24, 0.4))); f.visible = u > 0.01; f.scale.setScalar(Math.max(0.001, u)); });
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, eu = explodeU(t);
    // S29_1–3
    L(hp(0.05, 1.1, HD + 0.02), { dx: 90, dy: -190 }, 'EVERY OPENING · A GAP', { side: 1, hot: true }, vis(t, T.gap + 0.1, T.carry, 0.3, 0.3));
    L(hp(-HW + 0.5, TOP + 2 * GAPY * eu, HD), { dx: -40, dy: -110 }, 'THE WALL ABOVE', { side: -1, sub: 'WHAT CARRIES IT?' }, vis(t, T.carry + 0.4, T.lintel, 0.3, 0.3));
    L(hp(1.45, LY + LD + GAPY * eu, HD + 0.02), { dx: 30, dy: -190 }, 'LINTEL', { side: 1, hot: true, sub: 'SMALL CONCRETE BEAM' }, vis(t, T.lintel + 0.3, T.joined, 0.3, 0.3));
    // S29_4–5
    L(hp(HW, LY + LD, 0.3), { dx: 40, dy: -200 }, 'LINTEL BAND', { side: 1, hot: t < T.eng5, sub: 'ONE CONTINUOUS BAND' }, vis(t, T.cont + 0.6, T.checks, 0.3, 0.4));
    env.chip('YOUR ENGINEER DECIDES', 1180, 300, { kind: 'teal', a: vis(t, T.eng5, T.checks, 0.3, 0.4), size: 20 });
    L(V(X + HX + 0.2 + 0.4, 0.02, 2.3 - 0.3), { dx: 110, dy: -90 }, 'SIZE + STEEL FOR EACH', { side: 1, sub: 'ON THE DRAWING' }, vis(t, T.size, T.checks, 0.3, 0.4));
    // S29_6–8: bearing
    L(pp(WX0 - BEAR / 2, LY + LD, PT / 2), { dx: -80, dy: -150 }, 'BEARS ON THE WALL', { side: -1, color: COL.teal, sub: 'BOTH SIDES' }, vis(t, T.rest + 0.4, T.height, 0.3, 0.4));
    L(pp(WX1 + BEAR / 2, LY + LD, PT / 2), { dx: 110, dy: 100 }, 'BEARING', { side: 1, color: COL.teal }, vis(t, T.both, T.height, 0.3, 0.4));
    { const a = vis(t, T.edge + 0.25, T.ask8 + 0.3, 0.3, 0.4); if (a > 0) { const q = env.proj(pp(WX1, LY + LD, 0.62)); L(q, { dx: 120, dy: -150 }, 'STOPS AT THE EDGE', { side: 1, color: COL.red }, a); env.cross(q[0] + 30, q[1] - 40, 14, a, COL.red); } }
    env.chip('HOW MUCH BEARING? ASK YOUR ENGINEER', 1180, 300, { kind: 'teal', a: vis(t, T.ask8, T.height, 0.3, 0.4), size: 18 });
    // S29_9–11: height
    L(pp(PLEN / 2 + 0.3, LY, PT / 2 + 0.05), { dx: 80, dy: -140 }, 'LINTEL LEVEL', { side: 1, hot: true, sub: 'SETS DOOR + WINDOW HEIGHTS' }, vis(t, T.levels + 0.3, T.sun, 0.3, 0.4));
    { const a = vis(t, T.match, T.sun, 0.25, 0.4); if (a > 0) { const q1 = env.proj(pp((DX0 + DX1) / 2, LY - 0.25, 0.45)), q2 = env.proj(pp(WC, LY - 0.25, 0.45));
      env.tick(q1[0], q1[1], 20, a * ease(prog(t, T.match, 0.4)), COL.teal); env.tick(q2[0], q2[1], 20, a * ease(prog(t, T.match + 0.2, 0.4)), COL.teal);
      L(pp(DX0, 0.9, 0.45), { dx: -90, dy: -120 }, 'MATCHES DRAWING + FRAMES', { side: -1, color: COL.teal }, a * ease(prog(t, T.frames, 0.4))); } }
    // S29_12–17: chajja
    L(pp(CH.x1, LY + LD, PT / 2 + 0.5), { dx: 90, dy: -150 }, 'SUNSHADE · CHAJJA', { side: 1, hot: t < T.c14, sub: 'FROM LINTEL LEVEL' }, vis(t, T.chajjas + 0.3, T.nothing, 0.3, 0.3));
    L(pp(CH.x1 - 0.1, LY - 0.05, PT / 2 + 0.45), { dx: 100, dy: 60 }, 'NOTHING UNDERNEATH', { side: 1, sub: 'A CANTILEVER' }, vis(t, T.nothing + 0.2, T.c14, 0.3, 0.4));
    { const a = vis(t, T.top, T.wrong, 0.3, 0.3); if (a > 0) L(pp(bx, LY + LD - 0.03, PT / 2 + 0.4), { dx: 60, dy: -150 }, 'MAIN STEEL NEAR THE TOP', { side: 1, hot: true }, a); }
    { const a = vis(t, T.anchored, T.wrong, 0.3, 0.3); if (a > 0) L(pp(bx, LY + 0.05, PT / 2 - 0.05), { dx: -120, dy: 80 }, 'ANCHORED BACK INTO THE LINTEL', { side: -1 }, a); }
    { const a = vis(t, T.wrong + 0.3, T.eng16, 0.3, 0.4); if (a > 0) { const q = env.proj(pp(bx, LY + LD - 0.15, PT / 2 + 0.45)); L(q, { dx: 90, dy: 110 }, 'STEEL AT THE WRONG LEVEL', { side: 1, color: COL.red, sub: 'A CLASSIC SITE MISTAKE' }, a); env.cross(q[0] + 30, q[1] - 40, 14, a, COL.red); } }
    { const a = vis(t, T.eng16, T.slopes, 0.3, 0.4); env.chip('ENGINEER CHECKS · BEFORE THE CONCRETE', 1180, 300, { kind: 'teal', a, size: 18 }); if (a > 0) { const q = env.proj(pp(bx, LY + LD - 0.03, PT / 2 + 0.3)); env.tick(q[0], q[1] - 40, 20, a * ease(prog(t, T.eng16 + 0.6, 0.4)), COL.teal); } }
    L(pp(bx, LY + LD + 0.02, PT / 2 + 0.35), { dx: 60, dy: -140 }, 'TOP SLOPES AWAY', { side: 1 }, vis(t, T.slopes + 0.2, T.stair, 0.3, 0.4));
    L(pp(bx, LY + LD - CH.t - 0.04, PT / 2 + CH.d - 0.12), { dx: 120, dy: 70 }, 'DRIP GROOVE', { side: 1, color: COL.teal, sub: "WATER DOESN'T RUN BACK" }, vis(t, T.drip + 0.3, T.stair, 0.3, 0.4));
    // S29_18–23: stair
    L(sp(S0 + 1.2, 0.9, SZ1), { dx: -90, dy: -170 }, 'STAIRCASE', { side: -1, sub: 'THE DETAILS DECIDE SAFETY' }, vis(t, T.stair + 0.6, T.step20, 0.3, 0.4));
    { const a = vis(t, T.step20, T.headroom, 0.3, 0.4); if (a > 0) { for (let i = 0; i < N; i++) { if (i === 3 && t >= T.uneven - 0.1) continue; const q = env.proj(sp(S0 + i * G + 0.05, (i + 1) * R + 0.02, SZ1));
        env.tick(q[0], q[1] - 26, 16, a * ease(prog(t, T.step20 + 0.2 + i * 0.18, 0.3)), COL.teal); }
      L(sp(S0 + 2 * G, 3 * R, SZ1), { dx: -110, dy: -150 }, 'HEIGHT + DEPTH AS DRAWN', t < T.uneven ? { side: -1, hot: true } : { side: -1, color: COL.teal }, a * ease(prog(t, T.hgt20, 0.4))); } }
    { const a = vis(t, T.uneven + 0.15, T.headroom, 0.3, 0.4); if (a > 0) { const q = env.proj(sp(S0 + 3.5 * G, 4 * R + 0.08, SZ1)); L(q, { dx: 110, dy: 90 }, 'UNEVEN STEP · TRIPS PEOPLE', { side: 1, color: COL.red }, a); env.cross(q[0], q[1] - 34, 13, a, COL.red); } }
    L(sp(BX, 2.0, -2.0), { dx: -120, dy: -140 }, 'HEADROOM', { side: -1, hot: true, sub: 'UNDER EVERY BEAM OR SLAB' }, vis(t, T.headroom + 0.3, T.s24, 0.3, 0.4));
    L(sp(S0 + 5.5 * G, 6 * R + 0.03, SZ1 - 0.1), { dx: 100, dy: -130 }, 'HANDRAIL FIXINGS', { side: 1, color: COL.teal, sub: 'PLAN BEFORE FINISHING' }, vis(t, T.handrail + 0.4, T.s24, 0.3, 0.4));
    // S29_24–25: exploded stair
    { const ex = stairExU(t);
      L(sp(S0 + 0.9, 0.48, SZ1 - 0.25), { dx: -110, dy: -120 - 100 * ex }, 'STAIR SLAB STEEL', { side: -1, num: 1, hot: t >= T.slab24 && t < T.landing }, vis(t, T.slab24, T.s26, 0.3, 0.4));
      L(sp(S0 + N * G + 1.08, 0.7, SZ1), { dx: 70, dy: -60 }, 'LANDING SUPPORT', { side: 1, num: 2, hot: t >= T.landing && t < T.bars }, vis(t, T.landing, T.s26, 0.3, 0.4));
      L(sp(S0 + N * G + 0.45, LTOP + 0.2, -3.2), { dx: -60, dy: -200 }, 'BARS FOR THE NEXT FLIGHT', { side: -1, num: 3, hot: t >= T.bars && t < T.eng25 }, vis(t, T.bars + 0.2, T.s26, 0.3, 0.4)); }
    env.chip('ALL STRUCTURAL · ENGINEER CONFIRMS BEFORE THE POUR', 1180, 300, { kind: 'teal', a: vis(t, T.eng25 - 0.6, T.s26 + 0.4, 0.3, 0.4), size: 18 });
  }

  const KH = (o) => Object.assign({ dx: HX, fy: 1.2, fz: HZ + 1.2, yaw: -20, pitch: 18, dist: 15, tx: 1200, ty: 590 }, o);
  const KP = (o) => Object.assign({ dx: PX + 0.3, fy: 1.1, fz: PZ + 0.4, yaw: -16, pitch: 14, dist: 13, tx: 1250, ty: 560 }, o);
  const KS = (o) => Object.assign({ dx: 8.5, fy: 1.4, fz: -2.2, yaw: -24, pitch: 22, dist: 15, tx: 1130, ty: 600 }, o);
  return {
    from, to, update, draw,
    verbs: ['EXPLODE', 'CUT', 'SNAP'],
    keys: [
      K(from, 29, { dx: -1.0, fy: 0.9, fz: -0.8, yaw: -24, pitch: 30, dist: 32, tx: 1190, ty: 580 }),
      K(T.gap - 0.6, 29, KH({})),
      K(T.carry - 0.2, 29, KH({ fy: 1.7, pitch: 20, dist: 16.5, ty: 610 })),
      K(T.lintel + 1.8, 29, KH({ fy: 1.5, pitch: 20, dist: 15.5, ty: 600 })),
      K(T.joined, 29, KH({ fy: 1.2, fz: HZ, yaw: -26, pitch: 30, dist: 17.5, ty: 600 })),
      K(T.bandName + 0.3, 29, KH({ fy: 1.2, fz: HZ, yaw: -26, pitch: 30, dist: 17, ty: 600 })),
      K(T.drawing5 - 0.4, 29, KH({ fy: 0.8, fz: HZ + 2.4, yaw: -22, pitch: 38, dist: 19, ty: 580 })),
      K(T.checks - 0.3, 29, KP({})),
      K(T.rest - 0.2, 29, KP({ dx: PX + WC, fy: 1.3, dist: 11.5 })),
      K(T.ask8 + 0.6, 29, KP({ dx: PX + WC, fy: 1.3, dist: 11.2 })),
      K(T.height - 0.2, 29, KP({ dist: 13.5 })),
      K(T.now11 + 0.4, 29, KP({ dist: 13 })),
      K(T.sun - 0.1, 29, KP({ dx: PX + WC, fy: 1.3, fz: PZ + 0.6, yaw: -24, pitch: 18, dist: 9.5 })),
      K(T.cant + 0.4, 29, KP({ dx: PX + WC, fy: 1.2, fz: PZ + 0.6, yaw: -24, pitch: 16, dist: 9.0 })),
      K(T.c14 + 0.2, 29, KP({ dx: PX + WC + 0.3, fy: 1.45, fz: PZ + 0.5, yaw: -46, pitch: 10, dist: 6.4, ty: 500 })),
      K(T.anchored + 0.4, 29, KP({ dx: PX + WC + 0.3, fy: 1.45, fz: PZ + 0.45, yaw: -46, pitch: 10, dist: 6.1, ty: 500 })),
      K(T.slopes - 0.3, 29, KP({ dx: PX + WC + 0.3, fy: 1.35, fz: PZ + 0.55, yaw: -44, pitch: 12, dist: 6.8, ty: 500 })),
      K(tl.end('S29_17') - 1.3, 29, KP({ dx: PX + WC + 0.3, fy: 1.35, fz: PZ + 0.55, yaw: -44, pitch: 12, dist: 7.1, ty: 500 })),
      K(tl.end('S29_17') + 0.2, 29, { dx: 4.6, fy: 1.2, fz: -1.8, yaw: -24, pitch: 22, dist: 21, tx: 1230, ty: 590 }),
      K(Math.max(T.stair + 0.9, tl.end('S29_17') + 1.6), 29, KS({})),
      K(T.step20, 29, KS({ fy: 1.0, dist: 13.5, pitch: 20 })),
      K(T.headroom - 0.2, 29, KS({ fy: 1.6, dist: 14.5, pitch: 18, ty: 610 })),
      K(T.handrail + 0.5, 29, KS({ fy: 1.4, dist: 13.8, pitch: 22 })),
      K(T.s24 + 0.2, 29, KS({ fy: 1.6, fz: -2.6, dist: 15.5, pitch: 26 })),
      K(T.eng25 + 0.4, 29, KS({ fy: 1.6, fz: -2.6, dist: 15, pitch: 26 })),
      K(T.s26, 29, { dx: 1.5, fy: 1.0, fz: -1.2, yaw: -22, pitch: 30, dist: 34, tx: 1190, ty: 590 }),
      K(T.who + 0.4, 29, { dx: 3.2, fy: 1.0, fz: -1.2, yaw: -22, pitch: 30, dist: 33, tx: 1190, ty: 590 }),
    ],
    heads: [
      [from, 'Every opening is a *gap*.', 'Each door and window breaks the wall.'],
      [T.carry - 0.3, 'What carries the wall *above*?'],
      [at('S29_3'), 'That is the *lintel*.', 'A small concrete beam over each opening.'],
      [at('S29_4'), 'Or one lintel *band*.', 'Joined into one continuous band around the walls.'],
      [at('S29_5'), 'Your engineer *decides*.', 'The drawing should show the size and steel for each.'],
      [at('S29_6'), 'Two site *checks*.'],
      [at('S29_7'), 'Rest on *both* sides.', 'Not stopping right at the edge. Ask your engineer how much bearing.'],
      [at('S29_9'), 'Lintels set the *height*.', 'Match the drawing and the door and window frames you planned.'],
      [at('S29_12'), 'Sunshades, or *chajjas*.', 'From lintel level, to shade windows and keep rain off.'],
      [at('S29_13'), 'It is a *cantilever*.', 'It sticks out with nothing underneath.'],
      [at('S29_14'), 'Main steel near the *top*.', 'Anchored back properly into the lintel or beam.'],
      [at('S29_15'), 'Steel at the wrong *level*.', 'A classic site mistake. Have your engineer check it before the concrete.'],
      [at('S29_17'), 'Slope it, groove it, *drip*.', 'The top slopes away; a drip groove underneath.'],
      [at('S29_18'), 'Now the *staircase*.', 'Its position was fixed in the design. On site, the details decide safety.'],
      [at('S29_20'), 'Every step *matches*.', 'Height and depth as drawn. Uneven steps trip people.'],
      [at('S29_22'), 'Check the *headroom*.', 'Under every beam or slab. Plan the handrail fixings before finishing.'],
      [at('S29_24'), 'Inside, it is *structural*.', 'Stair slab steel, landing support, bars for the next flight.'],
      [T.s26, 'Frame and walls, *done*.', 'Now, who checked all of it?'],
    ],
    figs: [
      [from, 'The walls stage · openings in brick · not to scale'],
      [T.carry - 0.3, 'Teardown along Y: wall below, lintel layer, wall above · not to scale'],
      [at('S29_4'), 'Separate lintels vs one continuous lintel band · not to scale'],
      [at('S29_6'), 'Detail wall: bearing and lintel level · not to scale'],
      [at('S29_12'), 'Chajja at lintel level · section through the cantilever · not to scale'],
      [at('S29_18'), 'Stylised stair flight, landing and beam · not to scale'],
      [at('S29_24'), 'Stair exploded: slab steel, landing support, next-flight bars · not to scale'],
    ],
    notes: [
      [at('S29_4') + 0.4, at('S29_6'), '[LINTEL OR LINTEL BAND · CONFIRM WITH YOUR ENGINEER]'],
      [at('S29_7') + 0.4, at('S29_9'), '[BEARING LENGTH · CONFIRM WITH YOUR ENGINEER]'],
      [at('S29_14') + 0.4, at('S29_18'), '[CANTILEVER STEEL + DRIP DETAIL · CONFIRM WITH YOUR ENGINEER]'],
      [at('S29_20') + 0.4, at('S29_24'), '[STEP + HEADROOM RULES · YOUR ARCHITECT / LOCAL BUILDING RULES]'],
      [at('S29_24') + 0.6, T.s26, '[CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['gap', 'lintel', 'band', 'decides', 'both', 'height', 'chajjas', 'cantilevers', 'top', 'mistake', 'drip', 'staircase', 'headroom', 'structural'],
  };
}
