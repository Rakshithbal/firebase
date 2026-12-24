// Y09 chapter 5 — Curing. "Even the right cement fails without curing": the slab and a plastered wall dry out in the sun (2D sun, hairline red
// cracks) → curing water sheen + sprinkles (teal) "keep it moist while it gains strength" → "Cure as advised · every day" + engineer line →
// "costs very little · skipping costs a lot" (no numbers). Site at slab + walls stage, front wall plastered.
export default function (env) {
  const { U, tl, O, BRAND, S, HOLD } = env;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    s1: tl.start('S5_1'), curing: w('S5_1', 'curing'),
    s2: tl.start('S5_2'), moist: w('S5_2', 'moist'), strength: w('S5_2', 'strength'),
    s3: tl.start('S5_3'), sun: w('S5_3', 'sun'), weaker: w('S5_3', 'weaker'), crack: w('S5_3', 'crack'),
    s4: tl.start('S5_4'), engineer: w('S5_4', 'engineer'), cured: w('S5_4', 'cured'), every: w('S5_4', 'every'),
    s5: tl.start('S5_5'), little: w('S5_5', 'little'), s6: tl.start('S5_6'), lot: w('S5_6', 'lot'),
  };
  // dry phase (sun + cracks) on S5_3; curing from S5_4 onward
  const DRY0 = B.s3 - 0.2, WET0 = B.s4 - 0.1;

  // framings: house right of centre, cards left
  const WIDE = { s: 27, yaw: -0.5, pitch: 0.88, tx: 1200, ty: 620, fx: 15, fy: 16, fz: 7 };
  const SLAB = { s: 36, yaw: -0.58, pitch: 0.76, tx: 1200, ty: 600, fx: 15, fy: 18, fz: 11 };
  const push = (k, ds, dyaw = 0) => Object.assign({}, k, { s: k.s + ds, yaw: k.yaw + dyaw });
  const keys = [
    HOLD(from + 0.3, WIDE), HOLD(B.s3 - 0.8, push(WIDE, 2.5, 0.05)),
    HOLD(B.s3 + 0.2, SLAB), HOLD(B.s5 - 0.6, push(SLAB, 4, 0.06)),
    HOLD(B.s5 + 0.4, push(WIDE, 1)), HOLD(to + 0.6, push(WIDE, 3.5, 0.08)),
  ];

  const SZ = 13.25;   // slab top
  const slabCracks = [[[9, 12], [10.4, 13.6], [9.6, 15.2], [11.2, 16.9], [10.6, 18.3]], [[19.5, 22], [20.8, 23.1], [20.1, 24.9], [21.9, 26.2]], [[14, 27.5], [15.6, 28.4], [15.1, 30.0], [16.7, 31.1]]];
  // plaster cracks on the front wall face (plan x, z at y ≈ 5.8)
  const WY = 5.8;
  const wallCracks = [[[4.5, 9.8], [5.2, 8.6], [4.8, 7.4], [5.6, 6.1]], [[11.2, 10.6], [11.9, 9.3], [11.4, 8.1]], [[25.2, 9.6], [24.6, 8.2], [25.3, 6.9], [24.8, 5.6]]];

  function update(t) {
    if (!inWin(t)) return;
    S.timelapse(0.66); S.plaster.set(1);                                         // slab + walls, front wall plastered
    const wet = P(t, WET0, WET0 + 1.0) * (1 - P(t, to - 0.7, to));
    S.curing.set(t, wet);
    // harsh sun during the dry beat
    const harsh = P(t, DRY0, DRY0 + 0.6) * (1 - P(t, WET0 - 0.2, WET0 + 0.5));
    env.stage.sun.intensity *= 1 + 0.25 * harsh; env.stage.hemi.intensity *= 1 - 0.15 * harsh;
  }

  const ctx = env.ctx;
  function tick(x, y, k, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 7); ctx.stroke();
    if (k > 0) { ctx.beginPath(); ctx.moveTo(x - 9, y + 1); const a = Math.min(1, k * 2); ctx.lineTo(x - 9 + 6 * a, y + 1 + 7 * a); if (k > 0.5) { const b = (k - 0.5) * 2; ctx.lineTo(x - 3 + 13 * b, y + 8 - 17 * b); } ctx.stroke(); } ctx.restore(); }
  function sunIcon(x, y, r, a, t) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 0.25);
    ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#FFB13B'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) { const an = (i / 10) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(an) * (r + 9), Math.sin(an) * (r + 9)); ctx.lineTo(Math.cos(an) * (r + 22), Math.sin(an) * (r + 22)); ctx.stroke(); }
    ctx.restore(); }
  function tag(s, p, a, bg, dx = 0, dy = -70) { if (a <= 0.01) return; O.tag(s, p[0] + dx, p[1] + dy, 30, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  function poly(L, toScr, a) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.beginPath();
    L.forEach((pt, i) => { const p = toScr(pt); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore(); }
  // deterministic sprinkle droplets falling near the plastered wall
  function sprinkles(t, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a * 0.85; ctx.fillStyle = '#8FD8E3';
    for (let i = 0; i < 26; i++) { const x0 = 3 + ((i * 7.31) % 22), ph = ((i * 0.618) % 1), z = 11.5 - ((t * 1.6 + ph) % 1) * 9;
      const p = env.scr(x0, WY - 0.6, z); ctx.beginPath(); ctx.ellipse(p[0], p[1], 2.4, 5, 0, 0, 7); ctx.fill(); } ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    env.chapterCard(t, 5, 'Curing', from + 0.4);
    const fade = 1 - P(t, to - 0.6, to);

    // ---- main card: the rule, then the right way
    const a1 = P(t, B.s1 + 0.6, B.s1 + 1.0) * fade;
    if (a1 > 0) {
      const l2 = t > B.s2 - 0.2 ? 1 : 0, l3 = t > B.s4 - 0.2 ? 1 : 0, l4 = t > B.s5 - 0.2 ? 1 : 0;
      const h = 175 + l2 * 52 + l3 * 104 + l4 * 96;
      env.card(70, 300, 660, h, a1);
      O.text('THE RULE', 110, 345, 24, '#FFB37E', 800, 'left', a1, 'Inter', 6);
      O.text('Even the right cement fails', 110, 392, 44, env.INK, 700, 'left', a1, 'Cormorant');
      O.text('without curing', 110, 444, 44, BRAND.orange, 700, 'left', a1 * P(t, B.curing - 0.2, B.curing + 0.2), 'Cormorant');
      let y = 450;
      if (l2) { y += 52; O.text('Keep it moist while it gains strength', 110, y, 30, env.INK, 700, 'left', a1 * P(t, B.moist - 0.3, B.moist + 0.1), 'Cormorant'); }
      if (l3) { y += 60; const a = a1 * P(t, B.s4 - 0.2, B.s4 + 0.2); ctx.save(); ctx.globalAlpha *= a; tick(128, y - 4, P(t, B.cured, B.cured + 0.35), TEAL); ctx.restore();
        O.text('Cure as advised · every day', 162, y + 1, 34, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, y - 4], t, B.cured, TEAL, 6, 40);
        y += 44; O.text('[confirm with your engineer]', 112, y, 20, 'rgba(255,255,255,0.7)', 700, 'left', a, 'Inter'); }
      if (l4) { y += 56; const a = a1 * P(t, B.s5 - 0.2, B.s5 + 0.2);
        O.text('Curing: costs very little', 110, y, 32, TEAL, 700, 'left', a, 'Cormorant');
        y += 40; O.text('Skipping it: costs a lot', 110, y, 32, RED, 700, 'left', a1 * P(t, B.s6 - 0.2, B.s6 + 0.2), 'Cormorant'); }
    }

    // ---- dry in the sun: sun icon + hairline cracks on the slab and the plastered wall
    const dry = P(t, DRY0, DRY0 + 0.5) * (1 - P(t, WET0 - 0.2, WET0 + 0.5));
    if (dry > 0) {
      sunIcon(1560, 300, 34, dry, t);
      const ca = dry * P(t, B.s3 + 0.3, B.weaker + 0.1);
      if (ca > 0) {
        slabCracks.forEach((L) => poly(L, ([x, y]) => env.scr(x, y, SZ), ca));
        wallCracks.forEach((L) => poly(L, ([x, z]) => env.scr(x, WY, z), ca));
      }
      tag('✗ dries too fast in the sun', env.scr(13, 18, SZ), dry * P(t, B.sun - 0.3, B.sun + 0.2), RED, 0, -80);
      tag('weaker · cracks', env.scr(20, 25, SZ), ca, RED, 40, -60);
    }

    // ---- curing: wet sheen on the slab (3D) + sprinkles at the plastered wall (2D)
    const wetA = P(t, WET0, WET0 + 0.8) * fade;
    sprinkles(t, wetA * (1 - P(t, B.s5 - 0.2, B.s5 + 0.6) * 0.6));
    tag('✓ kept moist while it gains strength', env.scr(15, 20, SZ), P(t, WET0 + 0.3, WET0 + 0.7) * (1 - P(t, B.s5 - 0.4, B.s5)) * fade, TEAL, 0, -90);
    tag('plaster too', env.scr(8, WY, 9), P(t, WET0 + 0.8, WET0 + 1.2) * (1 - P(t, B.s5 - 0.4, B.s5)) * fade, TEAL, 0, -70);
    tag('every day, not just the first', env.scr(15, 20, SZ), P(t, B.every - 0.1, B.every + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * fade, env.DEEP, 0, -30);
  }

  return { from, to, keys, update, draw, words: ['curing', 'moist', 'strength', 'sun', 'weaker', 'crack', 'engineer', 'cured', 'every', 'little', 'lot'] };
}
