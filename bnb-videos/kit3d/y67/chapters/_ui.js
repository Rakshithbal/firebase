// Y67 shared 2D helpers (copied from Y48) (from Y11/Y23) for the chapter modules: dark-glass cards, ticks, crosses, pills, note card, anchored chips. Pure functions of t.
export const TEAL = '#1FA39A', SOFT = '#FFB37E', GREY = '#A79C92', RED = '#D93A2B';
export function tick(ctx, x, y, k, color = '#EF4B06', s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); ctx.moveTo(x, y); ctx.lineTo(x + 10 * s * a, y + 12 * s * a); if (b > 0) ctx.lineTo(x + 10 * s + 20 * s * b, y + 12 * s - 28 * s * b); ctx.stroke(); ctx.restore(); }
export function cross(ctx, x, y, k, color = RED, s = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round'; const r = 13 * s;
  const a = Math.min(1, k * 2), b = Math.max(0, k * 2 - 1); ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); if (b > 0) { ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); } ctx.stroke(); ctx.restore(); }
export function pill(env, s, x, y, a, bg, size = 40, fg = '#fff') { if (a <= 0.01) return; const { ctx, O, U } = env; ctx.save(); ctx.globalAlpha *= a; const sc = U.backOut(Math.min(1, a));
  ctx.font = `700 ${size}px "Cormorant"`; const w = ctx.measureText(s).width + size * 1.4, h = size * 1.75; ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = bg; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
  O.text(s, 0, 2, size, fg, 700, 'center', 1, 'Cormorant'); ctx.restore(); }
// a word time by normalised word (U.norm); n = nth occurrence
export const W = (env) => (id, word, n = 0) => { if (!env.tl.Ls[id].words.some((x) => env.U.norm(x.w) === word)) console.error('missing word', id, word); return env.tl.word(id, word, n); };
// Y67: the under-slab free camera (inside the ground floor, looking up), with a slow pan; k = blend from the rig (0) to the free pose (1)
export function under(env, k, t, o = {}) { const { S } = env; const lx = (o.lx ?? 15) + 2.2 * Math.sin(t / 4.1), px = (o.px ?? 15) + 0.9 * Math.sin(t / 5.3);
  return { k, pos: S.P(px, o.py ?? 7.0, o.pz ?? 3.4), look: S.P(lx, o.ly ?? 21, o.lz ?? 10.2), fov: o.fov ?? 58 }; }
// Y23 (from Y20): one dark-glass card on the left third — small Inter kicker + 1–2 Cormorant lines (+ optional grey note). lines: [[text, color?], ...]
export function note(env, a, kicker, lines, o = {}) { if (a <= 0.01) return; const { O, ctx, INK } = env; const x = o.x ?? 70, y = o.y ?? 300, w = o.w ?? 600;
  const h = 96 + lines.length * 52 + (o.sub ? 40 : 0); env.card(x, y, w, h, a); O.text(kicker, x + 40, y + 46, 22, o.kc || SOFT, 800, 'left', a, 'Inter', 5);
  lines.forEach(([s, c, la = 1], i) => O.text(s, x + 42, y + 100 + i * 52, 40, c || INK, 700, 'left', a * (0.28 + 0.72 * la), 'Cormorant'));
  if (o.sub) O.text(o.sub, x + 42, y + 100 + lines.length * 52 - 4, 20, GREY, 700, 'left', a, 'Inter', 1); }
// a chip anchored to a 3D plan point (offset dy px above it)
export function chip(env, s, at, a, bg, dy = 40, size = 24, dx = 0) { if (a <= 0.01) return; const p = env.scr(...at); env.O.tag(s, p[0] + dx, p[1] - dy, size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
// Y67: the standard pre-pour slab (mesh on its cover blocks, top bars, conduits, sleeves, stair-opening box, braced props); o overrides pieces
export function site(env, o = {}) { const { S } = env;
  S.mesh.set(1, o.lift ?? 1, o.rust ?? 0, o.red ?? 0, o.xtra ?? 0); S.covers.set(o.cov ?? 1, 999, o.covGlow ?? 0); S.topBars.set(1, o.dip ?? 0, o.dipRed ?? 0, o.lift ?? 1);
  S.chairs.set(o.chairs ?? 1, o.chairGlow ?? 0); S.planks.set(o.planks ?? 0, o.plankGlow ?? 0); S.conduits.set(o.cond ?? 1, o.n ?? 4, o.missing ?? 1, o.float ?? 0, o.ties ?? 1, o.tone ?? null);
  S.sleeves.set(o.sleeves ?? 1, o.sleeveGlow ?? 0); S.opening.set(o.opening ?? 1, o.openGlow ?? 0); S.props.set(1, 0, 0, o.brace ?? 1, o.pull ?? 0); }
