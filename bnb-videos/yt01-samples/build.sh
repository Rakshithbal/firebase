#!/bin/sh
# Usage: sh build.sh A_isometric   (or B_blueprint, C_editorial). Renders frames in 4 chunks, then muxes final_mix.wav.
set -e; cd "$(dirname "$0")"; S=$1; F=frames_$S
export NODE_PATH=$(npm root -g); rm -rf $F; mkdir -p $F out
TOTAL=$(python3 -c "import json;print(json.load(open('timing.json'))['total'])")
for i in 0 1 2 3; do A=$(python3 -c "print($TOTAL*$i/4)"); B2=$(python3 -c "print($TOTAL*($i+1)/4)"); node render.mjs $S.js $F --from $A --to $B2 & done; wait
ffmpeg -y -loglevel error -framerate 30 -i $F/f%05d.png -i final_mix.wav -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/Y01_sample_$S.mp4
rm -rf $F; ffprobe -v error -show_entries format=duration:stream=width,height -of compact out/Y01_sample_$S.mp4
