// Y40 small 2D helpers (copied from Y18): one dark-glass card on the left third (kicker + 1–2 lines) and chips anchored to 3D plan points.
export const ORANGE = '#EF4B06', RED = '#D93A2B', TEAL = '#1FA39A', SOFT = '#FFB37E';
export function say(env, a, kicker, l1, l2, o = {}) {
  if (a <= 0.01) return; const { O, ctx } = env; const y = o.y ?? 300;
  ctx.save(); ctx.font = '700 46px "Cormorant"'; const w1 = ctx.measureText(l1).width; ctx.font = '700 34px "Cormorant"'; const w2 = l2 ? ctx.measureText(l2).width : 0; ctx.restore();
  const w = Math.max(o.w ?? 520, w1 + 90, w2 + 90), h = l2 ? 196 : 146;
  env.card(70, y, w, h, a); O.text(kicker, 110, y + 44, 22, o.kc || SOFT, 800, 'left', a, 'Inter', 5);
  O.text(l1, 110, y + 100, 46, o.c1 || env.INK, 700, 'left', a, 'Cormorant'); if (l2) O.text(l2, 110, y + 152, 34, o.c2 || '#E9DED3', 700, 'left', a, 'Cormorant');
}
export function chip(env, s, xyz, a, bg = ORANGE, dy = 0, size = 26) { if (a <= 0.01) return; const p = env.scr(...xyz); env.O.tag(s, p[0], p[1] + dy, size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
// fade window: in over [a-0.3, a], out over [b-0.3, b]
export const win = (env, t, a, b) => env.U.prog(t, a - 0.3, a) * (1 - env.U.prog(t, b - 0.3, b));
// Y40: blend two front states field by field (numbers only); q may be a number or a function of the field index (stagger)
export function mix(A, B, q) { const o = {}; Object.keys(B).forEach((k, i) => { const a = A[k], b = B[k]; if (typeof a !== 'number' || typeof b !== 'number') { o[k] = b; return; } const u = typeof q === 'function' ? q(i, k) : q; o[k] = a + (b - a) * Math.max(0, Math.min(1, u)); }); return o; }
// a "watch next" card on the left third
export function watchNext(env, a, l1, l2) { if (a <= 0.01) return; const { O, ctx } = env; env.card(70, 300, 640, 196, a); O.text('WATCH NEXT', 110, 344, 22, '#FFB37E', 800, 'left', a, 'Inter', 5);
  O.text(l1, 110, 400, 46, env.INK, 700, 'left', a, 'Cormorant'); O.text(l2, 110, 452, 34, '#E9DED3', 700, 'left', a, 'Cormorant');
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#EF4B06'; ctx.beginPath(); ctx.moveTo(656, 380); ctx.lineTo(656, 420); ctx.lineTo(682, 400); ctx.fill(); ctx.restore(); }
