#!/bin/sh
# R17 build: narration on timeline -> music/SFX mix -> two-pass loudnorm (-14 LUFS, TP -1.5)
#            -> 3 parallel Playwright chunks (JPEG frames) -> H.264/AAC mp4 -> contact sheet -> delete frames (only after a verified encode).
set -e
cd "$(dirname "$0")"
FF="$HOME/.local/bin/ffmpeg -nostdin"; FP="$HOME/.local/bin/ffprobe"
PY=/root/lemo-opuscar/.venv/bin/python          # numpy + scipy + soundfile (used by style-samples/tools/synth_audio_lib.py)
export PATH=$HOME/.local/bin:$PATH FRAMES=frames
TOTAL=$(python3 -c "import json;print(json.load(open('timing_ruhaan.json'))['total'])")
LEAD=$(python3 -c "import json;print(int(json.load(open('timing_ruhaan.json'))['lead_in']*1000))")
mkdir -p out frames

# 1) audio
$FF -y -loglevel error -i audio_ruhaan/narration.mp3 -af "adelay=${LEAD},apad" -t "$TOTAL" -ar 48000 -ac 1 -c:a pcm_s24le audio_ruhaan/narration_tl.wav
$PY audio/make_audio.py
J=$($FF -hide_banner -i audio_ruhaan/final_mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FF -y -loglevel error -i audio_ruhaan/final_mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -ar 48000 -c:a pcm_s24le audio_ruhaan/final_mix_ln.wav

# 2) frames
python3 -c "
import sys; t=float(sys.argv[1]); n=3
for i in range(n): print(f'{t*i/n:.4f} {t*(i+1)/n:.4f}')" "$TOTAL" > chunks.txt
while read a b; do node render.mjs --from $a --to $b & done < chunks.txt
wait
rm chunks.txt
NF=$(ls frames | wc -l); echo "frames: $NF"

# 3) encode, verify, then clean up
$FF -y -loglevel error -framerate 30 -i frames/f%05d.jpg -i audio_ruhaan/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart out/R17_steel_slab_ruhaan.mp4
$FP -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt -of compact out/R17_steel_slab_ruhaan.mp4
$FF -hide_banner -nostats -i out/R17_steel_slab_ruhaan.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:"
# contact sheet: 16 frames across the film
$FF -y -loglevel error -i out/R17_steel_slab_ruhaan.mp4 -vf "select='eq(n\,0)+eq(n\,27)+eq(n\,87)+eq(n\,138)+eq(n\,163)+eq(n\,250)+eq(n\,340)+eq(n\,402)+eq(n\,486)+eq(n\,552)+eq(n\,672)+eq(n\,760)+eq(n\,815)+eq(n\,880)+eq(n\,985)+eq(n\,1080)',scale=360:-1,tile=4x4:padding=8:color=0x06162a" -frames:v 1 -fps_mode vfr out/R17_contact.png
DUR=$($FP -v error -show_entries format=duration -of csv=p=0 out/R17_steel_slab_ruhaan.mp4)
python3 -c "import sys; d=float(sys.argv[1]); assert abs(d-float(sys.argv[2]))<0.2, d" "$DUR" "$TOTAL" && [ "$NF" -ge 1100 ] && rm -r frames && echo "OK: frames removed"
