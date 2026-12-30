// Y11 part 0 — OPENING (0 – ~22.3 s). The globe pops at the back-left of the tile; on "home" the orange flight arc lifts off it and lands
// on the plot on "India", and the small house rises. L2: three chips on their words (what you can buy · how you pay · which taxes).
// L3: two caution chips (purchase stuck · trouble when you sell). L4: title "NRI buying property in India" + GENERAL INFORMATION · NOT ADVICE.
export default function (env) {
  const { U, tl, BRAND, HOLD, N, O, ctx, INK } = env;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const from = 0, to = tl.start('S1_1') - 0.4;
  const L2 = tl.start('L2'), L3 = tl.start('L3'), L4 = tl.start('L4');
  const tHome = w('L1', 'home'), tIndia = w('L1', 'india'), tCan = w('L1', 'can');
  const CHIPS = [['what you can buy', w('L2', 'buy')], ['how you pay', w('L2', 'pay')], ['which taxes apply', w('L2', 'taxes')]];
  const tStuck = w('L3', 'stuck'), tSell = w('L3', 'sell');
  const TITLE = w('L4', 'general') - 0.2;
  const FLY0 = tHome - 0.2, FLY1 = tIndia + 0.5;

  const C = N.cams;
  const W0 = Object.assign({}, C.wide, { s: C.wide.s * 0.94 }), W1 = Object.assign({}, C.wide, { yaw: C.wide.yaw + 0.06 });
  const P0 = Object.assign({}, C.plot, { tx: 1150 }), P1 = Object.assign({}, C.plot, { s: C.plot.s * 1.05, yaw: C.plot.yaw + 0.05, tx: 1150 });
  const T0 = Object.assign({}, C.wide, { s: C.wide.s * 1.05, pitch: 0.95, ty: 470 }), T1 = Object.assign({}, T0, { yaw: T0.yaw + 0.05 });
  const keys = [HOLD(0, W0), HOLD(L2 + 0.5, W1), HOLD(L3 + 0.8, P0), HOLD(L4 - 0.2, P1), HOLD(L4 + 1.2, T0), HOLD(to + 0.4, T1)];

  function update(t) {
    if (t < from || t >= to + 0.05) return;
    N.globe.set(U.prog(t, 0.1, 0.9), t * 0.04);
    N.arc.set(U.prog(t, FLY0, FLY1), 1, U.prog(t, FLY1, FLY1 + 0.8));
    N.house.set(U.prog(t, FLY1 - 0.1, FLY1 + 1.1));
  }

  function draw(t) {
    if (t < from || t >= to + 0.4) return;
    // L1 "in many cases, you can"
    const ca = U.prog(t, tCan - 0.1, tCan + 0.25) * (1 - U.prog(t, L2 + 0.1, L2 + 0.4));
    if (ca > 0) { const p = env.scr(15, 22, 12.5); O.tag('in many cases, you can', p[0], p[1], 30, '#fff', BRAND.orange, ca, U.backOut(ca)); }
    // L2: what this video covers — three chips
    const pa = U.prog(t, L2 - 0.1, L2 + 0.3) * (1 - U.prog(t, L3 - 0.2, L3 + 0.2));
    if (pa > 0) {
      env.card(70, 260, 560, 300, pa);
      O.text('THERE ARE RULES ON', 110, 310, 22, '#FFB37E', 800, 'left', pa, 'Inter', 5);
      CHIPS.forEach(([s, t0], i) => { const k = U.prog(t, t0 - 0.1, t0 + 0.2) * pa; if (k <= 0) return;
        O.text(s, 110, 380 + i * 62, 46, i === 0 ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); });
    }
    // L3: caution
    const sa = U.prog(t, tStuck - 0.3, tStuck + 0.1) * (1 - U.prog(t, L4 - 0.2, L4 + 0.2));
    if (sa > 0) {
      env.card(70, 260, 560, 230, sa);
      O.text('GET ONE WRONG, AND', 110, 310, 22, '#FFB37E', 800, 'left', sa, 'Inter', 5);
      O.text('the purchase can get stuck', 110, 372, 42, INK, 700, 'left', sa, 'Cormorant');
      O.text('or cause trouble when you sell', 110, 430, 42, INK, 700, 'left', sa * U.prog(t, tSell - 0.4, tSell), 'Cormorant');
    }
    // title
    const ta = U.prog(t, TITLE, TITLE + 0.3) * (1 - U.prog(t, to - 0.3, to + 0.1));
    if (ta > 0) {
      ctx.save(); ctx.globalAlpha *= ta; env.card(460, 680, 1000, 190, 1);
      env.slam('NRI buying property in India', 960, 765, 76, t, TITLE + 0.05);
      const e = U.easeOut(U.prog(t, TITLE + 0.3, TITLE + 0.6)); ctx.fillStyle = BRAND.orange; ctx.shadowColor = 'rgba(255,90,20,0.8)'; ctx.shadowBlur = 22; ctx.fillRect(960 - 240 * e, 812, 480 * e, 6); ctx.restore();
      O.text('GENERAL INFORMATION \u00B7 NOT ADVICE', 960, 842, 20, '#FFE3CC', 800, 'center', ta * U.prog(t, TITLE + 0.4, TITLE + 0.7), 'Inter', 5);
    }
  }
  return { from, to, keys, update, draw, words: ['india', 'buy', 'pay', 'taxes', 'stuck'] };
}
