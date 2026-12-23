#!/bin/sh
# 10 s warm tile teaser: render 0–10 s of the Y01 3D opening in 3 workers, add the Y01 draft audio. Needs the http server on bnb-videos/ (port 8790).
set -e; cd "$(dirname "$0")/.."; F=/tmp/claude-0/s/934445136678/scratchpad/tile10b_frames; rm -rf $F; mkdir -p $F
for r in "0 4" "4 7.5" "7.5 10"; do set -- $r; node render.mjs http://127.0.0.1:8790/kit3d/y01/tile10b.html --from $1 --to $2 --frames $F & done; wait
ffmpeg -y -loglevel error -framerate 30 -i $F/f%05d.png -i ../y01/final_mix.wav -filter_complex "[1]atrim=0:10,afade=t=out:st=9.5:d=0.5[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart y01/out/Y01_tile10_warm_v2.mp4
rm -rf $F; ffprobe -v error -show_entries format=duration -of csv=p=0 y01/out/Y01_tile10_warm_v2.mp4
