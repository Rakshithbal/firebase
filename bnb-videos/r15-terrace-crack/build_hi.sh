#!/bin/sh
# R15 Hindi (ElevenLabs Ruhaan) build -> out/R15_terrace_crack_ruhaan_hi.mp4.
# Needs lines_hi.json, cue_hi.json, audio_ruhaan_hi/{ruhaan.mp3,words.json}. English files are not touched.
# usage (from bnb-videos/): sh r15-terrace-crack/build_hi.sh
set -e
cd "$(dirname "$0")/.."
R=r15-terrace-crack; OUT=R15_terrace_crack_ruhaan_hi
export NODE_PATH=$(npm root -g) PATH=/root/.local/bin:$PATH; FF="ffmpeg -nostdin -hide_banner"
python3 tools/make_hi_timing.py $R
cd $R
TOTAL=$(python3 -c "
import json; d=json.load(open('timing_hi.json')); d['total']=round(d['lines'][-1]['end']+2.8,2)
json.dump(d,open('timing_hi.json','w'),ensure_ascii=False,indent=1); print(d['total'])")
$FF -y -loglevel error -i audio_ruhaan_hi/ruhaan.mp3 -af "adelay=400,apad,atrim=0:$TOTAL,aresample=48000" -ac 1 audio_ruhaan_hi/narration.wav
/root/lemo-opuscar/.venv/bin/python audio_ruhaan_hi/make_audio.py
# the mix is already -14 LUFS / TP -2.0; a gentle limiter keeps the AAC encode at or below -1.5 dBTP (loudnorm overshot here)
$FF -y -loglevel error -i audio_ruhaan_hi/final_mix.wav -af "alimiter=limit=0.75:level=disabled:attack=1:release=50,aresample=48000" -c:a pcm_s24le audio_ruhaan_hi/final_mix_ln.wav
export TIMING=timing_hi.json BRAND=1 FRAMES=frames_hi
rm -rf frames_hi; mkdir -p frames_hi out
for i in 0 1 2; do
  A=$(python3 -c "print(f'{$TOTAL*$i/3:.4f}')"); B=$(python3 -c "print(f'{$TOTAL*($i+1)/3:.4f}')")
  node render.mjs --from $A --to $B &
done; wait
NF=$(python3 -c "print(round($TOTAL*30))"); [ "$(ls frames_hi | grep -c '^f')" -eq "$NF" ] || { echo "frame count mismatch"; exit 1; }
$FF -y -loglevel error -framerate 30 -i frames_hi/f%05d.png -i audio_ruhaan_hi/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/$OUT.mp4
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt -of compact out/$OUT.mp4
$FF -i out/$OUT.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
rm -rf frames_hi audio_ruhaan_hi/final_mix_ln.wav audio_ruhaan_hi/music.wav audio_ruhaan_hi/sfx.wav
