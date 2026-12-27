// S27 · Curing — lead verb TURN (small gears turn inside a magnified, cut-open piece of concrete while thin flow lines of water feed them:
// the reaction runs while the concrete stays wet), support CUT (the magnified concrete block, hatched section face) and PRINT (the blank
// "curing period" sample card and the curing log strip printed flat on the table).
// Script: scripts/M01/part_6.md § S27. Station 27 sits at env.X; everything is built in station-local coordinates on `root`.
// Beats (on the narrator's word via env.tl):
//   S27_1      the finished slab stands on its props (left) · a magnified block of concrete, cut open (CUT), sits beside it
//   S27_2–4    "not by drying" · "reaction": orange gears turn on the cut face, orange water lines run down into them (TURN) · "keep going"
//   S27_5      the surface dries: sun + wind, blue water lines leave upward, the gears slow to a stop and go calm, red hairline cracks
//   S27_6–7    "curing": water returns, the gears turn again (orange) · moist, protected from sun and wind, period from your engineer
//   S27_8–13   by part: ponding on the slab (mortar bunds snap into squares, water stands in them) · wet sacks wrap the columns and the
//              front beam · a spray arc wets a plastered wall stub · sheets / curing compound chips (label blue)
//   S27_14–20  "how long?": a blank SAMPLE card prints in, the blanks are the one orange idea — no number anywhere · cement / part /
//              weather chips · hot dry windy day: fast blue water lines off the slab under a sun, a cool monsoon week: slow · ask your
//              engineer, write it down (teal tick) · a number from a neighbour / a video (red crosses)
//   S27_21–27  the curing log strip (demo boxes, not days): the first two fill, the rest stay grey with red edges ("stopped early") ·
//              who is responsible, how you'll check (teal) · every box fills teal with a photo icon · the water tank fills ("enough water")
//   S27_28–29  under the slab: the props light orange · "your engineer's call, not the contractor's" (teal)
//   S27_30     bridge: the camera pulls back along the line toward the walls
// After its window the station keeps the slab with ponding water, the sacks, the wall stub, the tank and the calm block; flow lines,
// card, log strip and callouts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, secBox, cut, gear, printPlane, printText, printLine, flowLine, snap, ease, easeOut, clamp01, lerp, rng } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const W3 = (x, y, z) => V(X + x, y, z);
  const std = (c, r = 0.85, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const timberMat = std(PP.timber, 0.8), calmGear = std('#CDBF9C', 0.5, { metalness: 0.3 });
  const sackMat = std('#7E6A4E', 0.95);                       // wet hessian (darker than dry jute)
  const waterMat = new THREE.MeshStandardMaterial({ color: PP.water, roughness: 0.12, transparent: true, opacity: 0.82 });
  const dropMat = new THREE.MeshBasicMaterial({ color: PP.water, transparent: true, opacity: 0 });
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material && !Array.isArray(o.material)) o.material.opacity = a; }); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };

  // ---------- timing ----------
  const T = {
    react: at('S27_3', 'reaction'), going: at('S27_4', 'going'), dries: at('S27_5', 'dries'), weaker: at('S27_5', 'weaker'), crack: at('S27_5', 'crack'),
    curing: at('S27_6', 'curing'), moist: at('S27_7', 'moist'), sun: at('S27_7', 'sun'), wind: at('S27_7', 'wind'), period: at('S27_7', 'engineer'),
    part: at('S27_8'), ponding: at('S27_9', 'ponding'), bunds: at('S27_10', 'bunds'), standing: at('S27_10', 'water'),
    cols: at('S27_11', 'columns'), sacks: at('S27_11', 'sacks'), spray: at('S27_12', 'sprayed'), sheets: at('S27_13', 'sheets'), compound: at('S27_13', 'compound'),
    long: at('S27_14'), depends: at('S27_16', 'depends'), cement: at('S27_17', 'cement'), partW: at('S27_17', 'part'), weather: at('S27_17', 'weather'),
    hot: at('S27_18', 'hot'), monsoon: at('S27_18', 'monsoon'), ask: at('S27_19', 'ask'), write: at('S27_19', 'write'), neigh: at('S27_20', 'neighbour'), video: at('S27_20', 'video'),
    mistake: at('S27_21'), stop: at('S27_22', 'stopping'), first: at('S27_24', 'first'), moves: at('S27_24', 'moves'),
    resp: at('S27_25', 'responsible'), check: at('S27_25', 'check'), log: at('S27_26', 'log'), photo: at('S27_26', 'photo'), water: at('S27_27', 'water'),
    props: at('S27_28', 'props'), eng: at('S27_29'), walls: at('S27_30', 'walls'),
  };

  // ---------- the slab on its props (left) ----------
  const SXc = -6.0, SZc = -2.4, SY0 = 1.9, SY1 = 2.1;
  const slabG = new THREE.Group(); root.add(slabG);
  slabG.add(span(SXc - 2.5, SXc + 2.5, 0, 0.12, SZc - 1.6, SZc + 1.6, MAT.plinthBase, 0.02));
  const CXs = [SXc - 2.0, SXc + 2.0], CZs = [SZc - 1.1, SZc + 1.1];
  CXs.forEach((x) => CZs.forEach((z) => slabG.add(span(x - 0.12, x + 0.12, 0.12, SY0, z - 0.12, z + 0.12, MAT.concrete, 0.015))));
  CZs.forEach((z) => slabG.add(span(SXc - 2.12, SXc + 2.12, 1.64, SY0 - 0.002, z - 0.12, z + 0.12, MAT.concrete, 0.012)));
  slabG.add(span(SXc - 2.3, SXc + 2.3, SY0, SY1, SZc - 1.4, SZc + 1.4, MAT.slab, 0.02));
  // timber props under the slab (3 × 2) with head planks
  const props = [];
  [-1.2, 0, 1.2].forEach((dx) => [-0.6, 0.6].forEach((dz) => { const g = new THREE.Group(); const x = SXc + dx, z = SZc + dz;
    g.add(span(x - 0.035, x + 0.035, 0.12, SY0 - 0.045, z - 0.035, z + 0.035, timberMat, 0.008), span(x - 0.22, x + 0.22, SY0 - 0.045, SY0 - 0.006, z - 0.06, z + 0.06, timberMat, 0.006));
    slabG.add(g); props.push(g); }));
  const propMeshes = []; props.forEach((g) => g.traverse((o) => { if (o.isMesh) propMeshes.push(o); }));
  // ponding: mortar bunds in squares on the slab top + standing water
  const BX = [-2.2, -1.1, 0, 1.1, 2.2].map((d) => SXc + d), BZ = [-1.3, 0, 1.3].map((d) => SZc + d);
  const bunds = [];
  BX.forEach((x) => { const b = span(x - 0.03, x + 0.03, SY1, SY1 + 0.06, BZ[0] - 0.03, BZ[2] + 0.03, MAT.mortar, 0.01); slabG.add(b); bunds.push(b); });
  BZ.forEach((z) => { const b = span(BX[0] + 0.03, BX[4] - 0.03, SY1 + 0.001, SY1 + 0.058, z - 0.03, z + 0.03, MAT.mortar, 0.01); slabG.add(b); bunds.push(b); });
  const ponds = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const p = span(BX[i] + 0.04, BX[i + 1] - 0.04, SY1 + 0.008, SY1 + 0.045, BZ[j] + 0.04, BZ[j + 1] - 0.04, waterMat, 0.004); slabG.add(p); ponds.push(p); }
  // wet sacks: four columns + the front beam
  const sacks = [];
  CXs.forEach((x) => CZs.forEach((z) => { const s = span(x - 0.16, x + 0.16, 0.32, 1.56, z - 0.16, z + 0.16, sackMat, 0.03); slabG.add(s); sacks.push(s); }));
  { const z = CZs[1]; const s = span(SXc - 1.85, SXc + 1.85, 1.6, SY0 - 0.02, z - 0.15, z + 0.15, sackMat, 0.03); slabG.add(s); sacks.push(s); }
  // hot-day evaporation off the slab (S27_18): blue lines rising from the pond squares
  const evapSlab = new THREE.Group(); root.add(evapSlab);
  [-1.65, -0.55, 0.55, 1.65].forEach((dx, i) => evapSlab.add(flowLine([V(SXc + dx, SY1 + 0.1, SZc + 0.3 * (i % 2)), V(SXc + dx + 0.12, SY1 + 0.7, SZc + 0.3 * (i % 2)), V(SXc + dx - 0.05, SY1 + 1.3, SZc + 0.3 * (i % 2))],
    { color: PP.water, width: 0.045, dash: 0.13, gap: 0.09, arrows: 1, opacity: 0.999 })));

  // ---------- CUT: magnified block of fresh concrete, section face toward the camera (z = ZC) ----------
  const BX0 = -1.6, BX1 = 3.4, BY1 = 2.0, BZ0 = -3.4, BZF = -0.8, ZC = -1.1, BCx = (BX0 + BX1) / 2;
  const sec = new THREE.Group(); root.add(sec);
  sec.add(secBox([BX0, 0, BZ0], [BX1, BY1, BZF], MAT.concrete, MAT.concreteCut || M.section));
  cut(sec, { axis: 'z', at: ZC, keep: -1 });
  // gears on the cut face (meshing row, alternate direction)
  const GR = 0.3, GN = 5, GS = 0.54, GY = 0.92;
  const gears = []; for (let i = 0; i < GN; i++) { const g = gear({ r: GR, teeth: 10, thick: 0.06, hole: 0.08, mat: M.orange }); g.position.set(BCx + (i - (GN - 1) / 2) * GS, GY, ZC + 0.006); root.add(g); gears.push(g); }
  // flow lines of water running down from the surface into the gears (orange = the idea; blue = the calm version after S27_8)
  const FLX = [0, 1, 2, 3].map((i) => BCx + (i - 1.5) * GS), FPER = 0.22;
  const mkFeed = (color) => { const g = new THREE.Group(); FLX.forEach((x, i) => g.add(flowLine([V(x, BY1 - 0.08, ZC + 0.004), V(x + (i % 2 ? 0.06 : -0.06), 1.55, ZC + 0.004), V(x, 1.12, ZC + 0.004)],
    { color, width: 0.05, dash: 0.13, gap: FPER - 0.13, arrows: 1, opacity: 0.999 }))); root.add(g); return g; };
  const feedO = mkFeed(PP.orange), feedB = mkFeed(PP.water);
  // drying: blue water lines leave the surface upward; sun + wind over the block; red hairline cracks on the top
  const evap = new THREE.Group(); root.add(evap);
  [-1.6, -0.6, 0.4, 1.4].forEach((dx, i) => evap.add(flowLine([V(BCx + dx, BY1 + 0.08, ZC - 0.5 - 0.4 * (i % 2)), V(BCx + dx + 0.15, BY1 + 0.7, ZC - 0.5 - 0.4 * (i % 2)), V(BCx + dx, BY1 + 1.3, ZC - 0.5 - 0.4 * (i % 2))],
    { color: PP.water, width: 0.045, dash: 0.13, gap: 0.09, arrows: 1, opacity: 0.999 })));
  const sunMat = new THREE.MeshBasicMaterial({ color: '#F4E2A8', transparent: true, opacity: 0 });
  const sunG = new THREE.Group(); root.add(sunG);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), sunMat); sunG.add(sun);
  const sunRays = new THREE.Group(); for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; sunRays.add(flowLine([V(Math.cos(a) * 0.5, Math.sin(a) * 0.5, 0), V(Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0)],
    { color: '#F4E2A8', width: 0.04, dash: 1, gap: 0.001, opacity: 0.999 })); } sunG.add(sunRays);
  const SUN_BLOCK = V(BX1 + 0.6, 4.1, -2.6), SUN_SLAB = V(SXc - 1.4, 4.0, SZc - 1.2);
  const wind = new THREE.Group(); [2.45, 2.75, 3.05].forEach((y, i) => wind.add(flowLine([V(BX0 - 0.6, y, ZC - 0.9 - i * 0.3), V(BCx, y + 0.06, ZC - 0.9 - i * 0.3), V(BX1 + 0.6, y, ZC - 0.9 - i * 0.3)],
    { color: PAL.ink, width: 0.03, dash: 0.3, gap: 0.2, opacity: 0.999 }))); root.add(wind);
  const cracks = new THREE.Group(); root.add(cracks);
  { const r = rng(27); for (let c = 0; c < 4; c++) { let x = BX0 + 0.6 + c * 1.1 + r() * 0.3, z = BZ0 + 0.5 + r() * 0.4; for (let k = 0; k < 4; k++) { const nx = x + (r() - 0.4) * 0.45, nz = z + 0.35 + r() * 0.3;
    if (nz > ZC - 0.05) break; cracks.add(printLine(x, z, nx, nz, 0.03, PAL.red, 0.999, BY1 + 0.006)); x = nx; z = nz; } } }

  // ---------- spray: plastered wall stub (right) ----------
  const WX0 = 5.0, WX1 = 7.0, WY1 = 1.5, WZF = -2.35;
  root.add(span(WX0, WX1, 0, WY1, WZF - 0.24, WZF - 0.03, MAT.brick, 0.012), span(WX0 - 0.01, WX1 + 0.01, 0.0, WY1 - 0.01, WZF - 0.03 + 0.002, WZF, MAT.mortar, 0.006));
  const wetMat = new THREE.MeshBasicMaterial({ color: '#3D5466', transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const wet = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), wetMat); wet.position.set((WX0 + WX1) / 2, 0.78, WZF + 0.006); root.add(wet);
  const NOZ = V(4.2, 1.05, -0.9);
  const drops = []; { const r = rng(33); for (let a = 0; a < 3; a++) for (let k = 0; k < 14; k++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), dropMat);
    d.userData.p = [k / 14, V(WX0 + 0.35 + a * 0.6, 0.45 + r() * 0.75, WZF + 0.02), r() * 0.2]; root.add(d); drops.push(d); } }
  const hose = span(3.7, 4.25, 1.0, 1.1, -0.95, -0.85, std('#4C6B5A', 0.6), 0.03); root.add(hose);

  // ---------- water tank (far right) ----------
  const TKX = 9.3, TKZ = -2.4, TKH = 1.5;
  const tankG = new THREE.Group(); tankG.position.set(TKX, 0, TKZ); root.add(tankG);
  tankG.add(span(-0.75, 0.75, 0, 0.12, -0.75, 0.75, MAT.concrete, 0.02));
  const shellMat = std('#DCE1E6', 0.4, { transparent: true, opacity: 0.32, depthWrite: false });
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, TKH, 40, 1, true), shellMat); shell.position.y = 0.12 + TKH / 2; tankG.add(shell);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.05, 40), std('#DCE1E6', 0.5)); lid.position.y = 0.12 + TKH + 0.025; tankG.add(lid);
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 1, 40), waterMat); tankG.add(tw);

  // ---------- PRINT: the blank curing-period card (sample, no number) ----------
  const CDX = -5.6, CDZ = 3.0, CDW = 3.9, CDH = 2.3;
  const cardRows = ['SLAB', 'COLUMNS + BEAMS', 'WALLS + PLASTER'];
  const card = printPlane(CDW, CDH, (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h); x.fillStyle = ink(0.88); x.font = `600 ${Math.round(h * 0.085)}px Plex`; x.fillText('CURING PERIOD', w * 0.07, h * 0.16);
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('FROM YOUR ENGINEER · FOR EACH PART', w * 0.07, h * 0.25);
    cardRows.forEach((s, i) => { const y = h * (0.42 + i * 0.16); x.fillStyle = ink(0.82); x.font = `500 ${Math.round(h * 0.062)}px Plex`; x.fillText(s, w * 0.07, y);
      x.strokeStyle = ink(0.35); x.lineWidth = 3; x.beginPath(); x.moveTo(w * 0.55, y + 4); x.lineTo(w * 0.93, y + 4); x.stroke(); });
    x.fillStyle = ink(0.5); x.font = `500 ${Math.round(h * 0.045)}px Plex`; x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.07, h * 0.94); }, { px: 200, y: 0.004 });
  card.position.set(CDX, 0.004, CDZ); root.add(card);
  const blanks = printPlane(CDW, CDH, (x, w, h) => { cardRows.forEach((s, i) => { const y = h * (0.42 + i * 0.16); x.strokeStyle = PP.orange; x.lineWidth = 7; x.beginPath(); x.moveTo(w * 0.55, y + 4); x.lineTo(w * 0.93, y + 4); x.stroke(); }); }, { px: 200, y: 0.006 });
  blanks.position.set(CDX, 0.006, CDZ); root.add(blanks);

  // ---------- PRINT: the curing log strip (demo boxes, not days) ----------
  const LN = 10, LW = 0.7, LP = 0.84, LX0 = -0.9, LZ = 3.1;
  const logG = new THREE.Group(); root.add(logG);
  const title = printText('CURING LOG · SAMPLE', { size: 0.26, weight: 600, align: 'left', spacing: 0.14, color: PAL.ink }); title.position.set(LX0 - LW / 2 + title.userData.w / 2, 0.005, LZ - 0.85); logG.add(title);
  const more = printText('· · ·', { size: 0.3, weight: 600, color: PAL.ink }); more.position.set(LX0 + LN * LP + 0.05, 0.005, LZ); logG.add(more);
  const boxPlane = (draw, y) => printPlane(LW, LW, draw, { px: 160, y });
  const cells = []; for (let i = 0; i < LN; i++) { const x = LX0 + i * LP;
    const outline = boxPlane((c, w, h) => { c.strokeStyle = 'rgba(238,243,250,0.9)'; c.lineWidth = 4; c.strokeRect(3, 3, w - 6, h - 6); }, 0.004);
    const blue = boxPlane((c, w, h) => { c.fillStyle = PP.water; c.globalAlpha = 0.85; c.fillRect(8, 8, w - 16, h - 16); }, 0.005);
    const miss = boxPlane((c, w, h) => { c.fillStyle = 'rgba(150,158,168,0.55)'; c.fillRect(8, 8, w - 16, h - 16); c.strokeStyle = COL.red; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10); }, 0.006);
    const teal = boxPlane((c, w, h) => { c.fillStyle = COL.teal; c.fillRect(8, 8, w - 16, h - 16); c.fillStyle = 'rgba(9,26,47,0.85)'; c.fillRect(w * 0.24, h * 0.3, w * 0.52, h * 0.38);
      c.fillStyle = COL.teal; c.beginPath(); c.moveTo(w * 0.28, h * 0.64); c.lineTo(w * 0.42, h * 0.44); c.lineTo(w * 0.52, h * 0.56); c.lineTo(w * 0.6, h * 0.48); c.lineTo(w * 0.72, h * 0.64); c.fill();
      c.beginPath(); c.arc(w * 0.64, h * 0.38, w * 0.04, 0, 7); c.fill(); c.fillStyle = 'rgba(9,26,47,0.85)'; c.fillRect(w * 0.24, h * 0.76, w * 0.52, h * 0.05); }, 0.007);
    [outline, blue, miss, teal].forEach((p) => { p.position.set(x, p.position.y, LZ); logG.add(p); });
    cells.push({ outline, blue, miss, teal, x }); }

  // ---------- gear phase: integrate the speed from `from` to t (pure: same t → same angle) ----------
  const speed = (s) => {
    const run1 = ease(prog(s, T.react - 0.2, 0.8)) * (1 - ease(prog(s, T.dries + 0.3, 2.2)));
    const run2 = ease(prog(s, T.curing - 0.1, 1.0)) * (1 - 0.55 * ease(prog(s, T.part, 1.5)));
    return 1.6 * Math.max(run1, run2);
  };
  const phase = (t) => { const t1 = Math.min(t, to); let a = 0; for (let s = from; s < t1; s += 0.1) a += speed(s) * Math.min(0.1, t1 - s); return a; };
  const flowPhase = (t, sp) => -((((t * sp) % FPER) + FPER) % FPER);

  function update(t) {
    const on = t >= from, live = on && t < to;
    // slab + block: present from the start of the window (the finished slab from S26, and the magnified sample)
    slabG.visible = on; sec.visible = on;
    // ponding
    bunds.forEach((b, i) => pop(b, on ? t : -1e9, T.bunds + i * 0.07, 0.45, 0.5));
    ponds.forEach((p, i) => { const u = on ? ease(prog(t, T.standing + i * 0.08, 0.8)) : 0; p.visible = u > 0.01; p.scale.set(1, Math.max(0.02, u), 1); });
    // sacks
    sacks.forEach((s, i) => { const u = on ? easeOut(prog(t, T.sacks + i * 0.1, 0.7)) : 0; s.visible = u > 0.01; s.scale.set(1, Math.max(0.01, u), 1); });
    // props: orange while "when the props come out" is the idea, timber again on "your engineer's call"
    { const hot = live && t >= T.props && t < T.eng; propMeshes.forEach((o) => (o.material = hot ? M.orange : timberMat)); }
    // gears: turning while wet; orange while the reaction is the idea, calm after S27_8 (and while the surface has dried out)
    { const ph = phase(t); const hot = live && ((t >= T.react - 0.2 && t < T.dries + 1.2) || (t >= T.curing && t < T.part));
      gears.forEach((g, i) => { g.visible = on; g.material = hot ? M.orange : calmGear; g.rotation.z = (i % 2 ? -1 : 1) * ph + (i % 2 ? Math.PI / 10 : 0); }); }
    // water feed lines
    { const aO = live ? Math.max(vis(t, T.react, T.dries + 0.8, 0.5, 1.2), vis(t, T.curing, T.part, 0.6, 0.6)) : 0;
      const aB = live ? vis(t, T.part, to - 0.3, 0.6, 0.5) * (1 - 0.6 * vis(t, T.long, T.mistake, 0.5, 0.5)) : 0;
      setOp(feedO, aO * 0.999); feedO.position.y = flowPhase(t, 0.55); setOp(feedB, aB * 0.95); feedB.position.y = flowPhase(t, 0.3); }
    // drying: evaporation, sun, wind, cracks
    { const dry = live ? vis(t, T.dries - 0.2, T.curing + 0.3, 0.5, 0.6) : 0; setOp(evap, dry * 0.999); evap.position.y = -flowPhase(t, 0.6);
      const sunA = live ? Math.max(dry, vis(t, T.sun - 0.1, T.part, 0.4, 0.5), vis(t, T.hot, T.ask, 0.5, 0.6) * (1 - 0.7 * ease(prog(t, T.monsoon, 0.8)))) : 0;
      sunMat.opacity = sunA; sunG.visible = sunA > 0.01; setOp(sunRays, sunA * 0.9); sunG.position.copy(t >= T.long ? SUN_SLAB : SUN_BLOCK);
      const windA = live ? Math.max(dry, vis(t, T.wind - 0.1, T.part, 0.4, 0.5)) : 0; setOp(wind, windA * 0.7); wind.position.x = ((t * 0.5) % 0.5);
      const cr = live ? ease(prog(t, T.crack - 0.4, 0.7)) * (1 - ease(prog(t, T.curing, 0.6))) : 0; setOp(cracks, cr * 0.999); }
    // hot-day evaporation off the slab ponds (fast on "summer", slow on "monsoon")
    { const a = live ? vis(t, T.hot, T.ask, 0.5, 0.6) * (1 - 0.65 * ease(prog(t, T.monsoon, 0.8))) : 0; setOp(evapSlab, a * 0.999);
      const sp = lerp(0.9, 0.18, ease(prog(t, T.monsoon, 0.8))); evapSlab.position.y = ((t - T.hot) * sp) % 0.22; }
    // spray arc onto the wall stub, wall darkens (wet)
    { const a = live ? vis(t, T.spray, at('S27_14'), 0.3, 0.6) : 0; dropMat.opacity = a * 0.9; hose.visible = a > 0.01; hose.scale.setScalar(Math.max(0.01, a));
      drops.forEach((d) => { const [k, tgt, j] = d.userData.p; d.visible = a > 0.01; const u = ((t * 0.8 + k + j) % 1 + 1) % 1; const mid = V((NOZ.x + tgt.x) / 2, Math.max(NOZ.y, tgt.y) + 0.55, (NOZ.z + tgt.z) / 2);
        const p = NOZ.clone().multiplyScalar((1 - u) * (1 - u)).addScaledVector(mid, 2 * u * (1 - u)).addScaledVector(tgt, u * u); d.position.copy(p); });
      wetMat.opacity = on ? 0.38 * ease(prog(t, T.spray + 0.6, 2.5)) : 0; wet.visible = wetMat.opacity > 0.01; }
    // tank: appears with "enough water", fills
    { const u = on ? ease(prog(t, T.water - 0.4, 0.5)) : 0; tankG.visible = u > 0.01; tankG.scale.setScalar(Math.max(0.01, u));
      const lvl = lerp(0.22, 0.9, ease(prog(t, T.water + 0.2, 1.8))); tw.scale.set(1, lvl * (TKH - 0.04), 1); tw.position.y = 0.14 + lvl * (TKH - 0.04) / 2; }
    // card: prints in on "how long?", blanks orange (the one idea) until the mistake beat, then gone
    { const a = live ? vis(t, T.long - 0.2, T.mistake + 0.2, 0.6, 0.6) : 0; card.visible = a > 0.01; card.material.opacity = a; card.scale.set(1, 1, 1);
      const b = a * ease(prog(t, T.long + 0.3, 0.5)); blanks.visible = b > 0.01; blanks.material.opacity = b; }
    // curing log strip
    { const a = live ? vis(t, T.mistake - 0.2, to - 0.4, 0.6, 0.5) : 0; logG.visible = a > 0.01; title.material.opacity = a; more.material.opacity = a;
      const redOut = 1 - ease(prog(t, T.resp, 0.6));
      cells.forEach((c, i) => { const ap = a * ease(prog(t, T.mistake + i * 0.06, 0.4)); c.outline.material.opacity = ap;
        const fillB = i < 2 ? ease(prog(t, T.stop + i * 0.3, 0.4)) : 0; c.blue.material.opacity = ap * fillB * (1 - ease(prog(t, T.log + i * 0.22, 0.35)));
        const missA = i >= 2 ? ease(prog(t, T.stop + 0.7 + (i - 2) * 0.05, 0.4)) * redOut : 0; c.miss.material.opacity = ap * missA;
        c.teal.material.opacity = ap * ease(prog(t, T.log + i * 0.22, 0.35));
        [c.blue, c.miss, c.teal].forEach((p) => (p.visible = p.material.opacity > 0.01)); c.outline.visible = ap > 0.01; }); }
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = env.proj;
    // the two models
    L(W3(SXc - 1.2, SY1 + 0.05, SZc - 1.2), { dx: -40, dy: -120 }, 'SLAB ON PROPS', { side: -1, sub: 'JUST POURED' }, vis(t, from + 0.5, at('S27_2'), 0.4, 0.4));
    L(W3(BX0 + 0.4, BY1, ZC - 0.2), { dx: -30, dy: -140 }, 'INSIDE THE CONCRETE', { side: -1, sub: 'MAGNIFIED · NOT TO SCALE' }, vis(t, at('S27_2') - 0.2, T.react + 0.2, 0.4, 0.3));
    // the mechanism
    const gp = W3(BCx, GY + GR, ZC + 0.07);
    L(gp, { dx: 60, dy: -230 }, 'CEMENT + WATER REACT', { side: 1, color: COL.orange }, vis(t, T.react + 0.2, T.going - 0.1, 0.3, 0.3));
    L(W3(FLX[2], 1.5, ZC + 0.01), { dx: 80, dy: -200 }, 'WATER KEEPS IT GOING', { side: 1, color: COL.orange }, vis(t, T.going, T.dries, 0.3, 0.3));
    { const a = vis(t, T.dries + 0.3, T.curing, 0.3, 0.4); L(W3(BCx - 1.2, BY1, ZC - 0.9), { dx: -40, dy: -150 }, 'SURFACE DRIES EARLY', { side: -1, color: COL.red }, a);
      L(W3(BCx + 0.8, BY1, ZC - 0.6), { dx: 90, dy: -120 }, 'WEAKER · MAY CRACK', { side: 1, color: COL.red }, a * ease(prog(t, T.weaker, 0.4)));
      if (a > 0) { const q = P(W3(BCx, BY1, ZC - 0.7)); env.cross(q[0] + 250, q[1] - 40, 16, a * ease(prog(t, T.crack, 0.4)), COL.red); } }
    L(gp, { dx: 60, dy: -230 }, 'CURING', { side: 1, color: COL.orange, sub: 'KEEP IT MOIST' }, vis(t, T.curing + 0.1, T.part, 0.3, 0.3));
    { const a = vis(t, T.sun, T.part, 0.3, 0.3); const q = P(SUN_BLOCK.clone().add(V(X, 0, 0))); env.chip('SUN', q[0] + 70, q[1] - 10, { a, size: 22 }); env.chip('WIND', q[0] + 70, q[1] + 44, { a: a * ease(prog(t, T.wind, 0.3)), size: 22 }); }
    // methods by part (orange = the method being named)
    L(W3(BX[1] + 0.5, SY1 + 0.06, BZ[1] - 0.6), { dx: -60, dy: -190 }, 'PONDING', { side: -1, color: COL.orange, sub: 'BUNDS + STANDING WATER' }, vis(t, T.ponding + 0.1, T.cols, 0.3, 0.3));
    L(W3(CXs[1], 1.0, CZs[1] + 0.16), { dx: 110, dy: -90 }, 'WET SACKS', { side: 1, color: COL.orange, sub: 'COLUMNS + BEAMS · KEPT WET' }, vis(t, T.sacks + 0.3, T.spray, 0.3, 0.3));
    L(W3(WX1 - 0.3, WY1, WZF), { dx: 70, dy: -140 }, 'SPRAY', { side: 1, color: COL.orange, sub: 'WALLS + PLASTER · THROUGH THE DAY' }, vis(t, T.spray + 0.3, T.long, 0.3, 0.3));
    { const q = P(W3(WX1, WY1 + 0.6, WZF)); const a1 = vis(t, T.sheets, T.long, 0.3, 0.3), a2 = vis(t, T.compound, T.long, 0.3, 0.3);
      env.chip('SHEETS', q[0] + 40, q[1] + 120, { a: a1, size: 22 }); env.chip('CURING COMPOUND', q[0] + 40, q[1] + 174, { a: a2, size: 22 }); }
    // how long? — factors, weather, the right answer, the wrong sources
    { const q = P(W3(CDX + CDW / 2 + 0.2, 0.01, CDZ - CDH / 2 + 0.2));
      [['CEMENT TYPE', T.cement], ['THE PART', T.partW], ['THE WEATHER', T.weather]].forEach(([s, t0], i) => env.chip(s, q[0] + 30, q[1] + i * 54, { a: vis(t, t0, T.ask, 0.3, 0.3), size: 22 }));
      const s = P(SUN_BLOCK.clone().add(V(X, 0, 0)));
      const ah = vis(t, T.hot, T.ask, 0.3, 0.3); const qs = P(W3(SXc + 1.8, SY1 + 1.3, SZc)); env.chip('HOT · DRY · WINDY → FAST', qs[0] + 30, qs[1] - 60, { a: ah, size: 22 });
      env.chip('COOL MONSOON WEEK → SLOWER', qs[0] + 30, qs[1] - 6, { a: vis(t, T.monsoon, T.ask, 0.3, 0.3), size: 22 }); void s;
      const qa = P(W3(CDX + 0.9, 0.01, CDZ - 0.25)); const aa = vis(t, T.write - 0.1, T.mistake, 0.3, 0.4);
      env.tick(qa[0], qa[1], 22, aa * ease(prog(t, T.write, 0.45)), COL.teal, 5);
      L(qa, { dx: -60, dy: -150 }, 'ASK YOUR ENGINEER', { side: -1, color: COL.teal, sub: 'WRITE IT DOWN · FOR EACH PART' }, vis(t, T.ask, T.mistake, 0.3, 0.4));
      [['NUMBER FROM A NEIGHBOUR', T.neigh], ['NUMBER FROM A VIDEO', T.video]].forEach(([str, t0], i) => { const a = vis(t, t0, T.mistake, 0.3, 0.3); const x = q[0] + 30, y = q[1] + 30 + i * 54;
        const w = env.chip(str, x, y, { kind: 'red', a, size: 22 }); env.cross(x + w + 26, y, 12, a * ease(prog(t, t0 + 0.2, 0.3)), COL.red); }); }
    // the log
    { const c2 = cells[Math.min(LN - 1, 5)]; const pm = W3(c2.x, 0.01, LZ - LW / 2);
      L(pm, { dx: 60, dy: -140 }, 'STOPPED EARLY', { side: 1, color: COL.red, sub: 'THE COMMON MISTAKE' }, vis(t, T.stop + 0.8, T.resp, 0.3, 0.4));
      L(W3(cells[0].x + 0.4, 0.01, LZ - LW / 2), { dx: -40, dy: -130 }, 'FIRST DAYS: DONE', { side: -1 }, vis(t, T.first, T.resp, 0.3, 0.4));
      const qc = P(W3(cells[0].x - LW / 2, 0.01, LZ + LW / 2 + 0.25));
      env.chip('WHO IS RESPONSIBLE?', qc[0], qc[1] + 30, { kind: 'teal', a: vis(t, T.resp, T.props, 0.3, 0.4), size: 22 });
      env.chip('HOW WILL YOU CHECK?', qc[0], qc[1] + 84, { kind: 'teal', a: vis(t, T.check, T.props, 0.3, 0.4), size: 22 });
      L(W3(cells[7].x, 0.01, LZ - LW / 2), { dx: 40, dy: -150 }, 'DAILY LOG', { side: 1, color: COL.teal, sub: 'DATE + PHOTO EACH DAY' }, vis(t, T.log + 0.4, T.water, 0.3, 0.4));
      L(W3(TKX - 0.4, 0.12 + TKH, TKZ + 0.3), { dx: -30, dy: -110 }, 'ENOUGH WATER', { side: -1, color: COL.teal, sub: 'FOR THE WHOLE PERIOD' }, vis(t, T.water + 0.4, T.props, 0.3, 0.4)); }
    // props
    { const pp = W3(SXc + 1.2, 1.1, SZc + 0.6);
      L(pp, { dx: 60, dy: -260 }, 'PROPS', { side: 1, color: COL.orange, sub: 'WHEN CAN THEY COME OUT?' }, vis(t, T.props + 0.1, T.eng, 0.3, 0.3));
      L(pp, { dx: 60, dy: -260 }, "YOUR ENGINEER'S CALL", { side: 1, color: COL.teal, sub: "NOT THE CONTRACTOR'S" }, vis(t, T.eng + 0.1, T.walls, 0.3, 0.4));
      const a = vis(t, T.eng + 0.1, T.walls, 0.3, 0.4); if (a > 0) { const q = P(pp); env.ring(q, t, T.eng + 0.1, COL.teal, 10, 70); } }
  }

  // camera: each framing holds (with a slow push) until 1.3 s before the next one, so every move is a short glide
  function holdKeys(fr) { const out = []; fr.forEach(([t0, o], i) => { out.push(K(t0, 27, o)); const nx = fr[i + 1]; if (nx && nx[0] - t0 > 2.8) out.push(K(nx[0] - 1.3, 27, Object.assign({}, o, { dist: o.dist * 0.97 }))); }); return out; }

  return {
    from, to, update, draw,
    verbs: ['TURN', 'CUT', 'PRINT'],
    keys: holdKeys([
      [from, { dx: -2.2, fy: 1.1, fz: -1.6, yaw: -24, pitch: 27, dist: 31, ty: 600 }],
      [at('S27_1') + 2.4, { dx: -2.2, fy: 1.1, fz: -1.6, yaw: -24, pitch: 27, dist: 29.5, ty: 600 }],
      [at('S27_2'), { dx: BCx, fy: 1.2, fz: ZC - 0.3, yaw: -16, pitch: 18, dist: 15.5, tx: 1180, ty: 620 }],
      [T.going, { dx: BCx, fy: 1.15, fz: ZC - 0.3, yaw: -16, pitch: 17.5, dist: 14.5, tx: 1180, ty: 620 }],
      [T.dries - 0.3, { dx: BCx + 0.4, fy: 2.0, fz: ZC - 0.8, yaw: -16, pitch: 20, dist: 19.5, tx: 1180, ty: 640 }],
      [T.curing, { dx: BCx, fy: 1.3, fz: ZC - 0.3, yaw: -16, pitch: 18, dist: 16, tx: 1180, ty: 620 }],
      [T.sun, { dx: BCx + 0.4, fy: 2.1, fz: ZC - 0.8, yaw: -18, pitch: 20, dist: 20, tx: 1180, ty: 640 }],
      [T.part, { dx: SXc, fy: 1.5, fz: SZc + 0.4, yaw: -24, pitch: 30, dist: 20, tx: 1180, ty: 620 }],
      [T.ponding, { dx: SXc, fy: 1.8, fz: SZc + 0.4, yaw: -22, pitch: 40, dist: 17.5, tx: 1180, ty: 620 }],
      [T.cols, { dx: SXc + 0.4, fy: 1.1, fz: SZc + 0.6, yaw: -24, pitch: 20, dist: 16.5, tx: 1170, ty: 600 }],
      [T.spray - 0.3, { dx: 5.6, fy: 0.9, fz: -1.6, yaw: -22, pitch: 22, dist: 15, tx: 1160, ty: 600 }],
      [T.sheets - 0.2, { dx: 4.8, fy: 0.9, fz: -1.6, yaw: -22, pitch: 23, dist: 17, tx: 1160, ty: 600 }],
      [T.long, { dx: CDX + 0.6, fy: 0.6, fz: 0.6, yaw: -18, pitch: 40, dist: 22, tx: 1180, ty: 560 }],
      [T.hot - 0.3, { dx: CDX + 0.9, fy: 1.0, fz: 0.0, yaw: -20, pitch: 34, dist: 24, tx: 1180, ty: 580 }],
      [T.ask, { dx: CDX + 0.6, fy: 0.5, fz: 1.4, yaw: -18, pitch: 44, dist: 19, tx: 1180, ty: 560 }],
      [T.mistake, { dx: LX0 + 4.2, fy: 0.3, fz: LZ - 0.8, yaw: -16, pitch: 46, dist: 20, tx: 1180, ty: 540 }],
      [T.moves, { dx: LX0 + 4.4, fy: 0.3, fz: LZ - 0.8, yaw: -16, pitch: 45, dist: 19, tx: 1180, ty: 540 }],
      [T.log, { dx: LX0 + 5.0, fy: 0.4, fz: LZ - 1.2, yaw: -18, pitch: 42, dist: 21, tx: 1180, ty: 540 }],
      [T.water - 0.3, { dx: TKX - 1.6, fy: 0.9, fz: TKZ + 1.6, yaw: -22, pitch: 28, dist: 17, tx: 1180, ty: 600 }],
      [T.props - 0.4, { dx: SXc + 0.6, fy: 1.1, fz: SZc + 0.8, yaw: -24, pitch: 14, dist: 15.5, tx: 1170, ty: 600 }],
      [T.walls - 0.6, { dx: SXc + 0.8, fy: 1.1, fz: SZc + 0.8, yaw: -24, pitch: 15, dist: 15, tx: 1170, ty: 600 }],
      [T.walls + 0.6, { dx: 3.0, fy: 1.0, fz: -1.2, yaw: -24, pitch: 28, dist: 33, tx: 1190, ty: 600 }],
      [Math.max(T.walls + 2.0, to - 0.2), { dx: 5.0, fy: 1.0, fz: -1.2, yaw: -24, pitch: 28, dist: 34, tx: 1190, ty: 600 }],
    ]),
    heads: [
      [from, 'Here is a *surprise*.', 'Something many first-time builders get wrong.'],
      [at('S27_2'), 'Not by *drying*.', 'Concrete gets strong through a chemical reaction between cement and water.'],
      [at('S27_4'), 'The reaction needs *water*.', 'Dry out too early: weaker than designed, more likely to crack.'],
      [at('S27_6'), 'That is *curing*.', 'Moist, protected from sun and wind, for the period your engineer specifies.'],
      [at('S27_8'), 'Each part, its own *method*.'],
      [at('S27_9'), 'Slabs: *ponding*.', 'Small mortar bunds in squares, water kept standing inside.'],
      [at('S27_11'), 'Columns and beams: wet *sacks*.', 'Water runs straight off, so sacks are wrapped on and kept wet.'],
      [at('S27_12'), 'Walls and plaster: *spray*.', 'Through the day. Your engineer may suggest sheets or a curing compound.'],
      [at('S27_14'), 'How *long*?', 'The honest answer: it depends.'],
      [at('S27_17'), 'It *depends*.', 'On the cement type, the part being cured, and the weather.'],
      [at('S27_19'), 'Ask, and write it *down*.', 'The curing period for each part. Not a number from a neighbour, or a video.'],
      [at('S27_21'), 'The mistake: stopping *early*.', 'Curing is boring work. The first days get done, then everyone moves on.'],
      [at('S27_25'), 'Decide *who* checks.', 'A simple log: the date and a photo each day. Enough water for the whole period.'],
      [at('S27_28'), 'When can the *props* come out?', "That is your engineer's call, not the contractor's."],
      [at('S27_30'), 'Now the walls can *rise*.'],
    ],
    figs: [
      [from, 'Station 27 · slab on props, and a magnified cut through fresh concrete · not to scale'],
      [at('S27_8'), 'Curing by part · ponding, wet sacks, spray · not to scale'],
      [at('S27_14'), 'Curing period card · blank sample, no number'],
      [at('S27_21'), 'Curing log · demo boxes, not days · sample'],
      [at('S27_28'), 'Props under the slab · not to scale'],
    ],
    notes: [
      [at('S27_3'), at('S27_14'), '[CURING AND METHODS · CONFIRM WITH YOUR ENGINEER]'],
      [at('S27_14'), at('S27_21'), '[CURING PERIOD · ASK YOUR ENGINEER, FOR EACH PART]'],
      [at('S27_28'), to, '[PROP REMOVAL · YOUR ENGINEER DECIDES]'],
    ],
    words: ['drying', 'reaction', 'curing', 'ponding', 'sacks', 'sprayed', 'depends', 'engineer', 'early', 'log', 'props'],
  };
}
