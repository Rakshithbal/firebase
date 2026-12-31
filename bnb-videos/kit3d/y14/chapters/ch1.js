// Y14 chapter 1 — Profile setup (S1_1–S1_4). Close on the phone: the generic profile builds line by line on the screen (avatar + name, one-line bio,
// orange CONTACT button, three highlight circles); three 3D highlight cards float out beside the phone (listings · questions · how I work).
import { W } from './_ui.js'; import { profile, face } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, O, BRAND, PH, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { name: w('S1_1', 'name'), pic: w('S1_1', 'picture'), borrowed: w('S1_1', 'borrowed'), line: w('S1_2', 'line'), where: w('S1_2', 'where'), contact: w('S1_3', 'contact'), check: w('S1_3', 'check'),
    hl: w('S1_4', 'highlights'), list: w('S1_4', 'listings'), q: w('S1_4', 'questions'), how: w('S1_4', 'work'), glance: w('S1_4', 'glance') };
  const C = PH.cams;
  const keys = [HOLD(from + 1.0, C.phone), HOLD(B.hl - 0.4, Object.assign({}, C.phone, { s: 36, yaw: -0.3 })), HOLD(B.hl + 0.9, Object.assign({}, C.phoneWide, { s: 36.4, pitch: 1.0, fz: 11, tx: 1150 })), HOLD(to + 0.6, Object.assign({}, C.phoneWide, { s: 37.8, pitch: 1.0, fz: 11, tx: 1150, yaw: -0.36 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const k = t > B.hl ? 4 : t > B.contact - 0.1 ? 3 : t > B.line - 0.1 ? 2 : t > B.name - 0.1 ? 1 : 0; PH.phone.paint('profile' + k, (x, W2, H2) => profile(x, W2, H2, k));
    [['listings', B.list], ['questions', B.q], ['how I work', B.how]].forEach(([s, t0], i) => { const c = PH.cards[i]; c.paint('hl' + i, (x, W2, H2) => face(x, W2, H2, { kicker: 'highlight', title: s })); c.set(P(t, t0 - 0.1, t0 + 0.4), [15 + i * 1.2, 11 + i * 4.6, 9.5 + i * 2.4], { w: 5.76, h: 5.76, rotY: 0.5 }); });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'Profile setup', from + 0.4);
    hl(env, 'A CLEAR NAME + A REAL PICTURE', 'not a borrowed image', P(t, B.name - 0.3, B.name) * (1 - P(t, B.line - 0.4, B.line)) * f);
    hl(env, 'ONE LINE', 'what you do, and where', P(t, B.line - 0.3, B.line) * (1 - P(t, B.contact - 0.4, B.contact)) * f);
    hl(env, 'A CONTACT YOU ACTUALLY CHECK', 'reply where you\u2019re reached', P(t, B.contact - 0.3, B.contact) * (1 - P(t, B.hl - 0.4, B.hl)) * f, BRAND.orange);
    hl(env, 'TIDY HIGHLIGHTS', 'who you are, at a glance', P(t, B.hl - 0.3, B.hl) * f);
    const ca = P(t, B.contact, B.contact + 0.3) * (1 - P(t, B.hl - 0.4, B.hl)) * f; if (ca > 0) { const p = env.scr(...PH.phone.at(0.5, 0.36)); env.ring(p, t, B.contact, BRAND.orange, 14, 150); }
  }
  return { from, to, keys, update, draw, words: ['profile', 'borrowed', 'line', 'contact', 'glance'] };
};
