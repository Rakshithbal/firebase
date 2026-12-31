#!/bin/bash
# usage: bash m01_join.sh PART   -> joins pPART/c*.mp4 (re-encoded, frame-exact) + the part's audio into M01_partPART_table.mp4, sheet, then removes the chunks
set -e
P="$1"; D=/f/Users/Dell-PC/Downloads/Desktop/bnb/M01; KIT=/f/Users/Dell-PC/Downloads/Desktop/bnb/bnb-kit-y10/bnb-videos
cd "$D/p$P"; ls c*.mp4 | sort | sed "s/.*/file '&'/" > list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -i "$KIT/m01/part$P/audio_full.m4a" -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart "$D/M01_part${P}_table.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$D/M01_part${P}_table.mp4"
ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 -select_streams v:0 "$D/M01_part${P}_table.mp4"
ffmpeg -y -loglevel error -i "$D/M01_part${P}_table.mp4" -vf "fps=1/24,scale=480:-1,tile=4x6" -frames:v 1 "$D/M01_part${P}_sheet.jpg"
rm -f c*.mp4 list.txt
ls -la "$D/M01_part${P}_table.mp4"
