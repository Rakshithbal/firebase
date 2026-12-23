// Y02 chapter 5 — Planning for later (S5_1…S5_6).
// Ghost future storey + terrace planters on the roof (S5_2), conduits glowing in the walls (S5_3), tank + solar on the roof (S5_4),
// a "keep the drawings" card (S5_5), then a checklist (S5_6). Held framings, slow pushes; street kept low so the roof reads.
export default function (env) {
  const { THREE, U, HOLD, tl, house, ov, W, O, ctx, BRAND, INK } = env;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const L = (id) => tl.start(id), Lw = (id, w) => tl.word(id, w);
  const tGhost = Lw('S5_2', 'roof'), tTerr = Lw('S5_2', 'terrace'), tCond = Lw('S5_3', 'conduits'), tTank = Lw('S5_4', 'tank'), tSolar = Lw('S5_4', 'solar');
  const tDraw = Lw('S5_5', 'drawings'), tList = L('S5_6');
  const ROOF = 15.4;   // top of the first-floor walls (storey 10 ft + wall 5.2 ft)

  // ---- 3D: ghost future room (slab at roof level, dashed box above), terrace planters, conduits, tank, solar
  const ghost = ov.ghostStorey([2, 5, 28, 37], ROOF);
  const M = (c, extra = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55 }, extra));
  const pop = [];   // { g, t0 } items that pop in with backOut
  const addPop = (g, t0) => { g.visible = false; house.root.add(g); pop.push({ g, t0 }); return g; };
  [6, 12, 18, 24].forEach((x, i) => { const g = new THREE.Group(); g.position.copy(W(x, 6.2, ROOF + 0.2));
    const box = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.9, 1.4), M('#B8916E')); box.position.y = 0.45; box.castShadow = true; g.add(box);
    const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 0), M('#8FA35A')); leaf.position.y = 1.5; leaf.castShadow = true; g.add(leaf);
    addPop(g, tTerr + i * 0.12); });
  const tank = new THREE.Group(); tank.position.copy(W(23, 31, ROOF + 0.2));
  { const c = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 1.7, 3.4, 24), M('#3A4048', { roughness: 0.4 })); c.position.y = 2.1; c.castShadow = true; tank.add(c);
    const st = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.4, 3.6), M('#8C7A66')); st.position.y = 0.2; tank.add(st); }
  addPop(tank, tTank);
  const solar = [[9, 28], [15, 28]].map(([x, y], i) => { const g = new THREE.Group(); g.position.copy(W(x, y, ROOF + 0.2));
    const p = new THREE.Mesh(new THREE.BoxGeometry(5, 0.25, 3.2), M('#2C3A4A', { roughness: 0.25, metalness: 0.3 })); p.rotation.x = -0.45; p.position.y = 1.3; p.castShadow = true; g.add(p);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.4, 0.25), M('#6E6458')); leg.position.set(0, 0.7, 1); g.add(leg);
    return addPop(g, tSolar + i * 0.15); });
  const cond = [
    ov.pipe([[2.9, 6, 4.4], [2.9, 36, 4.4]], BRAND.orange, 0.22),          // ground floor, left wall
    ov.pipe([[16.8, 27.8, 0.6], [16.8, 27.8, 14.6]], BRAND.orange, 0.22),  // riser beside the stacked toilets
    ov.pipe([[2.9, 6, 14.6], [2.9, 36, 14.6]], BRAND.orange, 0.22),       // first floor, left wall
    ov.pipe([[2.9, 36.2, 14.6], [27.2, 36.2, 14.6]], BRAND.orange, 0.22),  // first floor, back wall
  ];

  // ---- camera: roof-reading framings, slow pushes (lower pitch = more top-down)
  const A = { s: 13.5, yaw: -0.85, pitch: 0.80, tx: 1120, ty: 640 }, A2 = { s: 14, yaw: -0.9, pitch: 0.80, tx: 1120, ty: 640 };
  const B = { s: 16.5, yaw: -1.05, pitch: 0.88, tx: 1180, ty: 560 }, B2 = { s: 17, yaw: -1.08, pitch: 0.88, tx: 1180, ty: 560 };
  const R = { s: 15, yaw: -0.8, pitch: 0.70, tx: 1180, ty: 660 }, R2 = { s: 15.5, yaw: -0.83, pitch: 0.70, tx: 1180, ty: 660 };
  const C = { s: 13.5, yaw: -0.75, pitch: 0.82, tx: 1260, ty: 600 }, C2 = { s: 14, yaw: -0.72, pitch: 0.82, tx: 1260, ty: 600 };
  const keys = [HOLD(from + 1.0, A), HOLD(tCond - 0.3, A2), HOLD(tCond + 0.9, B), HOLD(tTank - 0.4, B2), HOLD(tTank + 0.8, R), HOLD(tDraw - 0.6, R2), HOLD(tDraw + 0.6, C), HOLD(to, C2)];

  const prog = U.prog, on = (t) => t >= from && t < to;
  function update(t) {
    const a = on(t);
    if (!a) { ghost.set(0); cond.forEach((c) => c.set(0)); pop.forEach((p) => (p.g.visible = false)); return; }
    env.setCity(0.3);   // street low for the whole chapter
    const fade = 1 - prog(t, to - 0.6, to);
    ghost.set(prog(t, tGhost - 0.1, tGhost + 0.7) * fade * (1 - 0.6 * U.bump(t, tCond + 1.6, 2.4)));
    cond.forEach((c, i) => c.set(prog(t, tCond - 0.1 + i * 0.25, tCond + 0.9 + i * 0.25) * fade, 1.2 + 0.8 * U.bump(t, tCond + 1.2, 0.8)));
    pop.forEach((p) => { const k = prog(t, p.t0, p.t0 + 0.45) * fade; p.g.visible = k > 0.01; p.g.scale.setScalar(Math.max(0.001, U.backOut(k))); });
  }

  // ---- 2D
  function tag(s, p, t, t0, t1, bg = env.DEEP) { const a = prog(t, t0, t0 + 0.25) * (1 - prog(t, t1 - 0.3, t1)); if (a <= 0) return; O.tag(s, p[0], p[1], 34, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  function draw(t) {
    env.chapterCard(t, 5, 'Planning for later', from + 0.4);
    tag('future room · terrace', env.scr(15, 21, ROOF + 6.5), t, tGhost + 0.3, L('S5_3') - 0.1);
    tag('spare conduits', env.scr(2.3, 21, 9), t, tCond + 0.4, L('S5_4') - 0.1, BRAND.orange);
    tag('tank + solar', env.scr(19, 30, ROOF + 5), t, tTank + 0.3, L('S5_5') - 0.1);
    // drawings card (S5_5): a tiny plan sketch with pipe, wire and column lines
    const dA = prog(t, tDraw - 0.2, tDraw + 0.3) * (1 - prog(t, tList - 0.4, tList));
    if (dA > 0) { ctx.save(); ctx.globalAlpha *= dA; env.card(70, 300, 620, 340, 1);
      O.text('Keep the drawings', 110, 360, 54, INK, 700, 'left', 1, 'Cormorant'); O.text('EVERY PIPE · WIRE · COLUMN', 112, 402, 22, '#FFB37E', 800, 'left', 1, 'Inter', 4);
      const x0 = 120, y0 = 430, w = 520, h = 170, e = U.easeOut(prog(t, tDraw, tDraw + 1.2));
      ctx.strokeStyle = 'rgba(255,236,215,0.85)'; ctx.lineWidth = 3; ctx.strokeRect(x0, y0, w, h); ctx.beginPath(); ctx.moveTo(x0 + w * 0.55, y0); ctx.lineTo(x0 + w * 0.55, y0 + h); ctx.moveTo(x0, y0 + h * 0.5); ctx.lineTo(x0 + w * 0.55, y0 + h * 0.5); ctx.stroke();
      ctx.lineWidth = 5; ctx.strokeStyle = '#6FA8DC'; ctx.beginPath(); ctx.moveTo(x0 + w * 0.8, y0 + 10); ctx.lineTo(x0 + w * 0.8, y0 + 10 + (h - 20) * e); ctx.stroke();              // pipe
      ctx.setLineDash([12, 8]); ctx.strokeStyle = BRAND.orange; ctx.beginPath(); ctx.moveTo(x0 + 12, y0 + 14); ctx.lineTo(x0 + 12 + (w * 0.5) * e, y0 + 14); ctx.stroke(); ctx.setLineDash([]);   // wire
      ctx.fillStyle = '#FFE1C2'; [[0, 0], [0.55, 0], [1, 0], [0, 1], [0.55, 1], [1, 1]].forEach(([fx, fy], i) => { if (e > i / 6) ctx.fillRect(x0 + fx * w - 8, y0 + fy * h - 8, 16, 16); });   // columns
      O.text('pipe', x0 + w * 0.8 + 14, y0 + h * 0.5, 20, '#6FA8DC', 700, 'left', e); O.text('wire', x0 + 16, y0 + 40, 20, BRAND.orange, 700, 'left', e); O.text('columns', x0 + w - 110, y0 + h - 22, 20, '#FFE1C2', 700, 'left', e);
      ctx.restore(); }
    // checklist (S5_6)
    const cA = prog(t, tList - 0.2, tList + 0.3) * (1 - prog(t, to - 0.5, to));
    if (cA > 0) { ctx.save(); ctx.globalAlpha *= cA; env.card(70, 300, 620, 330, 1); O.text('PLAN FOR LATER', 110, 352, 24, '#FFB37E', 800, 'left', 1, 'Inter', 6);
      ['Roof ready', 'Spare conduits', 'Tank + solar space', 'Keep the drawings'].forEach((s, i) => { const k = prog(t, tList + 0.2 + i * 0.55, tList + 0.5 + i * 0.55); if (k <= 0) return; const y = 415 + i * 56;
        ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(126, y, 15, 0, 7); ctx.fill(); O.text('✓', 126, y + 1, 22, '#fff', 800, 'center', 1, 'Inter'); O.text(s, 156, y, 38, INK, 700, 'left', 1, 'Cormorant'); ctx.restore(); });
      ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['roof', 'conduits', 'tank', 'solar', 'drawings', 'later'] };
}
