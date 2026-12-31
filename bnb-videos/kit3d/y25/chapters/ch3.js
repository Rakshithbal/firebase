// Y25 chapter 3 — Video inspections (S3_1–S3_4). A generic phone rises front-right with a LIVE inspection view (sample, no real app look).
// S3_2: an orange trace walks the plot boundary from the gate; marker pins pop at the road, the gate and the buildings next door.
// S3_3: "anyone living there?" slab; the neighbour's wall edges over the line in red (also on the phone view).
// S3_4: a teal "trusted visit" slab + a SAMPLE site photo card with a date stamp settle beside the plot. Wording: [VERIFY: advocate] (package).
import { W } from './_ui.js'; import { hl } from './_hl.js'; import { noteFace, liveScreen } from '../../kit/nriverify25.js';
export function photoFace(x, w, h) {
  x.fillStyle = '#FBF6EE'; x.fillRect(0, 0, w, h); const X = 30, Y = 30, PW = w - 60, PH = 400;
  x.fillStyle = '#F6D3AE'; x.fillRect(X, Y, PW, PH); x.fillStyle = '#D9A274'; x.fillRect(X, Y + PH * 0.62, PW, PH * 0.38);
  x.fillStyle = '#F4E6D4'; x.fillRect(X + 120, Y + 130, 210, 130); x.fillStyle = '#B5714A'; x.fillRect(X + 108, Y + 118, 234, 16); x.fillStyle = '#7A4A2C'; x.fillRect(X + 205, Y + 190, 40, 70);
  x.fillStyle = '#F3C68C'; x.fillRect(X + 140, Y + 165, 40, 34); x.fillRect(X + 270, Y + 165, 40, 34);
  x.fillStyle = 'rgba(42,28,20,0.78)'; x.fillRect(X + PW - 230, Y + PH - 56, 214, 42); x.fillStyle = '#FFE3CC'; x.font = '800 22px Inter, Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DD \u00B7 MM \u00B7 YYYY', X + PW - 123, Y + PH - 34);
  x.fillStyle = '#3A2A20'; x.font = '700 46px Cormorant, Georgia'; x.fillText('dated site photo', w / 2, 500); x.fillStyle = '#7A6656'; x.font = '700 22px Inter, Arial'; x.fillText('SAMPLE  \u00B7  NOT A REAL PHOTO', w / 2, 560);
}
export default (env) => {
  const { U, tl, O, BRAND, V, HOLD, N } = env; const w = W(env), P = U.prog;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const B = { see: w('S3_1', 'see'), live: w('S3_1', 'live'), clip: w('S3_1', 'clip'), s2: tl.start('S3_2'), walk: w('S3_2', 'walk'), road: w('S3_2', 'road'), gate: w('S3_2', 'gate'), bld: w('S3_2', 'buildings'),
    s3: tl.start('S3_3'), matches: w('S3_3', 'matches'), living: w('S3_3', 'living'), wall: w('S3_3', 'wall'), line: w('S3_3', 'line'), s4: tl.start('S3_4'), rel: w('S3_4', 'relative'), eng: w('S3_4', 'engineer'), dated: w('S3_4', 'dated') };
  const C = V.cams;
  const BND = Object.assign({}, C.boundary), WALL = Object.assign({}, C.plot, { s: 34, fx: 27, fy: 27, fz: 4, tx: 1240, ty: 620, yaw: -0.75, pitch: 0.92 });
  const keys = [HOLD(from + 0.7, Object.assign({}, C.phone, { s: 40 })), HOLD(B.live + 0.2, Object.assign({}, C.phone, { s: 47 })), HOLD(B.s2 + 0.4, BND), HOLD(B.bld + 0.2, Object.assign({}, BND, { yaw: -0.48 })),
    HOLD(B.living - 0.2, Object.assign({}, C.plot, { s: 26, fx: 15, fy: 22, fz: 8, tx: 1200 })), HOLD(B.wall + 0.3, WALL), HOLD(B.s4 + 0.1, Object.assign({}, WALL, { yaw: -0.65 })), HOLD(B.s4 + 1.3, Object.assign({}, C.plot, { s: 36, fx: 11, fy: 7, fz: 8, tx: 1220, ty: 560 })), HOLD(to + 0.6, Object.assign({}, C.plot, { s: 37, fx: 11, fy: 7, fz: 8, tx: 1220, ty: 560, yaw: -0.5 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    V.gate.set(P(t, from + 0.2, from + 1.0)); V.phone.set(P(t, B.see - 0.5, B.see + 0.3));
    const wallK = P(t, B.wall - 0.2, B.line + 0.2), lbl = t > B.wall - 0.2 ? 'wall over the line?' : t > B.living - 0.2 ? 'anyone living here?' : t > B.bld ? 'buildings next door' : t > B.gate ? 'the gate' : t > B.road ? 'the road' : t > B.walk ? 'walk the boundary' : 'live from the site';
    const rec = (Math.floor(t * 1.5) % 2) ? 1 : 0.25; V.phone.paint(lbl + rec + Math.round(wallK * 8), (x, W2, H2) => liveScreen(x, W2, H2, { rec, wall: wallK, label: lbl }));
    V.boundary.set(P(t, B.walk - 0.3, B.s3 - 0.2), 1 - 0.5 * P(t, B.s4, B.s4 + 0.6));
    V.markers.road.set(P(t, B.road - 0.2, B.road + 0.2)); V.markers.gate.set(P(t, B.gate - 0.2, B.gate + 0.2)); V.markers.left.set(P(t, B.bld - 0.2, B.bld + 0.2)); V.markers.right.set(P(t, B.bld + 0.1, B.bld + 0.5));
    V.neighbourWall.set(P(t, from + 0.2, from + 1.2), wallK, P(t, B.wall, B.line));
    const n0 = V.notes[0]; n0.paint('liv', (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'ask', title: 'is anyone\nliving there?' }));
    n0.set(P(t, B.living - 0.3, B.living + 0.2) * (1 - P(t, B.wall - 0.4, B.wall)), [12, 20, 12], { w: 6, h: 6 });
    const n1 = V.notes[1]; n1.paint('vis', (x, W2, H2) => noteFace(x, W2, H2, { kicker: 'if you can', title: 'a trusted\nvisit', sub: 'relative or engineer', accent: '#1FA39A' }));
    n1.set(P(t, B.rel - 0.3, B.rel + 0.2), [6.5, 7, 9.5], { w: 6.6, h: 6.6, color: '#1E7C75' });
    const ph = V.docs[0]; ph.paint('photo', photoFace); ph.set(P(t, B.dated - 0.4, B.dated + 0.1), [14.8, 6.5, 9.5], { w: 5.6, rotY: 0.42, roll: -0.05 });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 3, 'Video inspections', from + 0.4);
    hl(env, 'SEE IT LIVE', 'a live video call from the site', P(t, B.live - 0.3, B.live) * (1 - P(t, B.s2 - 0.4, B.s2)) * f, BRAND.orange, 'not a recorded clip');
    hl(env, 'WALK THE BOUNDARY', 'slowly, all the way round', P(t, B.walk - 0.3, B.walk) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, null, 'road \u00B7 gate \u00B7 buildings next door');
    hl(env, 'CHECK IT MATCHES', 'the plan and the papers', P(t, B.matches - 0.3, B.matches) * (1 - P(t, B.wall - 0.5, B.wall - 0.2)) * f);
    hl(env, 'A NEIGHBOUR\u2019S WALL', 'inside the line?', P(t, B.wall - 0.3, B.wall) * (1 - P(t, B.s4 - 0.4, B.s4)) * f, '#FF8A7A', '', '[confirm with an advocate]');
    hl(env, 'IF YOU CAN', 'someone you trust visits too', P(t, B.s4 - 0.2, B.s4 + 0.2) * f, '#9FE3D6', 'and sends dated photos');
    [['road', V.markers.road, B.road], ['gate', V.markers.gate, B.gate], ['next door', V.markers.left, B.bld], ['next door', V.markers.right, B.bld + 0.3]].forEach(([s, m, t0]) => {
      const k = P(t, t0, t0 + 0.3) * (1 - P(t, B.living - 0.6, B.living - 0.3)); if (k <= 0) return; const p = env.scr(...m.top); O.tag(s, p[0], p[1] - 16, 22, '#fff', '#A8532C', k, U.backOut(k)); });
    if (t > B.wall + 0.2 && t < B.s4) { const p = env.scr(...V.neighbourWall.mid()); env.ring(p, t, B.wall + 0.2, '#D93A2B', 14, 170); }
  }
  return { from, to, keys, update, draw, words: ['live', 'boundary', 'gate', 'living', 'wall', 'dated'] };
};
