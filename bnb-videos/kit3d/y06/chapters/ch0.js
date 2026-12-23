// Y06 part 0 — OPENING (0 – ~23.7 s). Inside the room: a damp stain spreads on the ceiling, paint peels, a musty smell rises (rain outside);
// cut to the cut-away and rise to the terrace — water is getting through; "just paint a coating on top": a coat goes on and peels in red;
// title "Leaking Terrace" with five chips: find · drain · seal · coat · test.
export default function (env) {
  const { U, tl, BRAND, HOLD, smooth, TR, O, ctx, INK, DEEP, WL } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L1 = tl.start('L1'), L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5'), L6 = tl.start('L6'), L7 = tl.start('L7');
  const tDamp = w('L1', 'damp'), tPeel = w('L2', 'peeling'), tMusty = w('L3', 'musty'), tRain = w('L3', 'rain');
  const tThrough = w('L4', 'through'), tCoat = w('L5', 'coating'), tHide = w('L6', 'hide'), tSeason = w('L6', 'season'), tFind = w('L7', 'find');
  const TITLE = L7 - 0.1, TOUT = to - 0.5;
  const CHIPS = ['find', 'drain', 'seal', 'coat', 'test'];

  // camera: (inside the room, free camera, L1–L3) → cut-away view on L4 → rise to the terrace → closer on the coating → title framing
  const CUT = { s: 36, yaw: -0.62, pitch: 1.2, tx: 960, ty: 560, fx: 14, fy: 20, fz: 7 };
  const CUT2 = { s: 37, yaw: -0.58, pitch: 1.18, tx: 960, ty: 560, fx: 14, fy: 20, fz: 7.5 };
  const TOP = { s: 34, yaw: -0.5, pitch: 0.95, tx: 960, ty: 560, fx: 15, fy: 23, fz: 10.9 };
  const COAT = { s: 42, yaw: -0.46, pitch: 0.95, tx: 960, ty: 520, fx: 15, fy: 24, fz: 10.9 }, COAT2 = { s: 44, yaw: -0.42, pitch: 0.95, tx: 960, ty: 520, fx: 15, fy: 24, fz: 10.9 };
  const TT = { s: 27, yaw: -0.44, pitch: 0.98, tx: 960, ty: 360, fx: 15, fy: 21, fz: 10 }, TT2 = { s: 28.5, yaw: -0.38, pitch: 0.98, tx: 960, ty: 360, fx: 15, fy: 21, fz: 10 };
  const keys = [HOLD(0, CUT), HOLD(L4, CUT), HOLD(L4 + 1.0, CUT2), HOLD(L4 + 2.6, TOP), HOLD(L5 - 0.2, TOP), HOLD(L5 + 1.0, COAT), HOLD(L7 - 0.9, COAT2),
    HOLD(L7 + 0.4, TT), HOLD(to + 0.2, TT2)];

  // inside view: low in the room, just behind the cut, looking back and up at the ceiling + back wall stain
  const inside = (t) => { const k = smooth(U.prog(t, 0, L4)); return { pos: WL(17.5 - 1.2 * k, 18.2, 3.2 + 0.4 * k), look: WL(8.5, 28, 8.4 + 0.3 * k), fov: 52 }; };

  function update(t) {
    if (t < from || t >= to + 0.3) return;
    const inRoom = t < L4;
    // cut-away open in the room shots and through the rise; closes as we reach the terrace
    TR.cutaway.set(inRoom ? 1 : 1 - U.prog(t, L4 + 1.2, L4 + 2.6));
    // the stain spreads from "damp", flakes with it
    TR.stain.set(U.prog(t, tDamp - 0.3, tDamp + 2.6) * (1 - U.prog(t, L7, L7 + 1.2)));
    if (inRoom) env.free = inside(t);
    // light rain outside, heavier on "rain", eases off as the coating story starts
    if (!inRoom) env.rain(Math.max(0, 0.7 - 0.7 * U.prog(t, L5 - 0.6, L5 + 0.4)));   // no drops inside the room; it is raining when we rise out
    // water getting through: crack + seepage inside the slab section while the cut is still open
    const sp = U.prog(t, L4 - 0.1, L4 + 0.4) * (1 - U.prog(t, L4 + 1.8, L4 + 2.6));
    TR.crack.set(Math.max(sp, U.prog(t, L4, L4 + 0.6) * (1 - U.prog(t, L5 - 0.4, L5)))); TR.seep.set(t, sp);
    // "just paint a coating on top": a coat rolls on, then lifts and peels in red on "hide … season"
    const coat = U.prog(t, tCoat - 0.3, tCoat + 1.2) * (1 - U.prog(t, L7 - 0.2, L7 + 0.8));
    if (coat > 0) { TR.dust.set(0.6 * coat); TR.layers.set(0.25 + 0.75 * coat); TR.layers.peel(U.prog(t, tHide, tSeason + 0.5) * coat, 1); }
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const tag = (s, p, t0, t1, col, dy = -40) => { const a = U.prog(t, t0, t0 + 0.3) * (1 - U.prog(t, t1, t1 + 0.3)); if (a <= 0) return; O.tag(s, p[0], p[1] + dy, 32, '#fff', col, a, U.backOut(a)); };
    if (t < L4) {
      const pc = env.scr(7, 21, 10), pw = env.scr(9.5, 32.5, 6.4);
      tag('damp patch', pc, tDamp + 0.2, L4 - 0.4, '#D93A2B'); env.ring(pc, t, tDamp + 0.1, '#D93A2B', 10, 110);
      tag('peeling paint', pw, tPeel, L4 - 0.4, '#D93A2B', 60); env.ring(pw, t, tPeel, '#D93A2B', 10, 100);
      // musty smell: soft wavy lines rising in the room
      const ma = U.prog(t, tMusty - 0.1, tMusty + 0.4) * (1 - U.prog(t, L4 - 0.5, L4 - 0.1));
      if (ma > 0) { const base = env.scr(12.5, 30, 2.2); ctx.save(); ctx.globalAlpha *= ma * 0.8; ctx.strokeStyle = '#8C7A5A'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        for (let k = 0; k < 3; k++) { const x0 = base[0] - 60 + k * 60, rise = ((t * 40 + k * 30) % 90); ctx.beginPath();
          for (let i = 0; i <= 20; i++) { const yy = base[1] - rise - i * 9; const xx = x0 + 12 * Math.sin(i * 0.6 + t * 3 + k); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
        ctx.restore(); tag('musty smell', [base[0], base[1] - 260], tMusty, L4 - 0.4, '#6E5A3C', 0); }
    } else {
      // water getting through (on the rise)
      tag('water gets through', env.scr(18.5, 21, 10.9), tThrough - 0.2, L4 + 2.4, '#3B7FC4');
      // the coating shortcut
      const pc = env.scr(15, 24, 11.2);
      tag('coating on top', pc, tCoat, tHide - 0.1, BRAND.orange);
      tag('✗ hides it for a season', pc, tHide, L7 - 0.3, '#D93A2B'); env.ring(pc, t, tHide + 0.05, '#D93A2B', 10, 120);
    }
    // title + five chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(560, 700, 800, 170, 1); env.slam('Leaking Terrace', 960, 788, 116, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 260 * e, 842, 520 * e, 7); ctx.restore();
      CHIPS.forEach((s, i) => { const t0 = tFind + i * 0.55; const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, 640 + i * 160, 912, 30, '#fff', i === 0 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['damp', 'peeling', 'musty', 'rain', 'terrace', 'coating', 'season', 'find', 'order'] };
}
