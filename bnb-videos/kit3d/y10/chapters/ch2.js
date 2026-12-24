// Y10 chapter 2 — A-khata. Close on the SAMPLE doc A (framed right), cards on the left.
// S2_1 "generally: meets local rules · required approvals"; the orange A stamp slams onto doc A on "approvals" with a ring.
// S2_2 "usually the cleaner record". S2_3 teal chips "plan approvals · bank loans · trade licences" after a small "generally".
// General information only: "[confirm with an advocate / the local body]". No real names, IDs or numbers.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, K } = env;
  const TEAL = '#1FA39A', SOFT = '#FFB37E', GREY = '#9A8F86';
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => { const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from; const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z'-]/g, '') === word); return k ? k.s : L.start; };
  const B = {
    s1: tl.start('S2_1'), gen: w('S2_1', 'generally'), meet: w('S2_1', 'meet'), rules: w('S2_1', 'rules'), req: w('S2_1', 'required'), appr: w('S2_1', 'approvals'),
    s2: tl.start('S2_2'), usually: w('S2_2', 'usually'), cleaner: w('S2_2', 'cleaner'),
    s3: tl.start('S2_3'), gen3: w('S2_3', 'generally'), plan: w('S2_3', 'plan'), bank: w('S2_3', 'bank'), trade: w('S2_3', 'trade'),
  };
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;

  // stamp: 1.3 s move, press (p ≈ 0.42) lands on "approvals"; the mark stays afterwards
  const STAMP_DUR = 1.3, ST0 = B.appr - 0.42 * STAMP_DUR, PRESS = B.appr;

  // doc A close, framed right; slow push through the chapter
  const A1 = { s: 70, yaw: -0.24, pitch: 1.2, tx: 1330, ty: 560, fx: 9.5, fy: 21.6, fz: 5.2 };
  const A2 = Object.assign({}, A1, { s: 76, yaw: -0.19 });
  const A3 = Object.assign({}, A1, { s: 80, yaw: -0.15 });
  const keys = [H(from + 1.2, A1), H(B.s3 - 0.4, A2), H(to + 0.6, A3)];

  function update(t) {
    if (!inWin(t)) return;
    K.stamp.A.set(P(t, ST0, ST0 + STAMP_DUR));
  }

  function chip(s, x, y, a, bg = env.DEEP, fg = '#fff', size = 26) { if (a <= 0.01) return 0; return O.tag(s, x, y, size, fg, bg, a, U.backOut(Math.min(1, a))); }

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 2, 'A-khata', from + 0.4);

    // S2_1 / S2_2 — what an A-khata generally is
    const a1 = P(t, B.meet - 0.5, B.meet) * (1 - P(t, B.s3 - 0.5, B.s3)) * f;
    if (a1 > 0.01) {
      const l2 = t > B.s2 - 0.3 ? 1 : 0;
      env.card(70, 300, 640, 250 + l2 * 86, a1);
      O.text('A-KHATA · GENERALLY', 110, 345, 24, SOFT, 800, 'left', a1, 'Inter', 6);
      O.text('Meets the local rules', 110, 400, 48, INK, 700, 'left', a1 * P(t, B.meet - 0.2, B.meet + 0.3), 'Cormorant');
      O.text('Has the required approvals', 110, 456, 48, BRAND.orange, 700, 'left', a1 * P(t, B.req - 0.2, B.req + 0.3), 'Cormorant');
      O.text('[confirm with an advocate / the local body]', 112, 508, 20, GREY, 700, 'left', a1 * P(t, B.req, B.req + 0.4), 'Inter', 1);
      if (l2) {
        const a = a1 * P(t, B.usually - 0.2, B.usually + 0.3);
        O.text('USUALLY', 112, 560, 22, SOFT, 800, 'left', a, 'Inter', 4);
        O.text('the cleaner record', 112, 606, 44, INK, 700, 'left', a1 * P(t, B.cleaner - 0.2, B.cleaner + 0.3), 'Cormorant');
      }
    }

    // stamp ring on doc A at the press
    if (t > PRESS - 0.1) {
      const p = env.scr(...K.docs.A.stampAnchor());
      env.ring(p, t, PRESS, BRAND.orange, 12, 150);
    }

    // S2_3 — generally easier to use for…
    const a3 = P(t, B.s3 - 0.2, B.s3 + 0.3) * f;
    if (a3 > 0.01) {
      env.card(70, 300, 700, 250, a3);
      O.text('WITH AN A-KHATA', 110, 345, 24, SOFT, 800, 'left', a3, 'Inter', 6);
      O.text('generally', 112, 392, 24, GREY, 700, 'left', a3 * P(t, B.gen3 - 0.2, B.gen3 + 0.3), 'Inter', 1);
      O.text('easier to use for', 252, 394, 36, INK, 700, 'left', a3 * P(t, B.gen3, B.gen3 + 0.4), 'Cormorant');
      chip('plan approvals', 210, 456, a3 * P(t, B.plan - 0.1, B.plan + 0.3), TEAL, '#fff', 28);
      chip('bank loans', 425, 456, a3 * P(t, B.bank - 0.1, B.bank + 0.3), TEAL, '#fff', 28);
      chip('trade licences', 630, 456, a3 * P(t, B.trade - 0.1, B.trade + 0.3), TEAL, '#fff', 28);
      O.text('[confirm with an advocate / the local body]', 112, 520, 20, GREY, 700, 'left', a3, 'Inter', 1);
    }
  }

  return { from, to, keys, update, draw, words: ['khata', 'generally', 'local', 'rules', 'approvals', 'usually', 'cleaner', 'record', 'plan', 'bank', 'loans', 'trade', 'licences'] };
};
