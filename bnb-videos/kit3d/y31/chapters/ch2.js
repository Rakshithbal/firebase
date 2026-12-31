// Y31 chapter 2 — Placement (S2_1–S2_8). Plan view, kitchen as a low block: it glows orange in the south-east corner (back-left), slides to the
// north-west corner in a softer glow, the north-east corner stays neutral grey; back in the south-east, a red dotted sightline runs from the main door
// into the kitchen door, then a short screen wall rises and the line (teal) stops at it. A ghost upper floor drops in: a toilet stacked over the kitchen
// (red column), then the upper blocks rearrange so wet areas line up (teal columns). A 3D signboard: "Show your consultant the full plan".
import { card, chip, wordOf, SOFT, TEAL, RED } from './_y31.js';
export default (env) => {
  const { U, tl, O, K, HOLD, BRAND, INK } = env; const P = U.prog, w = wordOf(env); const k = K.kitchen, C = K.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const B = { prefers: w('S2_1', 'prefers'), se: w('S2_1', 'southeast'), s2: tl.start('S2_2'), nw: w('S2_2', 'northwest'), alt: w('S2_2', 'alternative'), s3: tl.start('S2_3'), avoided: w('S2_3', 'avoided'),
    ne: w('S2_3', 'northeast'), visible: w('S2_3', 'visible'), door: w('S2_3', 'door'), s4: tl.start('S2_4'), around: w('S2_4', 'around'), s5: tl.start('S2_5'), wall: w('S2_5', 'wall'), toilet: w('S2_5', 'toilet'),
    below: w('S2_5', 'below'), above: w('S2_5', 'above'), pooja: w('S2_5', 'pooja'), s6: tl.start('S2_6'), hyg: w('S2_6', 'hygienic'), s7: tl.start('S2_7'), stacking: w('S2_7', 'stacking'),
    kok: w('S2_7', 'kitchen'), tot: w('S2_7', 'toilet'), simple: w('S2_7', 'simple'), s8: tl.start('S2_8'), consultant: w('S2_8', 'consultant'), every: w('S2_8', 'every') };
  const TOP = Object.assign({}, C.top), GH = Object.assign({}, C.ghost);
  const SIGNV = Object.assign({}, C.house, { s: 34, yaw: -0.3, pitch: 0.85, fx: 19.5, fy: 5, fz: 5 });
  const keys = [HOLD(from + 1.0, Object.assign({}, TOP, { s: 19.5, yaw: -0.28 })), HOLD(B.s2 - 0.2, Object.assign({}, TOP, { s: 20, yaw: -0.2 })),
    HOLD(B.s3 + 0.6, Object.assign({}, TOP, { s: 20.5, yaw: -0.12, fy: 19 })), HOLD(B.s4 - 0.2, Object.assign({}, TOP, { s: 21, yaw: -0.2, fy: 19 })),
    HOLD(B.s5 + 0.2, GH), HOLD(B.s7 - 0.3, Object.assign({}, GH, { yaw: -0.68 })), HOLD(B.s7 + 0.9, Object.assign({}, GH, { yaw: -0.5, s: 16.5 })),
    HOLD(B.s8 + 1.0, SIGNV), HOLD(to + 0.4, Object.assign({}, SIGNV, { yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  const SE = K.corners.pos.SE, NW = K.corners.pos.NW;
  // kitchen position: SE → NW (on "north-west") → back to SE before "visible"
  const kpos = (t) => { const a = env.smooth(P(t, B.nw - 0.7, B.alt)), b = env.smooth(P(t, B.ne + 0.7, B.visible - 0.15)); const x = U.lerp(U.lerp(SE[0], NW[0], a), SE[0], b), y = U.lerp(U.lerp(SE[1], NW[1], a), SE[1], b); return [x, y]; };
  const DOOR = () => [K.house.dx, 6.3, env.K.ZF + 0.1];
  function update(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    K.compass.set(P(t, from + 0.2, from + 1.6)); K.dining.set(1 - P(t, from, from + 0.8)); const [x, y] = kpos(t); k.at(x, y); k.walls(2.8);
    const moving = x !== SE[0] || y !== SE[1];
    k.glow((P(t, B.se - 0.3, B.se + 0.3) * (1 - 0.45 * P(t, B.nw - 0.7, B.alt))) * (1 - P(t, B.ne - 0.4, B.ne + 0.2)) + 0.5 * U.win(t, B.visible - 0.1, B.s4 + 0.4, 0.3), U.win(t, B.visible - 0.1, B.s4 + 0.4, 0.3) > 0.01 ? RED : BRAND.orange);
    K.corners.mark('SE', P(t, B.se - 0.2, B.se + 0.3) * (1 - P(t, B.visible - 0.6, B.visible - 0.2)), BRAND.orange, moving ? 0.5 : 0.15);
    K.corners.mark('NW', P(t, B.nw - 0.2, B.nw + 0.3) * (1 - P(t, B.visible - 0.6, B.visible - 0.2)), '#F79A5E', 0.25);
    K.corners.mark('NE', P(t, B.ne - 0.2, B.ne + 0.3) * (1 - P(t, B.visible - 0.6, B.visible - 0.2)), '#6F7F92', 0.5);
    // sightline: main door → kitchen door (red), then a screen wall rises and the line stops at it (teal)
    const kd = [SE[0] + k.door.c, SE[1] - 0.6, env.K.ZF + 0.1], sc = P(t, B.s4 - 0.2, B.s4 + 0.8);
    K.screen.set(sc * (1 - P(t, B.s5 + 0.4, B.s5 + 1.2)), K.house.dx, 12.0, 4.4, sc);
    if (sc < 0.3) K.sight.set(P(t, B.visible - 0.1, B.door + 0.3) * (1 - P(t, B.s4 - 0.2, B.s4)), [DOOR(), kd], RED);
    else K.sight.set(1 - P(t, B.s5 + 0.2, B.s5 + 0.8), [DOOR(), [K.house.dx, 11.4, env.K.ZF + 0.1]], TEAL);
    // ghost upper floor + stacking
    const g = P(t, B.s5 - 0.3, B.s5 + 1.0) * (1 - P(t, B.s8 - 0.2, B.s8 + 0.8)); K.upper.set(g, P(t, B.kok - 0.4, B.tot + 0.4));
    K.upper.stack(g * P(t, B.below - 0.3, B.below + 0.2) * (1 - P(t, B.kok - 0.4, B.kok)), g * P(t, B.tot + 0.2, B.tot + 0.7));
    K.sign.set(P(t, B.s8 - 0.1, B.s8 + 0.7) * f, 'consultant', 21.6, 2.6, 0.3, 1.45); }
  function draw(t) { if (!inWin(t)) return; const f = 1 - P(t, to - 0.5, to);
    env.chapterCard(t, 2, 'Placement', from + 0.4);
    const a1 = P(t, B.prefers - 0.3, B.prefers + 0.1) * (1 - P(t, B.s3 - 0.4, B.s3)); card(env, 'TRADITIONAL GUIDANCE', ['Most often: the south-east', t > B.nw - 0.2 ? ['Alternative: the north-west', '#F7A06A'] : ['part of the house', INK]], a1 * P(t, from + 3.0, from + 3.4), { size: 44 });
    chip(env, 'south-east', [SE[0] + 5, SE[1] + 5.5, 3], P(t, B.se - 0.1, B.se + 0.3) * (1 - P(t, B.visible - 0.6, B.visible - 0.2)), BRAND.orange, -80, 26);
    chip(env, 'north-west · an alternative', [NW[0] + 5, NW[1] + 5.5, 3], P(t, B.nw + 0.2, B.nw + 0.6) * (1 - P(t, B.ne - 0.5, B.ne - 0.1)), '#C8662E', -80, 24);
    chip(env, 'north-east · usually avoided', [8, 11.5, 1.3], P(t, B.ne - 0.1, B.ne + 0.3) * (1 - P(t, B.visible - 0.6, B.visible - 0.2)), '#5E6B7B', -70, 24);
    const a2 = P(t, B.avoided - 0.3, B.avoided + 0.1) * (1 - P(t, B.s4 - 0.4, B.s4)); card(env, 'COMMONLY AVOIDED', ['The north-east corner', t > B.visible - 0.3 ? ['In view of the main door', RED] : ['', INK]].filter((l) => (Array.isArray(l) ? l[0] : l)), a2, { size: 44 });
    chip(env, 'main door', DOOR(), P(t, B.visible - 0.1, B.visible + 0.3) * (1 - P(t, B.s5, B.s5 + 0.4)), '#1B4373', -70, 22);
    chip(env, 'a short screen wall', [K.house.dx + 2.2, 12.0, env.K.ZF + 2.8], P(t, B.s4 + 0.4, B.s4 + 0.8) * (1 - P(t, B.s5 + 0.3, B.s5 + 0.8)), TEAL, -60, 22);
    const a3 = P(t, B.s5 - 0.3, B.s5 + 0.1) * (1 - P(t, B.s6 - 0.4, B.s6)); card(env, 'MANY FAMILIES PREFER', ['No shared wall with a toilet', 'no toilet or pooja room', 'right above or below'], a3, { size: 42 });
    const up = K.upper; chip(env, 'toilet above the kitchen', up.topT(), P(t, B.above - 0.1, B.above + 0.3) * (1 - P(t, B.kok - 0.5, B.kok - 0.1)), RED, -60, 24);
    const a4 = P(t, B.s6 - 0.3, B.s6 + 0.1) * (1 - P(t, B.s7 - 0.4, B.s7)); card(env, 'PRACTICAL SENSE OFTEN AGREES', ['Away from toilets:', ['more hygienic', TEAL]], a4, { size: 44 });
    const a5 = P(t, B.stacking - 0.3, B.stacking + 0.1) * (1 - P(t, B.s8 - 0.4, B.s8)); card(env, 'STACK THE WET AREAS', ['Kitchen over kitchen', 'toilet over toilet', ['simpler pipes', TEAL]], a5, { size: 44 });
    chip(env, 'kitchen over kitchen', up.topK(), P(t, B.kok + 0.6, B.kok + 1.0) * (1 - P(t, B.s8 - 0.4, B.s8)), TEAL, -60, 22); chip(env, 'toilet over toilet', up.topT(), P(t, B.tot + 0.5, B.tot + 0.9) * (1 - P(t, B.s8 - 0.4, B.s8)), TEAL, -60, 22); }
  return { from, to, keys, update, draw, words: ['southeast', 'northwest', 'alternative', 'avoided', 'northeast', 'visible', 'door', 'toilet', 'below', 'above', 'pooja', 'hygienic', 'stacking', 'pipes', 'consultant', 'every', 'floor'] };
};
