// S38 · Bathrooms on three budgets — lead verb STACK (data physicalization), support SNAP (layers + fittings click in) and TURN
// (water flows to the drain in the bucket test). Script: scripts/M01/part_8.md § S38. Budgets in words only (LOW · MID · HIGH):
// no amounts, no sizes, no digits. Each budget gets a stack beside its bathroom: the same four hidden blocks at the bottom of every
// stack, then "looks and features" blocks on top (demo values, relative heights only).
// Beats (all on the narrator's word via env.tl):
//   S38_1–4   one cut-away bathroom snaps up, two copies slide out: LOW · MID · HIGH printed on the table
//   S38_5–9   what never changes snaps into all three, each arriving orange on its word: waterproofing (floor + up the walls),
//             slope to the drain (orange flow on the screed), floor trap, pipes with a pressure gauge; the matching base block
//             rises in every stack
//   S38_10–11 plain tiles cover it all (hidden) · MID: good tiles lift, leak behind — red (mistake)
//   S38_12    the three base stacks glow orange: SAME AT EVERY BUDGET
//   S38_13–18 LOW (function, orange top block): simple fittings, grip floor tiles, splash-zone wall tiles, exhaust + air arrows
//   S38_19–23 MID (comfort, orange block): better fittings, wipe-clean wall tiles, glass dry/wet divider, cabinet, light strip
//   S38_24–29 HIGH (looks, orange block): larger tiles, concealed fittings (x-ray trace inside the wall), bench + niche,
//             teal PLAN ACCESS
//   S38_30–34 bucket test on MID (orange bucket): water pours, teal arrows run to the trap (TURN) · red front-row sample with water
//             sitting in a corner · tap rings for hollow spots, ring on the joints near the trap
//   S38_35–37 base stacks orange again: hidden things first · ghost block "upgrade later" on LOW · bridge to paint (wide)
// After `to` the station keeps its three dressed bathrooms and calm stacks; bucket, water, mistake, sample, ghost and labels are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printText, flowLine, snap, ease, easeOut, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, n = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const timberMat = std(PP.timber, 0.8), memMat = std('#4F6273', 0.7), trapMat = std('#A9B1B8', 0.35, { metalness: 0.5 }), grateMat = std('#5D666E', 0.5, { metalness: 0.4 });
  const pipeMat = std('#3C7FC0', 0.5), ceramic = std('#EFEEE9', 0.35), chrome = std('#C9CED3', 0.25, { metalness: 0.7 }), fanMat = std('#B9BDC0', 0.6), darkMat = std('#26303A', 0.9);
  const glassMat = new THREE.MeshStandardMaterial({ color: '#BFE3F2', roughness: 0.05, transparent: true, opacity: 0.3, depthWrite: false });
  const lightMat = std('#FFE7B0', 0.5, { emissive: '#FFD27A', emissiveIntensity: 0.9 });
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.8, depthWrite: false });
  const ghostMat = new THREE.MeshStandardMaterial({ color: PP.tile, roughness: 0.6, transparent: true, opacity: 0.35, depthWrite: false });
  const calmTop = std('#E6DED0', 0.6);
  const tbox = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  const cyl = (r0, r1, h, mat, x = 0, y = 0, z = 0, seg = 28) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
  // ceramic tile material with joints (canvas, built once): ts = tile size in model units, (u, v) = face size
  const tileMat = (ts, u, v, { grip = false, rough = 0.5, base = PP.tile } = {}) => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    x.fillStyle = base; x.fillRect(0, 0, 128, 128); x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(6, 6, 116, 50);
    if (grip) { x.fillStyle = 'rgba(40,52,62,0.35)'; for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(14 + i * 17 + (j % 2) * 6, 14 + j * 17, 2.6, 0, 7); x.fill(); } }
    x.strokeStyle = 'rgba(244,247,250,0.85)'; x.lineWidth = 5; x.strokeRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(u / ts, v / ts); t.anisotropy = 8;
    return std('#FFFFFF', rough, { map: t }); };
  const grow = (o, u, axis = 'xyz') => { o.visible = u > 0.001; const s = Math.max(0.001, easeOut(Math.min(1, u))); if (axis === 'y') o.scale.set(1, s, 1); else o.scale.setScalar(s); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.6) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setMat = (list, m) => list.forEach((o) => { if (o.material !== m) o.material = m; });
  const meshes = (g) => { const a = []; g.traverse((o) => { if (o.isMesh) a.push(o); }); return a; };
  const fl = (g, a) => { g.visible = a > 0.01; g.traverse((m) => { if (m.material) { m.material.opacity = a; m.material.transparent = true; } }); };

  // ---------- layout ----------
  const BX = [-6.6, -0.2, 6.2], ZB = -2.4, SXO = 2.55, SZ = -2.2, NAMES = ['LOW', 'MID', 'HIGH'];
  // floor group: tilted screed + tile, falling toward the trap (back-right, in the shower corner)
  const FL = { x: -0.075, y: 0.25, z: 0.075, rz: -0.025, rx: -0.02 };
  const TRAP = V(1.0, 0, -0.5);                           // trap, floor-group local

  // ---------- one bathroom (cut-away: back + right wall, open front + left) ----------
  function makeBath(i) {
    const g = new THREE.Group(); g.position.set(BX[i], 0, ZB); root.add(g);
    const shell = new THREE.Group(); g.add(shell);
    shell.add(span(-1.55, 1.5, 0, 0.16, -1.2, 1.25, MAT.slab, 0.02), span(-1.55, 1.5, 0.16, 1.8, -1.2, -1.1, MAT.brick, 0.01), span(1.4, 1.5, 0.16, 1.8, -1.1, 1.25, MAT.brick, 0.01));
    // hidden layers
    const mem = new THREE.Group(); mem.add(span(-1.55, 1.4, 0.163, 0.183, -1.1, 1.25, memMat, 0.004), span(-1.55, 1.395, 0.183, 0.62, -1.097, -1.082, memMat, 0.003), span(1.382, 1.397, 0.183, 0.62, -1.082, 1.25, memMat, 0.003)); g.add(mem);
    const floor = new THREE.Group(); floor.position.set(FL.x, FL.y, FL.z); floor.rotation.set(FL.rx, 0, FL.rz); g.add(floor);
    const screed = tbox(2.94, 0.1, 2.34, MAT.screed, 0, -0.02, 0); floor.add(screed);
    const slopeArrows = new THREE.Group(); [[-1.1, 0.9], [-0.9, -0.6], [0.2, 0.95], [0.1, -0.9]].forEach(([x0, z0]) => slopeArrows.add(flowLine([V(x0, 0.04, z0), V((x0 + TRAP.x) / 2, 0.04, (z0 + TRAP.z) / 2 + 0.1), V(TRAP.x - 0.12, 0.04, TRAP.z + 0.05)], { color: PP.orange, width: 0.05, dash: 0.14, gap: 0.08, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 }))); floor.add(slopeArrows);
    const trap = new THREE.Group(); trap.add(cyl(0.13, 0.13, 0.03, trapMat, 0, 0.046, 0), cyl(0.09, 0.09, 0.036, grateMat, 0, 0.049, 0), cyl(0.06, 0.06, 0.12, trapMat, 0, -0.03, 0)); trap.position.copy(TRAP); floor.add(trap);
    const pipes = new THREE.Group();
    { const h = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 2.5, 16), pipeMat); h.rotation.z = Math.PI / 2; h.position.set(-0.1, 0.45, -1.07); pipes.add(h);
      pipes.add(cyl(0.022, 0.022, 1.0, pipeMat, 1.15, 0.95, -1.07, 16), cyl(0.022, 0.022, 0.32, pipeMat, -0.15, 0.6, -1.07, 16));
      const gz = new THREE.Group(); const face = cyl(0.075, 0.075, 0.03, std('#F3EFE6', 0.6), 0, 0, 0); face.rotation.x = Math.PI / 2; gz.add(face, tbox(0.008, 0.06, 0.01, darkMat, 0.015, 0.02, 0.02)); gz.children[1].rotation.z = -0.6; gz.position.set(-1.35, 0.45, -1.035); pipes.add(gz); }
    g.add(pipes);
    // plain finish (all three): floor tile + wall band
    const floorTile = tbox(2.94, 0.025, 2.34, tileMat(0.3, 2.94, 2.34), 0, 0.0455, 0); floor.add(floorTile);
    const band = new THREE.Group(); const bandB = tbox(2.935, 0.64, 0.02, tileMat(0.3, 2.935, 0.64), -0.0825, 0.58, -1.04), bandR = tbox(0.02, 0.64, 2.33, tileMat(0.3, 2.33, 0.64), 1.375, 0.58, 0.085); band.add(bandB, bandR); g.add(band);
    return { g, shell, mem, memM: meshes(mem), floor, screed, slopeArrows, trap, trapM: [trap.children[0], trap.children[2]], pipes, pipeM: meshes(pipes).filter((m) => m.material === pipeMat), floorTile, band, bandB, bandR };
  }
  const B = [0, 1, 2].map(makeBath);

  // ---------- per-budget dressing ----------
  // shared fittings (LOW + MID): WC with cistern, basin, shower head on an exposed riser
  const fittings = (b, ped) => { const f = new THREE.Group();
    const wc = new THREE.Group(); wc.add(block(0.34, 0.36, 0.48, ceramic, { r: 0.05, at: V(-0.95, 0.49, -0.72) }), block(0.36, 0.32, 0.14, ceramic, { r: 0.03, at: V(-0.95, 0.83, -0.96) }), block(0.36, 0.03, 0.44, ceramic, { r: 0.012, at: V(-0.95, 0.685, -0.7) })); f.add(wc);
    const basin = new THREE.Group(); basin.add(block(0.46, 0.13, 0.32, ceramic, { r: 0.04, at: V(-0.15, 0.86, -0.87) }), block(0.04, 0.1, 0.04, chrome, { r: 0.01, at: V(-0.15, 0.97, -0.98) }));
    if (ped) basin.add(block(0.12, 0.5, 0.12, ceramic, { r: 0.03, at: V(-0.15, 0.56, -0.9) })); f.add(basin);
    const sh = new THREE.Group(); const head = cyl(0.07, 0.07, 0.03, chrome, 1.15, 1.45, -0.9); sh.add(head, block(0.025, 0.025, 0.16, chrome, { r: 0.006, at: V(1.15, 1.47, -0.98) }), block(0.08, 0.06, 0.05, chrome, { r: 0.01, at: V(1.15, 1.0, -1.02) })); f.add(sh);
    b.g.add(f); return [wc, basin, sh]; };
  // LOW
  const L = B[0];
  const lowFit = fittings(L, true);
  const lowGrip = tileMat(0.3, 2.94, 2.34, { grip: true }), plainFloor = L.floorTile.material;
  const lowSplash = new THREE.Group(); lowSplash.add(tbox(1.035, 0.7, 0.02, tileMat(0.3, 1.035, 0.7), 0.8675, 1.25, -1.04), tbox(0.02, 0.7, 1.28, tileMat(0.3, 1.28, 0.7), 1.375, 1.25, -0.44)); L.g.add(lowSplash);
  const fan = new THREE.Group(); { const d = cyl(0.14, 0.14, 0.04, fanMat, 0, 0, 0); d.rotation.x = Math.PI / 2; fan.add(d); const b1 = tbox(0.22, 0.03, 0.012, darkMat, 0, 0, 0.022), b2 = tbox(0.03, 0.22, 0.012, darkMat, 0, 0, 0.022); fan.add(b1, b2); fan.position.set(-0.9, 1.45, -1.08); } L.g.add(fan);
  const air = flowLine([V(0.6, 0.55, 0.5), V(0.1, 1.0, 0.1), V(-0.5, 1.35, -0.6), V(-0.88, 1.45, -1.0)], { color: PP.label, width: 0.045, dash: 0.14, gap: 0.09, arrows: 2, opacity: 0.999 }); L.g.add(air);
  // MID
  const Md = B[1];
  const midFit = fittings(Md, false);
  const midUpper = new THREE.Group(); const wipe = (u, v) => tileMat(0.3, u, v, { rough: 0.22, base: '#C6D3DA' });
  midUpper.add(tbox(2.935, 0.7, 0.02, wipe(2.935, 0.7), -0.0825, 1.25, -1.04), tbox(0.02, 0.7, 2.33, wipe(2.33, 0.7), 1.375, 1.25, 0.085)); Md.g.add(midUpper);
  const divider = new THREE.Group(); divider.add(tbox(0.03, 1.25, 1.2, glassMat, 0.32, 0.93, -0.45), tbox(0.035, 0.03, 1.2, chrome, 0.32, 1.57, -0.45), tbox(0.035, 1.25, 0.03, chrome, 0.32, 0.93, 0.15)); Md.g.add(divider);
  const cabinet = new THREE.Group(); cabinet.add(block(0.55, 0.34, 0.14, timberMat, { r: 0.02, at: V(-0.15, 1.33, -0.96) }), block(0.6, 0.04, 0.18, timberMat, { r: 0.01, at: V(-0.15, 1.12, -0.94) })); Md.g.add(cabinet);
  const strip = tbox(1.4, 0.035, 0.035, lightMat, -0.6, 1.7, -1.075); Md.g.add(strip);
  // HIGH
  const H = B[2];
  const bigFloor = tileMat(0.6, 2.94, 2.34), bigBand = [tileMat(0.6, 2.935, 0.64), tileMat(0.6, 2.33, 0.64)], plainBand = [H.bandB.material, H.bandR.material];
  const hiUpper = new THREE.Group(); hiUpper.add(tbox(2.935, 0.9, 0.02, tileMat(0.6, 2.935, 0.9, { base: '#C9D2D6' }), -0.0825, 1.35, -1.04), tbox(0.02, 0.9, 2.33, tileMat(0.6, 2.33, 0.9, { base: '#C9D2D6' }), 1.375, 1.35, 0.085)); H.g.add(hiUpper);
  const conceal = new THREE.Group();
  const hwc = new THREE.Group(); hwc.add(block(0.34, 0.3, 0.46, ceramic, { r: 0.06, at: V(-0.95, 0.56, -0.8) }), block(0.36, 0.03, 0.44, ceramic, { r: 0.012, at: V(-0.95, 0.725, -0.78) }), tbox(0.2, 0.13, 0.012, chrome, -0.95, 1.05, -1.022));
  const hbasin = new THREE.Group(); hbasin.add(block(0.56, 0.1, 0.36, ceramic, { r: 0.04, at: V(-0.15, 0.87, -0.85) }), tbox(0.05, 0.05, 0.012, chrome, -0.15, 1.02, -1.022));
  const hshower = new THREE.Group(); hshower.add(tbox(0.17, 0.17, 0.012, chrome, 1.0, 1.0, -1.022)); { const rh = cyl(0.17, 0.17, 0.025, chrome, 1.0, 1.72, -0.62); hshower.add(rh, block(0.03, 0.03, 0.42, chrome, { r: 0.008, at: V(1.0, 1.74, -0.82) })); }
  conceal.add(hwc, hbasin, hshower); H.g.add(conceal);
  const xray = flowLine([V(-1.1, 0.42, -1.012), V(0.9, 0.42, -1.012), V(1.0, 0.5, -1.012), V(1.0, 0.95, -1.012)], { color: PP.label, width: 0.035, dash: 0.08, gap: 0.06, opacity: 0.999 }); H.g.add(xray);
  const extras = new THREE.Group(); extras.add(block(0.32, 0.05, 0.75, timberMat, { r: 0.012, at: V(1.18, 0.66, -0.2) }), block(0.05, 0.32, 0.05, timberMat, { r: 0.01, at: V(1.05, 0.48, 0.1) }), block(0.05, 0.32, 0.05, timberMat, { r: 0.01, at: V(1.05, 0.48, -0.5) }), tbox(0.42, 0.26, 0.01, std('#8C979D', 0.6), 0.62, 1.3, -1.024)); H.g.add(extras);

  // ---------- mistake on MID: good tiles lifted to reach a leak ----------
  const hole = printPlane(0.75, 0.5, (x, w, h) => { x.fillStyle = 'rgba(38,30,24,0.92)'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(47,159,216,0.75)'; x.beginPath(); x.ellipse(w * 0.55, h * 0.45, w * 0.3, h * 0.28, 0, 0, 7); x.fill(); }, { px: 160, y: 0 });
  hole.position.set(-0.05, 0.0625, -0.72); Md.floor.add(hole);
  const shardMat = tileMat(0.3, 0.28, 0.28);
  const shards = [[-0.3, -0.75, 0.5, 0.3], [0.08, -0.62, -0.4, 0.5], [0.3, -0.85, 0.7, -0.35]].map(([x, z, a, b]) => { const s = tbox(0.28, 0.025, 0.28, shardMat, x, 0.0455, z); s.userData.r = [a, b]; Md.floor.add(s); return s; });
  const leak = flowLine([V(-0.1, 0.45, -1.03), V(-0.08, 0.38, -0.95), V(-0.05, 0.33, -0.8)], { color: PP.water, width: 0.04, dash: 0.05, gap: 0.04, opacity: 0.999 }); Md.g.add(leak);

  // ---------- bucket test on MID (TURN): bucket, stream, water sheet, teal flow to the trap ----------
  const bucket = new THREE.Group(); { const body = cyl(0.17, 0.13, 0.3, M.orange, 0, 0, 0); bucket.add(body); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 28), M.orange); rim.rotation.x = Math.PI / 2; rim.position.y = 0.15; bucket.add(rim);
    const w = cyl(0.155, 0.155, 0.01, waterMat, 0, 0.12, 0); bucket.add(w); } bucket.position.set(0.95, 1.05, 0.65); Md.g.add(bucket);
  const bucketM = [bucket.children[0], bucket.children[1]];
  const stream = tbox(0.05, 1, 0.05, waterMat, 0.75, 0.6, 0.65); Md.g.add(stream);
  const sheet = tbox(1.04, 0.006, 2.3, waterMat, 0.93, 0.066, 0); Md.floor.add(sheet);
  const tealFlow = new THREE.Group(); [[0.6, 0.95], [1.3, 0.85], [0.55, -0.95], [1.35, 0.1]].forEach(([x0, z0]) => tealFlow.add(flowLine([V(x0, 0.07, z0), V((x0 + TRAP.x) / 2 + 0.05, 0.07, (z0 + TRAP.z) / 2), V(TRAP.x, 0.07, TRAP.z + (z0 > TRAP.z ? 0.16 : -0.16))], { color: PAL.teal, width: 0.045, dash: 0.12, gap: 0.07, normal: V(0, 1, 0), arrows: 1, opacity: 0.999 }))); Md.floor.add(tealFlow);
  // red variant in the front row: a floor where the water sits in a corner
  const SAMP = V(BX[1] + 3.85, 0, -1.15);                  // red variant: small floor sample in the gap between MID's stack and HIGH
  const samp = new THREE.Group(); samp.position.copy(SAMP); root.add(samp);
  samp.add(span(-0.65, 0.65, 0, 0.08, -0.5, 0.5, MAT.slab, 0.02), tbox(1.3, 0.02, 1.0, tileMat(0.3, 1.3, 1.0), 0, 0.09, 0), cyl(0.08, 0.08, 0.012, trapMat, 0.42, 0.104, 0.3), cyl(0.05, 0.05, 0.014, grateMat, 0.42, 0.105, 0.3));
  const puddle = cyl(0.26, 0.26, 0.006, waterMat, -0.36, 0.104, -0.24, 36); puddle.scale.set(1.2, 1, 0.8); samp.add(puddle);

  // ---------- stacks (STACK): 4 base blocks, same in every column, then the budget's top blocks ----------
  const baseMats = [memMat, MAT.screed, trapMat, pipeMat];
  const UNIT = 0.26, GAP = 0.03, yOf = (k) => UNIT / 2 + k * (UNIT + GAP);
  const cols = [0, 1, 2].map((i) => { const g = new THREE.Group(); g.position.set(BX[i] + SXO, 0, SZ); root.add(g);
    const base = baseMats.map((m, k) => { const b = block(0.9, UNIT, 0.9, m, { r: 0.03, at: V(0, yOf(k), 0) }); b.userData.m = m; g.add(b); return b; });
    const topM = [[MAT.tile], [MAT.tile, timberMat], [MAT.tile, timberMat, calmTop]][i];
    const top = topM.map((m, k) => { const b = block(0.9, UNIT, 0.9, m, { r: 0.03, at: V(0, yOf(4 + k), 0) }); b.userData.m = m; g.add(b); return b; });
    return { g, base, top }; });
  const ghost = block(0.9, UNIT, 0.9, ghostMat, { r: 0.03, at: V(0, yOf(5), 0) }); cols[0].g.add(ghost);
  // printed budget names (words only) + demo-values line
  const labels = NAMES.map((s, i) => { const g = new THREE.Group(); const a = printText(s, { size: 0.42, weight: 600, spacing: 0.14, color: PAL.ink }); a.position.set(BX[i] + 0.4, 0.005, 0.88); const b = printText('BUDGET', { size: 0.17, weight: 500, spacing: 0.18, color: PP.label }); b.position.set(BX[i] + 0.4, 0.005, 1.33); g.add(a, b); root.add(g); return g; });
  const demo = printText('DEMO VALUES · NO AMOUNTS', { size: 0.17, weight: 500, spacing: 0.16, color: PP.label }); demo.position.set(BX[2] + SXO, 0.005, -0.9); root.add(demo);
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) o.material.opacity = a; }); };

  // ---------- timing ----------
  const tB = [at('S38_2', 'low'), at('S38_1'), at('S38_2', 'high')];
  const tL = [at('S38_2', 'low'), at('S38_2', 'middle'), at('S38_2', 'high')];
  const tHid = [at('S38_6', 'waterproofing'), at('S38_7', 'slope'), at('S38_8', 'trap'), at('S38_9', 'pipes')];
  const tHidEnd = [at('S38_7'), at('S38_8'), at('S38_9'), at('S38_10')];
  const tCover = at('S38_10', 'hidden'), tBreak = at('S38_11', 'break'), tSame = at('S38_12'), tLow = at('S38_13');
  const tLowF = { fit: at('S38_15', 'fittings'), grip: at('S38_16', 'grip'), wall: at('S38_17', 'shower'), fan: at('S38_18', 'exhaust') };
  const tMid = at('S38_19'), tMidF = { fit: at('S38_20', 'better'), wipe: at('S38_21', 'wipe'), dry: at('S38_22', 'dry'), store: at('S38_23', 'storage'), light: at('S38_23', 'lighting') };
  const tHigh = at('S38_24'), tHiF = { big: at('S38_25', 'larger'), conc: at('S38_26', 'concealed'), extra: at('S38_27', 'extra'), plan: at('S38_29', 'planning') };
  const tTest = at('S38_30', 'test'), tPour = at('S38_31', 'pour'), tWatch = at('S38_32'), tDrain = at('S38_33', 'drain'), tCorner = at('S38_33', 'corner'), tTap = at('S38_34', 'tap'), tJoint = at('S38_34', 'joints');
  const tFirst = at('S38_35', 'hidden'), tUp = at('S38_36', 'upgrade'), tNext = at('S38_37');
  const tTop = [[at('S38_14', 'function')], [tMid, at('S38_19', 'comfort')], [tHigh, at('S38_24', 'budget'), at('S38_24', 'looks')]];
  const orangeTop = [[at('S38_14', 'function'), tMid], [at('S38_19', 'comfort'), tHigh], [at('S38_24', 'looks'), at('S38_29')]];

  function update(t) {
    root.visible = t >= from - 0.05;
    if (!root.visible) return;
    const tt = t;
    // bathrooms: MID snaps up first, the copies slide out to LOW and HIGH
    B.forEach((b, i) => { const u = ease(prog(tt, tB[i], 0.9)); b.g.visible = tt >= tB[i];
      const x0 = i === 1 ? BX[1] : BX[1] + (i === 0 ? -3.25 : 3.25); b.g.position.set(lerp(x0, BX[i], u), 0.9 * (1 - Math.min(1, u * 1.6)) ** 2, ZB); });
    labels.forEach((g, i) => setOp(g, ease(prog(tt, tL[i], 0.5))));
    // hidden layers snap in, orange on their word
    B.forEach((b) => {
      grow(b.mem, prog(tt, tHid[0] - 0.1, 0.5), 'y');
      { const u = prog(tt, tHid[1] - 0.1, 0.5); b.screed.visible = u > 0; b.screed.scale.set(1, Math.max(0.001, easeOut(Math.min(1, u))), 1); }
      fl(b.slopeArrows, vis(tt, tHid[1] + 0.2, tHid[2], 0.3, 0.3));
      pop(b.trap, tt, tHid[2], 0.45, 0.5);
      { const u = prog(tt, tHid[3] - 0.1, 0.5); b.pipes.visible = u > 0; b.pipes.scale.set(Math.max(0.001, easeOut(Math.min(1, u))), 1, 1); }
      setMat(b.memM, tt >= tHid[0] && tt < tHidEnd[0] ? M.orange : memMat);
      b.screed.material = tt >= tHid[1] && tt < tHidEnd[1] ? M.orange : MAT.screed;
      setMat(b.trapM, tt >= tHid[2] && tt < tHidEnd[2] ? M.orange : trapMat);
      setMat(b.pipeM, tt >= tHid[3] && tt < tHidEnd[3] ? M.orange : pipeMat);
      // plain tiles cover it all
      { const u = prog(tt, tCover, 0.6); b.floorTile.visible = u > 0; b.floorTile.scale.set(Math.max(0.001, ease(Math.min(1, u))), 1, 1); }
      { const u = prog(tt, tCover + 0.25, 0.6); b.band.visible = u > 0; b.band.scale.set(1, Math.max(0.001, ease(Math.min(1, u))), 1); }
    });
    // mistake on MID
    { const a = vis(tt, tBreak - 0.15, tSame + 0.2, 0.35, 0.4); hole.visible = a > 0.01; hole.material.opacity = a;
      shards.forEach((s, k) => { s.visible = a > 0.01; const e = ease(a); s.position.y = 0.0455 + e * (0.12 + k * 0.05); s.rotation.set(e * s.userData.r[0], 0, e * s.userData.r[1]); });
      fl(leak, a); }
    // stacks: base blocks rise with their item; the whole base glows orange on "every budget" and again on "hidden things first"
    const sameHot = (tt >= tSame && tt < tLow) || (tt >= tFirst && tt < tNext);
    cols.forEach((c, i) => {
      c.base.forEach((b, k) => { pop(b, tt, tHid[k] + i * 0.08, 0.45, 0.7); b.material = (tt >= tHid[k] && tt < tHidEnd[k]) || sameHot ? M.orange : b.userData.m; });
      c.top.forEach((b, k) => { pop(b, tt, tTop[i][k], 0.5, 0.9); const last = k === c.top.length - 1; b.material = last && tt >= orangeTop[i][0] && tt < orangeTop[i][1] ? M.orange : b.userData.m; });
    });
    { const u = prog(tt, tUp, 0.6); ghost.visible = tt < to && u > 0; snap(ghost, Math.max(0, Math.min(1, u)), { drop: 0.9, settle: 0.02 }); }
    setOp(demo, ease(prog(tt, tSame, 0.6)) * 0.95);
    // LOW: function
    lowFit.forEach((o, k) => pop(o, tt, tLowF.fit + k * 0.12, 0.45, 0.6));
    L.floorTile.material = tt >= tLowF.grip ? lowGrip : plainFloor;
    { const u = prog(tt, tLowF.wall, 0.6); lowSplash.visible = u > 0; lowSplash.scale.set(1, Math.max(0.001, ease(Math.min(1, u))), 1); lowSplash.position.y = 0.9 * (1 - Math.max(0.001, ease(Math.min(1, u)))); }
    pop(fan, tt, tLowF.fan, 0.45, 0.4); fan.children[1].rotation.z = fan.children[2].rotation.z = tt * 6;
    fl(air, vis(tt, tLowF.fan + 0.3, tMid + 0.3, 0.4, 0.5) * 0.95);
    // MID: comfort + easier cleaning
    midFit.forEach((o, k) => pop(o, tt, tMidF.fit + k * 0.12, 0.45, 0.6));
    { const u = prog(tt, tMidF.wipe, 0.6); midUpper.visible = u > 0; const s = Math.max(0.001, ease(Math.min(1, u))); midUpper.scale.set(1, s, 1); midUpper.position.y = 0.9 * (1 - s); }
    pop(divider, tt, tMidF.dry, 0.55, 0.9); pop(cabinet, tt, tMidF.store, 0.45, 0.5);
    strip.visible = tt >= tMidF.light; lightMat.emissiveIntensity = 0.9 * ease(prog(tt, tMidF.light, 0.6));
    // HIGH: looks + features
    H.floorTile.material = tt >= tHiF.big ? bigFloor : plainFloor; H.bandB.material = tt >= tHiF.big ? bigBand[0] : plainBand[0]; H.bandR.material = tt >= tHiF.big ? bigBand[1] : plainBand[1];
    { const u = prog(tt, tHiF.big + 0.2, 0.6); hiUpper.visible = u > 0; const s = Math.max(0.001, ease(Math.min(1, u))); hiUpper.scale.set(1, s, 1); hiUpper.position.y = 0.9 * (1 - s); }
    [hwc, hbasin, hshower].forEach((o, k) => pop(o, tt, tHiF.conc + 0.3 + k * 0.12, 0.45, 0.5));
    fl(xray, vis(tt, tHiF.conc + 0.1, tTest, 0.4, 0.4) * 0.95);
    pop(extras, tt, tHiF.extra, 0.5, 0.6);
    // bucket test on MID
    { const a = vis(tt, tTest, at('S38_35'), 0.35, 0.4); const tip = ease(prog(tt, tPour, 0.8)); bucket.visible = a > 0.01; bucket.scale.setScalar(Math.max(0.001, easeOut(a)));
      bucket.rotation.z = tip * 1.7; bucket.position.set(0.95 - tip * 0.1, 1.05 + tip * 0.05, 0.65); setMat(bucketM, M.orange); bucket.children[2].visible = tip < 0.5;
      const sa = vis(tt, tPour + 0.4, tWatch + 0.2, 0.15, 0.35); stream.visible = sa > 0.01 && a > 0.01; stream.scale.set(Math.max(0.001, sa), 1, Math.max(0.001, sa));
      const spread = ease(prog(tt, tPour + 0.5, 1.0)), drain = ease(prog(tt, tDrain, 1.6)); const w = spread * (1 - drain); sheet.visible = w > 0.01 && a > 0.01;
      sheet.scale.set(Math.max(0.001, w), 1, Math.max(0.001, w)); sheet.position.set(lerp(0.93, TRAP.x, drain), 0.066, lerp(0, TRAP.z, drain));
      fl(tealFlow, vis(tt, tWatch, at('S38_34'), 0.4, 0.4)); }
    { const a = vis(tt, tCorner - 0.3, at('S38_35'), 0.35, 0.4); samp.visible = a > 0.01; if (samp.visible) snap(samp, Math.min(1, a), { drop: 0.5, settle: 0.02 }); }
  }

  // ---------- 2D callouts ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const LD = env.leader, P = (i, x, y, z) => V(X + BX[i] + x, y, ZB + z), Cp = (i, y) => V(X + BX[i] + SXO + 0.46, y, SZ);
    const up = (p, dx, y, text, o, a) => { if (a <= 0) return; const q = env.proj(p); LD(q, [q[0] + dx, y], text, o, a); };
    // what never changes (on MID)
    const hidOut = tCover + 0.6;
    up(P(1, -1.1, 0.5, -1.08), -40, 330, 'WATERPROOFING', { side: 1, sub: 'UNDER THE FLOOR + UP THE WALLS' }, vis(t, tHid[0] + 0.3, hidOut, 0.3, 0.35));
    up(P(1, -0.2, 0.33, 0.6), 60, 450, 'SLOPE TO THE DRAIN', { side: 1 }, vis(t, tHid[1] + 0.3, hidOut, 0.3, 0.35));
    up(P(1, 0.92, 0.34, -0.43), 120, 400, 'FLOOR TRAP', { side: 1 }, vis(t, tHid[2] + 0.3, hidOut, 0.3, 0.35));
    up(P(1, -1.35, 0.45, -1.02), -70, 250, 'PIPES PRESSURE TESTED', { side: 1, sub: 'BEFORE TILES COVER THEM' }, vis(t, tHid[3] + 0.3, hidOut, 0.3, 0.35));
    // mistake (red)
    { const a = vis(t, tBreak + 0.15, tSame + 0.1, 0.3, 0.3); if (a > 0) { const q = env.proj(P(1, -0.1, 0.45, -0.75)); env.cross(q[0], q[1] - 40, 16, a, COL.red);
      LD(q, [q[0] + 130, q[1] - 170], 'BREAK GOOD TILES', { side: 1, color: COL.red, sub: 'TO REACH A HIDDEN LEAK' }, a); } }
    // same at every budget (the base stacks)
    { const a = vis(t, tSame + 0.2, tLow, 0.3, 0.3); if (a > 0) { const q = env.proj(Cp(1, 1.2)); env.chip('SAME AT EVERY BUDGET', q[0] - 20, q[1] - 70, { kind: 'orange', a, align: 'center', size: 20 }); } }
    // LOW items
    const lowOut = tMid + 0.2;
    up(P(0, -0.15, 0.93, -0.85), -60, 300, 'SIMPLE FITTINGS', { side: 1, sub: 'THAT DO NOT LEAK' }, vis(t, tLowF.fit + 0.4, lowOut, 0.3, 0.35));
    up(P(0, 0.0, 0.33, 0.7), 40, 470, 'GRIP FLOOR TILES', { side: 1 }, vis(t, tLowF.grip + 0.3, lowOut, 0.3, 0.35));
    up(P(0, 1.0, 1.3, -1.03), 60, 360, 'SPLASH-ZONE TILES', { side: 1 }, vis(t, tLowF.wall + 0.4, lowOut, 0.3, 0.35));
    up(P(0, -0.9, 1.55, -1.06), -40, 230, 'EXHAUST OR WINDOW', { side: 1, sub: 'SO THE ROOM DRIES OUT' }, vis(t, tLowF.fan + 0.4, lowOut, 0.3, 0.35));
    // MID items
    const midOut = tHigh + 0.2;
    up(P(1, -0.95, 0.85, -0.9), -40, 300, 'BETTER FITTINGS', { side: 1 }, vis(t, tMidF.fit + 0.4, midOut, 0.3, 0.35));
    up(P(1, 0.6, 1.4, -1.03), 40, 230, 'EASY-WIPE TILES', { side: 1 }, vis(t, tMidF.wipe + 0.4, midOut, 0.3, 0.35));
    up(P(1, 0.32, 1.1, -0.2), 110, 430, 'DRY AREA | WET AREA', { side: 1 }, vis(t, tMidF.dry + 0.4, midOut, 0.3, 0.35));
    up(P(1, -0.4, 1.45, -0.9), -60, 370, 'STORAGE + LIGHT', { side: 1 }, vis(t, tMidF.store + 0.4, midOut, 0.3, 0.35));
    // HIGH items
    const hiOut = tTest + 0.2;
    up(P(2, -0.6, 0.33, 0.6), 40, 470, 'LARGER TILES', { side: 1, sub: 'FEWER JOINTS' }, vis(t, tHiF.big + 0.4, tHiF.plan, 0.3, 0.35));
    up(P(2, 0.2, 0.42, -1.03), -60, 300, 'CONCEALED FITTINGS', { side: 1, sub: 'INSIDE THE WALL' }, vis(t, tHiF.conc + 0.5, tHiF.plan, 0.3, 0.35));
    up(P(2, 1.15, 0.7, -0.2), 70, 390, 'EXTRA FEATURES', { side: 1 }, vis(t, tHiF.extra + 0.4, tHiF.plan, 0.3, 0.35));
    { const a = vis(t, tHiF.plan, hiOut, 0.3, 0.35); if (a > 0) { const q = env.proj(P(2, 1.0, 1.0, -1.02)); env.ring(q, t, tHiF.plan, COL.teal, 10, 60);
      LD(q, [q[0] - 80, 300], 'PLAN ACCESS', { side: 1, color: COL.teal, sub: 'OR OPEN THE WALL LATER' }, a); } }
    // stack top labels (one per budget beat)
    [['FUNCTION', null, 0, tTop[0][0], lowOut], ['COMFORT', '+ EASIER CLEANING', 1, tTop[1][1], midOut], ['LOOKS', '+ FEATURES', 2, tTop[2][2], tHiF.plan]].forEach(([s, sub, i, t0, t1]) => {
      const a = vis(t, t0 + 0.4, t1, 0.3, 0.35); if (a <= 0) return; const k = cols[i].top.length - 1; const q = env.proj(Cp(i, yOf(4 + k)));
      LD(q, [q[0] + 40, q[1] - 60], s, { side: 1, sub }, a); });
    // bucket test
    { const a = vis(t, tTest + 0.3, tDrain, 0.3, 0.35); if (a > 0) { const q = env.proj(P(1, 0.95, 1.25, 0.65)); LD(q, [q[0] + 90, q[1] - 110], 'BUCKET TEST', { side: 1, sub: 'BEFORE YOU PAY THE TILER' }, a); } }
    { const a = vis(t, tDrain + 0.2, at('S38_34'), 0.3, 0.35); if (a > 0) { const q = env.proj(P(1, 1.0, 0.34, -0.5)); env.ring(q, t, tDrain + 0.2, COL.teal, 10, 70);
      LD(q, [q[0] + 110, q[1] - 140], 'RUNS TO THE DRAIN', { side: 1, color: COL.teal }, a); } }
    { const a = vis(t, tCorner + 0.2, at('S38_35'), 0.3, 0.35); if (a > 0) { const q = env.proj(V(X + SAMP.x - 0.36, 0.12, SAMP.z - 0.24)); env.cross(q[0], q[1], 14, a, COL.red);
      LD(q, [q[0] + 50, q[1] - 150], 'SITS IN A CORNER', { side: 1, color: COL.red }, a); } }
    // tap test: rings on tiles, the joints near the trap
    [[-0.9, 0.6], [-0.2, -0.3], [0.6, 0.7]].forEach(([x, z], k) => env.ring(env.proj(P(1, x, 0.33, z)), t, tTap + 0.15 + k * 0.3, COL.label, 8, 50));
    { const a = vis(t, tTap + 0.3, at('S38_35'), 0.3, 0.35); if (a > 0) { const q = env.proj(P(1, -0.2, 0.33, -0.3)); LD(q, [q[0] - 60, q[1] - 130], 'TAP FOR HOLLOW SPOTS', { side: 1 }, a); } }
    { const a = vis(t, tJoint, at('S38_35'), 0.3, 0.35); if (a > 0) { const q = env.proj(P(1, 1.0, 0.34, -0.5)); env.ring(q, t, tJoint, COL.label, 10, 60); LD(q, [q[0] + 90, q[1] - 90], 'JOINTS NEAR THE TRAP', { side: 1 }, a); } }
    // hidden things first · looks later
    { const a = vis(t, tFirst + 0.3, to - 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(Cp(1, 1.0)); env.chip('HIDDEN THINGS FIRST', q[0], q[1] - 120, { kind: 'orange', a, align: 'center', size: 20 }); } }
    { const a = vis(t, tUp + 0.5, to - 0.2, 0.3, 0.4); if (a > 0) { const q = env.proj(Cp(0, yOf(5))); LD(q, [q[0] + 40, q[1] - 70], 'LOOKS LATER', { side: 1, sub: 'UPGRADE WHEN YOU CAN' }, a); } }
  }

  const KB = (t, i, o = {}) => K(t, n, Object.assign({ dx: BX[i] + 0.7, fy: 0.75, fz: ZB + 0.5, yaw: -26, pitch: 27, dist: 18.5, tx: 1180, ty: 600 }, o));
  const WIDE = (t, o = {}) => K(t, n, Object.assign({ dx: 0.6, fy: 0.7, fz: -1.4, yaw: -22, pitch: 30, dist: 35, tx: 1190, ty: 610 }, o));
  return {
    from, to, update, draw,
    verbs: ['STACK', 'SNAP', 'TURN'],
    keys: [
      KB(from, 1, { dist: 22, pitch: 29 }),
      KB(at('S38_1', 'bathroom'), 1, { dist: 21, pitch: 28 }),
      WIDE(at('S38_2', 'low'), { dist: 36 }),
      WIDE(at('S38_4'), { dist: 34.5 }),
      KB(at('S38_5'), 1, { dx: BX[1] + 1.0, dist: 21, pitch: 30 }),
      KB(at('S38_9'), 1, { dx: BX[1] + 1.0, dist: 20, pitch: 30 }),
      KB(at('S38_10') + 0.6, 1, { dx: BX[1] + 0.3, dist: 15.5, pitch: 36, ty: 550 }),
      KB(tSame - 0.3, 1, { dx: BX[1] + 0.3, dist: 15, pitch: 36, ty: 550 }),
      WIDE(tSame + 0.9, { dist: 34 }),
      KB(tLow, 0, { dist: 19 }),
      KB(at('S38_17'), 0, { dist: 17.5 }),
      KB(tMid, 1, { dist: 19 }),
      KB(at('S38_22'), 1, { dist: 17.5 }),
      KB(tHigh, 2, { dist: 19 }),
      KB(at('S38_26'), 2, { dist: 17.5 }),
      KB(at('S38_29'), 2, { dx: BX[2] + 0.6, dist: 15.5, pitch: 25, ty: 570 }),
      KB(at('S38_30'), 1, { dx: BX[1] + 0.6, fz: ZB + 0.7, dist: 17, pitch: 42, ty: 550 }),
      KB(at('S38_33'), 1, { dx: BX[1] + 1.6, fz: ZB + 0.9, dist: 19.5, pitch: 40, ty: 570 }),
      KB(at('S38_34'), 1, { dx: BX[1] + 1.0, fz: ZB + 0.7, dist: 17.5, pitch: 42, ty: 550 }),
      WIDE(at('S38_35'), { dist: 34 }),
      WIDE(tNext, { dist: 37, pitch: 29 }),
      WIDE(Math.max(tNext + 1.3, tl.end('S38_37') + 0.05), { dx: 1.0, dist: 36.5, pitch: 29 }),
    ],
    heads: [
      [from, 'Same bathroom, three *budgets*.', 'Low, middle and high. Words only, no amounts.'],
      [at('S38_3'), 'What actually *changes*?', 'And what should not change at all?'],
      [at('S38_5'), 'What never *changes*.', 'Waterproofing, slope, a good floor trap, tested pipes.'],
      [at('S38_10'), 'Hidden once *finished*.', 'If they fail, you break good tiles to reach them.'],
      [tSame, 'First, at *every* budget.'],
      [tLow, 'Low budget: *function*.', 'Fittings that do not leak, grip tiles, splash-zone tiles, a way to dry out.'],
      [tMid, 'Middle budget: *comfort*.', 'Better fittings, easier cleaning, a dry area, storage and light.'],
      [tHigh, 'High budget: *looks*.', 'Larger tiles, concealed fittings, extra features.'],
      [at('S38_29'), 'Concealed needs *planning*.', 'Reaching them later means opening the wall.'],
      [at('S38_30'), 'The *bucket* test.', 'Before you pay the tiler.'],
      [at('S38_34'), 'Tap for *hollow* spots.', 'And check the joints near the trap.'],
      [at('S38_35'), 'Hidden things *first*.', 'You can always upgrade the looks later.'],
      [tNext, 'Next: *paint*.'],
    ],
    figs: [
      [from, 'One bathroom, three budgets · words only, demo values · not to scale'],
      [at('S38_5'), 'What never changes · cut-away · not to scale'],
      [tLow, 'Three stacks: the same base, different tops · demo values'],
      [at('S38_30'), 'The bucket test · not to scale'],
    ],
    notes: [
      [at('S38_5') + 0.5, at('S38_9'), '[CONFIRM THE MUST-HAVES WITH YOUR ENGINEER / PLUMBER]'],
      [at('S38_9'), at('S38_13'), '[PRESSURE TEST BEFORE TILING · CONFIRM WITH YOUR PLUMBER]'],
      [at('S38_26'), at('S38_30'), '[ACCESS FOR CONCEALED FITTINGS · CONFIRM WITH YOUR PLUMBER]'],
    ],
    words: ['waterproofing', 'slope', 'trap', 'function', 'comfort', 'looks', 'bucket', 'hidden'],
  };
}
