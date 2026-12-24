// Y09 chapter 3 — Plaster and masonry. Blended bags (PPC, PSC) fly to the brick walls and the plaster forms smoothly;
// "keep the type and the mix consistent" (teal); then the mistake: a patchy, cracked wall section in red (mixed types, changing
// proportions), which smooths again at the end. General guidance only — "[confirm with your engineer]". No brands, no numbers.
export default (env) => {
  const { U, tl, O, BRAND, S, C, ctx, INK } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const w = (id, word) => tl.word(id, word);
  const B = {
    brick: w('S3_1', 'brickwork'), plaster: w('S3_1', 'plastering'), blended: w('S3_1', 'blended'), easier: w('S3_1', 'easier'), fine: w('S3_1', 'fine'),
    engineer: w('S3_2', 'engineer'), keep: w('S3_3', 'keep'), type: w('S3_3', 'type'), mix: w('S3_3', 'mix'), consistent: w('S3_3', 'consistent'),
    mixing: w('S3_4', 'mixing'), wall: w('S3_4', 'wall'), changing: w('S3_4', 'changing'), proportions: w('S3_4', 'proportions'), patchy: w('S3_4', 'patchy'), cracked: w('S3_4', 'cracked'),
  };
  const FIX = Math.min(to - 1.1, tl.wordEnd('S3_4', 'plaster') + 0.1);   // wall smooths again in the last beat
  const P = U.prog, H = env.HOLD, E = U.easeOut;
  const K = (fx, fy, fz, s, yaw, pitch, tx = 1220, ty = 600) => ({ s, yaw, pitch, tx, ty, fx, fy, fz });
  const WIDE = K(14, 10, 5, 30, -0.55, 0.9, 1180, 600), WIDE2 = K(14, 10, 5, 32, -0.5, 0.9, 1180, 600);
  const WALL = K(15, 6, 6.5, 38, -0.42, 0.98, 1200, 560), WALL2 = K(15, 6, 6.5, 41, -0.38, 0.98, 1200, 560);
  const BAD = K(21.5, 6, 7, 58, -0.32, 1.0, 1230, 560), BAD2 = K(21.5, 6, 7, 62, -0.28, 1.0, 1230, 560);
  const keys = [
    H(from + 0.6, WIDE), H(B.blended - 0.9, WIDE2),               // bags in the yard → fly to the walls
    H(B.blended + 0.3, WALL), H(B.mixing - 0.9, WALL2),           // plaster forms over the front wall
    H(B.mixing + 0.2, BAD), H(to + 0.6, BAD2),                    // the patchy section, then smooth again
  ];
  const inWin = (t) => t >= from && t < to;
  const fade = (t) => 1 - P(t, to - 0.6, to);
  const bad = (t) => P(t, B.mixing - 0.1, B.mixing + 0.6) * (1 - P(t, FIX, FIX + 0.6));
  const FLY = [['PPC', B.blended - 0.1, [8, 5.6, 6.5]], ['PSC', B.blended + 0.35, [21, 5.6, 6.5]]];

  function update(t) {
    if (!inWin(t)) return;
    S.reset(); S.timelapse(0.66);   // walls up, services not yet — the plaster is the subject
    S.plaster.set(P(t, B.blended + 0.6, B.fine + 0.4));
    FLY.forEach(([k, t0, dst]) => { const b = C.bags[k]; b.set(P(t, from + 0.3, from + 1.1)); b.fly(P(t, t0, t0 + 1.3), dst, 7); });
  }

  // 2D: blotches + hairline cracks over the right part of the front wall (plan x 17–26.5, outer face y ≈ 5.9, z 3–11)
  const BLOT = [[18.2, 9.6, 1.1], [20.4, 7.2, 1.4], [22.6, 10.2, 0.9], [24.8, 6.0, 1.3], [19.0, 4.6, 0.9], [25.6, 9.0, 0.8], [23.4, 4.2, 1.0]];
  const CRK = [[[17.6, 10.8], [18.4, 9.9], [18.9, 9.0], [19.8, 8.6]], [[21.2, 6.1], [21.9, 5.2], [22.7, 4.9], [23.1, 3.9]], [[24.2, 10.9], [24.6, 10.0], [25.4, 9.6]], [[19.6, 6.4], [20.3, 5.6]]];
  function patchy(a, crack) {
    if (a <= 0.01) return; ctx.save();
    BLOT.forEach(([x, z, r], i) => { const p = env.scr(x, 5.75, z), q = env.scr(x + r, 5.75, z); const R = Math.max(14, Math.hypot(q[0] - p[0], q[1] - p[1]));
      const g = ctx.createRadialGradient(p[0], p[1], R * 0.1, p[0], p[1], R); const tone = i % 2 ? '150,110,90' : '200,120,100';
      g.addColorStop(0, `rgba(${tone},${0.55 * a})`); g.addColorStop(1, `rgba(${tone},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(p[0], p[1], R * 1.3, R * 0.85, 0.3 * i, 0, 7); ctx.fill(); });
    if (crack > 0.01) { ctx.globalAlpha = a; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.lineCap = 'round';
      CRK.forEach((sg) => { const pts = sg.map(([x, z]) => env.scr(x, 5.72, z)); const n = Math.max(1, Math.round(crack * (pts.length - 1))); ctx.beginPath(); ctx.moveTo(...pts[0]); for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]); ctx.stroke(); }); }
    ctx.restore(); }
  function tick(p, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(p[0], p[1]); ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(0, 0, 24, 0, 7); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, 1); ctx.lineTo(-2, 9); ctx.lineTo(11, -8); ctx.stroke(); ctx.restore(); }
  function row(icon, col, s, sub, x, y, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.font = '800 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(icon, x + 14, y); ctx.restore();
    O.text(s, x + 44, y + 2, 38, INK, 700, 'left', a, 'Cormorant'); if (sub) O.text(sub, x + 46, y + 34, 19, SOFT, 800, 'left', a, 'Inter', 3); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fade(t);
    env.chapterCard(t, 3, 'Plaster and masonry', from + 0.4);
    // card 1 — blended cements for brickwork + plaster (general guidance)
    const c1 = P(t, B.brick - 0.2, B.brick + 0.3) * (1 - P(t, B.keep - 0.6, B.keep - 0.2)) * f;
    if (c1 > 0) { const y0 = 300, h = 120 + 64 * (t > B.blended - 0.1 ? 1 : 0) + 56 * (t > B.easier - 0.1 ? 1 : 0) + 40 * (t > B.engineer - 0.3 ? 1 : 0);
      env.card(70, y0, 680, h, c1); O.text('BRICKWORK + PLASTER', 110, y0 + 44, 22, SOFT, 800, 'left', c1, 'Inter', 6);
      O.text('Many engineers prefer', 110, y0 + 92, 44, INK, 700, 'left', c1, 'Cormorant');
      row('●', BRAND.orange, 'Blended cements', 'PPC · PSC', 110, y0 + 150, c1 * P(t, B.blended - 0.1, B.blended + 0.3));
      row('✓', TEAL, 'Easier to work · fewer fine cracks', '', 110, y0 + 214, c1 * P(t, B.easier - 0.1, B.easier + 0.3));
      O.text('[confirm with your engineer]', 112, y0 + h - 26, 20, '#F3D9C2', 600, 'left', c1 * P(t, B.engineer - 0.3, B.engineer + 0.2), 'Inter'); }
    // card 2 — consistent type + mix (teal), then the mistake list
    const c2 = P(t, B.keep - 0.3, B.keep + 0.2) * f;
    if (c2 > 0) { const y0 = 300, showBad = t > B.mixing - 0.1, h = 190 + (showBad ? 110 : 0) + (t > FIX ? 0 : 0);
      env.card(70, y0, 700, h, c2); O.text('THE WHOLE JOB', 110, y0 + 44, 22, SOFT, 800, 'left', c2, 'Inter', 6);
      row('✓', TEAL, 'Same type · same mix', 'EVERY WALL · EVERY DAY', 110, y0 + 98, c2 * P(t, B.type - 0.2, B.type + 0.3));
      row('✓', TEAL, 'Consistent across the job', '', 110, y0 + 158, c2 * P(t, B.consistent - 0.1, B.consistent + 0.3));
      row('✗', RED, 'Mixing types on one wall', '', 110, y0 + 220, c2 * P(t, B.mixing - 0.1, B.mixing + 0.3));
      row('✗', RED, 'Changing the proportions daily', '', 110, y0 + 270, c2 * P(t, B.changing - 0.1, B.changing + 0.3)); }
    // 3D-anchored tags
    const tb = P(t, B.blended + 0.2, B.blended + 0.6) * (1 - P(t, B.keep - 0.8, B.keep - 0.3)) * f;
    if (tb > 0) { const p = env.scr(15, 5.6, 12.6); O.tag('blended cements · easier to work · fewer fine cracks', p[0] + 60, p[1] - 40, 26, '#fff', BRAND.orange, tb, U.backOut(Math.min(1, tb))); }
    const ts = P(t, B.consistent - 0.1, B.consistent + 0.3) * (1 - P(t, B.mixing - 0.5, B.mixing - 0.1)) * f;
    if (ts > 0) { const p = env.scr(15, 5.6, 12.6); O.tag('✓ same type · same mix · every day', p[0] + 40, p[1] - 40, 28, '#fff', TEAL, ts, U.backOut(Math.min(1, ts))); }
    // the patchy section (red), then smooth again
    const b = bad(t) * f; patchy(b, P(t, B.cracked - 0.4, B.cracked + 0.5));
    const tr = P(t, B.proportions - 0.1, B.proportions + 0.3) * (1 - P(t, FIX - 0.2, FIX + 0.2)) * f;
    if (tr > 0) { const p = env.scr(22, 5.6, 12.2); O.tag('✗ mixed types · changing proportions → patchy, cracked plaster', p[0] - 40, p[1] - 50, 26, '#fff', RED, tr, U.backOut(Math.min(1, tr))); env.ring(p, t, B.patchy, RED, 12, 140); }
    const tf = P(t, FIX + 0.1, FIX + 0.5) * f;
    if (tf > 0) { const p = env.scr(22, 5.6, 8); tick(p, tf); O.tag('✓ same type · same mix', p[0] + 40, p[1] - 70, 28, '#fff', TEAL, tf, U.backOut(Math.min(1, tf))); }
  }

  return { from, to, keys, update, draw, words: ['brickwork', 'plastering', 'blended', 'easier', 'cracks', 'engineer', 'type', 'mix', 'consistent', 'mixing', 'proportions', 'patchy', 'cracked'] };
};
