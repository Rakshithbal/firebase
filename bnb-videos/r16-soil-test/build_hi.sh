#!/bin/bash
# R16 Hindi (ElevenLabs Ruhaan) build: swaps timing_hi.json + Hindi narration in for timing_michael.json / audio_michael/narration.wav,
# re-runs the mix (audio/make_audio.py) and the frame render (build_michael.sh, renamed output), then restores the English files.
# usage (from bnb-videos/): bash r16-soil-test/build_hi.sh
set -euo pipefail
cd "$(dirname "$0")"
restore() { git checkout -- timing_michael.json audio_michael 2>/dev/null || true; rm -f build_hi_run.sh; }
trap restore EXIT
python3 -c "
import json; d=json.load(open('timing_hi.json')); d['total']=round(d['lines'][-1]['end']+2.8,2)
json.dump(d,open('timing_michael.json','w'),ensure_ascii=False,indent=1); print(d['total'])"
TOTAL=$(python3 -c "import json;print(json.load(open('timing_michael.json'))['total'])")
ffmpeg -nostdin -y -loglevel error -i audio_ruhaan_hi/ruhaan.mp3 -af "adelay=400,apad,atrim=0:$TOTAL,aresample=48000" -ac 1 audio_michael/narration.wav
/root/lemo-opuscar/.venv/bin/python audio/make_audio.py
sed -e 's#R16_soil_test_michael#R16_soil_test_ruhaan_hi#g; s#frames_michael#frames_hi#g' build_michael.sh > build_hi_run.sh
bash build_hi_run.sh
ffmpeg -nostdin -i out/R16_soil_test_ruhaan_hi.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
