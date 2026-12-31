// Y24 chapter 3 — Where to check (S3_1–S3_5). A generic "official website" screen board (no logo, no real portal) rises and glows; a teal dotted line
// runs to a small sub-registrar counter block (no people). S3_4 the three look-up fields light one by one (location · survey / property no. · type);
// S3_5 a calendar card (no dates) with one day ringed: "check near the registration date".
// [VERIFY: the department publishes guidance values online; the jurisdictional sub-registrar office; look-up details — advocate / SRO]
import { W, chip, note, TEAL } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { find: w('S3_1', 'find'), s2: tl.start('S3_2'), dept: w('S3_2', 'department'), web: w('S3_2', 'website'), s3: tl.start('S3_3'), ask: w('S3_3', 'ask'), office: w('S3_3', 'office'),
    s4: tl.start('S3_4'), loc: w('S3_4', 'village'), survey: w('S3_4', 'survey'), type: w('S3_4', 'type'), s5: tl.start('S3_5'), date: w('S3_5', 'date'), change: w('S3_5', 'change') };
  const K = G.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.site, { s: 45, yaw: -0.3 })), HOLD(B.s2 + 0.2, K.site), HOLD(B.s3 + 0.3, Object.assign({}, K.front, { s: 33, yaw: -0.35, fy: 15, fz: 6 })),
    HOLD(B.office + 0.2, K.office), HOLD(B.s4 + 0.3, Object.assign({}, K.site, { s: 66, yaw: 0.05, tx: 1240 })), HOLD(B.type + 0.6, Object.assign({}, K.site, { s: 63, yaw: -0.1, tx: 1240 })),
    HOLD(B.s5 + 0.2, Object.assign({}, K.office, { s: 40, yaw: -0.2, fx: 18, fy: 12, fz: 4 })), HOLD(to + 0.5, Object.assign({}, K.office, { s: 38, yaw: -0.05, fx: 17.5, fy: 12, fz: 4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    G.site.set(P(t, B.find - 0.6, B.find + 0.3));
    const hl = t >= B.type - 0.1 ? 2 : t >= B.survey - 0.1 ? 1 : t >= B.loc - 0.1 ? 0 : -1; const hlOn = t < B.s5 + 0.2 ? hl : -1;
    G.site.redraw('s' + hlOn, hlOn, 3);
    G.office.set(P(t, B.ask - 0.6, B.ask + 0.2)); G.link.set(P(t, B.ask - 0.2, B.office + 0.4), 1);
    const cal = G.cards[0]; const ring = t >= B.date - 0.1 ? 15 : -1; cal.paint('calr' + ring, (x, cw, ch) => G.paintCalendar(x, cw, ch, 0, ring));
    cal.set(P(t, B.s5 - 0.3, B.s5 + 0.3), [14.5, 9.5, 3.6], { w: 4.2, h: 4.2, rotY: 0.15, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Where to check', from + 0.4);
    note(env, P(t, B.dept - 0.4, B.dept) * (1 - P(t, B.s3 - 0.3, B.s3)), 'THE STATE\u2019S DEPARTMENT OF', [['Stamps and Registration', INK], ['official website', BRAND.orange, P(t, B.web - 0.4, B.web)]], { sub: '[confirm the official source]' });
    chip(env, 'sub-registrar office', G.office.top(), P(t, B.office - 0.3, B.office + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 28);
    note(env, P(t, B.ask - 0.3, B.ask + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'OR ASK AT', [['the office that covers', INK], ['your property', INK]]);
    const a4 = P(t, B.s4 - 0.2, B.s4 + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'CHECK WITH THE EXACT', [['location (village / ward)', '#7FE0D6', P(t, B.loc - 0.3, B.loc)], ['survey / property no.', '#7FE0D6', P(t, B.survey - 0.3, B.survey)], ['type of property', '#7FE0D6', P(t, B.type - 0.3, B.type)]], { kc: TEAL });
    chip(env, 'near the registration date', [14.5, 9.5, 6.4], P(t, B.date - 0.3, B.date + 0.1) * f, BRAND.orange, 20, 28);
    note(env, P(t, B.change - 0.4, B.change) * f, 'THE FIGURE', [['can change', BRAND.orange]]);
  }
  return { from, to, keys, update, draw, words: ['website', 'office', 'village', 'survey', 'type', 'date'] };
};
