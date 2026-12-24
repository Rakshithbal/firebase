// Y08 chapter 6 — A worked example. Calculator inputs fill in (area · 2 floors · your city · standard) and the massing matches → a range bar with a
// "demo values" tag (no numbers) → add-ons (compound wall, sump, basic interiors) stack on top of the range and drop on the site → "realistic budget →
// bank + contractors" → three quote cards line up against the same list; the cheapest one is missing plastering on the compound wall and the electrical
// fittings (red) → teal "now the comparison is fair". No real rates anywhere.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const P = U.prog, E = U.easeOut;
  const w = (id, word) => tl.word(id, word);
  const B = {
    s2: tl.start('S6_2'), area: w('S6_2', 'area'), two: w('S6_2', 'two'), city: w('S6_2', 'city'), standard: w('S6_2', 'standard'),
    s3: tl.start('S6_3'), range: w('S6_3', 'range'),
    s4: tl.start('S6_4'), add: w('S6_4', 'add'), compound: w('S6_4', 'compound'), sump: w('S6_4', 'sump'), interiors: w('S6_4', 'interiors'),
    s5: tl.start('S6_5'), realistic: w('S6_5', 'realistic'), bank: w('S6_5', 'bank'), contractors: w('S6_5', 'contractors'),
    s6: tl.start('S6_6'), three: w('S6_6', 'three'), line: w('S6_6', 'line'), same: w('S6_6', 'same'),
    s7: tl.start('S6_7'), cheaper: w('S6_7', 'cheaper'), exclude: w('S6_7', 'exclude'), plastering: w('S6_7', 'plastering'), electrical: w('S6_7', 'electrical'),
    s8: tl.start('S6_8'), fair: w('S6_8', 'fair'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  // camera: house right (default family) → closer on the front setback for the add-ons → back out for the quotes
  const A = { s: 17, yaw: -0.55, pitch: 0.86, tx: 1220, ty: 600, fx: 15, fy: 18, fz: 9 }, A2 = Object.assign({}, A, { s: 17.8, yaw: -0.6 });
  const F = { s: 24, yaw: -0.48, pitch: 0.92, tx: 1260, ty: 620, fx: 15, fy: 8, fz: 4 }, F2 = Object.assign({}, F, { s: 25.5, yaw: -0.52 });
  const Q = { s: 16.5, yaw: -0.66, pitch: 0.86, tx: 1330, ty: 600, fx: 15, fy: 18, fz: 9 }, Q2 = Object.assign({}, Q, { s: 17.2, yaw: -0.72 });
  const keys = [H(from + 1.0, A), H(B.s4 - 0.4, A2), H(B.s4 + 0.9, F), H(B.s6 - 0.9, F2), H(B.s6 + 0.4, Q), H(to + 0.6, Q2)];

  function update(t) {
    if (!inWin(t)) return; const { M } = env;
    M.setArea(0.6);
    M.setFloors(1 + env.smooth(P(t, B.two - 0.1, B.two + 0.9)));
    M.setFinish(0.5 * env.smooth(P(t, B.standard - 0.1, B.standard + 0.8)));
    M.wall.set(P(t, B.compound - 0.1, B.compound + 0.7));
    M.sump.set(P(t, B.sump - 0.1, B.sump + 0.7));
    M.interiors.set(P(t, B.interiors - 0.1, B.interiors + 0.7));
  }

  // ---- 2D helpers
  const card = env.card;
  function tick(x, y, k, color, s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 4 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 8 * s, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 8 * s + 6 * s * k1, y + 6 * s * k1); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 2 * s + 12 * s * k2, y + 6 * s - 14 * s * k2); } ctx.stroke(); ctx.restore(); }
  function pill(x, y, wdt, h, fill, a) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(x, y, wdt, h, h / 2); ctx.fill(); ctx.restore(); }
  const demoTag = (x, y, a) => O.tag('demo values', x, y, 20, '#4A2410', '#FFD9B0', a, 1);

  function draw(t) {
    if (!inWin(t)) return; const f = fo(t);
    env.chapterCard(t, 6, 'A worked example', from + 0.4);
    ctx.save(); ctx.globalAlpha = f;

    // ---- calculator card (S6_2 – S6_5)
    const ca = P(t, B.s2 - 0.4, B.s2 + 0.1) * (1 - P(t, B.s6 - 0.7, B.s6 - 0.2));
    if (ca > 0) {
      const X = 70, Y = 300, Wd = 690; const rangeA = P(t, B.range - 0.3, B.range + 0.2);
      const addN = [B.compound, B.sump, B.interiors].filter((x) => t > x - 0.05).length;
      const Hh = 330 + 150 * rangeA + 56 * P(t, B.compound - 0.2, B.compound + 0.3);
      card(X, Y, Wd, Hh, ca);
      O.text('THE FAMILY\u2019S INPUTS', X + 40, Y + 46, 22, SOFT, 800, 'left', ca, 'Inter', 5);
      const rows = [['Built-up area', B.area], ['Floors', B.two], ['City', B.city], ['Finish', B.standard]];
      rows.forEach(([lab, t0], i) => {
        const y = Y + 100 + i * 56, a = ca * P(t, t0 - 0.35, t0 + 0.05), k = P(t, t0 - 0.1, t0 + 0.5);
        O.text(lab, X + 40, y, 32, INK, 700, 'left', ca, 'Cormorant');
        if (i === 0) { pill(X + 300, y - 7, 300, 14, 'rgba(255,230,205,0.18)', ca); pill(X + 300, y - 7, 300 * 0.6 * E(k), 14, BRAND.orange, a);
          if (k > 0) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X + 300 + 300 * 0.6 * E(k), y, 12, 0, 7); ctx.fill(); ctx.restore(); } }
        if (i === 1) { ['1', '2', '3'].forEach((n, j) => { const on = j === 1 && k > 0.3; pill(X + 300 + j * 70, y - 20, 56, 40, on ? BRAND.orange : 'rgba(255,230,205,0.14)', ca);
          O.text(n, X + 328 + j * 70, y + 1, 26, on ? '#fff' : 'rgba(255,240,225,0.6)', 800, 'center', ca); }); }
        if (i === 2) { pill(X + 300, y - 20, 250, 40, 'rgba(255,230,205,0.14)', ca); O.text(k > 0.2 ? 'Your city' : 'Select…', X + 322, y + 1, 24, k > 0.2 ? '#fff' : 'rgba(255,240,225,0.5)', 700, 'left', ca);
          O.text('\u25BE', X + 528, y + 1, 22, SOFT, 800, 'center', ca); }
        if (i === 3) { ['basic', 'standard', 'premium'].forEach((n, j) => { const on = j === 1 && k > 0.3; pill(X + 300 + j * 118, y - 20, 108, 40, on ? BRAND.orange : 'rgba(255,230,205,0.14)', ca);
          O.text(n, X + 354 + j * 118, y + 1, 20, on ? '#fff' : 'rgba(255,240,225,0.6)', 800, 'center', ca); }); }
        if (a > 0) env.ring([X + 20, y], t, t0, BRAND.orange, 6, 40);
      });
      // range bar (no numbers) + add-on blocks stacked on top of it
      if (rangeA > 0) {
        const ry = Y + 360, a = ca * rangeA;
        O.text('ESTIMATE RANGE', X + 40, ry, 20, SOFT, 800, 'left', a, 'Inter', 4); demoTag(X + 470, ry, a);
        pill(X + 40, ry + 34, 600, 22, 'rgba(255,230,205,0.16)', a);
        const g = ctx.createLinearGradient(X + 190, 0, X + 430, 0); g.addColorStop(0, '#FFC27A'); g.addColorStop(1, BRAND.orange);
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(X + 190, ry + 34, 240 * E(rangeA), 22, 11); ctx.fill(); ctx.restore();
        O.text('low', X + 190, ry + 80, 18, 'rgba(255,240,225,0.7)', 700, 'center', a); O.text('high', X + 430, ry + 80, 18, 'rgba(255,240,225,0.7)', 700, 'center', a);
        // add-ons: blocks that extend the range to the right
        const adds = [['Compound wall', B.compound, '#E9B98A'], ['Sump', B.sump, '#5FA8A0'], ['Basic interiors', B.interiors, '#D98657']];
        let x = X + 430;
        adds.forEach(([lab, t0, col], i) => { const k = P(t, t0 - 0.1, t0 + 0.45); if (k <= 0) return; const wdt = [70, 50, 80][i];
          ctx.save(); ctx.globalAlpha *= a * k; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x + 4, ry + 34 - (1 - E(k)) * 40, wdt - 6, 22, 6); ctx.fill(); ctx.restore();
          O.tag('+ ' + lab, X + 120 + i * 190, ry + 124, 18, '#fff', col === '#5FA8A0' ? TEAL : env.DEEP, a * k, U.backOut(k)); x += wdt; });
        if (addN === 3) { const k = P(t, B.interiors + 0.4, B.interiors + 0.9); O.text('estimate + add-ons', X + 560, ry + 80, 18, SOFT, 800, 'center', a * k, 'Inter', 1); }
      }
      O.text('[example only \u00B7 check against the live calculator]', X + 40, Y + Hh - 22, 16, 'rgba(255,230,205,0.7)', 600, 'left', ca);
    }
    // site tags for the add-ons
    const { M } = env;
    [['compound wall', B.compound, M.wall.pos], ['sump', B.sump, M.sump.pos], ['basic interiors', B.interiors, M.interiors.pos]].forEach(([lab, t0, p]) => {
      const a = P(t, t0 + 0.2, t0 + 0.5) * (1 - P(t, B.s6 - 0.9, B.s6 - 0.4)); if (a <= 0) return; const q = env.scr(p[0], p[1], p[2] + 1.5);
      O.tag(lab, q[0], q[1] - 40, 22, '#fff', BRAND.orange, a, U.backOut(a)); });

    // ---- realistic budget → bank + contractors (S6_5)
    const ba = P(t, B.realistic - 0.3, B.realistic + 0.2) * (1 - P(t, B.s6 - 0.7, B.s6 - 0.2));
    if (ba > 0) { const X = 70, Y = 830 - 40; card(X, Y - 60, 690, 110, ba);
      O.text('Realistic budget', X + 40, Y - 8, 40, INK, 700, 'left', ba, 'Cormorant');
      [['Bank', B.bank], ['Contractors', B.contractors]].forEach(([lab, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.4); if (k <= 0) return; const x = X + 380 + i * 160;
        O.text('\u2192', x - 26, Y - 6, 30, SOFT, 800, 'center', ba * k); O.tag(lab, x + 50, Y - 6, 24, '#fff', TEAL, ba * k, U.backOut(k)); }); }

    // ---- three quote cards (S6_6 – S6_8)
    const qa = P(t, B.s6 - 0.2, B.three + 0.3);
    if (qa > 0) {
      const ROWS = ['Structure', 'Finishes', 'Services', 'Wall plastering', 'Electrical fittings', 'Labour'];
      const names = ['Quote A', 'Quote B', 'Quote C']; const Y = 300, Wc = 232, Hc = 470;
      O.text('SAME LIST \u00B7 SAME SCOPE', 70, Y - 26, 20, SOFT, 800, 'left', qa * P(t, B.line - 0.2, B.line + 0.3), 'Inter', 4);
      names.forEach((nm, j) => {
        const k = P(t, B.three - 0.25 + j * 0.25, B.three + 0.25 + j * 0.25); if (k <= 0) return; const X = 70 + j * (Wc + 22), a = qa * k, cheap = j === 1;
        const exp = cheap && t > B.exclude - 0.2;
        ctx.save(); ctx.translate(0, (1 - E(k)) * 30); card(X, Y, Wc, Hc, a);
        O.text(nm, X + 24, Y + 44, 34, INK, 700, 'left', a, 'Cormorant');
        // total as a bar (no amounts): the cheap one is visibly shorter
        const tb = P(t, B.line - 0.2, B.line + 0.5); const len = cheap ? 0.56 : [0.9, 0, 0.84][j];
        pill(X + 24, Y + 72, Wc - 48, 12, 'rgba(255,230,205,0.16)', a); pill(X + 24, Y + 72, (Wc - 48) * len * E(tb), 12, cheap ? '#FFC27A' : SOFT, a);
        if (cheap) { const ck = P(t, B.cheaper - 0.2, B.cheaper + 0.3); O.tag('much cheaper', X + Wc / 2, Y + 104, 18, '#4A2410', '#FFD9B0', a * ck, U.backOut(ck)); }
        ROWS.forEach((r, i) => {
          const y = Y + 150 + i * 50, lk = P(t, B.line + i * 0.18, B.line + 0.4 + i * 0.18);
          const miss = cheap && ((i === 3 && t > B.plastering - 0.1) || (i === 4 && t > B.electrical - 0.1));
          const mk = cheap ? (i === 3 ? P(t, B.plastering - 0.1, B.plastering + 0.3) : i === 4 ? P(t, B.electrical - 0.1, B.electrical + 0.3) : 0) : 0;
          if (miss) { ctx.save(); ctx.globalAlpha *= a * mk; ctx.fillStyle = 'rgba(217,58,43,0.28)'; ctx.beginPath(); ctx.roundRect(X + 12, y - 20, Wc - 24, 40, 10); ctx.fill(); ctx.restore(); }
          O.text(r, X + 22, y, 19, miss ? '#FFD0C8' : 'rgba(255,240,225,0.88)', 700, 'left', a);
          if (miss) { O.text('\u2717', X + Wc - 32, y + 1, 26, RED, 800, 'center', a * mk); if (i === 3) env.ring([X + Wc - 32, y], t, B.plastering, RED, 8, 60); if (i === 4) env.ring([X + Wc - 32, y], t, B.electrical, RED, 8, 60); }
          else if (!(cheap && (i === 3 || i === 4) && exp)) tick(X + Wc - 32, y, lk, TEAL);
        });
        if (cheap) { const mk = P(t, B.electrical + 0.5, B.electrical + 0.9); O.text('missing items', X + Wc / 2, Y + Hc - 24, 18, RED, 800, 'center', a * mk, 'Inter', 2); }
        ctx.restore();
      });
      O.text('[example only \u00B7 check against the live calculator]', 70, Y + Hc + 32, 16, 'rgba(90,40,15,0.75)', 600, 'left', qa);
      // fair comparison
      const fa = P(t, B.s8 - 0.2, B.s8 + 0.3);
      if (fa > 0) { const X = 70, Y2 = Y + Hc + 60; ctx.save(); ctx.globalAlpha *= fa; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.roundRect(X, Y2, 3 * Wc + 44, 70, 35); ctx.fill(); ctx.restore();
        tick(X + 44, Y2 + 35, P(t, B.s8, B.s8 + 0.4), '#fff', 1.4); O.text('Now the comparison is fair', X + 80, Y2 + 36, 38, '#fff', 700, 'left', fa, 'Cormorant');
        env.ring([X + 44, Y2 + 35], t, B.fair, TEAL, 10, 90); }
    }
    ctx.restore();
  }

  return { from, to, keys, update, draw, words: ['family', 'area', 'two', 'city', 'standard', 'range', 'compound', 'sump', 'interiors', 'realistic', 'bank', 'contractors', 'three', 'quotes', 'same', 'cheaper', 'plastering', 'electrical', 'fittings', 'fair'] };
};
