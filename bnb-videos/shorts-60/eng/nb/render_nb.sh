#!/bin/sh
# render_nb.sh ID [lang] -> ../../scenes/<lang>/<ID>.mp4 (notebook-engine page, voice + SFX)
set -e; cd "$(dirname "$0")"; id=$1; L=${2:-en}; B=../../build; O=../../scenes/$L
python3 make_scene.py $L $id >/dev/null; D=${L}_$id; rm -rf $D/frames
TOT=$(python3 -c "import json;print(json.load(open('$D/timing.json'))['total'])")
node ../../../tools/notebook/render.mjs $D --from 0 --to $TOT --frames frames >/dev/null
ffmpeg -y -loglevel error -framerate 30 -i $D/frames/f%05d.jpg -i $B/scenes_$L/mix/$id.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 \
  -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -shortest -movflags +faststart $O/$id.mp4
rm -rf $D/frames; echo "$id $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/$id.mp4)"
