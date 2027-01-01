// Y69 chapter 6 — Close (S6_1–S6_2). Wide framing: the chain back on its plinths behind the plot, every link teal, the once-missing card with a soft
// teal outline; slow orbit. Top card: "A sale deed is only as strong as the chain behind it", then "Check every link · confirm with an advocate".
// End card by the framework.
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, G, HOLD } = env;
  const P = U.prog, w = (id, s) => env.tl.word(id, s);
  const from = tl.start('S6_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const tStrong = w('S6_1', 'strong'), tChain = w('S6_1', 'chain'), tCheck = w('S6_2', 'check'), tConf = w('S6_2', 'confirm');
  const keys = [HOLD(from + 0.6, Object.assign({}, G.cams.wide, { s: 19, yaw: -0.35, fx: 15, fy: 22, ty: 650 })), HOLD(to + 0.5, Object.assign({}, G.cams.wide, { s: 20, yaw: -0.65, fx: 15, fy: 22, ty: 650 }))];
  return { from, to, keys, words: ['sale', 'deed', 'strong', 'chain', 'check', 'every', 'link', 'advocate'],
    update(t) { if (t < from) return; G.plot.set(1, P(t, tCheck, tCheck + 0.6)); G.segs.forEach((s, j) => s.set(1, 1, P(t, from + 0.3 + j * 0.25, from + 0.8 + j * 0.25)));
      G.deeds[2].set(1, {}, { glow: 0.45, glowCol: '#7FE0D6' }); },
    draw(t) { if (t < from) return; const fade = 1 - P(t, tOut - 0.35, tOut); if (fade <= 0) return; ctx.save(); ctx.globalAlpha = fade;
      const ka = U.easeOut(P(t, from + 0.2, from + 0.6)); if (ka > 0) { const y = 110 - 24 * (1 - ka); ctx.save(); ctx.globalAlpha *= ka; env.card(330, y, 1260, 160, 1); ctx.restore();
        O.text('A sale deed is only as strong as the chain behind it', 960, y + 56, 46, '#FFFFFF', 700, 'center', P(t, tStrong - 0.6, tChain) * ka, 'Cormorant');
        O.text('Check every link', 800, y + 116, 36, BRAND.orange, 700, 'center', P(t, tCheck - 0.3, tCheck + 0.1) * ka, 'Cormorant');
        O.text('\u00B7  confirm with an advocate', 1120, y + 116, 34, '#7FE0D6', 700, 'center', P(t, tConf - 0.3, tConf + 0.1) * ka, 'Cormorant'); }
      ctx.restore(); } };
}
