#!/bin/sh
# Y01 draft: render frames in 4 chunks, mux with final_mix.wav.
set -e; cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); rm -rf frames; mkdir -p frames out
TOTAL=$(python3 -c "import json;print(json.load(open('timing.json'))['total'])")
for i in 0 1 2 3; do A=$(python3 -c "print($TOTAL*$i/4)"); B2=$(python3 -c "print($TOTAL*($i+1)/4)"); node render.mjs scene.js frames --from $A --to $B2 & done; wait
ffmpeg -y -loglevel error -framerate 30 -i frames/f%05d.png -i final_mix.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/Y01_draft_v1.mp4
rm -rf frames; ffprobe -v error -show_entries format=duration:stream=width,height -of compact out/Y01_draft_v1.mp4
