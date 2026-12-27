// S32 · Plumbing pipes and slopes — lead verb TURN (thin flow lines and water drops move through a cut-away house: supply in under
// pressure, used water out by gravity; three pipe samples turn on their axis; gauge needles turn and hold — or drop), support CUT (the
// house and its soil are cut open, the drain is a cut-open half pipe) and PRINT (the sample plumbing drawing printed flat on the table).
// Script: scripts/M01/part_7.md § S32. Station 32 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S32_1–4    the cut-away house: supply pipes on the back wall (tank → taps, geyser → hot line), drains in the soil cut down to a chamber ·
//              "in, under pressure": supply flow lines go orange · "out, by gravity": the drain flow lines take the orange
//   S32_5–9    supply: three blank pipe samples turn on their axis in the front row · CPVC / uPVC / PPR chips (generic names from the script) ·
//              "which is best?" gets a red cross · "which pipe goes where?" is the orange idea
//   S32_10–11  tags on the house lines: HOT (orange flow on the hot line) · COLD · OUTDOOR · UNDERGROUND (label blue, no product names)
//   S32_12–13  a sample plumbing drawing prints on the table, the type boxes are marked (orange) · the printed markings on the samples
//              turn up and get teal ticks ("check on site")
//   S32_14–20  a cut-open drain on a bench: drops roll down the slope to the outlet (orange flow line, no slope figure) · too flat: drops
//              stop, water pools, waste settles (red) · re-angled, checked with a level (teal), the pool runs out · "eyeballed" crossed red
//   S32_21–22  a bathroom floor tilts gently toward its floor trap (orange flow lines) · a flat floor leaves a puddle in a corner (red)
//   S32_23–25  back in the soil cut: inspection point + chamber lids lift (orange) · "ask where, before the floor is laid" (teal)
//   S32_26–31  pressure test: two gauges, needles turn up and hold · one holds (teal), one drops with a drip at a joint (red) ·
//              now: a fitting (teal) · later: a wall (red)
//   S32_32–33  camera flash over the pipe runs: "photo before covering" (teal) · bridge: the camera pulls back, walls ready for their coat
// After its window the station keeps the house with its pipes (no flow), the bench re-angled and the tilted bathroom floor; samples,
// drawing, gauges, flow lines and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, flowLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const sh = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  const W3 = (x, y, z) => V(X + x, y, z);
  const frac = (v) => v - Math.floor(v);
  const fadeG = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material && !Array.isArray(o.material)) o.material.opacity = Math.min(0.999, a); }); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.6) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const ink = (a) => `rgba(21,21,21,${a})`;

  // ---------- timing ----------
  const T = {
    sup: at('S32_2', 'clean'), drn: at('S32_3', 'used'), diff: at('S32_4'),
    supply: at('S32_5', 'supply'), cpvc: at('S32_6', 'cpvc'), upvc: at('S32_6', 'upvc'), ppr: at('S32_6', 'ppr'),
    best: at('S32_7', 'best'), wrong: at('S32_8', 'wrong'), where: at('S32_9', 'where'),
    hot: at('S32_10', 'hot'), cold: at('S32_11', 'cold'), outdoor: at('S32_11', 'outdoor'), under: at('S32_11', 'underground'),
    mark: at('S32_12', 'mark'), drawing: at('S32_12', 'drawing'), check: at('S32_13', 'check'), markings: at('S32_13', 'markings'),
    drain: at('S32_14'), pump: at('S32_15', 'pump'), slopes: at('S32_16', 'slopes'), outlet: at('S32_16', 'outlet'),
    flat: at('S32_17', 'flat'), settles: at('S32_17', 'settles'), block: at('S32_18', 'blockages'),
    decide: at('S32_19', 'decide'), checked: at('S32_20', 'checked'), eyeballed: at('S32_20', 'eyeballed'),
    traps: at('S32_21', 'traps'), slope2: at('S32_22', 'slope'), corner: at('S32_22', 'collects'),
    clean: at('S32_23'), insp: at('S32_24', 'inspection'), chambers: at('S32_24', 'chambers'), before: at('S32_25', 'before'),
    skip: at('S32_26'), ptest: at('S32_27'), cover: at('S32_27', 'cover'), held: at('S32_28', 'held'), watched: at('S32_28', 'watched'),
    drops: at('S32_29', 'drops'), leak: at('S32_29', 'leak'), fitting: at('S32_30', 'fitting'), wall: at('S32_31', 'wall'),
    photo: at('S32_32', 'photograph'), bridge: at('S32_33'), coat: at('S32_33', 'coat'),
  };

  // ---------- the cut-away house (CUT): soil section, floor, back wall, tank, kitchen + bathroom ----------
  const HX0 = -9.2, HX1 = -2.6, YX0 = -10.8, YX1 = -1.2, GY = 0.9, WZ = -3.15, CZ = -0.84;
  const house = new THREE.Group(); root.add(house);
  house.add(span(YX0, YX1, 0, GY, -3.4, -0.9, MAT.soilCut, 0.02));
  house.add(span(YX0, HX0, GY, GY + 0.035, -3.4, -0.9, MAT.grass, 0.01));
  house.add(span(HX0, HX1, GY, 1.0, -3.4, -0.9, MAT.slab, 0.015));
  house.add(span(HX0, HX1, 1.0, 3.0, -3.4, -3.2, MAT.brick, 0.015));
  house.add(span(HX0, HX0 + 0.15, 1.0, 3.0, -3.2, -1.5, MAT.brick, 0.015));
  house.add(span(HX1 - 0.15, HX1, 1.0, 3.0, -3.2, -1.5, MAT.brick, 0.015));
  house.add(span(-5.48, -5.33, 1.0, 3.0, -3.2, -1.8, MAT.brick, 0.015));
  house.add(span(HX0 - 0.1, HX1 + 0.1, 3.0, 3.12, -3.5, -2.5, MAT.slab, 0.015));
  const tankMat = std('#D5D8DA', 0.6);
  const tank = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.7, 36), tankMat)); tank.position.set(-7.6, 3.12 + 0.35, -2.95); house.add(tank);
  house.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24), tankMat)).translateX(-7.6).translateY(3.85).translateZ(-2.95));
  house.add(span(-8.6, -6.9, 1.0, 1.55, -3.19, -2.6, MAT.concrete, 0.02));                    // kitchen counter
  const fitMat = std('#B8BEC4', 0.4, { metalness: 0.3 });
  house.add(block(0.06, 0.06, 0.26, fitMat, { r: 0.01, at: V(-7.95, 1.78, -3.03) }));         // kitchen tap
  house.add(block(0.06, 0.06, 0.22, fitMat, { r: 0.01, at: V(-3.0, 1.56, -3.05) }));          // bath tap
  const geyser = block(0.4, 0.5, 0.24, std('#ECEAE4', 0.6), { r: 0.04, at: V(-3.75, 2.25, -3.04) }); house.add(geyser);
  { const s = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.04, 20), fitMat)); s.position.set(-4.7, 2.42, -2.82); house.add(s); }   // shower head
  { const s = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.012, 24), std('#9AA0A6', 0.5, { metalness: 0.3 }))); s.position.set(-4.0, 1.007, -2.2); house.add(s); }  // floor trap
  house.add(block(0.08, 0.26, 0.08, MAT.concrete, { r: 0.01, at: V(HX0 - 1.1, GY + 0.13, CZ - 0.02) }));   // garden tap post
  house.add(block(0.05, 0.05, 0.16, fitMat, { r: 0.01, at: V(HX0 - 1.1, 1.13, CZ + 0.06) }));

  // pipes: tubes along straight runs (true material colours), water drops ride them (TURN)
  const path = (pts) => { const c = new THREE.CurvePath(); for (let i = 0; i < pts.length - 1; i++) c.add(new THREE.LineCurve3(pts[i], pts[i + 1])); return c; };
  const coldMat = std('#E7EAEC', 0.55), hotMat = std('#D9C29C', 0.55), drainMat = std('#8F969C', 0.6);
  const LINES = {
    under:  { pts: [V(YX0 + 0.05, 0.45, CZ), V(HX0 - 0.5, 0.45, CZ), V(HX0 - 0.5, GY, CZ)], mat: coldMat, sys: 's' },
    inlet:  { pts: [V(HX0 - 0.5, GY, CZ), V(HX0 - 0.5, 3.45, CZ), V(HX0 - 0.5, 3.45, -2.95), V(-8.05, 3.45, -2.95)], mat: coldMat, sys: 's', ovN: 2 },
    outdoor:{ pts: [V(HX0 - 0.5, 1.5, CZ), V(HX0 - 1.1, 1.5, CZ), V(HX0 - 1.1, 1.17, CZ)], mat: coldMat, sys: 's' },
    cold:   { pts: [V(-7.35, 3.05, WZ), V(-7.35, 1.95, WZ), V(-7.95, 1.95, WZ), V(-7.95, 1.8, WZ)], mat: coldMat, sys: 's' },
    cold2:  { pts: [V(-7.35, 2.6, WZ), V(-3.0, 2.6, WZ), V(-3.0, 1.6, WZ)], mat: coldMat, sys: 's' },
    feed:   { pts: [V(-3.75, 2.6, WZ), V(-3.75, 2.5, WZ)], mat: coldMat, sys: 's', noDrops: true },
    hot:    { pts: [V(-3.75, 2.0, WZ), V(-3.75, 1.85, WZ), V(-4.7, 1.85, WZ), V(-4.7, 2.42, WZ)], mat: hotMat, sys: 's' },
    dk:     { pts: [V(-7.95, GY, CZ), V(-7.95, 0.72, CZ)], mat: drainMat, sys: 'd' },
    dmain:  { pts: [V(-7.95, 0.72, CZ), V(-2.3, 0.4, CZ)], mat: drainMat, sys: 'd' },
    db:     { pts: [V(-4.0, GY, CZ), V(-4.0, 0.5, CZ)], mat: drainMat, sys: 'd' },
    dout:   { pts: [V(-1.55, 0.31, CZ), V(YX1 + 0.02, 0.28, CZ)], mat: drainMat, sys: 'd', noDrops: true },
  };
  const dropMatS = new THREE.MeshBasicMaterial({ color: PP.water }), dropMatD = new THREE.MeshBasicMaterial({ color: '#9FB3BE' });
  const dropGeo = new THREE.SphereGeometry(0.048, 12, 8);
  const ovS = new THREE.Group(), ovD = new THREE.Group(), ovH = new THREE.Group(); root.add(ovS, ovD, ovH);
  Object.entries(LINES).forEach(([k, Ln]) => {
    const c = path(Ln.pts); Ln.curve = c; Ln.L = c.getLength();
    const tube = sh(new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(8, Math.round(Ln.L * 24)), Ln.sys === 'd' ? 0.04 : 0.03, 10, false), Ln.mat)); house.add(tube);
    Ln.drops = []; if (!Ln.noDrops) { const n = Math.max(1, Math.round(Ln.L / 0.5)); for (let i = 0; i < n; i++) { const d = new THREE.Mesh(dropGeo, Ln.sys === 'd' ? dropMatD : dropMatS); d.userData.u = i / n; root.add(d); Ln.drops.push(d); } }
    // orange flow overlay just in front of the pipe (a run along z gets no overlay: it would be edge-on)
    const pts = Ln.ovN ? Ln.pts.slice(0, Ln.ovN) : Ln.pts; const off = (p) => V(p.x, p.y, p.z + 0.07);
    const fl = flowLine(pts.map(off), { color: PP.orange, width: 0.04, dash: 0.15, gap: 0.1, arrows: 1, opacity: 0.999 });
    (k === 'hot' ? ovH : Ln.sys === 's' ? ovS : ovD).add(k === 'hot' ? fl : fl);
    if (k === 'hot') ovS.add(flowLine(pts.map(off), { color: PP.orange, width: 0.04, dash: 0.15, gap: 0.1, arrows: 1, opacity: 0.999 }));
  });
  // inspection point (capped riser off the main drain) and the chamber with a lid (outside the house)
  const ipCap = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 20), drainMat)); house.add(ipCap);
  house.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.03 - 0.63, 12), drainMat)).translateX(-6.4).translateY((1.03 + 0.63) / 2).translateZ(CZ));
  const chamber = span(-2.35, -1.55, 0.15, 0.95, -1.7, -0.87, MAT.concrete, 0.02); house.add(chamber);
  const chamberIn = span(-2.25, -1.65, 0.25, 0.951, -1.6, -0.97, std('#3B3F44', 0.9), 0.01); house.add(chamberIn);
  const lid = span(-2.4, -1.5, 0.952, 1.0, -1.75, -0.82, MAT.concrete, 0.015); house.add(lid);
  const lidMeshes = [lid, ipCap]; const lidCalm = [MAT.concrete, drainMat];

  // ---------- three pipe samples (front row) turning on their axis, blank label patch + printed marking strip ----------
  const SZ = 2.7, SR = 0.15, SL = 1.05, SXs = [1.0, 2.45, 3.9], WSPIN = 0.85;
  const sampleCols = ['#E8DCC0', '#C9CDD1', '#EEEDE8'];
  const tSpin0 = T.cpvc - 0.5, tSpin1 = T.markings;
  const markAng = -WSPIN * (tSpin1 - tSpin0);                         // the marking strip faces up when the samples stop
  const samples = SXs.map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, SZ); root.add(g);
    g.add(span(-0.4, -0.25, 0, 0.12, -0.14, 0.14, MAT.concrete, 0.01), span(0.25, 0.4, 0, 0.12, -0.14, 0.14, MAT.concrete, 0.01));
    const spin = new THREE.Group(); spin.position.y = 0.12 + SR; g.add(spin);
    const body = sh(new THREE.Mesh(new THREE.CylinderGeometry(SR, SR, SL, 32), std(sampleCols[i], 0.5))); body.rotation.z = Math.PI / 2; spin.add(body);
    [-1, 1].forEach((s) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(SR * 0.72, SR * 0.72, 0.012, 24), std('#2E3236', 0.9)); e.rotation.z = Math.PI / 2; e.position.x = s * (SL / 2 + 0.002); spin.add(e); });
    const lab = new THREE.Group(); lab.add(block(0.42, 0.012, 0.13, std('#F7F5EF', 0.85), { r: 0.004, at: V(0, SR + 0.006, 0) })); lab.rotation.x = markAng + Math.PI; spin.add(lab);   // blank label patch
    const mk = new THREE.Group(); for (let k = 0; k < 6; k++) mk.add(block(0.09, 0.01, 0.03, std('#3A3F45', 0.8), { r: 0.003, at: V(-0.4 + k * 0.16, SR + 0.004, 0) })); mk.rotation.x = markAng; spin.add(mk);
    return { g, spin }; });

  // ---------- sample plumbing drawing (PRINT) + the marks (orange) ----------
  const DX = 6.3, DZ = 2.75, DW = 2.7, DH = 1.85;
  const lay = (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.8); x.lineWidth = 5; x.strokeRect(w * 0.08, h * 0.2, w * 0.84, h * 0.6);
    x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.5, h * 0.2); x.lineTo(w * 0.5, h * 0.8); x.stroke();
    x.strokeStyle = ink(0.65); x.lineWidth = 4; x.beginPath(); x.moveTo(w * 0.14, h * 0.3); x.lineTo(w * 0.86, h * 0.3); x.moveTo(w * 0.3, h * 0.3); x.lineTo(w * 0.3, h * 0.48); x.moveTo(w * 0.72, h * 0.3); x.lineTo(w * 0.72, h * 0.5); x.stroke();
    x.setLineDash([14, 10]); x.beginPath(); x.moveTo(w * 0.16, h * 0.7); x.lineTo(w * 0.9, h * 0.76); x.stroke(); x.setLineDash([]);
    x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.075)}px Plex`; x.fillText('PLUMBING LAYOUT', w * 0.08, h * 0.13);
    const tag = (cx, cy) => { x.strokeStyle = ink(0.6); x.lineWidth = 2; x.strokeRect(cx, cy, w * 0.17, h * 0.085); x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('TYPE: ____', cx + w * 0.012, cy + h * 0.06); };
    TAGS.forEach(([u, v]) => tag(w * u, h * v));
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.93); };
  const TAGS = [[0.14, 0.34], [0.33, 0.39], [0.6, 0.36], [0.62, 0.62]];
  const drawingP = printPlane(DW, DH, lay, { px: 300, y: 0.004 }); drawingP.position.set(DX, 0.004, DZ); root.add(drawingP);
  const marks = printPlane(DW, DH, (x, w, h) => { x.strokeStyle = '#EF4B06'; x.lineWidth = 6; TAGS.forEach(([u, v]) => { x.strokeRect(w * u - 6, h * v - 6, w * 0.17 + 12, h * 0.085 + 12); }); }, { px: 300, y: 0.008 });
  marks.position.set(DX, 0.008, DZ); root.add(marks);

  // ---------- the drain bench: a cut-open half pipe on supports, tilting (slope → too flat → re-angled) ----------
  const BX = 3.4, BY = 1.15, BZ = -2.3, BL = 4.4, BR = 0.2, TH_S = 4.5 * D2R, TH_F = 0.2 * D2R;
  const bench = new THREE.Group(); root.add(bench);
  const piv = new THREE.Group(); piv.position.set(BX, BY, BZ); bench.add(piv);
  { const hp = sh(new THREE.Mesh(new THREE.CylinderGeometry(BR, BR, BL, 32, 1, true, Math.PI, Math.PI), std('#8F969C', 0.6, { side: THREE.DoubleSide }))); hp.rotation.z = Math.PI / 2; piv.add(hp);
    [-1, 1].forEach((s) => { const rim = new THREE.Mesh(new THREE.RingGeometry(BR * 0.86, BR, 24, 1, Math.PI, Math.PI), std('#6F767C', 0.7, { side: THREE.DoubleSide })); rim.rotation.y = Math.PI / 2; rim.position.x = s * BL / 2; piv.add(rim); }); }
  const supMat = MAT.concrete; const sups = [-1.5, 1.5].map((lx) => { const b = block(0.3, 1, 0.34, supMat, { r: 0.02 }); b.userData.lx = lx; bench.add(b); return b; });
  const outBox = span(BX + BL / 2 + 0.05, BX + BL / 2 + 0.75, 0, 0.75, BZ - 0.38, BZ + 0.38, MAT.concrete, 0.02); bench.add(outBox);
  bench.add(span(BX + BL / 2 + 0.15, BX + BL / 2 + 0.65, 0.4, 0.752, BZ - 0.28, BZ + 0.28, std('#3B3F44', 0.9), 0.01));
  const poolMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.85 });
  const pool = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, BR * 0.95), poolMat); pool.position.set(0.1, -BR + 0.075, 0); piv.add(pool);
  const benchDrops = []; for (let i = 0; i < 7; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 10), new THREE.MeshBasicMaterial({ color: PP.water })); d.userData.u = i / 7; piv.add(d); benchDrops.push(d); }
  const debris = []; { const r = env.kit.rng(32); for (let i = 0; i < 6; i++) { const d = block(0.07 + r() * 0.05, 0.05, 0.06 + r() * 0.04, std('#6B5B4A', 0.95), { r: 0.012 }); d.userData.p = [lerp(-0.45, 0.55, r()), lerp(-0.07, 0.07, r()), r() * 0.25]; piv.add(d); debris.push(d); } }
  const benchFlow = flowLine([V(-BL / 2 + 0.15, 0.32, 0), V(BL / 2 - 0.1, 0.32, 0)], { color: PP.orange, width: 0.05, dash: 0.18, gap: 0.1, arrows: 3, opacity: 0.999 }); piv.add(benchFlow);
  const level = new THREE.Group(); level.add(block(1.3, 0.1, 0.12, std('#BFC4C8', 0.45, { metalness: 0.3 }), { r: 0.015, at: V(0, 0.05, 0) }));
  { const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 14), new THREE.MeshStandardMaterial({ color: PP.water, transparent: true, opacity: 0.8, roughness: 0.1 })); vial.rotation.z = Math.PI / 2; vial.position.set(0, 0.1, 0.062); level.add(vial); }
  piv.add(level);
  const benchTheta = (t) => { const fl = ease(prog(t, T.flat, 0.9)), fx = ease(prog(t, T.decide, 1.0)); return lerp(TH_S, lerp(TH_S, TH_F, fl), 1 - fx); };
  const flatness = (t) => clamp01((TH_S - benchTheta(t)) / (TH_S - TH_F));
  const benchPhase = (t) => { const t0 = T.drain, t1 = Math.min(t, to); let a = 0; for (let s = t0; s < t1; s += 0.1) a += 0.32 * (1 - flatness(s)) * Math.min(0.1, t1 - s); return a; };

  // ---------- the bathroom floor: tiles tilt toward the trap ----------
  const FX = 8.7, FZ = -2.05;
  const bath = new THREE.Group(); bath.position.set(FX, 0, FZ); root.add(bath);
  bath.add(span(-1.6, 1.6, 0, 0.22, -1.15, 1.15, MAT.slab, 0.02));
  const pad = new THREE.Group(); pad.position.y = 0.25; bath.add(pad);
  pad.add(span(-1.45, 1.45, -0.02, 0.04, -1.0, 1.0, MAT.tile, 0.01));
  { const g = printPlane(2.9, 2.0, (x, w, h) => { x.strokeStyle = 'rgba(255,255,255,0.7)'; x.lineWidth = 3; for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo((w * i) / 6, 0); x.lineTo((w * i) / 6, h); x.stroke(); } for (let j = 1; j < 4; j++) { x.beginPath(); x.moveTo(0, (h * j) / 4); x.lineTo(w, (h * j) / 4); x.stroke(); } }, { px: 120, y: 0.0 });
    g.position.y = 0.044; pad.add(g); }
  const TRX = 1.0, TRZ = 0.62;
  { const tr = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.016, 28), std('#9AA0A6', 0.45, { metalness: 0.35 }))); tr.position.set(TRX, 0.048, TRZ); pad.add(tr);
    const gr = printPlane(0.3, 0.3, (x, w, h) => { x.fillStyle = 'rgba(40,44,48,0.9)'; for (let i = 0; i < 5; i++) x.fillRect(w * 0.18, h * (0.18 + i * 0.14), w * 0.64, h * 0.06); }, { px: 200, y: 0 }); gr.position.set(TRX, 0.058, TRZ); pad.add(gr); }
  const padFlow = new THREE.Group(); [[-1.3, -0.85], [-1.3, 0.75], [0.2, -0.9], [-0.4, 0.1]].forEach(([x, z]) => padFlow.add(flowLine([V(x, 0.06, z), V(lerp(x, TRX, 0.55), 0.06, lerp(z, TRZ, 0.55)), V(TRX - 0.16 * Math.sign(TRX - x), 0.06, TRZ - 0.12 * Math.sign(TRZ - z))],
    { color: PP.orange, width: 0.045, dash: 0.14, gap: 0.09, arrows: 1, normal: V(0, 1, 0), opacity: 0.999 }))); pad.add(padFlow);
  const puddleMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.8 });
  const puddle = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.012, 28), puddleMat); puddle.scale.set(1.2, 1, 0.8); puddle.position.set(-1.05, 0.05, -0.68); pad.add(puddle);
  const TIL_A = 2.6 * D2R, TIL_B = 2.6 * D2R;
  const tilt = (t) => { const u = ease(prog(t, T.slope2 - 0.1, 0.9)), back = ease(prog(t, T.corner - 0.15, 0.5)) * (1 - ease(prog(t, T.clean - 0.4, 0.8))); return u * (1 - back); };

  // ---------- pressure test: two gauges on supply stubs (front row) ----------
  const GZ = 2.3; const gaugeCols = { ink: std('#1E2226', 0.6), red: new THREE.MeshStandardMaterial({ color: PAL.red, roughness: 0.6 }) };
  const dial = (x, w, h) => { const cx = w / 2, cy = h / 2, R = w * 0.46; x.fillStyle = '#FBFAF7'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill(); x.strokeStyle = ink(0.75); x.lineWidth = w * 0.03; x.beginPath(); x.arc(cx, cy, R * 0.97, 0, 7); x.stroke();
    x.lineWidth = w * 0.012; for (let k = 0; k <= 12; k++) { const a = (-225 + k * 22.5) * D2R; const r0 = k % 3 ? R * 0.78 : R * 0.7; x.beginPath(); x.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); x.lineTo(cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86); x.stroke(); }
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(w * 0.075)}px Plex`; x.textAlign = 'center'; x.fillText('SAMPLE', cx, cy + R * 0.5); };
  const gauges = [-6.4, -3.6].map((gx, i) => { const g = new THREE.Group(); g.position.set(gx, 0, GZ); root.add(g);
    g.add(span(-0.6, -0.45, 0, 0.24, -0.1, 0.1, MAT.concrete, 0.01), span(0.45, 0.6, 0, 0.24, -0.1, 0.1, MAT.concrete, 0.01));
    const stub = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 20), coldMat)); stub.rotation.z = Math.PI / 2; stub.position.y = 0.3; g.add(stub);
    const cap = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 20), fitMat)); cap.rotation.z = Math.PI / 2; cap.position.set(0.5, 0.3, 0); g.add(cap);   // the joint
    g.add(sh(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 12), fitMat)).translateY(0.51));
    const dg = new THREE.Group(); dg.position.set(0, 0.98, 0); dg.rotation.x = -0.22; g.add(dg);
    const body = sh(new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.1, 36), fitMat)); body.rotation.x = Math.PI / 2; dg.add(body);
    const face = printPlane(0.6, 0.6, dial, { px: 400, y: 0 }); face.rotation.set(0, 0, 0); face.position.z = 0.056; dg.add(face);
    const nd = new THREE.Group(); nd.position.z = 0.07; dg.add(nd);
    const ng = new THREE.BoxGeometry(0.028, 0.24, 0.012); ng.translate(0, 0.09, 0); const needle = new THREE.Mesh(ng, gaugeCols.ink); nd.add(needle);
    nd.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.02, 12), gaugeCols.ink).rotateX(Math.PI / 2));
    const flow = flowLine([V(-0.8, 0.3, 0.09), V(0.8, 0.3, 0.09)], { color: PP.orange, width: 0.04, dash: 0.14, gap: 0.09, arrows: 2, opacity: 0.999 }); g.add(flow);
    const drips = []; if (i === 1) for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: PP.water })); d.userData.k = k; g.add(d); drips.push(d); }
    return { g, nd, needle, flow, drips, cap }; });
  const ANG_REST = 2.1, ANG_HOLD = -0.4, ANG_DROP = 1.05;

  function update(t) {
    const on = t >= from, live = on && t < to, tt = Math.min(t, to);
    root.visible = on;
    if (!on) return;
    // supply / drain drops ride the pipes (stop and vanish after the window: the finished model is static)
    const sOn = live && t >= T.sup - 0.3, dOn = live && t >= T.drn - 0.3;
    Object.values(LINES).forEach((Ln) => { const run = Ln.sys === 's' ? sOn : dOn; const v = Ln.sys === 's' ? 0.55 : 0.32;
      Ln.drops.forEach((d) => { d.visible = run; if (!run) return; d.position.copy(Ln.curve.getPointAt(frac(d.userData.u + (tt * v) / Ln.L))); d.position.z += 0.012; }); });
    fadeG(ovS, vis(t, T.sup, T.drn, 0.3, 0.3) * (live ? 1 : 0));
    fadeG(ovD, Math.max(vis(t, T.drn, T.supply - 0.2, 0.3, 0.4), vis(t, T.insp, T.skip, 0.3, 0.4)) * (live ? 1 : 0));
    fadeG(ovH, vis(t, T.hot, T.cold, 0.3, 0.3) * (live ? 1 : 0));
    // chamber + inspection point lids lift while "cleaning" is the idea, orange
    { const u = ease(prog(t, T.insp, 0.6)) * (1 - ease(prog(t, T.skip, 0.6))); const hot = live && t >= T.insp && t < T.skip;
      lid.position.y = u * 0.28; lid.rotation.z = u * 0.12; ipCap.position.set(-6.4, 1.055 + u * 0.18, CZ);
      lidMeshes.forEach((m, i) => (m.material = hot ? M.orange : lidCalm[i])); }
    // pipe samples: present S32_5 … S32_14, turning on their axis, stop with the markings up on "markings"
    samples.forEach((S, i) => { const a = vis(t, T.supply + i * 0.12, T.drain + 0.2, 0.45, 0.5); S.g.visible = live && a > 0.01; if (!S.g.visible) return;
      snap(S.g, Math.min(1, prog(t, T.supply + i * 0.12, 0.5)), { drop: 0.6, settle: 0.02 }); S.g.scale.setScalar(Math.max(0.001, a));
      S.spin.rotation.x = WSPIN * (Math.min(Math.max(t, tSpin0), tSpin1) - tSpin0); });
    // drawing + marks
    { const a = vis(t, T.mark - 0.6, T.drain + 0.2, 0.5, 0.5) * (live ? 1 : 0); drawingP.visible = a > 0.01; drawingP.material.opacity = a;
      const m = a * ease(prog(t, T.mark + 0.2, 0.6)) * (1 - ease(prog(t, T.check, 0.5)) * 0.85); marks.visible = m > 0.01; marks.material.opacity = m; }
    // drain bench
    { bench.visible = t >= T.drain - 0.4; const u = easeOut(prog(t, T.drain - 0.4, 0.7)); bench.scale.set(1, Math.max(0.001, u), 1);
      const th = benchTheta(t), f = flatness(t); piv.rotation.z = -th;
      sups.forEach((b) => { const lx = b.userData.lx; const yb = BY - Math.sin(th) * lx - BR * Math.cos(th) - 0.01; b.scale.set(1, Math.max(0.01, yb), 1); b.position.set(BX + lx * Math.cos(th), yb / 2, BZ); });
      const ph = benchPhase(t); const dOnB = live && t >= T.pump;
      benchDrops.forEach((d, i) => { d.visible = dOnB; if (!dOnB) return; const s = frac(d.userData.u + ph); const xs = lerp(-BL / 2 + 0.15, BL / 2 - 0.1, s); const xp = lerp(-0.45, 0.6, (i + 0.5) / benchDrops.length);
        d.position.set(lerp(xs, xp, f), -BR + 0.065, (i % 2 ? 0.05 : -0.05) * f); });
      const pa = live ? f * ease(prog(t, T.flat + 0.4, 0.9)) : 0; pool.visible = pa > 0.01; pool.scale.set(Math.max(0.01, 1.25 * pa), 1, 1);
      const dA = live ? ease(prog(t, T.settles, 0.8)) * (1 - ease(prog(t, T.checked, 0.8))) : 0;
      debris.forEach((d) => { const [x, z, ph2] = d.userData.p; const u2 = ease(prog(t, T.settles + ph2, 0.7)); d.visible = dA > 0.01; d.position.set(x + (1 - dA) * 0.0 + ease(prog(t, T.decide + 0.4, 1.2)) * 2.0, -BR + 0.05 + (1 - u2) * 0.55, z); d.scale.setScalar(Math.max(0.001, dA)); });
      fadeG(benchFlow, vis(t, T.slopes - 0.1, T.flat, 0.3, 0.3) * (live ? 1 : 0));
      const la = vis(t, T.checked - 0.5, T.traps - 0.2, 0.4, 0.4) * (live ? 1 : 0); level.visible = la > 0.01; level.position.y = (1 - easeOut(Math.min(1, la))) * 0.5; }
    // bathroom floor
    { bath.visible = t >= T.traps - 0.4; snap(bath, Math.min(1, Math.max(0, prog(t, T.traps - 0.4, 0.55))), { drop: 0.6, settle: 0.02 });
      const k = tilt(t); pad.rotation.set(TIL_A * k, 0, -TIL_B * k);
      fadeG(padFlow, vis(t, T.slope2 + 0.2, T.corner - 0.1, 0.3, 0.3) * (live ? 1 : 0));
      const pu = vis(t, T.corner, T.clean + 0.2, 0.4, 0.5) * (live ? 1 : 0); puddle.visible = pu > 0.01; puddleMat.opacity = 0.8 * pu; }
    // gauges
    gauges.forEach((G, i) => { const a = vis(t, T.ptest - 0.2 + i * 0.15, T.photo - 0.3, 0.5, 0.5) * (live ? 1 : 0); G.g.visible = a > 0.01; if (!G.g.visible) return;
      snap(G.g, Math.min(1, prog(t, T.ptest - 0.2 + i * 0.15, 0.55)), { drop: 0.6, settle: 0.02 }); G.g.scale.setScalar(Math.max(0.001, Math.min(1, a * 1.2)));
      const up = ease(prog(t, T.held, 1.1)); let ang = lerp(ANG_REST, ANG_HOLD, up);
      if (i === 1) ang = lerp(ang, ANG_DROP, ease(prog(t, T.drops, 1.6)));
      G.nd.rotation.z = ang; G.needle.material = i === 1 && t >= T.drops ? gaugeCols.red : gaugeCols.ink;
      fadeG(G.flow, vis(t, T.ptest + 0.1, T.held + 0.6, 0.3, 0.4));
      G.drips.forEach((d) => { const ok = t >= T.leak - 0.2; d.visible = ok; if (!ok) return; const c = frac(t * 0.9 + d.userData.k / 3); d.position.set(0.5, 0.24 - c * 0.26, 0.02); d.scale.setScalar(c < 0.08 ? c / 0.08 : 1); }); });
  }

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = env.proj, ctx = env.ctx;
    // the two systems
    L(W3(-7.6, 3.85, -2.95), { dx: 60, dy: -90 }, 'SUPPLY · IN', { side: 1, color: COL.orange, sub: 'UNDER PRESSURE' }, vis(t, T.sup + 0.2, T.drn, 0.3, 0.3));
    L(W3(-4.6, 0.5, CZ), { dx: 120, dy: -60 }, 'DRAIN · OUT', { side: 1, color: COL.orange, sub: 'BY GRAVITY' }, vis(t, T.drn + 0.2, T.supply - 0.2, 0.3, 0.3));
    { const a = vis(t, T.diff, T.supply - 0.2, 0.3, 0.3); L(W3(-6.0, 2.6, WZ), { dx: 40, dy: -150 }, 'SUPPLY', { side: 1, sub: 'IN · PRESSURE' }, a); L(W3(-3.2, 0.42, CZ), { dx: 110, dy: -40 }, 'DRAINAGE', { side: 1, sub: 'OUT · GRAVITY' }, a); }
    // samples: names, the wrong question, the right one
    [['CPVC', T.cpvc], ['uPVC', T.upvc], ['PPR', T.ppr]].forEach(([s, t0], i) => { const q = P(W3(SXs[i], 0.6, SZ)); env.chip(s, q[0], q[1] - 40, { a: vis(t, t0, T.hot - 0.3, 0.3, 0.3), align: 'center', size: 24 }); });
    { const q = P(W3(SXs[1], 0.6, SZ)); const a1 = vis(t, T.best, T.where + 0.4, 0.3, 0.3);
      const cw = env.chip('WHICH IS BEST?', q[0], q[1] - 130, { a: a1, align: 'center', size: 24 }); if (a1 > 0) env.cross(q[0], q[1] - 130, 26, a1 * ease(prog(t, T.wrong, 0.4)), COL.red); void cw;
      env.chip('WHICH PIPE GOES WHERE?', q[0], q[1] - 200, { kind: 'orange', a: vis(t, T.where, T.hot - 0.3, 0.3, 0.3), align: 'center', size: 26 }); }
    // tags on the house lines
    L(W3(-4.7, 2.15, WZ), { dx: 120, dy: -150 }, 'HOT LINE', { side: 1, color: COL.orange, sub: 'A PIPE MADE FOR HOT WATER' }, vis(t, T.hot + 0.2, T.mark - 0.5, 0.3, 0.3));
    L(W3(-6.6, 2.6, WZ), { dx: -60, dy: -150 }, 'COLD', { side: -1, sub: 'TYPE ?' }, vis(t, T.cold, T.mark - 0.5, 0.3, 0.3));
    L(W3(HX0 - 1.1, 1.3, CZ), { dx: 60, dy: -230 }, 'OUTDOOR', { side: 1, sub: 'TYPE ?' }, vis(t, T.outdoor, T.mark - 0.5, 0.3, 0.3));
    L(W3(HX0 - 1.0, 0.45, CZ), { dx: 150, dy: -90 }, 'UNDERGROUND', { side: 1, sub: 'TYPE ?' }, vis(t, T.under, T.mark - 0.5, 0.3, 0.3));
    // drawing + markings on site
    L(W3(DX - DW / 2 + 0.3, 0.01, DZ - DH / 2 + 0.25), { dx: -60, dy: -110 }, 'TYPE MARKED FOR EVERY LINE', { side: -1, color: COL.orange, sub: 'BY YOUR LICENSED PLUMBER' }, vis(t, T.mark + 0.4, T.check - 0.1, 0.3, 0.3));
    { const a = vis(t, T.markings, T.drain + 0.1, 0.3, 0.3); SXs.forEach((x, i) => { const q = P(W3(x, 0.12 + 2 * SR + 0.02, SZ)); env.tick(q[0], q[1] - 26, 20, a * ease(prog(t, T.markings + i * 0.15, 0.4)), COL.teal, 5); });
      L(W3(SXs[2] + 0.4, 0.12 + 2 * SR, SZ), { dx: 90, dy: -120 }, 'CHECK THE MARKINGS', { side: 1, color: COL.teal, sub: 'PRINTED ON THE PIPES · ON SITE' }, a); }
    // the drain bench
    const bp = (lx, ly) => { const th = benchTheta(t); return W3(BX + lx * Math.cos(th) + ly * Math.sin(th), BY - lx * Math.sin(th) + ly * Math.cos(th), BZ); };
    L(bp(-1.6, 0.05), { dx: -40, dy: -150 }, 'NO PUMP', { side: -1, sub: 'GRAVITY ONLY' }, vis(t, T.pump, T.slopes, 0.3, 0.3));
    L(bp(1.2, 0.36), { dx: 70, dy: -140 }, 'SLOPES DOWN · ALL THE WAY', { side: 1, color: COL.orange, sub: 'TO THE OUTLET' }, vis(t, T.slopes + 0.2, T.flat, 0.3, 0.3));
    { const a = vis(t, T.flat + 0.4, T.decide, 0.3, 0.4); L(bp(0.1, -0.1), { dx: -60, dy: -170 }, 'TOO FLAT · WATER SITS', { side: -1, color: COL.red, sub: 'WASTE SETTLES' }, a);
      L(bp(0.5, -0.05), { dx: 90, dy: -120 }, 'BLOCKAGES BEGIN', { side: 1, color: COL.red }, a * ease(prog(t, T.block, 0.4))); }
    L(bp(0.9, 0.3), { dx: 80, dy: -150 }, 'SLOPE SET FOR EACH LINE', { side: 1, color: COL.teal, sub: 'BY PLUMBER + ENGINEER' }, vis(t, T.decide + 0.4, T.traps - 0.3, 0.3, 0.3));
    { const a = vis(t, T.checked, T.traps - 0.3, 0.3, 0.3); const q = P(bp(0, 0.16)); env.tick(q[0], q[1] - 36, 22, a * ease(prog(t, T.checked + 0.2, 0.4)), COL.teal, 5);
      const qc = P(bp(-1.9, 0.6)); env.chip('CHECKED', qc[0], qc[1] - 60, { kind: 'teal', a, size: 24 }); const a2 = vis(t, T.eyeballed, T.traps - 0.3, 0.3, 0.3);
      const w2 = env.chip('EYEBALLED', qc[0], qc[1], { kind: 'red', a: a2, size: 24 }); if (a2 > 0) env.cross(qc[0] + w2 / 2, qc[1], 22, a2 * ease(prog(t, T.eyeballed + 0.2, 0.4)), COL.red); }
    // bathroom floor
    const fp = (x, y, z) => W3(FX + x, 0.3 + y, FZ + z);
    L(fp(TRX, 0, TRZ), { dx: 90, dy: -120 }, 'FLOOR TRAP', { side: 1, sub: 'BATHROOM DRAIN' }, vis(t, T.traps + 0.2, T.slope2, 0.3, 0.3));
    L(fp(TRX - 0.4, 0, TRZ - 0.3), { dx: 90, dy: -150 }, 'FLOOR SLOPES TO THE TRAP', { side: 1, color: COL.orange }, vis(t, T.slope2 + 0.3, T.corner, 0.3, 0.3));
    L(fp(-1.05, 0, -0.68), { dx: -60, dy: -130 }, 'WATER COLLECTS IN A CORNER', { side: -1, color: COL.red }, vis(t, T.corner + 0.2, T.clean, 0.3, 0.3));
    // cleaning: inspection point + chamber
    { const a = vis(t, T.insp + 0.2, T.skip, 0.3, 0.4); L(W3(-6.4, 1.2, CZ), { dx: -50, dy: -150 }, 'INSPECTION POINT', { side: -1, color: COL.orange }, a);
      L(W3(-1.95, 1.25, -1.3), { dx: -40, dy: -190 }, 'CHAMBER', { side: -1, color: COL.orange, sub: 'CLEAR A BLOCKAGE · NO BREAKING' }, vis(t, T.chambers + 0.1, T.skip, 0.3, 0.4));
      const q = P(W3(-4.2, 0.3, CZ)); env.chip('ASK WHERE · BEFORE THE FLOOR IS LAID', q[0], q[1] + 40, { kind: 'teal', a: vis(t, T.before, T.skip, 0.3, 0.4), align: 'center', size: 24 }); }
    // pressure test
    { const gp = (i, y) => W3(gauges[i].g.position.x, y, GZ);
      L(gp(0, 0.35), { dx: -50, dy: -200 }, 'PRESSURE TEST', { side: -1, color: COL.orange, sub: 'BEFORE TILES OR PLASTER' }, vis(t, T.ptest + 0.3, T.held + 0.5, 0.3, 0.3));
      { const a = vis(t, T.drops, T.photo - 0.3, 0.3, 0.3); const q = P(gp(0, 1.32)); env.tick(q[0], q[1] - 20, 22, a * ease(prog(t, T.drops + 0.1, 0.4)), COL.teal, 5);
        L(gp(0, 1.3), { dx: -40, dy: -110 }, 'HOLDS STEADY', { side: -1, color: COL.teal }, a); }
      { const a = vis(t, T.drops + 0.5, T.photo - 0.3, 0.3, 0.3); L(gp(1, 1.3), { dx: 60, dy: -130 }, 'GAUGE DROPS', { side: 1, color: COL.red }, a);
        L(W3(gauges[1].g.position.x + 0.5, 0.3, GZ), { dx: -40, dy: 100 }, 'LEAK AT A JOINT', { side: -1, color: COL.red }, vis(t, T.leak + 0.2, T.photo - 0.3, 0.3, 0.3)); }
      { const q = P(W3(gauges[1].g.position.x + 0.5, 0.1, GZ)); env.chip('NOW: A FITTING', q[0] + 245, q[1] + 60, { kind: 'teal', align: 'right', a: vis(t, T.fitting, T.photo - 0.3, 0.3, 0.3), size: 24 });
        const qw = P(W3(-3.4, 2.4, WZ)); env.chip('LATER: A WALL', qw[0] + 60, qw[1] - 60, { kind: 'red', a: vis(t, T.wall, T.photo - 0.3, 0.3, 0.3), size: 24 }); } }
    // photograph every run: a camera flash + viewfinder corners over the back wall
    { const a = vis(t, T.photo - 0.1, T.bridge + 0.2, 0.2, 0.4);
      if (a > 0) { const c = [P(W3(HX0 - 0.6, 3.6, WZ)), P(W3(HX1 + 0.2, 3.6, WZ)), P(W3(HX1 + 0.2, 0.3, CZ)), P(W3(HX0 - 0.6, 0.3, CZ))];
        const x0 = Math.min(c[0][0], c[3][0]), x1 = Math.max(c[1][0], c[2][0]), y0 = Math.min(c[0][1], c[1][1]), y1 = Math.max(c[2][1], c[3][1]); const s = 46;
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = COL.chalk; ctx.lineWidth = 3; ctx.beginPath();
        [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]].forEach(([x, y, sx, sy]) => { ctx.moveTo(x + sx * s, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * s); }); ctx.stroke(); ctx.restore();
        env.chip('PHOTO BEFORE COVERING', (x0 + x1) / 2, y0 - 34, { kind: 'teal', a, align: 'center', size: 26 }); }
      const fl = 1 - ease(prog(t, T.photo, 0.45)); if (t >= T.photo && fl > 0) { ctx.save(); ctx.globalAlpha = 0.55 * fl; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, env.W, env.H); ctx.restore(); } }
  }

  const n = 32, HC = (HX0 + HX1) / 2;
  // the camera eases between consecutive keys: hold each framing until 1.3 s before the next push
  const holds = (ks) => { const o = []; ks.forEach((k, i) => { o.push(k); const nx = ks[i + 1]; if (nx && nx.t - k.t > 2.7) o.push(Object.assign({}, k, { t: nx.t - 1.3 })); }); return o; };
  return {
    from, to, update, draw,
    verbs: ['TURN', 'CUT', 'PRINT'],
    keys: holds([
      K(from, n, { dx: -1.0, fy: 1.2, fz: -0.8, yaw: -24, pitch: 29, dist: 40, ty: 580 }),
      K(at('S32_1') + 1.2, n, { dx: HC - 0.6, fy: 1.8, fz: -1.8, yaw: -20, pitch: 22, dist: 23, tx: 1180, ty: 600 }),
      K(T.diff, n, { dx: HC - 0.6, fy: 1.8, fz: -1.8, yaw: -20, pitch: 22, dist: 22, tx: 1180, ty: 600 }),
      K(T.cpvc - 0.6, n, { dx: 2.5, fy: 0.4, fz: SZ, yaw: -18, pitch: 30, dist: 11.5, tx: 1200, ty: 660 }),
      K(T.where, n, { dx: 2.5, fy: 0.4, fz: SZ, yaw: -18, pitch: 30, dist: 11, tx: 1200, ty: 680 }),
      K(T.hot - 0.2, n, { dx: -5.9, fy: 1.9, fz: -2.0, yaw: -16, pitch: 20, dist: 18.5, tx: 1260, ty: 560 }),
      K(T.outdoor - 0.3, n, { dx: HC - 1.4, fy: 1.6, fz: -1.6, yaw: -16, pitch: 20, dist: 21, tx: 1200, ty: 600 }),
      K(T.mark - 0.4, n, { dx: 4.3, fy: 0, fz: DZ, yaw: -12, pitch: 52, dist: 14, tx: 1260, ty: 580 }),
      K(T.check, n, { dx: 2.6, fy: 0.35, fz: SZ, yaw: -16, pitch: 34, dist: 12.5, tx: 1200, ty: 640 }),
      K(T.drain, n, { dx: BX + 0.6, fy: 1.0, fz: BZ, yaw: -14, pitch: 24, dist: 12, tx: 1200, ty: 640 }),
      K(T.flat, n, { dx: BX + 0.3, fy: 1.0, fz: BZ, yaw: -14, pitch: 25, dist: 10.5, tx: 1200, ty: 640 }),
      K(T.decide, n, { dx: BX + 0.4, fy: 1.0, fz: BZ, yaw: -14, pitch: 25, dist: 11.5, tx: 1200, ty: 640 }),
      K(T.traps - 0.3, n, { dx: FX, fy: 0.3, fz: FZ, yaw: -16, pitch: 40, dist: 11.5, tx: 1200, ty: 620 }),
      K(T.clean, n, { dx: -6.0, fy: 0.9, fz: -1.0, yaw: -14, pitch: 20, dist: 17.5, tx: 1260, ty: 600 }),
      K(T.before, n, { dx: -6.0, fy: 0.9, fz: -1.0, yaw: -14, pitch: 20, dist: 17, tx: 1260, ty: 600 }),
      K(T.ptest - 0.3, n, { dx: -4.8, fy: 0.75, fz: GZ, yaw: -12, pitch: 22, dist: 13, tx: 1330, ty: 640 }),
      K(T.wall - 0.4, n, { dx: -5.2, fy: 1.4, fz: 0.0, yaw: -14, pitch: 22, dist: 18.5, tx: 1260, ty: 520 }),
      K(T.photo - 0.3, n, { dx: HC - 0.6, fy: 1.9, fz: -1.8, yaw: -16, pitch: 20, dist: 21, tx: 1200, ty: 620 }),
      K(T.bridge + 0.4, n, { dx: HC + 1.0, fy: 1.6, fz: -1.4, yaw: -22, pitch: 25, dist: 29, tx: 1190, ty: 600 }),
    ]),
    heads: [
      [from, 'Two *systems* in one house.', 'Clean water in, under pressure. Used water out, by gravity.'],
      [T.supply, 'Start with *supply*.', "CPVC, uPVC, PPR — you'll hear the names."],
      [at('S32_8'), 'The wrong *question*.', 'Not which pipe is best.'],
      [T.where, 'Which pipe goes *where*.', 'Hot, cold, outdoor and underground lines can each need a different type.'],
      [at('S32_12'), 'Marked on the *drawing*.', 'Your licensed plumber marks every line. Then check the pipes on site.'],
      [T.drain, 'Drains run on *slope*.', 'No pump. Water flows downward, all the way to the outlet.'],
      [at('S32_19'), 'Checked, not *eyeballed*.', 'Your plumber and engineer decide the slope for each line.'],
      [at('S32_21'), 'Floors slope to the *trap*.', 'Or water collects in a corner.'],
      [T.clean, 'Plan for *cleaning*.', 'Inspection points and chambers. Ask where, before the floor is laid.'],
      [T.skip, 'Test before you *cover*.', 'Water held in the pipes, the gauge watched. If it drops, there is a leak.'],
      [at('S32_30'), 'A fitting, not a *wall*.', 'Finding it now costs a fitting. Finding it later costs a wall.'],
      [at('S32_32'), '*Photograph* every pipe run.', "Before it's covered, like the wiring."],
      [T.bridge, 'Ready for their *coat*.'],
    ],
    figs: [
      [from, 'Station 32 · supply and drainage in one cut-away house · not to scale'],
      [T.supply, 'Pipe samples · blank labels · no brands'],
      [at('S32_12'), 'Plumbing layout · sample only'],
      [T.drain, 'A drain line, cut open · slope not to scale'],
      [at('S32_21'), 'Bathroom floor and trap · not to scale'],
      [T.clean, 'Inspection point and chamber · not to scale'],
      [T.skip, 'Pressure test · gauges without values'],
      [at('S32_32'), 'Pipe runs before covering · not to scale'],
    ],
    notes: [
      [T.hot, T.drain, '[PIPE TYPE FOR EACH LINE: CONFIRM WITH YOUR LICENSED PLUMBER]'],
      [T.slopes, T.clean, '[DRAIN SLOPES: SET BY YOUR PLUMBER / ENGINEER]'],
      [T.insp, T.skip, '[CHAMBER SPACING: CONFIRM WITH YOUR PLUMBER / ENGINEER]'],
      [T.ptest, at('S32_32'), '[TEST METHOD AND DURATION: CONFIRM WITH YOUR LICENSED PLUMBER]'],
    ],
    words: ['systems', 'supply', 'where', 'drawing', 'slopes', 'eyeballed', 'traps', 'cleaning', 'leak', 'photograph', 'coat'],
  };
}
