// Y07 chapter 4 — Services (mistakes 7–8). Brick walls rise; mistake 7: a wall broken later to run a pipe (red chase, "again and again"),
// fix: pipes + conduits routed before plaster (teal), with switch · light · socket · tap · drain icons landing on their words.
// Mistake 8: bathrooms on different sides — a long horizontal pipe (red, "blocks · leaks at joints"); fix: stacked wet areas, pipe drops straight down (teal).
export default function (env) {
  const { U, tl, O, BRAND, S, HOLD } = env;
  const from = tl.start('S4_1') - 0.4, to = tl.start('S5_1') - 0.4;
  const inWin = (t) => t >= from && t < to;
  const RED = '#D93A2B', TEAL = '#2FB3C0', P = U.prog;
  const w = (id, word, n = 0) => tl.word(id, word, n);
  const B = {
    seven: w('S4_1', 'seven'), pipes7: w('S4_1', 'pipes'),
    marked: w('S4_2', 'marked'), broken: w('S4_2', 'broken'), again: w('S4_2', 'again', 1),
    decide: w('S4_3', 'decide'), sw: w('S4_3', 'switch'), light: w('S4_3', 'light'), socket: w('S4_3', 'socket'), tap: w('S4_3', 'tap'), drain: w('S4_3', 'drain'),
    conduits: w('S4_3', 'conduits'), plaster: w('S4_3', 'plaster'),
    eight: w('S4_4', 'eight'), different: w('S4_4', 'different'),
    cross: w('S4_5', 'cross'), horizontal: w('S4_5', 'horizontal'), block: w('S4_5', 'block'), leak: w('S4_5', 'leak'), joints: w('S4_5', 'joints'),
    stack: w('S4_6', 'stack'), straight: w('S4_6', 'straight'),
  };
  // framings: site on the right, cards on the left
  const SITE = { s: 30, yaw: -0.55, pitch: 0.9, tx: 1180, ty: 600, fx: 15, fy: 18, fz: 6 };
  const WALL = { s: 48, yaw: -0.3, pitch: 1.1, tx: 1180, ty: 600, fx: 20, fy: 6, fz: 7 };       // front wall: chase + conduits
  const BATH = { s: 32, yaw: -0.9, pitch: 1.15, tx: 1180, ty: 600, fx: 15, fy: 30, fz: 12 };    // both bathroom stacks
  const push = (k, ds) => Object.assign({}, k, { s: k.s + ds });
  const keys = [
    HOLD(from, SITE), HOLD(B.marked - 0.6, push(SITE, 2.5)),
    HOLD(B.marked + 0.6, WALL), HOLD(B.plaster + 0.6, push(WALL, 4)),
    HOLD(B.eight + 0.2, BATH), HOLD(B.stack - 0.6, push(BATH, 2)),
    HOLD(B.stack + 0.4, push(BATH, 2.5)), HOLD(to, push(BATH, 4)),
  ];
  // site state: walls rise over the opening, hold walls-up / no plaster; blend back to the framework default over the last 1.2 s
  let U0 = null; const UW = 0.66;   // env.siteProgress is defined after chapters load, so read it lazily
  const seg = (u, a, b) => Math.max(0, Math.min(1, (u - a) / (b - a)));
  const chaseA = (t) => P(t, B.broken - 0.2, B.broken + 0.6) * (1 - P(t, B.decide - 0.4, B.decide + 0.4));
  const svcA = (t) => P(t, B.decide, B.conduits + 0.8);
  const badA = (t) => P(t, B.different - 0.3, B.different + 0.6) * (1 - P(t, B.stack - 0.3, B.stack + 0.5));
  const goodLower = (t) => P(t, B.eight - 0.2, B.eight + 0.6);
  const goodUpper = (t) => P(t, B.stack - 0.1, B.stack + 0.9);
  const fade = (t) => 1 - P(t, to - 0.6, to);

  const icon = (kind, x, y, a, col) => { const { ctx } = env; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(0.8 + 0.2 * U.backOut(Math.min(1, a)), 0.8 + 0.2 * U.backOut(Math.min(1, a)));
    ctx.fillStyle = 'rgba(74,32,12,0.9)'; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    if (kind === 'switch') { ctx.strokeRect(-11, -14, 22, 28); ctx.fillRect(-4, -10, 8, 10); }
    else if (kind === 'light') { ctx.beginPath(); ctx.arc(0, -4, 10, 0, 7); ctx.stroke(); ctx.fillRect(-5, 8, 10, 5); }
    else if (kind === 'socket') { ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.stroke(); ctx.fillRect(-6, -4, 3, 7); ctx.fillRect(3, -4, 3, 7); }
    else if (kind === 'tap') { ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(8, -8); ctx.lineTo(8, 4); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-4, -14); ctx.lineTo(-4, -8); ctx.stroke(); ctx.beginPath(); ctx.arc(8, 11, 3, 0, 7); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(0, 0, 13, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(8, -4); ctx.moveTo(-8, 4); ctx.lineTo(8, 4); ctx.stroke(); }
    ctx.restore(); };

  return {
    from, to, keys,
    update(t) {
      if (!inWin(t)) return;
      // counter 6 → 7 on "seven", 7 → 8 on "eight"
      env.counter(t < B.seven ? 6 : t < B.eight ? 7 : 8, 1);
      if (U0 == null) U0 = env.siteProgress(from);
      const k = P(t, to - 1.2, to), sp = env.siteProgress(t);
      const uMine = U.lerp(U0, UW, U.easeInOut ? U.easeInOut(P(t, from, B.broken - 0.3)) : P(t, from, B.broken - 0.3));
      const u = U.lerp(uMine, sp, k);
      S.reset(); S.timelapse(u);
      S.services.set(U.lerp(svcA(t), seg(sp, 0.66, 0.72), k));
      S.chase.set(chaseA(t));
      // for the bathroom beat, lift the first-floor slab away so both stacks read (lower pods inside the walls, upper pods above)
      const open8 = P(t, B.eight - 0.4, B.eight + 0.4) * (1 - k); if (open8 > 0.01) { S.slab.set(1 - open8); S.formwork.set(0); }
      S.misalignedBaths.set(badA(t));
      S.stackedBaths.set(Math.min(0.5 * goodLower(t) + 0.5 * goodUpper(t), 1) * (1 - k));
    },
    draw(t) {
      if (!inWin(t)) return;
      const { ctx } = env;
      env.chapterCard(t, 4, 'Services', from + 0.4);
      const f = fade(t);
      // --- left cards, one per mistake
      const card = (a, n, title, fixT, fixLine, fixAt) => {
        env.card(70, 300, 640, 226, a);
        O.text('MISTAKE ' + n, 110, 345, 22, '#FFB37E', 800, 'left', a, 'Inter', 4);
        O.text(title, 110, 398, 44, env.INK, 700, 'left', a, 'Cormorant');
        const fa = a * P(t, fixAt - 0.2, fixAt + 0.3);
        if (fa > 0) { ctx.save(); ctx.globalAlpha *= fa; ctx.strokeStyle = TEAL; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(110, 446, 34, 34, 6); ctx.stroke();
          const q = P(t, fixAt, fixAt + 0.3); ctx.beginPath(); ctx.moveTo(117, 463); ctx.lineTo(125, 463 + 8 * Math.min(1, q * 2)); if (q > 0.5) ctx.lineTo(125 + 13 * (q - 0.5) * 2, 471 - 17 * (q - 0.5) * 2); ctx.stroke(); ctx.restore();
          O.text(fixT, 160, 465, 36, env.INK, 700, 'left', fa, 'Cormorant'); O.text(fixLine, 160, 500, 20, 'rgba(255,225,200,0.85)', 700, 'left', fa, 'Inter', 2); env.ring([127, 463], t, fixAt, TEAL, 6, 40); }
      };
      const a7 = P(t, B.seven - 0.2, B.seven + 0.3) * (1 - P(t, B.eight - 0.6, B.eight - 0.2)) * f;
      if (a7 > 0) card(a7, 7, 'No plan for pipes and wires', 'Mark routes before plaster', 'SWITCHES · LIGHTS · TAPS · DRAINS', B.decide);
      const a8 = P(t, B.eight - 0.1, B.eight + 0.4) * f;
      if (a8 > 0) card(a8, 8, 'Bathrooms on different sides', 'Stack wet areas', 'PIPES DROP STRAIGHT DOWN', B.stack);
      // --- mistake 7 tags
      const cp = env.scr(22, 5.9, 2.4 + 4.5);
      const ra = P(t, B.broken, B.broken + 0.35) * (1 - P(t, B.decide - 0.5, B.decide - 0.1));
      if (ra > 0) { O.tag(t > B.again - 0.1 ? '✗ broken again and again' : '✗ wall broken later', cp[0] + 20, cp[1] - 110, 30, '#fff', RED, ra, U.backOut(ra)); env.ring(cp, t, B.broken + 0.1, RED, 12, 140); env.ring(cp, t, B.again, RED, 12, 140); }
      // icons on their words, in a row above the front wall
      const iconsA = P(t, B.sw - 0.3, B.sw) * (1 - P(t, B.eight - 0.8, B.eight - 0.3));
      if (iconsA > 0) { const base = env.scr(15, 5.9, 2.4 + 9.5);
        [['switch', B.sw], ['light', B.light], ['socket', B.socket], ['tap', B.tap], ['drain', B.drain]].forEach(([kd, t0], i) => {
          const a = iconsA * P(t, t0 - 0.05, t0 + 0.25); icon(kd, base[0] - 180 + i * 90, base[1] - 90, a, kd === 'tap' || kd === 'drain' ? '#5DA9E9' : '#F2C14E');
          if (a > 0) O.text(kd, base[0] - 180 + i * 90, base[1] - 42, 18, env.INK, 700, 'center', a, 'Inter'); }); }
      const ta = P(t, B.conduits + 0.4, B.conduits + 0.8) * (1 - P(t, B.eight - 0.8, B.eight - 0.3));
      if (ta > 0) { const p = env.scr(17, 5.9, 2.4 + 3); O.tag('✓ routes run before plaster', p[0], p[1] + 70, 30, '#fff', TEAL, ta, U.backOut(ta)); env.ring(p, t, B.conduits + 0.5, TEAL, 10, 130); }
      // --- mistake 8 tags
      const bp = env.scr(6.75, 30.75, 18), gp = env.scr(23.75, 30.75, 18), hp = env.scr(15, 30.75, 13);
      const ha = P(t, B.horizontal - 0.1, B.horizontal + 0.3) * (1 - P(t, B.stack - 0.5, B.stack - 0.1));
      if (ha > 0) { O.tag('✗ long horizontal run', hp[0], hp[1] - 70, 30, '#fff', RED, ha, U.backOut(ha)); env.ring(hp, t, B.horizontal + 0.1, RED, 12, 140); }
      const la = P(t, B.block - 0.1, B.block + 0.3) * (1 - P(t, B.stack - 0.5, B.stack - 0.1));
      if (la > 0) { O.tag(t > B.leak - 0.1 ? 'blocks · leaks at joints' : 'blocks easily', bp[0], bp[1] - 80, 28, '#fff', RED, la, U.backOut(la)); env.ring(bp, t, B.leak, RED, 10, 120); }
      const ga = P(t, B.stack + 0.4, B.stack + 0.8) * f;
      if (ga > 0) { O.tag(t > B.straight - 0.1 ? '✓ stacked · drops straight down' : '✓ stack wet areas', gp[0], gp[1] - 90, 30, '#fff', TEAL, ga, U.backOut(ga)); env.ring(gp, t, B.stack + 0.5, TEAL, 12, 140); }
    },
    words: ['seven', 'pipes', 'wires', 'marked', 'broken', 'again', 'switch', 'light', 'socket', 'tap', 'drain', 'conduits', 'plaster', 'eight', 'bathrooms', 'different', 'horizontal', 'block', 'leak', 'joints', 'stack', 'straight'],
  };
}
