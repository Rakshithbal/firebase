// Y09 chapter 7 — Grades, simply. Hero framing on the three unbranded bags (house/yard to the right), cards on the left.
// S7_1 a 2D zoom card of a bag label with the "GRADE ——" field glowing (no numbers) · S7_2 "strength class it's designed to reach · tested under
// standard conditions" · S7_3 red ✗ "higher grade ≠ better for every job" · S7_4 spec card GRADE —— ↔ MIX —— with chips · S7_5 a dealer's
// "upgrade?" bubble crossed out and fading · S7_6 teal "stick to what your engineer specified" + "[confirm with your engineer]". No numbers anywhere.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S7_1') - 0.4, to = tl.start('S8_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S7_1'), grade: w('S7_1', 'grade'),
    s2: tl.start('S7_2'), strength: w('S7_2', 'strength'), tested: w('S7_2', 'tested'), standard: w('S7_2', 'standard'),
    s3: tl.start('S7_3'), higher: w('S7_3', 'higher'), better: w('S7_3', 'better'),
    s4: tl.start('S7_4'), mix: w('S7_4', 'mix'), strong: w('S7_4', 'strong'), wasteful: w('S7_4', 'wasteful'), cracking: w('S7_4', 'cracking'),
    s5: tl.start('S7_5'), upgrade: w('S7_5', 'upgrade'), dealer: w('S7_5', 'dealer'),
    s6: tl.start('S7_6'), stick: w('S7_6', 'stick'), specified: w('S7_6', 'specified'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  // hero framing on the bags, pushed right so the cards sit on the left
  const HERO = { s: 70, yaw: -0.34, pitch: 1.14, tx: 1330, ty: 600, fx: 6.8, fy: 1.6, fz: 1.3 }, HERO2 = Object.assign({}, HERO, { s: 76, yaw: -0.26 });
  const WIDE = { s: 46, yaw: -0.42, pitch: 1.0, tx: 1300, ty: 600, fx: 8, fy: 3, fz: 1.6 }, WIDE2 = Object.assign({}, WIDE, { s: 49, yaw: -0.48 });
  const keys = [H(from + 1.0, HERO), H(B.s4 - 0.9, HERO2), H(B.s4 + 0.3, WIDE), H(to + 0.6, WIDE2)];

  function update(t) {
    if (!inWin(t)) return;
    ['OPC', 'PPC', 'PSC'].forEach((k, i) => { C.bags[k].set(1); C.bags[k].spin(0.03 * Math.sin(t * 0.8 + i)); });
    C.pallet.set(1); C.stack.set(1, 12); C.cover.set(1, 12);
  }

  function tick(x, y, k, color) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 9, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 9 + 6 * k1, y + 6 * k1); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 3 + 13 * k2, y + 6 - 15 * k2); } ctx.stroke(); ctx.restore(); }
  function cross(x, y, r, k, color = RED) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineCap = 'round'; const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1);
    ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore(); }

  // the bag label, zoomed (generic text only — no brand, no numbers)
  function label(x, y, a, glow) {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = '#B9B2AA'; ctx.beginPath(); ctx.roundRect(x, y, 300, 230, 26); ctx.fill();   // woven sack face
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1; for (let i = 0; i < 22; i++) { ctx.beginPath(); ctx.moveTo(x + 10, y + 10 + i * 10); ctx.lineTo(x + 290, y + 10 + i * 10); ctx.stroke(); }
    ctx.fillStyle = '#F4EFE8'; ctx.beginPath(); ctx.roundRect(x + 24, y + 22, 252, 186, 14); ctx.fill();
    O.text('CEMENT', x + 150, y + 54, 22, '#5A4B40', 800, 'center', 1, 'Inter', 6);
    O.text('OPC', x + 150, y + 98, 46, '#3E332B', 700, 'center', 1, 'Cormorant');
    if (glow > 0) { ctx.save(); ctx.globalAlpha *= glow; ctx.shadowColor = BRAND.orange; ctx.shadowBlur = 26; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x + 44, y + 124, 212, 40, 10); ctx.stroke(); ctx.restore(); }
    O.text('GRADE  ——', x + 150, y + 145, 24, glow > 0.5 ? BRAND.orange : '#5A4B40', 800, 'center', 1, 'Inter', 3);
    O.text('DATE  ——/——', x + 150, y + 186, 18, '#7B6A5C', 700, 'center', 1, 'Inter', 3);
    ctx.restore();
  }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 7, 'Grades, simply', from + 0.4);
    // ---- S7_1 → S7_3: label zoom card + meaning lines
    const la = P(t, B.s1 + 0.6, B.s1 + 1.1) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.1)) * f;
    if (la > 0) {
      env.card(70, 300, 680, 320, la);
      ctx.save(); ctx.globalAlpha *= la; O.text('ON EVERY BAG', 110, 345, 22, SOFT, 800, 'left', 1, 'Inter', 6); ctx.restore();
      const e = U.easeOut(P(t, B.s1 + 0.6, B.s1 + 1.3));
      label(100, 368 + 20 * (1 - e), la, P(t, B.grade - 0.1, B.grade + 0.4));
      if (t > B.grade) env.ring([250, 513], t, B.grade, BRAND.orange, 10, 110);
      // meaning (S7_2)
      const m1 = P(t, B.strength - 0.2, B.strength + 0.3) * la, m2 = P(t, B.tested - 0.2, B.tested + 0.3) * la;
      if (m1 > 0) { ctx.save(); ctx.globalAlpha *= m1; O.text('= the strength class', 430, 420, 34, INK, 700, 'left', 1, 'Cormorant'); O.text('IT IS DESIGNED TO REACH', 432, 452, 16, SOFT, 800, 'left', 1, 'Inter', 4); ctx.restore(); }
      if (m2 > 0) { ctx.save(); ctx.globalAlpha *= m2; O.text('tested under', 430, 506, 30, INK, 700, 'left', 1, 'Cormorant'); O.text('STANDARD CONDITIONS', 432, 536, 16, SOFT, 800, 'left', 1, 'Inter', 4); ctx.restore(); }
      // S7_3 red: higher ≠ better
      const ra = P(t, B.higher - 0.2, B.higher + 0.3) * la;
      if (ra > 0) { O.tag('✗ higher grade ≠ better for every job', 410, 670, 30, '#fff', RED, ra, U.backOut(ra)); env.ring([410, 670], t, B.better, RED, 12, 120); }
    }
    // ---- S7_4: spec card GRADE ↔ MIX + chips
    const sa = P(t, B.s4 - 0.2, B.s4 + 0.3) * f;
    if (sa > 0) {
      const h = 250 + (t > B.s5 - 0.3 ? 0 : 0);
      env.card(70, 300, 680, h, sa); ctx.save(); ctx.globalAlpha *= sa;
      O.text("YOUR ENGINEER'S SPEC", 110, 345, 22, SOFT, 800, 'left', 1, 'Inter', 6);
      // two boxes + connector
      const box = (x, s, k) => { ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = 'rgba(255,230,205,0.12)'; ctx.strokeStyle = 'rgba(255,222,190,0.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(x, 375, 230, 70, 14); ctx.fill(); ctx.stroke();
        O.text(s, x + 115, 411, 28, INK, 800, 'center', 1, 'Inter', 3); ctx.restore(); };
      box(110, 'GRADE  ——', 1); const km = P(t, B.mix - 0.3, B.mix + 0.2); box(470, 'MIX  ——', km);
      if (km > 0) { const k = U.easeOut(km); ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(340, 410); ctx.lineTo(340 + 130 * k, 410); ctx.stroke(); ctx.setLineDash([]);
        if (k > 0.95) { ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(405, 410, 7, 0, 7); ctx.fill(); } }
      ctx.restore();
      [['strong enough', B.strong], ['not wasteful', B.wasteful], ['less prone to cracking', B.cracking]].forEach(([s, t0], i) => {
        const k = P(t, t0 - 0.1, t0 + 0.3) * sa; if (k <= 0) return; const x = [110, 300, 482][i];
        O.tag('✓ ' + s, x + [80, 80, 120][i], 495, 22, '#fff', TEAL, k, U.backOut(k)); });
      // S7_5: dealer bubble, crossed and fading
      const da = P(t, B.upgrade - 0.2, B.upgrade + 0.3) * (1 - P(t, B.s6 - 0.2, B.s6 + 0.3)) * f;
      if (da > 0) {
        const bx = 470, by = 555; ctx.save(); ctx.globalAlpha *= da;
        ctx.fillStyle = 'rgba(255,246,236,0.95)'; ctx.beginPath(); ctx.roundRect(bx, by, 250, 70, 20); ctx.fill(); ctx.beginPath(); ctx.moveTo(bx + 40, by + 70); ctx.lineTo(bx + 30, by + 92); ctx.lineTo(bx + 66, by + 70); ctx.fill();
        O.text('dealer:', bx + 22, by + 26, 18, '#7B6A5C', 800, 'left', 1, 'Inter', 2); O.text('"upgrade?"', bx + 22, by + 52, 30, '#3E332B', 700, 'left', 1, 'Cormorant');
        ctx.restore();
        cross(bx + 205, by + 35, 22, P(t, B.dealer - 0.1, B.dealer + 0.4) * da);
        if (t > B.dealer) env.ring([bx + 205, by + 35], t, B.dealer, RED, 10, 90);
        const ta = P(t, B.upgrade, B.upgrade + 0.4) * da; if (ta > 0) O.tag('✗ not on your own · not on a dealer\'s word', 280, 600, 22, '#fff', RED, ta, U.backOut(ta));
      }
      // S7_6: teal close
      const ka = P(t, B.stick - 0.2, B.stick + 0.3) * f;
      if (ka > 0) { ctx.save(); ctx.globalAlpha *= ka; ctx.fillStyle = 'rgba(31,163,154,0.92)'; ctx.beginPath(); ctx.roundRect(110, 560, 600, 64, 32); ctx.fill(); ctx.restore();
        tick(146, 590, P(t, B.stick, B.stick + 0.4), '#fff'); O.text('Stick to what your engineer specified', 180, 593, 30, '#fff', 700, 'left', ka, 'Cormorant');
        O.text('[confirm with your engineer]', 112, 650, 18, SOFT, 700, 'left', ka, 'Inter', 2); if (t > B.specified) env.ring([410, 592], t, B.specified, TEAL, 12, 140); }
    }
  }

  return { from, to, keys, update, draw, words: ['grade', 'strength', 'class', 'tested', 'standard', 'higher', 'better', 'engineer', 'mix', 'strong', 'wasteful', 'cracking', 'upgrade', 'downgrade', 'dealer', 'stick', 'specified'] };
};
