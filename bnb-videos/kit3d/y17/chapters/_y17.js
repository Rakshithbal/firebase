// Y17 shared 2D helpers: the left-third dark-glass card (kicker + 1–2 lines) and chips anchored to 3D points. Pure functions of t.
export const TEAL = '#1FA39A', GREY = '#7D7770', RED = '#D93A2B', SOFT = '#FFB37E';
export function glass(env, kicker, l1, l2, a, o = {}) {
  if (a <= 0.01) return; const { O, ctx, INK, U } = env; const x = o.x ?? 70, y = o.y ?? 300, size = o.size ?? 46;
  ctx.save(); ctx.font = `700 ${size}px "Cormorant"`; const tw = Math.max(ctx.measureText(l1).width, l2 ? ctx.measureText(l2).width : 0); ctx.font = '800 22px "Inter"'; ctx.letterSpacing = '5px';
  const kw = ctx.measureText(kicker).width; ctx.restore(); const w = Math.max(o.w ?? 0, tw + 90, kw + 90), h = l2 ? 132 + size * 1.2 : 118 + size * 0.2;
  const e = U.easeOut(Math.min(1, a)); ctx.save(); ctx.translate(-30 * (1 - e), 0);
  env.card(x, y, w, h, a); O.text(kicker, x + 40, y + 44, 22, o.kc || SOFT, 800, 'left', a, 'Inter', 5);
  O.text(l1, x + 42, y + 98, size, o.c1 || INK, 700, 'left', a, 'Cormorant'); if (l2) O.text(l2, x + 42, y + 98 + size * 1.2, size, o.c2 || INK, 700, 'left', a * (o.a2 ?? 1), 'Cormorant');
  ctx.restore(); }
export function chip(env, s, p, a, bg, size = 24) { if (!p || a <= 0.01) return; env.O.tag(s, p[0], p[1], size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
export const W = (env) => (id, word, n = 0) => env.tl.word(id, word, n);
// fade window helper: in over [a-0.35, a], out over [b-0.3, b]
export const win = (U, t, a, b) => U.prog(t, a - 0.35, a) * (1 - U.prog(t, b - 0.3, b));
// centred pill above the caption band
export function pill(env, s, k, bg = TEAL, y = 850, size = 40) { if (k <= 0.01) return; const { ctx, O, U } = env; ctx.save(); ctx.globalAlpha *= k; ctx.font = `700 ${size}px "Cormorant"`; const ww = ctx.measureText(s).width + size * 1.4, h = size * 1.75;
  const sc = U.backOut(Math.min(1, k)); ctx.translate(960, y); ctx.scale(sc, sc); ctx.fillStyle = bg; ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 16; ctx.beginPath(); ctx.roundRect(-ww / 2, -h / 2, ww, h, h / 2); ctx.fill(); ctx.shadowBlur = 0;
  O.text(s, 0, 2, size, '#fff', 700, 'center', 1, 'Cormorant'); ctx.restore(); }
