#!/bin/bash
# R09 "Tap test before plastering is paid" — full rebuild from scratch.
#   narration.mp3 (+0.4 s lead-in) -> audio/make_audio.py (music + SFX + master) -> two-pass loudnorm (-14 LUFS, TP -1.5)
#   index.html (pure renderAt) -> 4 parallel Playwright chunks -> frames/*.jpg -> out/R09_tap_test_ruhaan.mp4
#   -> out/R09_contact.png -> frames deleted only after a verified encode.
set -euo pipefail
cd "$(dirname "$0")"
HERE=$(pwd); ROOT=$(dirname "$HERE")
export PATH=$HOME/.local/bin:$PATH
FF="ffmpeg -nostdin -hide_banner"
PY=${PY:-/root/lemo-opuscar/.venv/bin/python}     # needs numpy + scipy + soundfile
PORT=${PORT:-8771}; export PORT
TOTAL=$(python3 -c "import json;print(json.load(open('timing_ruhaan.json'))['total'])")
LEAD=$(python3 -c "import json;print(int(json.load(open('timing_ruhaan.json'))['lead_in']*1000))")
OUT=out/R09_tap_test_ruhaan.mp4
mkdir -p out frames

# ---- audio ----
$FF -y -loglevel error -i audio_ruhaan/narration.mp3 -af "aresample=48000,adelay=${LEAD}:all=1,apad=whole_dur=${TOTAL}" \
  -ac 1 -t "$TOTAL" -c:a pcm_s24le audio_ruhaan/narration.wav
$PY audio/make_audio.py
# two-pass loudnorm (linear) to -14 LUFS / -1.5 dBTP
M=$($FF -i audio_ruhaan/final_mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FF -y -loglevel error -i audio_ruhaan/final_mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -c:a pcm_s24le audio_ruhaan/final_mix_ln.wav

# ---- frames ----
(cd "$ROOT" && exec python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1) & SRV=$!
trap 'kill $SRV 2>/dev/null || true' EXIT
sleep 1
N=4; PIDS=()
for i in $(seq 0 $((N-1))); do
  A=$(python3 -c "print(f'{$TOTAL*$i/$N:.4f}')"); B=$(python3 -c "print(f'{$TOTAL*($i+1)/$N:.4f}')")
  node render.mjs --from "$A" --to "$B" & PIDS+=($!)
done
for p in "${PIDS[@]}"; do wait "$p"; done
NF=$(ls frames | wc -l); EXP=$(python3 -c "print(round($TOTAL*30))")
[ "$NF" -eq "$EXP" ] || { echo "frame count $NF != $EXP"; exit 1; }

# ---- encode ----
$FF -y -loglevel error -framerate 30 -i frames/f%05d.jpg -i audio_ruhaan/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"

# ---- verify + contact sheet, then clean up frames ----
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt -of compact "$OUT"
$FF -i "$OUT" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")
python3 -c "import sys; d=float('$DUR'); sys.exit(0 if abs(d-$TOTAL)<0.1 else 1)" || { echo "bad duration $DUR"; exit 1; }
CT=$(mktemp -d); i=0
for t in 0.5 2.6 5.6 7.2 9.9 11.3 13.6 15.9 17.8 19.6 22.9 25.9 27.9 30.9 34.2 36.8; do
  $FF -y -loglevel error -ss "$t" -i "$OUT" -frames:v 1 -vf "scale=270:-1" "$CT/c$(printf %02d $i).png"; i=$((i+1)); done
$FF -y -loglevel error -framerate 1 -i "$CT/c%02d.png" -vf "tile=8x2:padding=6:color=0x222222" -frames:v 1 out/R09_contact.png
rm -r "$CT"
rm -r frames
echo "done: $OUT"
