// Y08 chapter 2 — Inputs. A calculator card on the left: Area slider (S2_2, "built-up area, not plot size": the plot outline vs a teal footprint outline
// on the massing), Floors stepper (S2_3), City dropdown "Your city" (S2_4), Finish selector basic · standard · premium (S2_5), and an ESTIMATE range bar
// under them (labels only, "demo values"). S2_6–S2_9: each change animates the massing AND moves the range bar right — add a floor (2 → 3), increase
// the area (0.5 → 0.9), basic → premium (a jump). The active control is orange. No numbers anywhere.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK } = env;
  const TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const P = U.prog, E = U.easeOut, sm = env.smooth;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z'-]/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S2_1'), area: w('S2_2', 'built-up'), plot: w('S2_2', 'plot'), construct: w('S2_2', 'construct'),
    floors: w('S2_3', 'floors'), city: w('S2_4', 'city'), vary: w('S2_4', 'vary'),
    finish: w('S2_5', 'finish'), basic: w('S2_5', 'basic'), premium: w('S2_5', 'premium'),
    watch: tl.start('S2_6'), result: w('S2_6', 'result'),
    addFloor: w('S2_7', 'floor'), rises1: w('S2_7', 'rises'),
    incArea: w('S2_8', 'area'), rises2: w('S2_8', 'rises'),
    move: tl.start('S2_9'), prem2: w('S2_9', 'premium'), jumps: w('S2_9', 'jumps'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  // default framing (house right of centre), gentle pushes; a little closer for the input intro, then back out so 3 floors fit
  const A = { s: 17, yaw: -0.55, pitch: 0.86, tx: 1240, ty: 610, fx: 15, fy: 18, fz: 9 }, A2 = Object.assign({}, A, { s: 18, yaw: -0.6 });
  const C = { s: 14.2, yaw: -0.62, pitch: 0.84, tx: 1250, ty: 660, fx: 15, fy: 18, fz: 13 }, C2 = Object.assign({}, C, { s: 14.6, yaw: -0.5 });
  const keys = [H(from + 1.0, A), H(B.watch - 0.8, A2), H(B.watch + 0.4, C), H(to + 0.6, C2)];

  // the three changes (S2_7..S2_9) and the bar position they drive
  const kF = (t) => sm(P(t, B.addFloor - 0.1, B.addFloor + 1.4));
  const kA = (t) => sm(P(t, B.incArea - 0.1, B.incArea + 1.4));
  const kQ = (t) => sm(P(t, B.prem2 - 0.2, B.jumps + 0.3));
  // finish selector intro: basic → premium preview on S2_5, then back to basic until S2_9
  const kQi = (t) => sm(P(t, B.premium - 0.2, B.premium + 0.6)) * (1 - sm(P(t, B.watch - 0.8, B.watch)));

  function update(t) {
    if (!inWin(t)) return;
    const M = env.M;
    M.setFloors(2 + kF(t));
    M.setArea(0.5 + 0.4 * kA(t));
    M.setFinish(Math.max(kQi(t) * 0.6, kQ(t)));
    // "not the plot size": the plot outline drops in on "plot" and leaves before the changes
    M.plotTag.set(P(t, B.plot - 0.2, B.plot + 0.5) * (1 - P(t, B.floors + 0.3, B.floors + 0.9)));
  }

  // ---- 2D helpers
  function pill(x, y, wd, h, a, active, label, sub) {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = active ? 'rgba(239,75,6,0.22)' : 'rgba(255,230,205,0.10)'; ctx.strokeStyle = active ? BRAND.orange : 'rgba(255,222,190,0.35)';
    ctx.lineWidth = active ? 3 : 1.5; ctx.beginPath(); ctx.roundRect(x, y, wd, h, 16); ctx.fill(); ctx.stroke(); ctx.restore();
    O.text(label, x + 22, y + h / 2 - (sub ? 9 : 0), 26, active ? '#FFFFFF' : INK, 800, 'left', a, 'Inter');
    if (sub) O.text(sub, x + 22, y + h / 2 + 17, 17, active ? SOFT : 'rgba(255,240,225,0.75)', 700, 'left', a, 'Inter', 2);
  }
  function knob(x, y, r, a, col) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
  function track(x, y, wd, frac, a, col) {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,230,205,0.18)'; ctx.beginPath(); ctx.roundRect(x, y - 4, wd, 8, 4); ctx.fill();
    ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y - 4, Math.max(8, wd * frac), 8, 4); ctx.fill(); ctx.restore();
  }
  function dashedPoly(pts, a, col, lw = 4) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash([12, 9]);
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke(); ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 2, 'Inputs', from + 0.4);
    // calculator card: appears with S2_1, rows on their words
    const ca = P(t, B.s1 + 0.6, B.s1 + 1.1) * f; if (ca <= 0) return;
    const X = 70, Y = 300, Wd = 640;
    const rows = [B.area, B.floors, B.city, B.finish];
    const shown = rows.filter((r) => t > r - 0.3).length;
    const Hh = 96 + shown * 104 + (t > B.watch - 0.6 ? 150 : 0);
    env.card(X, Y, Wd, Hh, ca);
    O.text('COST CALCULATOR', X + 40, Y + 48, 22, SOFT, 800, 'left', ca, 'Inter', 6);
    O.text('demo values', X + Wd - 40, Y + 48, 18, 'rgba(255,240,225,0.7)', 700, 'right', ca, 'Inter', 2);
    // which control is active right now
    const activeAt = (i) => {
      if (t < B.watch - 0.4) { const r = rows[i], nx = rows[i + 1] ?? B.watch - 0.4; return t > r - 0.3 && t < nx - 0.3; }
      return (i === 1 && t > B.addFloor - 0.4 && t < B.incArea - 0.4) || (i === 0 && t > B.incArea - 0.4 && t < B.move - 0.2) || (i === 3 && t > B.move - 0.2);
    };
    const RX = X + 32, RW = Wd - 64, RH = 84;
    // row 1: Area slider
    const r1 = E(P(t, B.area - 0.3, B.area + 0.2)) * ca;
    if (r1 > 0) { const y = Y + 80; const act = activeAt(0); pill(RX, y, RW, RH, r1, act, 'Built-up area', 'NOT THE PLOT SIZE');
      const fr = 0.45 + 0.4 * kA(t); track(RX + 300, y + RH / 2, 250, fr, r1, act ? BRAND.orange : TEAL); knob(RX + 300 + 250 * fr, y + RH / 2, 12, r1, act ? BRAND.orange : TEAL); }
    // row 2: Floors stepper
    const r2 = E(P(t, B.floors - 0.3, B.floors + 0.2)) * ca;
    if (r2 > 0) { const y = Y + 184; const act = activeAt(1); pill(RX, y, RW, RH, r2, act, 'Floors', 'G + 1, G + 2 …');
      const n = 2 + (kF(t) > 0.5 ? 1 : 0); const bx = RX + 360;
      [['−', bx], ['+', bx + 160]].forEach(([s, x]) => { ctx.save(); ctx.globalAlpha *= r2; ctx.strokeStyle = act ? BRAND.orange : 'rgba(255,222,190,0.6)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y + RH / 2, 20, 0, 7); ctx.stroke(); ctx.restore();
        O.text(s, x, y + RH / 2 + 1, 30, INK, 700, 'center', r2, 'Inter'); });
      O.text(String(n), bx + 80, y + RH / 2 + 2, 40, act ? BRAND.orange : INK, 700, 'center', r2, 'Cormorant');
      if (act && t > B.addFloor - 0.2) env.ring([bx + 160, y + RH / 2], t, B.addFloor, BRAND.orange, 10, 60); }
    // row 3: City dropdown
    const r3 = E(P(t, B.city - 0.3, B.city + 0.2)) * ca;
    if (r3 > 0) { const y = Y + 288; const act = activeAt(2); pill(RX, y, RW, RH, r3, act, 'City', 'COSTS VARY BY PLACE');
      ctx.save(); ctx.globalAlpha *= r3; ctx.fillStyle = 'rgba(255,240,225,0.12)'; ctx.strokeStyle = 'rgba(255,222,190,0.45)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.roundRect(RX + 300, y + 18, 250, RH - 36, 12); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(RX + 518, y + RH / 2 - 4); ctx.lineTo(RX + 526, y + RH / 2 + 4); ctx.lineTo(RX + 534, y + RH / 2 - 4); ctx.stroke(); ctx.restore();
      O.text('Your city', RX + 320, y + RH / 2 + 1, 24, INK, 700, 'left', r3, 'Inter'); }
    // row 4: Finish selector
    const r4 = E(P(t, B.finish - 0.3, B.finish + 0.2)) * ca;
    if (r4 > 0) { const y = Y + 392; const act = activeAt(3); pill(RX, y, RW, RH, r4, act, 'Finish', 'FLOORS · FITTINGS');
      const q = Math.max(kQi(t) * 0.6, kQ(t)); const sel = q > 0.8 ? 2 : (t > B.basic - 0.2 && t < B.premium - 0.2) || q < 0.25 ? 0 : 1;
      ['basic', 'standard', 'premium'].forEach((s, i) => { const x = RX + 280 + i * 92, on = i === sel;
        ctx.save(); ctx.globalAlpha *= r4; ctx.fillStyle = on ? (act ? BRAND.orange : TEAL) : 'rgba(255,230,205,0.12)'; ctx.beginPath(); ctx.roundRect(x, y + 24, 86, RH - 48, 18); ctx.fill(); ctx.restore();
        O.text(s, x + 43, y + RH / 2 + 1, 17, on ? '#fff' : 'rgba(255,240,225,0.8)', 800, 'center', r4, 'Inter'); });
      if (t > B.jumps - 0.2) env.ring([RX + 280 + 2 * 92 + 43, y + RH / 2], t, B.jumps, BRAND.orange, 10, 70); }
    // ESTIMATE range bar (labels only), from S2_6
    const ea = E(P(t, B.watch - 0.6, B.watch - 0.1)) * ca;
    if (ea > 0) { const y = Y + 500; const bx = RX + 8, bw = RW - 16;
      O.text('ESTIMATE RANGE', bx, y + 20, 20, SOFT, 800, 'left', ea, 'Inter', 5);
      const shift = 0.18 * kF(t) + 0.18 * kA(t) + 0.28 * kQ(t); const lo = 0.06 + shift, hi = 0.36 + shift * 1.05;
      ctx.save(); ctx.globalAlpha *= ea; ctx.fillStyle = 'rgba(255,230,205,0.14)'; ctx.beginPath(); ctx.roundRect(bx, y + 44, bw, 26, 13); ctx.fill();
      const g = ctx.createLinearGradient(bx + bw * lo, 0, bx + bw * hi, 0); g.addColorStop(0, '#FFB37E'); g.addColorStop(1, BRAND.orange); ctx.fillStyle = g;
      ctx.beginPath(); ctx.roundRect(bx + bw * lo, y + 44, bw * (hi - lo), 26, 13); ctx.fill(); ctx.restore();
      O.text('lower', bx, y + 96, 17, 'rgba(255,240,225,0.65)', 700, 'left', ea, 'Inter', 2); O.text('higher', bx + bw, y + 96, 17, 'rgba(255,240,225,0.65)', 700, 'right', ea, 'Inter', 2);
      // a small arrow + label on each change
      [[B.rises1, 'rises'], [B.rises2, 'rises again'], [B.jumps, 'jumps']].forEach(([t0, s]) => { const a = P(t, t0 - 0.15, t0 + 0.2) * (1 - P(t, t0 + 1.4, t0 + 1.9)) * ea; if (a <= 0) return;
        O.tag('↑ ' + s, bx + bw * hi, y + 18, 22, '#fff', BRAND.orange, a, U.backOut(Math.min(1, a))); });
      O.text('demo values · use the live calculator', bx + bw / 2, y + 128, 16, 'rgba(255,240,225,0.6)', 700, 'center', ea, 'Inter', 2); }

    // on the model: plot outline (orange, from the kit) vs the built-up footprint (teal dashed) on "construct"/"plot"
    const fa = P(t, B.construct - 0.3, B.construct + 0.3) * (1 - P(t, B.floors + 0.3, B.floors + 0.9)) * f;
    if (fa > 0) { const M = env.M, [x0, y0, x1, y1] = M.footprint(), z = 1.3;
      dashedPoly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => env.scr(x, y, z)), fa, TEAL, 5);
      const p = env.scr((x0 + x1) / 2, y0, z); O.tag('built-up area', p[0] - 40, p[1] + 40, 26, '#fff', TEAL, fa, U.backOut(fa));
      const pa = P(t, B.plot - 0.1, B.plot + 0.3) * (1 - P(t, B.floors + 0.3, B.floors + 0.9)) * f;
      if (pa > 0) { const q = env.scr(3, 37, 3); O.tag('plot size', q[0], q[1] - 40, 26, '#fff', BRAND.orange, pa, U.backOut(pa)); } }
  }

  return { from, to, keys, update, draw, words: ['built-up', 'area', 'construct', 'plot', 'floors', 'city', 'finish', 'basic', 'premium', 'floor', 'rises', 'increase', 'jumps'] };
};
