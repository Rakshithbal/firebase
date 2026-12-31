// Y33 chapter 1 — Surface prep (S1_1–S1_8). The terrace screed: dust drifts over it, a crack and a hole show; "dusty · oily · crumbly"; the coat rolls
// on over the dirt; "blister, lift, peel": red domes rise, the front edge curls up and a blue water arrow slips under it; rewind: the dust lifts
// away ("cleaned"), the crack turns teal ("cracks"), the hole is patched ("holes"); damp-or-dry card [ask your applicator]; the coat rolls on again and
// lays flat (teal tint); S1_8 the hand test on the bathroom screed (orange idea): a little dust puff, "dusty palm → not ready".
// [VERIFY: surface preparation steps; damp vs dry surface depending on the product — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => { const k = Object.assign({}, b, o); k.s *= b.z || 1; delete k.z; return k; };
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { ready: w('S1_1', 'ready'), s2: tl.start('S1_2'), stick: w('S1_2', 'stick'), s3: tl.start('S1_3'), dusty: w('S1_3', 'dusty'), crumbly: w('S1_3', 'crumbly'), loose: w('S1_3', 'loose'), newl: w('S1_3', 'new'), dirt: w('S1_3', 'dirt'),
    s4: tl.start('S1_4'), blister: w('S1_4', 'blister'), lift: w('S1_4', 'lift'), peel: w('S1_4', 'peel'), under: w('S1_4', 'underneath'),
    s5: tl.start('S1_5'), cleaned: w('S1_5', 'cleaned'), removed: w('S1_5', 'removed'), cracks: w('S1_5', 'cracks'), holes: w('S1_5', 'holes'),
    s6: tl.start('S1_6'), damp: w('S1_6', 'damp'), dry: w('S1_6', 'dry'), s7: tl.start('S1_7'), maker: w('S1_7', "maker's"), applicator: w('S1_7', 'applicator'),
    s8: tl.start('S1_8'), hand: w('S1_8', 'hand'), palm: w('S1_8', 'palm'), notr: w('S1_8', "isn't") };
  const keys = [HOLD(from + 0.6, cam(K.terrace, { s: 34, yaw: -0.35 })), HOLD(B.s3 - 0.2, cam(K.terrace, { s: 46, yaw: -0.15, fy: 22 })),
    HOLD(B.s4 + 0.1, cam(K.terrace, { s: 40, yaw: -0.05, fy: 19.5, pitch: 1.0 })), HOLD(B.s5 + 0.3, cam(K.terrace, { s: 44, yaw: -0.3, fy: 22.5 })),
    HOLD(B.s6 + 0.3, cam(K.top, { s: 28, yaw: -0.2 })), HOLD(B.s7 + 0.3, cam(K.terrace, { s: 38, yaw: -0.2 })),
    HOLD(B.s8 + 0.2, cam(K.bath, { s: 46, yaw: 0.05 })), HOLD(to + 0.5, cam(K.bath, { s: 50, yaw: 0.2 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    const rew = P(t, B.s5 - 0.2, B.s5 + 0.5);   // rewind: first coat off
    const dust = P(t, from + 0.6, from + 1.6) * (1 - P(t, B.cleaned - 0.2, B.cleaned + 0.6));
    C.dust.set(dust > 0.01 ? 1 : 0, t, P(t, B.cleaned - 0.2, B.cleaned + 0.9), 'T');
    C.surface.set(P(t, B.crumbly - 0.3, B.crumbly + 0.6), P(t, B.crumbly - 0.3, B.crumbly), P(t, B.cracks - 0.2, B.holes + 0.3));
    const c1 = P(t, B.newl - 0.4, B.dirt + 0.4) * (1 - rew), bad = P(t, B.blister - 0.4, B.blister + 0.3);
    const c2 = P(t, B.maker - 0.6, B.applicator);
    if (c1 > 0.005) C.coatT.set(c1, 'red', bad * 0.8, P(t, B.lift - 0.2, B.peel + 0.3)); else C.coatT.set(c2, 'teal', P(t, B.applicator - 0.2, B.applicator + 0.6));
    C.roller.set(c1 > 0.005 ? c1 : c2, c1 > 0.005 || (c2 > 0 && c2 < 1) ? 1 : 0);
    C.blister.set(P(t, B.blister - 0.3, B.lift) * (1 - rew));
    C.arrows.under.set(P(t, B.under - 0.4, B.under + 0.5) * (1 - rew));
    // hand test: a small dust puff over the bathroom screed
    env.counter(1, P(t, from + 0.4, from + 1) * f);
    const puff = P(t, B.hand - 0.4, B.hand + 0.3) * f; if (puff > 0.01 && dust < 0.01) C.dust.set(puff, t, 0, 'B');
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, 'A surface that isn\'t ready', from + 0.4);
    note(env, P(t, B.stick - 0.4, B.stick) * (1 - P(t, B.s3 - 0.3, B.s3)), 'WATERPROOFING HAS TO', [['stick to the surface below', INK]]);
    const a3 = P(t, B.dusty - 0.2, B.dusty + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4));
    chip(env, 'dusty · oily · crumbly', C.dust.at, a3, RED, 40, 24); chip(env, 'old loose coating', C.surface.holeAt, P(t, B.loose - 0.2, B.loose + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), RED, 40, 24);
    note(env, P(t, B.dirt - 0.4, B.dirt) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE NEW LAYER STICKS', [['to the dirt, not the slab', RED]]);
    const a4 = P(t, B.blister - 0.2, B.blister + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5));
    chip(env, 'blister', C.blister.at, a4, RED, 40, 24); chip(env, 'lifts · peels', [9, 17.2, 10.6], P(t, B.lift, B.lift + 0.3) * (1 - P(t, B.s5 - 0.3, B.s5)), RED, 30, 24, -160);
    chip(env, 'water gets in underneath', C.arrows.under.a, P(t, B.under - 0.2, B.under + 0.2) * (1 - P(t, B.s5 - 0.3, B.s5)), '#2F6FA8', -40, 24, 120);
    const a5 = P(t, B.cleaned - 0.4, B.cleaned) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a5, 'BEFORE ANY COAT GOES ON', [['Clean · sound · repaired', TEAL]]);
    chip(env, 'crack repaired', C.surface.crackAt, P(t, B.cracks, B.cracks + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 40, 24);
    chip(env, 'hole patched', C.surface.holeAt, P(t, B.holes, B.holes + 0.3) * (1 - P(t, B.s6 - 0.3, B.s6)), TEAL, 40, 24);
    const a6 = P(t, B.damp - 0.5, B.damp - 0.1) * (1 - P(t, B.s8 - 0.3, B.s8));
    note(env, a6, 'DAMP OR DRY SURFACE?', [["follow the maker's instructions", INK, P(t, B.maker - 0.4, B.maker)]], { sub: '[ask your applicator which applies to your product]' });
    const a8 = P(t, B.hand - 0.4, B.hand) * f;
    note(env, a8, 'THE HAND TEST', [['run your hand over the surface', INK], ['dusty palm → not ready', BRAND.orange, P(t, B.palm - 0.3, B.palm)]]);
  }
  return { from, to, keys, update, draw, words: ['ready', 'stick', 'dusty', 'dirt', 'blister', 'peel', 'underneath', 'cleaned', 'cracks', 'holes', 'damp', 'dry', 'hand', 'palm'] };
};
