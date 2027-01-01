// Y68 shared scene helpers for the chapter modules: the running snag list (board rows + red pins in the house) and the held final-payment token.
export const PIN_ORDER = ['hollow', 'chip', 'crack', 'damp', 'splash', 'door', 'gap', 'basin', 'pool', 'light', 'socket'];
// pins: first n shown (fractional n pops the next one in); teal: how many are fixed (fractional = the next one turning)
export function pins(env, n, teal = 0, extra = {}) { const spec = {}; PIN_ORDER.forEach((id, i) => { const k = Math.max(0, Math.min(1, n - i)); if (k > 0) spec[id] = [k, Math.max(0, Math.min(1, teal - i))]; });
  Object.assign(spec, extra); env.S.pins.set(spec); }
// the board by the gate (always standing once raised) + the token under its glass cover
export function scene(env, rows, ticks = 0, who = 0, boardA = 1) { const { S } = env; S.snag.set(boardA); S.snag.redraw('r' + Math.round(rows * 10) + 't' + Math.round(ticks * 10) + 'w' + Math.round(who * 10), rows, ticks, who);
  S.token.set(1, 1, 1); }
