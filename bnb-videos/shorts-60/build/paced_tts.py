"""Paced TTS: speak a line phrase by phrase with natural pauses, so it doesn't run on.
Engines: kokoro (am_michael, hm_omega, hm_psi, hf_alpha, hf_beta), syspin (KannadaMale/Female, HindiMale/Female), piper (kn speaker id).
Pause rules: comma 0.20 s, colon/dash 0.30 s, sentence end 0.40 s; one extra 0.25 s beat before the last sentence (the punch).
Each phrase is trimmed of its own silence first, so pauses are exactly as set.
Use: from paced_tts import speak; audio, sr = speak(text, engine, voice)"""
import os, re, sys, numpy as np
from scipy.signal import resample_poly
SR = 24000
PAUSE = {',': .20, ':': .30, '—': .30, '-': .30, '.': .40, '?': .40, '!': .40, '।': .40, '…': .45}
PUNCH_BEAT = .25
ROOT = os.environ.get('VOICE_DIR', '/tmp/claude-0/s/977772238322/scratchpad')

def phrases(text):
    """-> list of (phrase, pause_after, is_sentence_end)"""
    out = []
    for m in re.finditer(r'[^,:;.?!।…—]+[,:;.?!।…—]*', text):
        s = m.group().strip()
        if not re.search(r'\w', s):          # stray quote marks etc.: glue to the previous phrase
            if out: out[-1][0] += s
            continue
        tail = re.findall(r'[,:;.?!।…—]+$', s); p = tail[0][-1] if tail else '.'
        core = s if p in '.?!।…' else s.rstrip(',:;—')
        out.append([core, PAUSE.get(p, .2), p in '.?!।…'])
    # merge very short pieces (1 word) into the next, so the voice keeps its tune
    merged = []
    for ph in out:
        if merged and len(merged[-1][0].split()) == 1 and not merged[-1][2]:
            merged[-1] = [merged[-1][0] + ', ' + ph[0], ph[1], ph[2]]
        else: merged.append(ph)
    sc = float(os.environ.get('PAUSE_SCALE', '1'))
    for ph in merged: ph[1] *= sc
    ends = [i for i, ph in enumerate(merged) if ph[2]]
    if len(ends) >= 2: merged[ends[-2]][1] += PUNCH_BEAT * sc     # beat before the last sentence
    merged[-1][1] = 0.0
    return merged

def trim(a, th=.012, pre=.03, post=.06, sr=SR):
    nz = np.where(np.abs(a) > th)[0]
    if not len(nz): return a[:0]
    return a[max(0, nz[0] - int(pre * sr)): nz[-1] + int(post * sr)]

_K = {}; _S = {}; _P = {}
def _kokoro(t, voice, speed):
    from kokoro_onnx import Kokoro
    if 'k' not in _K: _K['k'] = Kokoro(f'{ROOT}/kmodel/model.onnx', f'{ROOT}/kmodel/voices_all.bin')
    lang = 'en-us' if voice.startswith('a') else 'hi'
    a, sr = _K['k'].create(t, voice=voice, speed=speed, lang=lang); return a, sr
def _syspin(t, voice, speed):
    import torch
    if voice not in _S:
        md = f'{ROOT}/syspin/tts_vits_coquiai_{voice}'; sys.path.insert(0, md)
        from extra import TTSTokenizer, VitsConfig, CharactersConfig, VitsCharacters
        letters = open(f'{md}/chars.txt').read().strip('\n')
        cfg = VitsConfig(text_cleaner="multilingual_cleaners", characters=CharactersConfig(characters_class=VitsCharacters, pad="<PAD>", eos="<EOS>", bos="<BOS>", blank="<BLNK>", characters=letters, punctuations="!¡'(),-.:;¿? ", phonemes=None))
        tok, cfg = TTSTokenizer.init_from_config(cfg); _S[voice] = (tok, torch.jit.load(f'{md}/model.pt'))
    tok, net = _S[voice]; x = torch.from_numpy(np.array(tok.text_to_ids(t.replace('।', '.')))).unsqueeze(0)
    with torch.no_grad(): a = net(x).squeeze().cpu().numpy()
    if speed != 1.0: a = resample_poly(a, int(1000 * speed), 1000)  # small tempo change; pitch shifts slightly
    return a, 22050
def _piper(t, voice, speed):
    from piper import PiperVoice, SynthesisConfig
    if 'p' not in _P: _P['p'] = PiperVoice.load(f'{ROOT}/piper/kn.onnx', config_path=f'{ROOT}/piper/kn.onnx.json')
    cfg = SynthesisConfig(speaker_id=int(voice), length_scale=1 / speed)
    ch = list(_P['p'].synthesize(t, syn_config=cfg)); return np.concatenate([c.audio_float_array for c in ch]), ch[0].sample_rate

def speak(text, engine, voice, speed=None):
    speed = speed or {'kokoro': float(os.environ.get('KOKORO_SPEED', '.95')), 'syspin': 1.0, 'piper': .91}[engine]
    f = {'kokoro': _kokoro, 'syspin': _syspin, 'piper': _piper}[engine]; parts = []; spans = []; pos = 0
    for t, pause, _ in phrases(text):
        a, sr = f(t, voice, speed)
        if sr != SR: a = resample_poly(a, SR, sr)
        a = trim(np.asarray(a, dtype=np.float32)); a[:240] *= np.linspace(0, 1, min(240, len(a)))
        spans.append((t, pos / SR, (pos + len(a)) / SR)); pos += len(a) + int(pause * SR)
        parts += [a, np.zeros(int(pause * SR), np.float32)]
    speak.spans = spans          # [(phrase, start_s, end_s)] of the last call
    return np.concatenate(parts), SR

if __name__ == '__main__':
    import soundfile as sf
    text, engine, voice, out = sys.argv[1:5]
    a, sr = speak(text, engine, voice); sf.write(out, a, sr); print(out, round(len(a) / sr, 2), [p[0] for p in phrases(text)])
