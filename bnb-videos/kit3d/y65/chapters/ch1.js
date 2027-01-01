// Y65 chapter 1 — What's under the paint (S1_1–S1_7). The wall section fanned apart: each layer lights orange as it is named (plaster · primer ·
// putty · two top coats) with a short tag; S1_5 a glide to the house's outer face under the cloud ("outside: primers + coatings for the weather");
// S1_6 a second stack with the primer missing slides in, turns blotchy and peels (red); a side lamp rakes across its rough top coat, then across
// the smooth, sanded stack A (teal); S1_7 the stacks sink, two quote boards rise (A lists the layers and ticks, B only a paint name, red
// "LAYERS?"), orange headline "compare the layers". [VERIFY: order and purpose of primer / putty, putty mainly inside, exterior coatings, effects of skipping layers — painter]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), A = C.stackA, B2 = C.stackB;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const B = { layers: w('S1_1', "it's"), job: w('S1_1', 'job'), s2: tl.start('S1_2'), plaster: w('S1_2', 'plaster'), dry: w('S1_2', 'dry'), primer: w('S1_2', 'primer'), grip: w('S1_2', 'grip'), soak: w('S1_2', 'soaking'),
    s3: tl.start('S1_3'), putty: w('S1_3', 'putty'), dents: w('S1_3', 'dents'), sanded: w('S1_3', 'sanded'), s4: tl.start('S1_4'), top: w('S1_4', 'top'), more: w('S1_4', 'more'),
    s5: tl.start('S1_5'), weather: w('S1_5', 'weather'), s6: tl.start('S1_6'), months: w('S1_6', 'months'), patchy: w('S1_6', 'patchy'), peel: w('S1_6', 'peeling'), rough: w('S1_6', 'rough'), light: w('S1_6', 'light'),
    s7: tl.start('S1_7'), quotes: w('S1_7', 'quotes'), layers2: w('S1_7', 'layers'), name: w('S1_7', 'name') };
  const keys = [HOLD(from + 0.6, cam(K.stack, { s: 54, yaw: -0.6 })), HOLD(B.plaster - 0.2, cam(K.stack, { s: 70, yaw: -0.75, fx: 8, fz: 2.2 })), HOLD(B.s3 + 0.1, cam(K.stack, { s: 66, yaw: -0.45, fx: 9.4 })),
    HOLD(B.s4 + 0.1, cam(K.stack, { s: 74, yaw: -0.3, fx: 10.2, fy: 8.2 })), HOLD(B.s5 + 0.1, cam(K.ext, { s: 30, yaw: -1.1 })),
    HOLD(B.s6 + 0.1, cam(K.stackB, { s: 50, yaw: -0.3 })), HOLD(B.rough - 0.3, cam(K.stackB, { s: 58, yaw: -0.18, fx: 14 })),
    HOLD(B.s7 + 0.2, cam(K.quotes, {})), HOLD(to + 0.4, cam(K.quotes, { s: 58, yaw: -0.06 }))];
  const inWin = (t) => t >= from && t < to;
  const win = (t, a, b) => P(t, a - 0.2, a + 0.3) * (1 - P(t, b - 0.3, b + 0.1));
  function update(t) {
    if (!inWin(t)) return;
    C.walls.set({ store: { kind: 'dist', paint: 1 }, child: { kind: 'emul', paint: 1 }, bath: { kind: 'bath', paint: 1, tiles: 1 } });
    const sink = P(t, B.s7 - 0.1, B.s7 + 0.6);
    const hi = { 0: win(t, B.plaster, B.primer), 1: win(t, B.primer, B.s3), 2: win(t, B.putty, B.s4), 3: win(t, B.top, B.s5), 4: win(t, B.top, B.s5) };
    const smooth = P(t, B.light + 0.2, B.light + 0.8);
    A.set({ show: 1 - sink, fan: 1, hi, rough: 0, glow: smooth * (1 - sink), glowCol: TEAL });
    B2.set({ show: P(t, B.s6 - 0.2, B.s6 + 0.7) * (1 - sink), fan: 1, blotch: P(t, B.patchy - 0.2, B.patchy + 0.4), peel: P(t, B.peel - 0.1, B.peel + 0.8), rough: P(t, B.rough - 0.2, B.rough + 0.4) });
    C.lamp.set(P(t, B.rough - 0.3, B.rough + 0.1) * (1 - sink), 11.6 + 0 * smooth, 7.6);
    C.weather.set({ cloud: win(t, B.s5, B.s6), rain: win(t, B.s5 + 0.4, B.s6), t });
    C.quoteA.set(P(t, B.s7, B.s7 + 0.8)); C.quoteB.set(P(t, B.s7 + 0.1, B.s7 + 0.9));
    const n = [B.layers2 - 0.4, B.layers2 - 0.1, B.layers2 + 0.2, B.layers2 + 0.5].reduce((a, t0) => a + P(t, t0, t0 + 0.3), 0); C.quoteA.redraw('a' + Math.round(n * 20), n);
    const r = P(t, B.name - 0.2, B.name + 0.3); C.quoteB.redraw('b' + Math.round(r * 20), r);
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 1, "What's under the paint", from + 0.4);
    note(env, P(t, B.layers - 0.3, B.layers) * (1 - P(t, B.s2 - 0.3, B.s2)), 'A PAINTED WALL', [['not one coat: layers', INK], ['each one has a job', BRAND.orange, P(t, B.job - 0.3, B.job)]], { w: 600 });
    const fa = 1 - P(t, B.s5 - 0.3, B.s5);
    chip(env, 'plaster · dry, clean, sound', A.top(0), win(t, B.plaster, B.primer), '#2F5F92', 10, 26);
    chip(env, 'primer · even grip, no patchy soaking', A.top(1), win(t, B.primer, B.s3), '#2F5F92', 10, 26);
    chip(env, 'putty (inside) · fills dents, sanded smooth', A.top(2), win(t, B.putty, B.s4), '#2F5F92', 10, 26);
    chip(env, 'top coat · usually more than one', A.top(4), win(t, B.top, B.s5), BRAND.orange, 10, 26);
    note(env, win(t, B.s5 + 0.2, B.s6), 'OUTSIDE WALLS', [['primers + coatings', INK], ['meant for the weather', TEAL, P(t, B.weather - 0.4, B.weather)]], { w: 600 });
    chip(env, 'no primer', B2.top(0), P(t, B.s6 + 0.5, B.s6 + 0.9) * (1 - P(t, B.s7 - 0.3, B.s7)), RED, 10, 26);
    note(env, win(t, B.months - 0.3, B.s7), 'SKIPPED A LAYER?', [['it shows months later', RED], ['patchy · peeling · rough', INK, P(t, B.patchy - 0.2, B.patchy + 0.2)]], { w: 600 });
    chip(env, 'sanded smooth', A.top(4), P(t, B.light + 0.3, B.light + 0.7) * (1 - P(t, B.s7 - 0.3, B.s7)), TEAL, 10, 26);
    note(env, P(t, B.quotes - 0.4, B.quotes) * f, 'COMPARING QUOTES?', [['compare the layers', BRAND.orange], ['not just the paint name', INK, P(t, B.name - 0.4, B.name)]], { w: 600, y: 330 });
  }
  return { from, to, keys, update, draw, words: ['layers', 'job', 'plaster', 'dry', 'primer', 'grip', 'putty', 'sanded', 'top', 'outside', 'weather', 'months', 'patchy', 'peeling', 'rough', 'compare', 'name'] };
};
