#!/bin/sh
# R84 "Plan the kitchen exhaust before the walls go up" (Plot to Plan, engineer's-notebook style).
# Reproduces out/R84_kitchen_exhaust_michael.mp4 + out/R84_contact.png from index.html, timing.json and the Kokoro am_michael VO.
# Uses the shared engine untouched (tools/notebook/engine.js, render.mjs); the reel-only helpers live in index.html;
# audio is the shared notebook mixer (tools/notebook/make_audio.py: rubber-stamp slam).
# usage (from bnb-videos/): sh r84-kitchen-exhaust/build.sh
set -e
cd "$(dirname "$0")/.."
R=r84-kitchen-exhaust; OUT=R84_kitchen_exhaust_michael; KEY=C
export NODE_PATH=$(npm root -g) PATH=/root/.local/bin:$PATH
FFMPEG="ffmpeg -nostdin -hide_banner"
# timing.json = timing_michael.json with total = voice end + 2.8 s (logo end card)
python3 -c "
import json; d=json.load(open('$R/timing_michael.json')); d['total']=round(d['lines'][-1]['end']+2.8,2)
json.dump(d,open('$R/timing.json','w'),indent=1)"
mkdir -p $R/audio $R/out && cp $R/audio_michael/narration.wav $R/audio/narration.wav
# 1. page events -> 2. music + foley + VO mix (-14 LUFS, limiter)
node tools/notebook/render.mjs $R --ev $R/ev.json
/root/lemo-opuscar/.venv/bin/python tools/notebook/make_audio.py $R $KEY
# 3. two-pass loudnorm (linear) to -14 LUFS, TP target -1.8 dBTP (headroom so the AAC encode stays <= -1.5 dBTP)
MEAS=$($FFMPEG -i $R/audio/final_mix.wav -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$MEAS" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FFMPEG -y -loglevel error -i $R/audio/final_mix.wav -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -ar 48000 -c:a pcm_s24le $R/audio/final_mix_ln.wav
# 4. frames in 3 parallel chunks -> 5. encode -> delete frames only after a verified encode
rm -rf $R/frames_r84; mkdir -p $R/frames_r84
TOTAL=$(python3 -c "import json;print(json.load(open('$R/timing.json'))['total'])")
NF=$(python3 -c "print(round($TOTAL*30))")
for i in 0 1 2; do
  A=$(python3 -c "print(f'{$TOTAL*$i/3:.4f}')"); B=$(python3 -c "print(f'{$TOTAL*($i+1)/3:.4f}')")
  node tools/notebook/render.mjs $R --from $A --to $B --frames frames_r84 &
done; wait
NFR=$(ls $R/frames_r84 | wc -l); [ $((NFR - NF)) -le 1 ] && [ $((NF - NFR)) -le 1 ] || { echo "frame count mismatch"; exit 1; }; NF=$NFR
$FFMPEG -y -loglevel error -framerate 30 -i $R/frames_r84/f%05d.jpg -i $R/audio/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $R/out/$OUT.mp4 \
  && ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt,nb_frames -of compact $R/out/$OUT.mp4 \
  && NV=$(ffprobe -v error -select_streams v -count_frames -show_entries stream=nb_read_frames -of default=nw=1:nk=1 $R/out/$OUT.mp4) \
  && [ $((NF - NV)) -le 1 ] && [ $((NV - NF)) -le 1 ] \
  && rm -rf $R/frames_r84
# 6. contact sheet: per page an early and a late frame, plus just before / at the slam and the end card
rm -rf $R/stills_c; mkdir -p $R/stills_c
python3 - $R <<'PY' > $R/stills_c/times
import json,sys; R=sys.argv[1]; T=json.load(open(R+'/timing.json')); E=json.load(open(R+'/ev.json'))
f=sorted({e['t'] for e in E if e['kind']=='flip'}); s=next(e['t'] for e in E if e['kind']=='slam'); p=[0]+f+[T['total']]; o=[.3,s-.15,s+.5]
for i in range(1,len(p)-2): o+=[p[i]+(p[i+1]-p[i])*k for k in (.38,.94)]
print(' '.join(f'{t:.2f}' for t in sorted(o)+[T['total']-.6]))
PY
i=100; for t in $(cat $R/stills_c/times); do i=$((i+1)); $FFMPEG -y -loglevel error -ss $t -i $R/out/$OUT.mp4 -frames:v 1 $R/stills_c/c$i.png; done
$FFMPEG -y -loglevel error -framerate 1 -start_number 101 -i $R/stills_c/c%03d.png -vf "scale=270:-1,tile=7x2:padding=6:color=0x222222" -frames:v 1 $R/out/R84_contact.png; rm -rf $R/stills_c
$FFMPEG -i $R/out/$OUT.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
