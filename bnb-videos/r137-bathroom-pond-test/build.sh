#!/bin/sh
# R137 build: narration on timeline -> music/SFX mix -> two-pass loudnorm (-14 LUFS, TP -1.8 target so the AAC MP4 stays <= -1.5 dBTP)
#            -> 3 parallel Playwright chunks (JPEG frames) -> H.264/AAC mp4 -> contact sheet -> delete frames (only after a verified encode).
set -e
cd "$(dirname "$0")"
FF="$HOME/.local/bin/ffmpeg -nostdin"; FP="$HOME/.local/bin/ffprobe"
PY=/root/lemo-opuscar/.venv/bin/python          # numpy + scipy + soundfile
export PATH=$HOME/.local/bin:$PATH FRAMES=frames
export TOTAL=25.30                              # voice ends 22.50 s + ~2.8 s BNB logo end card
OUT=out/R137_bathroom-pond-test_michael.mp4
mkdir -p out frames

# 1) audio (narration.wav is already placed from t=0)
$FF -y -loglevel error -i audio_michael/narration.wav -af "apad" -t "$TOTAL" -ar 48000 -ac 1 -c:a pcm_s24le audio_michael/narration_tl.wav
$PY audio/make_audio.py
J=$($FF -hide_banner -i audio_michael/final_mix.wav -af loudnorm=I=-14:TP=-1.8:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FF -y -loglevel error -i audio_michael/final_mix.wav -af "loudnorm=I=-14:TP=-1.8:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -ar 48000 -c:a pcm_s24le audio_michael/final_mix_ln.wav

# 2) frames
python3 -c "
import sys; t=float(sys.argv[1]); n=3
for i in range(n): print(f'{t*i/n:.4f} {t*(i+1)/n:.4f}')" "$TOTAL" > chunks.txt
while read a b; do node render.mjs --from $a --to $b & done < chunks.txt
wait
rm chunks.txt
NF=$(ls frames | wc -l); echo "frames: $NF"

# 3) encode, verify, then clean up
$FF -y -loglevel error -framerate 30 -i frames/f%05d.jpg -i audio_michael/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart $OUT
$FP -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt -of compact $OUT
$FF -hide_banner -nostats -i $OUT -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:"
# contact sheet: 16 frames across the film
CT=$(mktemp -d); i=0
for t in 0.50 1.94 2.54 5.18 7.73 8.83 10.34 11.79 12.89 13.80 14.67 15.62 17.48 19.29 22.40 24.50; do
  $FF -y -loglevel error -ss "$t" -i $OUT -frames:v 1 -vf "scale=360:-1" "$CT/c$(printf %02d $i).png"; i=$((i+1)); done
$FF -y -loglevel error -framerate 1 -i "$CT/c%02d.png" -vf "tile=4x4:padding=8:color=0x06162a" -frames:v 1 out/R137_contact.png; rm -r "$CT"
DUR=$($FP -v error -show_entries format=duration -of csv=p=0 $OUT)
python3 -c "import sys; d=float(sys.argv[1]); assert abs(d-float(sys.argv[2]))<0.2, d" "$DUR" "$TOTAL" && [ "$NF" -ge 758 ] && rm -r frames && echo "OK: frames removed"
