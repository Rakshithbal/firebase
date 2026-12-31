// Y35 part 0 — OPENING (0 – S1_1). L1 a ranked board of blank names rises in front of the house ("lists of names"), flashes red on "rank brands"
// and folds away; L2 wide on the house ("where the water comes from"); L3 the three zones glow one by one on their words (terrace · bathroom ·
// ground); L4 the generic product types line up on the tile, orange headline "Right type, right area" and the title "Waterproofing · compare by type".
import { W, chip, note, TEAL } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, C, ctx, INK } = env;
  const w = W(env), P = U.prog, K = C.cams, cam = (b, o) => Object.assign({}, b, o);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tNames = w('L1', 'names'), tRank = w('L1', 'rank'), L2 = tl.start('L2'), tComes = w('L2', 'comes'), L3 = tl.start('L3');
  const Z = [w('L3', 'terrace'), w('L3', 'bathroom'), w('L3', 'ground')], L4 = tl.start('L4'), tTypes = w('L4', 'types'), tArea = w('L4', 'area'), TITLE = w('L4', 'tested') - 1.6;
  const PR = ['tin', 'pair', 'roll', 'dark', 'sack', 'crystal'];
  const keys = [HOLD(0, cam(K.board, { s: 68, yaw: -0.25, fy: 1.6, fz: 3.6 })), HOLD(tRank, cam(K.board, { s: 76, yaw: -0.1, fy: 1.6, fz: 3.6 })),
    HOLD(L2 + 0.3, cam(K.wide, { s: 14.5 })), HOLD(L3 + 0.3, cam(K.house, { s: 21, yaw: -0.42, fz: 11, ty: 600 })), HOLD(L4 + 0.3, cam(K.props, { s: 30, fy: 4, fz: 2.5, ty: 640 })), HOLD(TITLE, cam(K.wide, { s: 15, yaw: -0.3 })), HOLD(to + 0.4, cam(K.wide, { s: 15.5, yaw: -0.24 }))];
  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const red = P(t, tRank - 0.1, tRank + 0.3); C.ranked.set(P(t, 0.2, 1.1) * (1 - P(t, L2 - 0.3, L2 + 0.4))); C.ranked.redraw('r' + Math.round(red * 8), red);
    const za = Z.map((z, i) => P(t, z - 0.15, z + 0.35) * (1 - P(t, L4 - 0.2, L4 + 0.4))); C.zones.set(za);
    PR.forEach((k, i) => C.products[k].set(P(t, tTypes - 0.6 + i * 0.22, tTypes - 0.1 + i * 0.22)));
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    chip(env, 'a list of names?', C.ranked.top, P(t, tNames - 0.2, tNames + 0.2) * (1 - P(t, tRank - 0.2, tRank)), '#4A5F7A', 10, 26);
    chip(env, 'no brand ranking here', C.ranked.top, P(t, tRank + 0.1, tRank + 0.5) * (1 - P(t, L2 - 0.4, L2)), '#D93A2B', 10, 26);
    note(env, P(t, tComes - 0.5, tComes) * (1 - P(t, L3 - 0.3, L3)), 'THE RIGHT WATERPROOFING', [['depends on where the water comes from', INK]], { w: 720 });
    const lab = ['terrace · rain + sun', 'bathroom · daily water', 'foundation · the ground'], fa = 1 - P(t, L4 - 0.3, L4);
    lab.forEach((s, i) => chip(env, s, C.zones.at[i], P(t, Z[i], Z[i] + 0.3) * fa, '#2F5F92', [40, -30, 20][i], 24, [0, 190, -60][i]));
    note(env, P(t, tArea - 0.4, tArea) * (1 - P(t, TITLE - 0.4, TITLE)), 'COMPARE BY TYPE', [['Right type, right area', BRAND.orange]], { y: 260 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(510, 690, 900, 170, 1); env.slam('Waterproofing', 960, 752, 80, t, TITLE + 0.05);
      env.O.text('COMPARE BY TYPE · NO BRANDS', 960, 818, 24, '#FFB37E', 800, 'center', ta, 'Inter', 6);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 842, 400 * e, 5); ctx.restore(); }
  }
  return { from, to, keys, update, draw, words: ['names', 'rank', 'brands', 'water', 'terrace', 'bathroom', 'ground', 'types', 'area', 'tested'] };
}
