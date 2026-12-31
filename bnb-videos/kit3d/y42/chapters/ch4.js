// Y42 chapter 4 — Changes (S4_1–S4_6). Three speech bubbles pop over the house ("bigger room?" · "add a balcony" · "better tiles here") while the
// gauge bar quietly drains in red; an oversized FINAL BILL card thuds down. S4_4 rewind: a CHANGE NOTE card (what · cost · time, blank values)
// slides in between two signature pads; two teal ticks on "both … sign"; the card files itself into a folder; a dashed line runs to the
// contingency jar; S4_6 structural changes: engineer first, maybe a fresh local approval.
// [VERIFY: structural changes need the engineer's approval and may need fresh approval from the local authority — engineer / local authority]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD, ctx } = env;
  const w = W(env), P = U.prog, K = S.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), price: w('S4_1', 'price'), s2: tl.start('S4_2'), bigger: w('S4_2', 'bigger'), balcony: w('S4_2', 'balcony'), tiles: w('S4_2', 'tiles'), small: w('S4_2', 'small'), problem: w('S4_2', 'problem'),
    s3: tl.start('S4_3'), bill: w('S4_3', 'bill'), higher: w('S4_3', 'higher'), remembers: w('S4_3', 'remembers'), s4: tl.start('S4_4'), extra: w('S4_4', 'extra'), cost: w('S4_4', 'cost'), time: w('S4_4', 'time'),
    s5: tl.start('S4_5'), both: w('S4_5', 'both'), sign: w('S4_5', 'sign'), together: w('S4_5', 'together'), cont: w('S4_5', 'before'), s6: tl.start('S4_6'), approval: w('S4_6', 'approval'), authority: w('S4_6', 'authority') };
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 24, yaw: -0.3, fz: 8 })), HOLD(B.s2 + 0.3, cam(K.house, { s: 21, yaw: -0.15, fx: 10, fy: 16, fz: 14, ty: 560, tx: 1250 })), HOLD(B.tiles, cam(K.hero, { s: 19, yaw: 0.05, fz: 12, ty: 580, tx: 1250 })),
    HOLD(B.s3 + 0.3, cam(K.change, { s: 30, fz: 4.2, yaw: -0.2 })), HOLD(B.s4 + 0.4, cam(K.change, { yaw: -0.2 })), HOLD(B.cost, cam(K.change, { s: 52, yaw: 0.05 })),
    HOLD(B.together - 0.4, cam(K.change, { s: 30, fx: 19, fy: 8, fz: 2.6, yaw: 0.25 })), HOLD(B.cont - 0.6, cam(K.hero, { s: 22, fx: 24, fy: 12, fz: 2, yaw: -0.4, tx: 1250 })),
    HOLD(B.s6 + 0.3, cam(K.hero, { s: 20, yaw: -0.3, tx: 1250 })), HOLD(to + 0.5, cam(K.hero, { s: 21, yaw: -0.45, tx: 1250 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rw = P(t, B.s4 - 0.3, B.s4 + 0.5);
    S.house.set(4.4 + 0.6 * P(t, B.s6, B.s6 + 2));
    const dr = [B.bigger, B.balcony, B.tiles].reduce((a, t0) => a + P(t, t0, t0 + 1.2), 0);
    S.money.set(0.55, 'red', P(t, B.small, B.higher) * (1 - rw), (0.7 - 0.14 * dr - 0.2 * P(t, B.bill, B.bill + 0.5)) * (1 - rw) + 0.55 * rw, 1);
    S.bubble.set([B.bigger, B.balcony, B.tiles].map((t0) => P(t, t0 - 0.2, t0 + 0.2) * (1 - P(t, B.s3 + 0.5, B.s3 + 1.0))));
    S.bill.set(P(t, B.bill - 0.4, B.bill) * (1 - rw), 1, null, true); S.bill.tint('red', P(t, B.higher - 0.2, B.higher + 0.3) * (1 - rw));
    S.sig.set(P(t, B.s4, B.s4 + 0.6) * (1 - P(t, B.together + 0.6, B.together + 1.4)));
    const slide = 1 - U.easeOut(P(t, B.s4 + 0.2, B.s4 + 1.4)), file = U.easeInOut(P(t, B.together - 0.2, B.together + 1.0));
    S.change.set(P(t, B.s4 + 0.1, B.s4 + 0.4) * (1 - P(t, B.together + 0.8, B.together + 1.0)), 1, [13 * slide + 10.4 * file, 1.2 * file, -3.6 * file], false);
    S.change.redraw('c' + Math.round(P(t, B.both - 0.1, B.both + 0.4) * 6) + '|' + Math.round(P(t, B.sign - 0.1, B.sign + 0.4) * 6), P(t, B.both - 0.1, B.both + 0.4), P(t, B.sign - 0.1, B.sign + 0.4));
    S.folder.set(P(t, B.both, B.both + 0.6));
    S.jar.set(P(t, B.cont - 0.6, B.cont), 0.6, 0, U.bump(t, B.cont + 3.2, 1.2), 1);
    env.counter(4, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to); const rw = P(t, B.s4 - 0.3, B.s4);
    env.chapterCard(t, 4, 'Changes', from + 0.4);
    note(env, P(t, B.s1, B.s1 + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), 'MISTAKE FOUR', [['changes with no price attached', '#FFD2CA']], { w: 640 });
    note(env, P(t, B.small - 0.4, B.small) * (1 - P(t, B.s3 - 0.3, B.s3)), 'EACH ONE SOUNDS SMALL', [['"no problem"', INK, P(t, B.problem - 0.4, B.problem)]]);
    chip(env, 'money drains', S.money.gaugeTop(), P(t, B.balcony, B.balcony + 0.4) * (1 - P(t, B.s3 - 0.2, B.s3 + 0.2)), RED, 24, 24);
    note(env, P(t, B.bill - 0.2, B.bill + 0.2) * (1 - rw), 'THE FINAL BILL', [['much higher', '#FFD2CA'], ['and no one remembers what was agreed', INK, P(t, B.remembers - 0.5, B.remembers)]], { w: 720 });
    note(env, P(t, B.extra - 0.5, B.extra - 0.1) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ANY CHANGE IS EXTRA WORK', [['write it down before it starts', TEAL], ['what · cost · time', INK, P(t, B.cost - 0.4, B.cost)]], { w: 640 });
    note(env, P(t, B.both - 0.4, B.both) * (1 - P(t, B.cont - 0.3, B.cont)), 'BOTH OF YOU SIGN', [['even a simple note', INK], ['keep the notes together', TEAL, P(t, B.together - 0.4, B.together)]]);
    const ja = P(t, B.cont, B.cont + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6));
    if (ja > 0.01) { const a = env.scr(25.4, 4.2, 2.6), b = env.scr(S.jar.top()[0], S.jar.top()[1], S.jar.top()[2]); ctx.save(); ctx.globalAlpha *= ja; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 5; ctx.setLineDash([14, 10]);
      const e = U.easeOut(ja); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e); ctx.stroke(); ctx.restore(); }
    note(env, ja, 'BEFORE YOU ASK FOR A CHANGE', [['is it worth taking from my contingency?', BRAND.orange]], { w: 720 });
    note(env, P(t, B.s6 - 0.2, B.s6 + 0.2) * f, 'STRUCTURAL CHANGES', [["your engineer's approval first", TEAL], ['some may need a fresh local approval', INK, P(t, B.authority - 0.6, B.authority - 0.2)]], { w: 700, sub: '[confirm with your engineer / local authority]' });
  }
  return { from, to, keys, update, draw, words: ['price', 'problem', 'bill', 'higher', 'extra', 'cost', 'time', 'sign', 'contingency', 'approval'] };
};
