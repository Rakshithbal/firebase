// Y14 chapter 5 — Mistakes (S5_1–S5_4). Five red 3D cards stack in a fan over the plot, one per mistake, each struck through as it is named
// (pressure · fake followers · unconfirmed prices · bulk messages · sharing private chats · borrowed photos → six); a teal "honest · confirmed · private" card lands on top.
import { W } from './_ui.js'; import { face, grid } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, O, BRAND, PH, HOLD } = env; const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const M = [['pressure', w('S5_1', 'pressure')], ['fake\nfollowers', w('S5_1', 'fake')], ['unconfirmed\nprices', w('S5_2', 'prices')], ['bulk\nmessages', w('S5_2', 'bulk')], ['sharing\nprivate chats', w('S5_3', 'share')], ['borrowed\nphotos', w('S5_3', 'photos')]];
  const tHon = w('S5_4', 'honest');
  const C = PH.cams;
  const keys = [HOLD(from + 1.0, Object.assign({}, C.phoneWide, { s: 28.0, pitch: 1.0, fz: 11, fx: 14, fy: 13, fz: 11, tx: 1150 })), HOLD(tHon - 0.4, Object.assign({}, C.phoneWide, { s: 29.4, pitch: 1.0, fz: 11, fx: 14, fy: 13, fz: 11, tx: 1150, yaw: -0.32 })), HOLD(tHon + 0.9, Object.assign({}, C.phoneWide, { s: 32.2, pitch: 1.0, fz: 11, fx: 14, fy: 13, fz: 12, tx: 1150 })), HOLD(to + 0.6, Object.assign({}, C.phoneWide, { s: 32.9, pitch: 1.0, fz: 11, fx: 14, fy: 13, fz: 12, tx: 1150, yaw: -0.55 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; PH.phone.paint('grid8', (x, W2, H2) => grid(x, W2, H2, 8)); const down = P(t, tHon - 0.3, tHon + 0.3);
    M.forEach(([s, t0], i) => { const c = PH.cards[i]; const st = P(t, t0 + 0.3, t0 + 0.8); c.paint('m' + i + (st > 0.99 ? 's' : Math.round(st * 6)), (x, W2, H2) => face(x, W2, H2, { kicker: 'avoid', title: s, strike: st }));
      c.set(P(t, t0 - 0.15, t0 + 0.3), [5.5 + (i % 3) * 8.8, 12 + Math.floor(i / 3) * 3 + (i % 3) * 1, 7.5 + Math.floor(i / 3) * 6.6 - down * 2], { w: 6.72, h: 6.72, color: down > 0.5 ? '#4A4F57' : '#7A2418' }); });
    const tc = PH.cards[6]; tc.paint('hon', (x, W2, H2) => face(x, W2, H2, { kicker: 'instead', title: 'honest \u00B7 confirmed\n\u00B7 private', accent: '#1FA39A', sub: '\u2713 real clients' })); tc.set(P(t, tHon - 0.1, tHon + 0.4), [15, 9, 17], { w: 8.88, h: 8.88, color: '#14524C' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'What to avoid', from + 0.4);
    hl(env, 'NEVER', 'pressure, fakes or spam', P(t, M[0][1] - 0.3, M[0][1]) * (1 - P(t, tHon - 0.4, tHon)) * f, '#FF8A7A');
    hl(env, 'HONEST CONTENT', 'turns into real clients', P(t, tHon - 0.3, tHon) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['pressure', 'fake', 'bulk', 'permission', 'honest'] };
};
