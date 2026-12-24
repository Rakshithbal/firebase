// Y07 chapter 5 — Finishing (mistake 9: rushing the finishes). Counter 8 → 9. Close on the finishes mock-up at the front of the site:
// wet plaster → hairline red cracks; tiles without slope → pooled water; paint before dry → bubbles; loose tiles → then everything redone right (teal).
export default (env) => {
  const { U, tl, O, BRAND, S, ctx } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A';
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const w = (id, word) => tl.word(id, word);
  const B = {
    nine: w('S5_1', 'nine'), plaster: w('S5_2', 'plastering'), wet: w('S5_2', 'wet'),
    tiling: w('S5_3', 'tiling'), slope: w('S5_3', 'slope'), painting: w('S5_4', 'painting'), dried: w('S5_4', 'dried'),
    cracks: w('S5_5', 'cracks'), damp: w('S5_5', 'damp'), loose: w('S5_5', 'loose'), standing: w('S5_5', 'standing'),
    give: w('S5_6', 'give'), time: w('S5_6', 'time'),
  };
  const FIX = B.give - 0.3;   // everything redone right from here
  const P = U.prog, H = env.HOLD;
  // framing: stage-camera aim so the mock-up sits right of centre
  // framing: the rig targets (fx, fy, fz) and puts it at screen (tx, ty)
  const K = (fx, fy, fz, s, yaw, pitch, tx = 1220, ty = 600) => ({ s, yaw, pitch, tx, ty, fx, fy, fz });
  const WIDE = K(15, 16, 5, 30, -0.55, 0.9, 1100, 600);
  const MOCK = K(10.25, 2.8, 0.8, 70, -0.4, 0.8), MOCK2 = K(10.25, 2.8, 0.8, 74, -0.46, 0.8);
  const WALL = K(10.25, 4.0, 1.6, 74, -0.3, 0.92, 1220, 580), WALL2 = K(10.25, 4.0, 1.6, 78, -0.34, 0.92, 1220, 580);
  const keys = [
    H(from + 0.6, WIDE), H(B.plaster - 1.0, WIDE),
    H(B.plaster + 0.1, WALL), H(B.tiling - 0.9, WALL2),          // wet plaster → cracks (back wall of the mock-up)
    H(B.tiling + 0.1, MOCK), H(B.painting - 0.9, MOCK2),          // tiles without slope → pool
    H(B.painting + 0.1, WALL), H(B.cracks - 0.6, WALL2),          // paint bubbles
    H(B.cracks + 0.2, MOCK), H(to + 0.6, MOCK2),                  // all four, then redone right
  ];
  const inWin = (t) => t >= from && t < to;
  const fade = (t) => 1 - P(t, to - 0.6, to);
  const bad = (t) => 1 - P(t, FIX, FIX + 0.8);

  function update(t) {
    if (!inWin(t)) return;
    env.counter(t < B.nine ? 8 : 9, P(t, from, from + 0.5) * fade(t));
    S.tiles.set(1);
    const b = bad(t);
    S.floorPool.set(P(t, B.slope - 0.2, B.slope + 0.8) * Math.max(b, 0) + 0.25 * P(t, FIX, FIX + 0.3) * (1 - P(t, FIX + 0.3, FIX + 1.6)));
    S.paintBubble.set(P(t, B.dried - 0.3, B.dried + 0.6) * b);
    S.tilesLift.set(P(t, B.loose - 0.2, B.loose + 0.4) * b);
  }

  function crackLines(p, a) {   // hairline cracks on the mock-up's back wall (2D, screen-space from plan points)
    if (a <= 0.01) return; const segs = [[[8.6, 2.4], [9.3, 2.1], [9.6, 1.6], [10.2, 1.3]], [[11.2, 2.5], [11.6, 1.9], [12.2, 1.7]], [[9.9, 2.6], [10.4, 2.2]]];
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.lineCap = 'round';
    segs.forEach((sg) => { const pts = sg.map(([x, z]) => env.scr(x, 4.95, z)); const n = Math.max(1, Math.round(p * (pts.length - 1))); ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]); ctx.stroke(); });
    ctx.restore(); }
  function wetSheen(a) { if (a <= 0.01) return; const p0 = env.scr(7.7, 4.95, 2.8), p1 = env.scr(12.8, 4.95, 0.4); ctx.save(); ctx.globalAlpha *= a * 0.5; ctx.fillStyle = '#7A9CB0';
    ctx.fillRect(Math.min(p0[0], p1[0]), Math.min(p0[1], p1[1]), Math.abs(p1[0] - p0[0]), Math.abs(p1[1] - p0[1])); ctx.restore(); }
  function tick(p, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(p[0], p[1]); ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-9, 1); ctx.lineTo(-2, 8); ctx.lineTo(10, -7); ctx.stroke(); ctx.restore(); }
  function arrow(a0, a1, a, col) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(...a0); ctx.lineTo(...a1); ctx.stroke(); const ang = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]); ctx.translate(...a1); ctx.rotate(ang);
    ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-14, -10); ctx.lineTo(-14, 10); ctx.closePath(); ctx.fill(); ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fade(t), b = bad(t);
    const items = [['Plaster on wet walls', B.plaster], ['Tiles with no slope', B.tiling], ['Paint before it dries', B.painting]];
    env.chapterCard(t, 5, 'Finishing', from + 0.4);
    // mistake card (left)
    const ca = P(t, B.nine - 0.2, B.nine + 0.3) * f;
    if (ca > 0) { const nItems = items.filter(([, t0]) => t > t0 - 0.1).length; const h = t > FIX ? 218 : 150 + (t < FIX - 0.2 ? nItems * 52 : 0); env.card(70, 300, 640, h, ca);
      O.text('MISTAKE 9', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6); O.text('Rushing the finishes', 110, 398, 52, env.INK, 700, 'left', ca, 'Cormorant');
      const fa = ca * P(t, FIX, FIX + 0.4); if (fa > 0) { ctx.save(); ctx.globalAlpha *= fa; ctx.fillStyle = TEAL; ctx.fillRect(110, 428, 520, 3); ctx.restore();
        O.text('✓ Give every stage the time it needs', 110, 478, 34, '#7FE0D6', 700, 'left', fa, 'Cormorant'); } }
    // shortcut list (left, under the card) — each lands on its words, crossed red, turns teal at the fix
    items.forEach(([s, t0], i) => { const a = P(t, t0 - 0.1, t0 + 0.3) * f * (1 - P(t, FIX - 0.2, FIX + 0.2)); if (a <= 0) return; const y = 470 + i * 52;
      O.text('✗ ' + s, 110, y, 34, '#FFB0A4', 700, 'left', a, 'Cormorant'); });
    // 1 wet plaster → hairline cracks
    wetSheen(P(t, B.plaster - 0.1, B.plaster + 0.4) * (1 - P(t, B.wet + 0.8, B.wet + 1.6)) * b);
    const cr = P(t, B.wet + 0.3, B.wet + 1.2), crA = (cr > 0 ? 1 : 0) * Math.min(b, 1 - P(t, B.tiling - 0.6, B.tiling - 0.2) * (1 - P(t, B.cracks - 0.3, B.cracks))) * f;
    crackLines(cr, crA);
    if (crA > 0.01) { const p = env.scr(10.2, 4.95, 2.9); O.tag('cracks', p[0] - 150, p[1] - 20, 30, '#fff', RED, crA * P(t, B.wet + 0.6, B.wet + 1.0), 1); }
    // 2 tiles without slope → pool
    const pa = P(t, B.slope + 0.2, B.slope + 0.6) * b * f * (1 - P(t, B.painting - 0.5, B.painting - 0.1) * (1 - P(t, B.standing - 0.3, B.standing)));
    if (pa > 0.01) { const p = env.scr(S.floorPool.pos[0], S.floorPool.pos[1], 0.4); O.tag('✗ no slope to the drain', p[0] - 20, p[1] - 70, 30, '#fff', RED, pa, U.backOut(Math.min(1, pa))); env.ring(p, t, B.slope + 0.2, RED, 14, 140); }
    // 3 paint before dry → bubbles
    const ba = P(t, B.dried + 0.1, B.dried + 0.5) * b * f;
    if (ba > 0.01) { const p = env.scr(S.paintBubble.pos[0], 4.95, 2.3); O.tag('✗ paint bubbles', p[0] + 30, p[1] - 70, 30, '#fff', RED, ba, U.backOut(Math.min(1, ba))); env.ring(p, t, B.dried + 0.1, RED, 14, 140); }
    // 4 loose tiles
    const la = P(t, B.loose, B.loose + 0.4) * b * f;
    if (la > 0.01) { const p = env.scr(9.0, 1.6, 0.4); O.tag('✗ loose tiles', p[0] - 120, p[1] + 50, 30, '#fff', RED, la, U.backOut(Math.min(1, la))); env.ring(p, t, B.loose, RED, 14, 120); }
    // redone right: teal ticks + drain arrow
    const ok = P(t, FIX + 0.3, FIX + 0.8) * f;
    if (ok > 0.01) {
      const d = S.tiles.drain; const a0 = env.scr(8.6, 1.4, 0.35), a1 = env.scr(d[0] - 0.3, d[1] - 0.2, 0.35); arrow(a0, a1, ok, TEAL);
      tick(env.scr(10.2, 4.95, 2.6), ok * P(t, FIX + 0.3, FIX + 0.6)); tick(env.scr(d[0], d[1], 0.4), ok * P(t, FIX + 0.5, FIX + 0.8)); tick(env.scr(8.4, 2.4, 0.4), ok * P(t, FIX + 0.7, FIX + 1.0));
      const p = env.scr(10.25, 2.8, 0.4); O.tag('✓ slope to the drain · dry before paint', p[0], p[1] + 90, 30, '#fff', TEAL, ok, U.backOut(Math.min(1, ok))); }
  }
  return { from, to, keys, update, draw, words: ['nine', 'finishes', 'plastering', 'wet', 'tiling', 'slope', 'drain', 'painting', 'dried', 'cracks', 'damp', 'loose', 'standing', 'time'] };
};
