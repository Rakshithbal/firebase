// Y04 part 0 — OPENING (0 – ~32.7 s). A plain white box house; on the hook the front flicks through five styles (sunshades → fins →
// stone wall → jaali → balcony, each with a small orange tag) and back to plain; the sun arc rises behind on "sun", a short shower on "rain";
// "modern on day one" — the full design builds in; title "Front Elevation Ideas" with agenda chips.
export default function (env) {
  const { U, tl, BRAND, HOLD, smooth, H, O, ctx, INK, DEEP, FEATURES } = env;
  const w = (id, word) => tl.word(id, word);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L1 = tl.start('L1'), L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tSun = w('L2', 'sun'), tRain = w('L2', 'rain'), tModern = w('L3', 'modern'), tTen = w('L3', 'ten');
  const TITLE = L4 - 0.1, TOUT = to - 0.5;
  const chipsT = [['what works', w('L4', 'work')], ['5 ideas', w('L4', 'five')], ['sun + rain', w('L4', 'sun')], ['finishes', w('L4', 'finishes')], ['budget', w('L4', 'premium')]];

  // the hook: five styles, one at a time (~0.75 s each), starting on "first"
  const S0 = w('L1', 'first') - 0.1, SW = 0.75;
  const STYLES = [['chajjas', 'sunshades', [24.75, 5, 21]], ['fins', 'vertical fins', [27.5, 3.5, 16]], ['cladding', 'stone wall', [5, 5, 19]],
    ['jaali', 'jaali screen', [18.25, 3.5, 19.5]], ['balcony', 'balcony', [12, 1, 14.5]]];

  // camera: wide establishing → slow push with a small orbit → title framing (house high, card below)
  const A = { s: 19, yaw: -0.2, pitch: 1.1, tx: 960, ty: 600 }, A2 = { s: 20.5, yaw: -0.28, pitch: 1.1, tx: 960, ty: 600 };
  const B = { s: 25, yaw: -0.42, pitch: 1.12, tx: 960, ty: 640 }, B2 = { s: 26.5, yaw: -0.5, pitch: 1.12, tx: 960, ty: 640 };
  const C = { s: 15.5, yaw: -0.55, pitch: 1.12, tx: 960, ty: 360 }, C2 = { s: 16.3, yaw: -0.5, pitch: 1.12, tx: 960, ty: 360 };
  const keys = [HOLD(0, A), HOLD(L2 - 0.3, A2), HOLD(L3 + 0.6, B), HOLD(L4 - 0.6, B2), HOLD(L4 + 0.8, C), HOLD(to + 0.2, C2)];

  function update(t) {
    if (t < from || t >= to + 0.3) return;
    // hook styles: each grows in, holds, and slides away
    STYLES.forEach(([f], i) => { const a = S0 + i * SW; const p = U.prog(t, a, a + 0.3) * (1 - U.prog(t, a + SW - 0.05, a + SW + 0.2)); if (p > 0) H[f].set(p); });
    // "modern on day one": the full design builds in and stays through the title
    const full = U.prog(t, tModern - 0.2, tModern + 1.4);
    if (full > 0) FEATURES.forEach((f, i) => H[f].set(Math.max(0, Math.min(1, full * 1.6 - i * 0.12))));
    // sun arc rises behind on "sun" and sweeps from morning towards late afternoon
    const arcA = U.prog(t, tSun - 0.3, tSun + 0.4) * (1 - U.prog(t, L4 - 0.2, L4 + 0.6));
    env.arc.sun.setAlpha(arcA); env.sun(U.lerp(0.3, 0.8, smooth(U.prog(t, tSun - 0.3, L3 + 1.5))));
    // a short shower on "rain"
    env.rain(U.prog(t, tRain - 0.2, tRain + 0.3) * (1 - U.prog(t, L3 - 0.2, L3 + 0.5)));
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    // small orange tag on each hook style
    STYLES.forEach(([, label, pos], i) => { const a0 = S0 + i * SW; const a = U.prog(t, a0 + 0.1, a0 + 0.3) * (1 - U.prog(t, a0 + SW - 0.1, a0 + SW + 0.1)); if (a <= 0) return;
      const p = env.scr(...pos); O.tag(label, p[0], p[1] - 40, 32, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(p, t, a0 + 0.05, BRAND.orange, 10, 90); });
    // "day one → ten years later" chip pair
    const da = U.prog(t, tModern, tModern + 0.3) * (1 - U.prog(t, L4 - 0.5, L4 - 0.1));
    if (da > 0) { env.card(70, 300, 520, 150, da); ctx.save(); ctx.globalAlpha *= da; O.text('LOOKS GOOD', 110, 345, 26, '#FFB37E', 800, 'left', 1, 'Inter', 6);
      O.text('day one', 110, 405, 52, INK, 700, 'left', 1, 'Cormorant'); const tb = U.prog(t, tTen - 0.1, tTen + 0.3);
      if (tb > 0) { ctx.globalAlpha *= tb; O.text('→ and in ten years', 300, 405, 40, '#FFD9C2', 700, 'left', 1, 'Cormorant'); } ctx.restore(); }
    // title + agenda chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, to + 0.2));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(410, 712, 1100, 180, 1); env.slam('Front Elevation Ideas', 960, 805, 120, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 340 * e, 862, 680 * e, 7); ctx.restore();
      chipsT.forEach(([s, t0], i) => { const c = U.prog(t, t0 - 0.1, t0 + 0.15) * ta; O.tag(s, 470 + i * 245, 925, 30, '#fff', i === 1 ? BRAND.orange : DEEP, c, U.backOut(U.prog(t, t0 - 0.1, t0 + 0.15))); }); }
  }
  return { from, to, keys, update, draw, words: ['elevation', 'first', 'sun', 'rain', 'modern', 'ten', 'five', 'premium'] };
}
