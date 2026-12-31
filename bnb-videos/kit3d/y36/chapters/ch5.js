// Y36 chapter 5 — Next steps (S5_1–S5_4). A paper stack rises on the converted plot and a NEXT STEPS checklist card builds above it in teal:
// conversion order · land record · layout plan · numbers match · plan approval? · advocate check. The token-payment card waits beside it with its padlock,
// which opens (and turns teal) only when the last item ticks. The red neighbour patch stays dim at the edge. [VERIFY: checklist wording — advocate]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog, C = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { steps: w('S5_1', 'steps'), get: w('S5_1', 'get'), order: w('S5_1', 'order'), record: w('S5_1', 'record'), layout: w('S5_1', 'layout'), s2: tl.start('S5_2'), survey: w('S5_2', 'survey'), all: w('S5_2', 'all'),
    s3: tl.start('S5_3'), auth: w('S5_3', 'authority'), plan: w('S5_3', 'plan'), approved: w('S5_3', 'approved'), s4: tl.start('S5_4'), adv: w('S5_4', 'advocate'), every: w('S5_4', 'everything'), money: w('S5_4', 'money') };
  const K = G.cams;
  const keys = [HOLD(from + 0.5, C(K.stack, { s: 44, yaw: -0.35 })), HOLD(B.order, C(K.stack, { s: 52, yaw: -0.2 })),
    HOLD(B.s2 + 0.2, C(K.stack, { s: 60, yaw: -0.05, fx: 15 })), HOLD(B.s3 + 0.2, C(K.stack, { s: 60, yaw: 0.05, fx: 15.5 })),
    HOLD(B.s4 + 0.1, C(K.stack, { s: 52, yaw: 0.0, fx: 17.5 })), HOLD(to + 0.5, C(K.stack, { s: 50, yaw: -0.15, fx: 17.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.field.set(1, 1); G.pegs.set(1); G.houseOutline.set(1); G.stone.set(1);
    env.nbHide(true); G.nb.set(1, 1, 1, 0.7);
    G.stack.set(P(t, from + 0.2, from + 1.4));
    const T6 = [B.order, B.record, B.layout, B.survey, B.plan, B.every];
    let shown = 0, ticked = 0; T6.forEach((t0) => { shown += P(t, t0 - 0.4, t0); ticked += P(t, t0, t0 + 0.4); });
    const cl = G.sq[2]; cl.paint('cl' + Math.round(shown * 10) + '_' + Math.round(ticked * 10), (x, cw, ch) => G.paintChecklist(x, cw, ch, shown, ticked));
    cl.set(P(t, from + 0.6, from + 1.3), [13.4, 12.5, 5.6 + 0.12 * Math.sin(t * 1.1)], { w: 6.6, h: 6.6, rotY: 0.08, tilt: -0.2, color: '#E5DCCD' });
    const free = P(t, B.every + 0.3, B.every + 0.9), tk = G.sq[1]; tk.paint('tk' + (free > 0.5 ? 1 : 0), (x, cw, ch) => G.paintToken(x, cw, ch, free > 0.5 ? 1 : 0));
    tk.set(P(t, from + 0.8, from + 1.5), [21, 12, 4.6], { w: 4.4, h: 4.4, rotY: -0.2, tilt: -0.2, color: '#E5DCCD' });
    G.padlock.set(P(t, from + 1.0, from + 1.6) * (1 - P(t, B.money + 0.4, B.money + 1.0)), [22.8, 10.2, 1.2], free, free);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Next steps', from + 0.4);
    note(env, P(t, B.get - 0.4, B.get) * (1 - P(t, B.s2 - 0.3, B.s2)), 'GET THE PAPERS', [['conversion order · land record', INK, P(t, B.record - 0.4, B.record)], ['layout plan, if there is one', INK, P(t, B.layout - 0.4, B.layout)]], { kc: TEAL, w: 640 });
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'CHECK', [['survey number and area', '#7FE0D6'], ['across all of them', INK, P(t, B.all - 0.4, B.all)]], { kc: TEAL });
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ASK THE LOCAL AUTHORITY', [['or your architect:', INK], ['can a plan be approved here?', '#7FE0D6', P(t, B.approved - 0.4, B.approved)]], { kc: TEAL, w: 640 });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * f, 'THEN', [['an advocate verifies everything', '#7FE0D6', P(t, B.adv - 0.4, B.adv)], ['before any money moves', BRAND.orange, P(t, B.money - 0.4, B.money)]], { kc: TEAL, w: 640 });
    chip(env, 'token waits', [21, 12, 8.0], P(t, from + 1.4, from + 1.8) * (1 - P(t, B.every + 0.3, B.every + 0.6)), '#6B4A34', 0, 22);
  }
  return { from, to, keys, update, draw, words: ['steps', 'order', 'record', 'layout', 'survey', 'area', 'plan', 'advocate', 'money'] };
};
