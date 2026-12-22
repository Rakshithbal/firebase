#!/bin/sh
# Option 2 preview: needs `python3 -m http.server 8790 --bind 127.0.0.1` running in bnb-videos/. Renders 0–20 s in 2 workers, adds the Y01 audio.
set -e; cd "$(dirname "$0")"; mkdir -p frames out
node render3d.mjs --from 0 --to 10 & node render3d.mjs --from 10 --to 20 & wait
ffmpeg -y -loglevel error -framerate 30 -i frames/f%05d.png -i ../y01/final_mix.wav -filter_complex "[1]atrim=0:20,afade=t=out:st=19.4:d=0.6[a]" -map 0:v -map "[a]" \
  -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -shortest -movflags +faststart out/Y01_preview_option2_3d.mp4
rm -rf frames; ffprobe -v error -show_entries format=duration -of csv=p=0 out/Y01_preview_option2_3d.mp4
