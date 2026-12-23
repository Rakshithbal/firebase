#!/bin/sh
# render_scene.sh ID [lang] -> ../scenes/<lang>/<ID>.mp4 (one scene clip, voice + SFX, -16 LUFS preview loudness)
set -e; cd "$(dirname "$0")"; id=$1; L=${2:-en}; O=../scenes/$L; mkdir -p $O
F=scenes_$L/frames_$id; rm -rf $F
TIMING=scenes_$L/timing/$id.json FRAMES=$F node render.mjs >/dev/null
ffmpeg -y -loglevel error -framerate 30 -i $F/f%05d.jpg -i scenes_$L/mix/$id.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -ar 48000 \
  -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 160k -shortest -movflags +faststart $O/$id.mp4
rm -rf $F; echo "$id $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/$id.mp4)"
