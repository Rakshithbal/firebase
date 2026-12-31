// Y12 part 0 — OPENING (0 – ~23.3 s). The shop shed rises, the yard stacks pop on their words (cement · steel · sand · tiles · paint, chips);
// L2: the dotted path runs from the shop to the homeowner's house ("the biggest thing they'll ever buy"); L3: two caution chips (money? quality?);
// L4: on "trust" two more houses rise with their own paths ("friends and relatives"); L5: title "Selling materials as a dealer".
import { W } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, O, ctx, INK } = env;
  const w = W(env), P = U.prog;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5');
  const WORDS = [['cement', w('L1', 'cement')], ['steel', w('L1', 'steel')], ['sand', w('L1', 'sand')], ['tiles', w('L1', 'tiles')], ['paint', w('L1', 'paint')]];
  const tBig = w('L2', 'biggest'), tMoney = w('L3', 'money'), tQual = w('L3', 'quality'), tTrust = w('L4', 'trust'), tFriends = w('L4', 'friends'), TITLE = w('L5', 'sell') - 0.3;
  const C = S.cams;
  const keys = [HOLD(0, Object.assign({}, C.shop, { s: 26, tx: 1100 })), HOLD(L2 - 0.4, Object.assign({}, C.shop, { s: 27, yaw: -0.46, tx: 1100 })), HOLD(L2 + 1.0, C.wide),
    HOLD(L4 - 0.2, Object.assign({}, C.wide, { s: 16.5, yaw: -0.5 })), HOLD(L4 + 1.2, Object.assign({}, C.wide, { s: 14.5, fy: 19 })), HOLD(L5 + 0.4, Object.assign({}, C.wide, { s: 14.5, fy: 19, pitch: 0.98, ty: 470 })), HOLD(to + 0.4, Object.assign({}, C.wide, { s: 15, fy: 19, pitch: 0.98, ty: 470, yaw: -0.5 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    S.shop.set(P(t, 0.1, 1.0)); S.yard.set(P(t, WORDS[0][1] - 0.4, WORDS[4][1] + 0.4)); S.board.set(P(t, 0.6, 1.4));
    S.paths.main.set(P(t, tBig - 0.6, tBig + 1.0));
    S.houses.B.set(P(t, tTrust - 0.2, tTrust + 0.8)); S.houses.C.set(P(t, tFriends - 0.3, tFriends + 0.7));
    S.paths.B.set(P(t, tTrust + 0.2, tTrust + 1.4)); S.paths.C.set(P(t, tFriends, tFriends + 1.2));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const ya = 1 - P(t, L2 - 0.3, L2);
    const anchors = { cement: S.yard.bags, steel: S.yard.steel, sand: S.yard.sand, tiles: S.yard.tiles, paint: S.shop.counter };
    WORDS.forEach(([s, t0], i) => { const a = P(t, t0 - 0.05, t0 + 0.25) * ya; if (a <= 0) return; const pt = anchors[s].slice(); pt[2] += 3.2; const p = env.scr(...pt);
      O.tag(s, p[0], p[1], 26, '#fff', i === 0 ? BRAND.orange : '#A8532C', a, U.backOut(a)); });
    const ba = P(t, tBig - 0.1, tBig + 0.3) * (1 - P(t, L3 + 1.5, L3 + 1.9));
    if (ba > 0) { const p = env.scr(...S.house.roof); O.tag('the biggest thing they\u2019ll ever buy', p[0], p[1] - 40, 28, '#fff', BRAND.orange, ba, U.backOut(ba)); }
    const na = (1 - P(t, L4 - 0.2, L4 + 0.2));
    [['money?', tMoney, -150], ['quality?', tQual, 150]].forEach(([s, t0, dx]) => { const a = P(t, t0 - 0.05, t0 + 0.25) * na; if (a <= 0) return; const p = env.scr(...S.house.roof); O.tag(s, p[0] + dx, p[1] + 30, 28, '#fff', '#7D7770', a, U.backOut(a)); });
    const ta4 = P(t, tFriends - 0.1, tFriends + 0.3) * (1 - P(t, L5 - 0.2, L5 + 0.1));
    if (ta4 > 0) { env.card(70, 280, 560, 170, ta4); O.text('EARN THEIR TRUST, AND', 110, 326, 22, '#FFB37E', 800, 'left', ta4, 'Inter', 5); O.text('their friends come too', 110, 390, 46, INK, 700, 'left', ta4, 'Cormorant'); }
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1); env.slam('Selling materials as a dealer', 960, 765, 74, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('DEALER DESK \u00B7 HOW TO BUILD TRUST', 960, 842, 20, '#FFE3CC', 800, 'center', ta * P(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5); }
  }
  return { from, to, keys, update, draw, words: ['biggest', 'money', 'quality', 'trust'] };
}
