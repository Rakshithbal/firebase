// Y27 resting states of the four stations (used by later chapters so the system visibly builds up, and by the opening / close).
// s = { ref, content, cal, tracker, loop } each 0..1 (0 = hidden). Call from a chapter's update() before its own animation (later set() calls win).
export function stations(env, s = {}) {
  const { LD } = env;
  if (s.ref) { LD.pins.A.set(s.ref, 'teal'); LD.pins.B.set(s.ref, 'new'); LD.arcs.A1.set(s.ref); }
  if (s.content) LD.content.set(s.content, { chans: 4, split: 1, ideaP: 1 });
  if (s.cal) LD.cal.set(s.cal, [0, 0, 1, 0, 0], 0.6);
  if (s.tracker) LD.tracker.set(s.tracker, { rows: 5 });
  if (s.loop) LD.loop.set(s.loop, 0.7);
}
