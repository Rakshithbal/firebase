// Y14 chapter 4 — Site visits (S4_1–S4_4). Camera to the house: the orange pin drops with a pulsing ring; a 3D calendar card with three slots, one turning
// orange; "share the location · confirm the day before"; "on time, ready for area questions"; a SAMPLE details card slides toward the phone; a feedback card.
import { W } from './_ui.js'; import { face, chat } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, O, BRAND, PH, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { visit: w('S4_1', 'visit'), options: w('S4_1', 'options'), loc: w('S4_1', 'location'), confirm: w('S4_1', 'confirm'), s2: tl.start('S4_2'), time: w('S4_2', 'time'), area: w('S4_2', 'area'),
    s3: tl.start('S4_3'), writing: w('S4_3', 'writing'), s4: tl.start('S4_4'), liked: w('S4_4', 'liked'), next: w('S4_4', 'next') };
  const C = PH.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.house, { s: 24 })), HOLD(B.s3 - 0.4, Object.assign({}, C.house, { s: 25, yaw: -0.48 })), HOLD(B.s3 + 0.9, Object.assign({}, C.phoneWide, { s: 29.4, pitch: 1.0, fz: 11, fx: 14, fy: 15 })), HOLD(to + 0.6, Object.assign({}, C.phoneWide, { s: 30.8, pitch: 1.0, fz: 11, fx: 14, fy: 15, yaw: -0.36 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    PH.phone.paint('chat3', (x, W2, H2) => chat(x, W2, H2, 3, 0));
    PH.pin.set(P(t, B.visit - 0.3, B.visit + 0.5), t > B.visit + 0.5 ? (t - B.visit) * 0.8 : 0);
    const slot = t > B.options + 0.8 ? 1 : -1; const cal = PH.cards[0]; cal.paint('cal' + slot, (x, W2, H2) => face(x, W2, H2, { kind: 'cal', accent: slot, sub: '2\u20133 time options' }));
    cal.set(P(t, B.options - 0.2, B.options + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3)), [15.5, 15, 13.5], { w: 7.68, h: 7.68 });
    const d = PH.cards[1]; d.paint('det', (x, W2, H2) => { face(x, W2, H2, { kicker: 'details \u00B7 sample', title: '' }); for (let i = 0; i < 5; i++) { x.fillStyle = 'rgba(255,255,255,0.22)'; x.fillRect(80, 170 + i * 50, i % 2 ? 260 : 350, 16); } });
    const u = U.easeOut(P(t, B.writing + 0.1, B.writing + 1.3)); d.set(P(t, B.writing - 0.3, B.writing + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), [18 - 5 * u, 15 - 1 * u, 13 - 1 * u], { w: 7.2, h: 7.2 });
    const fb = PH.cards[2]; fb.paint('fb', (x, W2, H2) => face(x, W2, H2, { kicker: 'after the visit', title: 'liked? \u00B7\ndidn\u2019t like?', sub: 'shows what to show next' })); fb.set(P(t, B.liked - 0.2, B.liked + 0.3), [15.5, 15, 13.5], { w: 7.92, h: 7.92 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Site visits', from + 0.4);
    hl(env, 'THE GOAL OF EVERY CHAT', 'a real visit', P(t, B.visit - 0.3, B.visit) * (1 - P(t, B.loc - 0.4, B.loc)) * f, BRAND.orange);
    hl(env, 'SHARE THE LOCATION', 'confirm the day before', P(t, B.loc - 0.3, B.loc) * (1 - P(t, B.s2 - 0.3, B.s2)) * f);
    hl(env, 'BE ON TIME', 'ready for questions about the area', P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)) * f);
    hl(env, 'IN WRITING', 'no surprises later', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)) * f);
    hl(env, 'ASK FOR FEEDBACK', 'it tells you what to show next', P(t, B.s4 - 0.1, B.s4 + 0.3) * f);
  }
  return { from, to, keys, update, draw, words: ['visit', 'options', 'confirm', 'writing', 'liked'] };
};
