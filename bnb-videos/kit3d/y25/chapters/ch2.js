// Y25 chapter 2 — Local advocate (S2_1–S2_5). The advocate desk (no people) with its lamp on and the six SAMPLE documents lying on it.
// S2_1: a teal "your own advocate" slab rises; a "suggested by seller / broker" slab rises, is struck through and greys out.
// S2_2: a magnifier passes over the document stack ("official records, not just copies"). S2_3–S2_4: three check slabs tick in
// (loans / cases · real owner · names + numbers match). S2_5: a teal SAMPLE "written report" lands on the desk and the stamp presses it.
// What a title check covers and where records are searched: [VERIFY: advocate / sub-registrar office] (package).
import { W } from './_ui.js'; import { hl, arcPos, lerp } from './_hl.js'; import { docFace, noteFace } from '../../kit/nriverify25.js';
import { paintDocs, onDesk } from './ch1.js';
export default (env) => {
  const { U, tl, O, BRAND, V, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { own: w('S2_1', 'own'), sugg: w('S2_1', 'suggests'), s2: tl.start('S2_2'), call: w('S2_2', 'call'), rec: w('S2_2', 'records'), copies: w('S2_2', 'copies'), s3: tl.start('S2_3'), loans: w('S2_3', 'loans'),
    owner: w('S2_3', 'owner'), s4: tl.start('S2_4'), match: w('S2_4', 'match'), s5: tl.start('S2_5'), writing: w('S2_5', 'writing'), pay: w('S2_5', 'pay') };
  const C = V.cams, D = V.desk;
  const WIDE = Object.assign({}, C.deskWide, { s: 34, fx: 11, fy: 11, fz: 6.5, tx: 1240, ty: 600 }), CLOSE = Object.assign({}, C.desk, { s: 64, fz: 3.6, tx: 1240, ty: 640 });
  const keys = [HOLD(from + 0.6, Object.assign({}, C.desk, { s: 56, yaw: -0.4 })), HOLD(B.own + 0.2, WIDE), HOLD(B.s2 + 0.3, Object.assign({}, WIDE, { yaw: -0.42 })), HOLD(B.rec - 0.2, CLOSE), HOLD(B.s3 + 0.1, Object.assign({}, CLOSE, { yaw: -0.56 })),
    HOLD(B.loans + 0.3, Object.assign({}, WIDE, { yaw: -0.5 })), HOLD(B.s5 - 0.3, Object.assign({}, WIDE, { yaw: -0.4 })), HOLD(B.s5 + 0.9, Object.assign({}, CLOSE, { s: 68, yaw: -0.46 })), HOLD(to + 0.6, Object.assign({}, CLOSE, { s: 70, yaw: -0.4 }))];
  const CHK = [['loans /\ncases', B.loans, [3.2, 13.5, 9.5]], ['the real\nowner', B.owner, [10.2, 14.5, 10.2]], ['names +\nnumbers\nmatch', B.match, [17.2, 15.5, 10.9]]];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.set(1, 1, P(t, B.writing - 0.35, B.writing + 0.7));
    paintDocs(V); for (let i = 0; i < 6; i++) onDesk(V, V.docs[i], i);
    // own advocate vs suggested
    const n0 = V.notes[0], n1 = V.notes[1], gone = P(t, B.s3 - 0.6, B.s3 - 0.1);
    n0.paint('own', (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'hire', title: 'your own\nadvocate', sub: '\u2713 in that town', accent: '#1FA39A' }));
    n0.set(P(t, B.own - 0.3, B.own + 0.2) * (1 - gone), [9.5, 11.5, 8.6], { w: 6.0, h: 6.0, color: '#1E7C75' });
    const st = P(t, B.sugg + 0.2, B.sugg + 0.7);
    n1.paint('sug' + (st > 0.5 ? 1 : 0), (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'not someone', title: 'the seller or\nbroker suggests', bg: '#55504C', strike: st > 0.5 ? 1 : 0 }));
    n1.set(P(t, B.sugg - 0.3, B.sugg + 0.1) * (1 - P(t, B.s2 - 0.1, B.s2 + 0.4)), [16.5, 12.5, 8.6], { w: 6.0, h: 6.0, color: '#55504C', scale: 1 - 0.12 * st });
    // magnifier sweeps over the stack on the desk
    const mk = P(t, B.rec - 0.3, B.s3 + 0.4); if (mk > 0 && mk < 1) { const a = D.local(-1.6 + 2.6 * U.easeInOut(mk), 2.7 + 2.4, 0.2 + 0.4 * Math.sin(mk * 6)); V.magnifier.set(P(t, B.rec - 0.3, B.rec) * (1 - P(t, B.s3 + 0.1, B.s3 + 0.4)), a, D.rot + 0.2); }
    // three checks
    CHK.forEach(([s, t0, pos], i) => { const c = V.notes[2 + i]; const tk = t > t0 + 0.5 ? 1 : 0;
      c.paint('chk' + i + tk, (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'check ' + (i + 1), title: s, sub: tk ? '\u2713 checked' : '', accent: '#1FA39A' }));
      c.set(P(t, t0 - 0.3, t0 + 0.2) * (1 - P(t, B.s5 - 0.2, B.s5 + 0.3)), pos, { w: 5.6, h: 5.6 }); });
    // written report lands on the desk, then is stamped
    const r = V.docs[6], stamped = t > B.writing + 0.25 ? 1 : 0; r.paint('rep' + stamped, (x, W2, H2) => docFace(x, W2, H2, { title: 'Written\nreport', sub: 'advocate\u2019s findings', head: '#1E7C75', stamp: stamped ? 'in writing' : '', stampColor: '#1FA39A' }));
    const rk = P(t, B.s5 - 0.3, B.s5 + 0.6); if (rk > 0) { const sl = D.slot(7), A = [sl[0] + 2, sl[1] + 6, 12]; const pos = arcPos(A, [sl[0], sl[1], sl[2] + 0.1], rk, 1.5);
      r.set(1, pos, { w: lerp(5.0, 3.3, rk), rotY: lerp(0.42, D.rot, rk), tilt: lerp(-0.2, -Math.PI / 2, U.easeOut(rk)) }); }
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Your own advocate', from + 0.4);
    hl(env, 'HIRE YOUR OWN', 'advocate, in that town', P(t, B.own - 0.3, B.own) * (1 - P(t, B.s2 - 0.4, B.s2)) * f, '#9FE3D6', 'not one the seller suggests');
    hl(env, 'MEET ON A VIDEO CALL', 'check the official records', P(t, B.call - 0.3, B.call) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, BRAND.orange, 'not just the copies you were sent');
    hl(env, 'THEY CAN CHECK', 'loans, cases, the real owner', P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)) * f, null, 'names + numbers match across papers', '[confirm with an advocate]');
    hl(env, 'FINDINGS IN WRITING', 'before you pay anything', P(t, B.s5 - 0.2, B.s5 + 0.2) * f, '#9FE3D6');
    if (t > B.writing + 0.25) { const sl = D.slot(7); env.ring(env.scr(sl[0], sl[1], sl[2] + 0.3), t, B.writing + 0.25, '#1FA39A', 14, 150); }
  }
  return { from, to, keys, update, draw, words: ['own', 'records', 'owner', 'match', 'writing'] };
};
