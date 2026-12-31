// Y37 chapter 2 — Documents (S2_1–S2_7). An open "PAPERS" file box rises at the front-left; cream SAMPLE document cards slide
// out of it one by one into two rows (business registration · tax registration · owner ID · address proof · bank account) and a shop-front
// photo card joins them; S2_6 two cards move forward showing different spellings of the shop name in red, then match in teal; S2_7 "ask your CA".
// The phone is hidden in this chapter (it would stand in the rows).
import { W } from './_ui.js'; import { face, doc, shopPhoto } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, C = D.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { papers: w('S2_1', 'papers'), s2: tl.start('S2_2'), proof: w('S2_2', 'proof'), reg: w('S2_2', 'registration'), s3: tl.start('S2_3'), tax: w('S2_3', 'tax'), s4: tl.start('S2_4'), id: w('S2_4', 'id'),
    addr: w('S2_4', 'address'), bank: w('S2_4', 'bank'), s5: tl.start('S2_5'), photos: w('S2_5', 'photos'), s6: tl.start('S2_6'), name: w('S2_6', 'name'), mism: w('S2_6', 'mismatch'), stuck: w('S2_6', 'stuck'),
    s7: tl.start('S2_7'), ca: w('S2_7', 'ca') };
  const fix = B.stuck + 0.5;
  const DOCS = [['business\nregistration', B.reg], ['tax\nregistration', B.tax], ['owner ID', B.id], ['address\nproof', B.addr], ['bank account\n(business)', B.bank], ['', B.photos]];
  const SLOT = (i) => i < 3 ? [3 + i * 8.2, 14 + i * 0.8, 17.5] : [3 + (i - 3) * 8.2, 13.5 + (i - 3) * 0.8, 9.6];
  const FRONT = [[8.5, 9, 12.5], [17.5, 10, 12.5]];
  const keys = [HOLD(from + 1.0, Object.assign({}, C.box, { s: 36 })), HOLD(B.reg - 0.2, Object.assign({}, C.box, { s: 36, yaw: -0.3 })), HOLD(B.reg + 1.1, Object.assign({}, C.front, { s: 29, fx: 11.5, fy: 12, fz: 13, tx: 1180, ty: 560 })),
    HOLD(B.s6 - 0.3, Object.assign({}, C.front, { s: 29, fx: 11.5, fy: 12, fz: 13, tx: 1180, ty: 560, yaw: -0.36 })), HOLD(B.s6 + 0.9, Object.assign({}, C.front, { s: 32, fx: 13, fy: 9.5, fz: 12, tx: 1160, ty: 560 })),
    HOLD(B.s7 - 0.3, Object.assign({}, C.front, { s: 32, fx: 13, fy: 9.5, fz: 12, tx: 1160, ty: 560, yaw: -0.34 })), HOLD(B.s7 + 0.9, Object.assign({}, C.front, { s: 26, fx: 14, fy: 11, fz: 12, tx: 1200, ty: 560 })), HOLD(to + 0.6, Object.assign({}, C.front, { s: 26, fx: 14, fy: 11, fz: 12, tx: 1200, ty: 560, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.phone.set(0); D.box.set(P(t, B.papers - 0.8, B.papers));
    const fwd = U.easeInOut(P(t, B.name - 0.3, B.name + 0.6)) * (1 - U.easeInOut(P(t, B.s7 - 0.2, B.s7 + 0.6))), red = t > B.name + 0.2 && t < fix, ok = t >= fix;
    DOCS.forEach(([s, t0], i) => { const c = D.cards[i]; const pick = i === 0 ? 0 : i === 4 ? 1 : -1;
      const nm = pick < 0 || (!red && !ok) ? '' : ok ? 'Lakshmi Traders' : (pick === 0 ? 'Lakshmi Traders' : 'Laxmi Traders'), col = ok ? '#1FA39A' : red ? '#D93A2B' : '';
      if (i === 5) c.paint('ph', (x, W2, H2) => shopPhoto(x, W2, H2)); else c.paint('d' + i + nm + col, (x, W2, H2) => doc(x, W2, H2, { title: s, name: nm, nameCol: col }));
      const u = U.easeInOut(P(t, t0 - 0.1, t0 + 0.9)), m = D.box.mouth, g = SLOT(i); let pos = [U.lerp(m[0], g[0], u), U.lerp(m[1], g[1], u), U.lerp(m[2], g[2], u) + Math.sin(Math.PI * u) * 2.5];
      if (pick >= 0) { const f = FRONT[pick]; pos = [U.lerp(pos[0], f[0], fwd), U.lerp(pos[1], f[1], fwd), U.lerp(pos[2], f[2], fwd)]; }
      const dim = pick < 0 && fwd > 0.3; c.set(P(t, t0 - 0.15, t0 + 0.2) * (pick < 0 ? 1 - 0.0 * fwd : 1), pos, { w: 7.0, h: 7.0, scale: U.lerp(0.4, 1, u) * (pick >= 0 ? 1 + 0.25 * fwd : 1) * (dim ? 0.92 : 1), color: dim ? '#26303D' : undefined }); });
    const ca = D.cards[6]; ca.paint('ca', (x, W2, H2) => face(x, W2, H2, { kicker: 'ask your', title: 'CA', sub: 'which registrations?', accent: '#1FA39A' }));
    ca.set(P(t, B.ca - 0.3, B.ca + 0.2), [27.5, 7.5, 12], { w: 7.6, h: 7.6, color: '#14524C' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'The documents', from + 0.4);
    hl(env, 'BEFORE YOU APPLY', 'keep your papers ready', P(t, B.papers - 0.3, B.papers) * (1 - P(t, B.s2 - 0.3, B.s2)) * f, BRAND.orange);
    hl(env, 'USUALLY ASKED FOR', 'proof of your business', P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)) * f);
    hl(env, 'TAX REGISTRATION', 'such as GST, where it applies', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'OWNER ID + ADDRESS', 'a bank account in the business name', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f);
    hl(env, 'SOMETIMES', 'photos of the shop front', P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.s6 - 0.4, B.s6)) * f);
    hl(env, 'A SMALL MISMATCH', 'a common reason it gets stuck', P(t, B.mism - 0.5, B.mism - 0.1) * (1 - P(t, fix - 0.2, fix + 0.1)) * f, '#FF8A7A');
    hl(env, 'NAME + ADDRESS', 'the same on every document', P(t, fix, fix + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7)) * f, '#9FE3D6');
    hl(env, 'NOT SURE WHAT YOU NEED?', 'ask your CA', P(t, B.s7 - 0.1, B.s7 + 0.3) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['papers', 'registration', 'tax', 'gst', 'bank', 'photos', 'match', 'mismatch', 'stuck', 'ca'] };
};
