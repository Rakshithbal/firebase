// Y10 chapter 6 — Common situations. Legal topic: general guidance only, no names, numbers, fees or timelines.
// S6_1: two quote bubbles pop ("it will be converted soon", "everyone in this layout has B-khata") → S6_2: they fade to grey, amber tag
// "reasons to check MORE carefully, not less" → S6_3: "ask for CURRENT documents" — an old copy crossed out, the current one ticked, ring on the docs →
// S6_4: "check what the record shows TODAY" — yourself (local body) or through your advocate → S6_5: lock close-up, an ADVANCE bar sits locked,
// a red "pay the advance now — hurry!" bubble pulses; the "advocate check" chip turns teal on "slow down", then the padlock opens and the bar unlocks.
export default (env) => {
  const { U, tl, O, ctx, BRAND, INK, K } = env;
  const RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E', AMBER = '#E0A040', GREY = 'rgba(255,230,205,0.45)';
  const from = tl.start('S6_1') - 0.4, to = tl.start('S7_1') - 0.4;
  const P = U.prog;
  const w = (id, word) => {
    const L = (env.T.lines || []).find((l) => l.id === id); if (!L) return from;
    const k = (L.words || []).find((x) => x.w.toLowerCase().replace(/[^a-z']/g, '') === word);
    return k ? k.s : L.start;
  };
  const B = {
    s1: tl.start('S6_1'), q1: w('S6_1', 'it'), q2: w('S6_1', 'everyone'),
    s2: tl.start('S6_2'), reasons: w('S6_2', 'reasons'), more: w('S6_2', 'more'), not: w('S6_2', 'not'),
    s3: tl.start('S6_3'), current: w('S6_3', 'current'), old: w('S6_3', 'old'),
    s4: tl.start('S6_4'), yourself: w('S6_4', 'yourself'), advocate: w('S6_4', 'advocate'), record: w('S6_4', 'record'), today: w('S6_4', 'today'),
    s5: tl.start('S6_5'), hurry: w('S6_5', 'hurry'), advance: w('S6_5', 'advance'), verified: w('S6_5', 'verified'), slow: w('S6_5', 'slow'),
  };
  B.open = B.slow + 0.5;
  const inWin = (t) => t >= from && t < to;
  const fo = (t) => 1 - P(t, to - 0.6, to);
  const H = env.HOLD;

  // ---- camera: plot (docs framed right) → docs closer → lock close-up (framed right)
  const PLOT = Object.assign({}, K.cams.plot, { tx: 1240 }), PLOT2 = Object.assign({}, PLOT, { s: 17, yaw: (K.cams.plot.yaw || 0) - 0.05 });
  const DOCS = Object.assign({}, K.cams.docs, { tx: 1250 }), DOCS2 = Object.assign({}, DOCS, { s: 40, yaw: (K.cams.docs.yaw || 0) - 0.05 });
  const LOCK = Object.assign({}, K.cams.lock, { tx: 1260 }), LOCK2 = Object.assign({}, LOCK, { s: 126, yaw: (K.cams.lock.yaw || 0) - 0.06 });
  const keys = [H(from + 0.6, PLOT), H(B.s3 - 1.0, PLOT2), H(B.s3 + 0.4, DOCS), H(B.s5 - 1.0, DOCS2), H(B.s5 + 0.5, LOCK), H(to + 0.6, LOCK2)];

  function update(t) {
    if (!inWin(t)) return;
    // S6_4: what the record shows — owner + area fields glow faintly on both sample docs
    const ra = P(t, B.record - 0.2, B.record + 0.4) * (1 - P(t, B.s5 - 0.6, B.s5));
    if (ra > 0) { K.docs.A.highlight('owner', ra); K.docs.B.highlight('owner', ra); K.docs.A.highlight('area', ra); K.docs.B.highlight('area', ra); }
    // S6_5: padlock appears, opens only after the advocate check
    K.lock.set(P(t, B.s5 - 0.2, B.s5 + 0.6));
    K.lock.open(P(t, B.open, B.open + 1.0));
  }

  // ---- 2D helpers
  function tick(x, y, k, color = TEAL, s = 1) {
    if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 9 * s, y);
    const k1 = Math.min(1, k * 2); ctx.lineTo(x - 9 * s + 6 * s * k1, y + 6 * s * k1);
    if (k > 0.5) { const k2 = (k - 0.5) * 2; ctx.lineTo(x - 3 * s + 13 * s * k2, y + 6 * s - 15 * s * k2); }
    ctx.stroke(); ctx.restore();
  }
  function cross(x, y, r, k, a = 1) {
    if (k <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = RED; ctx.lineWidth = 8; ctx.lineCap = 'round'; const e = U.easeOut(Math.min(1, k * 2));
    ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * e, y - r + 2 * r * e); ctx.stroke();
    if (k > 0.5) { const e2 = U.easeOut((k - 0.5) * 2); ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * e2, y - r + 2 * r * e2); ctx.stroke(); }
    ctx.restore();
  }
  // speech bubble with a small tail at bottom-left; col = border colour, grey = 0..1 fade to grey
  function bubble(s, x, y, wd, a, sc, col, grey) {
    if (a <= 0.01) return;
    const h = 92; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + h / 2); ctx.scale(sc, sc); ctx.translate(0, -h / 2);
    ctx.fillStyle = grey > 0.5 ? 'rgba(70,52,40,0.86)' : 'rgba(74,32,12,0.9)'; ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(0, 0, wd, h, 26); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(40, h - 1); ctx.lineTo(30, h + 26); ctx.lineTo(70, h - 1); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    const tc = grey > 0.5 ? GREY : INK;
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + h / 2); ctx.scale(sc, sc); ctx.translate(-x, -(y + h / 2));
    O.text('“' + s + '”', x + 34, y + 54, 34, tc, 700, 'left', 1, 'Cormorant'); ctx.restore();
  }
  // simple 2D paper icon
  function paper(x, y, a, col, label, lc) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = 'rgba(255,246,236,0.95)'; ctx.strokeStyle = col; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 58, y); ctx.lineTo(x + 78, y + 20); ctx.lineTo(x + 78, y + 100); ctx.lineTo(x, y + 100); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(120,80,50,0.35)'; for (let i = 0; i < 4; i++) ctx.fillRect(x + 12, y + 32 + i * 15, i === 3 ? 30 : 54, 5);
    ctx.restore(); O.text(label, x + 39, y + 128, 16, lc, 800, 'center', a, 'Inter', 3);
  }
  function chip(s, x, y, wd, a, bg, fg = '#fff') {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(x, y, wd, 44, 22); ctx.fill(); ctx.restore();
    O.text(s, x + wd / 2, y + 23, 19, fg, 800, 'center', a, 'Inter', 1.5);
  }

  const LX = 70, LW = 560;

  function draw(t) {
    if (!inWin(t)) return;
    const f = fo(t);
    env.chapterCard(t, 6, 'Common situations', from + 0.4, 2.4);

    // ---- S6_1 / S6_2: the two phrases, then "check MORE carefully"
    const qa = (1 - P(t, B.s3 - 0.5, B.s3 - 0.1)) * f;
    const g = P(t, B.s2 + 0.2, B.s2 + 0.7);
    const a1 = P(t, B.q1 - 0.15, B.q1 + 0.2) * qa, a2 = P(t, B.q2 - 0.15, B.q2 + 0.2) * qa;
    const s1 = U.lerp(0.6, 1, U.backOut(P(t, B.q1 - 0.15, B.q1 + 0.35))), s2 = U.lerp(0.6, 1, U.backOut(P(t, B.q2 - 0.15, B.q2 + 0.35)));
    const bc = g > 0 ? `rgba(224,160,64,${0.5 + 0.5 * g})` : BRAND.orange;
    bubble('it will be converted soon', LX, 300, 520, a1, s1, g > 0.5 ? 'rgba(255,230,205,0.35)' : BRAND.orange, g);
    bubble('everyone in this layout has B-khata', LX + 40, 440, 600, a2, s2, g > 0.5 ? 'rgba(255,230,205,0.35)' : bc, g);
    const ta = P(t, B.reasons - 0.15, B.reasons + 0.25) * qa;
    if (ta > 0) {
      env.card(LX, 590, LW, 190, ta);
      O.text('HEARD THIS?', LX + 40, 632, 20, AMBER, 800, 'left', ta, 'Inter', 5);
      O.text('Check MORE carefully', LX + 40, 684, 44, INK, 700, 'left', ta, 'Cormorant');
      const na = P(t, B.not - 0.1, B.not + 0.3);
      O.text('not less', LX + 40, 734, 32, RED, 700, 'left', ta * na, 'Cormorant');
      ctx.save(); ctx.globalAlpha *= ta * na; ctx.strokeStyle = RED; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(LX + 36, 733); ctx.lineTo(LX + 36 + 100 * U.easeOut(P(t, B.not + 0.2, B.not + 0.5)), 733); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.globalAlpha *= ta; ctx.fillStyle = BRAND.orange; ctx.fillRect(LX + 40, 702, 150 * U.easeOut(P(t, B.more - 0.1, B.more + 0.4)), 4); ctx.restore();
      O.text('a reason to verify, never a reason to skip it', LX + 40, 768, 15, 'rgba(255,230,205,0.7)', 700, 'left', ta, 'Inter', 1);
      env.ring([LX + 110, 684], t, B.more, AMBER, 10, 120);
    }

    // ---- S6_3: current documents, not old copies
    const ca = P(t, B.s3 - 0.1, B.s3 + 0.3) * (1 - P(t, B.s4 - 0.5, B.s4 - 0.1)) * f;
    if (ca > 0) {
      env.card(LX, 320, LW, 300, ca);
      O.text('ASK FOR', LX + 40, 364, 20, SOFT, 800, 'left', ca, 'Inter', 5);
      O.text('Current documents', LX + 40, 414, 46, INK, 700, 'left', ca, 'Cormorant');
      const cur = P(t, B.current - 0.1, B.current + 0.3), old = P(t, B.old - 0.2, B.old + 0.2);
      paper(LX + 70, 452, ca * cur, TEAL, 'CURRENT', TEAL);
      ctx.save(); ctx.globalAlpha *= ca; tick(LX + 165, 470, P(t, B.current + 0.1, B.current + 0.5), TEAL, 1.4); ctx.restore();
      paper(LX + 330, 452, ca * old, 'rgba(160,120,90,0.8)', 'OLD COPY', 'rgba(255,230,205,0.6)');
      ctx.save(); ctx.globalAlpha *= ca; cross(LX + 369, 502, 34, P(t, B.old + 0.1, B.old + 0.6)); ctx.restore();
      O.text('[confirm with an advocate]', LX + 40, 604, 15, 'rgba(255,230,205,0.7)', 700, 'left', ca * P(t, B.current, B.current + 0.4), 'Inter');
    }
    // ring on the sample docs on "current"
    const pa = env.scr(...K.docs.A.topAnchor()), pb = env.scr(...K.docs.B.topAnchor());
    env.ring(pa, t, B.current, TEAL, 12, 120); env.ring(pb, t, B.current + 0.15, TEAL, 12, 120);

    // ---- S6_4: check today's record — yourself or through your advocate
    const da = P(t, B.s4 - 0.1, B.s4 + 0.3) * (1 - P(t, B.s5 - 0.5, B.s5 - 0.1)) * f;
    if (da > 0) {
      env.card(LX, 320, LW, 330, da);
      O.text('CHECK THE RECORD', LX + 40, 364, 20, SOFT, 800, 'left', da, 'Inter', 5);
      O.text('What it shows today', LX + 40, 414, 46, INK, 700, 'left', da, 'Cormorant');
      ctx.save(); ctx.globalAlpha *= da; ctx.fillStyle = BRAND.orange; ctx.fillRect(LX + 296, 430, 120 * U.easeOut(P(t, B.today - 0.1, B.today + 0.4)), 4); ctx.restore();
      chip('YOURSELF · AT THE LOCAL BODY', LX + 40, 460, 420, da * P(t, B.yourself - 0.15, B.yourself + 0.2), TEAL);
      O.text('or', LX + 60, 534, 22, 'rgba(255,230,205,0.7)', 700, 'left', da * P(t, B.advocate - 0.6, B.advocate - 0.3), 'Cormorant');
      chip('THROUGH YOUR ADVOCATE', LX + 40, 552, 360, da * P(t, B.advocate - 0.15, B.advocate + 0.2), TEAL);
      O.text('[confirm with an advocate]', LX + 40, 630, 15, 'rgba(255,230,205,0.7)', 700, 'left', da * P(t, B.advocate, B.advocate + 0.4), 'Inter');
    }
    if (t > B.s4 - 0.2 && t < B.s5) {
      env.ring([LX + 250, 482], t, B.yourself, TEAL, 10, 90); env.ring([LX + 220, 574], t, B.advocate, TEAL, 10, 90);
    }

    // ---- S6_5: advance locked until verified
    const la = P(t, B.s5 - 0.1, B.s5 + 0.3) * f;
    if (la > 0) {
      const ck = P(t, B.slow - 0.1, B.slow + 0.3), op = P(t, B.open + 0.6, B.open + 1.1);
      env.card(LX, 320, LW, 340, la);
      O.text('BEFORE ANY ADVANCE', LX + 40, 364, 20, SOFT, 800, 'left', la, 'Inter', 5);
      O.text(ck > 0.5 ? 'Verified first' : 'Slow down', LX + 40, 414, 46, INK, 700, 'left', la, 'Cormorant');
      // advance bar
      const bx = LX + 40, by = 446, bw = 480;
      ctx.save(); ctx.globalAlpha *= la; ctx.fillStyle = 'rgba(255,230,205,0.14)'; ctx.beginPath(); ctx.roundRect(bx, by, bw, 50, 25); ctx.fill();
      if (op > 0) { ctx.fillStyle = TEAL; ctx.beginPath(); ctx.roundRect(bx, by, Math.max(50, bw * U.easeOut(op)), 50, 25); ctx.fill(); }
      ctx.restore();
      O.text(op > 0.5 ? 'ADVANCE · UNLOCKED' : 'ADVANCE · LOCKED', bx + bw / 2, by + 26, 20, op > 0.5 ? '#fff' : 'rgba(255,230,205,0.75)', 800, 'center', la, 'Inter', 3);
      // checklist chip: advocate check (grey → teal)
      ctx.save(); ctx.globalAlpha *= la; ctx.fillStyle = ck > 0 ? `rgba(31,163,154,${0.25 + 0.75 * ck})` : 'rgba(255,230,205,0.14)'; ctx.beginPath(); ctx.roundRect(bx, 520, 330, 48, 24); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha *= la; ctx.strokeStyle = ck > 0.5 ? '#fff' : 'rgba(255,230,205,0.6)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(bx + 14, 532, 24, 24, 6); ctx.stroke(); tick(bx + 26, 544, P(t, B.slow, B.slow + 0.4), '#fff', 0.7); ctx.restore();
      O.text('ADVOCATE CHECK DONE', bx + 52, 545, 19, ck > 0.5 ? '#fff' : 'rgba(255,230,205,0.6)', 800, 'left', la, 'Inter', 1.5);
      O.text('documents verified · record checked', bx, 600, 16, 'rgba(255,230,205,0.7)', 700, 'left', la * P(t, B.verified - 0.1, B.verified + 0.3), 'Inter', 1);
      O.text('[confirm with an advocate]', bx, 640, 15, 'rgba(255,230,205,0.7)', 700, 'left', la * P(t, B.verified, B.verified + 0.4), 'Inter');
      env.ring([bx + 26, 544], t, B.slow, TEAL, 8, 80);
      env.ring([bx + bw / 2, by + 25], t, B.open + 0.6, TEAL, 20, 220);

      // red "hurry" bubble from the seller side (right of the padlock), pulses until the check is done
      const lp = env.scr(...K.lock.pos);
      const ha = P(t, B.hurry - 0.2, B.hurry + 0.15) * (1 - P(t, B.slow - 0.2, B.slow + 0.3)) * f;
      if (ha > 0) {
        const pulse = 1 + 0.05 * Math.sin((t - B.hurry) * 9) * (t > B.hurry ? 1 : 0);
        const hx = Math.min(1460, lp[0] + 150), hy = Math.max(160, lp[1] - 260);
        ctx.save(); ctx.globalAlpha *= ha; ctx.translate(hx + 200, hy + 46); ctx.scale(pulse, pulse); ctx.translate(-(hx + 200), -(hy + 46));
        ctx.fillStyle = 'rgba(74,20,12,0.92)'; ctx.strokeStyle = RED; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.roundRect(hx, hy, 400, 92, 26); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(hx + 40, hy + 91); ctx.lineTo(hx + 20, hy + 124); ctx.lineTo(hx + 80, hy + 91); ctx.closePath(); ctx.fill(); ctx.stroke();
        O.text('“Pay the advance now!”', hx + 30, hy + 44, 32, INK, 700, 'left', 1, 'Cormorant');
        O.text('SELLER IN A HURRY', hx + 32, hy + 74, 14, '#FF9A8A', 800, 'left', 1, 'Inter', 3);
        ctx.restore();
      }
      // "SLOW DOWN" tag over the padlock
      O.tag(op > 0.5 ? 'verified → then pay' : 'slow down', lp[0], lp[1] - 130, 28, '#fff', op > 0.5 ? TEAL : BRAND.orange, P(t, B.slow - 0.1, B.slow + 0.3) * f, U.backOut(P(t, B.slow - 0.1, B.slow + 0.4)));
    }
  }

  const words = [];
  return { from, to, keys, update, draw, words };
};
