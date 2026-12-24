// Y07 part 0 — OPENING (0 – ~24.8 s). Empty plot; "cracks, leaks, damp walls, broken budgets" pop as red tags around the site; the 0/10 counter
// appears; the site builds in a fast time-lapse with a slow orbit ("the same ten mistakes … site after site"), then on L4 it rewinds to the empty
// plot for chapter 1; title "10 Construction Mistakes" with six stage chips.
export default function (env) {
  const { U, tl, BRAND, HOLD, smooth, S, O, ctx, DEEP } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L1 = tl.start('L1'), L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L3e = tl.end('L3');
  const tCr = w('L2', 'Cracks'), tLe = w('L2', 'leaks'), tDa = w('L2', 'damp'), tBu = w('L2', 'broken'), tTen = w('L2', 'ten');
  const TL0 = w('L2', 'they'), TL1 = L3e - 0.2;           // time-lapse 0 → 1
  const RW0 = L4 - 0.1, RW1 = L4 + 1.4;                   // rewind 1 → empty plot
  const TITLE = L4 + 0.9, TOUT = to - 0.4;
  const CHIPS = [['before you start', w('L4', 'order')], ['foundation', w('L4', 'meet')], ['structure', w('L4', 'building')], ['services', w('L4', 'exactly')], ['finishing', w('L4', 'avoid')], ['payments', w('L4', 'one')]];

  const WIDE = { s: 31, yaw: -0.7, pitch: 0.9, tx: 960, ty: 600, fx: 15, fy: 18, fz: 4 };
  const WIDE2 = { s: 30, yaw: -0.62, pitch: 0.9, tx: 960, ty: 600, fx: 15, fy: 18, fz: 4 };
  const ORB = { s: 27.5, yaw: -0.28, pitch: 0.92, tx: 960, ty: 620, fx: 15, fy: 19, fz: 8 };
  const TT = { s: 28, yaw: -0.5, pitch: 0.86, tx: 960, ty: 400, fx: 15, fy: 18, fz: 2 }, TT2 = { s: 29.5, yaw: -0.44, pitch: 0.86, tx: 960, ty: 400, fx: 15, fy: 18, fz: 2 };
  const keys = [HOLD(0, WIDE), HOLD(TL0, WIDE2), HOLD(TL1, ORB), HOLD(L4 + 0.2, ORB), HOLD(TITLE + 0.3, TT), HOLD(to + 0.4, TT2)];

  function update(t) {
    if (t < from || t >= to + 0.05) return;
    // fast time-lapse, then rewind to the empty plot for chapter 1 (framework default resumes at 0.02)
    let u = 0;
    if (t < RW0) u = smooth(U.prog(t, TL0, TL1));
    else u = 1 - smooth(U.prog(t, RW0, RW1)) * 0.98;
    S.timelapse(u);
    // the four problems: a short red flash on the matching part as each word lands (only while that stage exists)
    env.counter(0, U.prog(t, tTen - 0.2, tTen + 0.3) * (1 - U.prog(t, to - 0.4, to)));
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const tag = (s, p, t0, t1, col, dy = -40) => { const a = U.prog(t, t0, t0 + 0.25) * (1 - U.prog(t, t1, t1 + 0.3)); if (a <= 0) return; O.tag(s, p[0], p[1] + dy, 32, '#fff', col, a, U.backOut(a)); };
    const RED = '#D93A2B', end = TL0 + 3.2;
    // four problems popping around the empty plot
    const P = [['cracks', [7, 10, 2], tCr], ['leaks', [23, 12, 2], tLe], ['damp walls', [8, 30, 2], tDa], ['broken budgets', [22, 31, 2], tBu]];
    P.forEach(([s, q, t0]) => { const p = env.scr(...q); tag('✗ ' + s, p, t0, end, RED, 0); env.ring(p, t, t0 + 0.02, RED, 10, 110); });
    // "the same ten mistakes … site after site" card on the left during the time-lapse
    const ca = U.prog(t, tTen - 0.1, tTen + 0.3) * (1 - U.prog(t, L3 - 0.2, L3 + 0.2));
    if (ca > 0) { env.card(70, 300, 560, 140, ca); O.text('THE SAME', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6); O.text('ten mistakes, site after site', 110, 398, 46, env.INK, 700, 'left', ca, 'Cormorant'); }
    const cb = U.prog(t, w('L3', 'avoided') - 0.2, w('L3', 'avoided') + 0.2) * (1 - U.prog(t, L4 - 0.3, L4 + 0.1));
    if (cb > 0) { env.card(70, 300, 560, 140, cb); O.text('THE GOOD NEWS', 110, 345, 24, '#9FE3D6', 800, 'left', cb, 'Inter', 6); O.text('every one can be avoided', 110, 398, 46, env.INK, 700, 'left', cb, 'Cormorant'); }
    // title + six stage chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(420, 690, 1080, 170, 1); env.slam('10 Construction Mistakes', 960, 778, 88, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 300 * e, 832, 600 * e, 7); ctx.restore();
      const xs = [554, 755, 921, 1080, 1235, 1398];   // chip centres, group centred on 960
      CHIPS.forEach(([s, t0], i) => { const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, xs[i], 910, 26, '#fff', i === 0 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['Cracks', 'leaks', 'damp', 'budgets', 'ten', 'mistakes', 'avoided', 'order', 'avoid'] };
}
