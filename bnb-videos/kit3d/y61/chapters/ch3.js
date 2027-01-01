// Y61 chapter 3 — Room by room (S3_1–S3_7). The small house floor in zones: all zones flash orange on "one tile for the whole house" (red chip), then
// each zone lights in turn as the camera glides: living (footprints + a dragged chair with a scratch line), bedroom, kitchen (an oil drop), bathroom +
// balcony (water on the floor), parking (car + scooter). S3_7 a wall panel rises behind the kitchen counter with lighter wall tiles; a wall tile slides
// onto the floor, cracks red, then goes back to the wall in teal. [VERIFY: tile types per room / parking / outdoors; no wall tiles on floors — supplier / engineer]
import { W, chip, note, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, C, HOLD } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o), Z = C.zones, Pr = C.props;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { one: w('S3_1', 'one'), room: w('S3_1', 'room'), s2: tl.start('S3_2'), dragged: w('S3_2', 'dragged'), harder: w('S3_2', 'harder'), s3: tl.start('S3_3'), choice: w('S3_3', 'choice'),
    s4: tl.start('S3_4'), oil: w('S3_4', 'oil'), wipe: w('S3_4', 'wipe'), s5: tl.start('S3_5'), balc: w('S3_5', 'balconies'), grip: w('S3_5', 'grip'), s6: tl.start('S3_6'), heavy: w('S3_6', 'heavy'), not: w('S3_6', 'not'),
    s7: tl.start('S3_7'), walls: w('S3_7', 'walls'), lighter: w('S3_7', 'lighter'), never: w('S3_7', 'never'), floor: w('S3_7', 'floor') };
  const at = (k, dz = 2) => { const c = Z.at(k); return [c[0], c[1], c[2] + dz]; };
  const zc = (k, o) => { const c = Z.at(k); return cam(K.zone, Object.assign({ fx: c[0], fy: c[1] }, o)); };
  const keys = [HOLD(from + 0.6, cam(K.house, { s: 22, yaw: -0.4 })), HOLD(B.s2 + 0.1, zc('living', { s: 46, yaw: -0.2 })), HOLD(B.s3 + 0.1, zc('bedroom', { s: 44, yaw: 0.1 })),
    HOLD(B.s4 + 0.1, zc('kitchen', { s: 56, yaw: -0.45 })), HOLD(B.s5 + 0.1, cam(K.zone, { fx: 15, fy: 33, s: 34, yaw: -0.1, pitch: 0.9 })), HOLD(B.s6 + 0.1, zc('parking', { s: 44, yaw: -0.5 })),
    HOLD(B.s7 + 0.1, cam(K.zone, { fx: 6, fy: 29, fz: 3.2, s: 54, yaw: -1.3, pitch: 0.92 })), HOLD(B.never + 0.1, cam(K.zone, { fx: 8.2, fy: 30.1, fz: 0.8, s: 108, yaw: -1.3, pitch: 0.98, tx: 1150, ty: 560 })), HOLD(to + 0.4, cam(K.house, { s: 23, yaw: -0.3 }))];
  const inWin = (t) => t >= from && t < to;
  const win = (t, a, b) => P(t, a - 0.2, a + 0.4) * (1 - P(t, b - 0.3, b + 0.1));
  function update(t) {
    if (!inWin(t)) return;
    const all = P(t, B.one - 0.1, B.one + 0.3) * (1 - P(t, B.room - 0.2, B.room + 0.3));
    Z.set({ parking: Math.max(all, win(t, B.s6, B.s7)), living: Math.max(all, win(t, B.s2, B.s3)), kitchen: Math.max(all, win(t, B.s4, B.s5), win(t, B.walls, to)), bathroom: Math.max(all, win(t, B.s5, B.s6)),
      bedroom: Math.max(all, win(t, B.s3, B.s4)), balcony: Math.max(all, win(t, B.s5 + 0.6, B.s6)) }, t > B.s5 - 0.3 && t < B.s6 - 0.3 ? TEAL : BRAND.orange);
    Pr.fp(P(t, B.s2, B.s2 + 0.8) * (1 - P(t, B.s3, B.s3 + 0.5))); Pr.chair(P(t, B.dragged - 0.2, B.dragged + 1.0)); Pr.scratch(P(t, B.dragged - 0.1, B.dragged + 1.0) * (1 - P(t, B.s3, B.s3 + 0.5)));
    Pr.oil(P(t, B.oil - 0.2, B.oil + 0.4) * (1 - P(t, B.s5, B.s5 + 0.5))); Pr.water(P(t, B.s5 + 0.3, B.s5 + 0.9) * (1 - P(t, B.s6, B.s6 + 0.5)));
    Pr.wallPanel(t < B.walls - 0.6 ? 1 : P(t, B.walls - 0.2, B.walls + 0.8));
    const back = P(t, B.floor + 0.4, B.floor + 1.2);
    C.wallTile.set({ show: P(t, B.walls - 0.2, B.walls + 0.8), move: P(t, B.never - 0.3, B.never + 0.7) * (1 - back), crack: P(t, B.never + 0.5, B.never + 1.1) * (1 - P(t, B.floor + 0.5, B.floor + 0.8)), fixed: P(t, B.floor + 0.6, B.floor + 1.0),
      zone: Math.max(win(t, B.walls, to), 0) });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Room by room', from + 0.4);
    chip(env, 'one tile for the whole house?', at('living', 3), P(t, B.one - 0.1, B.one + 0.3) * (1 - P(t, B.room - 0.3, B.room)), RED, 40, 26, -160);
    note(env, P(t, B.room - 0.3, B.room) * (1 - P(t, B.s2 - 0.2, B.s2 + 0.2)), 'WALK THROUGH THE HOUSE', [['room by room', TEAL]], { w: 600 });
    chip(env, 'living · feet + furniture', at('living', 3), win(t, B.s2, B.harder), '#2F5F92', 60, 24);
    chip(env, 'harder, denser floor tile', at('living', 3), win(t, B.harder, B.s3), TEAL, 60, 24);
    chip(env, 'bedroom · less wear, more choice', at('bedroom', 3), win(t, B.s3 + 0.3, B.s4), '#2F5F92', 60, 24);
    chip(env, 'kitchen · oil + water spills', at('kitchen', 3.5), win(t, B.oil - 0.2, B.wipe), '#2F5F92', 60, 24, 60);
    chip(env, 'easy to wipe · not too slippery', at('kitchen', 3.5), win(t, B.wipe, B.s5), TEAL, 60, 24, 60);
    chip(env, 'bathroom · wet', at('bathroom', 2), win(t, B.s5 + 0.2, B.s6), '#3E8EDB', 40, 24);
    chip(env, 'balcony · wet', at('balcony', 2), win(t, B.balc, B.s6), '#3E8EDB', 40, 24);
    note(env, win(t, B.grip - 0.4, B.s6), 'WET AREAS', [['a dense tile with a grip surface', TEAL]], { w: 680 });
    chip(env, 'parking + outdoor paths', at('parking', 3.5), win(t, B.s6 + 0.2, B.heavy), '#2F5F92', 60, 24);
    note(env, win(t, B.heavy - 0.3, B.s7), 'ASK YOUR SUPPLIER', [['made for heavy use + outdoor weather', INK], ['not every floor tile is', '#FFB37E', P(t, B.not - 0.3, B.not)]], { w: 720 });
    chip(env, 'lighter wall tiles', [3.8, 28.9, C.at.ZF1 + 7.6], win(t, B.lighter - 0.2, B.never), '#2F5F92', 30, 24);
    const wt = C.wallTile.at();
    chip(env, 'never a wall tile on a floor', wt, P(t, B.never + 0.6, B.never + 1.0) * (1 - P(t, B.floor + 0.3, B.floor + 0.6)), RED, 60, 26);
    chip(env, 'wall tiles stay on walls', wt, P(t, B.floor + 0.8, B.floor + 1.1) * f, TEAL, 60, 26);
  }
  return { from, to, keys, update, draw, words: ['one', 'whole', 'room', 'living', 'harder', 'bedrooms', 'choice', 'kitchen', 'wipe', 'bathrooms', 'balconies', 'grip', 'parking', 'heavy', 'walls', 'never', 'floor'] };
};
