#!/bin/sh
# R20 Hindi (ElevenLabs Ruhaan) build -> out/R20_m20_ruhaan_hi.mp4. English files are not touched.
# Needs lines_hi.json, cue_hi.json, audio_ruhaan_hi/{ruhaan.mp3,words.json}.
# usage (from bnb-videos/): sh r20-m20/build_hi.sh
set -e
cd "$(dirname "$0")/.."
R=r20-m20; OUT=out/R20_m20_ruhaan_hi.mp4
export PATH=/root/.local/bin:$PATH; FF="ffmpeg -nostdin -hide_banner"
python3 tools/make_hi_timing.py $R
cd $R
TOTAL=$(python3 -c "
import json; d=json.load(open('timing_hi.json')); d['total']=round(d['lines'][-1]['end']+2.8,2)
json.dump(d,open('timing_hi.json','w'),ensure_ascii=False,indent=1); print(d['total'])")
$FF -y -loglevel error -i audio_ruhaan_hi/ruhaan.mp3 -af "adelay=400,apad,atrim=0:$TOTAL,aresample=48000" -ac 1 audio_ruhaan_hi/narration.wav
/root/lemo-opuscar/.venv/bin/python audio_ruhaan_hi/make_audio.py
# the mix is -14 LUFS / TP -2.0; a gentle limiter keeps the AAC encode at or below -1.5 dBTP
$FF -y -loglevel error -i audio_ruhaan_hi/final_mix.wav -af "alimiter=limit=0.75:level=disabled:attack=1:release=50,aresample=48000" -c:a pcm_s24le audio_ruhaan_hi/final_mix_ln.wav
TIMING=timing_hi.json AUDIO=audio_ruhaan_hi/final_mix_ln.wav OUT=$OUT sh build.sh
$FF -i $OUT -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
rm -rf frames audio_ruhaan_hi/final_mix_ln.wav audio_ruhaan_hi/music.wav audio_ruhaan_hi/sfx.wav
