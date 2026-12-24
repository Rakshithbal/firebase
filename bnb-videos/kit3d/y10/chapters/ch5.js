// Y10 chapter 5 — Before you buy. Stack close-up: sample bundles drop onto the table one by one as they are named (khata certificate · khata extract ·
// title documents · tax receipts) while a checklist card grows on the left → "names + property details match across all": an orange bracket joins the
// bundles with a teal "match" tick → "advocate verifies before you sign or pay": an advocate card (scales icon, no faces) + teal check, "[confirm with an advocate]".
export default function (env) {
  const { U, tl, O, BRAND, K, HOLD } = env;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    s1: tl.start('S5_1'), cert: w('S5_1', 'certificate'), extract: w('S5_1', 'extract'), title: w('S5_1', 'title'), receipts: w('S5_1', 'receipts'),
    s2: tl.start('S5_2'), name: w('S5_2', 'name'), details: w('S5_2', 'details'), match: w('S5_2', 'match'),
    s3: tl.start('S5_3'), advocate: w('S5_3', 'advocate'), verify: w('S5_3', 'verify'), sign: w('S5_3', 'sign'), pay: w('S5_3', 'pay'),
  };

  // stack progress: the table pops in, then each bundle lands just after its word (kit: bundle i done at p = 0.15 + (i+1)*0.2 for n = 4)
  const PTS = [[from + 0.3, 0], [B.s1 + 0.6, 0.15], [B.cert + 0.35, 0.35], [B.extract + 0.35, 0.55], [B.title + 0.35, 0.75], [B.receipts + 0.3, 0.95], [B.receipts + 0.8, 1]];
  const stackP = (t) => { if (t <= PTS[0][0]) return 0; for (let i = 1; i < PTS.length; i++) if (t <= PTS[i][0]) return U.lerp(PTS[i - 1][1], PTS[i][1], (t - PTS[i - 1][0]) / (PTS[i][0] - PTS[i - 1][0])); return 1; };

  // framings: the stack right of centre, cards on the left; a slight pull back for the advocate beat
  const CL = Object.assign({}, K.cams.stack, { tx: 1260, ty: 600 });
  const push = (k, ds, dyaw = 0) => Object.assign({}, k, { s: k.s + ds, yaw: k.yaw + dyaw });
  const WIDE = push(CL, 12, 0.12);
  const keys = [
    HOLD(from + 0.4, push(CL, -14)), HOLD(B.s2 - 0.6, push(CL, 4, 0.06)),
    HOLD(B.s2 + 0.6, push(CL, 6, 0.08)), HOLD(B.s3 - 0.5, push(CL, 10, 0.1)),
    HOLD(B.s3 + 0.7, WIDE), HOLD(to + 0.6, push(WIDE, 6, 0.06)),
  ];

  const ITEMS = [['Khata certificate', B.cert], ['Khata extract', B.extract], ['Title documents', B.title], ['Recent tax receipts', B.receipts],
    ['Names + details match', B.match]];
  function tick(x, y, k, col) { const { ctx } = env; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.roundRect(x - 18, y - 18, 36, 36, 6); ctx.globalAlpha *= 0.9; ctx.stroke();
    if (k > 0) { ctx.beginPath(); ctx.moveTo(x - 9, y); const a = Math.min(1, k * 2); ctx.lineTo(x - 9 + 6 * a, y + 7 * a); if (k > 0.5) { const b = (k - 0.5) * 2; ctx.lineTo(x - 3 + 13 * b, y + 7 - 17 * b); } ctx.stroke(); } ctx.restore(); }
  function scales(x, y, s, col) { const { ctx } = env; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(0, 20); ctx.moveTo(-12, 20); ctx.lineTo(12, 20); ctx.moveTo(-22, -14); ctx.lineTo(22, -14); ctx.stroke();
    [-22, 22].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, -14); ctx.lineTo(dx - 8, 2); ctx.moveTo(dx, -14); ctx.lineTo(dx + 8, 2); ctx.stroke(); ctx.beginPath(); ctx.arc(dx, 2, 9, 0, Math.PI); ctx.fill(); });
    ctx.beginPath(); ctx.arc(0, -24, 3.5, 0, 7); ctx.fill(); ctx.restore(); }

  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      K.stack.set(stackP(t), 4);
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env; const fade = 1 - P(t, to - 0.6, to);
      env.chapterCard(t, 5, 'Before you buy', from + 0.4);
      // checklist card (grows with the items that have landed)
      const ca = P(t, B.s1 - 0.1, B.s1 + 0.4) * fade;
      if (ca > 0) { const shown = ITEMS.filter(([, t0]) => t > t0 - 0.25).length; const X = 70, Y = 300, Wd = 560, H = 96 + 56 * Math.max(1, shown);
        env.card(X, Y, Wd, H, ca); O.text('BEFORE YOU PAY ANYTHING', X + 40, Y + 44, 22, '#FFB37E', 800, 'left', ca, 'Inter', 5);
        ITEMS.forEach(([s, t0], i) => { const a = ca * P(t, t0 - 0.25, t0 + 0.1); if (a <= 0) return; const y = Y + 100 + i * 56; const k = P(t, t0, t0 + 0.35);
          ctx.save(); ctx.globalAlpha *= a; tick(X + 58, y, k, i >= 4 ? TEAL : BRAND.orange); ctx.restore();
          O.text(s, X + 92, y + 2, 36, env.INK, 700, 'left', a, 'Cormorant'); if (k > 0 && k < 1) env.ring([X + 58, y], t, t0, i >= 4 ? TEAL : BRAND.orange, 6, 44); });
      }
      // small tag on each bundle as it lands
      [['khata certificate', B.cert], ['khata extract', B.extract], ['title documents', B.title], ['tax receipts', B.receipts]].forEach(([s, t0], i) => {
        const a = P(t, t0 + 0.2, t0 + 0.5) * (1 - P(t, (i < 3 ? [B.extract, B.title, B.receipts][i] : B.s2) + 0.2, (i < 3 ? [B.extract, B.title, B.receipts][i] : B.s2) + 0.6)) * fade; if (a <= 0.01) return;
        const p = env.scr(...K.stack.top(i)); O.tag(s, p[0] + 300, p[1] - 40, 26, '#fff', BRAND.orange, a, U.backOut(Math.min(1, a))); });
      // S5_2: orange connectors from each checklist row to the stack + "owner's name · property details" and a teal "match across all" tag
      const ma = P(t, B.s2 + 0.1, B.s2 + 0.5) * (1 - P(t, B.s3 + 0.6, B.s3 + 1.1)) * fade;
      if (ma > 0) { const top = env.scr(...K.stack.top(3)); const k = U.easeOut(P(t, B.s2 + 0.1, B.details + 0.3));
        ctx.save(); ctx.globalAlpha *= ma; ctx.strokeStyle = BRAND.orange; ctx.fillStyle = BRAND.orange; ctx.lineWidth = 3; ctx.lineCap = 'round';
        [0, 1, 2, 3].forEach((i) => { const a0 = [632, 400 + i * 56], kk = U.clamp((k * 4 - i * 0.6) / 1.6); if (kk <= 0) return;
          ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(U.lerp(a0[0], top[0] - 40, kk), U.lerp(a0[1], top[1], kk)); ctx.stroke();
          ctx.beginPath(); ctx.arc(a0[0], a0[1], 5, 0, 7); ctx.fill(); });
        if (k > 0.98) { ctx.beginPath(); ctx.arc(top[0] - 40, top[1], 8, 0, 7); ctx.fill(); } ctx.restore();
        const tx = top[0] + 300, ty = top[1] - 60; O.tag("owner's name \u00b7 property details", tx, ty, 28, '#fff', env.DEEP, ma * P(t, B.name, B.name + 0.3), 1);
        const mk = P(t, B.match, B.match + 0.35); if (mk > 0) { O.tag('\u2713 match across all', tx, ty + 62, 30, '#fff', TEAL, ma * mk, U.backOut(mk)); env.ring([top[0] - 40, top[1]], t, B.match, TEAL, 10, 120); } }
      // S5_3: advocate card (scales icon, no faces) + teal check
      const aa = P(t, B.advocate - 0.1, B.advocate + 0.35) * fade;
      if (aa > 0) { const X = 70, Y = 850 - 8 * (1 - U.easeOut(aa)); env.card(X, Y - 145, 640, 160, aa);
        ctx.save(); ctx.globalAlpha *= aa; scales(X + 62, Y - 62, 1.1, '#FFB37E'); ctx.restore();
        O.text('Advocate verifies everything', X + 120, Y - 80, 32, env.INK, 700, 'left', aa, 'Cormorant');
        O.text('BEFORE YOU SIGN · BEFORE YOU PAY', X + 122, Y - 46, 17, '#FFB37E', 800, 'left', aa * P(t, B.sign - 0.2, B.sign + 0.2), 'Inter', 3);
        O.text('[confirm with an advocate]', X + 122, Y - 12, 18, '#FFD9BE', 600, 'left', aa, 'Inter');
        const ck = P(t, B.pay, B.pay + 0.35); if (ck > 0) { ctx.save(); ctx.globalAlpha *= aa * ck; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(X + 595, Y - 62, 24, 0, 7); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X + 584, Y - 62); ctx.lineTo(X + 592, Y - 54); ctx.lineTo(X + 607, Y - 71); ctx.stroke(); ctx.restore(); env.ring([X + 595, Y - 62], t, B.pay, TEAL, 10, 90); } }
    },
    words: ['khata', 'certificate', 'extract', 'title', 'documents', 'receipts', 'name', 'details', 'match', 'advocate', 'verify', 'sign', 'pay'],
  };
}
