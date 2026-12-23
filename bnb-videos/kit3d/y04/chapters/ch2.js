// Y04 chapter 2 — Five modern ideas. The five ideas build onto the plain front one at a time, on "One:", "Two:" … :
// deep sunshades (chajjas) → vertical fins → stone feature wall → jaali screen → balcony with slim rail. Each gets a numbered dark-glass card (left)
// and an orange tag with a leader at the piece; the camera pushes in while it builds, then moves on. The sun walks its arc so the shadows change
// (low side sun for the fin stripes, late sun for the jaali pattern). The parapet coping lands at the end so the state matches the framework default.
export default function (env) {
  const { U, tl, HOLD, H, O, INK, BRAND, ctx } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const S = (id) => tl.start(id);
  const t1 = S('S2_2'), t2 = S('S2_4'), t3 = S('S2_6'), t4 = S('S2_9'), t5 = S('S2_11');
  const tWide3 = S('S2_8'), tNight = tl.word('S2_5', 'night'), tShadow = tl.word('S2_10', 'patterns'), tDepth = tl.word('S2_12', 'depth');
  const inWin = (t) => t >= from && t < to;

  // ---- camera: wide 3/4 front framed right → push to each piece while it builds → wide for the contrast beat and the recap
  const wide = (s, yaw) => ({ s, yaw, pitch: 1.12, tx: 1190, ty: 640, fx: 15, fy: 5, fz: 11.5 });
  const near = (fx, fy, fz, s, yaw, pitch = 1.07) => ({ s, yaw, pitch, tx: 1150, ty: 580, fx, fy, fz });
  const C1 = near(21.5, 4, 14.5, 40, -0.55), C1b = near(21.5, 4, 14.5, 42, -0.6);
  const C2 = near(24.5, 3.5, 11, 38, -0.78, 1.09), C2b = near(24.5, 3.5, 11, 40, -0.84, 1.09);
  const C3 = near(7, 4, 13, 31, -0.3, 1.1), C3b = near(7, 4, 13, 32.5, -0.35, 1.1);
  const C4 = near(18.2, 3, 16.5, 50, -0.5, 1.05), C4b = near(18.2, 3, 16.5, 53, -0.55, 1.05);
  const C5 = near(12.4, 3, 13, 44, -0.36, 1.06), C5b = near(12.4, 3, 13, 46, -0.42, 1.06);
  const keys = [HOLD(from + 0.3, wide(23, -0.5)), HOLD(t1 - 0.9, wide(24, -0.46)),
    HOLD(t1 + 0.5, C1), HOLD(t2 - 1.0, C1b), HOLD(t2 + 0.4, C2), HOLD(t3 - 1.0, C2b), HOLD(t3 + 0.4, C3), HOLD(tWide3 - 0.5, C3b),
    HOLD(tWide3 + 0.8, wide(23.5, -0.4)), HOLD(t4 - 0.9, wide(24.2, -0.44)), HOLD(t4 + 0.4, C4), HOLD(t5 - 1.0, C4b), HOLD(t5 + 0.4, C5), HOLD(tDepth + 1.6, C5b),
    HOLD(tDepth + 2.9, wide(23, -0.52)), HOLD(to, wide(24, -0.46))];

  // ---- sun along its arc: keys (time → u), smoothly joined; low side sun for fins, late sun for the jaali
  const SUN = [[from, 0.6], [t1 + 2, 0.72], [t2 - 0.5, 0.76], [t2 + 1.2, 0.88], [t3 - 0.5, 0.9], [t3 + 1.2, 0.8], [t4 - 0.5, 0.82], [t4 + 1.4, 0.91], [t5 - 0.5, 0.92], [t5 + 1.2, 0.86], [to, 0.86]];
  const sunAt = (t) => { for (let i = 0; i < SUN.length - 1; i++) { const [a, ua] = SUN[i], [b, ub] = SUN[i + 1]; if (t <= b) return U.lerp(ua, ub, env.smooth((t - a) / (b - a))); } return SUN[SUN.length - 1][1]; };
  // arc only faintly in the wide framings
  const wideAmt = (t) => Math.max(U.prog(t, from + 0.2, from + 1) * (1 - U.prog(t, t1 - 0.3, t1 + 0.4)), U.prog(t, tWide3 + 0.2, tWide3 + 1) * (1 - U.prog(t, t4 - 0.3, t4 + 0.4)), U.prog(t, tDepth + 2.2, tDepth + 3));

  const IDEAS = [
    { t: t1, f: 'chajjas', n: '1', title: 'Deep sunshades', sub: 'SHADE · DRY FRAMES · RHYTHM', tag: 'sunshade + drip edge', at: [18.25, 2.6, 19.3] },
    { t: t2, f: 'fins', n: '2', title: 'Vertical fins', sub: 'CUT THE LOW SIDE SUN', tag: 'slim fins', at: [24.8, 3.3, 17.5] },
    { t: t3, f: 'cladding', n: '3', title: 'One feature wall', sub: 'STONE OR BRICK · ONE PART ONLY', tag: 'stone · one bay only', at: [3.2, 3.8, 15] },
    { t: t4, f: 'jaali', n: '4', title: 'Jaali screen', sub: 'AIR · LIGHT · PRIVACY', tag: 'jaali', at: [18.2, 2.3, 19.5] },
    { t: t5, f: 'balcony', n: '5', title: 'Balcony, slim rail', sub: 'DEPTH · SHADE BELOW', tag: 'slim rail', at: [12.4, 0.9, 15] },
  ];

  function update(t) {
    if (!inWin(t)) return;
    IDEAS.forEach((d) => H[d.f].set(U.prog(t, d.t + 0.15, d.t + 1.7)));
    H.parapetDrip.set(U.prog(t, to - 3.2, to - 1.6));
    env.sun(sunAt(t)); env.arc.sun.setAlpha(0.45 * wideAmt(t));
    // a hint of the fins at night ("especially at night with a little lighting")
    H.lights.finUplights.set(0.7 * U.bump(t, tNight + 0.6, 1.6));
  }

  function draw(t) {
    if (!inWin(t)) return;
    const fade = 1 - U.prog(t, to - 0.6, to);
    // numbered card per idea, top-left; the house is framed right
    IDEAS.forEach((d, k) => {
      const t1n = k < IDEAS.length - 1 ? IDEAS[k + 1].t - 0.35 : to; const a = U.prog(t, d.t - 0.15, d.t + 0.3) * (1 - U.prog(t, t1n - 0.25, t1n)) * fade; if (a <= 0) return;
      const e = U.easeOut(U.prog(t, d.t - 0.15, d.t + 0.45)); const w = Math.max(620, 170 + d.title.length * 27, 175 + d.sub.length * 17.5);
      ctx.save(); ctx.translate(-30 * (1 - e), 0); env.card(70, 300, w, 160, a);
      ctx.globalAlpha = a; ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(140, 362, 38, 0, 7); ctx.fill();
      O.text(d.n, 140, 364, 50, '#FFFFFF', 700, 'center', a, 'Cormorant');
      O.text(d.title, 200, 358, 58, INK, 700, 'left', a, 'Cormorant'); O.text(d.sub, 200, 414, 22, '#FFB37E', 800, 'left', a, 'Inter', 4);
      ctx.globalAlpha = a; ctx.fillStyle = BRAND.orange; ctx.fillRect(200, 384, 110 * e, 4); ctx.restore();
      // progress dots 1–5 under the card
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = i <= k ? BRAND.orange : 'rgba(74,32,12,0.35)'; ctx.beginPath(); ctx.arc(100 + i * 30, 490, 8, 0, 7); ctx.fill(); ctx.restore(); }
    });
    // tag at the piece with a short leader
    IDEAS.forEach((d, k) => {
      const nxt = k < IDEAS.length - 1 ? IDEAS[k + 1].t : to; const a = U.prog(t, d.t + 0.9, d.t + 1.3) * (1 - U.prog(t, nxt - 0.5, nxt - 0.1)) * fade; if (a <= 0) return;
      const p = env.scr(...d.at); const q = [p[0] + 70, p[1] - 90];
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = BRAND.orange; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(U.lerp(p[0], q[0], U.easeOut(a)), U.lerp(p[1], q[1] + 20, U.easeOut(a))); ctx.stroke();
      ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 7); ctx.fill(); ctx.restore();
      O.tag(d.tag, q[0], q[1], 30, '#fff', BRAND.orange, a, U.backOut(U.prog(t, d.t + 0.9, d.t + 1.3)));
      env.ring(p, t, d.t + 0.9, BRAND.orange, 10, 90);
    });
    // "contrast" beat and the recap: small chips listing the five
    const ra = U.prog(t, tDepth + 2.6, tDepth + 3.2) * fade;
    if (ra > 0) { env.card(70, 560, 520, 64, ra); O.text('Mix and match · pick one or two', 100, 594, 30, INK, 700, 'left', ra, 'Cormorant'); }
    env.chapterCard(t, 2, 'Five modern ideas', from + 0.4);
  }
  return { from, to, keys, update, draw, words: ['sunshades', 'fins', 'feature', 'stone', 'brick', 'contrast', 'premium', 'jaali', 'shadow', 'balcony', 'rail', 'depth'] };
}
