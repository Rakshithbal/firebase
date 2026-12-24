// Y07 chapter 6 — Payments (mistake 10). Counter 9 → 10 on "ten". House near finished (framework default progress ~0.9), framed right.
// Left panel: RED first — the PAID bar races far ahead of the WORK DONE bar ("big advance · you lose control"); then the FIX — five stage segments
// (foundation · structure · walls · services · finishes) that each fill only after a teal check (S6_3). Then a contract card with a SAMPLE stamp (S6_4)
// and an "Ask your advocate or CA" card (S6_5). No amounts, no numbers on money.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word); return k ? k.s : L.start; };
  const B = {
    ten: w('S6_1', 'ten'), adv: w('S6_1', 'advances'),
    money: w('S6_2', 'money'), work: w('S6_2', 'work'), control: w('S6_2', 'control'),
    tie: tl.start('S6_3'), checked: w('S6_3', 'checked'), stage: w('S6_3', 'stage'),
    s4: tl.start('S6_4'), schedule: w('S6_4', 'schedule'), written: w('S6_4', 'written'), receipt: w('S6_4', 'receipt'),
    s5: tl.start('S6_5'), advocate: w('S6_5', 'advocate'), review: w('S6_5', 'review'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;
  const A = { s: 29, yaw: -0.5, pitch: 0.9, tx: 1250, ty: 610, fx: 15, fy: 18, fz: 8 }, A2 = Object.assign({}, A, { s: 30.5, yaw: -0.56 });
  const C = { s: 31, yaw: -0.64, pitch: 0.95, tx: 1260, ty: 600, fx: 15, fy: 18, fz: 8 }, C2 = Object.assign({}, C, { s: 32.5, yaw: -0.7 });
  const keys = [H(from + 1.2, A), H(B.tie - 1.0, A2), H(B.tie + 0.3, C), H(to + 0.6, C2)];

  const STAGES = ['Foundation', 'Structure', 'Walls', 'Services', 'Finishes'];
  const t0 = B.tie + 0.3, t1 = B.stage + 1.6;
  const checkAt = STAGES.map((_, i) => t0 + (t1 - t0) * (i / (STAGES.length - 1)));

  function update(t) {
    if (!inWin(t)) return;
    env.counter(t < B.ten ? 9 : 10, P(t, from, from + 0.4) * fo(t));
  }

  function bar(x, y, wdt, h, frac, color, a) {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,230,205,0.16)'; ctx.beginPath(); ctx.roundRect(x, y, wdt, h, h / 2); ctx.fill();
    if (frac > 0.002) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(x, y, Math.max(h, wdt * frac), h, h / 2); ctx.fill(); } ctx.restore();
  }
  function tick(x, y, k, color) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 9, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 9 + 6 * k1, y + 6 * k1); if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 3 + 13 * k2, y + 6 - 15 * k2); } ctx.stroke(); ctx.restore(); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 6, 'Payments', from + 0.4);
    // ---- RED: big advance (from "advances" until just before S6_3)
    const ra = P(t, B.adv - 0.2, B.adv + 0.3) * (1 - P(t, B.tie - 0.5, B.tie - 0.1)) * f;
    if (ra > 0) {
      env.card(70, 300, 660, 300, ra); ctx.save(); ctx.globalAlpha *= ra;
      O.text('MISTAKE 10', 110, 345, 22, RED, 800, 'left', 1, 'Inter', 5); O.text('Paying big advances', 110, 395, 48, INK, 700, 'left', 1, 'Cormorant');
      const workF = 0.22 * P(t, B.money - 0.3, B.work + 0.6), paidF = 0.88 * U.easeOut(P(t, B.money, B.money + 1.4));
      O.text('WORK DONE', 110, 455, 18, SOFT, 800, 'left', 1, 'Inter', 4); bar(110, 470, 580, 26, workF, '#C9A27E', 1);
      O.text('PAID', 110, 530, 18, SOFT, 800, 'left', 1, 'Inter', 4); bar(110, 545, 580, 26, paidF, RED, 1);
      ctx.restore();
      const ta = P(t, B.control - 0.2, B.control + 0.3) * ra;
      if (ta > 0) { O.tag('✗ big advance · you lose control', 400, 640, 28, '#fff', RED, ta, U.backOut(ta)); env.ring([690, 558], t, B.control, RED, 10, 90); }
    }
    // ---- FIX: pay by checked stage (S6_3 onwards)
    const ga = P(t, B.tie - 0.3, B.tie + 0.2) * f;
    if (ga > 0) {
      env.card(70, 300, 660, 300, ga); ctx.save(); ctx.globalAlpha *= ga;
      O.text('THE FIX', 110, 345, 22, TEAL, 800, 'left', 1, 'Inter', 5); O.text('Pay by checked stage', 110, 395, 48, INK, 700, 'left', 1, 'Cormorant');
      const sw = 108, gap = 10, x0 = 110;
      STAGES.forEach((s, i) => {
        const x = x0 + i * (sw + gap), ck = P(t, checkAt[i], checkAt[i] + 0.35), pay = P(t, checkAt[i] + 0.3, checkAt[i] + 0.8);
        // work segment
        ctx.fillStyle = ck > 0 ? 'rgba(31,163,154,0.85)' : 'rgba(255,230,205,0.16)'; ctx.beginPath(); ctx.roundRect(x, 450, sw, 40, 10); ctx.fill();
        O.text(s, x + sw / 2, 510, 17, INK, 700, 'center', 0.9, 'Inter');
        tick(x + sw / 2, 467, ck, '#fff');
        // payment segment fills only after its check
        ctx.fillStyle = 'rgba(255,230,205,0.16)'; ctx.beginPath(); ctx.roundRect(x, 553, sw, 26, 13); ctx.fill();
        if (pay > 0) { ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.roundRect(x, 553, Math.max(26, sw * pay), 26, 13); ctx.fill(); }
      });
      O.text('STAGE CHECKED', 110, 436, 15, SOFT, 800, 'left', 0.9, 'Inter', 3); O.text('THEN PAID', 110, 541, 15, SOFT, 800, 'left', 0.9, 'Inter', 3);
      ctx.restore();
      STAGES.forEach((_, i) => env.ring([x0c(i), 470], t, checkAt[i], TEAL, 8, 60));
    }
    // ---- contract card with SAMPLE stamp (S6_4), then the advocate / CA card (S6_5), same slot below the panel
    const ka = P(t, B.s4 - 0.2, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5 + 0.1)) * f;
    if (ka > 0) {
      env.card(70, 630, 660, 190, ka); ctx.save(); ctx.globalAlpha *= ka;
      // little contract sheet icon
      ctx.fillStyle = '#F6E7D4'; ctx.beginPath(); ctx.roundRect(105, 655, 92, 128, 8); ctx.fill(); ctx.fillStyle = 'rgba(90,40,15,0.45)';
      for (let i = 0; i < 6; i++) ctx.fillRect(117, 675 + i * 15, i === 5 ? 40 : 68, 4);
      ctx.save(); ctx.translate(151, 745); ctx.rotate(-0.28); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(-40, -14, 80, 28); O.text('SAMPLE', 0, 1, 17, RED, 800, 'center', 1, 'Inter', 2); ctx.restore();
      O.text('Payment schedule in writing', 225, 690, 38, INK, 700, 'left', P(t, B.schedule - 0.1, B.schedule + 0.3), 'Cormorant');
      O.text('KEEP EVERY RECEIPT', 227, 745, 20, SOFT, 800, 'left', P(t, B.receipt - 0.2, B.receipt + 0.2), 'Inter', 4);
      ctx.restore(); env.ring([151, 720], t, B.written, BRAND.orange, 10, 90);
    }
    const da = P(t, B.s5 - 0.1, B.s5 + 0.4) * f;
    if (da > 0) {
      env.card(70, 630, 660, 190, da); ctx.save(); ctx.globalAlpha *= da;
      // simple document + magnifier icon
      ctx.fillStyle = '#F6E7D4'; ctx.beginPath(); ctx.roundRect(105, 655, 92, 128, 8); ctx.fill(); ctx.fillStyle = 'rgba(90,40,15,0.45)';
      for (let i = 0; i < 6; i++) ctx.fillRect(117, 675 + i * 15, i === 5 ? 40 : 68, 4);
      ctx.strokeStyle = TEAL; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(178, 752, 20, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(192, 766); ctx.lineTo(208, 782); ctx.stroke();
      O.text('Before you sign', 227, 680, 22, SOFT, 800, 'left', 1, 'Inter', 4);
      O.text('Ask your advocate or CA', 225, 725, 40, INK, 700, 'left', P(t, B.advocate - 0.2, B.advocate + 0.3), 'Cormorant');
      O.text('to review the contract', 227, 765, 26, INK, 600, 'left', P(t, B.review - 0.2, B.review + 0.3), 'Cormorant');
      O.text('[confirm with your CA / advocate]', 227, 800, 16, 'rgba(255,230,205,0.75)', 600, 'left', 1, 'Inter');
      ctx.restore(); env.ring([178, 752], t, B.advocate, TEAL, 10, 90);
    }
  }
  const x0c = (i) => 110 + i * 118 + 54;

  return { from, to, keys, update, draw, words: ['ten', 'advances', 'money', 'control', 'tie', 'checked', 'stage', 'written', 'receipt', 'advocate', 'review', 'contract'] };
};
