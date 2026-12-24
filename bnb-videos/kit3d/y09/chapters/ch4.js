// Y09 chapter 4 — Storage and freshness. Yard close-ups: bags on damp ground (red) → pallet + neat stack + tarp (teal) → a too-high stack (red) vs the neat one →
// first-in-first-out arrows → the printed date (2D zoom card) + a torn wet bag (red) → a lumpy bag (red) → "ask your engineer". Growing checklist card on the left.
// Rules: no brands, no numbers (the label shows "DATE ——/——" only); [confirm with your engineer] on the guidance.
export default (env) => {
  const { U, tl, O, BRAND, C, ctx } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A';
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    loses: w('S4_1', 'loses'), moisture: w('S4_1', 'moisture'), ground1: w('S4_1', 'ground'),
    store: w('S4_2', 'store'),
    pallet: w('S4_3', 'pallet'), damp: w('S4_3', 'damp'), covered: w('S4_3', 'covered'),
    neatly: w('S4_4', 'neatly'), high: w('S4_4', 'high'),
    older: w('S4_5', 'older'), first: w('S4_5', 'first'), out: w('S4_5', 'out'),
    date: w('S4_6', 'date'), refuse: w('S4_6', 'refuse'), torn: w('S4_6', 'torn'), wet: w('S4_6', 'wet'),
    lumps: w('S4_7', 'lumps'), crumble: w('S4_7', 'crumble'), structural: w('S4_7', 'structural'),
    ask: w('S4_8', 'ask'), engineer: w('S4_8', 'engineer'),
  };
  const P = U.prog, H = env.HOLD, sm = env.smooth;
  const K = (fx, fy, fz, s, yaw, pitch, tx = 1200, ty = 600) => ({ s, yaw, pitch, tx, ty, fx, fy, fz });
  const GROUND = K(10.5, 3.6, 1.0, 50, -0.45, 1.0), GROUND2 = K(10.5, 3.6, 1.0, 54, -0.5, 1.0);
  const PAL = K(6.4, 3.4, 1.4, 52, -0.42, 1.0), PAL2 = K(6.4, 3.4, 1.4, 56, -0.46, 1.0);
  const HIGH = K(8.6, 3.6, 2.6, 38, -0.42, 1.04, 1200, 620), HIGH2 = K(8.6, 3.6, 2.6, 40, -0.46, 1.04, 1200, 620);
  const FIFO = K(5.6, 3.3, 1.8, 50, -0.75, 0.98), FIFO2 = K(5.6, 3.3, 1.8, 53, -0.8, 0.98);
  const TORN = K(12.6, 1.6, 0.8, 62, -0.35, 1.0, 1240, 640), TORN2 = K(12.6, 1.6, 0.8, 66, -0.38, 1.0, 1240, 640);
  const LUMP = K(11.4, 1.4, 0.8, 70, -0.4, 1.0, 1240, 640), LUMP2 = K(11.4, 1.4, 0.8, 74, -0.44, 1.0, 1240, 640);
  const YARD = K(8.5, 3.2, 1.4, 44, -0.45, 1.0), YARD2 = K(8.5, 3.2, 1.4, 46, -0.5, 1.0);
  const keys = [
    H(from + 0.6, GROUND), H(B.pallet - 0.9, GROUND2),
    H(B.pallet + 0.2, PAL), H(B.neatly - 0.6, PAL2),
    H(B.neatly + 0.3, HIGH), H(B.older - 0.6, HIGH2),
    H(B.older + 0.3, FIFO), H(B.date - 0.6, FIFO2),
    H(B.date + 0.3, TORN), H(B.lumps - 1.0, TORN2),
    H(B.lumps - 0.2, LUMP), H(B.ask - 0.6, LUMP2),
    H(B.ask + 0.1, YARD), H(to + 0.6, YARD2),
  ];
  const inWin = (t) => t >= from && t < to;
  const fade = (t) => 1 - P(t, to - 0.6, to);
  const N = (t) => Math.round(16 * sm(P(t, B.pallet + 0.1, B.damp + 0.4)));   // bags stacking onto the pallet

  function update(t) {
    if (!inWin(t)) return;
    const f = fade(t);
    // 1 bags on damp ground (red), gone once the pallet arrives
    C.ground.set(P(t, from + 0.2, B.moisture) * (1 - P(t, B.pallet - 0.3, B.pallet + 0.4)));
    // 2 pallet + neat stack + tarp
    const pal = P(t, B.pallet - 0.3, B.pallet + 0.4);
    C.pallet.set(pal); if (pal > 0) C.stack.set(1, Math.max(1, N(t)));
    const cov = P(t, B.covered - 0.1, B.covered + 0.7) * (1 - P(t, B.older - 0.4, B.older + 0.2)) + P(t, B.ask - 0.4, B.ask + 0.4) * 0;
    C.cover.set(cov, 16);
    // 3 too high (red) — only while the damp-ground bags are gone (they share a spot)
    C.tooHigh.set(P(t, B.high - 0.3, B.high + 0.3) * (1 - P(t, B.older - 0.5, B.older)));
    // 4 first in, first out
    C.fifo.set(P(t, B.first - 0.3, B.first + 0.4) * (1 - P(t, B.date - 0.4, B.date)));
    // 5 torn wet bag (red)
    C.torn.set(P(t, B.torn - 0.2, B.torn + 0.4) * (1 - P(t, B.lumps - 0.4, B.lumps)) * f);
    // 6 lumpy bag (red)
    C.lumpy.set(P(t, B.lumps - 0.3, B.lumps + 0.3) * f, 1);
  }

  const items = [
    ['Off the ground · on a pallet', B.pallet], ['Away from damp walls', B.damp], ['Covered', B.covered], ['Neat · not too high', B.neatly],
    ['First in, first out', B.first], ['Check the date · refuse torn or wet', B.date], ['Hard lumps → not for structural work', B.lumps],
  ];
  function tag(s, p, dx, dy, bg, a) { if (a <= 0.01) return; O.tag(s, p[0] + dx, p[1] + dy, 28, '#fff', bg, a, U.backOut(Math.min(1, a))); }
  function dateCard(t, a) {   // 2D zoom on a bag's printed label: generic text only, the DATE field highlighted
    if (a <= 0.01) return; const x = 760, y = 130, wd = 440, ht = 250, e = U.easeOut(Math.min(1, a));
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x + wd / 2, y + ht / 2); ctx.scale(0.9 + 0.1 * e, 0.9 + 0.1 * e); ctx.translate(-wd / 2, -ht / 2);
    env.card(0, 0, wd, ht, 1);
    O.text('CHECK THE PRINTED DATE', 30, 40, 20, '#FFB37E', 800, 'left', 1, 'Inter', 4);
    ctx.fillStyle = '#D9C3A0'; ctx.beginPath(); ctx.roundRect(30, 62, wd - 60, 160, 14); ctx.fill();   // the bag label panel (woven sand tone)
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; for (let i = 0; i < 18; i++) ctx.fillRect(30, 70 + i * 8, wd - 60, 1);
    O.text('CEMENT', 60, 100, 26, '#6B4A2A', 800, 'left', 1, 'Inter', 6); O.text('GRADE ——', 60, 140, 22, '#6B4A2A', 700, 'left', 1, 'Inter', 2);
    const hl = P(t, B.date + 0.2, B.date + 0.6);
    ctx.save(); ctx.globalAlpha *= hl; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(50, 160, 250, 46, 10); ctx.stroke(); ctx.restore();
    O.text('DATE ——/——', 66, 191, 26, hl > 0.5 ? BRAND.orange : '#6B4A2A', 800, 'left', 1, 'Inter', 2);
    ctx.restore();
  }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fade(t);
    env.chapterCard(t, 4, 'Storage and freshness', from + 0.4);
    // checklist (left) — grows one line per item, current one in orange
    const ca = P(t, B.pallet - 0.3, B.pallet + 0.1) * f;
    const shown = items.filter(([, t0]) => t > t0 - 0.15);
    if (ca > 0 && shown.length) {
      const h = 110 + shown.length * 46 + (t > B.ask - 0.2 ? 92 : 0); env.card(70, 300, 640, h, ca);
      O.text('STORE IT RIGHT', 110, 345, 24, '#FFB37E', 800, 'left', ca, 'Inter', 6);
      shown.forEach(([s, t0], i) => { const a = ca * P(t, t0 - 0.15, t0 + 0.25); const y = 395 + i * 46; const cur = i === shown.length - 1 && t < B.ask - 0.2;
        ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, y - 16, 30, 30, 6); ctx.stroke();
        const k = P(t, t0, t0 + 0.3); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(117, y); ctx.lineTo(117 + 6 * Math.min(1, k * 2), y + 6 * Math.min(1, k * 2));
        if (k > 0.5) ctx.lineTo(123 + 12 * (k - 0.5) * 2, y + 6 - 15 * (k - 0.5) * 2); ctx.stroke(); ctx.restore();
        O.text(s, 158, y + 2, 34, cur ? '#FFD2B0' : env.INK, 700, 'left', a, 'Cormorant'); });
      const ea = ca * P(t, B.ask - 0.2, B.ask + 0.2);
      if (ea > 0) { const y = 395 + shown.length * 46 + 14; O.text('Ask your engineer', 110, y + 8, 40, '#7FE0D6', 700, 'left', ea, 'Cormorant');
        O.text('[confirm with your engineer]', 112, y + 48, 20, 'rgba(255,255,255,0.7)', 600, 'left', ea, 'Inter'); }
    }
    // 1 damp ground
    const ga = P(t, B.moisture - 0.1, B.moisture + 0.3) * (1 - P(t, B.pallet - 0.5, B.pallet - 0.1)) * f;
    if (ga > 0.01) { const p = env.scr(...C.ground.pos); tag('✗ moisture = lost strength', p, -40, -110, RED, ga); env.ring(p, t, B.moisture, RED, 14, 150); }
    // 2 pallet / damp walls / covered
    const pa = P(t, B.pallet + 0.1, B.pallet + 0.5) * (1 - P(t, B.neatly - 0.3, B.neatly + 0.1)) * f;
    if (pa > 0.01) { const p = env.scr(5.5, 2.4, 0.6); tag('✓ off the ground', p, -60, 70, TEAL, pa); }
    const da = P(t, B.damp, B.damp + 0.4) * (1 - P(t, B.neatly - 0.3, B.neatly + 0.1)) * f;
    if (da > 0.01) { const p = env.scr(5.5, 5.6, 2.0); tag('✓ away from damp walls', p, 20, -60, TEAL, da); }
    const cv = P(t, B.covered + 0.2, B.covered + 0.6) * (1 - P(t, B.neatly - 0.3, B.neatly + 0.1)) * f;
    if (cv > 0.01) { const p = env.scr(...C.cover.pos); tag('✓ covered', p, -20, -110, TEAL, cv); env.ring(p, t, B.covered + 0.2, TEAL, 14, 130); }
    // 3 not too high vs neat
    const ha = P(t, B.high - 0.1, B.high + 0.3) * (1 - P(t, B.older - 0.5, B.older - 0.1)) * f;
    if (ha > 0.01) { const p = env.scr(11.6, 4.0, 5.4); tag('✗ not too high', p, 40, -30, RED, ha); env.ring(p, t, B.high, RED, 14, 140);
      const q = env.scr(5.5, 3.6, 2.4); tag('✓ neat', q, -120, -60, TEAL, ha); }
    // 4 first in, first out
    const fa = P(t, B.first, B.first + 0.4) * (1 - P(t, B.date - 0.5, B.date - 0.1)) * f;
    if (fa > 0.01) { const o = env.scr(...C.fifo.posOut), n = env.scr(...C.fifo.posIn); tag('older bags out first', o, -60, 60, BRAND.orange, fa); tag('new bags in at the back', n, 20, -70, env.DEEP, fa * P(t, B.out - 0.2, B.out + 0.2)); }
    // 5 printed date + torn wet bag
    dateCard(t, P(t, B.date - 0.1, B.date + 0.35) * (1 - P(t, B.lumps - 0.5, B.lumps - 0.1)) * f);
    const ta = P(t, B.torn, B.torn + 0.4) * (1 - P(t, B.lumps - 0.5, B.lumps - 0.1)) * f;
    if (ta > 0.01) { const p = env.scr(13.4, 1.4, 0.9); tag('✗ refuse torn or wet bags', p, -80, 90, RED, ta); env.ring(p, t, B.torn, RED, 14, 140); }
    // 6 lumpy bag
    const la = P(t, B.lumps, B.lumps + 0.4) * (1 - P(t, B.ask - 0.4, B.ask)) * f;
    if (la > 0.01) { const p = env.scr(...C.lumpy.pos); tag('✗ hard lumps', p, -40, -110, RED, la); env.ring(p, t, B.lumps, RED, 14, 140);
      tag('→ not for structural work', p, -40, 100, env.DEEP, la * P(t, B.structural - 0.2, B.structural + 0.2)); }
  }

  return { from, to, keys, update, draw, words: ['moisture', 'strength', 'pallet', 'damp', 'covered', 'neatly', 'high', 'first', 'date', 'torn', 'wet', 'lumps', 'crumble', 'structural', 'engineer'] };
};
