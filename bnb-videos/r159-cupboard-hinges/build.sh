#!/bin/bash
# R159 "Test the hinges" — full rebuild from scratch.
#   narration.wav (Kokoro am_michael, already placed from t=0) -> audio/make_audio.py (music + SFX + master)
#   -> two-pass loudnorm (-14 LUFS, TP -1.5) -> index.html (pure renderAt) -> 4 parallel Playwright chunks
#   -> frames/*.jpg -> out/R159_cupboard_hinges_michael.mp4 -> out/R159_contact.png -> frames deleted only after a verified encode.
set -euo pipefail
cd "$(dirname "$0")"
HERE=$(pwd); ROOT=$(dirname "$HERE")
export PATH=$HOME/.local/bin:$PATH
FF="ffmpeg -nostdin -hide_banner"
PY=${PY:-/root/lemo-opuscar/.venv/bin/python}     # needs numpy + scipy + soundfile
PORT=${PORT:-8159}; export PORT
TOTAL=$(python3 -c "import json;print(json.load(open('timing_michael.json'))['video_total'])")
OUT=out/R159_cupboard_hinges_michael.mp4
mkdir -p out frames

# ---- audio ----
$PY audio/make_audio.py
M=$($FF -i audio_michael/final_mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
$FF -y -loglevel error -i audio_michael/final_mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" \
  -c:a pcm_s24le audio_michael/final_mix_ln.wav

# ---- frames ----
(cd "$ROOT" && exec python3 -m http.server "$PORT" --bind 127.0.0.1 >/dev/null 2>&1) & SRV=$!
trap 'kill $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 20); do curl -sf -o /dev/null "http://127.0.0.1:$PORT/r159-cupboard-hinges/index.html" && break; sleep .5; done
N=4; PIDS=()
for i in $(seq 0 $((N-1))); do
  A=$(python3 -c "print(f'{$TOTAL*$i/$N:.4f}')"); B=$(python3 -c "print(f'{$TOTAL*($i+1)/$N:.4f}')")
  node render.mjs --from "$A" --to "$B" & PIDS+=($!)
done
for p in "${PIDS[@]}"; do wait "$p"; done
NF=$(ls frames | wc -l); EXP=$(python3 -c "print(round($TOTAL*30))")
[ "$NF" -eq "$EXP" ] || [ "$((NF-EXP))" -eq 1 ] || [ "$((EXP-NF))" -eq 1 ] || { echo "frame count $NF != $EXP"; exit 1; }

# ---- encode ----
$FF -y -loglevel error -framerate 30 -i frames/f%05d.jpg -i audio_michael/final_mix_ln.wav \
  -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart "$OUT"

# ---- verify + contact sheet, then clean up frames ----
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,pix_fmt -of compact "$OUT"
$FF -i "$OUT" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT")
python3 -c "import sys; d=float('$DUR'); sys.exit(0 if abs(d-$TOTAL)<0.1 else 1)" || { echo "bad duration $DUR"; exit 1; }
CT=$(mktemp -d); i=0
for t in $(python3 - <<'P'
import json,re
T=json.load(open('timing_michael.json')); L=T['lines']; s=re.search(r"SLAM_W = \('(L\d\d)', '([^']+)'(?:, (\d))?\)",open('audio/make_audio.py').read())
ws=[w['s'] for l in L if l['id']==s[1] for w in l['words'] if re.sub(r"[^a-z']",'',w['w'].lower())==s[2]]
o=[.4,ws[int(s[3] or 0)]+.25]+[t for l in L[1:-1] for t in (l['start']+.75,(l['start']+l['end'])/2+.15,l['end']-.1)]+[L[-1]['end']-.2,T['video_total']-.5]
print(*[round(t,2) for t in o])
P
); do
  $FF -y -loglevel error -ss "$t" -i "$OUT" -frames:v 1 -vf "scale=270:-1" "$CT/c$(printf %02d $i).png"; i=$((i+1)); done
$FF -y -loglevel error -framerate 1 -i "$CT/c%02d.png" -vf "tile=8x2:padding=6:color=0x222222" -frames:v 1 out/R159_contact.png
rm -r "$CT"
rm -r frames
echo "done: $OUT"
