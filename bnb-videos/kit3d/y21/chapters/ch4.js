// Y21 chapter 4 — Poor curing (S4_1–S4_7). A fresh footing in pit A (column bars sticking up). "hardens with water, takes time"; S4_3 a hot sun
// rises, the surface pales and fine red cracks spread on its top; rewind: a bucket tips water over it and wet sacks drape across (teal); S4_5 a
// calendar board with blank days and a contract board rise ("[days: ask your engineer]"); "someone responsible every day" — the days tick and
// "curing: who?" ticks; S4_7 a backfill mound with a red arrow: wait until your engineer says it's ready.
// [VERIFY: how early drying affects strength and cracking; curing methods and duration; when backfilling and loading can start — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s2: tl.start('S4_2'), dry: w('S4_2', 'dry'), water: w('S4_2', 'water'), time: w('S4_2', 'time'), s3: tl.start('S4_3'), early: w('S4_3', 'early'), hot: w('S4_3', 'hot'), strength: w('S4_3', 'strength'), fine: w('S4_3', 'fine'),
    s4: tl.start('S4_4'), moist: w('S4_4', 'moist'), water4: w('S4_4', 'water'), sacks: w('S4_4', 'sacks'), covering: w('S4_4', 'covering'),
    s5: tl.start('S4_5'), days: w('S4_5', 'days'), contract: w('S4_5', 'contract'), s6: tl.start('S4_6'), resp: w('S4_6', 'responsible'), every: w('S4_6', 'every'),
    s7: tl.start('S4_7'), backfill: w('S4_7', 'backfill'), load: w('S4_7', 'load'), ready: w('S4_7', 'ready') };
  const keys = [HOLD(from + 0.6, cam(K.pitA, { s: 46, fz: 2.4, yaw: -0.3 })), HOLD(B.s3 + 0.2, cam(K.pitA, { s: 34, fz: 5.5, fy: 6, yaw: -0.15, pitch: 1.0 })),
    HOLD(B.fine - 0.6, cam(K.pitAc, { s: 70, fz: 1.4, pitch: 0.9 })), HOLD(B.s4 + 0.4, cam(K.pitA, { s: 50, fx: 7.8, fz: 2.4, yaw: -0.15, pitch: 0.98 })),
    HOLD(B.s5 + 0.2, cam(K.boards, { fx: 18.3, fy: 0.6, fz: 2.4, s: 70, yaw: 0.0, tx: 1180 })), HOLD(B.s7 + 0.2, cam(K.pitA, { s: 40, fx: 8.6, fz: 3.4, yaw: -0.35, pitch: 0.98 })),
    HOLD(to + 0.5, cam(K.pitA, { s: 38, fx: 8.6, fz: 3.4, yaw: -0.15, pitch: 0.98 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    C.column.set(0); C.cage.set(1, 1, 1);
    const bad = P(t, B.early - 0.4, B.early + 0.6) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)), fix = P(t, B.moist - 0.4, B.moist + 0.4);
    C.sun.set(P(t, B.hot - 0.6, B.hot + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)));
    C.footA.wet(Math.max(P(t, B.water - 0.4, B.water + 0.4) * (1 - bad), fix), bad * P(t, B.early - 0.2, B.strength));
    C.footCracks.set(0, P(t, B.fine - 0.4, B.fine + 1.2) * (1 - P(t, B.s4 - 0.3, B.s4 + 0.3)));
    C.bucket.set(P(t, B.water4 - 1.2, B.water4 - 0.6) * (1 - P(t, B.s5 - 0.5, B.s5)), P(t, B.water4 - 0.6, B.water4 + 0.2), P(t, B.water4 - 0.2, B.water4 + 0.2) * (1 - P(t, B.sacks + 0.6, B.sacks + 1.0)));
    C.sacks.set(P(t, B.sacks - 0.3, B.sacks + 1.0), 1);
    C.calendar.set(P(t, B.s5 - 0.4, B.s5 + 0.4) * (1 - P(t, B.s7 - 0.4, B.s7))); C.calendar.redraw('c' + Math.round(P(t, B.every - 0.6, B.s7 - 0.2) * 21), P(t, B.every - 0.6, B.s7 - 0.2));
    C.contract.set(P(t, B.contract - 0.5, B.contract + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7))); C.contract.redraw('k' + Math.round(P(t, B.resp - 0.2, B.resp + 0.4) * 10), P(t, B.resp - 0.2, B.resp + 0.4));
    C.backfill.set(P(t, B.backfill - 0.5, B.backfill + 0.2) * f); C.arrows.backfill.set(P(t, B.backfill - 0.2, B.backfill + 0.5) * (1 - P(t, B.ready - 0.6, B.ready - 0.2)));
    env.counter(4, P(t, from + 0.4, from + 1) * f);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Poor curing', from + 0.4);
    const a2 = P(t, B.dry - 0.4, B.dry) * (1 - P(t, B.s3 - 0.3, B.s3));
    note(env, a2, "CONCRETE DOESN'T JUST DRY", [['it hardens with water', TEAL], ['and that takes time', INK, P(t, B.time - 0.4, B.time)]]);
    const a3 = P(t, B.early - 0.4, B.early) * (1 - P(t, B.s4 - 0.3, B.s4));
    note(env, a3, 'DRIES OUT TOO EARLY', [['may not reach its design strength', INK], ['fine cracks can appear', RED, P(t, B.fine - 0.4, B.fine)]]);
    chip(env, 'hot, dry months', C.sun.pos, P(t, B.hot - 0.2, B.hot + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), '#4A5F7A', 60, 24);
    const a4 = P(t, B.moist - 0.4, B.moist) * (1 - P(t, B.s5 - 0.3, B.s5));
    note(env, a4, 'CURING', [['keep it moist long enough', TEAL], ['water · wet sacks · a covering', INK, P(t, B.water4 - 0.3, B.covering)]]);
    const a5 = P(t, B.days - 0.4, B.days) * (1 - P(t, B.s6 - 0.3, B.s6));
    note(env, a5, 'HOW MANY DAYS · WHICH METHOD', [['agree with your engineer', INK], ['write it into the contract', BRAND.orange, P(t, B.contract - 0.4, B.contract)]]);
    const a6 = P(t, B.resp - 0.4, B.resp) * (1 - P(t, B.s7 - 0.3, B.s7));
    note(env, a6, 'ONE PERSON RESPONSIBLE', [['every day', TEAL], ['not only when they remember', INK]]);
    chip(env, 'backfill / load', C.backfill.at, P(t, B.backfill - 0.2, B.backfill + 0.2) * (1 - P(t, B.ready - 0.6, B.ready - 0.2)), RED, 40, 24);
    const a7 = P(t, B.ready - 0.5, B.ready - 0.1) * f;
    note(env, a7, "DON'T BACKFILL OR LOAD", [['until your engineer says', INK], ["it's ready", TEAL]]);
  }
  return { from, to, keys, update, draw, words: ['water', 'time', 'hot', 'strength', 'cracks', 'moist', 'sacks', 'contract', 'responsible', 'backfill', 'ready'] };
};
