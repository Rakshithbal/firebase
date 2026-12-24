// Y08 chapter 7 — Close (S7_1–S7_2, ~174.3–182.7 s). The finished massing (premium finish, compound wall + sump in) orbits slowly while the street sinks.
// A 3-line card lands on the S7_1 words: Calculator → plan · Quotes → price · Engineer → check the scope (each with a small icon);
// on S7_2 a link pill "buynbuild.blog/cost-calculator" + "link in the description". Everything fades just before the framework's end card.
export default function (env) {
  const { U, tl, T, O, ctx, BRAND, INK, HOLD, smooth, M } = env;
  const from = tl.start('S7_1') - 0.4, to = T.endcard, tOut = to - 0.1;
  const w = (id, s) => tl.word(id, s);
  const tPlan = w('S7_1', 'calculator'), tPrice = w('S7_1', 'quotes'), tScope = w('S7_1', 'engineer'), tLink = w('S7_2', 'link');
  const keys = [
    HOLD(from + 0.6, { s: 17, yaw: -0.8, pitch: 0.88, tx: 1240, ty: 620, fx: 15, fy: 18, fz: 9 }),
    HOLD(to + 0.5, { s: 17.8, yaw: -0.4, pitch: 0.88, tx: 1240, ty: 615, fx: 15, fy: 18, fz: 9 }),
  ];
  const rows = [['Calculator', 'plan', tPlan, 'calc'], ['Quotes', 'price', tPrice, 'quote'], ['Engineer', 'check the scope', tScope, 'eng']];
  function icon(kind, x, y, a) {
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = BRAND.orange; ctx.fillStyle = BRAND.orange; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (kind === 'calc') { ctx.beginPath(); ctx.roundRect(x - 15, y - 19, 30, 38, 5); ctx.stroke(); ctx.fillRect(x - 9, y - 13, 18, 8);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x - 10 + c * 8, y + 1 + r * 8, 4, 4); }
    else if (kind === 'quote') { ctx.beginPath(); ctx.moveTo(x - 13, y - 19); ctx.lineTo(x + 7, y - 19); ctx.lineTo(x + 14, y - 12); ctx.lineTo(x + 14, y + 19); ctx.lineTo(x - 13, y + 19); ctx.closePath(); ctx.stroke();
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - 7, y - 6 + i * 8); ctx.lineTo(x + 8, y - 6 + i * 8); ctx.stroke(); } }
    else { ctx.beginPath(); ctx.arc(x, y + 4, 15, Math.PI, 0); ctx.lineTo(x + 19, y + 4); ctx.lineTo(x - 19, y + 4); ctx.closePath(); ctx.stroke();   // hard hat
      ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.lineTo(x, y - 3); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 12, y + 12); ctx.lineTo(x + 12, y + 12); ctx.stroke(); }
    ctx.restore();
  }
  return {
    from, to, keys, words: ['calculator', 'plan', 'quotes', 'price', 'engineer', 'scope', 'link', 'description'],
    update(t) {
      if (t < from) return;
      M.setArea(0.75); M.setFloors(2); M.setFinish(1); M.wall.set(1); M.sump.set(1);   // the finished, priced house (also under the end card)
      env.setCity(0.3 * (1 - smooth(U.prog(t, from, from + 1.2))));                       // street sinks: the house ends alone on its tile
    },
    draw(t) {
      if (t < from) return;
      const fade = 1 - U.prog(t, tOut - 0.35, tOut); if (fade <= 0) return;
      ctx.save(); ctx.globalAlpha = fade;
      // three-line card on the left
      const ca = U.prog(t, from + 0.15, from + 0.6), ce = U.easeOut(ca);
      if (ca > 0) {
        ctx.save(); ctx.globalAlpha *= ca; ctx.translate(-40 * (1 - ce), 0);
        env.card(70, 300, 620, 330, 1);
        O.text('USE EACH FOR ITS JOB', 110, 350, 22, '#FFB37E', 800, 'left', 1, 'Inter', 5);
        ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 372, 110, 4);
        rows.forEach(([a, b, t0], i) => {
          const k = U.prog(t, t0 - 0.1, t0 + 0.3), y = 430 + i * 74; if (k <= 0) return; const e = U.easeOut(k);
          ctx.save(); ctx.globalAlpha *= k; ctx.translate(-24 * (1 - e), 0);
          icon(rows[i][3], 132, y, 1);
          O.text(a, 175, y + 2, 44, INK, 700, 'left', 1, 'Cormorant');
          const aw = { Calculator: 200, Quotes: 146, Engineer: 168 }[a];
          O.text('→', 175 + aw, y + 2, 36, BRAND.orange, 700, 'left', 1, 'Inter');
          O.text(b, 220 + aw, y + 2, 44, '#FFD9B8', 700, 'left', 1, 'Cormorant');
          ctx.restore();
          env.ring([132, y], t, t0, BRAND.orange, 10, 70);
        });
        ctx.restore();
      }
      // link pill on S7_2
      const la = U.prog(t, tLink - 0.25, tLink + 0.15);
      if (la > 0) {
        const e = U.backOut(la), x = 70, y = 662;
        ctx.save(); ctx.globalAlpha *= la; ctx.translate(x + 310, y + 40); ctx.scale(0.85 + 0.15 * e, 0.85 + 0.15 * e); ctx.translate(-(x + 310), -(y + 40));
        ctx.fillStyle = BRAND.orange; ctx.beginPath(); ctx.roundRect(x, y, 620, 80, 40); ctx.fill();
        O.text('buynbuild.blog/cost-calculator', x + 310, y + 41, 34, '#FFFFFF', 800, 'center', 1, 'Inter');
        ctx.restore();
        O.text('link in the description', x + 310, y + 122, 26, INK, 700, 'center', la, 'Inter', 3);
        env.ring([x + 310, y + 40], t, tLink + 0.05, BRAND.orange, 30, 360);
      }
      ctx.restore();
    },
  };
}
