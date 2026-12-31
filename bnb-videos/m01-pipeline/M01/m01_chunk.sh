#!/bin/bash
# usage: bash m01_chunk.sh PART FROM_S TO_S NAME   -> renders JPEG frames, encodes F:\...\bnb\M01\pPART\NAME.mp4, deletes the frames
set -e
P="$1"; A="$2"; B="$3"; N="$4"
KIT=/f/Users/Dell-PC/Downloads/Desktop/bnb/bnb-kit-y10/bnb-videos/kit3d
OUT=/f/Users/Dell-PC/Downloads/Desktop/bnb/M01/p$P
mkdir -p "$OUT"; cd "$KIT"
FR="m01_p${P}_$N"; rm -rf "$FR"
JPG=1 GPU=1 HIGH_GPU=1 node render.mjs "http://127.0.0.1:8790/kit3d/m01/full.html?part=$P" --from "$A" --to "$B" --frames "$FR" 2>&1 | tail -1
START=$(python -c "print(round($A*30))")
COUNT=$(ls "$FR" | wc -l)
ffmpeg -y -loglevel error -framerate 30 -start_number "$START" -i "$FR/f%05d.jpg" -c:v libx264 -preset medium -crf 14 -pix_fmt yuv420p "$OUT/$N.mp4"
rm -rf "$FR"
echo "$N frames=$COUNT ok"
