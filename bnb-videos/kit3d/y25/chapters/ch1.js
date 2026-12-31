// Y25 chapter 1 — Documents (S1_1–S1_5). A tan folder sits front-middle and opens on "documents"; six SAMPLE document cards slide up out of it
// one by one on their words and fan across the plot (sale deed · earlier deeds · loans / claims check · tax receipts · property record · approved plan).
// S1_5: the advocate desk rises front-left, its lamp comes on, and the cards fly one by one along a lifted arc and land flat on the desk.
// Document names are [VERIFY: advocate] (package); on screen they are generic and marked SAMPLE.
import { W } from './_ui.js'; import { hl, arcPos, lerp } from './_hl.js'; import { docFace } from '../../kit/nriverify25.js';
export const DOCS = [['Sale deed', "in the seller's name", '#5A2A12'], ['Earlier\ndeeds', 'how it came to them', '#7A4A2C'], ['Loans /\nclaims check', 'certificate', '#2F5F92'],
  ['Tax\nreceipts', 'recent', '#7A4A2C'], ['Property\nrecord', 'local record', '#5A2A12'], ['Approved\nplan', 'flat / new house', '#1E7C75']];
export const FAN = (i) => [3.6 + i * 4.55, 10.5 + Math.abs(i - 2.5) * 0.9, 9.2 + 0.6 * Math.cos((i - 2.5) * 0.6)];
export const paintDocs = (V) => DOCS.forEach(([title, sub, head], i) => V.docs[i].paint('d' + i, (x, W2, H2) => docFace(x, W2, H2, { title, sub, head })));
export function onDesk(V, c, i, extra = {}) { const s = V.desk.slot(i); c.set(1, [s[0], s[1], s[2] + 0.08], Object.assign({ w: 5.0 * 0.62, tilt: -Math.PI / 2, rotY: V.desk.rot + 0.05 * ((i * 7) % 3 - 1) }, extra)); }
export default (env) => {
  const { U, tl, O, BRAND, V, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { paper: w('S1_1', 'paper'), docs: w('S1_1', 'documents'), s2: tl.start('S1_2'), sale: w('S1_2', 'sale'), earlier: w('S1_2', 'earlier'), cert: w('S1_3', 'certificate'), loans: w('S1_3', 'loans'),
    tax: w('S1_4', 'tax'), record: w('S1_4', 'record'), plan: w('S1_4', 'approved'), s5: tl.start('S1_5'), judge: w('S1_5', 'judge'), straight: w('S1_5', 'straight'), adv: w('S1_5', 'advocate') };
  const T_IN = [B.sale, B.earlier, B.cert, B.tax, B.record, B.plan], FLY0 = B.straight - 0.2, FLYD = 0.55, FLYS = 0.28;
  const C = V.cams;
  const DOCS1 = Object.assign({}, C.docs, { s: 37, fx: 15, fy: 11, fz: 8.5, tx: 1240, ty: 540 });
  const keys = [HOLD(from + 0.8, Object.assign({}, C.plot, { s: 28, fx: 15, fy: 8, fz: 3, tx: 1200, ty: 640 })), HOLD(B.docs + 0.4, Object.assign({}, C.plot, { s: 46, fx: 15, fy: 8, fz: 2, tx: 1220, ty: 660, yaw: -0.5 })),
    HOLD(B.sale + 0.3, DOCS1), HOLD(B.record, Object.assign({}, DOCS1, { yaw: -0.38, s: 35 })), HOLD(B.s5 + 0.2, Object.assign({}, C.deskWide, { s: 36, fx: 8, fy: 9, fz: 5.5 })), HOLD(to + 0.6, Object.assign({}, C.desk, { s: 58, yaw: -0.44 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;

    V.folder.set(P(t, from + 0.4, from + 1.2) * (1 - P(t, B.adv, B.adv + 0.5)), P(t, B.docs - 0.3, B.docs + 0.5), 1 - 0.14 * T_IN.filter((t0) => t > t0).length);
    V.desk.set(P(t, B.s5 - 0.6, B.s5 + 0.2), P(t, B.s5 + 0.2, B.s5 + 0.7));
    paintDocs(V);
    T_IN.forEach((t0, i) => { const c = V.docs[i]; const k = P(t, t0 - 0.35, t0 + 0.35);
      if (k <= 0) return; const f0 = t0 - 0.35, F = V.folder.pos, A = [F[0] + (i - 2.5) * 0.3, F[1], 0.8], fan = FAN(i);
      const fk = P(t, FLY0 + i * FLYS, FLY0 + i * FLYS + FLYD);
      if (fk <= 0) { const e = U.easeOut(k); const pos = [lerp(A[0], fan[0], e), lerp(A[1], fan[1], e), lerp(A[2], fan[2], e)]; c.set(Math.min(1, k * 1.6), pos, { w: 5.4, rotY: 0.42, tilt: lerp(-1.2, -0.12, e), roll: (i - 2.5) * 0.035 * e }); return; }
      if (fk >= 1) { onDesk(V, c, i); return; }
      const s = V.desk.slot(i), pos = arcPos(fan, [s[0], s[1], s[2] + 0.08], fk, 3.5); c.set(1, pos, { w: lerp(5.4, 3.1, fk), rotY: lerp(0.42, V.desk.rot, fk), tilt: lerp(-0.12, -Math.PI / 2, U.easeOut(fk)), roll: (i - 2.5) * 0.035 * (1 - fk) });
    });

  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Documents', from + 0.4);
    hl(env, 'START WITH PAPER', 'not photos', P(t, B.paper - 0.3, B.paper) * (1 - P(t, B.s2 - 0.4, B.s2)) * f, BRAND.orange, 'clear copies of the key documents');
    hl(env, 'USUALLY THAT MEANS', 'the title + its history', P(t, B.s2 - 0.2, B.s2 + 0.2) * (1 - P(t, B.s5 - 0.4, B.s5)) * f, null, 'loans check \u00B7 tax \u00B7 record \u00B7 plan', '[confirm with an advocate]');
    hl(env, 'DON\u2019T JUDGE THEM YOURSELF', 'send them to your advocate', P(t, B.judge - 0.3, B.judge) * f, '#9FE3D6');
    // labels on the cards as they arrive
    if (t < FLY0) T_IN.forEach((t0, i) => { const k = P(t, t0 + 0.1, t0 + 0.4); if (k <= 0) return; const fp = FAN(i), p = env.scr(fp[0], fp[1], fp[2] - 4.3);
      O.tag(['sale deed', 'earlier deeds', 'loans / claims', 'tax receipts', 'property record', 'approved plan'][i], p[0], p[1], 22, '#fff', i === T_IN.findLastIndex((x) => t > x) ? BRAND.orange : '#A8532C', k, U.backOut(k)); });
  }
  return { from, to, keys, update, draw, words: ['paper', 'documents', 'deed', 'certificate', 'plan', 'advocate'] };
};
