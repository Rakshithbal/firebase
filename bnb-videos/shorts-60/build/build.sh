#!/bin/sh
# Shorts-60 sample build: voice (make_vo.py) -> timeline.py -> make_audio.py -> 3 parallel Playwright chunks -> H.264/AAC mp4 -> contact sheet.
# Usage: sh build.sh S01 en   (needs the Kokoro venv in $KVENV with kokoro-onnx, scipy, soundfile; model files in $KMODEL)
set -e
cd "$(dirname "$0")"
ID=${1:-S01}; L=${2:-en}; PY=${KVENV:-/tmp/kvenv}/bin/python
OUT=out/${ID}_${L}.mp4; mkdir -p out
$PY make_vo.py lines_$L.json audio_$L
$PY timeline.py recipe_$ID.json $L
$PY make_audio.py timing_$L.json audio_$L
TOTAL=$(python3 -c "import json;print(json.load(open('timing_$L.json'))['total'])")
export TIMING=timing_$L.json FRAMES=frames_$L
python3 -c "
import sys; t=float(sys.argv[1]); n=3
for i in range(n): print(f'{t*i/n:.4f} {t*(i+1)/n:.4f}')" "$TOTAL" > chunks.txt
while read a b; do node render.mjs --from $a --to $b & done < chunks.txt
wait; rm chunks.txt
NF=$(ls frames_$L | wc -l); echo "frames: $NF"
ffmpeg -y -loglevel error -framerate 30 -i frames_$L/f%05d.jpg -i audio_$L/final_mix.wav \
  -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $OUT
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate -of compact $OUT
ffmpeg -hide_banner -nostats -i $OUT -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:"
CT=$(mktemp -d); i=0
for t in 1.5 4.8 8 10.6 12.9 15.6 18 20.5 22.6 24.5 26.5 29; do
  ffmpeg -y -loglevel error -ss "$t" -i $OUT -frames:v 1 -vf "scale=360:-1" "$CT/c$(printf %02d $i).png"; i=$((i+1)); done
ffmpeg -y -loglevel error -framerate 1 -i "$CT/c%02d.png" -vf "tile=6x2:padding=8:color=0x06162a" -frames:v 1 out/${ID}_${L}_contact.png; rm -r "$CT"
[ "$NF" -ge 899 ] && rm -r frames_$L && echo "OK: frames removed"
