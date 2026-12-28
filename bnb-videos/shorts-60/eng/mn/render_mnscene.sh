#!/bin/sh
# render_mnscene.sh ID [lang] -> ../../scenes/<lang>/<ID>.mp4 (manual + 3D teardown scene; needs the http server on :8792)
set -e; cd "$(dirname "$0")"; id=$1; L=${2:-en}; B=../../build; O=../../scenes/$L; D=${L}_$id
python3 make_scene.py $L $id >/dev/null; rm -rf $D/frames
N=$(python3 -c "import json;print(round(json.load(open('$D/timing.json'))['total']*30))")
for k in 0 1 2; do node render_mn.mjs $D --f0 $((N*k/3)) --f1 $((N*(k+1)/3)) & done; wait
ffmpeg -y -loglevel error -framerate 30 -i $D/frames/f%05d.jpg -i $B/scenes_$L/mix/$id.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 \
  -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -shortest -movflags +faststart $O/$id.mp4
rm -rf $D/frames; echo "$id $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/$id.mp4)"
