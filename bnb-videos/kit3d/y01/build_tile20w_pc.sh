#!/bin/sh
# PC render of the locked 20 s warm tile opening (v3). Run from kit3d/ with a static server on the bnb-videos folder at port 8790
# and playwright-core in kit3d/node_modules. GPU=1 uses local Chrome + the graphics card (~0.2–0.4 s/frame).
set -e; cd "$(dirname "$0")/.."; F=pc_frames; rm -rf $F; mkdir -p $F y01/out
GPU=1 node render.mjs http://127.0.0.1:8790/kit3d/y01/tile20w.html --from 0 --to 20 --frames $F
ffmpeg -y -loglevel error -framerate 30 -i $F/f%05d.png -i y01/audio_0_20.m4a -filter_complex "[1]afade=t=out:st=19.3:d=0.7[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart y01/out/Y01_opening_v3_LOCKED_pc.mp4
rm -rf $F; ffprobe -v error -show_entries format=duration -of csv=p=0 y01/out/Y01_opening_v3_LOCKED_pc.mp4
