// Y29 shared helpers: the dark-glass note card (kicker + short lines, optional tick / cross per line) and floor chips. Pure functions of t.
import { tick, cross, TEAL, RED } from './_ui.js';
// note(): lines with an alpha show faintly (28 %) before their word, then light up.
// lines: [{ s, c, size, a, tick, cross, f }] — a = line alpha (0..1), tick / cross = mark progress (0..1)
export function note(env, a, kicker, lines, o = {}) {
  if (a <= 0.01) return; const { O, ctx, INK } = env; const x = o.x ?? 70, y = o.y ?? 290, w = o.w ?? 600;
  const h = 78 + lines.reduce((s, l) => s + (l.size ?? 40) * 1.28, 0) + 14; env.card(x, y, w, h, a);
  O.text(kicker, x + 40, y + 46, 20, '#FFB37E', 800, 'left', a, 'Inter', 4); let yy = y + 78;
  lines.forEach((l) => { const sz = l.size ?? 40; yy += sz * 0.62; const la = a * (l.a == null ? 1 : 0.28 + 0.72 * l.a); const mk = l.tick != null || l.cross != null; const ind = mk ? 58 : 0;
    if (l.tick != null) tick(ctx, x + 46, yy - 6, l.tick * a, l.mc || TEAL); if (l.cross != null) cross(ctx, x + 58, yy, l.cross * a, RED);
    O.text(l.s, x + 42 + ind, yy, sz, l.c ?? INK, 700, 'left', la, l.f ?? 'Cormorant'); yy += sz * 0.66; });
}
// chip on the front of floor k (plan point at the front-left of that floor, lifted by its separation)
export function floorTag(env, k, s, bg, a, sep = 0, x = 4.5, size = 24) { if (a <= 0.01) return; const p = env.scr(x, 7.2, env.R.zb(k) + sep + 5.2); env.O.tag(s, p[0], p[1], size, '#fff', bg, a, env.U.backOut(Math.min(1, a))); }
export { TEAL, RED };
// layout sequence: seq = [[t0, 'side'], [t1, 'rear'], ...]; between t_i and t_i + dur the previous layout shrinks while the new one builds.
export function layoutAt(env, t, seq, dur = 1.0) { const R = env.R; let i = -1; seq.forEach(([t0], k) => { if (t >= t0) i = k; }); if (i < 0) { R.layout.only(seq[0][1], 1); return seq[0][1]; }
  const [t0, name] = seq[i]; if (i > 0 && t < t0 + dur && seq[i - 1][1] !== name) R.layout.swap(seq[i - 1][1], name, (t - t0) / dur); else R.layout.only(name, 1); return name; }
// chip anchored to a plan point
export function chip(env, s, pt, bg, a, size = 24, dy = 0, fg = '#fff') { if (a <= 0.01) return; const p = env.scr(...pt); env.O.tag(s, p[0], p[1] + dy, size, fg, bg, a, env.U.backOut(Math.min(1, a))); }
