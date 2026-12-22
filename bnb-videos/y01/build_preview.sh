#!/bin/sh
# sh build_preview.sh <scene.js> <index.html> <out.mp4> [seconds]   -> 2x render of the first N s, scaled to 1080p, with the Y01 audio.
set -e; cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) INDEX=$2; D=${4:-20}; F=fp_$$; mkdir -p $F
Q=$(python3 -c "print($D/4)")
for i in 0 1 2 3; do A=$(python3 -c "print($Q*$i)"); B2=$(python3 -c "print($Q*($i+1))"); node render_p.mjs $1 $F --from $A --to $B2 & done; wait
ffmpeg -y -loglevel error -framerate 30 -i $F/f%05d.png -i final_mix.wav -filter_complex "[0]scale=1920:1080:flags=lanczos[v];[1]atrim=0:$D,afade=t=out:st=$(python3 -c "print($D-0.6)"):d=0.6[a]" -map "[v]" -map "[a]" \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart $3
rm -rf $F; ffprobe -v error -show_entries format=duration -of csv=p=0 $3
