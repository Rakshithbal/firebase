// Y51 chapter 3 — Light (S3_1–S3_5). Orange arrows label the light sources: the ends (front + back), the top, and a side you're allowed to open;
// S3_2 "instead of a shaft in the centre" a red dashed square flashes in the middle, then the notch on the right side glows orange and is cut out
// (the fill block sinks) — a side courtyard where living meets dining, a sun shaft lights both (warm patches), "you look out into it"; S3_3 a
// slatted cover slides over it, rain stops on the cover while teal air arrows pass out + 3D board "side courtyard: its size and cover · engineer +
// local rules"; S3_4 high ventilator strips glow over two inside walls and warm light arrows pass over them into the inner rooms; S3_5 the stair
// in the living room has a solid side wall (red) that turns into an open rail (teal) and light passes through + 3D board "open rail: safe for
// children? ask your engineer". [VERIFY: courtyard size, cover and rules — engineer / local authority; ventilators — engineer; rail — engineer].
import { W, gcard, chip, win, LABEL, TEAL, RED } from './_ui.js';
export default (env) => {
  const { U, tl, BRAND, INK, HOLD, P } = env;
  const w = W(env), pr = U.prog, C = P.cams;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { ends: w('S3_1', 'ends'), top: w('S3_1', 'top'), side: w('S3_1', 'side'), allowed: w('S3_1', 'allowed'),
    s2: tl.start('S3_2'), middle: w('S3_2', 'middle'), shaft: w('S3_2', 'shaft'), centre: w('S3_2', 'centre'), cut: w('S3_2', 'cut'), courtyard: w('S3_2', 'courtyard'), meets: w('S3_2', 'meets'), dining: w('S3_2', 'dining'),
    lights: w('S3_2', 'lights'), both: w('S3_2', 'both'), look: w('S3_2', 'look'),
    s3: tl.start('S3_3'), cover: w('S3_3', 'cover'), rain: w('S3_3', 'rain'), air: w('S3_3', 'air'), size: w('S3_3', 'size'), eng: w('S3_3', 'engineer'),
    s4: tl.start('S3_4'), borrow: w('S3_4', 'borrow'), high: w('S3_4', 'high'), vent: w('S3_4', 'ventilator'), inside: w('S3_4', 'inside'), daylight: w('S3_4', 'daylight'), darker: w('S3_4', 'darker'), below: w('S3_4', 'below'), priv: w('S3_4', 'private'),
    s5: tl.start('S3_5'), stair: w('S3_5', 'stair'), rail: w('S3_5', 'rail'), solid: w('S3_5', 'solid'), light5: w('S3_5', 'light'), view: w('S3_5', 'view'), eng5: w('S3_5', 'engineer'), children: w('S3_5', 'children') };
  const keys = [HOLD(from + 0.6, Object.assign({}, C.hero, { s: 17.3, yaw: -0.75, pitch: 1.0, fz: 5 })), HOLD(B.ends - 0.3, Object.assign({}, C.hero, { s: 17.3, yaw: -0.6, pitch: 1.0, fz: 5 })),
    HOLD(B.side + 0.2, Object.assign({}, C.hero, { s: 17.3, yaw: -0.2, pitch: 1.0, fz: 5 })), HOLD(B.s2 - 0.2, Object.assign({}, C.hero, { s: 17.3, yaw: -0.1, pitch: 1.0, fz: 5 })),
    HOLD(B.s2 + 0.9, Object.assign({}, C.top, { s: 23, yaw: -0.3, pitch: 0.62, fy: 20 })), HOLD(B.cut - 0.2, Object.assign({}, C.top, { s: 23, yaw: -0.4, pitch: 0.62, fy: 20 })),
    HOLD(B.cut + 0.9, Object.assign({}, C.court, { s: 29.1 })), HOLD(B.look - 0.3, Object.assign({}, C.court, { s: 29.1, yaw: -0.7 })),
    HOLD(B.s3 + 0.6, Object.assign({}, C.court, { s: 24.6, yaw: -1.0, pitch: 1.0, fz: 5 })), HOLD(B.size - 0.5, Object.assign({}, C.court, { s: 24.6, yaw: -0.85, pitch: 1.0, fz: 5 })),
    HOLD(B.eng + 0.1, P.boardCam(P.boards.court, { yaw: -0.25, tx: 1260 })), HOLD(B.s4 - 0.2, P.boardCam(P.boards.court, { yaw: -0.38, tx: 1260 })),
    HOLD(B.s4 + 1.0, Object.assign({}, C.mid, { s: 24.6, yaw: 0.35, pitch: 0.82, fx: 10, fy: 24, fz: 3 })), HOLD(B.below - 0.2, Object.assign({}, C.mid, { s: 24.6, yaw: 0.2, pitch: 0.82, fx: 10, fy: 24, fz: 3 })),
    HOLD(B.s5 + 0.6, Object.assign({}, C.stair)), HOLD(B.light5 - 0.4, Object.assign({}, C.stair, { yaw: -1.1 })),
    HOLD(B.eng5 - 0.2, P.boardCam(P.boards.rail, { yaw: -0.25, tx: 1260 })), HOLD(to + 0.3, P.boardCam(P.boards.rail, { yaw: -0.38, tx: 1260 }))];
  const inWin = (t) => t >= from && t < to;
  let mid = null;
  function update(t) {
    if (!inWin(t)) return;
    if (!mid) mid = P.dashLoop([[9.6, 19], [15.4, 19], [15.4, 23], [9.6, 23]], 5.6, RED, { w: 0.3, h: 0.2 });
    const so = 1 - pr(t, B.s2 + 0.2, B.s2 + 0.8);
    P.sources.set(pr(t, B.ends - 0.2, B.ends + 0.4) * so, pr(t, B.ends, B.ends + 0.6) * so, pr(t, B.top - 0.2, B.top + 0.4) * so, pr(t, B.side - 0.2, B.side + 0.4) * so);
    P.outdoor.set(1, 1, 1);
    mid.set(win(env, t, B.shaft - 0.2, B.cut - 0.2), 1);
    P.courtFill.set(1 - pr(t, B.cut, B.courtyard + 0.3), win(env, t, B.cut - 0.5, B.courtyard + 0.6));
    P.court.set(pr(t, B.lights - 0.6, B.lights + 0.2), pr(t, B.cover - 0.2, B.cover + 0.6), win(env, t, B.rain - 0.2, B.eng), t, pr(t, B.air - 0.2, B.air + 0.6) * (1 - pr(t, B.eng, B.eng + 0.4)));
    P.boards.court.set(pr(t, B.eng - 0.1, B.eng + 0.4) * (1 - pr(t, B.s4 + 0.3, B.s4 + 0.7)));
    // borrowed light
    P.vents.set(pr(t, B.high - 0.3, B.vent + 0.3) * (1 - pr(t, B.s5 - 0.2, B.s5 + 0.3)), pr(t, B.daylight - 0.2, B.darker + 0.4) * (1 - pr(t, B.s5 - 0.2, B.s5 + 0.3)));
    // the stair: solid wall (red) → open rail (teal), light passes
    P.stair.set(pr(t, B.s5 - 0.3, B.s5 + 0.3), pr(t, B.rail - 0.2, B.rail + 0.5) * (1 - win(env, t, B.solid - 0.2, B.light5 - 0.5)) + pr(t, B.light5 - 0.6, B.light5), pr(t, B.light5 - 0.2, B.view + 0.3));
    P.boards.rail.set(pr(t, B.eng5 - 0.3, B.eng5 + 0.2));
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - pr(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Light', from + 0.4);
    const sa = win(env, t, B.ends, B.s2 + 0.6) * f;
    chip(env, 'front', [12.5, -4.5, 10.6], sa, BRAND.orange, 26); chip(env, 'back', [12.5, 44.5, 10.6], sa, BRAND.orange, 26); chip(env, 'top', [21.6, 21, 19.3], sa * pr(t, B.top, B.top + 0.2), BRAND.orange, 26);
    chip(env, 'a side you may open', [-5, 21, 9.8], sa * pr(t, B.side, B.side + 0.2), BRAND.orange, 24);
    const ta = win(env, t, B.s2 - 1.6, B.s2 + 0.2) * f * pr(t, B.ends, B.ends + 0.3);
    gcard(env, ta, 'LIGHT COMES FROM', [['the ends', INK], ['the top', INK, pr(t, B.top - 0.2, B.top)], ['a side you\u2019re allowed to open', BRAND.orange, pr(t, B.side - 0.2, B.side)]], { size: 42 });
    chip(env, 'not a shaft in the centre', [12.5, 21, 6.6], win(env, t, B.shaft, B.cut) * f, RED, 24);
    chip(env, 'side courtyard', [21.6, 21, 9.2], win(env, t, B.courtyard, B.s3) * f, BRAND.orange, 26);
    chip(env, 'living', [16, 14.2, 2.2], win(env, t, B.meets - 0.2, B.s3) * f, LABEL); chip(env, 'dining', [15, 21.5, 2.2], win(env, t, B.dining - 0.1, B.s3) * f, LABEL);
    const ca = win(env, t, B.lights - 0.2, B.s3 - 0.1) * f;
    gcard(env, ca, 'A SIDE COURTYARD', [['lights both spaces', INK], ['you look out into it', TEAL, pr(t, B.look - 0.3, B.look)]], { size: 44 });
    chip(env, 'rain stops here', [21.6, 19.6, 8.0], win(env, t, B.rain + 0.2, B.eng) * f, LABEL, 24); chip(env, 'air passes', [25.2, 21, 11.2], win(env, t, B.air + 0.2, B.eng) * f, TEAL, 24);
    chip(env, 'high ventilator strip', [6.9, 24, 5.6], win(env, t, B.vent, B.s5) * f, BRAND.orange, 24);
    const va = win(env, t, B.borrow - 0.2, B.s5 - 0.1) * f;
    gcard(env, va, 'BORROW LIGHT', [['a high strip over an inside wall', INK], ['bright room \u2192 darker room', BRAND.orange, pr(t, B.darker - 0.5, B.darker)], ['the wall below keeps it private', TEAL, pr(t, B.below - 0.3, B.below)]], { size: 42 });
    const sw = win(env, t, B.solid - 0.2, B.light5 - 0.5); chip(env, 'solid wall', [6.5, 14, 5.2], Math.max(win(env, t, B.s5 + 0.3, B.rail + 0.3), sw) * f, RED, 24); chip(env, 'open rail', [6.2, 15, 6.4], win(env, t, B.rail + 0.4, B.eng5) * (1 - sw) * f, TEAL, 26);
    chip(env, 'light + the view pass', [10.5, 14, 1.6], win(env, t, B.light5, B.eng5) * f, '#B8862F', 24);
  }
  return { from, to, keys, update, draw, words: ['ends', 'top', 'side', 'courtyard', 'living', 'dining', 'cover', 'rain', 'air', 'engineer', 'borrow', 'ventilator', 'private', 'staircase', 'rail', 'children'] };
};
