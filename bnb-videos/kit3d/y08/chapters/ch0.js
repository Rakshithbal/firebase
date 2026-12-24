// Y08 part 0 — OPENING (0 – ~24.5 s). "How much will my house cost?" as a big quote card over a ghosted massing; the four cost factors pop as chips
// while the massing reacts (size → footprint, floors → a floor rises, city → a pin, finishes → premium look); a calculator card slides in from the
// left ("about a minute"); title "Cost Calculator Explained" with four chips. No numbers anywhere.
export default function (env) {
  const { U, tl, BRAND, HOLD, smooth, M, O, ctx, DEEP, INK } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L1 = tl.start('L1'), L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5');
  const tHard = w('L2', 'hardest'), tSize = w('L3', 'size'), tFl = w('L3', 'floors'), tCity = w('L3', 'city'), tFin = w('L3', 'finishes'), tChange = w('L3', 'change');
  const tCalc = w('L4', 'calculator'), tMin = w('L4', 'minute');
  const TITLE = L5 + 0.3, TOUT = to - 0.4;
  const CHIPS = [['inputs', w('L5', 'use')], ['reading the result', w('L5', 'read')], ["what's left out", w('L5', 'against')], ['comparing quotes', w('L5', 'quotes')]];

  const Q = { s: 15, yaw: -0.62, pitch: 0.86, tx: 960, ty: 640, fx: 15, fy: 18, fz: 9 }, Q2 = { s: 15.6, yaw: -0.56, pitch: 0.86, tx: 960, ty: 640, fx: 15, fy: 18, fz: 9 };
  const F = { s: 16.2, yaw: -0.5, pitch: 0.86, tx: 1010, ty: 620, fx: 15, fy: 18, fz: 10 };
  const CALC = { s: 17, yaw: -0.55, pitch: 0.86, tx: 1240, ty: 600, fx: 15, fy: 18, fz: 9 }, CALC2 = { s: 17.6, yaw: -0.5, pitch: 0.86, tx: 1240, ty: 600, fx: 15, fy: 18, fz: 9 };
  const TT = { s: 15.2, yaw: -0.5, pitch: 0.86, tx: 960, ty: 400, fx: 15, fy: 18, fz: 9 }, TT2 = { s: 15.8, yaw: -0.45, pitch: 0.86, tx: 960, ty: 400, fx: 15, fy: 18, fz: 9 };
  const keys = [HOLD(0, Q), HOLD(L3 - 0.4, Q2), HOLD(L3 + 0.8, F), HOLD(L4 - 0.2, F), HOLD(L4 + 1.0, CALC), HOLD(L5 - 0.3, CALC2), HOLD(TITLE + 0.6, TT), HOLD(to + 0.4, TT2)];

  // massing reactions in L3, eased back to the framework defaults (area 0.6, 2 floors, basic) before the title
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    M.ghost.set(0.85 * (1 - smooth(U.prog(t, L3 - 0.6, L3 + 0.4))));
    const rel = smooth(U.prog(t, L5 - 1.2, L5 + 0.4));   // return to defaults
    const area = 0.6 + 0.35 * smooth(U.prog(t, tSize - 0.1, tSize + 0.6)) * (1 - rel);
    const floors = 2 + smooth(U.prog(t, tFl - 0.1, tFl + 0.7)) * (1 - rel);
    const fin = smooth(U.prog(t, tFin - 0.1, tFin + 0.7)) * (1 - rel);
    M.setArea(area); M.setFloors(floors); M.setFinish(fin);
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    // L1–L2: the question as a big centred quote card
    const qa = U.prog(t, L1 - 0.2, L1 + 0.3) * (1 - U.prog(t, L3 - 0.5, L3 - 0.1));
    if (qa > 0) { const e = U.easeOut(U.prog(t, L1 - 0.2, L1 + 0.5)); ctx.save(); ctx.globalAlpha *= qa; ctx.translate(0, 20 * (1 - e));
      env.card(410, 300, 1100, 200, 1);
      O.text('\u201C', 470, 380, 120, BRAND.orange, 700, 'left', 1, 'Cormorant');
      env.slam('How much will my house cost?', 970, 395, 76, t, L1 + 0.05);
      const ha = U.prog(t, tHard - 0.1, tHard + 0.3);
      if (ha > 0) { O.text('the first question · and the hardest', 960, 460, 26, '#FFB37E', 800, 'center', ha, 'Inter', 4); }
      ctx.restore(); }
    // L3: four factor chips + a city pin
    const fa = U.prog(t, tSize - 0.2, tSize + 0.1) * (1 - U.prog(t, L4 - 0.4, L4));
    if (fa > 0) {
      env.card(70, 300, 520, 380, fa);
      O.text('THE PRICE DEPENDS ON', 110, 348, 24, '#FFB37E', 800, 'left', fa, 'Inter', 6);
      [['size', tSize], ['floors', tFl], ['city', tCity], ['finishes', tFin]].forEach(([s, t0], i) => {
        const a = fa * U.prog(t, t0 - 0.1, t0 + 0.2); if (a <= 0) return; const y = 405 + i * 58;
        O.tag(s, 200, y, 34, '#fff', i === 3 || t > t0 + 1.2 ? DEEP : BRAND.orange, a, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.25)));
        env.ring([200, y], t, t0, BRAND.orange, 8, 70); });
      const ca = U.prog(t, tChange - 0.1, tChange + 0.3);
      if (ca > 0) O.text('…and they change over time', 110, 650, 24, INK, 600, 'left', ca * fa, 'Inter');
      // the massing reacts — small tags on the model
      const top = env.scr(...M.topCentre());
      const tg = (s, t0, dy) => { const a = U.prog(t, t0, t0 + 0.25) * (1 - U.prog(t, t0 + 1.4, t0 + 1.7)) * fa; if (a > 0) O.tag(s, top[0] + 160, top[1] + dy, 28, '#fff', BRAND.orange, a, U.backOut(a)); };
      { const fp = M.footprint(); const g = env.scr(fp[2], fp[1], 0); const a = U.prog(t, tSize + 0.2, tSize + 0.45) * (1 - U.prog(t, tSize + 1.6, tSize + 1.9)) * fa; if (a > 0) O.tag('bigger footprint', g[0] + 130, Math.min(860, g[1] - 40), 28, '#fff', BRAND.orange, a, U.backOut(a)); } tg('one more floor', tFl + 0.2, -10); tg('premium finish', tFin + 0.2, 60);
      // city: a pin on the plot corner
      const pa = U.prog(t, tCity - 0.05, tCity + 0.25) * (1 - U.prog(t, tCity + 1.6, tCity + 1.9)) * fa;
      if (pa > 0) { const p = env.scr(28, 38, 0); ctx.save(); ctx.globalAlpha *= pa; ctx.translate(p[0], p[1]); ctx.scale(U.backOut(pa), U.backOut(pa));
        ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(0, -46, 18, Math.PI, 0); ctx.lineTo(0, -6); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -46, 7, 0, 7); ctx.fill(); ctx.restore(); O.tag('your city', p[0] + 70, p[1] - 70, 26, '#fff', DEEP, pa, 1); }
    }
    // L4: the calculator card slides in from the left
    const ka = U.prog(t, tCalc - 0.3, tCalc + 0.2) * (1 - U.prog(t, L5 + 0.1, L5 + 0.5));
    if (ka > 0) { const e = U.easeOut(U.prog(t, tCalc - 0.3, tCalc + 0.4)); ctx.save(); ctx.globalAlpha *= ka; ctx.translate(-120 * (1 - e), 0);
      env.card(70, 250, 600, 420, 1);
      O.text('COST CALCULATOR', 110, 298, 24, '#FFB37E', 800, 'left', 1, 'Inter', 6);
      O.text('A starting estimate', 110, 348, 46, INK, 700, 'left', 1, 'Cormorant');
      const rows = [['Built-up area', 'slider'], ['Floors', '–  2  +'], ['City', 'Your city ▾'], ['Finish', 'basic · standard · premium']];
      rows.forEach(([k, v], i) => { const a = U.prog(t, tCalc + 0.2 + i * 0.25, tCalc + 0.5 + i * 0.25); if (a <= 0) return; const y = 410 + i * 56;
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,240,225,0.10)'; ctx.beginPath(); ctx.roundRect(100, y - 22, 540, 44, 22); ctx.fill(); ctx.restore();
        O.text(k, 124, y + 2, 24, INK, 700, 'left', a, 'Inter');
        if (v === 'slider') { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(380, y - 2, 230, 4); ctx.fillStyle = BRAND.orange; ctx.fillRect(380, y - 2, 140, 4);
          ctx.beginPath(); ctx.arc(520, y, 10, 0, 7); ctx.fill(); ctx.restore(); }
        else O.text(v, 616, y + 2, 22, '#FFD9B8', 600, 'right', a, 'Inter'); });
      const ma = U.prog(t, tMin - 0.2, tMin + 0.2);
      if (ma > 0) { ctx.save(); ctx.globalAlpha *= ma; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(128, 634, 13, 0, 7); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(128, 634); ctx.lineTo(128, 625); ctx.moveTo(128, 634); ctx.lineTo(135, 638); ctx.stroke(); ctx.restore();
        O.text('in about a minute', 152, 636, 26, '#FFB37E', 800, 'left', ma, 'Inter'); env.ring([128, 634], t, tMin, BRAND.orange, 8, 60); }
      ctx.restore(); }
    // L5: title + four chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(420, 690, 1080, 170, 1); env.slam('Cost Calculator Explained', 960, 778, 84, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 300 * e, 832, 600 * e, 7); ctx.restore();
      const xs = [600, 790, 1025, 1260];
      CHIPS.forEach(([s, t0], i) => { const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, xs[i], 910, 26, '#fff', i === 0 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['cost', 'hardest', 'size', 'floors', 'city', 'finishes', 'calculator', 'minute', 'result', 'quotes'] };
}
