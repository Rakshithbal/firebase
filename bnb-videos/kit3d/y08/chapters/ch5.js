// Y08 chapter 5 — Comparing quotes. A 2D compare panel fills the left ~60% (house small and soft on the right).
// S5_1: two quote columns, six matching rows land one by one with teal "match" ticks; "same scope · same finishes · same specs" pills on their words.
// S5_2: Quote B's total bar shrinks much shorter (bar length only — no numbers); its Plastering row flashes red "—" (left out), Flooring gets a red
// "cheaper spec?" flag. S5_3: an "Ask what's missing" card. No amounts anywhere.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    compare: w('S5_1', 'compare'), item: w('S5_1', 'item'), scope: w('S5_1', 'scope'), finishes: w('S5_1', 'finishes'), specs: w('S5_1', 'specifications'),
    much: w('S5_2', 'much'), lower: w('S5_2', 'lower'), leaves: w('S5_2', 'leaves'), out: w('S5_2', 'out'), cheaper: w('S5_2', 'cheaper'),
    ask: w('S5_3', 'ask'), missing: w('S5_3', 'missing'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  // house small and right, leaving the left 60% for the panel
  const A = { s: 12.5, yaw: -0.5, pitch: 0.86, tx: 1560, ty: 600, fx: 15, fy: 18, fz: 9 }, A2 = Object.assign({}, A, { s: 13.2, yaw: -0.6 });
  const keys = [H(from + 1.0, A), H(to + 0.6, A2)];

  const ROWS = ['Structure', 'Plastering', 'Flooring', 'Electrical', 'Plumbing', 'Painting'];
  const r0 = B.compare - 0.1, r1 = B.scope;   // rows land between "compare" and "scope"
  const rowAt = ROWS.map((_, i) => r0 + (r1 - r0) * (i / (ROWS.length - 1)));
  const MISS = 1, CHEAP = 2;   // Plastering left out in B; Flooring cheaper in B

  // panel geometry (left ~60%, below the chapter card, bottom 180 px free)
  const PX = 70, PY = 300, PW = 1060, PH = 560;
  const LX = PX + 44, AX = PX + 470, BX = PX + 750, MX = PX + PW - 60;
  const ROW_Y = (i) => PY + 132 + i * 52;
  const TOT_Y = PY + PH - 70;

  function update(t) {
    if (!inWin(t)) return;
    env.M.ghost.set(0.45 * P(t, from, from + 0.8) * fo(t));   // soft house: the panel is the subject
  }

  function tick(x, y, k, color) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 10, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 10 + 7 * k1, y + 7 * k1); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 3 + 14 * k2, y + 7 - 16 * k2); } ctx.stroke(); ctx.restore(); }
  function cross(x, y, k, color) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; const s = 9 * Math.min(1, k * 1.4);
    ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.restore(); }
  function cell(x, y, a, color, label = 'included') {   // a small "included" chip
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x - 92, y - 17, 184, 34, 17); ctx.fill(); ctx.restore();
    O.text(label, x, y + 1, 20, '#3A1B0B', 800, 'center', a, 'Inter', 1); }
  function bar(x, y, wdt, h, frac, color, a) {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,230,205,0.14)'; ctx.beginPath(); ctx.roundRect(x, y, wdt, h, h / 2); ctx.fill();
    if (frac > 0.002) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, wdt * frac), h, h / 2); ctx.fill(); } ctx.restore(); }
  function pill(s, x, y, a, bg, fg = '#fff') { if (a <= 0.01) return; O.tag(s, x, y, 26, fg, bg, a, U.backOut(Math.min(1, a))); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 5, 'Comparing quotes', from + 0.4);
    const pa = P(t, B.compare - 0.9, B.compare - 0.3) * f; if (pa <= 0) return;
    const e = U.easeOut(pa);
    ctx.save(); ctx.globalAlpha = pa; ctx.translate(-30 * (1 - e), 0);
    env.card(PX, PY, PW, PH, 1);
    O.text('SAME LIST · SIDE BY SIDE', LX, PY + 44, 22, SOFT, 800, 'left', 1, 'Inter', 5);
    O.text('Quote A', AX, PY + 86, 40, INK, 700, 'center', 1, 'Cormorant');
    O.text('Quote B', BX, PY + 86, 40, INK, 700, 'center', 1, 'Cormorant');
    O.text('match', MX, PY + 88, 20, SOFT, 800, 'center', 1, 'Inter', 3);
    ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(LX, PY + 108, PW - 88, 2);

    // rows land one by one with a teal match tick
    const missA = P(t, B.leaves - 0.1, B.leaves + 0.3), cheapA = P(t, B.cheaper - 0.1, B.cheaper + 0.3);
    ROWS.forEach((name, i) => {
      const ra = P(t, rowAt[i] - 0.05, rowAt[i] + 0.3); if (ra <= 0) return; const y = ROW_Y(i), ex = U.easeOut(ra);
      ctx.save(); ctx.globalAlpha *= ra; ctx.translate(0, 12 * (1 - ex));
      O.text(name, LX, y + 2, 32, INK, 700, 'left', 1, 'Cormorant');
      cell(AX, y, 1, '#E9C7A3');
      if (i === MISS && missA > 0) {   // B leaves plastering out: chip turns into a red "—"
        const flash = 0.65 + 0.35 * Math.cos((t - B.leaves) * 9) * (1 - P(t, B.leaves + 1.2, B.leaves + 1.8));
        cell(BX, y, 1 - missA, '#E9C7A3');
        ctx.save(); ctx.globalAlpha *= missA; ctx.fillStyle = `rgba(217,58,43,${0.85 * flash})`; ctx.beginPath(); ctx.roundRect(BX - 92, y - 17, 184, 34, 17); ctx.fill(); ctx.restore();
        O.text('—  missing', BX, y + 1, 20, '#fff', 800, 'center', missA, 'Inter', 1);
      } else if (i === CHEAP && cheapA > 0) {
        cell(BX, y, 1 - cheapA, '#E9C7A3'); cell(BX, y, cheapA, '#F2A996', 'cheaper spec?');
      } else cell(BX, y, 1, '#E9C7A3');
      const tk = P(t, rowAt[i] + 0.15, rowAt[i] + 0.5);
      const bad = (i === MISS && missA > 0.5) || (i === CHEAP && cheapA > 0.5);
      if (bad) cross(MX, y, (i === MISS ? missA : cheapA), RED); else tick(MX, y, tk, TEAL);
      ctx.restore();
      if (i === MISS) env.ring([BX, y], t, B.leaves + 0.05, RED, 12, 110);
      if (i === CHEAP) env.ring([BX, y], t, B.cheaper + 0.05, RED, 12, 110);
    });

    // totals: bar length only, no numbers; B shrinks much shorter on "much lower"
    const ta = P(t, B.much - 0.6, B.much - 0.2);
    if (ta > 0) {
      ctx.save(); ctx.globalAlpha *= ta;
      ctx.fillStyle = 'rgba(255,222,190,0.25)'; ctx.fillRect(LX, TOT_Y - 40, PW - 88, 2);
      O.text('Total', LX, TOT_Y + 2, 32, INK, 700, 'left', 1, 'Cormorant');
      const fb = U.lerp(0.86, 0.42, U.easeInOut(P(t, B.much, B.lower + 0.5)));
      bar(AX - 110, TOT_Y - 11, 220, 22, 0.86, SOFT, 1);
      bar(BX - 110, TOT_Y - 11, 220, 22, fb, fb < 0.6 ? '#F2A996' : SOFT, 1);
      ctx.restore();
    }
    ctx.restore();

    // S5_1 pills under the panel: same scope · same finishes · same specs
    const pf = 1 - P(t, B.much - 0.4, B.much);
    pill('✓ same scope', PX + 200, TOT_Y, P(t, B.scope - 0.05, B.scope + 0.3) * pf * f, TEAL);
    pill('✓ same finishes', PX + 490, TOT_Y, P(t, B.finishes - 0.05, B.finishes + 0.3) * pf * f, TEAL);
    pill('✓ same specs', PX + 790, TOT_Y, P(t, B.specs - 0.05, B.specs + 0.3) * pf * f, TEAL);

    // S5_2 red tags beside quote B
    const la = P(t, B.out - 0.3, B.out + 0.1) * (1 - P(t, B.ask - 0.4, B.ask)) * f;
    pill('✗ leaves something out', PX + PW + 170, ROW_Y(MISS), la, RED);
    const ca = P(t, B.cheaper + 0.2, B.cheaper + 0.5) * (1 - P(t, B.ask - 0.4, B.ask)) * f;
    pill('✗ or cheaper materials', PX + PW + 170, ROW_Y(CHEAP) + 30, ca, RED);
    const lo = P(t, B.lower - 0.1, B.lower + 0.3) * (1 - P(t, B.ask - 0.4, B.ask)) * f;
    pill('much lower?', BX, TOT_Y - 50, lo, env.DEEP);

    // S5_3: Ask what's missing
    const aa = P(t, B.ask - 0.2, B.ask + 0.3) * f;
    if (aa > 0) {
      const ex = U.easeOut(aa); ctx.save(); ctx.globalAlpha = aa; ctx.translate(0, 16 * (1 - ex));
      env.card(PX, PY - 150, 640, 120, 1);
      O.text('Ask what\'s missing', PX + 40, PY - 98, 52, INK, 700, 'left', 1, 'Cormorant');
      O.text('BEFORE YOU\'RE TEMPTED BY THE LOW ONE', PX + 42, PY - 56, 20, SOFT, 800, 'left', 1, 'Inter', 4);
      ctx.fillStyle = BRAND.orange; ctx.fillRect(PX + 40, PY - 82, 300 * U.easeOut(P(t, B.missing, B.missing + 0.5)), 4);
      ctx.restore();
      env.ring([PX + 200, PY - 98], t, B.missing, BRAND.orange, 14, 150);
    }
  }

  return { from, to, keys, update, draw, words: ['quotes', 'compare', 'item', 'scope', 'finishes', 'specifications', 'lower', 'leaves', 'cheaper', 'materials', 'missing', 'tempted'] };
};
