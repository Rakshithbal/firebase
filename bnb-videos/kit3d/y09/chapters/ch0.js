// Y09 part 0 — OPENING (0 – ~27.5 s). "Which cement is best?" over the yard; three unbranded bags (OPC · PPC · PSC) drop with a bounce and a slight spin;
// "there isn't one best bag" → "the right type for each job": pull back and the bags fly to different parts of the site (slab · walls · footing);
// title "Cement by Type" with four agenda chips on their words; "we won't name a single brand" — the bags drop back in and a NO BRANDS stamp lands.
// No brand text, no numbers.
export default function (env) {
  const { U, tl, BRAND, HOLD, smooth, C, O, ctx, DEEP, INK } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L1 = tl.start('L1'), L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4'), L5 = tl.start('L5'), L6 = tl.start('L6');
  const tBest = w('L3', 'best'), tRight = w('L4', 'right'), tJob = w('L4', 'job');
  const FLY0 = tRight - 0.2, FLY1 = tRight + 1.5;          // bags fly to the site
  const TITLE = L5 + 0.3, TOUT = L6 - 0.2;
  const CHIPS = [['types', w('L5', 'types')], ['where they\u2019re used', w('L5', 'used')], ['storage', w('L5', 'store')], ['curing', w('L5', 'curing')]];
  const tBrand = w('L6', 'brand'), tName = w('L6', 'name');
  const BAG = [['OPC', 0.45], ['PPC', 0.7], ['PSC', 0.95]];
  const BAG2 = [['OPC', L6 + 0.05], ['PPC', L6 + 0.25], ['PSC', L6 + 0.45]];
  const DEST = { OPC: [15, 20, 13.2], PPC: [6, 6.3, 6.5], PSC: [26.5, 6.5, 0.8] };   // slab · front wall · a footing
  const DESTLBL = { OPC: 'slab', PPC: 'walls', PSC: 'footing' };

  const H = C.cams.hero;
  const HERO = Object.assign({}, H, { tx: 960, ty: 620 }), HERO2 = Object.assign({}, H, { s: H.s * 0.94, yaw: H.yaw - 0.06, tx: 960, ty: 620 });
  const WIDE = { s: 27, yaw: -0.5, pitch: 0.9, tx: 960, ty: 600, fx: 15, fy: 14, fz: 5 };
  const TT = { s: 26, yaw: -0.46, pitch: 0.88, tx: 960, ty: 380, fx: 15, fy: 14, fz: 3 }, TT2 = { s: 27.5, yaw: -0.4, pitch: 0.88, tx: 960, ty: 380, fx: 15, fy: 14, fz: 3 };
  const END = Object.assign({}, H, { s: H.s * 0.9, tx: 960, ty: 560 }), END2 = Object.assign({}, H, { s: H.s * 0.86, yaw: H.yaw + 0.05, tx: 960, ty: 560 });
  const keys = [HOLD(0, HERO), HOLD(tBest, HERO2), HOLD(tRight + 0.6, WIDE), HOLD(L5 - 0.1, WIDE), HOLD(TITLE + 0.6, TT), HOLD(L6 - 0.3, TT2),
    HOLD(L6 + 0.8, END), HOLD(to + 0.4, END2)];

  function update(t) {
    if (t < from || t >= to + 0.05) return;
    const second = t >= L6 - 0.2;
    (second ? BAG2 : BAG).forEach(([k, t0], i) => {
      const b = C.bags[k]; b.set(U.prog(t, t0, t0 + 0.75));
      b.spin(0.06 * Math.sin(t * 0.8 + i * 1.7) * (second ? 0.5 : 1));
      if (!second) b.fly(U.prog(t, FLY0 + i * 0.18, FLY1 + i * 0.18), DEST[k], 7);
    });
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    const RED = '#D93A2B';
    // L1–L2: the question, big, at the top (bags stay clear below)
    const qa = U.prog(t, L1, L1 + 0.35) * (1 - U.prog(t, L3 - 0.1, L3 + 0.3));
    if (qa > 0) { const e = U.easeOut(U.prog(t, L1, L1 + 0.5)); ctx.save(); ctx.globalAlpha *= qa; ctx.translate(0, -24 * (1 - e));
      env.card(520, 110, 880, 150, 1); O.text('\u201C', 575, 190, 110, BRAND.orange, 700, 'center', 1, 'Cormorant');
      O.text('Which cement is best?', 990, 190, 78, INK, 700, 'center', 1, 'Cormorant');
      const sa = U.prog(t, w('L2', 'common') - 0.1, w('L2', 'common') + 0.3); O.text('ONE OF THE MOST COMMON QUESTIONS', 990, 238, 20, '#FFB37E', 800, 'center', sa, 'Inter', 5); ctx.restore(); }
    // L3: "no single best bag"
    const na = U.prog(t, tBest - 0.15, tBest + 0.2) * (1 - U.prog(t, L4 - 0.1, L4 + 0.2));
    if (na > 0) { O.tag('\u2717  no single best bag', 960, 190, 38, '#fff', RED, na, U.backOut(na)); }
    // L4: "the right type for each job" + destination tags as the bags fly
    const ra = U.prog(t, tRight - 0.1, tRight + 0.25) * (1 - U.prog(t, L5 + 0.1, L5 + 0.5));
    if (ra > 0) { env.card(70, 300, 600, 140, ra); O.text('THE HONEST ANSWER', 110, 345, 24, '#9FE3D6', 800, 'left', ra, 'Inter', 6);
      O.text('the right type for each job', 110, 398, 46, INK, 700, 'left', ra, 'Cormorant'); }
    BAG.forEach(([k], i) => { const t0 = FLY1 + i * 0.18 - 0.1; const a = U.prog(t, t0, t0 + 0.25) * (1 - U.prog(t, L5 + 0.1, L5 + 0.5)); if (a <= 0) return;
      const p = env.scr(...DEST[k]); O.tag(k + ' \u2192 ' + DESTLBL[k], p[0], p[1] - 46, 28, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(p, t, t0 + 0.02, BRAND.orange, 10, 100); });
    // L5: title + four agenda chips
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, TOUT, TOUT + 0.4));
    if (ta > 0) { ctx.save(); ctx.globalAlpha *= ta; env.card(560, 690, 800, 170, 1); env.slam('Cement by Type', 960, 778, 92, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 230 * e, 832, 460 * e, 7); ctx.restore();
      const xs = [690, 875, 1062, 1215];
      CHIPS.forEach(([s, t0], i) => { const k = U.prog(t, t0 - 0.1, t0 + 0.15); O.tag(s, xs[i], 910, 26, '#fff', i === 0 ? BRAND.orange : DEEP, k * ta, U.backOut(k)); }); }
    // L6: NO BRANDS stamp over the bags
    const ba = U.prog(t, tName - 0.1, tName + 0.15) * (1 - U.prog(t, to - 0.45, to));
    if (ba > 0) { const sc = U.lerp(1.5, 1, U.easeOut(U.prog(t, tName - 0.1, tName + 0.25))); ctx.save(); ctx.globalAlpha *= ba; ctx.translate(960, 230); ctx.rotate(-0.07); ctx.scale(sc, sc);
      ctx.fillStyle = 'rgba(58,24,10,0.9)'; ctx.beginPath(); ctx.roundRect(-250, -62, 500, 124, 18); ctx.fill();
      ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-250, -62, 500, 124, 18); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.beginPath(); ctx.roundRect(-236, -48, 472, 96, 12); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha *= ba; ctx.translate(960, 230); ctx.rotate(-0.07); ctx.scale(sc, sc);
      O.text('NO BRANDS', 0, -6, 64, BRAND.orange, 800, 'center', 1, 'Inter', 8); O.text('TYPES ONLY \u00B7 NOT A RANKING', 0, 34, 18, '#FFE3CC', 800, 'center', 1, 'Inter', 4); ctx.restore();
      env.ring([960, 230], t, tBrand, BRAND.orange, 30, 260); }
  }
  return { from, to, keys, update, draw, words: ['cement', 'best', 'common', 'right', 'type', 'job', 'types', 'used', 'store', 'curing', 'brand'] };
}
