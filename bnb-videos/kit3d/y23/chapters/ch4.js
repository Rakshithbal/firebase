// Y23 chapter 4 — Storage (S4_1–S4_4). A bundle lies in a mud patch, turns red and sinks a little; it lifts onto concrete blocks; the other two
// sizes arrive on their own blocks with BLANK size tags; a teal tarpaulin is drawn over all three and teal air arrows flow underneath.
// Then two close-up bars: a light orange-brown film ("often not a problem") vs flaking scale in red ("show your engineer").
// [VERIFY: storage advice; when light surface rust is acceptable and when rust is a concern — engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, S, HOLD } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const B = { s1: tl.start('S4_1'), spoiled: w('S4_1', 'spoiled'), ground: w('S4_1', 'ground'), blocks: w('S4_1', 'blocks'), mud: w('S4_1', 'mud'), s2: tl.start('S4_2'), cover: w('S4_2', 'cover'),
    air: w('S4_2', 'air'), stack: w('S4_2', 'stack'), tag: w('S4_2', 'tag'), wrong: w('S4_2', 'wrong'), s3: tl.start('S4_3'), film: w('S4_3', 'film'), problem: w('S4_3', 'problem'),
    s4: tl.start('S4_4'), heavy: w('S4_4', 'heavy'), flakes: w('S4_4', 'flakes'), thinner: w('S4_4', 'thinner'), eng: w('S4_4', 'engineer') };
  const keys = [HOLD(from + 0.6, Object.assign({}, K.storage, { s: 34, yaw: -0.25, fy: 21 })), HOLD(B.blocks - 0.6, Object.assign({}, K.storage, { s: 38, yaw: -0.35, fy: 21 })),
    HOLD(B.s2 + 0.6, K.storage), HOLD(B.stack, Object.assign({}, K.storage, { yaw: -0.2, s: 30, fy: 17 })), HOLD(B.s3 + 0.6, K.rust), HOLD(B.s4 + 0.4, Object.assign({}, K.rust, { s: 96, fx: 18.5 })), HOLD(to + 0.6, Object.assign({}, K.rust, { s: 100, fx: 19.5, yaw: 0.1 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    const lift = P(t, B.blocks - 0.3, B.blocks + 0.7), mudA = P(t, B.s1 - 0.2, B.s1 + 0.6) * (1 - P(t, B.s2 - 0.4, B.s2 + 0.4));
    S.mud.set(mudA);
    const side = P(t, B.s2 - 0.2, B.s2 + 0.6), sep = P(t, B.stack - 0.2, B.stack + 0.8), xs = [12.5 - 3.5 * U.easeInOut(sep), 15, 17.5 + 3.5 * U.easeInOut(sep)];
    S.blocks.set(1, [side, P(t, B.blocks - 0.6, B.blocks - 0.1), side], xs);
    S.bundles.forEach((b, i) => { const mid = i === 1; b.set({ a: mid ? P(t, from, B.s1 + 0.2) : side, x: xs[i], z: mid ? 0.9 * U.easeOut(lift) + Math.sin(Math.PI * lift) * 0.8 : 0.9,
      sink: mid ? 0.18 * P(t, B.mud - 0.4, B.mud + 0.4) * (1 - lift) : 0, tone: mid ? P(t, B.ground - 0.3, B.ground + 0.3) * (1 - lift) : 0, label: 'SIZE', tag: P(t, B.tag - 0.3, B.tag + 0.2) * (1 - P(t, B.s3 - 0.3, B.s3)) }); });
    S.tarp.set(P(t, B.cover - 0.2, B.cover + 1.0)); S.air.set(P(t, B.air - 0.3, B.air + 0.4) * (1 - P(t, B.stack - 0.3, B.stack)), t);
    S.rustLight.set(P(t, B.s3 - 0.3, B.s3 + 0.4)); S.rustHeavy.set(P(t, B.heavy - 0.4, B.heavy + 0.3));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 4, 'Storage', from + 0.4);
    const mid = S.bundles[1].top();
    chip(env, 'in mud and water', mid, P(t, B.ground - 0.1, B.ground + 0.2) * (1 - P(t, B.blocks - 0.3, B.blocks)), RED, 30, 24);
    note(env, P(t, B.ground - 0.4, B.ground) * (1 - P(t, B.s2 - 0.3, B.s2)), 'KEEP BARS OFF THE GROUND', [['on blocks or wooden supports', TEAL, P(t, B.blocks - 0.3, B.blocks)]], { w: 640 });
    note(env, P(t, B.cover - 0.4, B.cover) * (1 - P(t, B.s3 - 0.3, B.s3)), 'COVER FROM RAIN', [['let air move underneath', TEAL, P(t, B.air - 0.3, B.air)], ['each size apart, with a tag', INK, P(t, B.stack - 0.3, B.stack)]]);
    note(env, P(t, B.film - 0.4, B.film) * (1 - P(t, B.s4 - 0.3, B.s4)), 'A LIGHT BROWN FILM OF RUST', [['is common, often not a problem', INK]], { sub: '[confirm with your engineer]', w: 640 });
    chip(env, 'light film', S.rustLight.top, P(t, B.film, B.film + 0.3) * f * (1 - P(t, B.s4 - 0.3, B.s4)), '#2F5F92', 10, 24);
    chip(env, 'flaking · looks thinner', S.rustHeavy.top, P(t, B.flakes - 0.1, B.flakes + 0.2) * f, RED, 10, 24);
    chip(env, 'show your engineer', S.rustHeavy.top, P(t, B.eng - 0.2, B.eng + 0.1) * f, BRAND.orange, 64, 24);
    note(env, P(t, B.heavy - 0.4, B.heavy) * f, 'HEAVY RUST THAT FLAKES OFF', [['a different story', '#FFD2CA', P(t, B.thinner - 0.4, B.thinner)], ['engineer before it goes in', BRAND.orange, P(t, B.eng - 0.3, B.eng)]], { kc: '#FF8A7A', w: 640 });
  }
  return { from, to, keys, update, draw, words: ['spoiled', 'ground', 'blocks', 'cover', 'air', 'separately', 'tag', 'film', 'heavy', 'flakes', 'engineer'] };
};
