// S37 · Kitchen platform and counters (lead verb SNAP, support TURN + PRINT). Script: scripts/M01/part_8.md § S37.
// Station 37 at env.X, built in station-local coordinates on `root` (x along the line, track at z = 0, models behind it).
// Beats (on the narrator's word via env.tl):
//   S37_1–3   cut-away kitchen bay (floor, back wall with window): an empty platform outline floats · "cast and covered" → a solid platform
//             snaps in, on "breaking" it cracks apart (red mistake) and sinks · orange card "DECIDE BEFORE IT'S CAST"
//   S37_4–11  three numbered cards snap in the front row (the active one carries the orange strip) · 1 HEIGHT: a faceless figure, a
//             ghost platform top drops too low (red), rises too high (red), settles at a comfortable height (teal), bracket with no number
//   S37_12–17 2 WATER: teal pins snap onto the wall (sink, purifier, waste pipe), water lines TURN in the wall · teal "mark it on the wall first"
//   S37_18–23 3 GAS · POWER · AIR: gas line traced in, plug points snap (switches, mixer, fridge, chimney), a smoke + heat flow line
//             leaves through the window (teal "planned, not added later")
//   S37_24–33 the platform snaps up (supports, slab) · two blank sample slabs GRANITE / QUARTZ snap onto stands · test items drop:
//             turmeric + oil (stains?), a hot vessel (heat?) · a counter plan is PRINTed: joints, one red joint beside the sink
//   S37_34–36 sample pieces snap beside the slabs (orange: test a sample the way you cook) · a sample quote prints: material, edges, joints
//   S37_37–40 a spirit level snaps on the bare platform (teal: level, strong enough, engineer confirms) · the counter top snaps on · bridge
// No numbers anywhere (heights are relative, no claims about either stone). After its window the station keeps the finished kitchen,
// the sample slabs, the counter plan and the quote; cards, pins, flows, the figure, mistakes and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printText, printLine, flowLine, snap, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, n = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const W3 = (x, y, z) => V(X + x, y, z);                                   // station-local → world (for 2D projections)
  const pop = (o, t, t0, dur = 0.45, drop = 0.7) => { const u = (t - t0) / dur; o.visible = u > 0; if (u > 0) snap(o, Math.min(1, u), { drop, settle: 0.02 }); else snap(o, 0, { drop }); };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const flowOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = Math.max(0.001, a); } }); };
  // poly path with near-square corners for flowLine (CatmullRom would round long corners into bulges)
  const poly = (pts) => { const out = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1];
    out.push(b.clone().lerp(a, Math.min(0.5, 0.04 / Math.max(1e-3, a.distanceTo(b)))), b.clone(), b.clone().lerp(c, Math.min(0.5, 0.04 / Math.max(1e-3, b.distanceTo(c))))); } out.push(pts[pts.length - 1]); return out; };

  const steelMat = std('#9AA3A8', 0.35, { metalness: 0.55 }), whiteMat = std('#ECEAE4', 0.55), figMat = std('#C9C2B4', 0.85);
  const tealMat = std(COL.teal, 0.5, { emissive: '#0B3B37', emissiveIntensity: 0.6 }), cardMat = std('#24456E', 0.7);
  // generic stone samples (speckle textures drawn once at build time; no brand, no finish name)
  const speckle = (base, dots, seed) => { const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = base; x.fillRect(0, 0, 256, 256);
    const r = rng(seed); for (let i = 0; i < 1500; i++) { x.fillStyle = dots[Math.floor(r() * dots.length)]; const s = 0.8 + r() * 2.6; x.fillRect(r() * 256, r() * 256, s, s); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const graniteMat = std('#FFFFFF', 0.45, { map: speckle('#3D3B39', ['#1E1D1C', '#6E6A64', '#9C968C', '#2C2A28'], 11) });
  const quartzMat = std('#FFFFFF', 0.35, { map: speckle('#E3DFD7', ['#CFCAC0', '#F4F1EA', '#BDB7AC'], 23) });
  const counterMat = std('#FFFFFF', 0.45, { map: speckle('#8E8B86', ['#6C6964', '#B3AFA8', '#5A5753'], 37) });

  // ---------- the kitchen bay (cut-away): floor, back wall with a window opening ----------
  const WZ = -3.35, FY = 0.05;                                              // wall face, floor top
  const bay = new THREE.Group(); root.add(bay);
  bay.add(span(-9.2, -0.8, 0, FY, -3.52, -0.7, MAT.tile, 0.02));
  const WX0 = -3.0, WX1 = -1.9, WY0 = 1.55, WY1 = 2.3, WT = 2.6;            // window above the right end of the platform
  bay.add(span(-9.2, WX0, FY, WT, -3.52, WZ, MAT.mortar, 0.015), span(WX1, -0.8, FY, WT, -3.52, WZ, MAT.mortar, 0.015),
    span(WX0, WX1, FY, WY0, -3.52, WZ, MAT.mortar, 0.01), span(WX0, WX1, WY1, WT, -3.52, WZ, MAT.mortar, 0.01));
  bay.add(span(WX0 - 0.03, WX1 + 0.03, WY0 - 0.05, WY0, -3.56, WZ + 0.03, MAT.lintel, 0.008));   // sill

  // platform geometry (relative: no real dimensions are implied)
  const PX0 = -8.0, PX1 = -2.2, PZ0 = -3.33, PZ1 = -2.62, PT = 0.95, CT = 1.0;
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(PX1 - PX0, CT - FY, PZ1 - PZ0 + 0.04)), new THREE.LineBasicMaterial({ color: PP.label, transparent: true, opacity: 0 }));
  outline.position.set((PX0 + PX1) / 2, (CT + FY) / 2, (PZ0 + PZ1 + 0.04) / 2); root.add(outline);
  const outlineHot = new THREE.LineSegments(outline.geometry, new THREE.LineBasicMaterial({ color: PP.orange, transparent: true, opacity: 0 })); outlineHot.position.copy(outline.position); outlineHot.scale.setScalar(1.002); root.add(outlineHot);
  // the mistake: a finished platform, cast and covered, that has to be broken
  const castL = new THREE.Group(), castR = new THREE.Group(); root.add(castL, castR);
  castL.add(span(PX0, -5.1, FY, CT, PZ0, PZ1 + 0.04, MAT.concrete, 0.02)); castR.add(span(-5.1, PX1, FY, CT, PZ0, PZ1 + 0.04, MAT.concrete, 0.02));
  castL.add(span(PX0, -5.1, CT, CT + 0.03, PZ0, PZ1 + 0.06, counterMat, 0.01)); castR.add(span(-5.1, PX1, CT, CT + 0.03, PZ0, PZ1 + 0.06, counterMat, 0.01));
  const crackPts = [[-5.25, PZ1 + 0.02], [-5.05, -2.85], [-5.2, -3.05], [-4.98, -3.3]];
  for (let i = 0; i < crackPts.length - 1; i++) castL.add(printLine(crackPts[i][0], crackPts[i][1], crackPts[i + 1][0], crackPts[i + 1][1], 0.035, '#2A2622', 1, CT + 0.034));
  // the real platform: brick supports + a cast slab (snaps up after the three decisions), then the counter top (last)
  const sup = [PX0 + 0.06, -5.1, PX1 - 0.06].map((x) => { const b = span(x - 0.06, x + 0.06, FY, PT - 0.07, PZ0, PZ1 - 0.04, MAT.brick, 0.01); root.add(b); return b; });
  const pslab = span(PX0, PX1, PT - 0.07, PT, PZ0, PZ1, MAT.concrete, 0.015); root.add(pslab);
  const ctop = [span(PX0 - 0.03, -5.6 - 0.008, PT + 0.004, CT, PZ0, PZ1 + 0.05, counterMat, 0.01), span(-5.6 + 0.008, PX1 + 0.03, PT + 0.004, CT, PZ0, PZ1 + 0.05, counterMat, 0.01)];
  ctop.forEach((o) => root.add(o));
  const sink = new THREE.Group(); sink.add(span(-4.15, -3.35, CT + 0.004, CT + 0.016, -3.2, -2.75, steelMat, 0.008), span(-4.08, -3.42, CT + 0.017, CT + 0.019, -3.14, -2.81, std('#3F474C', 0.4, { metalness: 0.4 }), 0.002)); root.add(sink);

  // ---------- 1 · height: faceless figure + ghost platform top ----------
  const fig = new THREE.Group(); fig.position.set(-6.0, 0, -1.95); root.add(fig);
  fig.add(block(0.34, 0.72, 0.22, figMat, { r: 0.05, at: V(0, FY + 0.36, 0) }), block(0.46, 0.62, 0.27, figMat, { r: 0.07, at: V(0, FY + 1.03, 0) }),
    block(0.11, 0.5, 0.11, figMat, { r: 0.04, at: V(-0.3, FY + 1.0, 0.04) }), block(0.11, 0.5, 0.11, figMat, { r: 0.04, at: V(0.3, FY + 1.0, 0.04) }));
  { const h = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 14), figMat); h.position.set(0, FY + 1.52, 0); h.castShadow = true; fig.add(h); }
  const ghostMat = new THREE.MeshStandardMaterial({ color: PP.label, roughness: 0.6, transparent: true, opacity: 0, depthWrite: false });
  const ghost = span(PX0, PX1, -0.03, 0.03, PZ0, PZ1 + 0.03, ghostMat, 0.01); ghost.castShadow = false; root.add(ghost);
  const LOW = 0.62, HIGH = 1.34;

  // ---------- numbered cards (front row) ----------
  const CZ = -1.15, CXs = [-7.75, -4.95, -2.15];                             // flat cards on the front strip of the kitchen floor
  const cardTxt = ['1 · HEIGHT', '2 · WATER', '3 · GAS · POWER · AIR'];
  const cards = CXs.map((x, i) => { const g = new THREE.Group(); g.position.set(x, FY, CZ); root.add(g);
    g.add(block(2.75, 0.07, 0.8, cardMat, { r: 0.02, at: V(0, 0.035, 0) }));
    const hot = block(2.75, 0.03, 0.1, M.orange, { r: 0.01, at: V(0, 0.072, -0.33) }); g.add(hot);
    const tx = printText(cardTxt[i], { size: 0.34, weight: 600, spacing: 0.1, color: PAL.ink }); const s = Math.min(1, 2.45 / tx.userData.w); tx.scale.set(s, 1, s); tx.position.set(0, 0.076, 0.06); g.add(tx);
    return { g, hot }; });
  const tCard = [at('S37_5'), at('S37_12'), at('S37_18')];

  // ---------- 2 · water: teal pins on the wall + water lines ----------
  const pin = (x, y) => { const g = new THREE.Group(); g.position.set(x, y, WZ + 0.04); const d = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 24), tealMat); d.rotation.x = Math.PI / 2; g.add(d);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.08, 10), tealMat); s.rotation.x = Math.PI / 2; s.position.z = -0.04; g.add(s); root.add(g); return g; };
  const PIN = { sink: [-3.75, 1.32], puri: [-4.9, 1.72], waste: [-3.75, 0.42] };
  const pins = { sink: pin(...PIN.sink), puri: pin(...PIN.puri), waste: pin(...PIN.waste) };
  const zf = WZ + 0.012;
  const water = new THREE.Group(); root.add(water);
  water.add(flowLine(poly([V(-9.15, 2.42, zf), V(-4.9, 2.42, zf), V(-4.9, 1.84, zf)]), { color: PP.water, width: 0.05, dash: 0.5, gap: 0.001, opacity: 0.999 }));
  water.add(flowLine(poly([V(-4.9, 2.42, zf), V(-3.75, 2.42, zf), V(-3.75, 1.44, zf)]), { color: PP.water, width: 0.05, dash: 0.5, gap: 0.001, opacity: 0.999 }));
  const drain = flowLine(poly([V(-3.75, 0.3, zf), V(-3.75, 0.14, zf), V(-0.85, 0.14, zf)]), { color: '#7E8A93', width: 0.07, dash: 0.5, gap: 0.001, opacity: 0.999 }); root.add(drain);

  // ---------- 3 · gas, power, air ----------
  const gas = flowLine(poly([V(-9.15, 0.55, zf), V(-6.6, 0.55, zf), V(-6.6, 0.78, zf)]), { color: PAL.ink, width: 0.045, dash: 0.14, gap: 0.08, opacity: 0.999 }); root.add(gas);
  const valve = new THREE.Group(); valve.add(block(0.14, 0.12, 0.08, steelMat, { r: 0.02, at: V(0, 0, 0) }), block(0.18, 0.03, 0.05, std('#C8C2B6', 0.6), { r: 0.01, at: V(0, 0.08, 0.03) })); valve.position.set(-6.6, 0.82, WZ + 0.05); root.add(valve);
  const plug = (x, y, w = 0.26) => { const g = new THREE.Group(); g.add(block(w, 0.18, 0.05, whiteMat, { r: 0.015, at: V(0, 0, 0) }), block(0.05, 0.07, 0.01, std('#5A5F63', 0.6), { r: 0.004, at: V(-w * 0.18, 0, 0.03) }),
    block(0.05, 0.07, 0.01, std('#5A5F63', 0.6), { r: 0.004, at: V(w * 0.18, 0, 0.03) })); g.position.set(x, y, WZ + 0.03); root.add(g); return g; };
  const PLUG = { switches: [-4.35, 1.3], mixer: [-5.65, 1.3], fridge: [-1.45, 1.3], chimney: [-6.6, 2.32] };
  const plugs = { switches: plug(...PLUG.switches, 0.36), mixer: plug(...PLUG.mixer), fridge: plug(...PLUG.fridge), chimney: plug(...PLUG.chimney) };
  const airN = V(0, 0.6, 0.8).normalize();
  const air = flowLine(poly([V(-6.6, 1.15, -2.95), V(-6.6, 2.0, -3.02), V(-2.45, 2.0, -3.05), V(-2.45, 1.95, -3.95)]), { color: PP.label, width: 0.06, dash: 0.2, gap: 0.1, arrows: 4, normal: airN, opacity: 0.999 }); root.add(air);

  // ---------- counter top: two blank sample slabs on stands ----------
  const SZ = -2.3, SXs = [2.6, 5.8];
  const stands = SXs.map((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, SZ); root.add(g);
    g.add(span(-0.95, 0.95, 0, 0.16, -0.6, 0.6, MAT.concrete, 0.02)); g.add(span(-1.05, 1.05, 0.165, 0.27, -0.68, 0.68, i ? quartzMat : graniteMat, 0.015)); return g; });
  const sLab = ['GRANITE', 'QUARTZ'].map((s, i) => { const p = printText(s, { size: 0.34, weight: 600, spacing: 0.16, color: PAL.ink }); p.position.set(SXs[i], 0.005, -1.2); p.material.opacity = 0; root.add(p); return p; });
  const TOP = 0.27;
  const tests = SXs.map((x) => { const tu = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 28), std('#D4A01F', 0.7)); tu.position.set(x - 0.5, TOP + 0.007, SZ - 0.18); root.add(tu);
    const oil = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 12), new THREE.MeshStandardMaterial({ color: '#C8962E', roughness: 0.1, transparent: true, opacity: 0.8 })); oil.scale.set(1, 0.22, 1); oil.position.set(x - 0.1, TOP + 0.02, SZ + 0.28); root.add(oil);
    const pot = new THREE.Group(); { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.27, 0.3, 28), steelMat); b.position.y = 0.15; b.castShadow = true; pot.add(b);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.018, 8, 32), steelMat); rim.rotation.x = Math.PI / 2; rim.position.y = 0.3; pot.add(rim);
      pot.add(block(0.32, 0.035, 0.05, std('#2D2A27', 0.7), { r: 0.012, at: V(0.44, 0.24, 0) })); }
    pot.position.set(x + 0.5, TOP + 0.002, SZ - 0.12); root.add(pot); return { tu, oil, pot }; });
  const pieces = SXs.map((x, i) => { const p = span(-0.32, 0.32, 0, 0.05, -0.24, 0.24, i ? quartzMat : graniteMat, 0.01); p.position.set(x + 1.5, 0.004, -1.95); root.add(p); return p; });

  // ---------- counter plan (PRINT): joints, one beside the sink ----------
  const PLX = 5.0, PLZ = 2.4, PLW = 7.0, PLH = 1.9;
  const plan = printPlane(PLW, PLH, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.9)'; x.lineWidth = 5; x.strokeRect(w * 0.05, h * 0.36, w * 0.9, h * 0.4);
    x.lineWidth = 3; x.strokeStyle = 'rgba(143,179,218,0.9)'; x.beginPath(); x.roundRect(w * 0.58, h * 0.42, w * 0.16, h * 0.28, 10); x.stroke();
    [0.16, 0.26].forEach((u) => { x.beginPath(); x.arc(w * u, h * 0.56, h * 0.08, 0, 7); x.stroke(); });
    x.fillStyle = 'rgba(143,179,218,0.95)'; x.font = `500 ${Math.round(h * 0.085)}px Plex`; x.fillText('SINK', w * 0.62, h * 0.88); x.fillText('HOB', w * 0.17, h * 0.88);
    x.fillStyle = 'rgba(238,243,250,0.85)'; x.font = `600 ${Math.round(h * 0.09)}px Plex`; x.fillText('COUNTER PLAN · SAMPLE', w * 0.05, h * 0.2); }, { px: 150, y: 0.004 });
  plan.position.set(PLX, 0.004, PLZ); plan.material.opacity = 0; root.add(plan);
  const pu = (u) => PLX - PLW / 2 + u * PLW, pv = (v) => PLZ - PLH / 2 + v * PLH;
  const jointA = printLine(pu(0.42), pv(0.36), pu(0.42), pv(0.76), 0.05, PP.label, 0.999, 0.007); root.add(jointA);
  const jointB = printLine(pu(0.555), pv(0.36), pu(0.555), pv(0.76), 0.06, PAL.red, 0.999, 0.008); root.add(jointB);

  // ---------- sample quote (PRINT) ----------
  const QX = 9.45, QZ = -2.05, QW = 1.8, QH = 2.3;
  const quote = printPlane(QW, QH, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.85); x.font = `600 ${Math.round(h * 0.06)}px Plex`; x.fillText('QUOTE · SAMPLE', w * 0.1, h * 0.14);
    x.fillStyle = ink(0.18); x.fillRect(w * 0.1, h * 0.19, w * 0.8, h * 0.008);
    ['MATERIAL', 'EDGES', 'JOINTS'].forEach((s, i) => { const y = h * (0.36 + i * 0.16); x.fillStyle = ink(0.75); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText(s, w * 0.1, y); x.fillStyle = ink(0.16); x.fillRect(w * 0.1, y + h * 0.03, w * 0.62, h * 0.014); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.032)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.1, h * 0.93); }, { px: 220, y: 0.004 });
  quote.position.set(QX, 0.004, QZ); quote.material.opacity = 0; root.add(quote);
  const qRow = (i) => W3(QX - QW / 2 + 0.85 * QW, 0.01, QZ - QH / 2 + (0.35 + i * 0.16) * QH);

  // ---------- the last check: a spirit level on the bare platform ----------
  const level = new THREE.Group(); level.add(block(1.5, 0.08, 0.12, std('#B9BEC2', 0.4, { metalness: 0.5 }), { r: 0.02, at: V(0, 0.04, 0) }));
  level.add(block(0.26, 0.05, 0.08, new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.15, transparent: true, opacity: 0.75 }), { r: 0.015, at: V(0, 0.07, 0.03) }));
  level.position.set(-5.1, PT + 0.002, -2.98); root.add(level);

  // ---------- timing ----------
  const tCast = at('S37_2', 'cast'), tBreak = at('S37_2', 'breaking'), tThink = at('S37_3', 'thinking');
  const tLow = at('S37_8', 'low'), tHigh = at('S37_9', 'high'), tComf = at('S37_10', 'comfortable');
  const tPlat = at('S37_24') - 0.9, tSlab = tPlat + 0.55;
  const tLevel = at('S37_38', 'level'), tTop = tl.end('S37_39') + 0.05;
  const tMark = at('S37_17', 'mark');

  function update(t) {
    const on = t >= from, live = on && t < to, tt = on ? t : -1e9;
    // outline: floats from the first line until the platform is built
    { const a = live ? vis(t, at('S37_1', 'platform') - 0.2, tSlab + 0.4, 0.5, 0.5) : 0; outline.visible = a > 0.003; outline.material.opacity = 0.9 * a;
      const ho = live ? vis(t, tThink, at('S37_5'), 0.3, 0.4) : 0; outlineHot.visible = ho > 0.003; outlineHot.material.opacity = ho; }
    // the cast mistake: snaps in on "cast", cracks on "breaking", sinks on S37_3
    { const gone = ease(prog(t, at('S37_3') - 0.1, 0.8)); const show = on && t >= tCast && gone < 0.999;
      [castL, castR].forEach((g) => { g.visible = show; if (!show) return; pop(g, t, tCast, 0.5, 0.8); g.scale.set(1, Math.max(0.001, 1 - gone), 1); });
      if (show) { const br = ease(prog(t, tBreak, 0.35)); castR.rotation.z = -0.05 * br; castR.position.x += 0.12 * br; castL.rotation.z = 0.025 * br; castL.position.x -= 0.05 * br; } }
    // numbered cards: snap on "One / Two / Three"; the active one carries the orange strip
    { const gone = ease(prog(t, at('S37_24'), 0.6)); cards.forEach((c, i) => { pop(c.g, live && gone < 0.999 ? t : -1e9, tCard[i], 0.5, 0.7); c.g.scale.set(1, Math.max(0.001, 1 - gone), 1); const t1 = i < 2 ? tCard[i + 1] : at('S37_24'); c.hot.visible = t >= tCard[i] && t < t1; }); }
    // height: figure + ghost platform top (low → high → comfortable)
    { const a = live ? vis(t, at('S37_7', 'person'), at('S37_12'), 0.3, 0.5) : 0; fig.visible = a > 0.01; if (fig.visible) { pop(fig, t, at('S37_7', 'person'), 0.5, 0.8); fig.scale.set(1, Math.max(0.001, a), 1); } }
    { const a = live ? vis(t, at('S37_6', 'height'), at('S37_12') + 0.2, 0.4, 0.5) : 0; ghost.visible = a > 0.003; ghostMat.opacity = 0.55 * a;
      let y = PT; y = lerp(y, LOW, ease(prog(t, tLow - 0.15, 0.6))); y = lerp(y, HIGH, ease(prog(t, tHigh - 0.15, 0.7))); y = lerp(y, PT, ease(prog(t, tComf - 0.1, 0.7))); ghost.position.y = y;
      ghostMat.color.set(t >= tComf ? COL.teal : t >= tLow ? PAL.red : PP.label); }
    // water: pins snap on their questions, lines trace on "mark"
    pop(pins.sink, live ? t : -1e9, at('S37_14', 'sink'), 0.45, 0.5); pop(pins.puri, live ? t : -1e9, at('S37_15', 'purifier'), 0.45, 0.5); pop(pins.waste, live ? t : -1e9, at('S37_16', 'waste'), 0.45, 0.5);
    flowOp(water, live ? ease(prog(t, tMark, 0.6)) : 0); flowOp(drain, live ? ease(prog(t, at('S37_17', 'drain'), 0.5)) : 0);
    // gas, power, air (the gas line, valve and plug points stay: they are part of the kitchen)
    flowOp(gas, on ? ease(prog(t, at('S37_20', 'gas'), 0.6)) : 0); pop(valve, tt, at('S37_20', 'line'), 0.45, 0.5);
    pop(plugs.switches, tt, at('S37_21', 'switches'), 0.4, 0.5); pop(plugs.mixer, tt, at('S37_21', 'mixer'), 0.4, 0.5); pop(plugs.fridge, tt, at('S37_21', 'fridge'), 0.4, 0.5); pop(plugs.chimney, tt, at('S37_21', 'chimney'), 0.4, 0.5);
    flowOp(air, live ? vis(t, at('S37_22', 'leave'), at('S37_24') + 0.3, 0.6, 0.5) : 0);
    // the real platform snaps up after the three decisions; the counter top goes on last
    sup.forEach((o, i) => pop(o, tt, tPlat + i * 0.1, 0.45, 0.6)); pop(pslab, tt, tSlab, 0.5, 0.7);
    ctop.forEach((o, i) => pop(o, tt, tTop + i * 0.15, 0.5, 0.6)); pop(sink, tt, tTop + 0.4, 0.4, 0.5);
    { const u = (tt - tLevel) / 0.45, out = ease(prog(t, tTop - 0.45, 0.4)); level.visible = u > 0 && out < 0.999 && live; if (level.visible) { snap(level, Math.min(1, u), { drop: 0.6, settle: 0.015 }); level.position.y += 0.8 * out; } }
    // counter samples (stay after the window), test items (gone at the window end)
    stands.forEach((g, i) => pop(g, tt, at('S37_25', i ? 'quartz' : 'granite'), 0.5, 0.8));
    sLab.forEach((p, i) => { const a = on ? ease(prog(t, at('S37_25', i ? 'quartz' : 'granite') + 0.2, 0.4)) : 0; p.visible = a > 0.003; p.material.opacity = a; });
    tests.forEach(({ tu, oil, pot }, i) => { pop(tu, live ? t : -1e9, at('S37_28', 'turmeric') + i * 0.12, 0.4, 0.5); pop(oil, live ? t : -1e9, at('S37_28', 'oil') + i * 0.12, 0.4, 0.5);
      pop(pot, live ? t : -1e9, at('S37_30', 'vessel') + i * 0.15, 0.5, 0.7); });
    pieces.forEach((p, i) => pop(p, tt, at('S37_34', 'sample') + i * 0.15, 0.45, 0.6));
    { const a = on ? ease(prog(t, at('S37_31') - 0.1, 0.6)) : 0; plan.visible = a > 0.003; plan.material.opacity = a; plan.scale.set(Math.max(0.001, a), 1, 1); }
    { const a = on ? ease(prog(t, at('S37_32', 'joints'), 0.4)) : 0; jointA.visible = a > 0.003; jointA.material.opacity = a; }
    { const a = live ? vis(t, at('S37_33', 'joint'), at('S37_34') + 0.2, 0.3, 0.4) : 0; jointB.visible = a > 0.003; jointB.material.opacity = a; }
    { const a = on ? ease(prog(t, at('S37_36') - 0.2, 0.6)) : 0; quote.visible = a > 0.003; quote.material.opacity = a; quote.scale.set(1, 1, Math.max(0.001, a)); }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    const pinP = (k) => W3(PIN[k][0], PIN[k][1], WZ + 0.08), plugP = (k) => W3(PLUG[k][0], PLUG[k][1] + 0.1, WZ + 0.06);
    // S37_1–3
    L(W3(-6.8, CT, PZ1), { dx: 60, dy: -150 }, 'KITCHEN PLATFORM', { side: 1, sub: 'HARD TO CHANGE LATER' }, vis(t, at('S37_1', 'platform') + 0.3, tCast, 0.35, 0.3));
    L(W3(-6.8, CT + 0.03, PZ1), { dx: 60, dy: -150 }, 'CAST AND COVERED', { side: 1 }, vis(t, tCast + 0.35, tBreak + 0.1, 0.3, 0.3));
    { const a = vis(t, tBreak + 0.2, at('S37_3') + 0.3, 0.25, 0.35); if (a > 0) { const q = env.proj(W3(-5.1, CT + 0.05, -2.95)); env.cross(q[0], q[1], 18, a); L(q, { dx: 90, dy: -150 }, 'BREAKING A FINISHED PLATFORM', { side: 1, color: COL.red }, a); } }
    { const a = vis(t, tThink, at('S37_5'), 0.35, 0.4); const q = env.proj(W3(-4.0, CT + 0.6, PZ1)); env.chip("DECIDE BEFORE IT'S CAST", q[0], q[1] - 130, { kind: 'orange', fill: true, a, size: 22, align: 'center' }); }
    // 1 · height
    L(W3(-6.0, FY + 1.6, -1.95), { dx: 150, dy: -70 }, 'WHO COOKS MOST', { side: 1 }, vis(t, at('S37_7', 'person') + 0.4, tLow - 0.1, 0.3, 0.3));
    { const a = vis(t, at('S37_6', 'height') + 0.3, at('S37_12'), 0.35, 0.4); if (a > 0) { const gy = ghost.position.y; const p0 = env.proj(W3(-8.45, FY, -2.62)), p1 = env.proj(W3(-8.45, gy, -2.62));
        const c = t >= tComf ? COL.teal : t >= tLow ? COL.red : COL.label; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]);
        ctx.moveTo(p0[0] - 14, p0[1]); ctx.lineTo(p0[0] + 14, p0[1]); ctx.moveTo(p1[0] - 14, p1[1]); ctx.lineTo(p1[0] + 14, p1[1]); ctx.stroke(); ctx.restore();
        L(W3(PX1 - 0.3, gy, -2.62), { dx: 120, dy: -90 }, 'TOO LOW', { side: 1, color: COL.red, sub: 'BACKS ACHE' }, a * vis(t, tLow + 0.35, tHigh, 0.25, 0.25));
        L(W3(PX1 - 0.3, gy, -2.62), { dx: 120, dy: -90 }, 'TOO HIGH', { side: 1, color: COL.red, sub: 'SHOULDERS TIRE' }, a * vis(t, tHigh + 0.45, tComf, 0.25, 0.25));
        { const b = a * ease(prog(t, tComf + 0.5, 0.3)); L(W3(PX1 - 0.3, gy, -2.62), { dx: 120, dy: -90 }, 'COMFORTABLE WORKING HEIGHT', { side: 1, color: COL.teal, sub: 'SHOWN BY THE COOK · NO STANDARD GUESS' }, b);
          if (b > 0) { const q = env.proj(W3(-8.45, gy, -2.62)); env.tick(q[0] - 34, q[1], 16, ease(prog(t, tComf + 0.5, 0.45)) * a); } }
        L(p1, { dx: -10, dy: -60 }, 'WORKING HEIGHT', { side: -1 }, a * (1 - ease(prog(t, tLow, 0.3)))); } }
    { const a = vis(t, at('S37_11', 'engineer') - 0.1, at('S37_12') + 0.2, 0.3, 0.35); const q = env.proj(W3(-2.6, 2.6, WZ));
      env.chip('TELL YOUR ENGINEER', q[0] + 30, q[1] - 40, { kind: 'teal', a, size: 22 }); env.chip('TELL YOUR MASON', q[0] + 30, q[1] + 14, { kind: 'teal', a: vis(t, at('S37_11', 'mason') - 0.1, at('S37_12') + 0.2, 0.3, 0.35), size: 22 }); }
    // 2 · water (teal pins = marked first)
    const wOut = at('S37_18');
    L(pinP('sink'), { dx: 110, dy: -110 }, 'SINK', { side: 1, color: COL.teal }, vis(t, at('S37_14', 'sink') + 0.3, wOut, 0.3, 0.35));
    L(pinP('puri'), { dx: -70, dy: -60 }, 'WATER PURIFIER', { side: -1, color: COL.teal }, vis(t, at('S37_15', 'purifier') + 0.3, wOut, 0.3, 0.35));
    L(pinP('waste'), { dx: 140, dy: 30 }, 'WASTE PIPE OUT', { side: 1, color: COL.teal }, vis(t, at('S37_16', 'waste') + 0.3, wOut, 0.3, 0.35));
    { const a = vis(t, tMark + 0.3, wOut + 0.2, 0.35, 0.4); const q = [1180, 856]; const cw = env.chip('MARK IT ON THE WALL FIRST', q[0], q[1], { kind: 'teal', a, size: 22 }); env.tick(q[0] + cw + 26, q[1], 14, ease(prog(t, tMark + 0.5, 0.45)) * a); }
    // 3 · gas, power, air
    const gOut = at('S37_24');
    L(W3(-6.6, 0.85, WZ + 0.08), { dx: -60, dy: -170 }, 'GAS LINE IN', { side: -1 }, vis(t, at('S37_20', 'gas') + 0.4, at('S37_21') + 0.4, 0.3, 0.35));
    [['switches', 'SWITCHES', { dx: 120, dy: -150 }, 1], ['mixer', 'MIXER', { dx: -50, dy: -130 }, -1], ['fridge', 'FRIDGE', { dx: 70, dy: -170 }, 1], ['chimney', 'CHIMNEY', { dx: 70, dy: -70 }, 1]]
      .forEach(([k, s, d, side]) => L(plugP(k), d, s, { side }, vis(t, at('S37_21', k) + 0.3, at('S37_22') + 0.3, 0.3, 0.35)));
    L(W3(-4.5, 2.0, -3.04), { dx: 40, dy: -150 }, 'SMOKE + HEAT OUT', { side: 1 }, vis(t, at('S37_22', 'leave') + 0.5, at('S37_23', 'window'), 0.3, 0.3));
    L(W3((WX0 + WX1) / 2, (WY0 + WY1) / 2, WZ), { dx: 90, dy: -150 }, 'WINDOW OR EXHAUST POINT', { side: 1, color: COL.teal, sub: 'PLANNED, NOT ADDED LATER' }, vis(t, at('S37_23', 'window') + 0.2, gOut + 0.2, 0.3, 0.35));
    // counter top
    L(W3(SXs[0] - 0.5, TOP + 0.02, SZ - 0.18), { dx: -30, dy: -160 }, 'STAINS?', { side: -1, sub: 'TURMERIC · OIL · OVERNIGHT' }, vis(t, at('S37_28', 'turmeric') + 0.4, at('S37_29'), 0.3, 0.35));
    L(W3(SXs[1] + 0.5, TOP + 0.32, SZ - 0.12), { dx: 70, dy: -150 }, 'HEAT?', { side: 1, sub: 'HOT VESSEL STRAIGHT ON, OR NOT?' }, vis(t, at('S37_30', 'vessel') + 0.5, at('S37_31'), 0.3, 0.35));
    L(W3(pu(0.42), 0.01, pv(0.36)), { dx: -40, dy: -110 }, 'HOW MANY JOINTS? WHERE?', { side: -1 }, vis(t, at('S37_32', 'joints') + 0.3, at('S37_33', 'joint'), 0.3, 0.3));
    { const a = vis(t, at('S37_33', 'joint') + 0.25, at('S37_34'), 0.3, 0.35); if (a > 0) { const q = env.proj(W3(pu(0.555), 0.01, pv(0.56))); env.cross(q[0], q[1], 14, a); L(q, { dx: 90, dy: -130 }, 'JOINT BESIDE THE SINK', { side: 1, color: COL.red, sub: 'WATER EVERY DAY' }, a); } }
    { const a = vis(t, at('S37_34', 'sample') + 0.2, at('S37_36'), 0.35, 0.4); pieces.forEach((p, i) => env.ring(p.getWorldPosition(V(0, 0, 0)), t, at('S37_34', 'sample') + 0.3 + i * 0.15, COL.orange, 10, 70));
      env.chip('TEST A SAMPLE THE WAY YOU COOK', 1270, 270, { kind: 'orange', fill: true, a, size: 22, align: 'center' }); }
    L(W3(SXs[0] + 1.5, 0.06, -1.95), { dx: -20, dy: -170 }, 'SAMPLE PIECE', { side: -1 }, vis(t, at('S37_34', 'sample') + 0.5, at('S37_35') + 0.4, 0.3, 0.3));
    { const t1 = at('S37_37'); ['material', 'edges', 'joints'].forEach((w, i) => { const a = vis(t, at('S37_36', w), t1, 0.3, 0.4); if (a <= 0) return; const q = env.proj(qRow(i)); env.tick(q[0], q[1], 13, ease(prog(t, at('S37_36', w), 0.45)) * a); });
      L(W3(QX + QW / 2 - 0.1, 0.01, QZ - QH / 2 + 0.2), { dx: 60, dy: -110 }, 'COMPARE QUOTES', { side: 1, sub: 'WRITTEN DOWN' }, vis(t, at('S37_36', 'compare') + 0.3, t1, 0.3, 0.35)); }
    // last check
    { const a = vis(t, tLevel + 0.45, tTop, 0.3, 0.35); if (a > 0) { const q = env.proj(W3(-5.1, PT + 0.1, -2.95)); env.tick(q[0], q[1] - 30, 14, ease(prog(t, tLevel + 0.5, 0.45)) * a); L(q, { dx: 120, dy: -140 }, 'LEVEL', { side: 1, color: COL.teal }, a); } }
    L(W3(PX1 - 0.06, 0.5, PZ1 - 0.04), { dx: 130, dy: -40 }, 'STRONG ENOUGH FOR THE COUNTER', { side: 1, color: COL.teal }, vis(t, at('S37_38', 'strong') + 0.3, tTop, 0.3, 0.35));
    { const a = vis(t, at('S37_39', 'engineer') - 0.1, at('S37_40') + 0.3, 0.3, 0.35); const q = env.proj(W3(-2.6, 2.6, WZ)); env.chip('YOUR ENGINEER CAN CONFIRM', q[0] + 30, q[1] - 40, { kind: 'teal', a, size: 22 }); }
  }

  const KX = -5.0;
  return {
    from, to, update, draw,
    verbs: ['SNAP', 'TURN', 'PRINT'],
    keys: [
      K(from, n, { dx: KX, fy: 0.9, fz: -1.6, yaw: -24, pitch: 27, dist: 24, tx: 1180, ty: 600 }),
      K(at('S37_2'), n, { dx: KX, fy: 0.9, fz: -1.9, yaw: -24, pitch: 26, dist: 20.5, tx: 1180, ty: 600 }),
      K(at('S37_3') + 1.2, n, { dx: KX, fy: 0.9, fz: -1.9, yaw: -24, pitch: 26.5, dist: 20, tx: 1180, ty: 600 }),
      K(at('S37_4'), n, { dx: KX, fy: 0.6, fz: -0.4, yaw: -20, pitch: 33, dist: 24, tx: 1190, ty: 560 }),
      K(at('S37_6'), n, { dx: -5.6, fy: 0.9, fz: -2.2, yaw: -24, pitch: 20, dist: 16.5, tx: 1170, ty: 600 }),
      K(at('S37_10'), n, { dx: -5.6, fy: 0.9, fz: -2.2, yaw: -24, pitch: 20, dist: 15.5, tx: 1170, ty: 600 }),
      K(at('S37_12'), n, { dx: -4.6, fy: 1.2, fz: -2.9, yaw: -16, pitch: 17, dist: 15, tx: 1170, ty: 610 }),
      K(at('S37_17'), n, { dx: -4.8, fy: 1.2, fz: -2.9, yaw: -16, pitch: 17, dist: 14.5, tx: 1170, ty: 620 }),
      K(at('S37_18'), n, { dx: -5.0, fy: 1.3, fz: -2.9, yaw: -20, pitch: 19, dist: 16.5, tx: 1170, ty: 640 }),
      K(at('S37_22'), n, { dx: -4.3, fy: 1.5, fz: -2.9, yaw: -22, pitch: 20, dist: 16.5, tx: 1170, ty: 640 }),
      K(at('S37_24') - 0.9, n, { dx: -1.0, fy: 0.6, fz: -1.4, yaw: -22, pitch: 30, dist: 28, tx: 1190, ty: 580 }),
      K(at('S37_25', 'granite'), n, { dx: 4.2, fy: 0.4, fz: -1.8, yaw: -22, pitch: 31, dist: 16.5, tx: 1170, ty: 600 }),
      K(at('S37_30'), n, { dx: 4.4, fy: 0.4, fz: -1.8, yaw: -22, pitch: 30, dist: 15.5, tx: 1170, ty: 600 }),
      K(at('S37_31'), n, { dx: 5.0, fy: 0.0, fz: 2.0, yaw: -14, pitch: 48, dist: 16.5, tx: 1170, ty: 560 }),
      K(at('S37_34'), n, { dx: 4.6, fy: 0.3, fz: -1.7, yaw: -22, pitch: 32, dist: 17, tx: 1170, ty: 600 }),
      K(at('S37_36') - 1.3, n, { dx: 4.6, fy: 0.3, fz: -1.7, yaw: -22, pitch: 32, dist: 16.6, tx: 1170, ty: 600 }),
      K(at('S37_36'), n, { dx: QX - 0.3, fy: 0.0, fz: QZ, yaw: -14, pitch: 50, dist: 12.5, tx: 1170, ty: 560 }),
      K(at('S37_37'), n, { dx: -5.0, fy: 0.9, fz: -2.4, yaw: -24, pitch: 26, dist: 17, tx: 1170, ty: 600 }),
      K(at('S37_39'), n, { dx: -4.8, fy: 0.9, fz: -2.4, yaw: -24, pitch: 26, dist: 16, tx: 1170, ty: 600 }),
      K(at('S37_40'), n, { dx: 1.5, fy: 0.8, fz: -1.4, yaw: -24, pitch: 29, dist: 30, tx: 1190, ty: 580 }),
      K(Math.max(at('S37_40') + 1.3, tl.end('S37_40') + 0.05), n, { dx: 1.9, fy: 0.8, fz: -1.4, yaw: -24, pitch: 29, dist: 29.5, tx: 1190, ty: 580 }),
    ],
    heads: [
      [from, 'Hard to *change* later.', 'Once it is cast and covered, moving it usually means breaking it.'],
      [at('S37_3'), "Decide before it's *cast*.", 'The thinking happens before the work starts.'],
      [at('S37_4'), 'Decide *three* things first.'],
      [at('S37_6'), 'One: the *height*.', 'Suit the person who cooks the most.'],
      [at('S37_10'), 'Let the cook *show* you.', 'Then tell your engineer and your mason.'],
      [at('S37_13'), 'Two: *water*.', 'Sink, water purifier, waste pipe.'],
      [at('S37_17'), 'Mark it on the *wall*.', 'Every water point and drain, before the platform is built.'],
      [at('S37_19'), 'Three: gas, power, *air*.', 'Gas line, plug points, and where smoke and heat leave.'],
      [at('S37_23'), 'Plan the *exhaust* early.', 'A window or an exhaust point, not added later.'],
      [at('S37_24'), 'Now the counter *top*.', 'Two common choices: granite and quartz.'],
      [at('S37_26'), 'Ask three *questions*.', 'Instead of asking which is best.'],
      [at('S37_27'), '*Stains*: turmeric, oil, overnight.'],
      [at('S37_29'), '*Heat*: a hot vessel?'],
      [at('S37_31'), '*Joints*: how many, where?', 'A joint right next to the sink sees water every day.'],
      [at('S37_34'), 'Test a *sample* first.', 'The way your family actually cooks.'],
      [at('S37_36'), 'Get it in *writing*.', 'Compare quotes: material, edges and joints written down.'],
      [at('S37_37'), 'One last *check*.', 'Level and strong enough, before the counter goes on.'],
      [at('S37_40'), 'Next, the *bathroom*.'],
    ],
    figs: [
      [from, 'Cut-away kitchen bay · platform outline · not to scale'],
      [at('S37_4'), 'Three decisions before the platform is cast · no standard heights shown'],
      [at('S37_24'), 'Blank sample slabs · no claim made for either stone · not to scale'],
      [at('S37_31'), 'Counter plan · sample · joints'],
      [at('S37_36'), 'Sample quote · not a real document'],
      [at('S37_37'), 'The last check before the counter goes on · not to scale'],
    ],
    notes: [
      [at('S37_7'), at('S37_12'), '[CONFIRM PLATFORM HEIGHT WITH YOUR ENGINEER]'],
      [at('S37_20'), at('S37_24'), '[GAS ROUTING + VENTILATION: ASK YOUR ENGINEER / GAS SUPPLIER]'],
      [at('S37_27'), at('S37_34'), '[STAIN + HEAT BEHAVIOUR: ASK YOUR SUPPLIER / ENGINEER]'],
      [at('S37_38'), at('S37_40') + 0.5, '[LEVEL + LOAD: CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['platform', 'height', 'water', 'gas', 'granite', 'quartz', 'sample', 'engineer', 'bathroom'],
  };
}
