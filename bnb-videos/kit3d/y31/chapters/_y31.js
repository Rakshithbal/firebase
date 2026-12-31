// Y31 chapter helpers (copy of _y19.js): a left-third dark-glass card (kicker + 1–2 Cormorant lines), a checklist card, and chips anchored to 3D plan points.
import { tick, cross, SOFT, TEAL, RED } from './_ui.js';
export { SOFT, TEAL, RED };
// card(env, kicker, lines, a, opts): lines = ['text', ...] or [['text', color], ...]
export function card(env, kicker, lines, a, { x = 70, y = 300, w = 640, kc = SOFT, size = 46 } = {}) {
  if (a <= 0.01) return; const { O, ctx, INK } = env; ctx.save(); ctx.font = `700 ${size}px "Cormorant"`;
  const L = lines.map((l) => (Array.isArray(l) ? l : [l, INK])); const ww = Math.max(w, ...L.map(([s]) => ctx.measureText(s).width + 90)); ctx.restore();
  const h = 82 + L.length * (size + 12); env.card(x, y, ww, h, a); O.text(kicker, x + 40, y + 44, 22, kc, 800, 'left', a, 'Inter', 5);
  L.forEach(([s, c], i) => O.text(s, x + 40, y + 98 + i * (size + 12), size, c, 700, 'left', a, 'Cormorant')); }
// checklist(env, kicker, rows [[text, t0]], t, a): rows appear at t0 with a tick; the newest row is orange, older rows teal
export function checklist(env, kicker, rows, t, a, { x = 70, y = 290, w = 620, gap = 66, cur = true } = {}) {
  if (a <= 0.01) return; const { O, ctx, U, INK, BRAND } = env; const n = rows.filter(([, t0]) => t > t0 - 0.3).length;
  env.card(x, y, w, 76 + gap * n + (n ? 0 : 6), a); O.text(kicker, x + 40, y + 42, 22, SOFT, 800, 'left', a, 'Inter', 5);
  rows.forEach(([s, t0, col], i) => { const k = U.prog(t, t0 - 0.3, t0) * a; if (k <= 0) return; const yy = y + 104 + i * gap; const isCur = cur && (i === rows.length - 1 || t < rows[i + 1][1]);
    const c = col || (isCur ? BRAND.orange : TEAL); if (col === RED) cross(ctx, x + 58, yy, U.prog(t, t0, t0 + 0.35) * a, RED, 0.9); else tick(ctx, x + 46, yy - 4, U.prog(t, t0, t0 + 0.35) * a, c, 0.95);
    O.text(s, x + 96, yy, 40, isCur && !col ? BRAND.orange : INK, 700, 'left', k, 'Cormorant'); }); }
// chip anchored to a plan point (x, y, z) with a short leader line
export function chip(env, s, p3, a, bg = '#1B4373', dy = -70, size = 24) {
  if (a <= 0.01) return; const { O, ctx, U } = env; const [px, py] = env.scr(...p3); if (px < 40 || px > 1880 || py < 40 || py > 1000) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + dy + 22); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px, py, 5, 0, 7); ctx.fill(); ctx.restore(); O.tag(s, px, py + dy, size, '#fff', bg, a, U.backOut(Math.min(1, a))); }
// word time with a console warning when the word is missing (review aid; falls back to the line start like tl.word)
export const wordOf = (env) => (id, x, n = 0) => { const L = env.tl.Ls[id]; if (!L) { console.warn('MISSING LINE', id); return 0; }
  if (!L.words.some((q) => env.U.norm(q.w) === x)) console.warn('MISSING WORD', id, x); return env.tl.word(id, x, n); };
// a camera preset re-centred on the kitchen's current corner (presets are authored for the kitchen in the SE corner: kx 3, ky 25)
export const kc = (base, kx, ky, extra = {}) => Object.assign({}, base, { fx: base.fx + kx - 3, fy: base.fy + ky - 25 }, extra);
