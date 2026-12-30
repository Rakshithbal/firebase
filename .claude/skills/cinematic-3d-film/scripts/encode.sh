# bash encode.sh <frames folder> <sound.wav> <name>   -> name.mp4 (full quality) and name_phone.mp4 (about 28 MB for 45 s)
set -e; B="-color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart"; FPS=$(python -c "import json;print(json.load(open('timing.json'))['fps'])")
ffmpeg -v error -y -framerate $FPS -i "$1/f%04d.png" -i "$2" -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -preset medium -crf 18 -maxrate 18M -bufsize 36M $B -c:a aac -b:a 256k -shortest "$3.mp4"
ffmpeg -v error -y -i "$3.mp4" -c:v libx264 -preset medium -b:v 4700k -maxrate 6500k -bufsize 9000k $B -c:a aac -b:a 192k "$3_phone.mp4"
for f in "$3.mp4" "$3_phone.mp4"; do ffprobe -v error -count_packets -show_entries stream=codec_type,width,height,nb_read_packets,duration -of csv=p=0 "$f"; ffmpeg -hide_banner -nostats -i "$f" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"; done
