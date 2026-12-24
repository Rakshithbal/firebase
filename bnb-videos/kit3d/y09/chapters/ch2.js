// Y09 chapter 2 — Foundations and slabs.
// The site sits at the structure stage (footings, columns, steel + slab). On S2_1 the three bags fly from the yard to a footing, a column and the
// slab (orange tags "footings · columns · beams · slabs"); card "Your engineer decides — not you, not the shopkeeper". S2_3: a SAMPLE structural
// spec card with "Cement type ——", "Grade ——", "Mix ——" highlighted. S2_4: a red "cheaper bag on offer" card is crossed out → teal "follow the
// specification". S2_5: "Substitute? ask your engineer · in writing" with a written-approval note. No brands, no numbers.
export default function (env) {
  const { U, tl, O, BRAND, S, C, HOLD } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => { const v = tl.word(id, word, n); return Number.isFinite(v) ? v : tl.start(id); };
  const B = {
    footings: w('S2_1', 'footings'), columns: w('S2_1', 'columns'), beams: w('S2_1', 'beams'), slabs: w('S2_1', 'slabs'), shop: w('S2_1', "shopkeeper's"),
    engineer: w('S2_2', "engineer's"),
    drawing: w('S2_3', 'drawing'), type: w('S2_3', 'type'), grade: w('S2_3', 'grade'), mix: w('S2_3', 'mix'),
    follow: w('S2_4', 'follow'), cheaper: w('S2_4', 'cheaper'), shop2: w('S2_4', 'shop'),
    substitute: w('S2_5', 'substitute'), ask: w('S2_5', 'ask'), writing: w('S2_5', 'writing'),
  };
  // targets for the three bags (plan feet) — a corner footing, a front column, the slab
  const TGT = { OPC: [3.5, 6.5, 1.0], PPC: [15, 6.5, 6.5], PSC: [15, 20, 13.2] };
  const FLY = { OPC: B.footings, PPC: B.columns, PSC: B.slabs };
  // ---- framings (site on the right, cards on the left)
  const WIDE = { s: 24, yaw: -0.55, pitch: 0.9, tx: 1220, ty: 600, fx: 13, fy: 13, fz: 4 };
  const STRUCT = { s: 27, yaw: -0.5, pitch: 0.86, tx: 1230, ty: 610, fx: 15, fy: 18, fz: 6 };
  const push = (k, ds) => Object.assign({}, k, { s: k.s + ds });
  const keys = [
    HOLD(from, WIDE), HOLD(B.footings - 0.6, push(WIDE, 1)),
    HOLD(B.footings + 1.2, STRUCT), HOLD(B.drawing - 0.6, push(STRUCT, 2)),
    HOLD(B.drawing + 0.6, push(STRUCT, 2.5)), HOLD(B.substitute - 0.4, push(STRUCT, 4)),
    HOLD(B.substitute + 0.6, push(STRUCT, 4.5)), HOLD(to - 0.2, push(STRUCT, 6)),
  ];
  const fade = (t) => 1 - P(t, to - 0.6, to);

  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      // structure stage, blending back to the framework default over the last ~1.2 s
      const bl = P(t, to - 1.2, to);
      S.reset(); S.timelapse(U.lerp(0.5, env.siteProgress(t), bl));
      // bags: appear in the yard, then each flies to its target
      ['OPC', 'PPC', 'PSC'].forEach((k, i) => { const b = C.bags[k]; const fp = P(t, FLY[k] - 0.2, FLY[k] + 1.1);
        b.set(P(t, from + 0.2 + i * 0.15, from + 0.8 + i * 0.15) * (1 - bl)); b.spin(0); if (fp > 0) b.fly(fp, TGT[k], k === 'PSC' ? 9 : 6); });
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env;
      env.chapterCard(t, 2, 'Foundations and slabs', from + 0.4);
      const f = fade(t);
      // ---- tags at the targets (orange), one per word
      const tagSpec = [['footings', 'OPC', B.footings, -120, -50], ['columns', 'PPC', B.columns, 0, -70], ['beams', 'PPC', B.beams, 140, -20], ['slabs', 'PSC', B.slabs, 0, -60]];
      const tagEnd = B.drawing - 0.3;
      tagSpec.forEach(([s, k, t0, dx, dy]) => { const a = P(t, t0 + 0.6, t0 + 1.0) * (1 - P(t, tagEnd - 0.4, tagEnd)) * f; if (a <= 0) return;
        const p = s === 'beams' ? env.scr(9, 6.5, 12.4) : env.scr(...TGT[k]); O.tag(s, p[0] + dx, p[1] + dy, 30, '#fff', BRAND.orange, a, U.backOut(a)); env.ring(p, t, t0 + 0.7, BRAND.orange, 8, 90); });
      // ---- card 1: who decides
      const a1 = P(t, from + 0.9, from + 1.4) * (1 - P(t, B.drawing - 0.5, B.drawing - 0.1)) * f;
      if (a1 > 0) { env.card(70, 300, 680, 190, a1);
        O.text('STRUCTURAL WORK', 110, 345, 22, '#FFB37E', 800, 'left', a1, 'Inter', 5);
        O.text('Your engineer decides', 110, 400, 50, env.INK, 700, 'left', a1, 'Cormorant');
        const nb = P(t, B.shop - 0.3, B.shop + 0.2);
        O.text('not you · not the shopkeeper', 112, 448, 26, 'rgba(255,215,195,0.9)', 700, 'left', a1 * nb, 'Inter', 1);
        const eb = P(t, B.engineer - 0.1, B.engineer + 0.3); if (eb > 0) { ctx.save(); ctx.globalAlpha *= a1 * eb; ctx.fillStyle = BRAND.orange; ctx.fillRect(110, 418, 350 * U.easeOut(eb), 4); ctx.restore(); } }
      // ---- card 2: the spec card (SAMPLE)
      const a2 = P(t, B.drawing - 0.1, B.drawing + 0.4) * f;
      if (a2 > 0) { const X = 70, Y = 300; env.card(X, Y, 680, 300, a2);
        O.text('STRUCTURAL DRAWING · SPEC', X + 40, Y + 45, 22, '#FFB37E', 800, 'left', a2, 'Inter', 5);
        // tiny drawing icon
        ctx.save(); ctx.globalAlpha *= a2; ctx.strokeStyle = 'rgba(255,230,210,0.8)'; ctx.lineWidth = 2; ctx.strokeRect(X + 40, Y + 70, 120, 90);
        ctx.beginPath(); ctx.moveTo(X + 40, Y + 115); ctx.lineTo(X + 160, Y + 115); ctx.moveTo(X + 100, Y + 70); ctx.lineTo(X + 100, Y + 160); ctx.stroke();
        ctx.translate(X + 100, Y + 118); ctx.rotate(-0.18); ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(-48, -14, 96, 28); ctx.fillStyle = RED; ctx.font = '800 18px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('SAMPLE', 0, 1); ctx.restore();
        [['Cement type', B.type], ['Grade', B.grade], ['Mix', B.mix]].forEach(([s, t0], i) => { const k = P(t, t0 - 0.1, t0 + 0.3); const y = Y + 92 + i * 52; const hl = k * (1 - P(t, B.follow - 0.3, B.follow));
          ctx.save(); ctx.globalAlpha *= a2; ctx.fillStyle = hl > 0.01 ? `rgba(239,75,6,${0.25 + 0.45 * hl})` : 'rgba(255,255,255,0.08)'; ctx.strokeStyle = hl > 0.01 ? BRAND.orange : 'rgba(255,230,210,0.3)'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.roundRect(X + 190, y - 22, 450, 44, 12); ctx.fill(); ctx.stroke(); ctx.restore();
          O.text(s, X + 212, y + 2, 30, env.INK, 700, 'left', a2, 'Cormorant'); O.text('— —', X + 610, y + 2, 26, '#FFD9C0', 700, 'right', a2, 'Inter');
          if (k > 0) env.ring([X + 600, y], t, t0, BRAND.orange, 6, 60); });
        const fa = P(t, B.follow - 0.1, B.follow + 0.4);
        if (fa > 0) { ctx.save(); ctx.globalAlpha *= a2 * fa; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(X + 54, Y + 262, 14, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(X + 47, Y + 262); ctx.lineTo(X + 52, Y + 268); ctx.lineTo(X + 61, Y + 256); ctx.stroke(); ctx.restore();
          O.text('Follow the specification', X + 80, Y + 264, 36, '#BFF3F6', 700, 'left', a2 * fa, 'Cormorant'); } }
      // ---- cheaper bag on offer (red, crossed out) — right of the spec card, over empty ground
      const ca = P(t, B.cheaper - 0.2, B.cheaper + 0.3) * (1 - P(t, B.substitute - 0.5, B.substitute - 0.1)) * f;
      if (ca > 0) { const X = 790, Y = 330; env.card(X, Y, 330, 120, ca);
        ctx.save(); ctx.globalAlpha *= ca; ctx.fillStyle = '#C9B8A6'; ctx.beginPath(); ctx.roundRect(X + 24, Y + 22, 54, 76, 12); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(X + 34, Y + 42, 34, 26); ctx.restore();
        O.text('Cheaper bag', X + 96, Y + 52, 32, env.INK, 700, 'left', ca, 'Cormorant'); O.text('ON OFFER AT THE SHOP', X + 98, Y + 84, 16, '#FFB0A0', 800, 'left', ca, 'Inter', 3);
        const xa = P(t, B.shop2 - 0.1, B.shop2 + 0.3); if (xa > 0) { ctx.save(); ctx.globalAlpha *= ca * xa; ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(X + 16, Y + 16); ctx.lineTo(X + 16 + 298 * xa, Y + 16 + 88 * xa); ctx.moveTo(X + 314, Y + 16); ctx.lineTo(X + 314 - 298 * xa, Y + 16 + 88 * xa); ctx.stroke(); ctx.restore(); } }
      // ---- substitute → ask your engineer, in writing
      const sa = P(t, B.substitute - 0.1, B.substitute + 0.4) * f;
      if (sa > 0) { const X = 70, Y = 630; env.card(X, Y, 680, 150, sa);
        // written-approval note icon
        ctx.save(); ctx.globalAlpha *= sa; ctx.fillStyle = '#F6EDE2'; ctx.beginPath(); ctx.roundRect(X + 30, Y + 22, 72, 96, 8); ctx.fill();
        ctx.strokeStyle = 'rgba(90,40,18,0.5)'; ctx.lineWidth = 2; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(X + 42, Y + 44 + i * 16); ctx.lineTo(X + 90, Y + 44 + i * 16); ctx.stroke(); }
        const wk = P(t, B.writing - 0.1, B.writing + 0.4); ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X + 46, Y + 106); ctx.lineTo(X + 46 + 40 * wk, Y + 100 - 8 * Math.sin(wk * 6)); ctx.stroke(); ctx.restore();
        O.text('Substitute suggested on site?', X + 126, Y + 52, 34, env.INK, 700, 'left', sa, 'Cormorant');
        const aa = P(t, B.ask - 0.1, B.ask + 0.3); O.text('Ask your engineer first', X + 128, Y + 92, 26, '#FFB37E', 700, 'left', sa * aa, 'Inter');
        O.text('· in writing', X + 420, Y + 92, 26, '#BFF3F6', 700, 'left', sa * P(t, B.writing - 0.1, B.writing + 0.3), 'Inter');
        O.text('[confirm with your engineer]', X + 128, Y + 126, 18, 'rgba(255,225,200,0.7)', 600, 'left', sa, 'Inter');
        if (aa > 0) env.ring([X + 66, Y + 70], t, B.writing, TEAL, 8, 80); }
    },
    words: ['footings', 'columns', 'beams', 'slabs', 'engineer', 'drawing', 'type', 'grade', 'mix', 'follow', 'cheaper', 'substitute', 'writing'],
  };
}
