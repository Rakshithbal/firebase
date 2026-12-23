# Kokoro am_michael voice per scene line -> audio_<lang>/<ID>.wav + dur.json
import json, sys, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M = os.environ['KMODEL']
lines = json.load(open(sys.argv[1])); out = sys.argv[2]; speed = float(os.environ.get('SPEED', '1.0'))
k = Kokoro(f'{M}/model.onnx', f'{M}/voices.bin'); os.makedirs(out, exist_ok=True); dur = {}
for i, t in lines.items():
    a, sr = k.create(t, voice='am_michael', speed=speed, lang='en-us')
    nz = np.where(np.abs(a) > 0.01)[0]; a = a[max(0, nz[0]-240): nz[-1]+2400]   # trim silence
    sf.write(f'{out}/{i}.wav', a, sr); dur[i] = round(len(a)/sr, 3)
json.dump(dur, open(f'{out}/dur.json', 'w'), indent=1); print(dur)
