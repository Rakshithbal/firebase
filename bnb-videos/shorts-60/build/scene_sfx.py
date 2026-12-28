"""Scene SFX + voice -> scenes_<lang>/mix/<ID>.wav (voice-led preview mix, -16 LUFS). Music is added later, when Shorts are assembled.
python scene_sfx.py en ID..."""
import json, sys, os, re, numpy as np, soundfile as sf
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'style-samples', 'tools'))
import synth_audio_lib as A
from synth_audio_lib import SR, bp
lang = sys.argv[1]; D = f'scenes_{lang}'; os.makedirs(f'{D}/mix', exist_ok=True)
def scratch():
    d = .38; n = A.noise(d); f = np.linspace(3200, 500, len(n)); x = np.zeros_like(n)
    for j in range(0, len(n), 480):
        seg = n[j:j + 480]; x[j:j + len(seg)] = bp(seg, max(200, f[j] * .7), min(9000, f[j] * 1.3))
    return x * np.exp(-np.linspace(0, 3, len(x)))
def rewind():
    d = .9; t = np.arange(int(d * SR)) / SR; f = 300 + 2600 * (t / d) ** 2
    return .4 * np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - t / d) + .15 * A.noise(d) * np.exp(-t * 2)
S = {  # id: [(sound, cue-word or seconds, gain)]
 'A01': [(A.s_stamp, .0, 1.0), (A.s_crack, .02, .5), *[(lambda k=k: A.s_tick(2600 + 120 * k), .55 + k * .4, .35) for k in range(5)], (A.s_drop, 2.0, .45)],
 'A02': [(A.s_pop, .2, .5), (A.s_paper, 'doesnt', .5)], 'A03': [(A.s_swish, .3, .7), (A.s_click, .6, .6)],
 'A04': [(A.s_whoosh, .15, .5), (A.s_pop, 'yes', .6), (A.s_pop, 'no', .6)],
 'D01': [(scratch, .02, .9), (A.s_click, .02, .8)], 'D02': [(rewind, .02, .8)],
 'D03': [(A.s_tick, 'three', .8), (A.s_tick, 'two', .8), (A.s_tick, 'one', .8)],
 'F01': [*[(lambda m=m: A.s_chime(m, .6), .1 + k * .13, .35) for k, m in enumerate((79, 76, 72, 79))], (A.s_pop, 'fixing', .5)],
 'F02': [(A.s_click, 'nothing', .8), (lambda: A.s_chime(84, .7), 'this', .5), (A.s_swish, 'this', .4)],
 'F03': [(A.s_click, 'small', .6), (A.s_whoosh, 'long', .6), (A.s_click, 'choice', .9)],
 'G01': [(A.s_shimmer, .1, .6), (A.s_pop, .4, .5)], 'G02': [(A.s_shimmer, .1, .6), (A.s_pop, .4, .5)],
 'T01-B': [(A.s_pop, .15, .6), (A.s_paper, 'pay', .6)], 'T01-C': [(A.s_whoosh, 'plaster', .7), (A.s_pop, 'whats', .6), (A.s_paper, 'whats', .5)],
 'T01-E': [(A.s_tick, 'walk', .7), (A.s_tick, 'match', .7), (A.s_tick, 'note', .7), (A.s_stamp, 'pay', .9)],
 'T03-B': [(A.s_pop, .3, .5), (A.s_pop, 'everythings', .6)], 'T03-C': [(A.s_pop, 'everything', .5), (A.s_pop, 'new', .5), (A.s_pop, 'name', .5), (A.s_drop, 'thats', .5)],
 'T03-E': [(A.s_scribble, 'item', .4), (A.s_scribble, 'included', .4), (A.s_scribble, 'sign', .6)],
 'T07-B': [(A.s_whoosh, .1, .5), (A.s_pop, 'buy', .4)], 'T07-C': [(A.s_whoosh, .2, .6), (A.s_crack, .9, .5), (A.s_pop, 'nobody', .6), (A.s_pop, 'remembers', .6)],
 'T07-E': [(A.s_tick, 'buys', .7), (A.s_tick, 'grade', .7), (A.s_tick, 'checks', .7)],
 'T02-B': [(A.s_scribble, .1, .4), (A.s_click, 'water', .8)], 'T02-C': [(A.s_scribble, 'sun', .4), (A.s_crack, 'cracks', .6), (A.s_drop, 'thirsty', .5)],
 'T02-E': [(A.s_scribble, .1, .4), (A.s_scribble, 'ask', .5), (A.s_pop, 'who', .6)],
 'T06-B': [(A.s_scribble, .1, .4), (A.s_swish, 'paint', .5)], 'T06-C': [(A.s_stamp, 'knock', .5), (A.s_stamp, ('knock', 1), .5), (A.s_scribble, 'hollow', .5)],
 'T06-E': [(A.s_click, 'tap', .7), (lambda: A.s_click(1400), 'solid', .6), (A.s_stamp, 'hollow', .4), (A.s_scribble, 'chalkmark', .6)],
 'T11-B': [(A.s_scribble, .1, .4), (A.s_pop, 'everyones', .5)], 'T11-C': [(A.s_scribble, 'too', .4), (A.s_scribble, ('too', 1), .4), (A.s_crack, 'back', .4), (A.s_stamp, 'complaint', .8)],
 'T11-E': [(A.s_scribble, 'set', .5), (A.s_tick, 'sink', .6), (A.s_tick, 'gas', .6), (A.s_tick, 'switch', .6), (A.s_pop, 'everyone', .5)],
 'T14-B': [(A.s_scribble, .1, .4), (A.s_click, 'summer', .4), (A.s_click, 'who', .6)],
 'T14-C': [(A.s_whoosh, 'monsoon', .5), *[(lambda: A.s_drop(1200, 2000), 1.6 + k * .55, .45) for k in range(6)], (lambda: A.s_chime(79, .6), 'concert', .4)],
 'T14-E': [(A.s_scribble, .1, .4), (A.s_scribble, 'chalkmark', .6), (A.s_lens, 'photograph', .7), (A.s_pop, 'engineer', .5)],
 'T04-B': [(A.s_scribble, .1, .4), (A.s_scribble, 'neighbour', .4)], 'T04-C': [(A.s_whoosh, 'underground', .5), (A.s_pop, 'nobody', .5), (A.s_pop, 'not', .6), (A.s_drop, 'house', .5)],
 'T04-E': [(A.s_scribble, .1, .4), (A.s_paper, 'soil', .6), (A.s_pop, 'engineer', .5), (A.s_scribble, 'foundation', .5)],
 'T05-B': [(A.s_scribble, .1, .4), (A.s_scribble, 'stairs', .7)], 'T05-C': [(A.s_scribble, 'ready', .4), (A.s_whoosh, 'ladder', .5), (lambda: A.s_chime(76, .6), 'circus', .5)],
 'T05-E': [(A.s_scribble, 'stair', .6), (A.s_tick, 'columns', .6), (A.s_scribble, 'foundation', .5), (A.s_pop, 'engineer', .5)],
 'T08-B': [(A.s_scribble, .1, .4), (A.s_paper, 'rain', .4), (A.s_pop, 'start', .6)], 'T08-C': [(A.s_whoosh, 'pit', .5), (A.s_drop, 'swimming', .6), (A.s_drop, 'pool', .5), (A.s_drop, 'swim', .5)],
 'T08-E': [(A.s_tick, 'protect', .6), (A.s_tick, 'keep', .6), (A.s_whoosh, 'cover', .5), (A.s_tick, 'stages', .6)],
 'T15-B': [(A.s_paper, .1, .5), (A.s_paper, .35, .5), (A.s_scribble, 'lower', .6)], 'T15-C': [(A.s_whoosh, .05, .5), (A.s_pop, 'plastering', .6), (A.s_pop, 'plumbing', .6), (A.s_pop, 'wiring', .6), (A.s_drop, 'small', .5)],
 'T15-E': [(A.s_scribble, 'drawing', .5), (A.s_paper, 'list', .5), (A.s_tick, 'line', .6), (A.s_tick, ('line', 1), .6)],
 'T09-B': [(A.s_paper, .1, .5), (A.s_pop, 'cousin', .5), (A.s_pop, 'thumbsup', .7), (A.s_stamp, 'same', .5)],
 'T09-C': [(A.s_paper, .05, .5), *[(A.s_click, .5 + k * .45, .35) for k in range(5)], (A.s_stamp, 'approved', .6)],
 'T09-E': [(A.s_paper, 'photos', .5), (A.s_paper, 'inside', .5), (A.s_pop, 'stages', .5), (A.s_pop, 'person', .5)],
 'T10-B': [(A.s_paper, .2, .5), (A.s_pop, 'approval', .4), (A.s_scribble, 'start', .4)], 'T10-C': [(A.s_pop, 'loan', .5), (A.s_click, 'napkin', .6), (A.s_stamp, 'napkin', .8), (A.s_swish, 'wiping', .5)],
 'T10-E': [(A.s_paper, .05, .5), (A.s_stamp, 'approved', .9), (A.s_scribble, 'build', .5), (A.s_pop, 'change', .5), (A.s_pop, 'engineer', .5)],
 'T12-B': [(A.s_paper, .1, .5), (A.s_paper, .3, .5), (A.s_pop, 'same', .5)], 'T12-C': [(A.s_whoosh, 'inside', .5), (A.s_crack, 'wrong', .4), (A.s_drop, 'sulk', .5)],
 'T12-E': [(A.s_whoosh, 'plywood', .5), (A.s_whoosh, 'block', .5), (A.s_scribble, 'carpenter', .5), (A.s_scribble, 'quote', .5)],
 'T16-B': [(A.s_paper, .4, .5), (A.s_paper, .7, .5), (A.s_click, 'somewhere', .5)], 'T16-C': [(A.s_whoosh, 'years', .6), (A.s_paper, 'need', .5), (A.s_pop, 'offers', .6), (A.s_drop, 'chilli', .5)],
 'T16-E': [(A.s_paper, .1, .5), *[(A.s_tick, w, .5) for w in ('approved', 'completion', 'property', 'khata', 'tax', 'bills', 'warranties')], (A.s_pop, 'digital', .5)],
 'T17-B': [(lambda: A.s_chime(88, .5), 'shiny', .4), (A.s_paper, 'pay', .6)], 'T17-C': [(A.s_drop, 'ignores', .5), (A.s_drop, 'parks', .5), (A.s_pop, ('drain', 1), .5), (lambda: A.s_chime(60, .9), 'lonely', .4)],
 'T17-E': [(A.s_whoosh, 'pour', .6), (A.s_drop, 'run', .5), (A.s_click, 'tap', .6), (A.s_tick, 'joints', .6)],
 'A05': [(A.s_whoosh, 'big', .6), (A.s_stamp, 'drama', .5)], 'F04': [(A.s_click, 'once', .8), (lambda: A.s_chime(84, .7), 'once', .5)],
 'T13-B': [(A.s_paper, .3, .6), (A.s_pop, 'pay', .5)], 'T13-C': [(A.s_whoosh, .2, .6), (A.s_swish, .6, .4), (A.s_drop, 'work', .4)],
 'T13-E': [(A.s_paper, 'what', .5), (A.s_paper, 'how', .5), (A.s_paper, 'if', .5), (A.s_scribble, 'keep', .5)],
}
for sid in sys.argv[2:]:
    T = json.load(open(f'{D}/timing/{sid}.json')); sc = T['scenes'][0]; N = int(round(T['total'] * SR)); sfx = np.zeros((N, 2))
    def cue(w):
        w, n = (w, 0) if isinstance(w, str) else w; k = 0
        for x in sc['words']:
            if re.sub(r'[^a-z]', '', x['w'].lower()) == w:
                if k == n: return x['s']
                k += 1
        raise KeyError((sid, w))
    for f, at, g in S.get(sid, []):
        x = f(); t = at if isinstance(at, (int, float)) else cue(at); s = int(round(t * SR))
        if x.ndim == 1: x = np.stack([x, x], 1) * .7
        e = min(N, s + len(x)); sfx[s:e] += x[:e - s] * g
    v, _ = sf.read(f'{D}/audio/{sid}.wav'); v = np.pad(v, (0, max(0, N - len(v))))[:N]
    mix = np.stack([v, v], 1) + sfx * .35; fo = int(.05 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
    sf.write(f'{D}/mix/{sid}.wav', mix.astype(np.float32), SR, subtype='PCM_24'); print(sid, 'ok')
