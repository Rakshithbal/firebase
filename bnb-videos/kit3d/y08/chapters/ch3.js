// Y08 chapter 3 — Reading the result. S3_1: a TOTAL bar with a red ✗ "don't stop here". S3_2: it splits into a stacked bar of four colour blocks
// (Structure · Finishes · Services · Labour, labels only) while the massing splits into the same four bands (M.split) with 2D labels at bandCentre(i).
// S3_3: "where your money goes". S3_4: a quote's stacked bar below with one block unusually long and one unusually short (red), "spot the odd one".
// No numbers anywhere. House framed right, cards on the left.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK } = env;
  const RED = '#D93A2B', SOFT = '#FFB37E';
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    total: w('S3_1', 'total'), s2: tl.start('S3_2'), parts: w('S3_2', 'parts'),
    words: [w('S3_2', 'structure'), w('S3_2', 'finishes'), w('S3_2', 'services'), w('S3_2', 'labour')],
    s3: tl.start('S3_3'), money: w('S3_3', 'money'),
    s4: tl.start('S3_4'), spot: w('S3_4', 'spot'), quote: w('S3_4', 'quote'), high: w('S3_4', 'high'), low: w('S3_4', 'low'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  // house right of centre; a gentle push while it splits, then a slightly closer hold for the quote compare
  const A = { s: 16.5, yaw: -0.55, pitch: 0.86, tx: 1240, ty: 630, fx: 15, fy: 18, fz: 9 }, A2 = Object.assign({}, A, { s: 17, yaw: -0.6 });
  const C = { s: 16.2, yaw: -0.64, pitch: 0.86, tx: 1270, ty: 640, fx: 15, fy: 18, fz: 10 }, C2 = Object.assign({}, C, { s: 16.8, yaw: -0.68 });
  const keys = [H(from + 0.9, A), H(B.s3 - 0.6, A2), H(B.s3 + 0.6, C), H(to + 0.6, C2)];

  const NAMES = [0, 1, 2, 3].map((i) => env.M.split.name(i));
  const COLS = [0, 1, 2, 3].map((i) => env.M.split.color(i));
  const SHARE = [0.4, 0.3, 0.17, 0.13];            // bar proportions only (no numbers shown)
  const QUOTE = [0.4, 0.46, 0.04, 0.1];            // a quote: finishes unusually long, services unusually short

  function update(t) {
    if (!inWin(t)) return;
    const sp = P(t, B.parts - 0.2, B.parts + 1.2) * (1 - P(t, to - 1.0, to - 0.2));
    env.M.split.set(sp);
  }

  // stacked bar: blocks scale from one TOTAL block into four proportional blocks as k goes 0 → 1
  function stacked(x, y, W, h, shares, cols, k, a, opts = {}) {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = 'rgba(255,230,205,0.14)'; ctx.beginPath(); ctx.roundRect(x, y, W, h, 12); ctx.fill();
    let cx = x; const gap = 6 * k;
    shares.forEach((s, i) => {
      const ww = (W - gap * 3) * s; const col = k > 0 ? cols[i] : SOFT;
      ctx.fillStyle = col; ctx.globalAlpha = a * (opts.dim && opts.dim(i) ? 0.35 : 1);
      ctx.beginPath(); ctx.roundRect(cx, y, Math.max(4, ww), h, i === 0 ? [12, 0, 0, 12] : i === 3 ? [0, 12, 12, 0] : 0); ctx.fill();
      if (opts.red && opts.red(i) > 0) { ctx.globalAlpha = a * opts.red(i); ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(cx - 3, y - 3, Math.max(4, ww) + 6, h + 6, 8); ctx.stroke(); }
      cx += ww + gap;
    });
    ctx.restore();
  }
  function blockMid(x, W, shares, i, k) { let cx = x; const gap = 6 * k; for (let j = 0; j < i; j++) cx += (W - gap * 3) * shares[j] + gap; return cx + (W - gap * 3) * shares[i] / 2; }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 3, 'Reading the result', from + 0.4);
    const X = 110, Wb = 640;
    // ---- main card: TOTAL → split
    const ca = P(t, B.s2 - 0.1, B.s2 + 0.4) * f;
    if (ca > 0) {
      const k = P(t, B.parts - 0.1, B.parts + 0.8);
      const ch = 250 + (t > B.s4 - 0.3 ? 0 : 0);
      env.card(70, 300, 720, ch, ca);
      O.text(k < 0.5 ? 'THE RESULT' : 'WHERE IT GOES', X, 345, 24, SOFT, 800, 'left', ca, 'Inter', 6);
      stacked(X, 370, Wb, 56, k > 0 ? SHARE : [1, 0, 0, 0], COLS, k, ca);
      if (k < 0.5) O.text('TOTAL', X + Wb / 2, 400, 30, '#3A1A0A', 800, 'center', ca * (1 - k * 2), 'Inter', 6);
      // labels appear on their spoken words
      NAMES.forEach((n, i) => { const la = ca * P(t, B.words[i] - 0.1, B.words[i] + 0.25); if (la <= 0) return;
        const mx = blockMid(X, Wb, SHARE, i, k); const ly = 452 + (i % 2) * 34;
        ctx.save(); ctx.globalAlpha *= la; ctx.strokeStyle = COLS[i]; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx, 430); ctx.lineTo(mx, ly - 16); ctx.stroke(); ctx.restore();
        O.text(n, mx, ly, 24, INK, 700, 'center', la, 'Inter'); env.ring([mx, 398], t, B.words[i], COLS[i], 8, 60); });
      // "where your money goes"
      const ma = ca * P(t, B.money - 0.2, B.money + 0.2);
      if (ma > 0) { O.text('That split = where your money goes', X, 528, 30, INK, 700, 'left', ma, 'Cormorant'); ctx.save(); ctx.globalAlpha *= ma; ctx.fillStyle = BRAND.orange; ctx.fillRect(X, 540, 200 * U.easeOut(P(t, B.money, B.money + 0.5)), 4); ctx.restore(); }
    }
    // ---- S3_1: TOTAL alone with a red ✗ "don't stop here"
    const ta = P(t, from + 0.4, from + 0.9) * (1 - P(t, B.s2 - 0.1, B.s2 + 0.4)) * f;
    if (ta > 0) {
      env.card(70, 300, 720, 170, ta);
      O.text('THE RESULT', X, 345, 24, SOFT, 800, 'left', ta, 'Inter', 6);
      stacked(X, 370, Wb, 56, [1, 0, 0, 0], COLS, 0, ta);
      O.text('TOTAL', X + Wb / 2, 400, 30, '#3A1A0A', 800, 'center', ta, 'Inter', 6);
      const xa = ta * P(t, B.total - 0.15, B.total + 0.15);
      if (xa > 0) O.text("✗ don't stop here", X, 448, 28, '#FF8A7A', 800, 'left', xa, 'Inter');
      env.ring([X + Wb - 30, 398], t, B.total, RED, 10, 80);
    }
    // ---- 2D labels on the split massing bands
    const ba = P(t, B.parts + 0.6, B.parts + 1.2) * (1 - P(t, to - 1.2, to - 0.6));
    if (ba > 0) NAMES.forEach((n, i) => { const la = ba * P(t, B.words[i] - 0.1, B.words[i] + 0.3); if (la <= 0) return;
      const p = env.scr(...env.M.split.bandCentre(i)); O.tag(n, p[0] + 70, p[1], 26, '#fff', COLS[i], la, U.backOut(Math.min(1, la))); });
    // ---- S3_4: a quote's stacked bar below — one block unusually long, one unusually short (red)
    const qa = P(t, B.quote - 0.3, B.quote + 0.2) * f;
    if (qa > 0) {
      env.card(70, 590, 720, 200, qa);
      O.text("A CONTRACTOR'S QUOTE", X, 635, 24, SOFT, 800, 'left', qa, 'Inter', 6);
      const rHigh = P(t, B.high - 0.1, B.high + 0.3), rLow = P(t, B.low - 0.1, B.low + 0.3);
      stacked(X, 660, Wb, 46, QUOTE, COLS, 1, qa, { red: (i) => (i === 1 ? rHigh : i === 2 ? rLow : 0) });
      if (rHigh > 0) O.text('unusually high', blockMid(X, Wb, QUOTE, 1, 1), 738, 22, '#FF8A7A', 800, 'center', qa * rHigh, 'Inter');
      if (rLow > 0) O.text('unusually low', blockMid(X, Wb, QUOTE, 2, 1) + 20, 764, 22, '#FF8A7A', 800, 'center', qa * rLow, 'Inter');
      env.ring([blockMid(X, Wb, QUOTE, 1, 1), 683], t, B.high, RED, 10, 90); env.ring([blockMid(X, Wb, QUOTE, 2, 1), 683], t, B.low, RED, 8, 70);
      const sa = qa * P(t, B.spot - 0.1, B.spot + 0.3);
      if (sa > 0) { const p = env.scr(...env.M.topCentre()); O.tag('spot the odd one', p[0], p[1] - 60, 30, '#fff', RED, sa, U.backOut(Math.min(1, sa))); }
    }
  }

  return { from, to, keys, update, draw, words: ['total', 'parts', 'structure', 'finishes', 'services', 'labour', 'split', 'money', 'spot', 'quote', 'high', 'low'] };
};
