// Y20 chapter 1 — Hairline cracks (S1_1–S1_6). Close on the plaster: a spider-web hairline draws itself; "usually in plaster or paint, not the wall";
// "commonly cosmetic": the crack opens slightly, a teal filler knife fills it, a roller rolls fresh paint up over it; "watch it" card; then a few fine
// lines appear across the newly built wall and a calendar board rises: "wait before final paint" (no number of weeks/months).
// [VERIFY: what counts as hairline, the usual repair, early cracks in new plaster, how long to wait — engineer]
import { W, chip, note, TEAL, GREY, SOFT } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { hair: w('S1_1', 'hairline'), web: w('S1_1', 'spiderweb'), s2: tl.start('S1_2'), plaster: w('S1_2', 'plaster'), wall: w('S1_2', 'wall'), s3: tl.start('S1_3'), cos: w('S1_3', 'cosmetic'),
    open: w('S1_3', 'open'), fill: w('S1_3', 'fill'), rep: w('S1_3', 'repaint'), s4: tl.start('S1_4'), eye: w('S1_4', 'eye'), grows: w('S1_4', 'grows'), s5: tl.start('S1_5'), fine: w('S1_5', 'fine'),
    dries: w('S1_5', 'dries'), s6: tl.start('S1_6'), wait: w('S1_6', 'waiting'), coat: w('S1_6', 'coat') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.hair, { s: 70 })), HOLD(B.hair + 0.6, K.hair), HOLD(B.s3 - 0.2, Object.assign({}, K.hair, { s: 80, yaw: -0.12, tx: 1240 })), HOLD(B.rep + 1.2, Object.assign({}, K.hair, { s: 80, yaw: -0.12, tx: 1240 })),
    HOLD(B.s4 + 1.4, Object.assign({}, K.hair, { s: 66, yaw: -0.4 })), HOLD(B.s5 + 0.8, Object.assign({}, K.front, { s: 30, yaw: -0.3 })), HOLD(B.s6 + 0.6, K.calendar), HOLD(to + 0.6, Object.assign({}, K.calendar, { s: 44, yaw: 0.32 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const open = 1 + 0.6 * P(t, B.open - 0.1, B.open + 0.4), painted = P(t, B.rep - 0.1, B.rep + 1.3);
    const hid = 1 - P(t, B.rep + 1.3, B.rep + 1.5); C.hairline.set(P(t, B.hair - 0.3, B.web + 1.0), undefined, hid, open); C.filler.set(P(t, B.fill - 0.2, B.rep - 0.2), hid);
    C.roller.set(P(t, B.rep - 0.6, B.rep - 0.2) * (1 - P(t, B.s4 + 0.2, B.s4 + 0.6)), 3.7 + 3.9 * painted); C.roller.paint(painted);
    if (t > B.s5 - 0.5) { C.roller.paint(1); }
    C.newLines.set(P(t, B.fine - 0.3, B.dries + 0.6)); C.calendar.set(P(t, B.s6 - 0.4, B.s6 + 0.5)); C.calendar.redraw('k' + Math.round(P(t, B.wait - 0.4, B.coat + 0.6) * 35), P(t, B.wait - 0.4, B.coat + 0.6));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Hairline cracks', from + 0.4);
    chip(env, 'HAIRLINE', [C.at.HAIR[0], 19.6, C.at.HAIR[2] + 1.9], P(t, B.hair, B.hair + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), '#2F5F92', 10, 24);
    const a1 = P(t, B.plaster - 0.5, B.plaster - 0.1) * (1 - P(t, B.s3 + 1.2, B.s3 + 1.6));
    note(env, a1, 'USUALLY', [['in the plaster or paint', INK], ['not in the wall itself', BRAND.orange, P(t, B.wall - 0.4, B.wall)]]);
    const a2 = P(t, B.cos - 0.4, B.cos) * (1 - P(t, B.s4 - 0.3, B.s4));
    if (a2 > 0.01) { note(env, a2, 'COMMONLY COSMETIC', [['', INK]], { sub: '[confirm the repair with your engineer]' });
      ctx.save(); ctx.font = '700 40px "Cormorant"'; let x = 112; [['open', B.open, INK], ['\u00B7', B.fill, SOFT], ['fill', B.fill, TEAL], ['\u00B7', B.rep, SOFT], ['repaint', B.rep, INK]].forEach(([s, t0, c]) => {
        O.text(s, x, 400, 40, c, 700, 'left', a2 * (0.25 + 0.75 * P(t, t0 - 0.2, t0 + 0.1)), 'Cormorant'); x += ctx.measureText(s).width + 16; }); ctx.restore(); }
    const a3 = P(t, B.eye - 0.4, B.eye) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a3, 'WATCH IT', [['comes back or grows?', INK], ['more than a paint problem', BRAND.orange, P(t, B.grows - 0.3, B.grows + 0.1)]]);
    if (a3 > 0) { const p = env.scr(...C.at.HAIR); env.ring(p, t, B.eye, BRAND.orange, 30, 220); }
    const a4 = P(t, B.fine - 0.4, B.fine) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a4, 'NEWLY BUILT HOUSE', [['a few fine cracks', INK], ['as the plaster dries', INK]]);
    const a5 = P(t, B.wait - 0.5, B.wait - 0.1) * f;
    note(env, a5, 'MANY BUILDERS SUGGEST', [['wait a while', BRAND.orange], ['before the final coat of paint', INK]], { sub: '[confirm with your engineer]' });
  }
  return { from, to, keys, update, draw, words: ['hairline', 'cosmetic', 'fill', 'repaint', 'eye', 'waiting'] };
};
