// Y02 chapter 1 — Why G+1 on 30x40 (S1_1 … S1_13, ~33–88 s).
// One floor doing every job: red crowding (extra bedroom squeezing the living room, a blocked kitchen window, parking on the garden).
// Then the upper floor appears and lifts off: shared below / private above, windows glow (light and air), it settles back.
// Finally the first floor lifts again so orange columns can rise through both levels: design for the floors you'll build.
export default function (env) {
  const { THREE, U, W, house, ov, tl, BRAND, smooth, upper, upperY0, FT, O, ctx, INK } = env;
  const from = tl.start('S1_1') - 0.4, to = tl.start('S2_1') - 0.4;
  const st = (id) => tl.start(id), w = (id, word) => tl.word(id, word);
  const RED = '#D93A2B', ORANGE = BRAND.orange;
  const P = {
    one: st('S1_1'), shrinks: w('S1_2', 'shrinks'), window: w('S1_3', 'window'), garden: w('S1_4', 'garden'), small: st('S1_5'),
    up: st('S1_6'), shared: w('S1_7', 'shared'), priv: w('S1_8', 'private'), light: w('S1_9', 'light'), bigger: st('S1_10'),
    decide: st('S1_11'), floors: w('S1_11', 'floors'), ask: st('S1_12'), foundation: w('S1_12', 'foundation'), carry: st('S1_13'),
  };
  const inWin = (t) => t >= from && t < to;
  const storeyFt = upperY0 / FT;

  // ---- crowding blocks (opaque, sit on the ground floor inside house.root so they ride on the lifted tile)
  const mk = (w_, h, d, color, x, y, z = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w_, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.5, emissive: new THREE.Color(color), emissiveIntensity: 0.25 }));
    const g = new THREE.Group(); g.position.copy(W(x, y, z)); m.position.y = h / 2; m.castShadow = true; g.add(m); g.visible = false; house.root.add(g); return g; };
  const extraBed = mk(6.5, 3.2, 5.5, RED, 12.5, 9);          // a third bedroom pushing into the living room
  const winBlock = mk(3.2, 3.6, 7, RED, 3.9, 22.5);           // a room boxed against the kitchen's only (west) window
  const parkCar = mk(9, 1.8, 3.8, RED, 23, 2.6);              // parking spilling over the front garden
  const crowd = [[extraBed, P.shrinks], [winBlock, P.window], [parkCar, P.garden]];

  // ---- columns through both levels (shown while the first floor floats a little above)
  const colPts = [[2, 5], [15, 5], [28, 5], [2, 21], [28, 21], [2, 37], [15, 37], [28, 37]];
  const colH = storeyFt * 2 + 10;
  const cols = ov.columns(colPts, colH, 0.6, ORANGE);
  cols.g.children.forEach((c) => { c.material.emissive = new THREE.Color(ORANGE); c.material.emissiveIntensity = 0.35; });

  // lift of the first floor (ft above its seat)
  const lift = (t) => 14 * smooth(U.prog(t, P.up + 0.25, P.up + 1.7)) * (1 - smooth(U.prog(t, P.bigger, P.bigger + 1.3)))
    + 10 * smooth(U.prog(t, P.floors - 0.3, P.floors + 1.0)) * (1 - smooth(U.prog(t, to - 1.4, to - 0.2)));

  // ---- camera: held framings, slow pushes; cards live on the left, house on the right
  const { HOLD } = env;
  const A = { s: 15, yaw: -0.78, pitch: 0.8, tx: 1180, ty: 600 }, A2 = { s: 15.4, yaw: -0.8, pitch: 0.8, tx: 1180, ty: 600 };            // whole house, single floor
  const Bc = { s: 18.5, yaw: -0.82, pitch: 0.74, tx: 1200, ty: 610 }, Bc2 = { s: 19, yaw: -0.85, pitch: 0.74, tx: 1200, ty: 610 };    // crowding, closer and higher
  const Lw = { s: 12.5, yaw: -0.9, pitch: 0.88, tx: 1180, ty: 760 }, Lw2 = { s: 12.8, yaw: -0.92, pitch: 0.88, tx: 1180, ty: 760 };  // the split: both floors in view
  const G = { s: 19.5, yaw: -0.92, pitch: 0.84, tx: 1210, ty: 560 }, G2 = { s: 20, yaw: -0.94, pitch: 0.84, tx: 1210, ty: 560 };      // shared below (ground floor)
  const Up = { s: 19.5, yaw: -0.95, pitch: 0.84, tx: 1210, ty: 900 }, Up2 = { s: 20, yaw: -0.97, pitch: 0.84, tx: 1210, ty: 900 };    // private above (lifted floor)
  const H = { s: 13.5, yaw: -0.97, pitch: 0.86, tx: 1180, ty: 720 }, H2 = { s: 14, yaw: -1.0, pitch: 0.86, tx: 1180, ty: 700 };       // light + air, whole lifted house
  const S = { s: 16, yaw: -1.0, pitch: 0.84, tx: 1180, ty: 600 }, S2 = { s: 16.4, yaw: -1.02, pitch: 0.84, tx: 1180, ty: 600 };       // settled house
  const Cw = { s: 13.5, yaw: -1.02, pitch: 0.86, tx: 1180, ty: 740 }, Cw2 = { s: 14.2, yaw: -1.08, pitch: 0.86, tx: 1180, ty: 730 };   // columns
  const keys = [HOLD(from + 1.0, A), HOLD(P.shrinks - 0.6, A2), HOLD(P.shrinks + 0.6, Bc), HOLD(P.up, Bc2), HOLD(P.up + 1.4, Lw), HOLD(P.shared - 0.4, Lw2),
    HOLD(P.shared + 0.8, G), HOLD(P.priv - 0.5, G2), HOLD(P.priv + 0.8, Up), HOLD(P.light - 0.6, Up2), HOLD(P.light + 0.8, H), HOLD(P.bigger, H2),
    HOLD(P.bigger + 1.3, S), HOLD(P.floors - 0.4, S2), HOLD(P.floors + 1.0, Cw), HOLD(to + 0.6, Cw2)];

  function update(t) {
    const on = inWin(t);
    crowd.forEach(([g]) => (g.visible = false)); cols.g.visible = false;
    if (!on) return;
    env.setCity(1 - 0.7 * smooth(U.prog(t, from, from + 1.2)) * (1 - smooth(U.prog(t, to - 0.8, to))));
    // single floor until "Going up one floor"
    const showUpper = t >= P.up - 0.05;
    upper.group.visible = showUpper;
    upper.group.position.y = upperY0 + lift(t) * FT;
    // crowding blocks: pop in on their words, pulse on "small", shrink away as the second floor arrives
    crowd.forEach(([g, t0]) => { const p = U.prog(t, t0 - 0.05, t0 + 0.35) * (1 - smooth(U.prog(t, P.up - 0.2, P.up + 0.5))); g.visible = p > 0.01;
      const pulse = 1 + 0.08 * U.bump(t, P.small + 0.3, 0.35); g.scale.set(pulse, Math.max(0.001, U.backOut(Math.min(1, p))), pulse); });
    // light and air: windows glow
    house.glowWindows(1.4 * U.prog(t, P.light - 0.1, P.light + 0.4) * (1 - U.prog(t, P.bigger + 0.4, P.bigger + 1.0)));
    // columns rise through both levels on "floors", glow on "foundation"
    const cp = U.prog(t, P.floors, P.floors + 1.2) * (1 - U.prog(t, to - 0.7, to - 0.1)); cols.set(cp);
    cols.g.children.forEach((c) => (c.material.emissiveIntensity = 0.35 + 1.4 * U.bump(t, P.foundation + 0.3, 0.5)));
  }

  // ---- 2D: one card at a time (upper left, below the chapter card), tags beside the red blocks
  const fadeOut = (t) => 1 - U.prog(t, to - 0.6, to);
  const CARDS = [
    [P.small, P.up + 0.2, 'always too small', 'ONE FLOOR · EVERY JOB', '#FF8A7A'],
    [P.up + 0.2, P.shared - 0.2, 'go up one floor', 'THE WHOLE PICTURE CHANGES', INK],
    [P.shared - 0.2, P.priv - 0.2, 'shared below', 'FAMILY · GUESTS · KITCHEN', '#FFD9C2'],
    [P.priv - 0.2, P.light - 0.3, 'private above', 'SLEEP · REST', '#FFD9C2'],
    [P.light - 0.3, P.bigger, 'more light, more air', 'FEWER ROOMS PER FLOOR', INK],
    [P.bigger, P.decide + 0.3, 'feels bigger', 'THAN ITS PLOT', INK],
    [P.decide + 0.3, P.ask, 'decide the floors', 'BEFORE ANY DRAWING · ASK YOUR ENGINEER', '#FFB37E'],
    [P.ask, P.carry, 'design for them', 'FOUNDATION + COLUMNS', '#FFB37E'],
    [P.carry, to, '✗  built for one floor', "CAN'T SIMPLY CARRY TWO LATER", '#FF8A7A'],
  ];
  function textCard(t) { const c = CARDS.find(([a, b]) => t >= a && t < b); if (!c) return; const [a, b, big, small, col] = c;
    const al = U.prog(t, a, a + 0.3) * (1 - U.prog(t, b - 0.25, b)) * fadeOut(t); if (al <= 0) return; const e = U.easeOut(U.prog(t, a, a + 0.4));
    ctx.save(); ctx.translate(-30 * (1 - e), 0); env.card(70, 300, 720, 190, al); O.text(big, 110, 372, 72, col, 700, 'left', al, 'Cormorant');
    O.text(small, 112, 440, 22, 'rgba(255,230,210,0.9)', 800, 'left', al, 'Inter', 5); ctx.fillStyle = ORANGE; ctx.globalAlpha = al; ctx.fillRect(112, 462, 90 * e, 4); ctx.restore(); }
  const TAGS = [[P.shrinks, P.window - 0.1, 'living room shrinks', [12.5, 9, 4.2]], [P.window, P.garden - 0.1, 'kitchen loses its window', [3.9, 22.5, 4.6]], [P.garden, P.small, 'parking eats the garden', [23, 2.6, 2.6]]];
  function draw(t) {
    env.chapterCard(t, 1, 'Why G+1', from + 0.4);
    textCard(t);
    TAGS.forEach(([a, b, s, p]) => { const al = U.prog(t, a, a + 0.25) * (1 - U.prog(t, b - 0.2, b)); if (al <= 0) return; const q = env.scr(...p); O.tag(s, q[0], q[1] - 40, 32, '#fff', RED, al, U.backOut(Math.min(1, U.prog(t, a, a + 0.35)))); env.ring(q, t, a, RED, 10, 90); });
    // kitchen window: a red X over the walled-up window
    { const al = U.prog(t, P.window, P.window + 0.25) * (1 - smooth(U.prog(t, P.up - 0.2, P.up + 0.4))); if (al > 0) { const q = env.scr(3.9, 22.5, 4.2); ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = RED; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(q[0] - 26, q[1] - 26); ctx.lineTo(q[0] + 26, q[1] + 26); ctx.moveTo(q[0] + 26, q[1] - 26); ctx.lineTo(q[0] - 26, q[1] + 26); ctx.stroke(); ctx.restore(); } }
    env.flash(t, P.up + 0.2, 0.08);
    env.ring(env.scr(15, 21, storeyFt + 14), t, P.up + 1.2, ORANGE, 20, 220);
  }

  return { from, to, keys, update, draw, words: ['shrinks', 'window', 'garden', 'shared', 'private', 'light', 'floors', 'foundation'] };
}
