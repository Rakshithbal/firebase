// Y62 chapter 3 — Cold and outdoor lines (S3_1–S3_7). The blue cold runs glow from the overhead tank to taps, WC and kitchen, the sump is marked
// (S3_1); the grey outdoor/underground line glows too: "outside + underground · often uPVC" vs "inside · CPVC or PPR", "your plumber and engineer
// decide" (S3_2); the sun crosses the terrace and the exposed pipe turns red and chalky (S3_3), teal cover sleeves slide over it (S3_4); in the soil
// section a vehicle ghost rolls over a shallow pipe → red crack, then the pipe drops onto a bedding layer, backfill fills over it (teal) and the vehicle
// passes safely (S3_5); the fat drainage run glows, slope + bigger pipe, the inspection chamber lid lifts (S3_6); a SAMPLE drawing fills with
// colour-coded lines and type tags (S3_7).
// [VERIFY: common choices for cold, outdoor and underground lines; UV effects + protection; bedding and cover (no depths); drainage slope and cleaning points — plumber / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), L = C.lines;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { s1: tl.start('S3_1'), forg: w('S3_1', 'forgiving'), sump: w('S3_1', 'sump'), tank: w('S3_1', 'tank'), taps: w('S3_1', 'taps'), s2: tl.start('S3_2'), up: w('S3_2', 'upvc'), under: w('S3_2', 'underground'),
    inside: w('S3_2', 'inside'), decide: w('S3_2', 'decide'), s3: tl.start('S3_3'), sun: w('S3_3', 'sunlight'), weak: w('S3_3', 'weaken'), s4: tl.start('S3_4'), exposed: w('S3_4', 'exposed'), cover: w('S3_4', 'cover'),
    s5: tl.start('S3_5'), bed: w('S3_5', 'bedding'), soil: w('S3_5', 'soil'), veh: w('S3_5', 'vehicle'), crack: w('S3_5', 'crack'), s6: tl.start('S3_6'), big: w('S3_6', 'bigger'), slope: w('S3_6', 'slope'), clean: w('S3_6', 'cleaned'),
    s7: tl.start('S3_7'), mark: w('S3_7', 'mark'), type: w('S3_7', 'type'), drawing: w('S3_7', 'drawing') };
  const keys = [HOLD(from + 0.6, cam(K.wide, { s: 16, yaw: -0.3 })), HOLD(B.taps, cam(K.house, { s: 24, yaw: -0.12 })), HOLD(B.s2 + 0.2, cam(K.wide, { s: 17, yaw: -0.5, fy: 14 })),
    HOLD(B.s3 + 0.1, cam(K.terrace, { s: 34 })), HOLD(B.s4 + 0.3, cam(K.terrace, { s: 44, yaw: -0.75, fx: 24.5, fy: 26, fz: A_RF(C) - 1 })),
    HOLD(B.s5 + 0.1, cam(K.soil, { s: 84, fx: 11.5, yaw: -0.08 })), HOLD(B.soil, cam(K.soil, { s: 62, fx: 15, yaw: 0.04 })),
    HOLD(B.s6 + 0.1, cam(K.drain, { s: 30 })), HOLD(B.clean - 0.4, cam(K.drain, { s: 40, fx: 27.5, fy: 14, fz: 0.8, yaw: -0.45 })),
    HOLD(B.s7 + 0.1, cam(K.board, { s: 84, fz: 3.2, yaw: -0.08 })), HOLD(to + 0.5, cam(K.board, { s: 86, fz: 3.2, yaw: 0.04 }))];
  function A_RF(c) { return c.at.RF; }
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    C.lines.all(1);
    const cg = P(t, from + 0.3, from + 1.0) * (1 - P(t, B.s3 - 0.3, B.s3)), og = P(t, B.s2 - 0.2, B.s2 + 0.4) * (1 - P(t, B.s3 - 0.3, B.s3)), dg = P(t, B.s6 - 0.2, B.s6 + 0.4) * (1 - P(t, B.s7 - 0.3, B.s7));
    const any = Math.max(cg, og, dg); L.look([0, cg, og, dg], [any * 0.7, any * (1 - cg) * 0.7, any * (1 - og) * 0.7, any * (1 - dg) * 0.7]);
    C.sun.set(P(t, B.s3 - 0.2, B.s3 + 0.4) * (1 - P(t, B.s5 - 0.4, B.s5)), P(t, B.s3, B.s4 + 1), env.stage.camera);
    L.out.uv(P(t, B.sun + 0.3, B.weak + 0.5) * (1 - P(t, B.cover + 0.6, B.cover + 1.2))); C.cover.set(P(t, B.cover - 0.2, B.cover + 1.0));
    // soil: shallow + vehicle + crack, then proper depth + bedding + backfill + safe pass
    if (t >= B.s5 - 0.5) { const fixT = B.bed, dep = P(t, fixT, fixT + 0.8), pass1 = P(t, B.s5 - 0.2, B.s5 + 1.3), pass2 = P(t, B.veh - 0.2, B.veh + 2.2);
      const crk = P(t, B.s5 + 1.0, B.s5 + 1.3) * (1 - P(t, fixT - 0.1, fixT + 0.2));
      C.trench.set({ depth: dep, bedA: P(t, fixT + 0.2, fixT + 0.9), back: P(t, B.soil - 0.1, B.soil + 0.9), crack: crk, red: crk, glow: P(t, B.veh + 1.2, B.veh + 1.6) * (1 - P(t, B.s6 - 0.3, B.s6)) * 0 });
      C.vehicle.set(P(t, B.s5 - 0.3, B.s5) * (1 - P(t, fixT - 0.2, fixT)) + P(t, B.veh - 0.4, B.veh) * (1 - P(t, B.s6 - 0.3, B.s6)), t < fixT ? 2 + 10.5 * U.easeOut(pass1) : 3 + 21 * pass2); }
    if (t < B.s5 - 0.5) C.trench.set({});
    C.chamber.lid(P(t, B.clean - 0.3, B.clean + 0.4) * (1 - P(t, B.s7 - 0.3, B.s7)));
    C.drawing.set(P(t, B.s7 - 0.2, B.s7 + 0.5)); const n = P(t, B.s7 + 0.4, B.s7 + 1.0) + P(t, B.s7 + 0.9, B.s7 + 1.5) + P(t, B.type - 0.3, B.type + 0.3) + P(t, B.drawing - 0.6, B.drawing);
    C.drawing.redraw('d' + Math.round(n * 12), n);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Cold and outdoor lines', from + 0.4);
    const a1 = (a) => P(t, a - 0.1, a + 0.3) * (1 - P(t, B.s2 - 0.4, B.s2));
    note(env, P(t, B.forg - 0.4, B.forg) * (1 - P(t, B.s2 - 0.3, B.s2)), 'COLD LINES', [['are more forgiving', INK]], { w: 560 });
    chip(env, 'sump', C.trench.sumpAt, a1(B.sump), '#2F6FA8', 30, 24); chip(env, 'overhead tank', C.lines.cold.at.tank, a1(B.tank), '#2F6FA8', 20, 24);
    chip(env, 'taps · WC · kitchen', C.lines.cold.at.gf, a1(B.taps), '#2F6FA8', 30, 24);
    const a2 = (a) => P(t, a - 0.1, a + 0.3) * (1 - P(t, B.s3 - 0.4, B.s3));
    chip(env, 'outside + underground · often uPVC', C.lines.out.at.berm, a2(B.up), '#4A5F7A', 40, 24, -120);
    chip(env, 'inside · CPVC or PPR', C.lines.cold.at.ff, a2(B.inside), '#2F6FA8', 30, 24);
    note(env, P(t, B.decide - 0.5, B.decide - 0.1) * (1 - P(t, B.s3 - 0.3, B.s3)), 'WHO DECIDES', [['your plumber and engineer', TEAL]], { w: 600 });
    note(env, P(t, B.sun - 0.3, B.sun + 0.1) * (1 - P(t, B.s4 - 0.3, B.s4)), 'OUTSIDE LINES', [['sunlight can weaken', RED], ['some plastic pipes over time', INK]], { w: 600 });
    chip(env, 'exposed to sun', C.lines.out.at.terrace, P(t, B.weak, B.weak + 0.4) * (1 - P(t, B.cover - 0.3, B.cover)), RED, 30, 24);
    chip(env, 'a type made for it, or a cover', C.lines.out.at.terrace, P(t, B.cover + 0.3, B.cover + 0.7) * (1 - P(t, B.s5 - 0.4, B.s5)), TEAL, 30, 24);
    chip(env, 'shallow → cracked', C.trench.pipeAt(12.5), P(t, B.s5 + 1.1, B.s5 + 1.4) * (1 - P(t, B.bed - 0.1, B.bed + 0.2)), RED, 70, 24);
    chip(env, 'bedding', C.trench.bedAt, P(t, B.bed + 0.4, B.bed + 0.8) * (1 - P(t, B.s6 - 0.4, B.s6)), '#4A5F7A', 10, 24, -260);
    chip(env, 'enough soil on top', C.trench.topAt, P(t, B.soil + 0.5, B.soil + 0.9) * (1 - P(t, B.s6 - 0.4, B.s6)), TEAL, 90, 24, 160);
    note(env, P(t, B.s5, B.s5 + 0.4) * (1 - P(t, B.s6 - 0.3, B.s6)), 'UNDERGROUND LINES', [['proper bedding + soil on top', INK, P(t, B.soil - 0.3, B.soil)]], { w: 620 });
    const a6 = (a) => P(t, a - 0.1, a + 0.3) * (1 - P(t, B.s7 - 0.4, B.s7));
    chip(env, 'bigger pipes', C.lines.drain.at.stack, a6(B.big), '#6E5A48', 40, 24); chip(env, 'laid with a slope', C.lines.drain.at.run, a6(B.slope), '#6E5A48', 40, 24);
    chip(env, 'cleaning point', C.lines.drain.at.chamber, a6(B.clean), TEAL, 60, 24);
    note(env, P(t, B.s6, B.s6 + 0.4) * (1 - P(t, B.s7 - 0.3, B.s7)), 'DRAINAGE', [['is its own system', INK]], { w: 540 });
    note(env, P(t, B.mark - 0.4, B.mark) * f, 'ASK YOUR PLUMBER', [['mark every line + its type', BRAND.orange], ['on the drawing', INK, P(t, B.drawing - 0.3, B.drawing)]], { w: 620 });
  }
  return { from, to, keys, update, draw, words: ['forgiving', 'sump', 'tank', 'upvc', 'underground', 'decide', 'sunlight', 'weaken', 'cover', 'bedding', 'soil', 'crack', 'drainage', 'slope', 'cleaned', 'mark', 'drawing'] };
};
