// Y67 chapter 4 — The pour (S4_1–S4_6). A pour front moves across the slab from the left; it halts halfway, the poured half greys, the new concrete
// meets it and a thin red "cold joint" line appears. S4_3 rewind: a readiness board ticks (material · workers · mixer · backup machine · water).
// S4_4 the mixer and a stand of cube moulds that fill, with a blank label "[date · part of house]". S4_5 a hose adding water over the mixer flashes
// red and is pulled away. S4_6 the pour front finishes steadily across; air bubbles rise out of the concrete and vanish (teal).
// [VERIFY: cold joint; readiness before the pour; cube samples for testing; extra water reducing strength; compaction; planned stops — engineer]
import { W, chip, note, site, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams, ZS = S.ZS;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), s2: tl.start('S4_2'), starts: w('S4_2', 'starts'), halfway: w('S4_2', 'halfway'), sets: w('S4_2', 'sets'), joins: w('S4_2', 'joins'), cold: w('S4_2', 'cold'), water2: w('S4_2', 'water'),
    s3: tl.start('S4_3'), rd: [w('S4_3', 'material'), w('S4_3', 'workers'), w('S4_3', 'mixer'), w('S4_3', 'backup'), w('S4_3', 'water')], ready: w('S4_3', 'ready'),
    s4: tl.start('S4_4'), eng: w('S4_4', 'engineer'), drawing: w('S4_4', 'drawing'), checked: w('S4_4', 'checked'), cube: w('S4_4', 'cube'), testing: w('S4_4', 'testing'),
    s5: tl.start('S4_5'), watch: w('S4_5', 'watch'), extra: w('S4_5', 'extra'), easier: w('S4_5', 'easier'), weaker: w('S4_5', 'weaker'),
    s6: tl.start('S4_6'), comp: w('S4_6', 'compacted'), air: w('S4_6', 'air'), stop: w('S4_6', 'stop'), where: w('S4_6', 'where') };
  const yardReady = { s: 82, yaw: -0.14, pitch: 1.36, tx: 1240, ty: 560, fx: 21.5, fy: 2.0, fz: 7.0 };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.wide, { s: 17, yaw: -0.65 })), HOLD(B.s2 + 0.2, Object.assign({}, K.top, { s: 23, yaw: -0.25 })), HOLD(B.cold - 0.2, Object.assign({}, K.top, { s: 32, fy: 20, yaw: -0.4 })),
    HOLD(B.s3 + 0.3, yardReady), HOLD(B.ready, Object.assign({}, yardReady, { yaw: -0.04 })), HOLD(B.s4 + 0.4, Object.assign({}, K.mixer, { s: 40, fx: 10, fy: 3.2, fz: 3.6, yaw: -0.25 })),
    HOLD(B.cube - 0.1, Object.assign({}, K.mixer, { s: 52, fx: 12, fy: 3.0, fz: 3.2, yaw: -0.05 })), HOLD(B.s5 + 0.2, Object.assign({}, K.mixer, { s: 50, fx: 6.5, fy: 3.4, fz: 4.4, yaw: -0.4 })),
    HOLD(B.s6 + 0.2, Object.assign({}, K.top, { s: 28, yaw: -0.15, fy: 20 })), HOLD(B.air - 0.2, Object.assign({}, K.top, { s: 42, fy: 20, yaw: -0.3 })), HOLD(to + 0.6, Object.assign({}, K.top, { s: 36, fy: 20, yaw: -0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    site(env, { planks: 0 }); S.mixer.set(1, 1, t * 0.9);
    const rw = P(t, B.s3 - 0.3, B.s3);
    if (t < B.s3) { const f1 = 0.5 * P(t, B.starts - 0.2, B.halfway + 0.2), f2 = 0.12 * P(t, B.joins - 0.3, B.joins + 0.6);
      S.concrete.set(1 - rw, f1 + f2, 0.5, P(t, B.sets - 0.3, B.sets + 0.6), P(t, B.cold - 0.2, B.cold + 0.3)); }
    else S.concrete.set(1, P(t, B.s4 - 0.5, B.s6 + 4.5));
    S.ready.set(P(t, B.s3 - 0.5, B.s3) * (1 - P(t, B.s4 - 0.5, B.s4))); const n = B.rd.reduce((a, t0) => a + P(t, t0 - 0.1, t0 + 0.3), 0); S.ready.redraw('r' + Math.round(n * 10), n);
    S.cubes.set(P(t, B.cube - 0.8, B.cube - 0.1), P(t, B.cube, B.testing + 0.6)); S.label.set(P(t, B.cube - 0.2, B.cube + 0.4) * (1 - P(t, B.s6 - 0.5, B.s6)));
    S.hose.set(P(t, B.extra - 0.9, B.extra - 0.3), P(t, B.extra - 0.2, B.extra + 0.2), P(t, B.weaker + 0.2, B.weaker + 1.0));
    S.bubbles.set(P(t, B.comp - 0.3, B.comp + 0.2) * (1 - P(t, B.stop - 0.5, B.stop - 0.1)), t);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.counter(4, P(t, from + 0.4, from + 1.0) * f);
    env.chapterCard(t, 4, 'The pour', from + 0.4);
    note(env, P(t, B.starts - 0.3, B.starts + 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'DON\u2019T STOP HALFWAY', [['one part sets before the next joins', INK, P(t, B.sets - 0.3, B.sets)], ['a weak cold joint can form', '#FFD2CA', P(t, B.cold - 0.3, B.cold)]], { w: 640 });
    chip(env, 'cold joint', S.concrete.frontAt(0.5), P(t, B.cold + 0.3, B.cold + 0.6) * (1 - P(t, B.s3 - 0.4, B.s3 - 0.1)), RED, 30, 26);
    note(env, P(t, B.s3 - 0.2, B.s3 + 0.2) * (1 - P(t, B.s4 - 0.3, B.s4)), 'THE DAY BEFORE THE POUR', [['check that everything is ready', TEAL, P(t, B.ready - 0.3, B.ready)]], { w: 600 });
    note(env, P(t, B.eng - 0.4, B.eng) * (1 - P(t, B.s5 - 0.3, B.s5)), 'ASK YOUR ENGINEER', [['which concrete the drawing asks for', INK, P(t, B.drawing - 0.3, B.drawing)], ['how it will be checked on site', TEAL, P(t, B.checked - 0.3, B.checked)]], { w: 680 });
    chip(env, 'cube samples', S.cubes.at, P(t, B.cube + 0.2, B.cube + 0.5) * (1 - P(t, B.s5 - 0.4, B.s5 - 0.1)), BRAND.orange, 30, 24);
    note(env, P(t, B.watch - 0.3, B.watch + 0.1) * (1 - P(t, B.s6 - 0.3, B.s6)), 'WATCH THE WATER', [['extra water: easier to pour', '#FFD2CA', P(t, B.easier - 0.3, B.easier)], ['but it can be weaker once set', '#FFD2CA', P(t, B.weaker - 0.3, B.weaker)]], { kc: '#FF8A7A', w: 620 });
    chip(env, 'extra water', S.hose.at, P(t, B.extra + 0.1, B.extra + 0.4) * (1 - P(t, B.weaker + 0.2, B.weaker + 0.6)), RED, 30, 24);
    note(env, P(t, B.comp - 0.4, B.comp) * f, 'COMPACT IT WELL', [['no air pockets left', TEAL, P(t, B.air - 0.3, B.air)], ['a stop? your engineer decides where', INK, P(t, B.where - 0.4, B.where)]], { w: 640 });
  }
  return { from, to, keys, update, draw, words: ['halfway', 'sets', 'cold', 'joint', 'ready', 'drawing', 'checked', 'cube', 'extra', 'weaker', 'compacted', 'air', 'engineer'] };
};
