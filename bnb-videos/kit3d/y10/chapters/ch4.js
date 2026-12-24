// Y10 chapter 4 — Loans and approvals. Both sample khatas stand stamped (A orange, B grey); framing pushed right so cards live in the left third.
// S4_1 compare panel "KHATA A | KHATA B" × "Bank loan / Plan approval" with amber "?" in every cell + "banks decide case by case"
// S4_2 "Ask your bank" card (the loan row lights up orange) + "[ask your bank]" · S4_3 "Ask your architect" card (the approval row lights up)
// S4_4 two checklist ticks (bank's answer · architect's answer) → the camera eases to the padlock: "advance payment stays locked until both answers".
// No numbers, fees, timelines, names or scheme names anywhere.
export default function (env) {
  const { U, tl, O, BRAND, K, HOLD } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const TEAL = '#2FB3C0', AMBER = '#E0A030', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    s1: tl.start('S4_1'), banks: w('S4_1', 'banks'), cbc: w('S4_1', 'case'),
    s2: tl.start('S4_2'), pay: w('S4_2', 'pay'), advance: w('S4_2', 'advance'), bank: w('S4_2', 'bank'), lend: w('S4_2', 'lend'), current: w('S4_2', 'current'),
    s3: tl.start('S4_3'), architect: w('S4_3', 'architect'), plan: w('S4_3', 'plan'), approved: w('S4_3', 'approved'),
    s4: tl.start('S4_4'), both: w('S4_4', 'both'), answers: w('S4_4', 'answers'), commit: w('S4_4', 'commit'),
  };

  // framings: both docs right of centre; then the padlock (front of the plot) for the last beat
  const D = Object.assign({}, K.cams.docs, { s: 56, tx: 1280, ty: 560, fz: 5.0 });
  const push = (k, ds, dyaw = 0) => Object.assign({}, k, { s: k.s + ds, yaw: k.yaw + dyaw });
  const LK = Object.assign({}, K.cams.docs, { s: 64, tx: 1250, ty: 600, fx: 15, fy: 9.5, fz: 3.4, pitch: 1.02 });
  const keys = [
    HOLD(from + 0.4, push(D, -3)), HOLD(B.s2 - 0.3, push(D, 1, 0.03)),
    HOLD(B.s2 + 1.0, push(D, 2, 0.04)), HOLD(B.s3 - 0.3, push(D, 4, 0.06)),
    HOLD(B.s3 + 1.0, push(D, 5, 0.07)), HOLD(B.s4 - 0.3, push(D, 6, 0.08)),
    HOLD(B.s4 + 1.2, LK), HOLD(to + 0.6, push(LK, 3, 0.04)),
  ];

  const lockP = (t) => P(t, B.both - 0.1, B.both + 0.5);

  function qmark(x, y, a, col) { if (a <= 0) return; const { ctx } = env; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill(); ctx.restore();
    O.text('?', x, y + 2, 32, '#fff', 800, 'center', a, 'Inter'); }
  function tickBox(x, y, k, col, a) { if (a <= 0) return; const { ctx } = env; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 6); ctx.stroke();
    if (k > 0) { ctx.beginPath(); ctx.moveTo(x - 9, y); const p1 = Math.min(1, k * 2); ctx.lineTo(x - 9 + 6 * p1, y + 7 * p1); if (k > 0.5) { const b = (k - 0.5) * 2; ctx.lineTo(x - 3 + 13 * b, y + 7 - 17 * b); } ctx.stroke(); } ctx.restore(); }

  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      // both documents carry their (lasting) stamp marks from chapter 3
      K.stamp.A.set(1); K.stamp.B.set(1);
      const lp = lockP(t); if (lp > 0) K.lock.set(lp);
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env; const fade = 1 - P(t, to - 0.6, to);
      env.chapterCard(t, 4, 'Loans and approvals', from + 0.4);

      // ---- compare panel (S4_1 → S4_3), slides away for S4_4
      const pa = P(t, B.s1 + 0.2, B.s1 + 0.7) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)) * fade;
      if (pa > 0) {
        const X = 70, Y = 300, Wd = 560, H = 290; env.card(X, Y, Wd, H, pa);
        O.text('SAME QUESTIONS · BOTH KHATAS', X + 40, Y + 42, 20, '#FFB37E', 800, 'left', pa, 'Inter', 4);
        const cA = X + 330, cB = X + 470;
        O.text('KHATA A', cA, Y + 92, 22, BRAND.orange, 800, 'center', pa, 'Inter', 2);
        O.text('KHATA B', cB, Y + 92, 22, '#C9C2BA', 800, 'center', pa, 'Inter', 2);
        const rows = [['Bank loan', Y + 160, B.s2, B.s3], ['Plan approval', Y + 236, B.s3, B.s4]];
        rows.forEach(([s, y, h0, h1], i) => {
          const hl = P(t, h0 + 0.1, h0 + 0.5) * (1 - P(t, h1 - 0.3, h1 + 0.1));
          if (hl > 0) { ctx.save(); ctx.globalAlpha *= pa * hl * 0.9; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(X + 22, y - 34, Wd - 44, 68, 16); ctx.stroke(); ctx.restore(); }
          O.text(s, X + 40, y + 2, 38, env.INK, 700, 'left', pa, 'Cormorant');
          const q0 = B.cbc + 0.15 * i;
          [cA, cB].forEach((cx, j) => { const k = P(t, q0 + 0.12 * j, q0 + 0.12 * j + 0.3); qmark(cx, y, pa * k, AMBER); if (k > 0 && k < 1) env.ring([cx, y], t, q0 + 0.12 * j, AMBER, 8, 50); });
        });
        // "banks decide case by case" strip under the panel
        const ca = P(t, B.cbc - 0.1, B.cbc + 0.3) * (1 - P(t, B.s2 + 0.2, B.s2 + 0.6));
        if (ca > 0) O.tag('banks decide case by case', X + 280, Y + H + 50, 30, '#fff', env.DEEP, pa * ca, U.backOut(Math.min(1, ca)));
      }

      // ---- S4_2 ask-your-bank card
      const ba = P(t, B.bank - 0.3, B.bank + 0.15) * (1 - P(t, B.s3 - 0.3, B.s3 + 0.1)) * fade;
      if (ba > 0) { const X = 70, Y = 650 + 10 * (1 - U.easeOut(ba)); env.card(X, Y, 560, 170, ba);
        O.text('ASK YOUR BANK', X + 40, Y + 40, 20, '#FFB37E', 800, 'left', ba, 'Inter', 4);
        O.text('Will you lend on this property,', X + 40, Y + 84, 34, env.INK, 700, 'left', ba * P(t, B.bank, B.bank + 0.35), 'Cormorant');
        O.text('with its current khata?', X + 40, Y + 122, 34, env.INK, 700, 'left', ba * P(t, B.lend, B.lend + 0.35), 'Cormorant');
        O.text('[ask your bank]', X + 520, Y + 150, 17, '#FFD9BE', 600, 'right', ba * P(t, B.lend, B.lend + 0.4), 'Inter'); }
      // "before any advance" tag near the docs
      const aa = P(t, B.advance - 0.05, B.advance + 0.3) * (1 - P(t, B.bank + 0.6, B.bank + 1.0)) * fade;
      if (aa > 0) { const p = env.scr(...K.docs.A.topAnchor()); O.tag('before you pay any advance', p[0] + 260, p[1] - 50, 30, '#fff', BRAND.orange, aa, U.backOut(Math.min(1, aa))); }

      // ---- S4_3 ask-your-architect card
      const ra = P(t, B.architect - 0.3, B.architect + 0.15) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)) * fade;
      if (ra > 0) { const X = 70, Y = 650 + 10 * (1 - U.easeOut(ra)); env.card(X, Y, 560, 170, ra);
        O.text('ASK YOUR ARCHITECT', X + 40, Y + 40, 20, '#FFB37E', 800, 'left', ra, 'Inter', 4);
        O.text('Can a building plan', X + 40, Y + 84, 34, env.INK, 700, 'left', ra * P(t, B.plan - 0.4, B.plan), 'Cormorant');
        O.text('be approved on it?', X + 40, Y + 122, 34, env.INK, 700, 'left', ra * P(t, B.approved - 0.3, B.approved), 'Cormorant');
        O.text('[confirm with an advocate]', X + 520, Y + 150, 17, '#FFD9BE', 600, 'right', ra * P(t, B.approved, B.approved + 0.4), 'Inter'); }

      // ---- S4_4 both answers → payment locked
      const fa = P(t, B.s4 - 0.1, B.s4 + 0.35) * fade;
      if (fa > 0) { const X = 70, Y = 300; env.card(X, Y, 560, 250, fa);
        O.text('BEFORE YOU COMMIT', X + 40, Y + 42, 20, '#FFB37E', 800, 'left', fa, 'Inter', 4);
        [["Bank's answer", B.both], ["Architect's answer", B.answers]].forEach(([s, t0], i) => { const y = Y + 104 + i * 62, k = P(t, t0, t0 + 0.35);
          tickBox(X + 58, y, k, TEAL, fa); O.text(s, X + 92, y + 2, 36, env.INK, 700, 'left', fa, 'Cormorant'); if (k > 0 && k < 1) env.ring([X + 58, y], t, t0, TEAL, 6, 44); });
        O.text('Get both before any payment', X + 40, Y + 222, 24, '#FFD9BE', 600, 'left', fa * P(t, B.commit - 0.2, B.commit + 0.2), 'Inter'); }
      const la = P(t, B.both + 0.3, B.both + 0.7) * fade;
      if (la > 0) { const p = env.scr(...K.lock.pos); O.tag('advance payment · locked', p[0], p[1] - 130, 30, '#fff', BRAND.orange, la, U.backOut(Math.min(1, la)));
        O.text('until both answers are in', p[0], p[1] - 80, 24, env.DEEP, 700, 'center', la * P(t, B.commit, B.commit + 0.3), 'Inter'); }
    },
    words: ['banks', 'case', 'advance', 'bank', 'lend', 'khata', 'architect', 'plan', 'approved', 'both', 'answers', 'commit'],
  };
}
