#!/bin/sh
# Encode the full Y02 from frames rendered on the PC (kit3d/pc_full_frames/f%05d.png, 0–331.2 s) + the full draft voice/music mix.
# Render frames first in chunks (each call well under 10 min), e.g.:
#   GPU=1 HIGH_GPU=1 node render.mjs http://127.0.0.1:8790/kit3d/y02/full.html --from 0 --to 35 --frames pc_full_frames
set -e; cd "$(dirname "$0")/.."; mkdir -p y03/out
ffmpeg -y -loglevel error -framerate 30 -i pc_full_frames/f%05d.png -i y03/audio_full.m4a -map 0:v -map 1:a \
  -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart y03/out/Y03_full_v1_pc.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 y03/out/Y03_full_v1_pc.mp4
