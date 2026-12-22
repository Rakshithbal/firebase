# Hindi (ElevenLabs) timing: one take + its word times -> timing_hi.json (+cue map) and audio_ruhaan_hi/narration.wav
# usage: python3 tools/make_hi_timing.py <reel_dir>   (needs lines_hi.json, cue_hi.json, audio_ruhaan_hi/{ruhaan.mp3,words.json})
import json, sys, os, subprocess
R = sys.argv[1]; A = f'{R}/audio_ruhaan_hi'; LEAD = .4
lines = json.load(open(f'{R}/lines_hi.json')); W = json.load(open(f'{A}/words.json'))
toks = [l['text'].split() for l in lines]; assert sum(map(len, toks)) == len(W), (sum(map(len, toks)), len(W))
out = []; i = 0
for l, tk in zip(lines, toks):
    ws = [{'w': w, 's': round(W[i + j][0] + LEAD, 3), 'e': round(W[i + j][1] + LEAD, 3)} for j, w in enumerate(tk)]; i += len(tk)
    out.append({'id': l['id'], 'text': l['text'], 'start': ws[0]['s'], 'end': ws[-1]['e'], 'words': ws})
cue = json.load(open(f'{R}/cue_hi.json')) if os.path.exists(f'{R}/cue_hi.json') else {}
strip = lambda x: x.replace('\u0964', '').replace(',', '').replace('?', '')
for l in out:
    for w in l['words']:
        if strip(w['w']) in map(strip, cue.get('_hot', {}).get(l['id'], [])): w['hot'] = True
total = round(out[-1]['end'] + 1.4, 2); vt = None
en = next((f'{R}/{n}' for n in ('timing_michael.json', 'timing.json') if os.path.exists(f'{R}/{n}')), None); warp = []
if en:
    EJ = json.load(open(en)); E = {l['id']: l for l in EJ['lines']}
    if 'video_total' in EJ: vt = round(out[-1]['end'] + EJ['video_total'] - EJ['lines'][-1]['end'], 2); total = max(total, vt)
    for l in out:
        if l['id'] in E: warp += [[E[l['id']]['start'], l['start']], [E[l['id']]['end'], l['end']]]
json.dump({'total': total, 'fps': 30, 'w': 1080, 'h': 1920, 'voice': 'ruhaan_hi', 'lang': 'hi', 'cue': cue, 'warp': warp, **({'video_total': vt} if vt else {}), 'lines': out}, open(f'{R}/timing_hi.json', 'w'), ensure_ascii=False, indent=1)
subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', f'{A}/ruhaan.mp3', '-af', f'adelay={int(LEAD*1000)},apad,atrim=0:{total},aresample=48000', '-ac', '1', f'{A}/narration.wav'], check=True)
print(R, 'total', total)
