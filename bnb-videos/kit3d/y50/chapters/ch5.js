// Y50 chapter 5 — Budgeting (S5_1–S5_5). A long budget bar on the front of the plot grows its sand "price" segment; S5_2 the orange "charges" segment drops
// on top of the price (add them on top, not inside it); S5_3 a generic home-loan card with an orange "?" stands beside it (often not covered → own savings);
// S5_4 three small segments click on: advocate · drafting · record transfer; S5_5 a SAMPLE written-estimate card gets a teal "IN WRITING" stamp.
// [VERIFY: who usually bears the charges; whether home loans cover them; other costs to plan for — advocate / bank / CA]
import { W, chip, note, TEAL } from './_ui.js';
import { bank, estimate } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { budget: w('S5_1', 'budget'), buyer: w('S5_1', 'buyer'), unless: w('S5_1', 'unless'), s2: tl.start('S5_2'), top: w('S5_2', 'top'), inside: w('S5_2', 'inside'),
    s3: tl.start('S5_3'), bank: w('S5_3', 'bank'), often: w('S5_3', 'often'), savings: w('S5_3', 'savings'), s4: tl.start('S5_4'), adv: w('S5_4', "advocate's"), draft: w('S5_4', 'drafting'),
    record: w('S5_4', 'record'), s5: tl.start('S5_5'), estimate: w('S5_5', 'estimate'), final: w('S5_5', 'final') };
  const K = C.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.budget, { s: 30, yaw: -0.3 })), HOLD(B.budget + 0.4, Object.assign({}, K.budget, { s: 36, fx: 10, yaw: -0.15 })),
    HOLD(B.s2 + 0.3, Object.assign({}, K.budget, { s: 42, fx: 14.5, fz: 2.6, yaw: -0.1 })), HOLD(B.s3 + 0.3, Object.assign({}, K.budget, { s: 46, fx: 16, fy: 10.5, fz: 3.4, yaw: -0.25 })),
    HOLD(B.s4 + 0.3, Object.assign({}, K.budget, { s: 34, fx: 15, fz: 2.6, yaw: -0.05 })), HOLD(B.record + 0.5, Object.assign({}, K.budget, { s: 46, fx: 18.5, fy: 10, fz: 2.6, yaw: -0.2 })),
    HOLD(B.s5 + 0.3, { s: 60, yaw: -0.3, pitch: 1.1, tx: 1200, ty: 540, fx: 20.5, fy: 12.5, fz: 5 }), HOLD(to + 0.5, { s: 58, yaw: -0.45, pitch: 1.1, tx: 1200, ty: 560, fx: 20.5, fy: 12.5, fz: 5 })];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const ks = [P(t, B.budget - 0.3, B.budget + 0.9), P(t, B.top - 0.4, B.top + 0.4), P(t, B.adv - 0.4, B.adv + 0.2), P(t, B.draft - 0.4, B.draft + 0.2), P(t, B.record - 0.4, B.record + 0.2)];
    C.budget.set(P(t, from + 0.2, from + 1.2), ks);
    const bk = G.cards[0]; bk.paint('bank', bank(1)); const ap = C.budget.at(1);
    bk.set(P(t, B.bank - 0.5, B.bank + 0.1) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.3)), [ap[0] + 2.8, ap[1] + 2.8, 4.8], { w: 3.8, h: 3.8, rotY: -0.1, tilt: -0.1, color: '#1C3557' });
    const es = G.cards[1]; const st = P(t, B.estimate, B.estimate + 0.45); es.paint('est' + Math.round(st * 10), estimate(st));
    es.set(P(t, B.s5 - 0.4, B.s5 + 0.2), [20.5, 12.5, 5], { w: 4.6, h: 4.6, rotY: -0.15, tilt: -0.1, color: '#E5DCCD' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const bb = C.budget;
    env.chapterCard(t, 5, 'Budgeting', from + 0.4);
    const ex = 1 - P(t, B.s5 - 0.3, B.s5);
    chip(env, 'price', bb.at(0), P(t, B.budget + 0.3, B.budget + 0.7) * ex, '#7D7770', 10, 26);
    note(env, P(t, B.buyer - 0.5, B.buyer) * (1 - P(t, B.s2 - 0.3, B.s2)), 'IN MOST SALES', [['the buyer pays these charges', INK]], { w: 620, sub: '[unless the agreement says otherwise \u00B7 verify]' });
    chip(env, 'charges', bb.at(1), P(t, B.top + 0.2, B.top + 0.5) * ex, BRAND.orange, 10, 28);
    note(env, P(t, B.top - 0.5, B.top) * (1 - P(t, B.s3 - 0.3, B.s3)), 'ADD THEM', [['on top of the price', BRAND.orange], ['not inside it', INK, P(t, B.inside - 0.4, B.inside)]]);
    note(env, P(t, B.bank - 0.4, B.bank) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ASK YOUR BANK', [['does the loan cover them?', INK], ['often not: plan from savings', BRAND.orange, P(t, B.often - 0.4, B.often)]], { w: 620, sub: '[confirm with your bank]' });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ALSO KEEP ROOM FOR', [['advocate \u00B7 deed drafting', INK, P(t, B.adv - 0.4, B.adv)], ['moving the record into your name', INK, P(t, B.record - 0.4, B.record)]], { w: 660 });
    [['advocate', 2, B.adv], ['drafting', 3, B.draft], ['record transfer', 4, B.record]].forEach(([s, i, t0], j) => chip(env, s, bb.at(i), P(t, t0 + 0.1, t0 + 0.4) * ex, '#4A5A70', 10 + j * 46, 22));
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'GET A WRITTEN ESTIMATE', [['before the deal is final', '#7FE0D6', P(t, B.estimate - 0.3, B.estimate + 0.1)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['budget', 'buyer', 'top', 'inside', 'bank', 'loan', 'savings', "advocate's", 'drafting', 'record', 'estimate'] };
};
