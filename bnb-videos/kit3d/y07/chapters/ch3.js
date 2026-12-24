// Y07 chapter 3 — Structure (mistakes 5–6). Columns rise with rebar cages, formwork deck, slab rebar grid; a checklist ticks on its words
// (bars · size · spacing · cover blocks) with orange rings on the grid; engineer signs off (teal); the slab pour sweeps over ("never see it again").
// Mistake 6: the new slab left in the sun, no water — hairline red cracks; then curing water (teal) "cure as advised · every day".
export default function (env) {
  const { U, tl, O, BRAND, S, HOLD } = env;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    m5: tl.start('S3_1'), steel: w('S3_1', 'steel'), poured: w('S3_1', 'poured'),
    covers: w('S3_2', 'covers'), never: w('S3_2', 'never'),
    check: w('S3_3', 'check'), number: w('S3_3', 'number'), size: w('S3_3', 'size'), spacing: w('S3_3', 'spacing'), cover: w('S3_3', 'cover'),
    engineer: w('S3_4', 'engineer'), sign: w('S3_4', 'sign'), s34end: tl.end('S3_4'),
    m6: tl.start('S3_5'), curing: w('S3_5', 'curing'),
    drying: w('S3_6', 'drying'), wet: w('S3_6', 'wet'),
    sun: w('S3_7', 'sun'), water: w('S3_7', 'water'), crack: w('S3_7', 'crack'),
    cure: w('S3_8', 'cure'), every: w('S3_8', 'every'),
  };
  const POUR0 = B.sign - 0.1, POUR1 = B.m6 + 1.4;     // the slab pour, from sign-off into "Mistake six" (~2.5 s)

  // construction progress inside the window (site.js stages): cages 0.32–0.38, columns 0.38–0.44, formwork 0.43–0.48, grid 0.47–0.52, slab 0.52–0.58
  const progress = (t) => {
    if (t < B.covers) return 0.3 + 0.22 * env.smooth(P(t, from + 0.2, B.covers));        // cages → columns → formwork → grid, done by "covers"
    if (t < POUR0) return 0.52;
    return 0.52 + 0.06 * env.smooth(P(t, POUR0, POUR1));                                     // pour
  };

  // framings (site on the right, cards on the left)
  const WIDE = { s: 27, yaw: -0.55, pitch: 0.86, tx: 1200, ty: 640, fx: 15, fy: 20, fz: 6 };
  const GRID = { s: 44, yaw: -0.5, pitch: 0.7, tx: 1190, ty: 600, fx: 15, fy: 20, fz: 12.6 };
  const SLAB = { s: 36, yaw: -0.62, pitch: 0.74, tx: 1190, ty: 600, fx: 15, fy: 20, fz: 12.8 };
  const push = (k, ds, dyaw = 0) => Object.assign({}, k, { s: k.s + ds, yaw: k.yaw + dyaw });
  const keys = [
    HOLD(from + 0.2, WIDE), HOLD(B.covers - 1.0, push(WIDE, 2.5, 0.05)),
    HOLD(B.covers + 0.3, GRID), HOLD(B.engineer - 0.4, push(GRID, 4, 0.06)),
    HOLD(POUR0 + 0.2, SLAB), HOLD(B.m6 - 0.5, push(SLAB, 2)),
    HOLD(B.m6 + 0.6, push(SLAB, 3, -0.04)), HOLD(B.cure - 0.6, push(SLAB, 5.5, 0.04)),
    HOLD(B.cure + 0.5, push(SLAB, 4)), HOLD(to + 0.6, push(SLAB, 6, 0.06)),
  ];

  // hairline crack polylines on the new slab (plan coords, z on the slab top), deterministic zig-zags
  const SZ = 13.25;
  const crackLines = [[[9, 12], [10.4, 13.6], [9.6, 15.2], [11.2, 16.9], [10.6, 18.3]], [[19.5, 22], [20.8, 23.1], [20.1, 24.9], [21.9, 26.2]], [[14, 27.5], [15.6, 28.4], [15.1, 30.0], [16.7, 31.1]], [[22, 11], [23.1, 12.6], [22.4, 14.1]]];

  function update(t) {
    if (!inWin(t)) return;
    const u = progress(t); S.timelapse(u);
    if (u <= 0.58) S.steel.set(1, P(u, 0.32, 0.38), P(u, 0.47, 0.52));                 // keep the grid under the pour (timelapse hides steel past 0.58)
    // curing: dry (warm, harsh) during the mistake, wet sheen + sprinkles on "cure"
    const wet = P(t, B.cure - 0.2, B.cure + 0.8) * (1 - P(t, to - 0.7, to));
    S.curing.set(t, wet);
    // counter: 5 on "Mistake five", 6 on "Mistake six"
    env.counter(t < B.m6 ? (t < B.m5 ? 4 : 5) : 6, 1);
    // harsh sun during the mistake: a little more sun, a little less sky fill
    const harsh = P(t, B.sun - 0.4, B.sun + 0.4) * (1 - P(t, B.cure - 0.4, B.cure + 0.3));
    env.stage.sun.intensity *= 1 + 0.25 * harsh; env.stage.hemi.intensity *= 1 - 0.15 * harsh;
  }

  // ---- 2D helpers
  const ctx = env.ctx;
  function tick(x, y, k, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 7); ctx.stroke();
    if (k > 0) { ctx.beginPath(); ctx.moveTo(x - 9, y + 1); const a = Math.min(1, k * 2); ctx.lineTo(x - 9 + 6 * a, y + 1 + 7 * a); if (k > 0.5) { const b = (k - 0.5) * 2; ctx.lineTo(x - 3 + 13 * b, y + 8 - 17 * b); } ctx.stroke(); } ctx.restore(); }
  function cross(x, y, s, col, a) { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore(); }
  function sunIcon(x, y, r, a, t) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(t * 0.25);
    ctx.fillStyle = '#FFB13B'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#FFB13B'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let i = 0; i < 10; i++) { const an = (i / 10) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(an) * (r + 9), Math.sin(an) * (r + 9)); ctx.lineTo(Math.cos(an) * (r + 22), Math.sin(an) * (r + 22)); ctx.stroke(); }
    ctx.restore(); }
  function tag(s, p, a, bg, dx = 0, dy = -70) { if (a <= 0.01) return; O.tag(s, p[0] + dx, p[1] + dy, 30, '#fff', bg, a, U.backOut(Math.min(1, a))); }

  function draw(t) {
    if (!inWin(t)) return;
    env.chapterCard(t, 3, 'Structure', from + 0.4);
    const fade = 1 - P(t, to - 0.6, to);

    // ---- MISTAKE 5 card
    const items = [['Number of bars', B.number], ['Bar size', B.size], ['Spacing', B.spacing], ['Cover blocks', B.cover]];
    const a5 = P(t, B.m5 - 0.1, B.m5 + 0.4) * (1 - P(t, B.m6 - 0.4, B.m6));
    if (a5 > 0) {
      const shown = items.filter(([, t0]) => t > t0 - 0.25).length, eng = t > B.engineer - 0.2 ? 1 : 0;
      const h = 170 + (t > B.check - 0.3 ? 44 : 0) + shown * 52 + eng * 70;
      env.card(70, 300, 640, h, a5);
      O.text('MISTAKE 5', 110, 345, 24, RED, 800, 'left', a5, 'Inter', 6);
      O.text('Not checking the steel', 110, 395, 48, env.INK, 700, 'left', a5, 'Cormorant');
      O.text('BEFORE THE SLAB IS POURED', 112, 432, 20, '#FFB37E', 800, 'left', a5, 'Inter', 4);
      let y = 432;
      if (t > B.check - 0.3) { y += 44; O.text('Check against the drawing:', 110, y, 30, env.INK, 700, 'left', a5 * P(t, B.check - 0.3, B.check + 0.1), 'Cormorant'); }
      items.forEach(([s, t0], i) => { const a = a5 * P(t, t0 - 0.25, t0 + 0.15); if (a <= 0) return; const yy = y + 52 * (i + 1);
        ctx.save(); ctx.globalAlpha *= a; tick(128, yy - 2, P(t, t0, t0 + 0.35), BRAND.orange); ctx.restore();
        O.text(s, 162, yy + 1, 34, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, yy - 2], t, t0, BRAND.orange, 6, 40); });
      if (eng) { const a = a5 * P(t, B.engineer - 0.2, B.engineer + 0.2), yy = y + 52 * shown + 62;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(47,179,192,0.18)'; ctx.beginPath(); ctx.roundRect(100, yy - 30, 580, 52, 12); ctx.fill(); ctx.restore();
        O.text('✓ Engineer inspects + signs off', 118, yy + 2, 30, TEAL, 800, 'left', a, 'Inter'); }
    }
    // orange rings on the grid as each item is named
    const gridA = P(t, B.covers - 0.2, B.covers + 0.3) * (1 - P(t, POUR0, POUR0 + 0.5));
    const spots = { number: [10.6, 14.7, 12.6], size: [18.1, 23.2, 12.6], spacing: [13.6, 26.2, 12.6], cover: [12.1, 15.1, 12.5] };
    if (gridA > 0) {
      [['number', B.number, 'bars: count'], ['size', B.size, 'bar size'], ['spacing', B.spacing, 'spacing'], ['cover', B.cover, 'cover blocks']].forEach(([k, t0, s]) => {
        const p = env.scr(...spots[k]); const a = gridA * P(t, t0 - 0.1, t0 + 0.3) * (1 - P(t, t0 + 2.6, t0 + 3.2));
        if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(p[0], p[1], 46, 0, 7); ctx.stroke(); ctx.restore();
        env.ring(p, t, t0, BRAND.orange, 20, 110); tag(s, p, a, BRAND.orange, 0, -78); });
      // before the checklist: the grid will be buried
      const ha = gridA * P(t, B.never - 0.2, B.never + 0.3) * (1 - P(t, B.check - 0.4, B.check));
      tag('once covered · never seen again', env.scr(16, 21, 12.6), ha, env.DEEP, 0, -80);
      // sign-off on the grid
      const sa = P(t, B.sign - 0.2, B.sign + 0.2) * (1 - P(t, POUR0, POUR0 + 0.5));
      tag('✓ checked · signed off', env.scr(15, 20, 12.6), sa, TEAL, 0, -90);
    }
    // the pour: "you can never see it again"
    const pa = P(t, POUR0 + 0.3, POUR0 + 0.7) * (1 - P(t, B.m6 + 2.0, B.m6 + 2.5));
    tag('poured · the steel is hidden for good', env.scr(15, 20, 13.2), pa, env.DEEP, 0, -90);

    // ---- MISTAKE 6 card
    const a6 = P(t, B.m6 - 0.1, B.m6 + 0.4) * fade;
    if (a6 > 0) {
      const lines = (t > B.sun - 0.3 ? 1 : 0) + (t > B.cure - 0.3 ? 1 : 0);
      env.card(70, 300, 640, 200 + lines * 58 + (t > B.cure - 0.3 ? 50 : 0), a6);
      O.text('MISTAKE 6', 110, 345, 24, RED, 800, 'left', a6, 'Inter', 6);
      O.text('Poor curing', 110, 395, 48, env.INK, 700, 'left', a6, 'Cormorant');
      O.text('CONCRETE GETS STRONG BY STAYING WET', 112, 432, 20, '#FFB37E', 800, 'left', a6 * P(t, B.drying - 0.3, B.drying + 0.2), 'Inter', 3);
      let y = 432;
      if (t > B.sun - 0.3) { y += 58; const a = a6 * P(t, B.sun - 0.3, B.sun + 0.1); cross(128, y - 4, 11, RED, a); O.text('Left in the sun, no water', 158, y + 1, 32, env.INK, 700, 'left', a, 'Cormorant'); }
      if (t > B.cure - 0.3) { y += 58; const a = a6 * P(t, B.cure - 0.3, B.cure + 0.1); ctx.save(); ctx.globalAlpha *= a; tick(128, y - 4, P(t, B.cure, B.cure + 0.35), TEAL); ctx.restore();
        O.text('Cure as advised · every day', 162, y + 1, 32, env.INK, 700, 'left', a, 'Cormorant'); env.ring([128, y - 4], t, B.cure, TEAL, 6, 40);
        O.text('[confirm with your engineer]', 112, y + 46, 20, 'rgba(255,255,255,0.7)', 700, 'left', a, 'Inter'); }
    }
    // the dry slab: a sun icon and hairline red cracks
    const dry = P(t, B.sun - 0.3, B.sun + 0.3) * (1 - P(t, B.cure - 0.3, B.cure + 0.4));
    if (dry > 0) {
      sunIcon(1520, 330, 34, dry, t);
      const ca = dry * P(t, B.crack - 0.6, B.crack + 0.2);
      if (ca > 0) { ctx.save(); ctx.globalAlpha *= ca; ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        crackLines.forEach((L) => { ctx.beginPath(); L.forEach(([x, y], i) => { const p = env.scr(x, y, SZ); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }); ctx.restore(); }
      tag('✗ left in the sun · no water', env.scr(12, 18, SZ), dry * P(t, B.water - 0.3, B.water + 0.2), RED, 0, -80);
      tag('weaker · more likely to crack', env.scr(20, 25, SZ), ca, RED, 40, -60);
    }
    // curing: teal tag
    const ka = P(t, B.cure, B.cure + 0.4) * fade;
    tag('✓ kept wet · cured as advised', env.scr(15, 20, SZ), ka, TEAL, 0, -90);
    tag('every day, not just the first', env.scr(15, 20, SZ), P(t, B.every - 0.1, B.every + 0.3) * fade, env.DEEP, 0, -30);
  }

  return { from, to, keys, update, draw, words: ['steel', 'poured', 'never', 'number', 'size', 'spacing', 'cover', 'engineer', 'sign', 'curing', 'wet', 'sun', 'water', 'crack', 'cure', 'every'] };
}
