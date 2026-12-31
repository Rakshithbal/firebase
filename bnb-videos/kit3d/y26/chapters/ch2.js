// Y26 chapter 2 — Catalogue (S2_1–S2_5). The laptop rises and opens on a plain catalogue page; one 3D tile per category lifts out of the screen
// into a floating grid (cement · steel · sand + aggregates · bricks + blocks · tiles · paint · plumbing), each with a drawn product, a type/size
// line and (S2_3) a unit chip; S2_4 the cement tile flips to an orange "call for today's rate"; S2_5 a red "out of stock · still listed" tile
// flips to a teal "updated" tile.
import { W } from './_ui.js'; import { catalogue, face, CATS, search } from './_screen.js'; import { hl } from './_hl.js';
export default (env) => {
  const { U, tl, BRAND, D, HOLD } = env; const w = W(env), P = U.prog, C = D.cams;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const CT = [w('S2_2', 'cement'), w('S2_2', 'steel'), w('S2_2', 'sand'), w('S2_2', 'bricks'), w('S2_2', 'tiles'), w('S2_2', 'paint'), w('S2_2', 'plumbing')];
  const B = { cat: w('S2_1', 'catalogue'), list: w('S2_2', 'list'), s3: tl.start('S2_3'), photo: w('S2_3', 'photo'), type: w('S2_3', 'type'), unit: w('S2_3', 'unit'), s4: tl.start('S2_4'), call: w('S2_4', 'call'),
    s5: tl.start('S2_5'), runs: w('S2_5', 'runs'), wrong: w('S2_5', 'wrong') };
  const GRID = (i) => i < 4 ? [-1 + i * 8.8, 13 + i * 1.0, 18] : [3.4 + (i - 4) * 8.8, 13.5 + (i - 4) * 1.0, 8.8];
  const keys = [HOLD(from + 1.0, C.laptop), HOLD(B.list + 0.2, Object.assign({}, C.laptop, { s: 28, yaw: -0.3 })), HOLD(B.list + 1.5, Object.assign({}, C.wide, { s: 29, fx: 12.2, fy: 14.5, fz: 15.5, ty: 560, tx: 1240 })),
    HOLD(B.s4 - 0.3, Object.assign({}, C.wide, { s: 29, fx: 12.2, fy: 14.5, fz: 15.5, ty: 560, tx: 1240, yaw: -0.42 })), HOLD(B.s4 + 1.0, Object.assign({}, C.wide, { s: 36, fx: 2, fy: 13, fz: 16, ty: 560, tx: 1150 })),
    HOLD(B.s5 - 0.2, Object.assign({}, C.wide, { s: 36, fx: 2, fy: 13, fz: 16, ty: 560, tx: 1150, yaw: -0.4 })), HOLD(B.s5 + 1.1, Object.assign({}, C.wide, { s: 28, fx: 17, fy: 11, fz: 12, ty: 580, tx: 1100 })), HOLD(to + 0.6, Object.assign({}, C.wide, { s: 28, fx: 17, fy: 11, fz: 12, ty: 580, tx: 1100, yaw: -0.4 }))];
  const inWin = (t) => t >= from && t < to;
  function update(t) {
    if (!inWin(t)) return;
    D.pins[0].set(1, D.PINAT.shop, 0); D.phone.paint('s31', (x, W2, H2) => search(x, W2, H2, 3, 1)); D.laptop.set(P(t, B.cat - 0.8, B.cat), P(t, B.cat - 0.1, B.cat + 0.8));
    const n = CT.filter((c) => t > c - 0.1).length; D.laptop.paint('cat' + n, (x, W2, H2) => catalogue(x, W2, H2, n));
    const units = t > B.unit - 0.1, rate = t > B.call - 0.1, fadeOut = 1 - P(t, B.s5 - 0.3, B.s5 + 0.2);
    CATS.forEach(([k, name, unit], i) => { const c = D.cards[i]; const sub = i === 0 && rate ? 'call for today\u2019s rate' : units ? unit : '';
      c.paint('c' + i + sub, (x, W2, H2) => face(x, W2, H2, { kind: 'prod', prodKind: k, label: name, sub, accent: i === 0 && rate ? BRAND.orange : 'rgba(239,75,6,0.85)' }));
      const u = U.easeInOut(P(t, CT[i], CT[i] + 0.9)), a = D.laptop.at(0.2 + (i % 4) * 0.2, i < 4 ? 0.35 : 0.75, 0.3), g = GRID(i);
      const pos = [U.lerp(a[0], g[0], u), U.lerp(a[1], g[1], u), U.lerp(a[2], g[2], u) + Math.sin(Math.PI * u) * 2];
      const hi = i === 0 && t > B.s4 - 0.2 && t < B.s5 ? 1.18 : 1;
      c.set(P(t, CT[i] - 0.1, CT[i] + 0.3) * fadeOut, pos, { w: 8 * hi, h: 8 * hi, scale: U.lerp(0.45, 1, u), roll: (1 - u) * 0.0 }); });
    const fl = P(t, B.runs + 0.2, B.runs + 0.8), ok = fl > 0.5; const r = D.cards[7];
    r.paint('oos' + (ok ? 1 : 0), (x, W2, H2) => face(x, W2, H2, ok ? { kind: 'prod', prodKind: 'steel', label: 'steel', sub: '\u2713 updated', accent: '#1FA39A' } : { kind: 'prod', prodKind: 'steel', label: 'steel', sub: 'out of stock \u00B7 still listed', accent: '#D93A2B' }));
    r.set(P(t, B.s5 - 0.1, B.s5 + 0.4), [21.5, 8.5, 10.5], { w: 9.0, h: 9.0, rotY: 0.32 + Math.PI * 2 * U.easeInOut(fl), color: ok ? '#14524C' : '#7A2418' });
  }
  function draw(t) {
    if (!inWin(t)) return; const f = 1 - P(t, to - 0.6, to);
    env.chapterCard(t, 2, 'A simple catalogue', from + 0.4);
    hl(env, 'A LIST OF WHAT YOU STOCK', 'sorted the way buyers think', P(t, B.list - 0.3, B.list) * (1 - P(t, B.s3 - 0.4, B.s3)) * f, BRAND.orange);
    hl(env, 'FOR EACH ITEM', 'real photo \u00B7 type or size \u00B7 unit', P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.4, B.s4)) * f);
    hl(env, 'PRICES CHANGE OFTEN?', '\u201Ccall for today\u2019s rate\u201D', P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.4, B.s5)) * f, BRAND.orange);
    hl(env, 'A WRONG CATALOGUE', 'loses trust faster than none', P(t, B.s5 - 0.1, B.s5 + 0.3) * (1 - P(t, B.wrong + 1.6, B.wrong + 2.0)) * f, '#FF8A7A');
    hl(env, 'STOCK RUNS OUT?', 'update the catalogue', P(t, B.wrong + 1.8, B.wrong + 2.2) * f, '#9FE3D6');
  }
  return { from, to, keys, update, draw, words: ['catalogue', 'photo', 'unit', 'call', 'update', 'wrong'] };
};
