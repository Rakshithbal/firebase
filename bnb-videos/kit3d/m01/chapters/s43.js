// S43 · Final payments and the papers to keep — lead verb UNFOLD (paper pop-up), support PRINT (the stage payment bar printed on
// the table) and TRAVEL (the papers ride back along the line into one file). Script: scripts/M01/part_9.md § S43. Station 43 at env.X.
// Beats (on the narrator's word via env.tl):
//   S43_1–3   a PRINTed stage bar in front of the track: earlier stages filled, the last stage locked by an orange padlock
//             ("strongest moment") · red: paid before the walk-through · red cross on THE CALENDAR, teal tick on THE WORK
//   S43_4–9   the sample AGREEMENT unfolds (orange edge) · FINAL STAGE? · printed dividers in the last cell: HELD BACK (until the
//             snag list is closed), DEFECT PERIOD (a smaller part after handover) · follow yours · teal: ask your advocate
//   S43_10–13 the BEFORE YOU PAY sheet unfolds; three teal ticks land on the narrator's words · the padlock opens and the last cell
//             fills up to the defect-period sliver (that part stays held)
//   S43_14–24 one strong file (box file, orange tab) · ten sample sheets UNFOLD one by one along the line, each takes the orange edge
//             while it is named: title documents, khata, property tax receipts, approved plan, completion / occupancy (teal: ask your
//             advocate + architect · names differ by local body), agreement, bills + receipts, warranty cards, services layout, photos
//   S43_25–28 the sheets fold flat and TRAVEL back into the file, the lid closes; a digital copy (orange) lifts off and slides to a
//             different place · papers filed, money settled
// After `to` the station keeps: the filled bar, agreement + checklist standing, the closed file and the digital copy (calm blue).
export default function (env) {
  const { THREE, V, tl, MAT, M, COL, PAL, PP, K, X, prog, vis } = env;
  const { span, block, unfoldSheet, sheetPoint, printPlane, printText, printLine, snap, ease, easeOut, clamp01, lerp } = env.kit;
  const at = (id, w, nth = 0) => (w ? tl.word(id, w, nth) : tl.start(id));
  const from = env.from, to = env.to, N = env.n;
  const root = new THREE.Group(); root.position.set(X, 0, 0); env.world.add(root);
  const D2R = Math.PI / 180;
  const std = (c, r = 0.8, x = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: r, metalness: 0 }, x));
  const ink = (a) => `rgba(21,21,21,${a})`;
  const grow = (o, u) => { o.visible = u > 0.001; o.scale.setScalar(Math.max(0.001, easeOut(clamp01(u)))); };
  const pop = (o, t, t0, dur = 0.5, drop = 0.8) => { const u = (t - t0) / dur; o.visible = u > 0; snap(o, Math.max(0, Math.min(1, u)), { drop, settle: 0.02 }); };
  const setAngle = (sheet, deg) => { sheet.userData.pivot.rotation.x = -(Math.PI / 2 - deg * D2R); const cs = sheet.children[sheet.children.length - 1]; if (cs && cs.material) cs.material.opacity = Math.sin(deg * D2R) * 0.9; };
  const setOp = (g, a) => { g.visible = a > 0.003; g.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = a; } }); };
  const calm = std('#D8C9A4', 0.5, { metalness: 0.3 });     // an orange edge goes brass once the next idea takes the orange

  // sample paper: title (auto-fit), rows (label + blank line), optional extra drawing, footer
  const doc = (title, rows, extra) => (x, w, h) => { x.fillStyle = '#FBFAF7'; x.fillRect(0, 0, w, h);
    let fs = Math.round(h * 0.085); x.font = `700 ${fs}px Plex`; while (x.measureText(title).width > w * 0.84 && fs > 10) { fs -= 1; x.font = `700 ${fs}px Plex`; }
    x.fillStyle = ink(0.88); x.fillText(title, w * 0.08, h * 0.13);
    x.fillStyle = ink(0.25); x.fillRect(w * 0.08, h * 0.17, w * 0.84, h * 0.006);
    rows.forEach((r, i) => { const y = h * (0.28 + i * 0.115); let f2 = Math.round(h * 0.046); x.font = `600 ${f2}px Plex`; while (x.measureText(r).width > w * 0.84 && f2 > 8) { f2 -= 1; x.font = `600 ${f2}px Plex`; }
      x.fillStyle = ink(0.62); x.fillText(r, w * 0.08, y); x.fillStyle = ink(0.17); x.fillRect(w * 0.08, y + h * 0.028, w * 0.84, h * 0.014); });
    if (extra) extra(x, w, h);
    let f3 = Math.round(h * 0.034); x.font = `500 ${f3}px Plex`; while (x.measureText('SAMPLE · NOT A REAL DOCUMENT').width > w * 0.86 && f3 > 7) { f3 -= 1; x.font = `500 ${f3}px Plex`; }
    x.fillStyle = ink(0.5); x.fillText('SAMPLE · NOT A REAL DOCUMENT', w * 0.08, h * 0.955); };
  // orange edge strip along the sheet's top edge (rides the pivot)
  const edge = (sheet) => { const m = new THREE.Mesh(new THREE.BoxGeometry(sheet.userData.w * 0.94, 0.07, 0.045), M.orange); m.position.set(0, sheet.userData.h + 0.035, -0.013); m.castShadow = true; sheet.userData.pivot.add(m); return m; };

  // ---------- layout (x offsets from X) ----------
  const ZB = -2.2;
  const P = { agree: -8.3, check: -6.0, file: -3.6 };
  const FZ = -1.75;                                          // the box file sits a little forward of the sheet row

  // ---- the stage payment bar (PRINT), front row, with the padlock on the last cell ----
  const BZ = 1.7, BX0 = -9.8, BW = 1.2, BH = 0.46, bx = (i) => BX0 + i * BW;
  const STAGES = ['FOOTINGS', 'PLINTH', 'SLAB', 'WALLS', 'FINAL'];
  const outline = (x0, x1, z, color, w = 0.025) => { const g = new THREE.Group(); g.add(printLine(x0, z - BH / 2, x1, z - BH / 2, w, color, 0.999, 0.004), printLine(x0, z + BH / 2, x1, z + BH / 2, w, color, 0.999, 0.004),
    printLine(x0, z - BH / 2, x0, z + BH / 2, w, color, 0.999, 0.004), printLine(x1, z - BH / 2, x1, z + BH / 2, w, color, 0.999, 0.004)); return g; };
  const bar = new THREE.Group(); for (let i = 0; i < 5; i++) bar.add(outline(bx(i) + 0.04, bx(i + 1) - 0.04, BZ, PAL.ink)); root.add(bar);
  const barLbl = STAGES.map((s, i) => { const t = printText(s, { size: 0.19, weight: 600, spacing: 0.12, color: PP.label }); t.position.set(bx(i) + BW / 2, 0.005, BZ + BH / 2 + 0.25); root.add(t); return t; });
  const pLbl = printText('PAID', { size: 0.17, weight: 600, spacing: 0.12, color: PP.label }); pLbl.position.set(BX0 - 0.45, 0.005, BZ); root.add(pLbl);
  const fillMat = MAT.budget[0];
  const fillCell = (x0, len) => { const g = new THREE.Group(); const b = block(len, 0.03, BH - 0.1, fillMat, { r: 0.01, at: V(len / 2, 0.017, 0) }); g.add(b); g.position.set(x0, 0, BZ); root.add(g); return g; };
  const fills = [0, 1, 2, 3].map((i) => fillCell(bx(i) + 0.07, BW - 0.14));
  // last cell: relative dividers only (no amounts): HELD BACK from 0.62, DEFECT PERIOD sliver from 0.84
  const LX0 = bx(4) + 0.07, LW = BW - 0.14, D1 = LX0 + LW * 0.62, D2 = LX0 + LW * 0.84;
  const divider = (x) => { const g = new THREE.Group(); for (let k = 0; k < 4; k++) { const z0 = BZ - BH / 2 + 0.04 + k * 0.11; g.add(printLine(x, z0, x, z0 + 0.06, 0.022, PP.label, 0.999, 0.0045)); } root.add(g); return g; };
  const div1 = divider(D1), div2 = divider(D2);
  const lastFill = fillCell(LX0, D2 - LX0 - 0.03);
  // padlock (orange while it is the idea): body + shackle (half torus) that lifts on unlock
  const lock = new THREE.Group(); lock.position.set(bx(4) + BW / 2, 0.03, BZ - 0.02); root.add(lock);
  const lockBody = block(0.44, 0.34, 0.18, M.orange, { r: 0.04, at: V(0, 0.17, 0) }); lockBody.castShadow = true; lock.add(lockBody);
  const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.035, 10, 28, Math.PI), std(PP.steel, 0.4, { metalness: 0.5 })); shackle.position.set(0, 0.34, 0); shackle.castShadow = true;
  const shG = new THREE.Group(); shG.add(shackle); lock.add(shG);
  const keyhole = block(0.05, 0.11, 0.01, std('#1B2433', 0.6), { r: 0.01, at: V(0, 0.15, 0.093) }); lock.add(keyhole);

  // ---- the agreement + BEFORE YOU PAY checklist (UNFOLD) ----
  const agree = unfoldSheet({ w: 1.5, h: 1.95, angle: 0, base: 0.45, px: 240, draw: doc('AGREEMENT', ['SCOPE OF WORK', 'STAGES OF WORK', 'FINAL STAGE', 'HELD BACK UNTIL', 'DEFECTS AFTER HANDOVER'], (x, w, h) => {
    x.fillStyle = ink(0.55); x.font = `500 ${Math.round(h * 0.038)}px Plex`; x.fillText('OWNER', w * 0.08, h * 0.87); x.fillText('CONTRACTOR', w * 0.55, h * 0.87);
    x.fillStyle = ink(0.3); x.fillRect(w * 0.08, h * 0.83, w * 0.33, h * 0.006); x.fillRect(w * 0.55, h * 0.83, w * 0.37, h * 0.006); }) });
  agree.position.set(P.agree, 0, ZB); root.add(agree); const agreeEdge = edge(agree);
  const CHK = ['SNAGS FIXED · WALKED AGAIN', 'BILL MATCHES AGREEMENT', 'EARLIER PAYMENTS + RECEIPTS'];
  const check = unfoldSheet({ w: 1.35, h: 1.7, angle: 0, base: 0.42, px: 240, draw: (x, w, h) => { doc('BEFORE YOU PAY', [])(x, w, h);
    CHK.forEach((s, i) => { const y = h * (0.34 + i * 0.2); x.strokeStyle = ink(0.7); x.lineWidth = 3; x.strokeRect(w * 0.08, y - h * 0.06, h * 0.08, h * 0.08);
      let f = Math.round(h * 0.04); x.font = `600 ${f}px Plex`; while (x.measureText(s).width > w * 0.66 && f > 8) { f -= 1; x.font = `600 ${f}px Plex`; }
      x.fillStyle = ink(0.65); x.fillText(s, w * 0.08 + h * 0.11, y - h * 0.012); x.fillStyle = ink(0.15); x.fillRect(w * 0.08 + h * 0.11, y + h * 0.02, w * 0.6, h * 0.012); }); } });
  check.position.set(P.check, 0, ZB); root.add(check); const checkEdge = edge(check);
  const boxPt = (i) => sheetPoint(check, 0.08 + (0.04 * 1.7) / 1.35, 1 - (0.34 + i * 0.2 - 0.02), 0.04);

  // ---- the box file: base, spine, sides, a lid hinged at the back, orange tab ----
  const fileMat = std('#CDB68A', 0.85);
  const fileG = new THREE.Group(); fileG.position.set(P.file, 0, FZ); root.add(fileG);
  const FW = 0.96, FD = 1.36, FH = 0.42;
  fileG.add(block(FW, 0.03, FD, fileMat, { r: 0.01, at: V(0, 0.015, 0) }), block(FW, FH, 0.03, fileMat, { r: 0.006, at: V(0, FH / 2, -FD / 2 + 0.015) }),
    block(0.03, FH * 0.55, FD, fileMat, { r: 0.006, at: V(-FW / 2 + 0.015, FH * 0.275, 0) }), block(0.03, FH * 0.55, FD, fileMat, { r: 0.006, at: V(FW / 2 - 0.015, FH * 0.275, 0) }));
  const lidPivot = new THREE.Group(); lidPivot.position.set(0, FH + 0.015, -FD / 2); fileG.add(lidPivot);
  lidPivot.add(block(FW + 0.02, 0.03, FD + 0.02, fileMat, { r: 0.01, at: V(0, 0, FD / 2 + 0.01) }));
  const fileTab = block(0.32, 0.035, 0.16, M.orange, { r: 0.006, at: V(0.2, 0.03, FD + 0.06) }); fileTab.castShadow = true; lidPivot.add(fileTab);
  const fileLbl = (() => { const p = printPlane(0.7, 0.26, (x, w, h) => { x.fillStyle = '#F3EFE6'; x.fillRect(0, 0, w, h); x.strokeStyle = ink(0.5); x.lineWidth = 3; x.strokeRect(3, 3, w - 6, h - 6);
    x.fillStyle = ink(0.8); x.font = `700 ${Math.round(h * 0.42)}px Plex`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('HOUSE FILE', w / 2, h * 0.54); }, { px: 220 });
    p.position.set(0, 0.018, FD / 2 + 0.01); lidPivot.add(p); return p; })();

  // ---- ten sample sheets along the line (UNFOLD), then filed (TRAVEL) ----
  const planDraw = (x, w, h) => { x.strokeStyle = ink(0.7); x.lineWidth = 3; const X0 = w * 0.12, Y0 = h * 0.4, W0 = w * 0.76, H0 = h * 0.42; x.strokeRect(X0, Y0, W0, H0);
    x.beginPath(); x.moveTo(X0 + W0 * 0.55, Y0); x.lineTo(X0 + W0 * 0.55, Y0 + H0 * 0.6); x.moveTo(X0, Y0 + H0 * 0.6); x.lineTo(X0 + W0, Y0 + H0 * 0.6); x.moveTo(X0 + W0 * 0.3, Y0 + H0 * 0.6); x.lineTo(X0 + W0 * 0.3, Y0 + H0); x.stroke(); };
  const servDraw = (x, w, h) => { const X0 = w * 0.12, Y0 = h * 0.45, W0 = w * 0.76, H0 = h * 0.38; x.strokeStyle = ink(0.35); x.lineWidth = 2; x.strokeRect(X0, Y0, W0, H0);
    x.strokeStyle = ink(0.75); x.lineWidth = 3; x.setLineDash([10, 7]); x.beginPath(); x.moveTo(X0 + 10, Y0 + 14); x.lineTo(X0 + W0 - 14, Y0 + 14); x.lineTo(X0 + W0 - 14, Y0 + H0 * 0.55); x.moveTo(X0 + W0 * 0.4, Y0 + 14); x.lineTo(X0 + W0 * 0.4, Y0 + H0 * 0.7); x.stroke();
    x.setLineDash([]); x.lineWidth = 5; x.beginPath(); x.moveTo(X0 + 16, Y0 + H0 - 12); x.lineTo(X0 + W0 * 0.7, Y0 + H0 - 12); x.lineTo(X0 + W0 * 0.7, Y0 + H0 * 0.35); x.stroke();
    x.font = `500 ${Math.round(h * 0.032)}px Plex`; x.fillStyle = ink(0.55); x.fillText('- - WIRES', X0, Y0 - h * 0.02); x.fillText('— PIPES', X0 + W0 * 0.5, Y0 - h * 0.02); };
  const photoDraw = (x, w, h) => { for (let k = 0; k < 4; k++) { const cx = w * (0.1 + (k % 2) * 0.42), cy = h * (0.3 + Math.floor(k / 2) * 0.3), fw = w * 0.38, fh = h * 0.25;
    x.fillStyle = ink(0.08); x.fillRect(cx, cy, fw, fh); x.strokeStyle = ink(0.55); x.lineWidth = 2; x.strokeRect(cx, cy, fw, fh);
    x.strokeStyle = ink(0.6); x.lineWidth = 3; x.beginPath(); // a column with bars / a wall with a pipe: simple line sketches
    if (k % 2 === 0) { x.moveTo(cx + fw * 0.35, cy + fh * 0.9); x.lineTo(cx + fw * 0.35, cy + fh * 0.15); x.moveTo(cx + fw * 0.6, cy + fh * 0.9); x.lineTo(cx + fw * 0.6, cy + fh * 0.15); }
    else { x.moveTo(cx + fw * 0.1, cy + fh * 0.55); x.lineTo(cx + fw * 0.9, cy + fh * 0.55); x.moveTo(cx + fw * 0.7, cy + fh * 0.55); x.lineTo(cx + fw * 0.7, cy + fh * 0.9); } x.stroke(); } };
  const DOCS = [
    ['TITLE DOCUMENTS', ['OWNER', 'PROPERTY', 'REGISTERED ON'], null, 'S43_16', 'title', 'TITLE DOCUMENTS', 'WHO OWNS THE LAND'],
    ['KHATA', ['PROPERTY', 'IN THE NAME OF', 'LOCAL BODY'], null, 'S43_16', 'khata', 'KHATA', 'THE PROPERTY RECORD'],
    ['PROPERTY TAX RECEIPT', ['YEAR', 'PROPERTY', 'PAID ON'], null, 'S43_16', 'tax', 'PROPERTY TAX RECEIPTS', 'EVERY YEAR'],
    ['APPROVED PLAN', [], planDraw, 'S43_17', 'approved', 'APPROVED BUILDING PLAN', null],
    ['COMPLETION / OCCUPANCY ?', ['WHICH PAPERS APPLY', 'HOW TO APPLY', 'ASK YOUR ADVOCATE'], null, 'S43_18', 'completion', 'COMPLETION / OCCUPANCY', 'NAMES DIFFER BY LOCAL BODY'],
    ['AGREEMENT', ['OWNER', 'CONTRACTOR', 'STAGES OF WORK'], null, 'S43_20', 'agreement', 'AGREEMENT', 'WITH THE CONTRACTOR'],
    ['BILLS + RECEIPTS', ['BILL', 'RECEIPT', 'PAYMENT RECORD'], null, 'S43_20', 'bill', 'BILLS + RECEIPTS', 'AND THE PAYMENT RECORD'],
    ['WARRANTY CARDS', ['PUMPS', 'FITTINGS', 'WIRES', 'TERMITE / WATERPROOFING'], null, 'S43_21', 'warranty', 'WARRANTY CARDS', 'PUMPS · FITTINGS · WIRES · TREATMENTS'],
    ['SERVICES LAYOUT', [], servDraw, 'S43_22', 'electrical', 'ELECTRICAL + PLUMBING LAYOUT', 'BEFORE ANYONE DRILLS A WALL'],
    ['BUILD PHOTOS', [], photoDraw, 'S43_23', 'photos', 'BUILD PHOTOS', 'WHAT IS INSIDE THE WALLS'],
  ];
  const SX0 = -1.8, SDX = 1.3, SW = 1.1, SH = 1.5, SB = 0.4;
  const sx = (i) => SX0 + i * SDX;
  const sheets = DOCS.map(([title, rows, extra], i) => { const s = unfoldSheet({ w: SW, h: SH, angle: 0, base: SB, px: 240, draw: doc(title, rows, extra) }); s.position.set(sx(i), 0, ZB); root.add(s); return s; });
  const sEdges = sheets.map(edge);
  const tDoc = DOCS.map((d) => at(d[3], d[4]));

  // ---- the digital copy: a flat printed card (orange while it is the idea, then calm blue) ----
  const copyDraw = (col) => (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(9,26,47,0.55)'; x.fillRect(w * 0.06, h * 0.1, w * 0.88, h * 0.8); x.strokeStyle = col; x.lineWidth = 7; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(w * 0.06, h * 0.2); x.lineTo(w * 0.36, h * 0.2); x.lineTo(w * 0.44, h * 0.1); x.lineTo(w * 0.94, h * 0.1); x.lineTo(w * 0.94, h * 0.9); x.lineTo(w * 0.06, h * 0.9); x.closePath(); x.stroke();
    x.lineWidth = 6; x.beginPath(); x.arc(w * 0.38, h * 0.52, w * 0.11, Math.PI * 0.9, Math.PI * 1.85); x.arc(w * 0.54, h * 0.46, w * 0.14, Math.PI * 1.1, Math.PI * 1.95); x.arc(w * 0.68, h * 0.56, w * 0.09, Math.PI * 1.4, Math.PI * 0.5); x.lineTo(w * 0.36, h * 0.65); x.arc(w * 0.36, h * 0.585, w * 0.065, Math.PI * 0.5, Math.PI * 1.3); x.stroke();
    x.fillStyle = col; x.font = `600 ${Math.round(h * 0.09)}px Plex`; x.textAlign = 'center'; x.fillText('DIGITAL COPY', w * 0.5, h * 0.82); };
  const copyO = printPlane(1.35, 1.6, copyDraw(PP.orange), { px: 200 }), copyB = printPlane(1.35, 1.6, copyDraw(PP.label), { px: 200 });
  const copyG = new THREE.Group(); copyG.add(copyO, copyB); copyB.position.y = 0.0006; root.add(copyG);
  [copyO, copyB].forEach((m) => { m.material.transparent = true; m.material.opacity = 0; });
  const CPX = -1.0, CPZ = 2.6;                              // the copy's own place: front row, apart from the paper file

  // ---------- times ----------
  const T = {
    strong: at('S43_1', 'strongest'), harder: at('S43_2', 'harder'), work: at('S43_3', 'work'), cal: at('S43_3', 'calendar'),
    agree: at('S43_4', 'agreement'), final: at('S43_5', 'final'), hold: at('S43_6', 'hold'), snag: at('S43_6', 'snag'), small: at('S43_7', 'smaller'),
    follow: at('S43_8', 'follow'), adv: at('S43_9', 'advocate'), check: at('S43_10', 'check'),
    c1: at('S43_11', 'fixed'), c2: at('S43_12', 'matches'), c3: at('S43_13', 'receipts'),
    papers: at('S43_14', 'papers'), file: at('S43_15', 'file'), adv2: at('S43_18', 'advocate'), local: at('S43_19', 'local'),
    inside: at('S43_24', 'inside'), paper: at('S43_25', 'paper'), digital: at('S43_25', 'digital'), apart: at('S43_26', 'different'),
    settled: at('S43_27'), rain: at('S43_28'),
  };
  T.unlock = T.c3 + 0.45; T.pay = T.unlock + 0.55;
  const tFile0 = T.paper - 0.25, STG = 0.08, FOLD = 0.4, TRV = 0.9;
  T.lid = tFile0 + 9 * STG + FOLD + TRV + 0.05; T.copy = Math.max(T.digital, T.lid + 0.5); T.move = Math.max(T.apart, T.copy + 0.8);

  function update(t) {
    const on = t >= from, tt = on ? t : -1e9;
    // bar: printed at the start, earlier stages filled (paid), the last one locked
    { const a = on ? ease(prog(t, from + 0.1, 0.6)) : 0; setOp(bar, a); setOp(pLbl, a); barLbl.forEach((l) => setOp(l, a)); }
    fills.forEach((g, i) => { const u = ease(prog(tt, from + 0.5 + i * 0.15, 0.45)); g.visible = u > 0.001; g.scale.set(Math.max(0.001, u), 1, 1); });
    setOp(div1, on ? ease(prog(t, T.hold, 0.5)) : 0); setOp(div2, on ? ease(prog(t, T.small, 0.5)) : 0);
    { const u = ease(prog(tt, T.pay, 0.6)); lastFill.visible = u > 0.001; lastFill.scale.set(Math.max(0.001, u), 1, 1); }
    // padlock: snaps on at the start, orange while it is the idea; opens after the third check, then sinks away
    { const u = prog(tt, from + 0.9, 0.5), d = ease(prog(t, T.unlock + 0.5, 0.5)); lock.visible = on && u > 0 && d < 0.999 && t < to; snap(lock, Math.min(1, u), { drop: 0.7, settle: 0.02 }); lock.scale.set(1, Math.max(0.001, 1 - d), 1);
      lockBody.material = t < T.agree ? M.orange : calm; const o = ease(prog(t, T.unlock, 0.35)); shG.position.y = 0.12 * o; shG.rotation.y = 1.4 * ease(prog(t, T.unlock + 0.2, 0.3)); }
    // agreement
    grow(agree, prog(tt, T.agree - 0.35, 0.35)); setAngle(agree, 80 * ease(prog(tt, T.agree, 0.9)));
    agreeEdge.visible = t >= T.agree; agreeEdge.material = t < T.check ? M.orange : calm;
    // checklist
    grow(check, prog(tt, T.check - 0.35, 0.35)); setAngle(check, 78 * ease(prog(tt, T.check, 0.85)));
    checkEdge.visible = t >= T.check; checkEdge.material = t < T.papers ? M.orange : calm;
    // box file: snaps in on "file", lid open (standing back) until the papers are in, then closes
    pop(fileG, tt, T.file - 0.1, 0.55, 0.9);
    lidPivot.rotation.x = -105 * D2R * (1 - ease(prog(t, T.lid, 0.55)));
    fileTab.material = t < tDoc[0] ? M.orange : calm;
    // sheets: unfold on their word (orange edge while named), then fold flat and travel into the file, stacked
    sheets.forEach((s, i) => { const g = prog(tt, tDoc[i] - 0.35, 0.35); const tf = tFile0 + i * STG;
      const f = ease(prog(t, tf, FOLD)), u = ease(prog(t, tf + FOLD, TRV)); const sc = Math.max(0.001, easeOut(clamp01(g))) * lerp(1, 0.6, u);
      s.visible = g > 0.001; s.scale.setScalar(sc);
      const tz = FZ - ((SB - SH) / 2) * 0.6;                 // centre the flat footprint (hinge base +z, paper −z) on the file
      s.position.set(lerp(sx(i), P.file, u), Math.sin(Math.PI * u) * 1.3 + u * (0.045 + i * 0.03), lerp(ZB, tz, u));
      setAngle(s, 78 * ease(prog(tt, tDoc[i], 0.85)) * (1 - f));
      sEdges[i].visible = t >= tDoc[i] && f < 0.5; const tEnd = i < 9 ? tDoc[i + 1] : T.paper - 0.3; sEdges[i].material = t < tEnd ? M.orange : calm; });
    // digital copy: lifts off the closed file (orange), slides to its own place, turns calm blue once settled
    { const a = on ? ease(prog(t, T.copy, 0.5)) : 0; const m = ease(prog(t, T.move, 1.1)); const blue = ease(prog(t, T.settled, 0.6));
      copyO.material.opacity = a * (1 - blue); copyB.material.opacity = a * blue; copyO.visible = copyO.material.opacity > 0.003; copyB.visible = copyB.material.opacity > 0.003;
      copyG.position.set(lerp(P.file, CPX, m), lerp(FH + 0.12 + 0.25 * a, 0.004, m) + Math.sin(Math.PI * m) * 0.5, lerp(FZ, CPZ, m)); }
  }

  function draw(t) {
    if (t < from - 0.2 || t > to + 0.3) return;
    const L = env.leader, ctx = env.ctx;
    const lockP = V(X + bx(4) + BW / 2, 0.55, BZ - 0.02);
    // the last payment: strongest moment (the padlock is the idea)
    L(lockP, { dx: 60, dy: -150 }, 'LAST PAYMENT', { side: 1, sub: 'YOUR STRONGEST MOMENT' }, vis(t, T.strong - 0.2, T.harder - 0.3, 0.3, 0.35));
    // red beat: paid before the walk-through
    { const a = vis(t, T.harder - 0.1, T.work - 0.2, 0.3, 0.35); if (a > 0) { const q = env.proj(V(X + bx(4) + BW / 2, 0.04, BZ)); env.cross(q[0], q[1] + 4, 16, a * ease(prog(t, T.harder + 0.2, 0.3)));
      L(V(X + bx(4) + BW * 0.8, 0.04, BZ + 0.1), [1110, 300], 'PAID BEFORE THE WALK-THROUGH', { side: 1, color: COL.red, sub: 'MUCH HARDER TO GET THINGS FIXED' }, a); } }
    // tie it to the work (teal), not to the calendar (red)
    { const q = env.proj(V(X + bx(4) + BW, 0.3, BZ)); const aW = vis(t, T.work, T.agree, 0.3, 0.4), aC = vis(t, T.cal, T.agree, 0.3, 0.4);
      const ww = env.chip('THE WORK', q[0] + 80, q[1] - 120, { kind: 'teal', a: aW, size: 24 }); env.tick(q[0] + 80 + ww + 30, q[1] - 120, 16, ease(prog(t, T.work + 0.2, 0.4)) * aW, COL.teal, 4);
      const wc = env.chip('THE CALENDAR', q[0] + 80, q[1] - 56, { kind: 'red', a: aC, size: 24 }); env.cross(q[0] + 80 + wc + 30, q[1] - 56, 13, ease(prog(t, T.cal + 0.2, 0.3)) * aC); }
    // agreement: what does it say about the final stage?
    L(sheetPoint(agree, 0.5, 1.0, 0.05), { dx: 50, dy: -100 }, 'YOUR AGREEMENT', { side: 1 }, vis(t, T.agree + 0.5, T.final - 0.1, 0.3, 0.3));
    L(sheetPoint(agree, 0.85, 0.47, 0.05), { dx: 130, dy: -60 }, 'FINAL STAGE?', { side: 1, sub: 'WHAT DOES IT SAY?' }, vis(t, T.final, T.hold - 0.1, 0.3, 0.3));
    // held back + defect period (printed dividers in the last cell)
    L(V(X + (D1 + D2) / 2 - 0.08, 0.04, BZ - BH / 2), { dx: 40, dy: -190 }, 'HELD BACK', { side: 1, sub: 'UNTIL THE SNAG LIST IS CLOSED' }, vis(t, T.hold + 0.3, T.check, 0.3, 0.4));
    L(V(X + (D2 + LX0 + LW) / 2, 0.04, BZ + BH / 2), { dx: 70, dy: 70 }, 'DEFECT PERIOD', { side: 1, sub: 'SOME KEEP A SMALLER PART AFTER HANDOVER' }, vis(t, T.small + 0.3, T.check, 0.3, 0.4));
    // snag list closed: a chip by the padlock, label until the snags are fixed, then teal
    { const q = env.proj(lockP); const a = vis(t, T.snag, T.pay + 0.8, 0.3, 0.4); env.chip('SNAG LIST CLOSED', q[0] - 60, q[1] - 70, { kind: t < T.c1 + 0.2 ? 'label' : 'teal', a, size: 24, align: 'right' }); }
    // follow yours · says nothing? ask your advocate (teal)
    L(sheetPoint(agree, 0.5, 1.0, 0.05), { dx: 50, dy: -100 }, 'WHATEVER IT SAYS', { side: 1, sub: 'FOLLOW IT' }, vis(t, T.follow, T.adv - 0.1, 0.3, 0.3));
    { const a = vis(t, T.adv, T.check, 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(agree, 0.75, 0.62, 0.05)); env.ring(q, t, T.adv, COL.teal, 10, 70);
      L(sheetPoint(agree, 0.5, 1.0, 0.05), { dx: 60, dy: -100 }, 'SAYS NOTHING? ASK YOUR ADVOCATE', { side: 1, color: COL.teal, sub: 'BEFORE YOU SIGN THE NEXT AGREEMENT' }, a); } }
    // before you pay: three checks, teal ticks on the words
    { const a = vis(t, T.check + 0.4, T.papers + 0.3, 0.3, 0.4); L(sheetPoint(check, 0.5, 1.0, 0.05), { dx: -40, dy: -95 }, 'BEFORE YOU PAY', { side: -1, sub: 'CHECK THREE THINGS' }, a * (1 - ease(prog(t, T.c1 - 0.3, 0.3)))); }
    const CL = [['SNAG ITEMS FIXED', 'AND THE HOUSE WALKED AGAIN'], ['FINAL BILL MATCHES THE AGREEMENT', 'PLUS ONLY EXTRAS APPROVED IN WRITING'], ['EARLIER PAYMENTS SHOWN', 'WITH RECEIPTS']];
    [T.c1, T.c2, T.c3].forEach((t0, i) => { const a = vis(t, t0 - 0.1, T.papers + 0.3, 0.25, 0.4); if (a <= 0) return; const q = env.proj(boxPt(i));
      env.tick(q[0], q[1], 14, ease(prog(t, t0, 0.45)) * a, COL.teal, 4); L(boxPt(i), [1230, 300 + i * 120], CL[i][0], { side: 1, num: i + 1, sub: CL[i][1] }, a * ease(prog(t, t0 + 0.2, 0.3))); });
    // unlock → the last payment, tied to the work (teal)
    { const a = vis(t, T.unlock, T.file, 0.2, 0.4); if (a > 0) { const q = env.proj(V(X + (LX0 + D2) / 2, 0.05, BZ)); env.ring(q, t, T.unlock, COL.teal, 10, 70); env.tick(q[0], q[1] - 30, 18, ease(prog(t, T.pay + 0.3, 0.4)) * a, COL.teal, 5); } }
    // one strong file
    L(V(X + P.file, FH + 0.1, FZ + 0.3), { dx: -50, dy: -140 }, 'ONE STRONG FILE', { side: -1, sub: 'IT STAYS WITH THE HOUSE' }, vis(t, T.file + 0.4, tDoc[0] - 0.1, 0.3, 0.35));
    // each paper, named
    DOCS.forEach((d, i) => { const t1 = i < 9 ? tDoc[i + 1] : T.paper - 0.3; const a = vis(t, tDoc[i] + 0.45, t1, 0.3, 0.3); if (a <= 0) return;
      const side = i === 9 ? -1 : 1; L(sheetPoint(sheets[i], 0.5, 1.0, 0.05), { dx: side * 50, dy: -95 - (i % 2) * 30 }, d[5], d[6] ? { side, sub: d[6] } : { side }, a); });
    // completion / occupancy: ask your advocate and architect (teal) · names and rules differ
    { const a = vis(t, T.adv2, tDoc[5], 0.3, 0.4); if (a > 0) { const q = env.proj(sheetPoint(sheets[4], 0.5, 0.5, 0.05)); env.ring(q, t, T.adv2, COL.teal, 10, 70);
      L(sheetPoint(sheets[4], 0.9, 0.55, 0.05), { dx: 120, dy: 40 }, 'ASK YOUR ADVOCATE + ARCHITECT', { side: 1, color: COL.teal, sub: 'WHICH PAPERS APPLY · HOW TO APPLY' }, a);
      env.chip('NAMES + RULES DIFFER BY LOCAL BODY', q[0] + 130, q[1] + 140, { a: a * ease(prog(t, T.local - 0.2, 0.4)), size: 24 }); } }
    // filed: paper file + digital copy, stored apart
    { const a = vis(t, T.lid + 0.3, T.rain, 0.3, 0.4); L(V(X + P.file, FH + 0.05, FZ), { dx: -50, dy: -140 }, 'ONE PAPER FILE', { side: -1, sub: t > T.apart ? 'KEPT IN ONE PLACE' : null }, a); }
    { const a = vis(t, T.copy + 0.4, T.rain, 0.3, 0.4); L(copyG.position.clone().add(V(X + 0.3, 0.02, 0)), { dx: 90, dy: -110 }, 'ONE DIGITAL COPY', { side: 1, sub: t > T.apart ? 'STORED SOMEWHERE ELSE' : null }, a); }
    // papers filed, money settled
    { const a = vis(t, T.settled, to, 0.3, 0.4); if (a > 0) { const q1 = env.proj(V(X + P.file, FH + 0.1, FZ)), q2 = env.proj(V(X + (LX0 + D2) / 2, 0.05, BZ));
      env.tick(q1[0], q1[1] - 30, 18, ease(prog(t, T.settled + 0.1, 0.45)) * a, COL.teal, 5); env.tick(q2[0], q2[1] - 30, 18, ease(prog(t, T.settled + 0.5, 0.45)) * a, COL.teal, 5); } }
  }

  const wideK = (t, o = {}) => K(t, N, Object.assign({ dx: 0.4, fy: 0.6, fz: -0.4, yaw: -22, pitch: 32, dist: 38, tx: 1200, ty: 580 }, o));
  const docK = (t, dx, o = {}) => K(t, N, Object.assign({ dx, fy: 0.85, fz: ZB + 0.5, yaw: -26, pitch: 25, dist: 17.5, tx: 1180, ty: 570 }, o));
  const barK = (t, o = {}) => K(t, N, Object.assign({ dx: bx(3), fy: 0.3, fz: BZ - 0.6, yaw: -22, pitch: 40, dist: 17, tx: 1150, ty: 560 }, o));
  return {
    from, to, update, draw,
    verbs: ['UNFOLD', 'PRINT', 'TRAVEL'],
    keys: [
      wideK(from, { dx: -6.4, fz: 0.0, pitch: 36, dist: 24 }),
      barK(at('S43_1')),
      barK(at('S43_3'), { dist: 16.5 }),
      docK(T.agree - 0.3, P.agree + 0.3, { dist: 17 }),
      K(T.hold - 0.2, N, { dx: -6.9, fy: 0.5, fz: -0.2, yaw: -22, pitch: 35, dist: 21, tx: 1160, ty: 580 }),
      K(T.adv - 0.2, N, { dx: -7.2, fy: 0.6, fz: -0.5, yaw: -23, pitch: 32, dist: 20, tx: 1150, ty: 590 }),
      docK(T.check - 0.3, P.check, { dist: 16 }),
      barK(T.c3 + 0.1, { dx: bx(4) - 0.4, dist: 18 }),
      wideK(T.papers - 0.2, { dx: 2.6, fz: -1.4, pitch: 30, dist: 31 }),
      docK(T.file - 0.2, P.file + 0.2, { fy: 0.5, fz: FZ + 0.4, pitch: 29, dist: 15.5 }),
      docK(tDoc[0] - 0.3, sx(1), { dist: 18 }),
      docK(tDoc[3] - 0.3, sx(3), { dist: 17.5 }),
      docK(tDoc[4] - 0.3, sx(4) + 0.4, { dist: 17.5 }),
      docK(tDoc[5] - 0.3, (sx(5) + sx(6)) / 2, { dist: 18 }),
      docK(tDoc[7] - 0.3, sx(7), { dist: 17.5 }),
      docK(tDoc[8] - 0.3, sx(8), { dist: 17.5 }),
      docK(tDoc[9] - 0.3, sx(9) - 0.4, { dist: 17.5 }),
      wideK(T.paper - 0.4, { dx: 3.0, fz: -1.2, pitch: 31, dist: 32 }),
      K(T.apart - 0.3, N, { dx: -2.4, fy: 0.4, fz: 0.4, yaw: -22, pitch: 36, dist: 19, tx: 1160, ty: 580 }),
      wideK(T.settled, { dx: -3.2, fz: 0.2, pitch: 35, dist: 26, tx: 1180 }),
      wideK(T.rain, { dx: -2.6, fz: 0.0, pitch: 33, dist: 29, tx: 1180 }),
      wideK(Math.max(T.rain + 1.3, to - 1.3), { dx: -2.4, fz: 0.0, pitch: 33, dist: 28.5, tx: 1180 }),   // hold, so the glide to station 44 happens in the gap
    ],
    heads: [
      [from, 'The last *payment*.', 'It is your strongest moment.'],
      [at('S43_2'), 'Once paid, fixes get *harder*.'],
      [at('S43_3'), 'Tie it to the *work*.', 'Not to the calendar.'],
      [at('S43_4'), 'Back to your *agreement*.', 'What does it say about the final stage?'],
      [at('S43_6'), 'Part is held *back*.', 'Often until the snag list is closed. Some keep a smaller part for defects.'],
      [at('S43_8'), 'Whatever it says, *follow* it.', 'If it says nothing, ask your advocate before the next agreement.'],
      [at('S43_10'), 'Before you pay, *check*.', 'Snags fixed, the bill matches, every payment has a receipt.'],
      [at('S43_14'), 'Then collect the *papers*.', 'One strong file that stays with the house.'],
      [at('S43_16'), 'The land and the *plan*.', 'Title documents, khata, property tax receipts, the approved plan.'],
      [at('S43_18'), 'Ask which papers *apply*.', 'Completion or occupancy papers: names and rules differ by local body.'],
      [at('S43_20'), 'The papers of the *build*.', 'Agreement, bills and receipts, payment record, warranty cards.'],
      [at('S43_22'), 'Know what is *inside*.', 'The services layout and your build photos show where pipes and wires run.'],
      [at('S43_25'), 'One file, one *copy*.', 'Paper and digital, stored in different places.'],
      [at('S43_27'), 'Papers filed, money *settled*.', 'Next: the first real test, the rain.'],
    ],
    figs: [
      [from, 'Station 43 · the last payment, tied to the work · demo bar, no amounts · not to scale'],
      [at('S43_4'), 'The agreement and three checks · sample documents only'],
      [at('S43_14'), 'The papers that stay with the house · sample documents only'],
      [at('S43_25'), 'One paper file, one digital copy · not to scale'],
    ],
    notes: [
      [T.hold, T.check, '[HOLD-BACK + DEFECT PERIOD: CONFIRM WITH AN ADVOCATE]'],
      [T.papers, at('S43_18'), '[PAPERS TO KEEP: CONFIRM WITH AN ADVOCATE]'],
      [at('S43_18'), at('S43_20'), '[COMPLETION / OCCUPANCY: ASK YOUR ADVOCATE + LOCAL BODY]'],
      [at('S43_20'), T.settled, '[PAPERS TO KEEP: CONFIRM WITH AN ADVOCATE]'],
    ],
    words: ['payment', 'work', 'agreement', 'advocate', 'check', 'papers', 'file', 'khata', 'copy'],
  };
}
