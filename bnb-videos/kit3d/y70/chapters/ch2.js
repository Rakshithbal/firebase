// Y70 chapter 2 — Your own share (S2_1–S2_5). "Banks usually don't fund the whole cost": the vault glows faintly, a dark "your share first?" card
// hangs by the vault door where its first stack waits. On "share yourself" the orange own-contribution stack drops onto its pad ahead of the rail.
// S2_2/S2_3 it is spent first: discs leave the stack while the foundation and plinth rise ("your savings build the start"). S2_4 "how much, and when,
// depends": the pad sits empty and glows red, the house stalls red. S2_5 "ask early": a new orange stack fills the pad, ring teal, the red clears.
// [VERIFY: own contribution / margin requirement and when it must be spent — no percentage stated — bank]
import { W, note, chip, TEAL, RED } from './_ui.js';
import { ask } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { s1: tl.start('S2_1'), whole: w('S2_1', 'whole'), share: w('S2_1', 'share'), margin: w('S2_1', 'margin'), own: w('S2_1', 'own'),
    s2: tl.start('S2_2'), first: w('S2_2', 'first'), early: w('S2_2', 'early'), s3: tl.start('S2_3'), start: w('S2_3', 'start'), s4: tl.start('S2_4'), dep: w('S2_4', 'depends'),
    s5: tl.start('S2_5'), ready: w('S2_5', 'ready'), bill: w('S2_5', 'bill') };
  const K = S.cams;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.railVault, { s: 30, yaw: -0.42, fx: 8, fy: 21 })), HOLD(B.share - 0.4, Object.assign({}, K.railVault, { s: 32, yaw: -0.32, fx: 8, fy: 21 })),
    HOLD(B.share + 0.9, Object.assign({}, K.rail, { s: 56, yaw: -0.2, fx: 5.5, fy: 15, fz: 1.6 })), HOLD(B.s2 + 0.2, Object.assign({}, K.rail, { s: 56, yaw: -0.12, fx: 5.5, fy: 15, fz: 1.6 })),
    HOLD(B.first + 1.0, Object.assign({}, K.hero, { s: 28, yaw: -0.45, fx: 13, fy: 20, fz: 3.5 })), HOLD(B.s4 - 0.2, Object.assign({}, K.hero, { s: 30, yaw: -0.36, fx: 13, fy: 20, fz: 3.5 })),
    HOLD(B.s4 + 1.0, Object.assign({}, K.rail, { s: 50, yaw: -0.28, fx: 6.5, fy: 15.5, fz: 1.8 })), HOLD(to + 0.5, Object.assign({}, K.rail, { s: 52, yaw: -0.18, fx: 6.5, fy: 15.5, fz: 1.8 }))];
  const inWin = (t) => t >= from && t < to;
  const RB = (t) => P(t, B.s4 - 0.2, B.s4 + 0.3) * (1 - P(t, B.ready - 0.5, B.ready));   // the red "empty share" version
  function update(t) {
    if (!inWin(t)) return;
    const red = RB(t), build = P(t, B.first - 0.2, B.start + 0.4);
    S.vault.set(1, 0, 0.35 * U.bump(t, B.whole + 0.2, 0.8));
    [0, 1, 2, 3].forEach((i) => S.stackGo(i, 0));
    S.tray.set(1, [1]);
    S.rail.set({ k: 1, st: [build > 0.05 && build < 0.99 ? 1 : 0, 0, 0, 0], padRed: red, padTeal: P(t, B.ready - 0.3, B.ready + 0.2) * (1 - P(t, to - 0.6, to)) });
    S.house.set(2 * build, red);
    // own stack: drops in on "share", discs spent into the foundation while it rises; gone in the red version; refilled on "ready"
    const drop = P(t, B.share - 0.3, B.share + 0.3), refill = P(t, B.ready - 0.5, B.ready + 0.1);
    const cnt = red > 0.5 ? 0 : refill > 0 && t > B.s4 ? 7 * refill : 7 - 4.5 * build;
    S.own.set(red > 0.5 ? 0 : (t > B.s4 ? refill : drop), S.rail.pad(0.18 + 3 * (1 - (t > B.s4 ? refill : drop))), { count: cnt, glow: U.bump(t, B.own + 0.3, 0.7) + U.bump(t, B.ready + 0.2, 0.6) });
    const c0 = G.cards[0]; c0.paint('share', ask('BEFORE THE FIRST RELEASE', ['your share', 'first?'], 'ASK YOUR BANK', '#20324A'));
    c0.set(P(t, B.s2 - 0.2, B.s2 + 0.4) * (1 - P(t, B.s4 - 0.4, B.s4)), [11.2, 23.2, 5.0], { w: 5.6, h: 5.6, rotY: -0.12, tilt: -0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Your own share', from + 0.4);
    note(env, P(t, B.s1 + 0.3, B.s1 + 0.7) * (1 - P(t, B.s2 - 0.3, B.s2)), 'BANKS USUALLY DON\u2019T FUND IT ALL', [['you put in a share', BRAND.orange], ['margin \u00B7 own contribution', INK, P(t, B.margin - 0.4, B.margin)]]);
    chip(env, 'your share', S.rail.pad(2.8), P(t, B.share + 0.2, B.share + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4)), BRAND.orange, 10, 24);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'OFTEN SPENT FIRST', [['or with the early stages', INK], ['savings build the start', BRAND.orange, P(t, B.start - 0.4, B.start)]], { sub: 'many banks \u00B7 [confirm with your bank]' });
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), 'HOW MUCH, AND WHEN?', [['depends on your bank', INK], ['and your loan', INK]], { kc: '#FF8A7A' });
    chip(env, 'not ready?', S.rail.pad(1.6), RB(t), RED, 10, 24);
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'ASK EARLY', [['savings ready', '#7FE0D6'], ['before the first bill', INK, P(t, B.bill - 0.4, B.bill)]], { kc: TEAL });
    chip(env, 'ready', S.rail.pad(2.8), P(t, B.ready, B.ready + 0.4) * f, TEAL, 10, 24);
  }
  return { from, to, keys, update, draw, words: ['whole', 'share', 'margin', 'contribution', 'first', 'savings', 'depends', 'early', 'ready'] };
};
