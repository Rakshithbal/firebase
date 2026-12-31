// Y25 chapter 4 — Payments (S4_1–S4_4). The orange bank-channel pipe draws from the globe to the house with three closed gate valves.
// Each valve opens (turns teal, wheel spins) on its check: advocate report · owner's account · receipt; flow beads run up to the first closed valve.
// S4_2: a side pipe to a grey "broker / third person" box flashes red and is sealed by a red cap. S4_3: SAMPLE receipt cards stack by the house.
// S4_4: a slab pointing to the Y11 video (rules on how NRIs can pay). Staged payments / owner's account / refund terms: [VERIFY: advocate] (package).
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { noteFace, receiptFace } from '../../kit/nriverify25.js';
export default (env) => {
  const { U, tl, O, BRAND, V, HOLD, N } = env; const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { steps: w('S4_1', 'steps'), check: w('S4_1', 'check'), token: w('S4_1', 'token'), report: w('S4_1', 'report'), s2: tl.start('S4_2'), bank: w('S4_2', 'bank'), owner: w('S4_2', "owner's"), broker: w('S4_2', 'broker'), third: w('S4_2', 'third'),
    s3: tl.start('S4_3'), receipt: w('S4_3', 'receipt'), terms: w('S4_3', 'terms'), falls: w('S4_3', 'falls'), s4: tl.start('S4_4'), y11: w('S4_4', 'y11'), nris: w('S4_4', 'nris') };
  const OPEN = [B.report, B.owner, B.receipt];
  const C = V.cams, PIPE = Object.assign({}, C.pipe), HOUSE = Object.assign({}, C.plot, { s: 42, fx: 19.5, fy: 13, fz: 2.5, tx: 1240, ty: 620, yaw: -0.5 });
  const keys = [HOLD(from + 0.7, Object.assign({}, C.wide, { s: 13.5, fx: 4, fy: 22, tx: 1150 })), HOLD(B.check + 0.2, PIPE), HOLD(B.s2 + 0.2, Object.assign({}, PIPE, { yaw: -0.68 })), HOLD(B.broker - 0.2, Object.assign({}, PIPE, { s: 22, fx: 0, fy: 17, yaw: -0.6 })),
    HOLD(B.s3 + 0.3, Object.assign({}, PIPE, { yaw: -0.74, fx: 4 })), HOLD(B.terms, HOUSE), HOLD(B.s4 + 0.4, Object.assign({}, C.plot, { s: 31, fx: 14, fy: 10, fz: 9, tx: 1250, ty: 540 })), HOLD(to + 0.6, Object.assign({}, C.plot, { s: 32, fx: 14, fy: 10, fz: 9, tx: 1250, ty: 540, yaw: -0.45 }))];
  const inWin = (t) => t >= from && t < to;
  const RC = [20.5, 12.5];
  function update(t) {
    if (!inWin(t)) return;
    V.gate.set(1);
    const open = OPEN.map((t0) => P(t, t0, t0 + 0.6));
    V.bankPipe.set(P(t, from + 0.4, B.steps + 0.6), open, t - from);
    V.sidePipe.set(P(t, B.broker - 0.6, B.broker + 0.2), P(t, B.broker, B.broker + 0.3) * (0.75 + 0.25 * Math.sin(t * 9)), P(t, B.third + 0.2, B.third + 0.6), 1 - P(t, B.s4 - 0.3, B.s4 + 0.3));
    // receipts stack by the house (one per opened step)
    for (let i = 0; i < 3; i++) { const c = V.docs[i]; c.paint('rc' + i, (x, W2, H2) => receiptFace(x, W2, H2, { n: i + 1 }));
      const t0 = B.receipt - 0.2 + i * 0.35, k = P(t, t0, t0 + 0.5); if (k <= 0) continue;
      c.set(1, [RC[0] + 0.15 * i, RC[1] - 0.1 * i, 0.2 + i * 0.16 + 5 * (1 - U.easeOut(k))], { w: 3.6, tilt: -Math.PI / 2 + 0.25 * (1 - k), rotY: 0.3 + 0.12 * i }); }
    const y = V.notes[0]; y.paint('y11', (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'rules on paying', title: 'watch\nour Y11\nvideo', sub: 'NRI property rules' }));
    y.set(P(t, B.s4 - 0.2, B.s4 + 0.3), [14, 9, 10.5], { w: 8.4, h: 8.4 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Paying in safe steps', from + 0.4);
    hl(env, 'PAY IN STEPS', 'each step tied to a check', P(t, B.steps - 0.3, B.steps) * (1 - P(t, B.s2 - 0.4, B.s2)) * f, BRAND.orange, 'a small token only after the report', '[confirm with an advocate]');
    hl(env, 'THROUGH THE BANK', 'to the registered owner', P(t, B.bank - 0.3, B.bank) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, '#9FE3D6', 'not a broker, not a third person');
    hl(env, 'A WRITTEN RECEIPT', 'for every payment', P(t, B.receipt - 0.4, B.receipt) * (1 - P(t, B.s4 - 0.4, B.s4)) * f, null, 'clear terms if the deal falls through', '[confirm with an advocate]');
    hl(env, 'HOW NRIS CAN PAY', 'see our Y11 video', P(t, B.s4 - 0.2, B.s4 + 0.2) * f, BRAND.orange);
    const lab = ['advocate report', 'owner\u2019s account', 'receipt'];
    if (t < B.terms - 0.4) OPEN.forEach((t0, i) => { const k = P(t, t0, t0 + 0.35); if (k <= 0) return; const p = env.scr(...V.bankPipe.valveAt(i)); O.tag('\u2713 ' + lab[i], p[0], p[1] - 30, 22, '#fff', '#1FA39A', k, U.backOut(k)); });
    { const k = P(t, B.broker, B.broker + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)); if (k > 0) { const b = V.sidePipe.box; const p = env.scr(b[0], b[1], b[2] + 1.2); O.tag('broker / third person', p[0], p[1] - 20, 22, '#fff', '#D93A2B', k, U.backOut(k)); } }
    if (t > B.third + 0.3 && t < B.s3) { const p = env.scr(...V.sidePipe.at(0.06)); env.ring(p, t, B.third + 0.3, '#D93A2B', 12, 130); }
  }
  return { from, to, keys, update, draw, words: ['steps', 'report', 'bank', "owner's", 'receipt', 'y11'] };
};
