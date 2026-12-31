// Y50 chapter 2 — Registration fee (S2_1–S2_5). The fee block leaves the tower; the "Sub-registrar office" counter block rises at the front; on
// "registered" the REGISTRATION FEE block lifts off the counter and arcs back onto the stamp-duty block ("on official record"). S2_3 "also usually based on
// the value". S2_4 the three thin slabs click on top one by one (cess · surcharge · scanning / copies, no amounts). S2_5 a SAMPLE "full list of charges"
// card ticks its rows: teal "ask for the full list".  [VERIFY: fee basis; which additional charges apply — sub-registrar office / advocate]
import { W, chip, note, TEAL } from './_ui.js';
import { list } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, C, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { fee: w('S2_1', 'fee'), sep: w('S2_1', 'separate'), s2: tl.start('S2_2'), registered: w('S2_2', 'registered'), office: w('S2_2', 'subregistrar'), record: w('S2_2', 'record'),
    s3: tl.start('S2_3'), based: w('S2_3', 'based'), s4: tl.start('S2_4'), smaller: w('S2_4', 'smaller'), cess: w('S2_4', 'cess'), sur: w('S2_4', 'surcharge'), scan: w('S2_4', 'scanning'),
    s5: tl.start('S2_5'), full: w('S2_5', 'full'), not: w('S2_5', 'not'), items: w('S2_5', 'items') };
  const K = C.cams;
  const both = { s: 34, yaw: -0.3, pitch: 1.08, tx: 1180, ty: 650, fx: 15.5, fy: 21, fz: 4.6 };
  const keys = [HOLD(from + 0.6, Object.assign({}, both, { s: 32 })), HOLD(B.s2 + 0.3, Object.assign({}, both, { s: 40, fx: 19, fy: 18, yaw: -0.45 })),
    HOLD(B.registered + 0.2, Object.assign({}, both, { s: 36, yaw: -0.25 })), HOLD(B.record + 0.4, Object.assign({}, K.tower, { s: 56, yaw: -0.3, fz: 6.2 })),
    HOLD(B.s4 + 0.2, Object.assign({}, K.towerTop, { s: 74, fz: 8.6, yaw: -0.3 })), HOLD(B.scan + 0.6, Object.assign({}, K.towerTop, { s: 72, fz: 8.8, yaw: -0.12 })),
    HOLD(B.s5 + 0.5, { s: 62, yaw: -0.2, pitch: 1.12, tx: 1220, ty: 560, fx: 13.2, fy: 22.5, fz: 5.4 }), HOLD(to + 0.5, { s: 62, yaw: -0.05, pitch: 1.12, tx: 1220, ty: 560, fx: 13.4, fy: 22.5, fz: 5.6 })];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    // the fee block and the slabs start off the tower (the fee fades out of the stack at the chapter start, the slabs come back in S2_4)
    const out = P(t, from + 0.2, from + 0.9), fly = U.easeInOut(P(t, B.registered - 0.1, B.record + 0.1));
    const sl = (t0) => P(t, t0 - 0.35, t0 + 0.15);
    C.tower.stack([1, 1, 0, Math.max(1 - out, sl(B.cess)), Math.max(1 - out, sl(B.sur)), Math.max(1 - out, sl(B.scan))], { drop: 4 });
    G.office.set(P(t, B.fee - 0.5, B.fee + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4 + 0.6)));
    const ot = G.office.top(), dst = [C.tower.pos[0], C.tower.pos[1], C.tower.restZ(2)];
    if (t < B.registered - 0.1) { // fee block: first lifts off the tower and shrinks away, then waits on the counter
      if (out < 1) C.fee.set(1 - out, [dst[0], dst[1], dst[2] + 2 * out], { drop: 0, glow: 0 });
      else C.fee.set(P(t, B.office - 0.9, B.office - 0.3), [ot[0], ot[1] + 1.2, ot[2] - 0.6], { drop: 2, rotY: -0.3 }); }
    else { const pos = [U.lerp(ot[0], dst[0], fly), U.lerp(ot[1] + 1.2, dst[1], fly), U.lerp(ot[2] - 0.6, dst[2], fly) + 5 * Math.sin(Math.PI * fly)];
      C.fee.set(1, pos, { drop: 0, rotY: U.lerp(-0.3, 0.18, fly), glow: P(t, B.registered, B.registered + 0.3) * (1 - P(t, B.based + 0.4, B.based + 0.8)) * 0 }); }
    const lc = G.cards[0]; const n = t >= B.items - 0.2 ? 3 : t >= B.full + 0.4 ? 2 : t >= B.full ? 1 : 0; lc.paint('list' + n, list(n));
    lc.set(P(t, B.s5 - 0.4, B.s5 + 0.2), [14.2, 22.2, 5.0], { w: 4.8, h: 4.8, rotY: -0.1, tilt: -0.08, color: '#E5DCCD' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'Registration fee', from + 0.4);
    note(env, P(t, B.fee - 0.4, B.fee) * (1 - P(t, B.s2 - 0.3, B.s2)), 'THE REGISTRATION FEE', [['is separate', BRAND.orange]]);
    chip(env, 'sub-registrar office', G.office.top(), P(t, B.office - 0.3, B.office + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), '#2F5F92', 10, 26);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'PAID TO REGISTER THE DOCUMENT', [['so it goes on', INK], ['official record', BRAND.orange, P(t, B.record - 0.5, B.record)]]);
    note(env, P(t, B.based - 0.6, B.based) * (1 - P(t, B.s4 - 0.3, B.s4)), 'ALSO USUALLY', [['based on the property\u2019s value', BRAND.orange]], { sub: '[confirm with the sub-registrar office]' });
    chip(env, 'registration fee', C.fee.side(1), P(t, B.based - 0.6, B.based) * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 0, 26, 130);
    note(env, P(t, B.smaller - 0.4, B.smaller) * (1 - P(t, B.s5 - 0.3, B.s5)), 'THERE CAN BE SMALLER CHARGES', [['cess \u00B7 surcharge', BRAND.orange, P(t, B.cess - 0.4, B.cess)], ['scanning / copies', BRAND.orange, P(t, B.scan - 0.4, B.scan)]],
      { sub: '[which apply: ask the sub-registrar office]' });
    note(env, P(t, B.s5 - 0.1, B.s5 + 0.3) * f, 'ASK FOR', [['the full list', '#7FE0D6'], ['not just the two big items', INK, P(t, B.not - 0.3, B.not + 0.1)]], { kc: TEAL });
  }
  return { from, to, keys, update, draw, words: ['fee', 'separate', 'record', 'value', 'cess', 'surcharge', 'scanning', 'copies', 'full', 'list'] };
};
