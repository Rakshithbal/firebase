// Y67 part 0 — OPENING (0 – S1_1). L1 the slab on the ground-floor shell (shuttering, props, steel, conduits); a plain mixer rolls in and stops.
// L2 a ghost of the concrete covers it all ("hidden for good"), then chips: the steel · the gap under it · the pipes and wires. L3 the camera flies
// under the slab and looks up at the props. L4 five mini markers rise on the slab edge (prop · cover block · conduit box · cube mould · water pond) and
// the title card "Slab Day Checks" names the five checks. No numbers.
import { W, note, chip, under, site } from './_ui.js';
export default function (env) {
  const { U, tl, BRAND, HOLD, S, O, ctx, INK } = env;
  const w = W(env), P = U.prog, K = S.cams;
  const from = 0, to = tl.start('S1_1') - 0.4;
  const tCele = w('L1', 'celebration'), tRoof = w('L1', 'roof'), L2 = tl.start('L2'), tHid = w('L2', 'hidden'), tSteel = w('L2', 'steel'), tGap = w('L2', 'gap'), tPipes = w('L2', 'pipes');
  const L3 = tl.start('L3'), tReal = w('L3', 'real'), tBefore = w('L3', 'before'), L4 = tl.start('L4'), TITLE = L4 + 0.2;
  const tk = [w('L4', 'shuttering'), w('L4', 'cover'), w('L4', 'conduits'), w('L4', 'pour'), w('L4', 'curing')];
  const keys = [HOLD(0, Object.assign({}, K.wide, { s: 13.5, yaw: -0.8 })), HOLD(2.6, K.wide), HOLD(L2 + 0.3, Object.assign({}, K.top, { s: 25, yaw: -0.3 })),
    HOLD(tSteel - 0.1, Object.assign({}, K.meshc, { s: 48, fx: 14, fy: 17, yaw: -0.35 })), HOLD(tGap - 0.1, Object.assign({}, K.corner, { s: 80 })),
    HOLD(tPipes - 0.1, Object.assign({}, K.meshc, { s: 40, fx: 12, fy: 21, yaw: -0.15 })), HOLD(L3 - 0.5, Object.assign({}, K.front, { s: 24 })), HOLD(L4 + 0.2, Object.assign({}, K.front, { s: 24 })),
    HOLD(L4 + 1.6, Object.assign({}, K.top, { s: 21, yaw: -0.25, ty: 430, fy: 18 })), HOLD(to + 0.4, Object.assign({}, K.top, { s: 22, yaw: -0.05, ty: 430, fy: 18 }))];
  const inWin = (t) => t >= from && t < to + 0.05;
  const fk = (t) => P(t, L3 - 0.3, L3 + 1.1) * (1 - P(t, L4 + 0.1, L4 + 1.5));
  function update(t) {
    if (!inWin(t)) return;
    site(env, { brace: 0, chairs: 0 });
    S.mixer.set(1, P(t, 0.5, 3.6), t * 0.8);
    const gh = P(t, tHid - 0.4, tHid + 0.2) * (1 - P(t, tSteel - 0.5, tSteel - 0.1)); S.concrete.set(gh, 1, null, 0, 0, 0.55 * gh);
    S.markers.set(tk.reduce((a, t0) => a + P(t, t0 - 0.2, t0 + 0.3), 0) / 5, S.ZC);
    const k = fk(t); if (k > 0.001) { env.free = under(env, k, t); S.underLight.set(k); }
  }
  function draw(t) {
    if (t < from || t >= to + 0.4) return; const end = 1 - P(t, TITLE - 0.4, TITLE);
    note(env, P(t, tCele - 0.6, tCele - 0.2) * (1 - P(t, L2 - 0.4, L2)), 'SLAB DAY', [['feels like a celebration', INK], ['by evening, the house has a roof', BRAND.orange, P(t, tRoof - 0.5, tRoof - 0.1)]], { w: 640 });
    note(env, P(t, tHid - 0.4, tHid) * (1 - P(t, tSteel - 0.4, tSteel)), 'ONCE THE CONCRETE IS IN', [['everything inside is hidden', '#FFD2CA'], ['for good', '#FFD2CA']], { kc: '#FF8A7A', w: 620 });
    chip(env, 'the steel', S.mesh.mid, P(t, tSteel, tSteel + 0.3) * (1 - P(t, tGap - 0.4, tGap - 0.1)), BRAND.orange, 40, 26);
    chip(env, 'the gap under it', S.covers.corner, P(t, tGap + 0.5, tGap + 0.8) * (1 - P(t, tPipes - 0.4, tPipes - 0.1)), BRAND.orange, 60, 26);
    chip(env, 'pipes and wires', S.conduits.box[2], P(t, tPipes + 0.3, tPipes + 0.6) * (1 - P(t, L3 - 0.5, L3 - 0.2)), BRAND.orange, 50, 26);
    note(env, P(t, tReal - 0.4, tReal) * (1 - P(t, L4 - 0.3, L4)), 'THE REAL WORK OF SLAB DAY', [['happens before', INK], ['the concrete arrives', BRAND.orange, P(t, tBefore - 0.3, tBefore + 0.1)]], { w: 620 });
    const ta = P(t, TITLE, TITLE + 0.3) * (1 - P(t, to - 0.3, to + 0.1));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(500, 660, 920, 190, 1); env.slam('Slab Day Checks', 960, 735, 84, t, TITLE + 0.05);
      const e = U.easeOut(P(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.fillRect(960 - 200 * e, 782, 400 * e, 6); ctx.restore();
      const ks = [['PROPS', tk[0]], ['COVER', tk[1]], ['CONDUITS', tk[2]], ['THE POUR', tk[3]], ['CURING', tk[4]]]; ctx.save(); ctx.font = '800 20px "Inter"'; ctx.letterSpacing = '4px';
      const ws = ks.map(([s]) => ctx.measureText(s).width), gap = 40, tot = ws.reduce((a, b) => a + b, 0) + gap * (ks.length - 1); ctx.restore(); let x = 960 - tot / 2;
      ks.forEach(([s, t0], i) => { O.text(s, x, 818, 20, '#FFE3CC', 800, 'left', ta * (0.3 + 0.7 * P(t, t0 - 0.3, t0)), 'Inter', 4); if (i < ks.length - 1) O.text('\u00B7', x + ws[i] + gap / 2, 818, 24, '#FFB37E', 800, 'center', ta, 'Inter'); x += ws[i] + gap; });
      O.text('FIVE CHECKS BEFORE THE CONCRETE ARRIVES', 960, 688, 18, '#FFB37E', 800, 'center', ta, 'Inter', 5); }
    void end;
  }
  return { from, to, keys, update, draw, words: ['celebration', 'roof', 'hidden', 'steel', 'gap', 'pipes', 'before', 'arrives'] };
}
