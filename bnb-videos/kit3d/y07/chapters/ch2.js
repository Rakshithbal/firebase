// Y07 chapter 2 — Foundation (mistakes 3–4).
// Mistake 3: footings rise; the centre footing shrinks red ("it's enough") as the voice lists smaller / shallower / less steel, then snaps back to
// its designed size; teal "never change without written approval" + engineer card.
// Mistake 4: the plinth beam forms; a low wall with red damp creeping up (peeling paint · salt marks · musty rooms); then the damp-proof layer
// appears on the plinth and the damp recedes; teal "damp protection before the walls" + "[confirm with your engineer]".
// Counter: 2 → 3 on "Mistake three", 3 → 4 on "Mistake four".
export default function (env) {
  const { U, tl, O, BRAND, S, HOLD } = env;
  const from = tl.start('S2_1') - 0.4, to = tl.start('S3_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    m3: w('S2_1', 'mistake'), found: w('S2_1', 'foundation'),
    footings: w('S2_2', 'footings'), smaller: w('S2_2', 'smaller'), shallower: w('S2_2', 'shallower'), steel: w('S2_2', 'steel'), enough: w('S2_2', "it's"),
    designed: w('S2_3', 'designed'), loads: w('S2_3', 'loads'),
    never: w('S2_4', 'never'), engineer: w('S2_4', "engineer's"), written: w('S2_4', 'written'),
    m4: w('S2_5', 'mistake'), damp: w('S2_5', 'damp'), plinth: w('S2_5', 'plinth'),
    moisture: w('S2_6', 'moisture'), climb: w('S2_6', 'climb'),
    peeling: w('S2_7', 'peeling'), salt: w('S2_7', 'salt'), musty: w('S2_7', 'musty'), hard: w('S2_7', 'hard'),
    ask: w('S2_8', 'ask'), protection: w('S2_8', 'protection'), before: w('S2_8', 'before'), walls: w('S2_8', 'walls'),
  };
  // ---- framings (site on the right, cards on the left)
  const WHOLE = { s: 28, yaw: -0.55, pitch: 0.9, tx: 1200, ty: 600, fx: 15, fy: 18, fz: 2 };
  const FOOT = { s: 62, yaw: -0.5, pitch: 0.92, tx: 1200, ty: 620, fx: 15, fy: 20, fz: 0.8 };       // centre footing (index 4)
  const PLIN = { s: 40, yaw: -0.5, pitch: 0.95, tx: 1180, ty: 620, fx: 13, fy: 14, fz: 2 };         // plinth beam forming
  const DAMP = { s: 55, yaw: -0.4, pitch: 1.1, tx: 1200, ty: 600, fx: 9, fy: 6, fz: 4 };            // low wall on the front face
  const push = (k, ds) => Object.assign({}, k, { s: k.s + ds });
  const keys = [
    HOLD(from, WHOLE), HOLD(B.footings - 0.8, push(WHOLE, 2)),
    HOLD(B.footings + 0.4, FOOT), HOLD(B.never - 0.5, push(FOOT, 4)),
    HOLD(B.never + 0.6, push(WHOLE, 1)), HOLD(B.m4 - 0.4, push(WHOLE, 2.5)),
    HOLD(B.m4 + 0.8, PLIN), HOLD(B.moisture - 0.4, push(PLIN, 3)),
    HOLD(B.moisture + 0.6, DAMP), HOLD(B.walls + 0.3, push(DAMP, 4)),
    HOLD(to - 0.2, push(WHOLE, 1)),
  ];
  // ---- state
  const fade = (t) => 1 - P(t, to - 0.6, to);
  const footP = (t) => P(t, from + 0.6, B.footings + 0.6);                       // footings rise
  const shrinkA = (t) => P(t, B.smaller - 0.2, B.smaller + 0.5) * (1 - P(t, B.designed - 0.2, B.designed + 0.4));
  const plinthP = (t) => P(t, B.m4 + 0.4, B.plinth + 1.4);
  const dampP = (t) => P(t, B.climb - 0.5, B.musty + 0.5) * (1 - P(t, B.protection + 0.3, B.protection + 1.4));
  const wallVis = (t) => P(t, B.moisture - 0.6, B.moisture - 0.1) * (1 - P(t, B.walls + 0.8, B.walls + 1.4));
  const dpcP = (t) => P(t, B.protection - 0.3, B.protection + 0.7);
  const scrF = () => env.scr(15, 20, 1.6);
  const scrD = () => env.scr(8.4, 5.9, 4.6);
  const counterN = (t) => (t < B.m3 ? 2 : t < B.m4 ? 3 : 4);

  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      // site progress: footings stage, then plinth; blend back to the framework default over the last ~1.2 s
      const fp = footP(t), pp = plinthP(t);
      const myU = 0.12 + 0.1 * fp + 0.07 * pp;
      const bl = P(t, to - 1.2, to);
      S.timelapse(U.lerp(myU, env.siteProgress(t), bl));
      if (fp < 1 && pp <= 0.01) S.footings.set(Math.max(0.001, fp));
      S.footings.shrink(4, shrinkA(t));
      if (pp > 0.01) S.plinth.set(Math.max(pp, 0.001));
      const dv = wallVis(t), dp = dampP(t);
      if (dv > 0.01) S.damp.set(Math.max(0.006, dp), 1);
      const dc = dpcP(t); if (dc > 0.01) S.dpc.set(Math.max(dc * (1 - bl), 0));
      env.counter(counterN(t), P(t, from, from + 0.4) * (1 - P(t, to - 0.3, to)));
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env;
      env.chapterCard(t, 2, 'Foundation', from + 0.4);
      const f = fade(t);
      // ---- mistake cards on the left
      const mcard = (n, title, sub, fix, t0, tFix, t1, extra) => {
        const a = P(t, t0 - 0.1, t0 + 0.4) * (1 - P(t, t1 - 0.5, t1 - 0.1)) * f; if (a <= 0) return;
        const fx = P(t, tFix - 0.1, tFix + 0.4);
        env.card(70, 300, 660, extra ? 254 : 220, a);
        O.text('MISTAKE ' + n, 110, 345, 22, '#FFB37E', 800, 'left', a, 'Inter', 5);
        O.text(title, 110, 398, 46, env.INK, 700, 'left', a, 'Cormorant');
        O.text(sub, 110, 438, 22, 'rgba(255,215,195,0.9)', 700, 'left', a * (1 - 0.5 * fx), 'Inter', 2);
        if (fx > 0) { ctx.save(); ctx.globalAlpha *= a * fx; ctx.fillStyle = TEAL; ctx.beginPath(); ctx.arc(124, 482, 13, 0, 7); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(117, 482); ctx.lineTo(122, 488); ctx.lineTo(131, 476); ctx.stroke(); ctx.restore();
          O.text(fix, 148, 484, 34, '#BFF3F6', 700, 'left', a * fx, 'Cormorant'); }
        if (extra) O.text(extra, 110, 528, 20, 'rgba(255,225,200,0.75)', 600, 'left', a * fx, 'Inter');
      };
      mcard(3, 'Changing the foundation on site', 'SMALLER · SHALLOWER · LESS STEEL', 'Never without written approval', B.m3, B.never, B.m4, 'your engineer signs any change');
      mcard(4, 'No damp protection at plinth', 'GROUND MOISTURE CLIMBS THE WALLS', 'Damp protection before the walls', B.m4, B.protection, to + 0.6, '[confirm with your engineer]');
      // engineer card (mistake 3 fix)
      const ea = P(t, B.engineer - 0.2, B.engineer + 0.3) * (1 - P(t, B.m4 - 0.6, B.m4 - 0.2)) * f;
      if (ea > 0) { env.card(70, 584, 700, 96, ea);
        ctx.save(); ctx.globalAlpha *= ea; ctx.strokeStyle = '#FFB37E'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(118, 632, 16, Math.PI, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(98, 634); ctx.lineTo(138, 634); ctx.stroke();
        ctx.beginPath(); ctx.arc(118, 646, 9, 0, 7); ctx.stroke(); ctx.restore();
        O.text('Engineer · written approval', 152, 626, 34, env.INK, 700, 'left', ea, 'Cormorant');
        O.text('FOOTINGS ARE DESIGNED FOR YOUR LOADS', 152, 656, 18, '#FFB37E', 800, 'left', ea, 'Inter', 3); }
      // ---- tags in the scene
      const sa = P(t, B.smaller - 0.1, B.smaller + 0.3) * (1 - P(t, B.designed - 0.3, B.designed + 0.1));
      if (sa > 0) { const p = scrF(); O.tag('smaller', p[0] - 150, p[1] - 60, 30, '#fff', RED, sa * P(t, B.smaller - 0.1, B.smaller + 0.2), U.backOut(sa));
        O.tag('shallower', p[0] + 150, p[1] - 60, 30, '#fff', RED, sa * P(t, B.shallower - 0.1, B.shallower + 0.2), 1);
        O.tag('less steel', p[0], p[1] + 70, 30, '#fff', RED, sa * P(t, B.steel - 0.1, B.steel + 0.2), 1);
        env.ring(p, t, B.smaller, RED, 10, 130); }
      const qa = P(t, B.enough - 0.1, B.enough + 0.3) * (1 - P(t, B.designed - 0.3, B.designed + 0.1));
      if (qa > 0) { const p = scrF(); O.tag('✗ "it\'s enough"', p[0], p[1] - 130, 36, '#fff', RED, qa, U.backOut(qa)); }
      const da2 = P(t, B.designed + 0.2, B.designed + 0.6) * (1 - P(t, B.m4 - 0.7, B.m4 - 0.3));
      if (da2 > 0) { const p = scrF(); O.tag('✓ back to the designed size', p[0], p[1] - 110, 32, '#fff', TEAL, da2, U.backOut(da2)); env.ring(p, t, B.designed + 0.3, TEAL, 10, 130); }
      const pa = P(t, B.plinth - 0.1, B.plinth + 0.4) * (1 - P(t, B.moisture - 0.5, B.moisture - 0.1));
      if (pa > 0) { const p = env.scr(13, 6, 2.6); O.tag('plinth beam', p[0], p[1] - 70, 30, '#fff', env.DEEP, pa, U.backOut(pa)); }
      // damp symptoms
      const sym = [['peeling paint', B.peeling, -170, -150], ['salt marks', B.salt, 170, -110], ['musty rooms', B.musty, -40, -230]];
      const symA = (1 - P(t, B.protection - 0.4, B.protection)) * f;
      sym.forEach(([s, t0, dx, dy]) => { const a = P(t, t0 - 0.1, t0 + 0.3) * symA; if (a <= 0) return; const p = scrD(); O.tag(s, p[0] + dx, p[1] + dy, 30, '#fff', RED, a, U.backOut(a)); env.ring([p[0] + dx * 0.4, p[1] + 20], t, t0, RED, 8, 90); });
      const ca = P(t, B.climb - 0.1, B.climb + 0.3) * (1 - P(t, B.peeling - 0.3, B.peeling + 0.1));
      if (ca > 0) { const p = scrD(); O.tag('moisture climbs up', p[0], p[1] - 150, 30, '#fff', RED, ca, U.backOut(ca)); }
      const ta = P(t, B.protection + 0.3, B.protection + 0.7) * f;
      if (ta > 0) { const p = env.scr(8.4, 5.9, 2.5); O.tag('✓ damp protection layer', p[0], p[1] + 80, 32, '#fff', TEAL, ta, U.backOut(ta)); env.ring(p, t, B.protection + 0.4, TEAL, 10, 140); }
    },
    words: ['foundation', 'footings', 'smaller', 'shallower', 'steel', 'enough', 'designed', 'never', 'written', 'damp', 'plinth', 'moisture', 'peeling', 'salt', 'musty', 'protection', 'walls'],
  };
}
