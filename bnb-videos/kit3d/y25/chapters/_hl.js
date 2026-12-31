// Y25 short headline card: kicker + one line (+ optional second line, + optional small grey note like "[confirm with an advocate]"), left third.
// The 3D scene carries the rest.
export function hl(env, kicker, line, a, color, line2 = '', note = '') { if (a <= 0.01) return; const { O } = env; const h = 150 + (line2 ? 50 : 0) + (note ? 40 : 0); env.card(70, 300, 620, h, a);
  O.text(kicker, 110, 345, 22, '#FFB37E', 800, 'left', a, 'Inter', 5); O.text(line, 110, 405, 46, color || env.INK, 700, 'left', a, 'Cormorant');
  if (line2) O.text(line2, 110, 458, 36, '#E9DED3', 700, 'left', a, 'Cormorant');
  if (note) O.text(note, 112, 300 + h - 38, 20, '#A79C92', 700, 'left', a, 'Inter', 1); }
// fly a card from A to B along a lifted arc (k 0..1): returns [pos, k-eased]
export function arcPos(A, B, k, lift = 4) { const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; return [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e, A[2] + (B[2] - A[2]) * e + lift * Math.sin(Math.PI * e)]; }
export const lerp = (a, b, k) => a + (b - a) * k;
