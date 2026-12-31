// Y44 chapter 1 — What an EC shows (S1_1–S1_5). The timeline rail extends above the plot and an orange period sleeve stretches along it ("registered
// history, one period"); the sub-registrar counter block rises ("from its records"); S1_3 transaction blocks clip on as each type is named (key = sale,
// ribbon = gift, padlock = mortgage, open padlock = release); S1_4 the SAMPLE EC board rises, its rows fill and the four columns light (date · document
// · parties · doc no.); S1_5 an empty "NIL EC · SAMPLE" card slides in beside it. [VERIFY: definition, listed transactions, fields, nil EC — advocate / SRO]
import { W, chip, note, railAll, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { summary: w('S1_1', 'summary'), reg: w('S1_1', 'registered'), period: w('S1_1', 'period'), s2: tl.start('S1_2'), records: w('S1_2', 'records'), sro: w('S1_2', 'subregistrar'),
    s3: tl.start('S1_3'), sales: w('S1_3', 'sales'), gifts: w('S1_3', 'gifts'), morts: w('S1_3', 'mortgages'), rel: w('S1_3', 'releases'), leases: w('S1_3', 'leases'), ifreg: w('S1_3', 'registered'),
    s4: tl.start('S1_4'), entry: w('S1_4', 'entry'), date: w('S1_4', 'date'), type: w('S1_4', 'type'), people: w('S1_4', 'people'), num: w('S1_4', 'document', 1),
    s5: tl.start('S1_5'), nothing: w('S1_5', 'nothing'), nil: w('S1_5', 'nil') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.rail, { s: 40, yaw: -0.4 })), HOLD(B.period, Object.assign({}, K.rail, { s: 45, yaw: -0.2 })),
    HOLD(B.s2 + 0.3, Object.assign({}, K.office, { s: 40, yaw: -0.35, fx: 20, fy: 17, fz: 8, ty: 560 })), HOLD(B.sro + 0.2, Object.assign({}, K.office, { s: 43, yaw: -0.2, fx: 20, fy: 17, fz: 8, ty: 560 })),
    HOLD(B.sales - 0.3, Object.assign({}, K.rail, { s: 51, yaw: -0.15, tx: 1250 })), HOLD(B.leases, Object.assign({}, K.rail, { s: 54, yaw: -0.3, tx: 1250 })),
    HOLD(B.s4 + 0.4, Object.assign({}, K.ec, { s: 70, yaw: -0.25 })), HOLD(B.num, Object.assign({}, K.ec, { s: 76, yaw: -0.1 })),
    HOLD(B.s5 + 0.3, Object.assign({}, K.ec, { s: 59, yaw: -0.2, fx: 11, tx: 1160 })), HOLD(to + 0.5, Object.assign({}, K.ec, { s: 61, yaw: -0.05, fx: 11, tx: 1160 }))];
  const inWin = (t) => t >= from && t < to;
  // drop times per block (slot order: sale, mortgage, release, gift, sale, mortgage)
  const DT = [B.sales, B.morts, B.rel, B.gifts, B.sales + 0.25, B.morts + 0.25];
  function update(t) {
    if (!inWin(t)) return;
    railAll(env, P(t, from + 0.2, B.reg) * (1 - P(t, B.s4 - 0.6, B.s4 + 0.4)), { t, drop: DT.map((d) => P(t, d - 0.25, d + 0.45)) });
    G.period.set(P(t, B.period - 0.3, B.period + 0.7) * (1 - P(t, B.s3 - 0.4, B.s3)), 0.02, 0.98);
    G.office.set(P(t, B.s2 - 0.3, B.s2 + 0.5) * (1 - P(t, B.s4 - 0.4, B.s4 + 0.2)));
    const rows = 6 * P(t, B.entry - 0.3, B.entry + 0.9); G.ec.redraw('r' + Math.round(rows * 4), rows, -1, TEAL, 0, 0, 1); G.ec.set(P(t, B.s4 - 0.3, B.s4 + 0.5));
    const nc = G.cards[0]; nc.paint('nil', G.paint.nil); nc.set(P(t, B.nothing - 0.3, B.nothing + 0.4), [13.8, 9.6, 5.4], { w: 5.0, h: 5.0, rotY: 0.18, tilt: -0.06, color: '#E5DCCD' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'What an EC shows', from + 0.4);
    note(env, P(t, B.summary - 0.4, B.summary) * (1 - P(t, B.s2 - 0.3, B.s2)), 'A SUMMARY OF', [['registered history', BRAND.orange, P(t, B.reg - 0.4, B.reg)], ['for one period you choose', INK, P(t, B.period - 0.4, B.period)]], { sub: '[confirm with an advocate]' });
    chip(env, 'period you choose', G.period.at(1), P(t, B.period + 0.3, B.period + 0.6) * (1 - P(t, B.s2 - 0.3, B.s2)), BRAND.orange, 10, 24);
    note(env, P(t, B.records - 0.4, B.records) * (1 - P(t, B.s3 - 0.3, B.s3)), 'IT COMES FROM', [['the records of the', INK], ['sub-registrar office', BRAND.orange, P(t, B.sro - 0.4, B.sro)]]);
    note(env, P(t, B.sales - 0.4, B.sales) * (1 - P(t, B.s4 - 0.3, B.s4)), 'IT CAN LIST', [['sales \u00B7 gifts \u00B7 mortgages', INK, P(t, B.sales - 0.3, B.morts)], ['loan releases \u00B7 some leases', INK, P(t, B.rel - 0.3, B.leases)], ['if they were registered', BRAND.orange, P(t, B.ifreg - 0.4, B.ifreg)]]);
    const cols = [['date', 0.14, B.date], ['document', 0.38, B.type], ['parties', 0.63, B.people], ['doc no.', 0.86, B.num]];
    cols.forEach(([s, u, t0]) => chip(env, s, G.ec.at(u, 380 / 1034, 0.3), P(t, t0 - 0.2, t0 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#2F5F92', 0, 20));
    note(env, P(t, B.entry - 0.4, B.entry) * (1 - P(t, B.s5 - 0.3, B.s5)), 'EACH ENTRY USUALLY SHOWS', [['date \u00B7 type of document', INK], ['people \u00B7 document number', INK, P(t, B.people - 0.4, B.people)]]);
    note(env, P(t, B.nothing - 0.4, B.nothing) * f, 'NOTHING REGISTERED?', [['you usually get', INK], ['a \u201Cnil EC\u201D', '#7FE0D6', P(t, B.nil - 0.4, B.nil)]], { kc: TEAL, sub: '[confirm the term with an advocate]' });
    chip(env, 'nil EC', G.cards[0].top(), P(t, B.nil - 0.2, B.nil + 0.2) * f, TEAL, 10, 26);
  }
  return { from, to, keys, update, draw, words: ['summary', 'registered', 'period', 'subregistrar', 'sales', 'gifts', 'mortgages', 'releases', 'nil'] };
};
