// S28 · Walls: brick vs block — lead verb SNAP (low poly + brick toy), support TURN (load arrows down the frame) and PRINT
// (the "whole wall" compare list and a sample plan printed on the table). Script: scripts/M01/part_6.md § S28.
// Station 28 sits at env.X; everything is built in station-local coordinates on `root` (x along the line, z toward the camera).
// Beats (on the narrator's word via env.tl):
//   S28_1     a framed bay (plinth, three columns, beam): brick infill courses snap in between the columns; the last block lands
//             orange on "gaps"
//   S28_2–4   TURN: orange load arrows run down the columns ("the frame"); walls: own weight + weather; teal "which walls carry
//             load? → engineer"; three dark-glass plinths snap up on "choice"
//   S28_5     three unbranded sample units snap onto the plinths on their words: red clay brick, solid concrete block, AAC block
//   S28_6–10  a brick test panel snaps up course by course; chips familiar / masons know them / easy to cut + fix / heavy / varies by
//             kiln; site checks: three faulty bricks get red crosses (uneven burn, odd size, cracked), teal "test a sample → engineer"
//   S28_11–12 a concrete block panel goes up in fewer, larger snaps (faster, fewer joints, heavy too, depends on the maker)
//   S28_13–14 an AAC panel with thin joints (much lighter, thin-joint adhesive, masons who know them)
//   S28_15    a geyser and a cabinet snap onto the AAC wall, lift off on "fixings": orange fixing points behind them, teal "plan early"
//   S28_16–17 PRINT: a single brick "price per piece" gets a red cross; "THE WHOLE WALL" prints orange, then five rows light on
//             their words (mortar or adhesive, labour, speed, plaster, wastage) — no values
//   S28_18–19 PRINT: a sample plan; outer wall (sun), bathroom wall, inside partition light orange one at a time
//   S28_20–24 workmanship wall: red stacked joints, a leaning course, open joints → teal fixes on the words: orange spirit level
//             (level, plumb), odd courses re-snap staggered, joints fill; "prepared the right way"; red: too many courses in one
//             day snap up, then lift away
//   S28_25–26 back to the framed bay: the window opening; an orange lintel snaps over it on "over" (next station: lintels)
// After `to` the station keeps the settled walls (frame bay, three panels, finished workmanship wall); the lintel goes calm concrete,
// all overlays, red crosses and lifted parts are gone.
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, printPlane, printText, printLine, flowLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const glassMat = std('#16304F', 0.22, { metalness: 0.3 });           // dark-glass sample plinths
  const steelMat = std(PP.steel, 0.55, { metalness: 0.35 });
  const whiteMat = std('#ECEAE4', 0.55), cabMat = std('#9AA3AD', 0.75), vialMat = std(PP.water, 0.3);
  const paleBrick = std('#C0805C', 0.85);                               // under-burnt brick (paler, uneven)
  const ZW = -2.0;                                                       // depth of the walls (behind the track)

  // ---------- schedule: everything snaps from t alone ----------
  const sched = [];                                                      // { o, t, dur, drop, t1 (lift-out start) }
  const add = (o, t, dur = 0.42, drop = 0.55, t1) => { sched.push({ o, t, dur, drop, t1 }); return o; };
  // one wall = courses of units between a and b (along x) at depth z; odd courses offset half a unit (stagger) unless stag = false
  function courses(into, { a, b, y0, k0 = 0, k1, L, H, J, T, z, mat, stag = true, origin = null }) {
    const rows = [];
    for (let k = k0; k < k1; k++) {
      const y = y0 + k * (H + J) + J, off = stag && k % 2 ? (L + J) / 2 : 0, row = []; let s = (origin ?? a) - off; while (s + L < a) s += L + J;
      for (; s < b - 0.02; s += L + J) { const s0 = Math.max(a, s) + 0.003, s1 = Math.min(b, s + L) - 0.003; if (s1 - s0 < 0.07) continue;
        const bk = block(s1 - s0, H, T, mat, { r: Math.min(0.02, H * 0.12), at: V((s0 + s1) / 2, y + H / 2, z) }); into.add(bk); row.push(bk); }
      rows.push(row);
    }
    return rows;
  }
  const schedRows = (rows, t0, dk, along = 0.14, dur = 0.42, drop = 0.55, t1) => rows.forEach((row, k) => row.forEach((bk, i) => add(bk, t0 + k * dk + (row.length > 1 ? i / (row.length - 1) : 0) * along, dur, drop, t1)));
  // mortar core inside a wall (seen through the joints = filled joints); grows bottom-up with frac
  const core = (into, a, b, y0, y1, z, T) => { const c = span(a + 0.01, b - 0.01, y0, y1, z - T / 2 + 0.03, z + T / 2 - 0.03, MAT.mortar, 0.004); c.userData.y0 = y0; c.userData.h = y1 - y0; into.add(c); return c; };
  const growY = (c, f) => { c.visible = f > 0.003; const s = Math.max(0.001, f); c.scale.set(1, s, 1); c.position.y = c.userData.y0 + (c.userData.h * s) / 2; };

  // ---------- 1 · framed bay (x −9.8 … −3.2): plinth, three columns, beam, brick infill, window opening ----------
  const PH = 0.35, CS = 0.16, Y1 = 2.55, BL = 0.46, BH = 0.15, BJ = 0.03, BT = 0.22, CP = BH + BJ;
  const CX = [-9.4, -6.5, -3.6];
  const frame = new THREE.Group(); root.add(frame);
  frame.add(span(-9.8, -3.2, 0, PH, ZW - 0.5, ZW + 0.5, MAT.plinthBase, 0.03));
  const colsG = new THREE.Group(); frame.add(colsG);
  CX.forEach((x) => colsG.add(span(x - CS, x + CS, PH, Y1, ZW - CS, ZW + CS, MAT.concrete, 0.02)));
  colsG.add(span(-9.56, -3.44, Y1, Y1 + 0.26, ZW - CS, ZW + CS, MAT.concrete, 0.02));
  const WIN0 = -5.6, WIN1 = -4.5, KW = 4, KTOP = 9;                       // window hole: x WIN0…WIN1 from course KW; right bay stops at KTOP
  const LA = [CX[0] + CS, CX[1] - CS], RA = [CX[1] + CS, CX[2] - CS];
  const wallP = { y0: PH, L: BL, H: BH, J: BJ, T: BT, z: ZW, mat: MAT.brick };
  const leftRows = courses(frame, { ...wallP, a: LA[0], b: LA[1], k1: 12 });
  const rightLow = courses(frame, { ...wallP, a: RA[0], b: RA[1], k1: KW });
  const rightL = courses(frame, { ...wallP, a: RA[0], b: WIN0, k0: KW, k1: KTOP, origin: RA[0] });
  const rightR = courses(frame, { ...wallP, a: WIN1, b: RA[1], k0: KW, k1: KTOP, origin: RA[0] });
  const rightRows = rightLow.concat(rightL.map((r, i) => r.concat(rightR[i])));
  const tW0 = from + 0.35, tGaps = at('S28_1', 'gaps'), DKW = Math.max(0.12, (tGaps - 0.5 - tW0) / 12);
  schedRows(leftRows, tW0, DKW, 0.14, 0.4, 0.5); schedRows(rightRows, tW0 + 0.05, DKW, 0.14, 0.4, 0.5);
  const oBlock = leftRows[11][Math.floor(leftRows[11].length / 2)];     // the last block lands orange on "gaps"
  sched.find((s) => s.o === oBlock).t = tGaps - 0.82 * 0.5; sched.find((s) => s.o === oBlock).dur = 0.5;
  const cores = [core(frame, LA[0], LA[1], PH, PH + 12 * CP, ZW, BT), core(frame, RA[0], RA[1], PH, PH + KW * CP, ZW, BT),
    core(frame, RA[0], WIN0, PH + KW * CP, PH + KTOP * CP, ZW, BT), core(frame, WIN1, RA[1], PH + KW * CP, PH + KTOP * CP, ZW, BT)];
  const YL = PH + KTOP * CP;
  const lintel = span(WIN0 - 0.25, WIN1 + 0.25, YL + 0.01, YL + 0.33, ZW - BT / 2, ZW + BT / 2, M.orange, 0.02); frame.add(lintel);
  // TURN: load arrows running down the three columns (orange while "the frame" is the idea)
  const arrows = new THREE.Group(); frame.add(arrows);
  CX.forEach((x) => arrows.add(flowLine([V(x, Y1 + 0.5, ZW + CS + 0.014), V(x, PH + 0.1, ZW + CS + 0.014)], { color: PP.orange, width: 0.07, dash: 0.18, gap: 0.12, arrows: 2, opacity: 0.999 })));
  const arrowMats = []; arrows.traverse((o) => { if (o.material && !arrowMats.includes(o.material)) arrowMats.push(o.material); });

  // ---------- 2 · three samples (front row) + three test panels (behind the track) ----------
  const SX3 = [-1.0, 1.5, 4.0];                                          // x of brick / block / AAC
  const plinthW = [1.6, 1.2, 1.5], ZS = 2.4, PY = 0.3;
  const plinths = SX3.map((x, i) => { const p = span(x - plinthW[i] / 2, x + plinthW[i] / 2, 0, PY, ZS - 0.42, ZS + 0.42, glassMat, 0.03); root.add(p); return p; });
  // brick sample: four bricks lying flat, long side toward the camera: good · under-burnt · short · cracked
  const bricks = [-0.54, -0.18, 0.18, 0.54].map((dx, i) => { const len = i === 2 ? 0.38 : BL; const g = new THREE.Group(); g.position.set(SX3[0] + dx, 0, ZS); root.add(g);
    g.add(block(BT, BH, len, i === 1 ? paleBrick : MAT.brick, { r: 0.018, at: V(0, PY + BH / 2, 0) })); return g; });
  { const cr = [[-0.06, -0.2], [0.02, -0.07], [-0.03, 0.05], [0.05, 0.19]]; for (let i = 0; i < cr.length - 1; i++) bricks[3].add(printLine(cr[i][0], cr[i][1], cr[i + 1][0], cr[i + 1][1], 0.018, '#2B1A14', 1, PY + BH + 0.004)); }
  const CBL = 0.8, CBH = 0.4, CBT = 0.3, AL = 1.2, AJ = 0.01;
  const cblock = block(CBL, CBH, CBT, MAT.concrete, { r: 0.025, at: V(SX3[1], PY + CBH / 2, ZS) }); root.add(cblock);
  const aac = block(AL, CBH, CBT, MAT.aac, { r: 0.02, at: V(SX3[2], PY + CBH / 2, ZS) }); root.add(aac);
  // panels: brick (x −1.9…−0.1), block (0.6…2.4), AAC (3.1…4.9) on low bases
  const PB = 0.12, PZ = ZW + 0.1;
  const panelBase = (a, b) => { const s = span(a - 0.1, b + 0.1, 0, PB, PZ - 0.28, PZ + 0.28, MAT.plinthBase, 0.02); root.add(s); return s; };
  const pBases = [panelBase(-1.9, -0.1), panelBase(0.6, 2.4), panelBase(3.1, 4.9)];
  const pnl = new THREE.Group(); root.add(pnl);
  const brickRows = courses(pnl, { a: -1.9, b: -0.1, y0: PB, k1: 7, L: BL, H: BH, J: BJ, T: BT, z: PZ, mat: MAT.brick });
  const blockRows = courses(pnl, { a: 0.6, b: 2.4, y0: PB, k1: 3, L: CBL, H: CBH, J: BJ, T: CBT, z: PZ, mat: MAT.concrete });
  const aacRows = courses(pnl, { a: 3.1, b: 4.9, y0: PB, k1: 3, L: AL, H: CBH, J: AJ, T: CBT, z: PZ, mat: MAT.aac });
  const pCores = [core(pnl, -1.9, -0.1, PB, PB + 7 * CP, PZ, BT), core(pnl, 0.6, 2.4, PB, PB + 3 * (CBH + BJ), PZ, CBT), core(pnl, 3.1, 4.9, PB, PB + 3 * (CBH + AJ), PZ, CBT)];
  const tBr = at('S28_6'), tBl = at('S28_11', 'faster') - 0.35, tAa = at('S28_13');
  schedRows(brickRows, tBr, 0.3, 0.16, 0.42, 0.5); schedRows(blockRows, tBl, 0.3, 0.12, 0.42, 0.55); schedRows(aacRows, tAa, 0.34, 0.1, 0.45, 0.55);
  const pT = [[tBr, 7 * 0.3 + 0.6], [tBl, 3 * 0.3 + 0.6], [tAa, 3 * 0.34 + 0.6]];
  // heavy items on the AAC wall: geyser + cabinet; orange fixing points behind them
  const ZF = PZ + CBT / 2;                                              // AAC wall front face
  const geyser = new THREE.Group(); geyser.position.set(3.65, 0, ZF + 0.2); root.add(geyser);
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.52, 28), whiteMat); c.position.y = 0.88; c.castShadow = true; geyser.add(c);
    geyser.add(block(0.04, 0.12, 0.04, steelMat, { r: 0.01, at: V(-0.06, 0.56, 0) }), block(0.04, 0.12, 0.04, steelMat, { r: 0.01, at: V(0.06, 0.56, 0) })); }
  const cabinet = block(0.58, 0.4, 0.2, cabMat, { r: 0.02, at: V(4.45, 0.98, ZF + 0.105) }); root.add(cabinet);
  const fixPts = [[3.52, 1.06], [3.78, 1.06], [3.52, 0.7], [3.78, 0.7], [4.24, 1.1], [4.66, 1.1]].map(([x, y]) => { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 16), M.orange);
    d.rotation.x = Math.PI / 2; d.position.set(x, y, ZF + 0.025); root.add(d); return d; });
  const tGey = at('S28_15', 'geysers'), tCab = at('S28_15', 'cabinets'), tFix = at('S28_15', 'fixings'), tBack = at('S28_16');
  add(geyser, tGey, 0.45, 0.5); add(cabinet, tCab, 0.45, 0.5);

  // ---------- 3 · PRINT: price per piece vs the whole wall (front of the framed bay) ----------
  const one = block(BT, BH, BL, MAT.brick, { r: 0.018, at: V(-8.4, BH / 2, 3.0) }); root.add(one);
  const pp = printText('PRICE PER PIECE', { size: 0.2, weight: 600, color: PP.label, spacing: 0.14 }); pp.position.set(-8.4, 0.005, 3.65); root.add(pp);
  const leftText = (s, x, z, o) => { const m = printText(s, o); m.position.set(x + m.userData.w / 2, 0.005, z); root.add(m); return m; };
  const wholeO = leftText('THE WHOLE WALL', -7.0, 2.3, { size: 0.34, weight: 600, align: 'left', spacing: 0.1, color: PP.orange });
  const wholeC = leftText('THE WHOLE WALL', -7.0, 2.3, { size: 0.34, weight: 600, align: 'left', spacing: 0.1, color: PAL.ink }); wholeC.position.y = 0.0045;
  const ROWS = [['mortar', 'MORTAR OR ADHESIVE'], ['labour', 'LABOUR'], ['speed', 'SPEED'], ['plaster', 'PLASTER'], ['wastage', 'WASTAGE']];
  const rowT = ROWS.map(([, s], i) => leftText(s, -6.75, 2.95 + i * 0.42, { size: 0.26, weight: 500, align: 'left', spacing: 0.12, color: PAL.ink }));
  const rowD = ROWS.map((_, i) => { const l = printLine(-7.0, 2.95 + i * 0.42, -6.82, 2.95 + i * 0.42, 0.05, PP.label, 0.999, 0.005); root.add(l); return l; });
  const ul = printLine(-7.0, 2.6, -3.9, 2.6, 0.03, PP.label, 0.999, 0.005); root.add(ul);
  const setOp = (m, a) => { m.visible = a > 0.003; m.material.opacity = a; };
  const tPiece = at('S28_16', 'piece'), tWhole = at('S28_17', 'whole');

  // ---------- 4 · PRINT: sample plan, what each wall needs to do (x 6.6 … 9.6, z 2.0 … 4.2) ----------
  const PLX = 8.1, PLZ = 3.1, PLW = 3.0, PLD = 2.2, gx = (g) => PLX - PLW / 2 + g * PLW, gz = (f) => PLZ - PLD / 2 + f * PLD;
  const R = { l: 0.14, r: 0.95, t: 0.1, b: 0.92, p: 0.6, bath: 0.45 };
  const plan = printPlane(PLW, PLD, (x, w, h) => { x.strokeStyle = 'rgba(238,243,250,0.85)'; x.lineWidth = 7; x.strokeRect(w * R.l, h * R.t, w * (R.r - R.l), h * (R.b - R.t));
    x.lineWidth = 4; x.beginPath(); x.moveTo(w * R.p, h * R.t); x.lineTo(w * R.p, h * R.b); x.moveTo(w * R.p, h * R.bath); x.lineTo(w * R.r, h * R.bath); x.stroke();
    x.strokeStyle = 'rgba(143,179,218,0.95)'; x.fillStyle = 'rgba(143,179,218,0.95)'; x.lineWidth = 3; const sx = w * 0.06, sy = h * 0.5, sr = h * 0.045;
    x.beginPath(); x.arc(sx, sy, sr, 0, 7); x.fill(); for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; x.beginPath(); x.moveTo(sx + Math.cos(a) * sr * 1.5, sy + Math.sin(a) * sr * 1.5); x.lineTo(sx + Math.cos(a) * sr * 2.2, sy + Math.sin(a) * sr * 2.2); x.stroke(); }
    const dx = w * 0.78, dy = h * 0.26; x.beginPath(); x.moveTo(dx, dy - h * 0.07); x.quadraticCurveTo(dx + h * 0.05, dy, dx, dy + h * 0.04); x.quadraticCurveTo(dx - h * 0.05, dy, dx, dy - h * 0.07); x.fill();
    x.font = `500 ${Math.round(h * 0.05)}px Plex`; x.fillText('SAMPLE PLAN', w * R.l, h * 0.985); }, { px: 200, y: 0.004 });
  plan.position.set(PLX, 0.004, PLZ); root.add(plan);
  const HL = [[gx(R.l), gz(R.t), gx(R.l), gz(R.b)], [gx(R.p), gz(R.bath), gx(R.r), gz(R.bath)], [gx(R.p), gz(R.bath), gx(R.p), gz(R.b)]]
    .map(([a, b, c, d]) => { const l = printLine(a, b, c, d, 0.13, PP.orange, 0.999, 0.006); root.add(l); return l; });
  const tWalls = [at('S28_19', 'outer'), at('S28_19', 'bathroom'), at('S28_19', 'partition')];

  // ---------- 5 · workmanship wall (x 6.4 … 9.8): stacked + leaning + open joints → staggered, level, filled ----------
  const WA = 6.4, WB = 9.8, WZ = ZW + 0.1;
  const wBase = span(WA - 0.1, WB + 0.1, 0, PB, WZ - 0.25, WZ + 0.25, MAT.plinthBase, 0.02); root.add(wBase);
  const ww = new THREE.Group(); root.add(ww);
  const wP = { a: WA, b: WB, y0: PB, L: BL, H: BH, J: BJ, T: BT, z: WZ, mat: MAT.brick };
  const even = [0, 2, 4].map((k) => courses(ww, { ...wP, k0: k, k1: k + 1 })[0]);
  const badOdd = [1, 3].map((k) => courses(ww, { ...wP, k0: k, k1: k + 1, stag: false })[0]);
  const lean = new THREE.Group(); const LPX = WB, LPY = PB + 5 * CP + BJ; lean.position.set(LPX, LPY, WZ); ww.add(lean);
  const badTop = courses(lean, { ...wP, k0: 5, k1: 6, stag: false })[0]; badTop.forEach((b) => b.position.sub(V(LPX, LPY, WZ)));
  const goodOdd = [1, 3, 5].map((k) => courses(ww, { ...wP, k0: k, k1: k + 1 })[0]);
  const extra = courses(ww, { ...wP, k0: 6, k1: 9 });
  const wCore = core(ww, WA, WB, PB, PB + 6 * CP, WZ, BT);
  const level = new THREE.Group(); level.position.set(8.1, PB + 6 * CP + 0.035, WZ); root.add(level);
  level.add(block(1.1, 0.07, 0.09, M.orange, { r: 0.012, at: V(0, 0, 0) }), block(0.16, 0.035, 0.02, vialMat, { r: 0.006, at: V(0, 0.005, 0.052) }));
  const loose = block(BT, BH, BL, MAT.brick, { r: 0.018, at: V(9.35, BH / 2, -0.95) }); root.add(loose);
  const tBad = at('S28_20'), tLevel = at('S28_21', 'level'), tStag = at('S28_22', 'staggered'), tFill = at('S28_22', 'filled'), tPrep = at('S28_23', 'prepared');
  const tRush = at('S28_24', 'rushing'), tRushOut = tl.end('S28_24') + 0.05;
  even.forEach((row, i) => row.forEach((bk, j) => add(bk, tBad + i * 2 * 0.2 + j * 0.03, 0.38, 0.5)));
  badOdd.forEach((row, i) => row.forEach((bk, j) => add(bk, tBad + (i * 2 + 1) * 0.2 + j * 0.03, 0.38, 0.5, tStag + i * 0.08)));
  badTop.forEach((bk, j) => add(bk, tBad + 5 * 0.2 + j * 0.03, 0.38, 0.5, tStag + 0.16));
  goodOdd.forEach((row, i) => row.forEach((bk, j) => add(bk, tStag + 0.4 + i * 0.12 + j * 0.03, 0.42, 0.55)));
  extra.forEach((row, i) => row.forEach((bk, j) => add(bk, tRush + i * 0.16 + j * 0.02, 0.32, 0.45, tRushOut + (2 - i) * 0.08)));
  add(level, tLevel, 0.5, 0.6, tRush - 0.35); add(loose, tPrep - 0.1, 0.45, 0.5);

  // ---------- update (pure in t) ----------
  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    root.visible = on;
    for (const s of sched) { const u = (tt - s.t) / s.dur; if (u <= 0) { s.o.visible = false; continue; } let lift = 0;
      if (s.t1 !== undefined) { const w = prog(tt, s.t1, 0.35); if (w >= 1) { s.o.visible = false; continue; } lift = 0.7 * ease(w); }
      s.o.visible = true; snap(s.o, Math.min(1, u), { drop: s.drop, settle: 0.02 }); if (lift) s.o.position.y += lift; }
    // frame: columns + beam pop at the start; cores grow with the courses; the orange block goes calm on "frame"
    { const u = prog(tt, from, 0.5); colsG.visible = u > 0; colsG.scale.set(1, Math.max(0.001, easeOut(u)), 1); }
    const fW = clamp01((tt - tW0) / (12 * DKW + 0.4)); cores.forEach((c) => growY(c, fW));
    oBlock.material = t < at('S28_2', 'frame') ? M.orange : MAT.brick;
    { const a = vis(tt, at('S28_2', 'frame') - 0.1, at('S28_3') + 0.4, 0.4, 0.5); arrows.visible = a > 0.01; arrowMats.forEach((m) => (m.opacity = a)); arrows.position.y = -((t * 0.55) % 0.3); }
    { const u = prog(tt, at('S28_26', 'over') - 0.41, 0.5); lintel.visible = u > 0; if (u > 0) snap(lintel, Math.min(1, u), { drop: 0.7, settle: 0.02 }); lintel.material = t < to ? M.orange : MAT.lintel; }
    // samples: plinths on "choice", units on their words
    plinths.forEach((p, i) => { const u = (tt - (at('S28_3', 'choice') + i * 0.12)) / 0.45; p.visible = u > 0; if (u > 0) snap(p, Math.min(1, u), { drop: 0.4, settle: 0.015 }); });
    const tU = [at('S28_5', 'bricks'), at('S28_5', 'concrete'), at('S28_5', 'AAC')];
    bricks.forEach((g, i) => { const u = (tt - tU[0] - i * 0.1) / 0.45; g.visible = u > 0; if (u > 0) snap(g, Math.min(1, u), { drop: 0.6, settle: 0.015 }); });
    [cblock, aac].forEach((b, i) => { const u = (tt - tU[i + 1]) / 0.5; b.visible = u > 0; if (u > 0) snap(b, Math.min(1, u), { drop: 0.7, settle: 0.02 }); });
    // panels: bases with the units, cores with the courses
    pBases.forEach((b, i) => { b.visible = tt >= pT[i][0] - 0.3; growY(pCores[i], clamp01((tt - pT[i][0]) / pT[i][1])); });
    // heavy items lift off on "fixings" (fixing points orange), back on the next line; points calm after
    { const lift = ease(prog(tt, tFix - 0.1, 0.5)) * (1 - ease(prog(tt, tBack, 0.6))); if (geyser.visible) geyser.position.z = geyser.userData.home.z + 0.45 * lift; if (cabinet.visible) cabinet.position.z = cabinet.userData.home.z + 0.45 * lift;
      const a = prog(tt, tFix + 0.1, 0.3); fixPts.forEach((d, i) => { d.visible = a > 0 || tt >= tBack; d.scale.setScalar(Math.max(0.001, tt >= tBack ? 1 : easeOut(clamp01(a * 1.4 - i * 0.08)))); d.material = tt < tBack ? M.orange : steelMat; }); }
    // compare print
    { const a = vis(tt, tPiece - 0.6, at('S28_18') + 0.3, 0.35, 0.5); one.visible = a > 0.02 || tt >= at('S28_18') + 0.8; setOp(pp, a);
      const w = vis(tt, tWhole - 0.1, at('S28_18') + 0.3, 0.35, 0.5); const hot = tt < at('S28_17', 'wastage') + 0.8;
      setOp(wholeO, hot ? w : 0); setOp(wholeC, hot ? 0 : w); setOp(ul, w * 0.8);
      ROWS.forEach(([wd], i) => { const r = vis(tt, at('S28_17', wd) - 0.05, at('S28_18') + 0.3, 0.3, 0.5); setOp(rowT[i], r); setOp(rowD[i], r); }); }
    // plan print: each wall orange in turn
    { const a = vis(tt, at('S28_18') - 0.2, at('S28_20') + 0.4, 0.4, 0.5); setOp(plan, a);
      HL.forEach((l, i) => setOp(l, a * vis(tt, tWalls[i], i < 2 ? tWalls[i + 1] : at('S28_19') + 7.2, 0.25, 0.25))); }
    // workmanship: the top course leans (not level, not plumb) until "level"; joints fill on "filled"
    { const fix = ease(prog(tt, tLevel - 0.1, 0.5)); lean.rotation.z = -0.07 * (1 - fix); lean.position.set(LPX, LPY + 0.03 * (1 - fix), WZ + 0.07 * (1 - fix)); }
    growY(wCore, ease(prog(tt, tFill, 0.7))); wBase.visible = tt >= tBad - 0.4;
  }

  // ---------- 2D: callouts on cue ----------
  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, P = (x, y, z) => V(X + x, y, z), proj = env.proj;
    const chipCol = (anchor, items, tEnd, { dx = 0, kind = 'label' } = {}) => { const q = proj(anchor); const n = items.length; const base = Math.max(q[1] - 70, 150 + (n - 1) * 54);
      items.forEach(([t0, s, k], i) => env.chip(s, q[0] + dx, base - (n - 1 - i) * 54, { a: vis(t, t0, tEnd, 0.3, 0.35), size: 24, kind: k || kind, align: 'center' })); };
    // frame
    L(P(-6.5, Y1 + 0.6, ZW + CS), { dx: 60, dy: -120 }, 'FRAME CARRIES THE LOAD', { side: 1, hot: true }, vis(t, at('S28_2', 'frame') + 0.3, at('S28_3') + 0.3, 0.3, 0.4));
    L(P(-5.1, 0.9, ZW + BT / 2), { dx: 140, dy: 190 }, 'WALLS: OWN WEIGHT', { side: 1, sub: 'AND THEY KEEP THE WEATHER OUT' }, vis(t, at('S28_2', 'own') + 0.2, at('S28_3') + 0.3, 0.3, 0.4));
    L(P(-4.0, 1.1, ZW + BT / 2), { dx: 90, dy: -150 }, 'WHICH WALLS CARRY LOAD?', { side: 1, color: COL.teal, sub: 'CONFIRM WITH YOUR ENGINEER' }, vis(t, at('S28_4', 'engineer'), at('S28_5') + 0.2, 0.3, 0.4));
    // the three samples (S28_5), orange ring as each is named
    const tU = [at('S28_5', 'bricks'), at('S28_5', 'concrete'), at('S28_5', 'AAC')];
    const sTop = [P(SX3[0], PY + BH, ZS), P(SX3[1], PY + CBH, ZS), P(SX3[2], PY + CBH, ZS)];
    [['RED CLAY BRICK', -1, { dx: -70, dy: -150 }], ['SOLID CONCRETE BLOCK', 1, { dx: 20, dy: -270 }], ['AAC BLOCK', 1, { dx: 90, dy: -110 }]].forEach(([s, side, d], i) => {
      env.ring(sTop[i], t, tU[i], COL.orange, 12, 90); L(sTop[i], d, s, { side, sub: i === 2 ? 'LIGHTWEIGHT · AERATED' : undefined }, vis(t, tU[i] + 0.35, at('S28_6'), 0.3, 0.35)); });
    env.ring(sTop[0], t, at('S28_6'), COL.orange, 12, 90); env.ring(sTop[1], t, at('S28_11'), COL.orange, 12, 90); env.ring(sTop[2], t, at('S28_13'), COL.orange, 12, 90);
    // brick panel chips
    chipCol(P(-1.0, PB + 7 * CP + 0.1, PZ), [[at('S28_6', 'familiar'), 'FAMILIAR'], [at('S28_7', 'masons'), 'MASONS KNOW THEM'], [at('S28_7', 'cut'), 'EASY TO CUT + FIX INTO'],
      [at('S28_8', 'heavy'), 'HEAVY'], [at('S28_8', 'kiln'), 'QUALITY VARIES BY KILN']], at('S28_9'));
    // site checks on the brick sample (red = faulty brick) + teal checks
    [['burnt', 1, 'UNEVEN BURN', { dx: -60, dy: -150 }, -1], ['size', 2, 'ODD SIZE', { dx: 10, dy: -200 }, 1], ['cracks', 3, 'CRACKED', { dx: 70, dy: -140 }, 1]].forEach(([w, bi, s, d, side]) => {
      const t0 = at('S28_9', w), a = vis(t, t0 + 0.2, at('S28_11'), 0.3, 0.35); if (a <= 0) return; const p = bricks[bi].position.clone().add(V(X, PY + BH + 0.02, 0)); const q = proj(p);
      env.cross(q[0], q[1] - 4, 14, a * ease(prog(t, t0 + 0.2, 0.3))); L(p, d, s, { side, color: COL.red }, a); });
    { const q = proj(P(SX3[0], PY, ZS + 0.6)); [['burnt', 'EVENLY BURNT'], ['size', 'SIMILAR IN SIZE'], ['cracks', 'FREE OF CRACKS']].forEach(([w, s], i) => {
      const a = vis(t, at('S28_9', w) + 0.1, at('S28_11'), 0.3, 0.35); const y = q[1] - 150 + i * 54; env.chip(s, q[0] + 300, y, { a, size: 24, kind: 'teal' }); env.tick(q[0] + 274, y, 12, a, COL.teal, 4); }); }
    L(P(SX3[0] + 0.54, PY + BH, ZS), { dx: 160, dy: -60 }, 'TEST A SAMPLE', { side: 1, color: COL.teal, sub: 'ASK YOUR ENGINEER HOW' }, vis(t, at('S28_10', 'test'), at('S28_11'), 0.3, 0.35));
    // block panel chips
    chipCol(P(1.5, PB + 3 * (CBH + BJ) + 0.1, PZ), [[at('S28_11', 'larger'), 'LARGER'], [at('S28_11', 'faster'), 'FASTER'], [at('S28_11', 'fewer'), 'FEWER JOINTS'],
      [at('S28_12', 'heavy'), 'HEAVY TOO'], [at('S28_12', 'maker'), 'DEPENDS ON THE MAKER']], at('S28_13'));
    // AAC panel chips + thin joint vs mortar joint
    chipCol(P(4.0, PB + 3 * (CBH + AJ) + 0.1, PZ), [[at('S28_13', 'lighter'), 'MUCH LIGHTER'], [at('S28_13', 'load'), 'CAN REDUCE THE LOAD'], [at('S28_14', 'masons'), 'MASONS WHO KNOW THEM']], at('S28_15'));
    { const a = vis(t, at('S28_14', 'adhesive') + 0.1, at('S28_15'), 0.3, 0.35); L(P(3.4, PB + CBH + AJ, PZ + CBT / 2), { dx: -40, dy: 170 }, 'THIN-JOINT ADHESIVE', { side: -1 }, a);
      L(P(-0.6, PB + 3 * CP, PZ + BT / 2), { dx: -60, dy: 190 }, 'REGULAR MORTAR', { side: -1 }, a); }
    // fixings
    L(P(3.65, 1.25, ZF + 0.2), { dx: -60, dy: -130 }, 'GEYSER', { side: -1 }, vis(t, tGey + 0.3, tFix, 0.3, 0.3));
    L(P(4.45, 1.2, ZF + 0.2), { dx: 60, dy: -130 }, 'CABINET', { side: 1 }, vis(t, tCab + 0.3, tFix, 0.3, 0.3));
    L(P(3.65, 1.06, ZF + 0.05), { dx: -80, dy: -150 }, 'FIXING POINTS', { side: -1, hot: true, sub: 'MAY NEED SPECIAL FIXINGS' }, vis(t, tFix + 0.35, tBack, 0.3, 0.35));
    { const a = vis(t, at('S28_15', 'early'), tBack + 0.4, 0.3, 0.4); const q = proj(P(4.45, 0.5, ZF)); env.chip('PLAN THEM EARLY', q[0] + 40, q[1] + 90, { a, size: 24, kind: 'teal' }); }
    // price per piece (red) vs the whole wall
    { const a = vis(t, tPiece + 0.1, at('S28_18'), 0.3, 0.4); if (a > 0) { const p = P(-8.4, BH + 0.05, 3.0), q = proj(p); env.cross(q[0], q[1], 22, a * ease(prog(t, tPiece + 0.1, 0.3)));
      L(p, { dx: 120, dy: 190 }, 'PRICE PER PIECE ALONE', { side: 1, color: COL.red }, a); } }
    // what each wall needs to do
    [[0, 'OUTER WALL', 'AFTERNOON SUN', [gx(R.l), gz(0.5)], { dx: -60, dy: -150 }, -1], [1, 'BATHROOM WALL', undefined, [gx(0.8), gz(R.bath)], { dx: 40, dy: -170 }, 1], [2, 'INSIDE PARTITION', undefined, [gx(R.p), gz(0.75)], { dx: 90, dy: -110 }, 1]]
      .forEach(([i, s, sub, [x, z], d, side]) => L(P(x, 0.01, z), d, s, { side, sub }, vis(t, tWalls[i] + 0.25, at('S28_20'), 0.3, 0.35)));
    { const a = vis(t, at('S28_19', 'same'), at('S28_20'), 0.3, 0.35); const q = proj(P(PLX, 0, PLZ + PLD / 2)); env.chip('MAY NOT NEED THE SAME THING', q[0], q[1] + 60, { a, size: 24, align: 'center' }); }
    // workmanship: red faults, then teal fixes on their words
    const wTop = PB + 6 * CP;
    [[P(9.1, wTop, WZ + BT / 2), { dx: 70, dy: -130 }, 'LEANING COURSE', 1, tBad + 1.3, tLevel], [P(7.05, PB + 3 * CP, WZ + BT / 2), { dx: -60, dy: -190 }, 'STACKED JOINTS', -1, tBad + 1.7, tStag],
      [P(7.75, PB + 2 * CP, WZ + BT / 2), { dx: -40, dy: 180 }, 'OPEN JOINTS', -1, tBad + 2.1, tFill]].forEach(([p, d, s, side, t0, t1]) => L(p, d, s, { side, color: COL.red }, vis(t, t0, t1 + 0.1, 0.3, 0.3)));
    L(P(8.1, wTop + 0.08, WZ), { dx: 80, dy: -120 }, 'LEVEL + PLUMB', { side: 1, color: COL.teal }, vis(t, tLevel + 0.45, tRush - 0.3, 0.3, 0.35));
    L(P(7.3, PB + 3 * CP, WZ + BT / 2), { dx: -60, dy: -170 }, 'STAGGERED + FULLY FILLED', { side: -1, color: COL.teal }, vis(t, tFill + 0.3, tRush - 0.3, 0.3, 0.35));
    L(P(9.35, BH, -0.95), { dx: 60, dy: 120 }, 'PREPARED THE RIGHT WAY', { side: 1, color: COL.teal, sub: 'ASK YOUR ENGINEER' }, vis(t, tPrep + 0.3, at('S28_25'), 0.3, 0.35));
    { const a = vis(t, tRush + 0.3, tRushOut + 0.3, 0.25, 0.3); if (a > 0) { const q = proj(P(8.1, wTop + 2.5 * CP, WZ + BT / 2)); env.cross(q[0], q[1], 22, a);
      L(P(9.6, wTop + 2.5 * CP, WZ + BT / 2), { dx: 70, dy: -90 }, 'TOO MUCH HEIGHT IN ONE DAY', { side: 1, color: COL.red }, a); } }
    { const a = vis(t, tRushOut + 0.2, at('S28_25') + 0.4, 0.3, 0.3); const q0 = proj(P(WA, wTop, WZ + BT / 2)), q1 = proj(P(WB, wTop, WZ + BT / 2));
      if (a > 0) { const c = env.ctx; c.save(); c.globalAlpha = a; c.strokeStyle = COL.teal; c.lineWidth = 3; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(q0[0] - 20, q0[1]); c.lineTo(q1[0] + 20, q1[1]); c.stroke(); c.restore(); env.tick(q1[0] + 44, q1[1], 14, a, COL.teal, 4); } }
    // openings + what sits over them
    L(P((WIN0 + WIN1) / 2, PH + KW * CP + 0.5, ZW + BT / 2), { dx: 130, dy: 175 }, 'WINDOW OPENING', { side: 1 }, vis(t, at('S28_25', 'openings'), to, 0.3, 0.3));
    L(P((WIN0 + WIN1) / 2, YL + 0.33, ZW), { dx: 90, dy: -120 }, 'WHAT SITS HERE?', { side: 1, hot: true, sub: 'NEXT: LINTELS' }, vis(t, at('S28_26', 'over') + 0.35, to, 0.3, 0.3));
  }

  // camera: each framing holds (slow push) until 1.3 s before the next move
  const holdKeys = (F) => { const out = []; F.forEach(([t, o], i) => { out.push(K(t, env.n, o)); const nx = F[i + 1];
    if (nx && nx[0] - t > 2.8) out.push(K(nx[0] - 1.3, env.n, Object.assign({}, o, { dist: o.dist - 0.5 }))); }); return out; };
  const FRAME = -6.5;
  return {
    from, to, update, draw,
    verbs: ['SNAP', 'TURN', 'PRINT'],
    keys: holdKeys([
      [from, { dx: FRAME, fy: 1.2, fz: -1.4, yaw: -22, pitch: 25, dist: 22, tx: 1250, ty: 600 }],
      [at('S28_2', 'frame'), { dx: FRAME, fy: 1.3, fz: -1.5, yaw: -22, pitch: 24, dist: 20, tx: 1250, ty: 600 }],
      [at('S28_3', 'choice'), { dx: -3.0, fy: 0.9, fz: -0.4, yaw: -24, pitch: 29, dist: 31, tx: 1190, ty: 590 }],
      [at('S28_5'), { dx: 1.5, fy: 0.6, fz: 0.6, yaw: -24, pitch: 30, dist: 22, tx: 1190, ty: 600 }],
      [at('S28_6'), { dx: -0.4, fy: 0.7, fz: -0.2, yaw: -14, pitch: 29, dist: 17, tx: 1250, ty: 620 }],
      [at('S28_9'), { dx: -0.8, fy: 0.3, fz: 2.2, yaw: -14, pitch: 50, dist: 12.5, tx: 1240, ty: 600 }],
      [at('S28_11'), { dx: 0.6, fy: 0.7, fz: -0.4, yaw: -14, pitch: 31, dist: 19, tx: 1250, ty: 580 }],
      [at('S28_13'), { dx: 3.4, fy: 0.7, fz: -0.6, yaw: -18, pitch: 31, dist: 17, tx: 1220, ty: 545 }],
      [at('S28_15'), { dx: 4.0, fy: 0.9, fz: -1.6, yaw: -16, pitch: 29, dist: 12.5, tx: 1230, ty: 560 }],
      [at('S28_16'), { dx: -6.6, fy: 0.0, fz: 3.2, yaw: -14, pitch: 56, dist: 15.5, tx: 1220, ty: 570 }],
      [at('S28_18'), { dx: 8.0, fy: 0.0, fz: 3.0, yaw: -12, pitch: 60, dist: 14, tx: 1240, ty: 560 }],
      [at('S28_20'), { dx: 8.1, fy: 0.8, fz: -1.2, yaw: -25, pitch: 24, dist: 14, tx: 1180, ty: 620 }],
      [at('S28_24'), { dx: 8.1, fy: 1.1, fz: -1.2, yaw: -25, pitch: 24, dist: 15.5, tx: 1180, ty: 620 }],
      [at('S28_25'), { dx: -5.0, fy: 1.4, fz: -1.6, yaw: -20, pitch: 22, dist: 18.5, tx: 1260, ty: 590 }],
      [Math.max(at('S28_26', 'over') + 1.3, to - 0.2), { dx: -5.0, fy: 1.5, fz: -1.6, yaw: -20, pitch: 22, dist: 17.5, tx: 1260, ty: 590 }],
    ]),
    heads: [
      [from, 'Walls fill the *gaps*.', 'Once the frame is up, the walls fill in.'],
      [at('S28_2'), 'The frame carries the *load*.', 'Many walls mainly carry their own weight and keep the weather out.'],
      [at('S28_3'), 'A real *choice* of wall.'],
      [at('S28_4'), 'Which walls carry *load*?', 'Confirm with your engineer how your house is designed.'],
      [at('S28_5'), 'Three common *options*.', 'Red clay bricks, solid concrete blocks and AAC blocks.'],
      [at('S28_6'), 'Red brick: *familiar*.', 'Easy to cut and fix into. Heavy, and quality varies by kiln.'],
      [at('S28_9'), 'Check the *bricks*.', 'Evenly burnt, similar in size, free of cracks.'],
      [at('S28_11'), 'Concrete block: *faster*.', 'Larger units, fewer joints. Heavy too; quality depends on the maker.'],
      [at('S28_13'), 'AAC block: *lighter*.', 'Usually thin-joint adhesive, and masons who know them.'],
      [at('S28_15'), 'Plan fixing *points* early.', 'Geysers, cabinets or grills may need special fixings.'],
      [at('S28_16'), 'Compare the whole *wall*.', 'Not price per piece: mortar or adhesive, labour, speed, plaster, wastage.'],
      [at('S28_18'), 'Each wall has a *job*.', 'Outer wall in the sun, bathroom wall, inside partition.'],
      [at('S28_20'), '*Workmanship* beats material.'],
      [at('S28_21'), 'Level and *plumb*.'],
      [at('S28_22'), 'Staggered and *filled*.'],
      [at('S28_23'), 'Prepared the *right* way.'],
      [at('S28_24'), "Don't rush the *height*.", 'No rushing too much height in one day.'],
      [at('S28_25'), 'Walls leave *openings*.', 'What sits over those openings matters.'],
    ],
    figs: [
      [from, 'Infill walls in a framed bay · not to scale'],
      [at('S28_5'), 'Three common wall units · unbranded samples · relative sizes only'],
      [at('S28_16'), 'The whole wall, not price per piece · no values'],
      [at('S28_18'), 'Sample plan · what each wall needs to do · not to scale'],
      [at('S28_20'), 'Workmanship: level, plumb, staggered, filled · not to scale'],
      [at('S28_25'), 'Window opening in the infill wall · not to scale'],
    ],
    notes: [
      [at('S28_2') + 0.6, at('S28_5'), '[FRAMED OR LOAD-BEARING? CONFIRM WITH YOUR ENGINEER]'],
      [at('S28_9'), at('S28_11'), '[BRICK CHECKS + SAMPLE TESTS: ASK YOUR ENGINEER]'],
      [at('S28_11'), at('S28_16'), '[WEIGHT, JOINTS, FIXINGS: CONFIRM WITH YOUR ENGINEER]'],
      [at('S28_23'), at('S28_25'), '[WETTING UNITS + HEIGHT PER DAY: CONFIRM WITH YOUR ENGINEER]'],
    ],
    words: ['gaps', 'frame', 'engineer', 'bricks', 'concrete', 'AAC', 'fixings', 'whole', 'workmanship', 'staggered', 'openings'],
  };
}
