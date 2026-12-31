// Y48 chapter 5 — No proper bill (S5_1–S5_6). A plain cash bundle (no currency, no figures) slides across a small table with no paper (red);
// later a "faulty material?" card and a lumpy bag — nothing to show. Rewind: a SAMPLE bill prints line by line (item · type / grade · quantity · rate ·
// tax · total, all values blank); it stands beside the signed SAMPLE delivery slip and teal links join their rows; the quantity link glows red where the
// bill shows more than came in, then turns teal; a box folder fills with bills and slips in date order.
// [VERIFY: what a proper bill / tax invoice should show; warranties may depend on a bill — CA / dealer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), s2: tl.start('S5_2'), cash: w('S5_2', 'cash'), cheaper: w('S5_2', 'cheaper'), proof: w('S5_2', 'proof'), grade: w('S5_2', 'grade'), whom: w('S5_2', 'whom'),
    s3: tl.start('S5_3'), faulty: w('S5_3', 'faulty'), nothing: w('S5_3', 'nothing'), warranty: w('S5_3', 'warranty'), depends: w('S5_3', 'depends'),
    s4: tl.start('S5_4'), every: w('S5_4', 'every'), item: w('S5_4', 'item'), type: w('S5_4', 'type'), quantity: w('S5_4', 'quantity'), rate: w('S5_4', 'rate'), total: w('S5_4', 'total'), tax: w('S5_4', 'tax'),
    s5: tl.start('S5_5'), match: w('S5_5', 'match'), slip: w('S5_5', 'slip'), more: w('S5_5', 'more'), sort: w('S5_5', 'sort'), pay: w('S5_5', 'pay'),
    s6: tl.start('S5_6'), folder: w('S5_6', 'folder'), date: w('S5_6', 'date'), ca: w('S5_6', 'ca') };
  const BLX = 11.6, BLY = 13.4, SLX = 18.6, SLY = 13.6;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.papers, { s: 64, fx: 15, fy: 9, yaw: -0.55 })), HOLD(B.s2 + 0.2, Object.assign({}, K.papers, { s: 80, fx: 15, fy: 8.5, fz: 2.2, yaw: -0.25 })),
    HOLD(B.s3 + 0.2, Object.assign({}, K.papers, { s: 70, fx: 17, fy: 12, yaw: 0.05 })), HOLD(B.warranty, Object.assign({}, K.papers, { s: 80, fx: 15, fy: 12, yaw: -0.2 })),
    HOLD(B.s4 + 0.3, Object.assign({}, K.papers, { s: 83, fx: BLX, fy: BLY, fz: 3.6, yaw: -0.15 })), HOLD(B.quantity, Object.assign({}, K.papers, { s: 93, fx: BLX, fy: BLY, fz: 3.6, yaw: 0.05 })),
    HOLD(B.s5 + 0.3, Object.assign({}, K.papers, { s: 70, fx: 14, fy: 13.5, fz: 3.4, yaw: -0.1 })), HOLD(B.sort, Object.assign({}, K.papers, { s: 74, fx: 14, fy: 13.5, fz: 3.4, yaw: 0.08 })),
    HOLD(B.s6 + 0.3, Object.assign({}, K.papers, { s: 74, fx: 15, fy: 10, fz: 2.6, yaw: -0.3 })), HOLD(to + 0.6, Object.assign({}, K.papers, { s: 80, fx: 15, fy: 10, fz: 2.6, yaw: -0.1 }))];
  const inWin = (t) => t >= from && t < to;
  const rowsBill = ['item', 'type', 'quantity', 'rate', 'total', 'tax'];   // print order follows the VO; board rows: item, type/grade, quantity, rate, tax, total
  function update(t) {
    if (!inWin(t)) return;
    const good = t > B.s4 - 0.4;
    const tb = P(t, B.s1 - 0.4, B.s1 + 0.4) * (1 - P(t, B.s3 + 1.0, B.s3 + 1.6)); S.table.set(tb, 15, 8.5);
    S.cash.set(P(t, B.cash - 0.5, B.cash - 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)), 12.0, 8.5, 18.0, 8.5, P(t, B.cash, B.cash + 1.4), S.table.TOP);
    S.faulty.set(P(t, B.faulty - 0.4, B.faulty) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.1)), 15, 13.5, 0, 0, P(t, B.nothing - 0.2, B.nothing + 0.2)); S.faulty.redraw('f' + Math.round(P(t, B.nothing - 0.2, B.nothing + 0.2) * 10), P(t, B.nothing - 0.2, B.nothing + 0.2));
    S.cement.set({ a: P(t, B.faulty - 0.2, B.faulty + 0.3) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.1)), x: 21.5, y: 10.5, lumps: 1, tone: 0.4 });
    // bill prints line by line: row i shows when its word is spoken (board order item, type, quantity, rate, tax, total)
    const tw = [B.item, B.type, B.quantity, B.rate, B.tax, B.total]; const shown = tw.reduce((a, t0) => a + P(t, t0 - 0.15, t0 + 0.15), 0);
    const redA = U.bump(t, (B.more + B.sort) / 2, (B.sort - B.more) / 2 + 0.3);
    S.bill.set(good ? P(t, B.s4 - 0.4, B.s4 + 0.2) : 0, BLX, BLY, 0.14); S.bill.redraw('b' + Math.round(shown * 10) + '|' + Math.round(redA * 10), 0, shown, 2, redA);
    S.slip.set(good ? P(t, B.match - 0.5, B.match) : 0, SLX, SLY, -0.14); S.slip.redraw('s4', 4, 99, -1, 0, '');
    S.wall.set(1, 0);
    S.folder.set(P(t, B.s6 - 0.4, B.s6 + 0.1), 15, 8.2, 12 * P(t, B.folder - 0.2, B.date + 1.0), 0);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(5, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 5, 'No proper bill', from + 0.4);
    note(env, P(t, B.cash - 0.4, B.cash) * (1 - P(t, B.s3 - 0.3, B.s3)), 'CASH, NO BILL', [['looks cheaper on the day', '#FFD2CA', P(t, B.cheaper - 0.3, B.cheaper)], ['no proof: what, which grade, from whom', INK, P(t, B.proof - 0.3, B.proof)]], { kc: '#FF8A7A', w: 720 });
    chip(env, 'no bill', S.cash.at(), P(t, B.cash + 0.8, B.cash + 1.1) * (1 - P(t, B.s3 - 0.4, B.s3)), RED, 30, 26);
    note(env, P(t, B.faulty - 0.4, B.faulty) * (1 - P(t, B.s4 - 0.3, B.s4)), 'IF IT TURNS OUT FAULTY', [['nothing to show the dealer', '#FFD2CA', P(t, B.nothing - 0.3, B.nothing)], ['a warranty may depend on the bill', INK, P(t, B.warranty - 0.3, B.warranty)]], { kc: '#FF8A7A', w: 660, sub: '[VERIFY with the dealer / your CA]' });
    note(env, P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ASK FOR A PROPER BILL', [['every time', TEAL, P(t, B.every - 0.3, B.every)], ['tax shown where it applies', INK, P(t, B.tax - 0.3, B.tax)]], { sub: '[VERIFY what a bill should show — your CA]' });
    // links between bill rows and slip rows (type/grade ↔ type + grade, quantity ↔ counted)
    const la = P(t, B.slip - 0.2, B.slip + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6)); const redA = U.bump(t, (B.more + B.sort) / 2, (B.sort - B.more) / 2 + 0.3);
    if (la > 0.01) { const vb = (i) => (160 + i * 82) / 682, vs = (i) => (160 + i * 82) / 506;
      [[1, 2], [2, 1]].forEach(([bi, si], k) => { const a = env.scr(...S.bill.pt(0.97, vb(bi))), b = env.scr(...S.slip.pt(0.03, vs(si))); const col = k === 1 && redA > 0.3 ? RED : TEAL; const e = U.easeOut(P(t, B.slip + k * 0.3, B.slip + 0.5 + k * 0.3));
        ctx.save(); ctx.globalAlpha *= la; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e); ctx.stroke();
        ctx.fillStyle = col; [a, e > 0.98 ? b : null].forEach((p) => { if (p) { ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill(); } }); ctx.restore(); }); }
    note(env, P(t, B.match - 0.4, B.match) * (1 - P(t, B.s6 - 0.3, B.s6)), 'MATCH THE BILL WITH THE SLIP', [['bill says more than came in?', '#FFD2CA', P(t, B.more - 0.3, B.more)], ['sort it out before you pay', TEAL, P(t, B.sort - 0.3, B.sort)]], { w: 680 });
    chip(env, 'more than came in', S.bill.pt(0.35, (160 + 2 * 82) / 682), redA, RED, -36, 22);
    note(env, P(t, B.folder - 0.4, B.folder) * f, 'ONE FOLDER, BY DATE', [['every bill and slip', INK, P(t, B.date - 0.3, B.date)], ['ask your CA what a bill should show', TEAL, P(t, B.ca - 0.3, B.ca)]], { w: 680 });
  }
  return { from, to, keys, update, draw, words: ['cash', 'cheaper', 'proof', 'faulty', 'warranty', 'every', 'slip', 'more', 'pay', 'folder', 'date', 'ca'] };
};
