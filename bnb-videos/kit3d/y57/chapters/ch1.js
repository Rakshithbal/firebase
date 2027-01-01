// Y57 chapter 1 — Documents (S1_1–S1_4). Blank sample cards slide off a stack at the plot's front edge and fan out in an arc above the plot, one per
// named paper: SALE DEED · EARLIER DEEDS · ENCUMBRANCE CERT. · LAND RECORD · PROPERTY RECORD + TAX · CONVERSION ORDER (a chip names the newest one);
// S1_4 they drop into one teal DOCUMENTS folder, the folder closes and slides to the advocate desk (no people); "Documents" ticks teal on the board.
// [VERIFY: the usual document list for buying a plot or house in Karnataka and the correct name of each paper — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { stack: w('S1_1', 'stack'), seller: w('S1_1', 'seller'), deed: w('S1_1', 'deed'), earlier: w('S1_1', 'earlier'), came: w('S1_1', 'came'), s2: tl.start('S1_2'), enc: w('S1_2', 'encumbrance'), land: w('S1_2', 'land'),
    s3: tl.start('S1_3'), prop: w('S1_3', 'property'), tax: w('S1_3', 'tax'), farm: w('S1_3', 'farmland'), conv: w('S1_3', 'conversion'), s4: tl.start('S1_4'), folder: w('S1_4', 'folder'), judge: w('S1_4', 'judge'),
    adv: w('S1_4', 'advocate'), rec: w('S1_4', 'records') };
  const DOCS = [['SALE DEED', '#4C4A47', B.deed], ['EARLIER DEEDS', '#6E5A48', B.earlier], ['ENCUMBRANCE CERT.', '#132B4D', B.enc], ['LAND RECORD', '#2F7F6E', B.land], ['PROPERTY + TAX', '#2F5F92', B.prop], ['CONVERSION ORDER', '#5A3F8C', B.conv]];
  const CHIP = ['sale deed \u00B7 seller\u2019s name', 'earlier deeds', 'encumbrance certificate', 'land record', 'property record + tax receipts', 'conversion order \u00B7 if ever farmland'];
  const STACK = [12.5, 12.6, 0.6], FOLD = [15, 13.2, 0.3], DESK = [5.4, 32.7, 2.72];
  const FAN = DOCS.map((_, i) => [7.4 + i * 3.05, 15.2 + (i % 2) * 0.5, 5.2 + 0.9 * Math.sin(Math.PI * (i + 0.5) / 6)]);
  env.tickAt[0] = B.rec;
  const K = G.cams, FANC = { s: 46, yaw: -0.38, pitch: 0.98, tx: 1170, ty: 560, fx: 15, fy: 15.5, fz: 4.6 };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.plot, { s: 34, yaw: -0.55, fy: 15 })), HOLD(B.deed - 0.4, Object.assign({}, FANC, { s: 50, fx: 10.5, yaw: -0.45 })),
    HOLD(B.land - 0.6, Object.assign({}, FANC, { s: 46, fx: 14 })), HOLD(B.conv - 0.6, Object.assign({}, FANC, { s: 44, fx: 16, yaw: -0.3 })),
    HOLD(B.folder - 0.2, Object.assign({}, K.plot, { s: 48, fy: 14, fz: 2, yaw: -0.45, ty: 620 })), HOLD(B.adv - 0.2, Object.assign({}, K.desk, { s: 44, fx: 9, fy: 27, yaw: -0.45 })),
    HOLD(to + 0.5, Object.assign({}, K.board, { s: 52, yaw: -0.25, fx: 22, fy: 30, tx: 1150 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const into = P(t, B.folder - 0.2, B.folder + 0.9);
    DOCS.forEach(([title, band, t0], i) => { const c = G.cards[i]; const tk = P(t, B.adv + 0.2 + i * 0.08, B.adv + 0.6 + i * 0.08); c.paint(title, (x, cw, ch) => G.paint.doc(x, cw, ch, title, band, 0));
      const out = U.easeOut(P(t, t0 - 0.45, t0 + 0.25)), fan = FAN[i]; const k = U.easeOut(P(t, B.folder - 0.2 + i * 0.1, B.folder + 0.5 + i * 0.1));
      let pos = [U.lerp(STACK[0], fan[0], out), U.lerp(STACK[1], fan[1], out), U.lerp(STACK[2] + (5 - i) * 0.12, fan[2], out)];
      pos = [U.lerp(pos[0], FOLD[0], k), U.lerp(pos[1], FOLD[1] + 0.2, k), U.lerp(pos[2], FOLD[2] + 0.6, k)];
      const vis = P(t, B.stack - 0.6, B.stack) * (1 - P(t, B.folder + 0.4 + i * 0.1, B.folder + 0.55 + i * 0.1));
      c.set(vis, pos, { w: 2.9, rotY: 0.38, tilt: U.lerp(-1.45, -0.08, out), roll: U.lerp(0, (i - 2.5) * -0.05, out), scale: 1 - 0.7 * k }); void tk; });
    const mv = U.easeInOut ? U.easeInOut(P(t, B.adv - 0.3, B.adv + 1.2)) : U.easeOut(P(t, B.adv - 0.3, B.adv + 1.2));
    G.docFolder.set(P(t, B.folder - 0.8, B.folder - 0.2), [U.lerp(FOLD[0], DESK[0], mv), U.lerp(FOLD[1], DESK[1], mv), U.lerp(FOLD[2], DESK[2], mv) + 1.6 * Math.sin(Math.PI * mv)],
      1 - P(t, B.judge - 0.2, B.judge + 0.4), U.lerp(0.35, 0.3, mv), P(t, B.folder, B.folder + 1.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Documents', from + 0.4);
    note(env, P(t, B.seller - 0.4, B.seller) * (1 - P(t, B.s3 - 0.3, B.s3)), 'ASK THE SELLER FOR COPIES', [['the paper stack', BRAND.orange]], { w: 640 });
    DOCS.forEach(([, , t0], i) => { const nx = i < 5 ? DOCS[i + 1][2] : B.folder; chip(env, CHIP[i], G.cards[i].top(), P(t, t0 + 0.1, t0 + 0.4) * (1 - P(t, nx - 0.1, nx + 0.15)), i === 0 ? BRAND.orange : '#2F5F92', 6, 24); });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.2) * (1 - P(t, B.folder - 0.3, B.folder)), 'FROM THE LOCAL BODY', [['property record + tax receipts', INK], ['and, if ever farmland, conversion', INK, P(t, B.farm - 0.4, B.farm)]], { w: 700 });
    note(env, P(t, B.folder - 0.2, B.folder + 0.1) * (1 - P(t, B.adv - 0.3, B.adv)), 'ONE FOLDER', [['don\u2019t judge them yourself', INK, P(t, B.judge - 0.4, B.judge)]], { kc: TEAL });
    note(env, P(t, B.adv - 0.2, B.adv + 0.1) * f, 'YOUR ADVOCATE', [['reads them', '#7FE0D6'], ['checks the official records', INK, P(t, B.rec - 0.5, B.rec)]], { kc: TEAL, sub: '[the exact papers: confirm with your advocate]' });
    chip(env, 'documents \u2713', G.board.row(0, 0.75), P(t, B.rec + 0.3, B.rec + 0.6) * f, TEAL, 0, 22);
  }
  return { from, to, keys, update, draw, words: ['paper', 'deed', 'deeds', 'encumbrance', 'land', 'property', 'tax', 'conversion', 'folder', 'advocate', 'records'] };
};
