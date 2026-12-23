// Y03 chapter 3 — Storage ideas. Five built-ins appear one at a time, each where it fits best, with the camera visiting each spot:
// built-in wardrobe (B, grandmother's bedroom) · loft above the toilet (B) · shelves under the stairs (A) · tall pull-out + overhead units (C kitchen)
// · storage bench (C living). Each slides/grows out of the wall with an orange edge glow and a short tag; S3_7 pulls wide with everything glowing.
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export default function (env) {
  const { THREE, U, tl, HOLD, smooth, WLi, XO, stage, BRAND, O, INK } = env;
  const from = tl.start('S3_1') - 0.4, to = tl.start('S4_1') - 0.4;
  const S = (id) => tl.start(id);
  const t2 = tl.word('S3_2', 'wardrobes'), t3 = tl.word('S3_3', 'loft'), t4 = tl.word('S3_4', 'staircase'), t4b = tl.word('S3_4', 'shelves'),
    t5 = tl.word('S3_5', 'tall'), t5b = tl.word('S3_5', 'overhead'), t6 = tl.word('S3_6', 'bench'), t7 = S('S3_7');
  const ORANGE = new THREE.Color(BRAND.orange);

  // ---- a storage piece: a group of rounded boxes (plan rect + height) that grows from a wall edge along one axis
  const items = [];
  function piece(i, parts, grow, t0, tag, tagAt) {
    // parts: [[x0, y0, x1, y1, z0, h]] in layout i plan coords; grow: 'x+', 'x-', 'y+', 'y-', 'up', 'down' (direction it slides OUT of the wall)
    const g = new THREE.Group(); g.visible = false; stage.scene.add(g);
    const meshes = parts.map(([x0, y0, x1, y1, z0, h]) => {
      const mat = new THREE.MeshStandardMaterial({ color: '#E3A774', roughness: 0.5 });
      const m = new THREE.Mesh(new RoundedBoxGeometry(x1 - x0, h, y1 - y0, 3, Math.min(0.12, (x1 - x0) / 3, h / 3, (y1 - y0) / 3)), mat); m.castShadow = m.receiveShadow = true;
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(x1 - x0 + 0.04, h + 0.04, y1 - y0 + 0.04)), new THREE.LineBasicMaterial({ color: BRAND.orange, transparent: true, opacity: 0, toneMapped: false }));
      m.add(edges); g.add(m);
      const full = WLi(i, (x0 + x1) / 2, (y0 + y1) / 2, z0 + h / 2);
      // edge point the piece slides out of
      const e = { 'x+': [x0, (y0 + y1) / 2, z0 + h / 2], 'x-': [x1, (y0 + y1) / 2, z0 + h / 2], 'y+': [(x0 + x1) / 2, y0, z0 + h / 2], 'y-': [(x0 + x1) / 2, y1, z0 + h / 2],
        'up': [(x0 + x1) / 2, (y0 + y1) / 2, z0], 'down': [(x0 + x1) / 2, (y0 + y1) / 2, z0 + h] }[grow];
      return { m, mat, edges, full, edge: WLi(i, ...e) };
    });
    env.mono(g); meshes.forEach((p) => { p.mat.emissive = ORANGE.clone(); p.mat.emissiveIntensity = 0; });
    const it = { i, g, meshes, grow, t0, tag, tagAt }; items.push(it); return it;
  }
  // B · built-in wardrobe along the shared wall of the grandmother's bedroom (room [1,17.5,11,24]); slides out of the wall (towards -y)
  piece(1, [[2.2, 22.0, 7.4, 23.9, 0, 4.9]], 'y-', t2, 'built-in wardrobe', [4.8, 22.9, 5.4]);
  // B · loft box above the toilet (room [11,17.5,16,24]) and the passage (room [16,11,19,24]); drops in from above
  piece(1, [[11.2, 17.7, 15.8, 23.8, 3.7, 1.25], [16.2, 15.0, 18.8, 23.8, 3.7, 1.25]], 'down', t3, 'loft · suitcases', [14.5, 20.5, 5.4]);
  // A · shelves under the staircase (Stairs room [12,3,19,13]); grow up from the floor along the low end of the stair
  piece(0, [[12.4, 11.6, 18.6, 12.8, 0, 0.2], [12.4, 11.6, 18.6, 12.8, 1.3, 0.18], [12.4, 11.6, 18.6, 12.8, 2.6, 0.18], [12.4, 11.6, 12.85, 12.8, 0, 3.4], [18.15, 11.6, 18.6, 12.8, 0, 3.4], [15.3, 11.6, 15.7, 12.8, 0, 3.4]], 'up', t4b, 'shelves under the stairs', [15.5, 12.2, 4.2]);
  // C · tall pull-out beside the counter + overhead cabinets up to the top of the wall (Kitchen [1,12,9,17])
  piece(2, [[1.25, 15.4, 2.65, 16.8, 0, 4.9]], 'x+', t5, 'tall pull-out', [2, 16.1, 5.4]);
  piece(2, [[1.25, 12.4, 2.25, 15.2, 3.6, 1.3], [2.4, 12.25, 8.6, 13.05, 3.6, 1.3]], 'down', t5b, 'cabinets up to the ceiling', [5, 12.7, 5.6]);
  // C · storage bench with a lift-up lid in the living room (Living [1,3,19,12]) against the back wall
  const bench = piece(2, [[13.0, 10.4, 18.6, 11.8, 0, 1.45]], 'y-', t6, 'bench + storage', [15.8, 11.1, 2.6]);
  const lid = (() => { const mat = new THREE.MeshStandardMaterial({ color: '#C79F73', roughness: 0.5 }); const m = new THREE.Mesh(new RoundedBoxGeometry(5.6, 0.18, 1.4, 2, 0.06), mat);
    const pivot = new THREE.Group(); pivot.add(m); m.position.set(0, 0.09, 0.7); stage.scene.add(pivot); pivot.visible = false; env.mono(pivot); mat.emissive = ORANGE.clone(); mat.emissiveIntensity = 0;
    return { pivot, mat, hinge: WLi(2, 15.8, 11.8, 1.45) }; })();

  // ---- camera: chapter card on the row, then visit each spot, then pull wide for the recap
  const row = (s, yaw, pitch) => ({ s, yaw, pitch, tx: 960, ty: 560, fx: 37, fy: 15 });
  const spot = (fx, fy, s, yaw, pitch) => ({ s, yaw, pitch, tx: 1180, ty: 600, fx, fy });
  const RW = row(9, -0.84, 0.92), RW2 = row(9.4, -0.88, 0.92);
  const WB = spot(XO[1] + 5.5, 21, 30, -0.78, 0.78), WB2 = spot(XO[1] + 5.5, 21, 31, -0.82, 0.78);
  const LB = spot(XO[1] + 14.5, 19.5, 30, -0.95, 0.74), LB2 = spot(XO[1] + 14.5, 19.5, 31, -0.99, 0.74);
  const SA = spot(XO[0] + 15.5, 10.5, 31, -0.95, 0.6), SA2 = spot(XO[0] + 15.5, 10.5, 32, -0.99, 0.6);
  const KC = spot(XO[2] + 4.5, 14.5, 30, -0.62, 0.76), KC2 = spot(XO[2] + 4.5, 14.5, 31, -0.66, 0.76);
  const BC = spot(XO[2] + 15.5, 10, 30, -0.86, 0.8), BC2 = spot(XO[2] + 15.5, 10, 31, -0.9, 0.8);
  const END = row(8.6, -0.82, 0.9), END2 = row(9, -0.88, 0.9);
  const keys = [HOLD(from + 1.0, RW), HOLD(t2 - 1.3, RW2), HOLD(t2 - 0.1, WB), HOLD(t3 - 1.2, WB2), HOLD(t3 - 0.1, LB), HOLD(S('S3_4') - 0.4, LB2),
    HOLD(t4 + 0.6, SA), HOLD(S('S3_5') - 0.4, SA2), HOLD(t5 + 0.2, KC), HOLD(S('S3_6') - 0.4, KC2), HOLD(t6 - 0.1, BC), HOLD(t7 - 0.3, BC2),
    HOLD(t7 + 1.1, END), HOLD(to, END2)];

  const on = (t) => t >= from - 0.1 && t < to + 0.1;
  function update(t) {
    const live = on(t), fadeOut = 1 - U.prog(t, to - 0.6, to);
    items.forEach((it) => {
      const p = U.prog(t, it.t0 - 0.05, it.t0 + 0.75), e = U.easeOut(p), vis = live && p > 0.001 && fadeOut > 0.01; it.g.visible = vis; if (!vis) return;
      const hot = U.bump(t, it.t0 + 0.55, 0.9), recap = U.prog(t, t7 + 0.4, t7 + 1.0) * (0.55 + 0.45 * Math.sin((t - t7) * 4) ** 2);
      it.meshes.forEach((m) => { const k = Math.max(0.001, e * fadeOut);
        m.m.position.copy(m.edge).lerp(m.full, it.grow === 'down' ? 1 : k);
        if (it.grow === 'down') m.m.position.y = m.full.y + (1 - U.backOut(p)) * 3 * env.FT;
        m.m.scale.set(it.grow[0] === 'x' ? k : 1, it.grow === 'up' ? k : 1, it.grow[0] === 'y' ? k : 1);
        if (it.grow === 'down') m.m.scale.setScalar(Math.max(0.001, fadeOut));
        if (it.grow === 'up') m.m.position.y = m.edge.y + (m.full.y - m.edge.y) * k;
        m.edges.material.opacity = Math.min(1, 0.6 + 0.4 * Math.max(hot, recap)) * e * fadeOut; m.mat.emissiveIntensity = 0.2 + 0.6 * Math.max(hot, recap * 0.8); });
    });
    // bench lid lifts on "storage under it", then closes
    const bp = U.prog(t, t6 - 0.05, t6 + 0.75); lid.pivot.visible = live && bp > 0.05 && fadeOut > 0.01;
    if (lid.pivot.visible) { lid.pivot.position.copy(lid.hinge); lid.pivot.rotation.x = -1.1 * U.bump(t, tl.word('S3_6', 'storage') + 0.6, 1.4); lid.pivot.scale.setScalar(Math.max(0.001, fadeOut));
      lid.mat.emissiveIntensity = 0.5 * U.bump(t, t6 + 0.55, 0.9); }
  }
  // ---- 2D: one dark-glass card per idea (top-left, house framed right) + a short tag on the piece
  const CARDS = [[t2, 'Built-in wardrobes', 'SAVE FLOOR · LOOK CLEANER'], [t3, 'Loft above the toilet', 'SUITCASES · SEASONAL THINGS'], [t4, 'Under the stairs', 'SHELVES OR A SMALL STORE'],
    [t5, 'Use the height', 'TALL PULL-OUTS · CABINETS TO THE CEILING'], [t6, 'Bench with storage', 'SEATING + SPACE IN ONE'], [t7, 'Space you already have', 'NOT EATING INTO THE ROOM']];
  function draw(t) {
    const fadeOut = 1 - U.prog(t, to - 0.6, to);
    CARDS.forEach(([t0, title, sub], k) => { const t1 = k < CARDS.length - 1 ? CARDS[k + 1][0] - 0.35 : to; const a = U.prog(t, t0 - 0.2, t0 + 0.25) * (1 - U.prog(t, t1 - 0.25, t1)) * fadeOut; if (a <= 0) return;
      const e = U.easeOut(U.prog(t, t0 - 0.2, t0 + 0.4)); const w = Math.max(640, 80 + title.length * 27, 30 + sub.length * 17.5);
      env.ctx.save(); env.ctx.translate(-30 * (1 - e), 0); env.card(70, 300, w, 150, a); O.text(title, 110, 352, 58, INK, 700, 'left', a, 'Cormorant');
      O.text(sub, 110, 408, 22, '#FFB37E', 800, 'left', a, 'Inter', 4); env.ctx.globalAlpha = a; env.ctx.fillStyle = BRAND.orange; env.ctx.fillRect(110, 378, 110 * e, 4); env.ctx.restore(); });
    const T0 = items.map((x) => x.t0).concat([t7]).sort((a, b) => a - b);
    items.forEach((it) => { const nxt = T0.find((x) => x > it.t0 + 0.01) ?? t7; const a = U.prog(t, it.t0 + 0.35, it.t0 + 0.6) * (1 - U.prog(t, nxt - 0.3, nxt + 0.05)) * fadeOut;
      if (a <= 0) return; const p = env.scri(it.i, ...it.tagAt); O.tag(it.tag, p[0], p[1] - 30, 30, '#fff', BRAND.orange, a, U.backOut(U.prog(t, it.t0 + 0.35, it.t0 + 0.7)));
      env.ring(p, t, it.t0 + 0.35, BRAND.orange, 10, 90); });
    env.chapterCard(t, 3, 'Storage ideas', from + 0.4);
  }
  return { from, to, keys, update, draw, words: ['storage', 'wardrobes', 'loft', 'staircase', 'shelves', 'tall', 'cabinets', 'bench'] };
}
