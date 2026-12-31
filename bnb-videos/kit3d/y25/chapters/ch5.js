// Y25 chapter 5 — Red flags (S5_1–S5_4). Five red slabs rise in an arc around the plot on their words (no live call · no originals ·
// name mismatch · someone living there · "other buyers waiting"); the bank pipe stays closed and dimmed. On "stop" the stamp presses and
// each slab gets a teal "CHECK AGAIN" stamp, then they fly to the advocate desk. Red-flag wording: [VERIFY: advocate] (package).
import { W } from './_ui.js'; import { hl, arcPos, lerp } from './_hl.js'; import { noteFace } from '../../kit/nriverify25.js';
export default (env) => {
  const { U, tl, O, BRAND, V, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { flags: w('S5_1', 'flags'), avoid: w('S5_1', 'avoiding'), orig: w('S5_2', 'originals'), match: w('S5_3', 'match'), living: w('S5_3', 'living'), buyers: w('S5_4', 'buyers'), rush: w('S5_4', 'rush'),
    s4: tl.start('S5_4'), any: w('S5_4', 'any'), stop: w('S5_4', 'stop'), again: w('S5_4', 'again') };
  const FL = [['no live\ncall', B.avoid], ['no\noriginals', B.orig], ['name\nmismatch', B.match], ['someone\nliving there', B.living], ['\u201Cother buyers\nwaiting\u201D', B.buyers]];
  const POS = (i) => [2.2 + i * 6.4, 6.5 + Math.abs(i - 2) * 1.0, 9.5 + (i % 2) * 1.0];
  const STAMP0 = B.any, FLY0 = B.stop + 0.2;
  const C = V.cams, ARC = Object.assign({}, C.plot, { s: 31, fx: 15, fy: 8, fz: 8, tx: 1270, ty: 520, yaw: -0.5, pitch: 0.92 });
  const keys = [HOLD(from + 0.7, Object.assign({}, ARC, { s: 26, yaw: -0.62, fy: 12 })), HOLD(B.orig, ARC), HOLD(B.living, Object.assign({}, ARC, { yaw: -0.4 })), HOLD(B.any - 0.1, Object.assign({}, ARC, { yaw: -0.42 })),
    HOLD(B.stop + 0.4, Object.assign({}, C.deskWide, { s: 40, fx: 6, fy: 9, fz: 5, tx: 1200 })), HOLD(to + 0.6, Object.assign({}, C.deskWide, { s: 46, fx: 5.5, fy: 8.5, fz: 4, tx: 1220, yaw: -0.42 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    V.gate.set(1); V.bankPipe.set(1, [0, 0, 0], 0, 0.7); V.desk.set(P(t, B.s4 - 0.6, B.s4 + 0.2), 1, P(t, STAMP0, STAMP0 + 1.0));
    FL.forEach(([s, t0], i) => { const c = V.notes[i]; const st = t > STAMP0 + 0.45 + i * 0.12 ? 1 : 0;
      c.paint('fl' + i + st, (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'red flag', title: s, bg: '#7A2418', stamp: st ? 'check again' : '' }));
      const k = P(t, t0 - 0.3, t0 + 0.2); if (k <= 0) return; const A = POS(i), fk = P(t, FLY0 + i * 0.16, FLY0 + i * 0.16 + 0.7);
      if (fk <= 0) { c.set(k, A, { w: 6.2, h: 6.2, color: '#8E2A1C' }); return; }
      const s0 = V.desk.slot(i), pos = arcPos(A, [s0[0] + 0.2, s0[1], s0[2] + 0.15], fk, 2.5);
      c.set(1, pos, { w: lerp(6.2, 3.0, fk), h: lerp(6.2, 3.0, fk), color: '#8E2A1C', rotY: lerp(0.42, V.desk.rot, fk), tilt: lerp(-0.1, -Math.PI / 2, U.easeOut(fk)) }); });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Red flags', from + 0.4);
    hl(env, 'WATCH FOR', 'these red flags', P(t, B.flags - 0.3, B.flags) * (1 - P(t, B.any - 0.4, B.any)) * f, '#FF8A7A', '', '[confirm with an advocate]');
    hl(env, 'ANY ONE OF THESE', 'stop and check again', P(t, B.any - 0.3, B.any) * f, '#9FE3D6', 'the payment stays closed');
  }
  return { from, to, keys, update, draw, words: ['flags', 'live', 'originals', 'match', 'living', 'rush', 'stop'] };
};
