// Y70 chapter 5 — Cash gaps (S5_1–S5_4). The slab is cast: the contractor's payment pin arrives at the slab tile first, while the bank's stack is still in
// the shut vault and the clipboard waits over the tile ("only after inspection"). "Cash gap": a gap bar between the pin and the later release glows red;
// the camera glides along it. S5_2 the whole contractor schedule (four pins) slides into line with the bank's stage tiles. S5_3 a teal buffer block
// flies from the own-contribution stack and fills the gap. S5_4 the check is done and the slab stack arrives; a "not covered?" card by the finishing tile.
// [VERIFY: release timelines (not stated); costs a construction loan may not cover — bank]
import { W, note, chip, TEAL, RED } from './_ui.js';
import { ask } from './_paint.js';
export default (env) => {
  const { U, tl, BRAND, INK, G, S, HOLD } = env;
  const w = W(env), P = U.prog;
  const from = tl.start('S5_1') - 0.4, to = tl.start('S6_1') - 0.4;
  const B = { s1: tl.start('S5_1'), contr: w('S5_1', 'contractor'), cast: w('S5_1', 'cast'), insp: w('S5_1', 'inspection'), gap: w('S5_1', 'gap'),
    s2: tl.start('S5_2'), match: w('S5_2', 'match'), stages: w('S5_2', 'stages'), agr: w('S5_2', 'agreement'), s3: tl.start('S5_3'), buf: w('S5_3', 'buffer'), waits: w('S5_3', 'waits'),
    s4: tl.start('S5_4'), long: w('S5_4', 'long'), costs: w('S5_4', 'costs'), cover: w('S5_4', 'cover') };
  const K = S.cams, GX0 = 13.6, GX1 = 18.4;
  const keys = [HOLD(from + 0.6, Object.assign({}, K.gap, { s: 40, yaw: -0.4, fx: 13, fy: 15, fz: 2.4 })), HOLD(B.contr - 0.2, Object.assign({}, K.gap, { s: 42, yaw: -0.32, fx: 13, fy: 15, fz: 2.4 })),
    HOLD(B.gap - 0.4, Object.assign({}, K.gap, { s: 56, yaw: -0.3, fx: 14.5, fy: 12.5, fz: 1.4 })), HOLD(B.s2 - 0.2, Object.assign({}, K.gap, { s: 56, yaw: -0.08, fx: 17.5, fy: 12.5, fz: 1.4 })),
    HOLD(B.s2 + 1.0, Object.assign({}, K.rail, { s: 36, yaw: -0.24, fx: 15.5, fy: 12.5, fz: 1.6 })), HOLD(B.s3 - 0.3, Object.assign({}, K.rail, { s: 37, yaw: -0.16, fx: 15.5, fy: 12.5, fz: 1.6 })),
    HOLD(B.s3 + 0.8, Object.assign({}, K.gap, { s: 44, yaw: -0.34, fx: 11, fy: 13, fz: 1.6 })), HOLD(B.s4 - 0.2, Object.assign({}, K.gap, { s: 46, yaw: -0.26, fx: 11, fy: 13, fz: 1.6 })),
    HOLD(B.costs - 0.2, Object.assign({}, K.rail, { s: 40, yaw: -0.3, fx: 19, fy: 15, fz: 2.6 })), HOLD(to + 0.5, Object.assign({}, K.rail, { s: 41, yaw: -0.22, fx: 19, fy: 15, fz: 2.6 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const tRel = B.long - 0.6, u1 = P(t, tRel, tRel + 1.4);
    S.house.set(4 * 1 - 0.02 + 0.02 * P(t, B.cast - 0.5, B.cast));   // slab cast
    S.vault.set(1, P(t, tRel - 0.5, tRel) * (1 - P(t, tRel + 1.2, tRel + 1.7)), 0);
    S.stackGo(0, 1); S.stackGo(1, u1, { glow: U.bump(t, tRel + 1.4, 0.5) }); S.stackGo(2, 0); S.stackGo(3, 0);
    S.rail.set({ k: 1, st: [2, u1 >= 1 ? 2 : 1, 0, U.bump(t, B.costs + 0.5, 1.2) > 0.3 ? 1 : 0], lamp: [1, P(t, tRel - 0.4, tRel), 0, 0] });
    S.tray.set(1, [1, 1, 1, 1]);
    S.clipboard.set(P(t, B.insp - 0.6, B.insp) * (1 - P(t, tRel + 0.2, tRel + 0.6)), S.rail.tileAt(1, 3.2), P(t, tRel - 0.8, tRel - 0.1));
    // contractor pins: the slab pin first; then the whole schedule, first out of line, slides into line
    const all = P(t, B.s2 - 0.2, B.s2 + 0.4), off = -2.4 * (1 - U.easeInOut(P(t, B.stages - 0.6, B.agr)));
    const slabPin = P(t, B.contr - 0.3, B.contr + 0.3);
    S.pins.set([all, Math.max(all, slabPin), all, all], all > 0.01 ? off : 0, { act: 1, red: t < B.s3 ? 1 : -1, redA: P(t, B.gap - 0.5, B.gap), teal: P(t, B.agr - 0.3, B.agr + 0.3) });
    const fill = P(t, B.buf - 0.5, B.waits), own = S.rail.pad(0.6);
    S.own.set(1, S.rail.pad(0.18), { count: 4 - 1.5 * P(t, B.buf - 0.6, B.buf - 0.2), glow: U.bump(t, B.buf - 0.3, 0.5) });
    S.gap.set(P(t, B.gap - 0.7, B.gap) * (1 - P(t, tRel + 1.6, tRel + 2.2)), GX0, GX1, { glow: 0.5 + 0.5 * U.bump(t, B.gap + 0.2, 0.6), fill, fly: P(t, B.buf - 0.5, B.buf + 0.6), from: own });
    const nc = G.cards[0]; nc.paint('nc', ask('ASK YOUR BANK', ['not covered', 'by the loan?'], 'PLAN FOR THESE COSTS', '#20324A'));
    nc.set(P(t, B.costs - 0.4, B.costs + 0.1) * (1 - P(t, to - 0.5, to)), [24.8, 18.2, 5.0], { w: 5.4, h: 5.4, rotY: -0.3, tilt: -0.1, color: '#20324A' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 5, 'Cash gaps', from + 0.4);
    note(env, P(t, B.contr - 0.4, B.contr) * (1 - P(t, B.gap - 0.6, B.gap - 0.2)), 'SLAB CAST', [['contractor wants paying', INK], ['bank: after inspection', BRAND.orange, P(t, B.insp - 0.5, B.insp)]], { sub: 'may be \u00B7 [confirm with your bank]' });
    chip(env, 'contractor', S.pins.at(1, 0, 3.2), P(t, B.contr, B.contr + 0.4) * (1 - P(t, B.s2 - 0.3, B.s2)), '#51607A', 10, 22);
    note(env, P(t, B.gap - 0.4, B.gap) * (1 - P(t, B.s2 - 0.3, B.s2)), 'THAT\u2019S A', [['cash gap', '#FF8A7A']], { kc: '#FF8A7A' });
    chip(env, 'cash gap', S.gap.mid(GX0, GX1, 1.0), P(t, B.gap, B.gap + 0.4) * (1 - P(t, B.buf - 0.6, B.buf - 0.2)), RED, 10, 24);
    note(env, P(t, B.s2 - 0.1, B.s2 + 0.3) * (1 - P(t, B.s3 - 0.3, B.s3)), 'MATCH THE SCHEDULES', [['contractor \u2194 bank stages', BRAND.orange], ['in your written agreement', INK, P(t, B.agr - 0.5, B.agr)]]);
    note(env, P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.3, B.s4)), 'KEEP A BUFFER', [['from your own money', '#7FE0D6'], ['for the waits', INK, P(t, B.waits - 0.4, B.waits)]], { kc: TEAL });
    chip(env, 'buffer', S.gap.mid(GX0, GX1, 1.0), P(t, B.waits - 0.2, B.waits + 0.2) * (1 - P(t, B.s4 + 1.5, B.s4 + 2.0)), TEAL, 10, 24);
    note(env, P(t, B.s4 - 0.1, B.s4 + 0.3) * f, 'ASK YOUR BANK', [['how long a release takes', INK], ['costs the loan may not cover', BRAND.orange, P(t, B.costs - 0.4, B.costs)]], { sub: 'no timelines here \u00B7 your bank confirms' });
  }
  return { from, to, keys, update, draw, words: ['gaps', 'contractor', 'cast', 'inspection', 'gap', 'match', 'agreement', 'buffer', 'long', 'cover'] };
};
